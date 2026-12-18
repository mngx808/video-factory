#!/usr/bin/env python3
"""
CI-Native Arabic TTS Generator & Audio QC Gate Runner.
- Zero Google Drive dependency (runs in GitHub Actions or locally).
- Reads GEMINI_KEY_1..N env vars (or ~/.secrets/gemini_keys.json) via GeminiKeyRotator.
- Uses the locked 4-Tier Model+Voice Fallback Chain at natural 1.0x speed (NO speedup).
- Enforces mandatory Post-TTS Audio QC Gate (scripts/audio_qc_gate.py) with up to 2 same-tier retries.
- Generates countdown_4s.mp3 & chime.mp3 via pure ffmpeg lavfi if missing.
- Outputs remotion/src/timings.json and audio_manifest.json.
"""
from __future__ import annotations

import argparse
import ast
import json
import math
import re
import shutil
import subprocess
import sys
import tempfile
import time
import wave
import base64
from pathlib import Path
from typing import Optional

SCRIPTS_DIR = Path(__file__).resolve().parent
REPO_ROOT = SCRIPTS_DIR.parent
DEFAULT_LESSON3_SCRIPT = SCRIPTS_DIR / "examples" / "generate_lesson3_tts.py"
QC_SCRIPT = SCRIPTS_DIR / "audio_qc_gate.py"

sys.path.insert(0, str(SCRIPTS_DIR))
from gemini_key_rotator import GeminiKeyRotator, QuotaExhaustedError  # noqa: E402

QUIZ_COUNTDOWN_SEC = 4.0

STYLE_BASE = (
    "اقرأ النص العربي التالي بأسلوب مدرب تقني فصيح، واضح، وحيوي، بنبرة شابة واثقة "
    "وإيقاع طبيعي سلس دون توقفات طويلة أو صمت ممتد بين الجمل، مع نطق سليم للمصطلحات الإنجليزية: "
)
STYLE_EGYPTIAN_B2B = (
    "اقرأ النص التالي باللهجة المصرية الطبيعية بأسلوب واضح، واثق، وعملي ومقنع كخبير أتمتة وأعمال، "
    "بإيقاع طبيعي سلس دون توقفات طويلة أو صمت ممتد بين الجمل: "
)
VOICE_STYLES = {
    "msa_tech": STYLE_BASE,
    "egyptian_b2b": STYLE_EGYPTIAN_B2B,
}
STYLE_RETRY_HINTS = [
    "",
    "حافظ على تدفق الكلام بسلاسة مستمرة دون أي وقفة صمت تتجاوز نصف ثانية: ",
    "اقرأ النص بترابط سريع وواضح وبنفس طبيعي متواصل بدون فراغات صامتة: ",
]
LITERAL_TTS_MODEL_PREFIXES = ("gemini-3.8-",)

LESSON3_SCENE_KEYS = (
    "scene1",
    "scene2",
    "scene3",
    "scene4",
    "scene5",
    "scene6",
    "scene7",
    "scene8_intro",
    "scene8_q1",
    "scene8_a1",
    "scene8_q2",
    "scene8_a2",
    "scene8_q3",
    "scene8_a3",
    "scene8_q4",
    "scene8_a4",
    "scene8_q5",
    "scene8_a5",
    "scene9",
)


def load_clips(clips_json: Optional[str]) -> list[tuple[str, str]]:
    """Load (clip_id, text) pairs from a JSON file or extract CLIPS via AST from Lesson 3 reference."""
    if clips_json:
        raw_path = Path(clips_json)
        if not raw_path.is_file():
            raise FileNotFoundError(f"Clips JSON file not found: {raw_path}")
        data = json.loads(raw_path.read_text(encoding="utf-8"))
        if not isinstance(data, list) or not data:
            raise ValueError(f"Clips JSON must be a non-empty list: {raw_path}")
        clips: list[tuple[str, str]] = []
        for idx, item in enumerate(data):
            if isinstance(item, dict):
                cid = str(item.get("id", "")).strip()
                txt = str(item.get("text", "")).strip()
            elif isinstance(item, (list, tuple)) and len(item) >= 2:
                cid = str(item[0]).strip()
                txt = str(item[1]).strip()
            else:
                raise ValueError(f"Invalid clip entry at index {idx}: {item!r}")
            if not cid or not txt:
                raise ValueError(f"Empty id or text in clip entry at index {idx}")
            clips.append((cid, txt))
        return clips

    if not DEFAULT_LESSON3_SCRIPT.is_file():
        raise FileNotFoundError(f"Default clips source not found: {DEFAULT_LESSON3_SCRIPT}")

    tree = ast.parse(
        DEFAULT_LESSON3_SCRIPT.read_text(encoding="utf-8"),
        filename=str(DEFAULT_LESSON3_SCRIPT),
    )
    for node in tree.body:
        if isinstance(node, ast.Assign):
            for target in node.targets:
                if isinstance(target, ast.Name) and target.id == "CLIPS":
                    val = ast.literal_eval(node.value)
                    if not isinstance(val, list) or not val:
                        raise ValueError("Extracted CLIPS is empty or invalid")
                    return [(str(k).strip(), str(v).strip()) for k, v in val]
    raise RuntimeError(f"Could not find CLIPS assignment in {DEFAULT_LESSON3_SCRIPT}")


def ffprobe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe", "-v", "error",
            "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


def run_audio_qc(wav_path: Path, transcript: str) -> tuple[bool, str]:
    # Long narration clips naturally contain pauses between sentences.
    # Scale the allowed internal silence with clip duration so long clips
    # are not rejected for natural breathing pauses.
    max_silence = 0.6
    try:
        with wave.open(str(wav_path), "rb") as wf:
            dur_sec = wf.getnframes() / float(wf.getframerate() or 1)
        if dur_sec > 50:
            max_silence = 1.2
        elif dur_sec > 30:
            max_silence = 0.9
    except Exception:
        pass
    # Formula/percentage-heavy scripts read slower than prose (numbers are
    # spoken digit by digit). Lower the speech-rate floor for those clips only;
    # the other QC checks still catch silent or hallucinated audio.
    no_space = "".join(transcript.split())
    symbol_count = len(re.findall(r"[0-9\u0660-\u0669÷×=+\-−%/.٫٬]", transcript))
    formula_dense = len(no_space) > 0 and (symbol_count / len(no_space)) >= 0.10
    qc_args = [
        sys.executable,
        str(QC_SCRIPT),
        str(wav_path),
        "--mode", "raw_ref",
        "--max-silence", f"{max_silence:.2f}",
        "--transcript", transcript,
    ]
    if formula_dense:
        qc_args += ["--min-cps", "3.6"]
    proc = subprocess.run(
        qc_args,
        capture_output=True,
        text=True,
    )
    out = (proc.stdout + "\n" + proc.stderr).strip()
    return proc.returncode == 0, out


def extract_pcm_to_raw_wav(resp_data: dict, raw_wav: Path) -> None:
    candidates = resp_data.get("candidates") or []
    if not candidates:
        raise RuntimeError(f"No candidates in TTS response: {list(resp_data.keys())}")
    content = candidates[0].get("content") or {}
    parts = content.get("parts") or []
    if not parts:
        raise RuntimeError(f"No content parts in TTS response: {list(candidates[0].keys())}")
    audio_b64 = None
    mime = ""
    for p in parts:
        inline = p.get("inlineData") or p.get("inline_data")
        if inline and inline.get("data"):
            audio_b64 = inline["data"]
            mime = inline.get("mimeType") or inline.get("mime_type") or ""
            break
    if not audio_b64:
        raise RuntimeError(f"No inline audio data in TTS response: {list(resp_data.keys())}")
    raw_bytes = base64.b64decode(audio_b64)
    if raw_bytes[:4] == b"RIFF":
        raw_wav.write_bytes(raw_bytes)
    else:
        rate = 24000
        if "rate=" in mime:
            try:
                rate = int(mime.split("rate=")[1].split(";")[0].strip())
            except ValueError:
                pass
        with wave.open(str(raw_wav), "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(rate)
            wf.writeframes(raw_bytes)


def format_tts_prompt(model: str, script_text: str, attempt: int, voice_style: str = "msa_tech") -> str:
    """Build per-model TTS text: Gemini 3.8 TTS reads input verbatim, while 3.1/2.5 preview accept style direction."""
    clean_model = model.removeprefix("models/")
    if clean_model.startswith(LITERAL_TTS_MODEL_PREFIXES):
        return script_text
    base_style = VOICE_STYLES.get(voice_style, STYLE_BASE)
    return f"{base_style}{STYLE_RETRY_HINTS[attempt]}{script_text}"


def clean_wav_natural_1x(raw_wav: Path, out_wav: Path) -> None:
    """Natural 1.0x speed ONLY (NO atempo speedup): trim dead edges + highpass + adeclick + -1.5dB peak limiter."""
    af = (
        "highpass=f=70,"
        "adeclick=w=55:o=75:a=2:t=2,"
        "silenceremove=start_periods=1:start_silence=0.05:start_threshold=-50dB,"
        "areverse,"
        "silenceremove=start_periods=1:start_silence=0.05:start_threshold=-50dB,"
        "areverse,"
        "alimiter=limit=-1.5dB:level=disabled"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-i", str(raw_wav),
            "-af", af,
            "-ar", "24000", "-ac", "1", "-c:a", "pcm_s16le",
            str(out_wav),
        ],
        check=True,
    )


def ensure_sfx(audio_dir: Path) -> None:
    """Generate countdown_4s.mp3 and chime.mp3 via pure ffmpeg lavfi if missing."""
    cd_dst = audio_dir / "countdown_4s.mp3"
    if not cd_dst.is_file() or cd_dst.stat().st_size == 0:
        flt = (
            "sine=f=780:d=0.09,afade=t=out:st=0.04:d=0.05,volume=0.35[t0];"
            "sine=f=780:d=0.09,afade=t=out:st=0.04:d=0.05,volume=0.35,adelay=1000|1000[t1];"
            "sine=f=780:d=0.09,afade=t=out:st=0.04:d=0.05,volume=0.35,adelay=2000|2000[t2];"
            "sine=f=980:d=0.12,afade=t=out:st=0.05:d=0.07,volume=0.40,adelay=3000|3000[t3];"
            "anullsrc=r=44100:cl=stereo:d=4.0[bg];"
            "[bg][t0][t1][t2][t3]amix=inputs=5:duration=first:normalize=0"
        )
        subprocess.run(
            [
                "ffmpeg", "-y", "-v", "error",
                "-filter_complex", flt, "-t", "4.0",
                "-c:a", "libmp3lame", "-b:a", "128k", str(cd_dst),
            ],
            check=True,
        )
        print("SFX_CREATED: countdown_4s.mp3")

    chime_dst = audio_dir / "chime.mp3"
    if not chime_dst.is_file() or chime_dst.stat().st_size == 0:
        flt = (
            "sine=f=880:d=0.18,afade=t=out:st=0.06:d=0.12,volume=0.35[c1];"
            "sine=f=1320:d=0.35,afade=t=out:st=0.10:d=0.25,volume=0.35,adelay=120|120[c2];"
            "anullsrc=r=44100:cl=stereo:d=0.60[bg];"
            "[bg][c1][c2]amix=inputs=3:duration=first:normalize=0"
        )
        subprocess.run(
            [
                "ffmpeg", "-y", "-v", "error",
                "-filter_complex", flt, "-t", "0.60",
                "-c:a", "libmp3lame", "-b:a", "128k", str(chime_dst),
            ],
            check=True,
        )
        print("SFX_CREATED: chime.mp3")


def _earliest_tier_cooldown(
    rot: GeminiKeyRotator,
    tiers: Optional[list[tuple[str, str]]],
) -> Optional[float]:
    """Return shortest remaining cooldown (seconds) across keys for the target tier(s)."""
    now = time.time()
    cooldowns = rot.state.get("cooldowns", {})
    target_tiers = tiers or list(rot.tts_tier_chain)
    waits: list[float] = []
    for model, _ in target_tiers:
        clean_model = model.removeprefix("models/")
        prefix = f"{clean_model}:"
        for k, until in cooldowns.items():
            if k.startswith(prefix):
                rem = float(until) - now
                if rem > 0:
                    waits.append(rem)
    return min(waits) if waits else None


def _mark_tier_rpd_exhausted(rot: GeminiKeyRotator, model: str, cooldown_sec: float = 1800.0) -> None:
    """Extend cooldown on all keys for a model so subsequent clips skip an RPD-exhausted tier immediately."""
    clean_model = model.removeprefix("models/")
    until = time.time() + cooldown_sec
    cooldowns = rot.state.setdefault("cooldowns", {})
    for entry in getattr(rot, "keys", []):
        fp = entry.get("fp")
        if fp:
            cd_key = f"{clean_model}:{fp}"
            cooldowns[cd_key] = max(float(cooldowns.get(cd_key, 0.0)), until)
    for k in list(cooldowns.keys()):
        if k.startswith(f"{clean_model}:"):
            cooldowns[k] = max(float(cooldowns[k]), until)
    rot._save_state()


def generate_tts_with_rpm_wait(
    rot: GeminiKeyRotator,
    script_text: str,
    attempt: int = 0,
    tiers: Optional[list[tuple[str, str]]] = None,
    timeout: int = 120,
    voice_style: str = "msa_tech",
    max_rpm_wait_sec: int = 180,
    max_rpm_retries: int = 2,
) -> tuple[dict, str, str, str]:
    """Call Gemini TTS rotator tier-by-tier, sleeping on short RPM cooldowns before stepping down."""
    target_tiers = list(tiers) if tiers is not None else list(rot.tts_tier_chain)
    errors: list[str] = []

    for model, voice in target_tiers:
        single_tier = [(model, voice)]
        tier_text = format_tts_prompt(model, script_text, attempt, voice_style=voice_style)
        for rpm_try in range(max(0, max_rpm_retries) + 1):
            try:
                return rot.generate_tts_with_fallback(text=tier_text, tiers=single_tier, timeout=timeout)
            except QuotaExhaustedError as exc:
                wait_sec = _earliest_tier_cooldown(rot, single_tier)
                if wait_sec is None:
                    match = re.search(r"Earliest retry in ~(\d+)s", str(exc))
                    if match:
                        wait_sec = float(match.group(1))
                if wait_sec is not None and wait_sec > max_rpm_wait_sec:
                    print(
                        f"[RPD_STEPDOWN] {model}({voice}) cooldown ~{int(wait_sec)}s > {max_rpm_wait_sec}s; stepping down.",
                        flush=True,
                    )
                    errors.append(f"{model}({voice}): {exc}")
                    break
                if wait_sec is not None and 0 < wait_sec <= max_rpm_wait_sec and rpm_try < max_rpm_retries:
                    sleep_sec = min(int(math.ceil(wait_sec)) + 5, 95)
                    print(
                        f"[RPM_WAIT] Short quota cooldown on {model} (~{int(wait_sec)}s); "
                        f"sleeping {sleep_sec}s (retry {rpm_try + 1}/{max_rpm_retries})...",
                        flush=True,
                    )
                    time.sleep(sleep_sec)
                    continue
                if rpm_try >= max_rpm_retries:
                    _mark_tier_rpd_exhausted(rot, model)
                errors.append(f"{model}({voice}): {exc}")
                break

    raise QuotaExhaustedError(
        "All TTS tiers in fallback chain exhausted: " + " || ".join(errors)
    )


def build_scene_boundary_chunks(scenes: dict[str, dict], chunk_count: int, total_frames: int) -> dict:
    """Split a sequence into whole-scene chunks with contiguous frame ranges."""
    scene_items = list(scenes.items())
    if chunk_count <= 0:
        raise ValueError("chunk_count must be greater than zero")
    if chunk_count > len(scene_items):
        raise ValueError(
            f"chunk_count={chunk_count} exceeds available scene count={len(scene_items)}"
        )
    if not scene_items:
        raise ValueError("Cannot build chunks without scenes")

    # Select scene starts nearest the equal-duration targets. Keep enough
    # scenes on both sides so every requested chunk contains a whole scene.
    cuts: list[int] = []
    previous_cut = 0
    for chunk_index in range(1, chunk_count):
        target = total_frames * chunk_index / chunk_count
        min_cut = previous_cut + 1
        max_cut = len(scene_items) - (chunk_count - chunk_index)
        candidates = range(min_cut, max_cut + 1)
        cut = min(candidates, key=lambda idx: abs(scene_items[idx][1]["from"] - target))
        cuts.append(cut)
        previous_cut = cut
    cuts.append(len(scene_items))

    chunks: dict[str, list[int]] = {}
    chunk_start = 0
    for idx, cut in enumerate(cuts, start=1):
        chunk_end = (
            scene_items[cut][1]["from"] - 1
            if cut < len(scene_items)
            else total_frames - 1
        )
        chunks[f"part{idx}"] = [chunk_start, max(chunk_start, chunk_end)]
        if cut < len(scene_items):
            chunk_start = scene_items[cut][1]["from"]
    return chunks


def build_timings(
    clips: list[tuple[str, str]],
    clips_manifest: dict[str, dict],
    fps: int,
    width: int,
    height: int,
    min_total_sec: float = 0.0,
    pad_sec: float = 0.55,
    transition_frames: int = 0,
    uniform_pad_sec: Optional[float] = None,
    quiz_countdown_sec: Optional[float] = None,
    chunk_count: Optional[int] = None,
) -> dict:
    """Compute timings.json matching Lesson3ModernLight, generic quiz lessons, or sequential scenes."""
    def sec_to_f(sec: float, pad_sec: float = 0.45) -> int:
        return int(math.ceil((sec + pad_sec) * fps))

    clip_ids = [cid for cid, _ in clips]
    scenes: dict[str, dict] = {}
    cursor = 0

    if uniform_pad_sec is not None and uniform_pad_sec < 0:
        raise ValueError("uniform_pad_sec must be zero or greater")
    if quiz_countdown_sec is not None and quiz_countdown_sec <= 0:
        raise ValueError("quiz_countdown_sec must be greater than zero")
    countdown_sec = QUIZ_COUNTDOWN_SEC if quiz_countdown_sec is None else quiz_countdown_sec

    def pad_for(old_pad: float) -> float:
        return old_pad if uniform_pad_sec is None else uniform_pad_sec

    if all(k in clips_manifest for k in LESSON3_SCENE_KEYS):
        for sid in ("scene1", "scene2", "scene3", "scene4", "scene5", "scene6", "scene7"):
            dur_f = sec_to_f(clips_manifest[sid]["duration_sec"], pad_sec=pad_for(0.55))
            scenes[sid] = {"from": cursor, "duration": dur_f}
            cursor += dur_f

        cd_f = int(round(countdown_sec * fps))
        s8_cfg = {
            "from": cursor,
            "introFrames": sec_to_f(clips_manifest["scene8_intro"]["duration_sec"], pad_sec=pad_for(0.45)),
            "cdFrames": cd_f,
        }
        s8_total = s8_cfg["introFrames"]
        for i in range(1, 6):
            qf = sec_to_f(clips_manifest[f"scene8_q{i}"]["duration_sec"], pad_sec=pad_for(0.35))
            af = sec_to_f(clips_manifest[f"scene8_a{i}"]["duration_sec"], pad_sec=pad_for(0.55))
            s8_cfg[f"q{i}Frames"] = qf
            s8_cfg[f"a{i}Frames"] = af
            s8_total += qf + cd_f + af
        s8_cfg["duration"] = s8_total
        scenes["scene8"] = s8_cfg
        cursor += s8_total

        s9_f = sec_to_f(clips_manifest["scene9"]["duration_sec"], pad_sec=pad_for(0.80))
        scenes["scene9"] = {"from": cursor, "duration": s9_f}
        cursor += s9_f

        chunks = {
            "part1": [0, scenes["scene3"]["from"] + scenes["scene3"]["duration"] - 1],
            "part2": [scenes["scene4"]["from"], scenes["scene6"]["from"] + scenes["scene6"]["duration"] - 1],
            "part3": [scenes["scene7"]["from"], cursor - 1],
        }
    elif "quiz_intro" in clips_manifest and "quiz_q1" in clips_manifest and "quiz_a1" in clips_manifest:
        quiz_count = 0
        while f"quiz_q{quiz_count + 1}" in clips_manifest and f"quiz_a{quiz_count + 1}" in clips_manifest:
            quiz_count += 1

        quiz_ids = (
            {"quiz_intro"}
            | {f"quiz_q{i}" for i in range(1, quiz_count + 1)}
            | {f"quiz_a{i}" for i in range(1, quiz_count + 1)}
        )
        intro_idx = clip_ids.index("quiz_intro")
        pre_quiz_ids = [cid for cid in clip_ids[:intro_idx] if cid not in quiz_ids]
        post_quiz_ids = [cid for cid in clip_ids[intro_idx + 1:] if cid not in quiz_ids]

        for cid in pre_quiz_ids:
            dur_f = sec_to_f(clips_manifest[cid]["duration_sec"], pad_sec=pad_for(0.55))
            scenes[cid] = {"from": cursor, "duration": dur_f}
            cursor += dur_f

        cd_f = int(round(countdown_sec * fps))
        quiz_cfg: dict[str, int] = {
            "from": cursor,
            "introFrames": sec_to_f(clips_manifest["quiz_intro"]["duration_sec"], pad_sec=pad_for(0.45)),
            "cdFrames": cd_f,
            "questionCount": quiz_count,
        }
        quiz_total = quiz_cfg["introFrames"]
        for i in range(1, quiz_count + 1):
            qf = sec_to_f(clips_manifest[f"quiz_q{i}"]["duration_sec"], pad_sec=pad_for(0.35))
            af = sec_to_f(clips_manifest[f"quiz_a{i}"]["duration_sec"], pad_sec=pad_for(0.55))
            quiz_cfg[f"q{i}Frames"] = qf
            quiz_cfg[f"a{i}Frames"] = af
            quiz_total += qf + cd_f + af
        quiz_cfg["duration"] = quiz_total
        scenes["quiz"] = quiz_cfg
        cursor += quiz_total

        for cid in post_quiz_ids:
            dur_f = sec_to_f(clips_manifest[cid]["duration_sec"], pad_sec=pad_for(0.80))
            scenes[cid] = {"from": cursor, "duration": dur_f}
            cursor += dur_f

        t1 = max(1, cursor // 3)
        t2 = max(t1 + 1, (2 * cursor) // 3)
        chunks = {
            "part1": [0, t1 - 1],
            "part2": [t1, t2 - 1],
            "part3": [t2, max(t2, cursor - 1)],
        }
    else:
        for cid in clip_ids:
            dur_f = sec_to_f(clips_manifest[cid]["duration_sec"], pad_sec=pad_for(pad_sec))
            scenes[cid] = {"from": cursor, "duration": dur_f}
            cursor += dur_f
        overlap_total = max(0, len(clip_ids) - 1) * max(0, transition_frames)
        effective_total = max(1, cursor - overlap_total)
        if min_total_sec > 0 and clip_ids:
            min_frames = int(math.ceil(min_total_sec * fps))
            if effective_total < min_frames:
                extra_f = min_frames - effective_total
                scenes[clip_ids[-1]]["duration"] += extra_f
                cursor += extra_f
                effective_total = max(1, cursor - overlap_total)
        cursor = effective_total
        n = len(clip_ids)
        if n >= 3:
            i1 = max(1, n // 3)
            i2 = max(i1 + 1, (2 * n) // 3)
            p1_end = scenes[clip_ids[i1 - 1]]["from"] + scenes[clip_ids[i1 - 1]]["duration"] - 1
            p2_start = scenes[clip_ids[i1]]["from"]
            p2_end = scenes[clip_ids[i2 - 1]]["from"] + scenes[clip_ids[i2 - 1]]["duration"] - 1
            p3_start = scenes[clip_ids[i2]]["from"]
            chunks = {
                "part1": [0, min(p1_end, cursor - 1)],
                "part2": [min(p2_start, cursor - 1), min(p2_end, cursor - 1)],
                "part3": [min(p3_start, cursor - 1), cursor - 1],
            }
        else:
            t1 = max(1, cursor // 3)
            t2 = max(t1 + 1, (2 * cursor) // 3)
            chunks = {
                "part1": [0, t1 - 1],
                "part2": [t1, t2 - 1],
                "part3": [t2, max(t2, cursor - 1)],
            }

    if chunk_count is not None:
        chunks = build_scene_boundary_chunks(scenes, chunk_count, cursor)

    out_obj = {
        "fps": fps,
        "width": width,
        "height": height,
        "totalFrames": cursor,
        "totalDurationSec": round(cursor / fps, 2),
        "scenes": scenes,
        "chunks": chunks,
    }
    if transition_frames > 0:
        out_obj["transitionFrames"] = transition_frames
    return out_obj


def _write_json_atomic(path: Path, payload: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = path.with_suffix(path.suffix + ".tmp")
    tmp_path.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    tmp_path.replace(path)


def main() -> None:
    parser = argparse.ArgumentParser(description="CI Gemini TTS generator with Audio QC gate")
    parser.add_argument("--audio-dir", default=str(REPO_ROOT / "remotion" / "public" / "audio"))
    parser.add_argument("--timings-out", default=str(REPO_ROOT / "remotion" / "src" / "timings.json"))
    parser.add_argument("--manifest-out", default=str(REPO_ROOT / "out" / "audio_manifest.json"))
    parser.add_argument("--clips-json", default="")
    parser.add_argument("--lesson-id", default="")
    parser.add_argument("--state-file", default="")
    parser.add_argument("--status-out", default=str(REPO_ROOT / "out" / "tts_status.json"))
    parser.add_argument("--inter-clip-delay", type=float, default=3.0)
    parser.add_argument("--fps", type=int, default=24)
    parser.add_argument("--width", type=int, default=720)
    parser.add_argument("--height", type=int, default=900)
    parser.add_argument("--min-total-sec", type=float, default=0.0)
    parser.add_argument("--pad-sec", type=float, default=0.55)
    parser.add_argument(
        "--uniform-pad-sec",
        type=float,
        default=None,
        help="Use one pad for every spoken clip; omitted keeps legacy per-scene pads",
    )
    parser.add_argument(
        "--quiz-countdown-sec",
        type=float,
        default=None,
        help="Quiz countdown seconds; omitted keeps the legacy 4 seconds",
    )
    parser.add_argument(
        "--chunk-count",
        type=int,
        default=None,
        help="Number of scene-boundary chunks; omitted keeps legacy three chunks",
    )
    parser.add_argument("--transition-frames", type=int, default=0)
    parser.add_argument("--voice-style", choices=sorted(VOICE_STYLES.keys()), default="msa_tech")
    parser.add_argument("--max-rpm-wait-sec", type=int, default=180)
    parser.add_argument("--max-rpm-retries", type=int, default=2)
    parser.add_argument("--cache-only", action="store_true", help="Reuse cached .wav clips without calling Gemini TTS")
    args = parser.parse_args()

    if args.uniform_pad_sec is not None and args.uniform_pad_sec < 0:
        parser.error("--uniform-pad-sec must be zero or greater")
    if args.quiz_countdown_sec is not None and args.quiz_countdown_sec <= 0:
        parser.error("--quiz-countdown-sec must be greater than zero")
    if args.chunk_count is not None and args.chunk_count <= 0:
        parser.error("--chunk-count must be greater than zero")

    audio_dir = Path(args.audio_dir)
    timings_out = Path(args.timings_out)
    manifest_out = Path(args.manifest_out)
    status_out = Path(args.status_out)
    lesson_id = args.lesson_id.strip() or (
        Path(args.clips_json).stem if args.clips_json.strip() else "lesson3"
    )

    audio_dir.mkdir(parents=True, exist_ok=True)
    timings_out.parent.mkdir(parents=True, exist_ok=True)
    manifest_out.parent.mkdir(parents=True, exist_ok=True)

    clips: list[tuple[str, str]] = []
    manifest = (
        json.loads(manifest_out.read_text(encoding="utf-8"))
        if manifest_out.is_file()
        else {"clips": {}}
    )
    manifest.setdefault("clips", {})

    passed_count = 0
    cache_hits = 0
    new_clips_generated = 0
    timings: Optional[dict] = None
    tts_status = "failed"
    status_error = ""

    try:
        clips = load_clips(args.clips_json.strip() or None)
        ensure_sfx(audio_dir)

        rot = None
        if args.cache_only:
            print("CACHE_ONLY_MODE: reusing cached audio clips (zero Gemini TTS API calls)", flush=True)
        else:
            state_arg = args.state_file.strip()
            rot = GeminiKeyRotator(state_path=Path(state_arg)) if state_arg else GeminiKeyRotator()
            print(f"ROTATOR_READY: {len(rot.keys)} key(s), 4-tier chain={rot.tts_tier_chain}", flush=True)

        with tempfile.TemporaryDirectory(prefix="ci_tts_") as tmpdir:
            tmp = Path(tmpdir)
            for clip_id, script_text in clips:
                out_wav = audio_dir / f"{clip_id}.wav"

                if out_wav.is_file() and out_wav.stat().st_size > 4096:
                    ok, _ = run_audio_qc(out_wav, script_text)
                    if ok:
                        dur = ffprobe_duration(out_wav)
                        info = manifest["clips"].get(clip_id, {})
                        info["duration_sec"] = round(dur, 3)
                        info["qc_passed"] = True
                        manifest["clips"][clip_id] = info
                        passed_count += 1
                        cache_hits += 1
                        print(f"[CACHE_HIT] {clip_id}.wav ({dur:.2f}s) QC=PASS", flush=True)
                        continue

                if args.cache_only:
                    status_error = f"Missing or QC-failed cached audio for {clip_id}: {out_wav}"
                    print(f"[CACHE_ONLY_FAIL] {status_error}", flush=True)
                    sys.exit(1)

                locked_tier = None
                last_qc_out = ""
                success = False
                local_raw = tmp / f"{clip_id}_raw.wav"
                local_clean = tmp / f"{clip_id}_clean.wav"

                for attempt in range(3):
                    if locked_tier is None:
                        data, key_name, model_used, voice_used = generate_tts_with_rpm_wait(
                            rot=rot,
                            script_text=script_text,
                            attempt=attempt,
                            timeout=120,
                            voice_style=args.voice_style,
                            max_rpm_wait_sec=args.max_rpm_wait_sec,
                            max_rpm_retries=args.max_rpm_retries,
                        )
                        locked_tier = (model_used, voice_used)
                    else:
                        try:
                            data, key_name, model_used, voice_used = generate_tts_with_rpm_wait(
                                rot=rot,
                                script_text=script_text,
                                attempt=attempt,
                                tiers=[locked_tier],
                                timeout=120,
                                voice_style=args.voice_style,
                                max_rpm_wait_sec=args.max_rpm_wait_sec,
                                max_rpm_retries=args.max_rpm_retries,
                            )
                        except QuotaExhaustedError:
                            print(
                                f"[TIER_STEPDOWN] {clip_id}: locked tier {locked_tier[0]}/{locked_tier[1]} "
                                f"exhausted HTTP 429 quota across all keys; stepping down through 4-tier chain.",
                                flush=True,
                            )
                            data, key_name, model_used, voice_used = generate_tts_with_rpm_wait(
                                rot=rot,
                                script_text=script_text,
                                attempt=attempt,
                                tiers=None,
                                timeout=120,
                                voice_style=args.voice_style,
                                max_rpm_wait_sec=args.max_rpm_wait_sec,
                                max_rpm_retries=args.max_rpm_retries,
                            )
                            locked_tier = (model_used, voice_used)

                    try:
                        extract_pcm_to_raw_wav(data, local_raw)
                        clean_wav_natural_1x(local_raw, local_clean)
                        ok, qc_out = run_audio_qc(local_clean, script_text)
                    except Exception as exc:
                        ok = False
                        qc_out = f"TTS_RESPONSE_ERROR: {type(exc).__name__}: {exc}"
                    last_qc_out = qc_out

                    if ok:
                        dur = ffprobe_duration(local_clean)
                        shutil.copy2(local_clean, out_wav)
                        manifest["clips"][clip_id] = {
                            "model": model_used,
                            "voice": voice_used,
                            "key": key_name,
                            "attempt": attempt + 1,
                            "duration_sec": round(dur, 3),
                            "qc_passed": True,
                        }
                        manifest_out.write_text(
                            json.dumps(manifest, indent=2, ensure_ascii=False) + "\n",
                            encoding="utf-8",
                        )
                        passed_count += 1
                        new_clips_generated += 1
                        print(
                            f"[OK] {clip_id}.wav ({dur:.2f}s) "
                            f"tier={model_used}/{voice_used} key={key_name} try={attempt + 1} QC=PASS",
                            flush=True,
                        )
                        success = True
                        if args.inter_clip_delay > 0:
                            time.sleep(args.inter_clip_delay)
                        break

                    short_reason = " | ".join(qc_out.splitlines()[-3:])[:220]
                    print(f"[QC_RETRY {attempt + 1}/3] {clip_id} ({model_used}/{voice_used}): {short_reason}", flush=True)
                    time.sleep(1.5)

                if not success:
                    status_error = f"{clip_id} failed Audio QC after 3 attempts: {last_qc_out[-300:]}"
                    print(f"[HARD_FAIL] {clip_id} failed Audio QC after 3 attempts:\n{last_qc_out}", flush=True)
                    sys.exit(1)

        manifest_out.write_text(
            json.dumps(manifest, indent=2, ensure_ascii=False) + "\n",
            encoding="utf-8",
        )

        timings = build_timings(
            clips,
            manifest["clips"],
            args.fps,
            args.width,
            args.height,
            min_total_sec=args.min_total_sec,
            pad_sec=args.pad_sec,
            transition_frames=args.transition_frames,
            uniform_pad_sec=args.uniform_pad_sec,
            quiz_countdown_sec=args.quiz_countdown_sec,
            chunk_count=args.chunk_count,
        )
        timings_out.write_text(json.dumps(timings, indent=2) + "\n", encoding="utf-8")
        tts_status = "success"

        tiers_used = sorted(
            {f"{v.get('model', 'cached')}/{v.get('voice', 'cached')}" for v in manifest["clips"].values()}
        )
        print(
            f"ALL_AUDIO_DONE: {passed_count}/{len(clips)} QC=PASS | "
            f"tiers={tiers_used} | total={timings['totalDurationSec']}s ({timings['totalFrames']}f)",
            flush=True,
        )
    except SystemExit as exc:
        if not status_error and exc.code not in (None, 0):
            status_error = f"Exited with code {exc.code}"
        raise
    except BaseException as exc:
        status_error = f"{exc.__class__.__name__}: {exc}"
        raise
    finally:
        tiers_used = sorted(
            {f"{v.get('model', 'cached')}/{v.get('voice', 'cached')}" for v in manifest.get("clips", {}).values()}
        )
        _write_json_atomic(
            status_out,
            {
                "lesson_id": lesson_id,
                "status": tts_status,
                "clips_total": len(clips),
                "clips_passed": passed_count,
                "cache_hits": cache_hits,
                "new_clips_generated": new_clips_generated,
                "tiers_used": tiers_used,
                "total_duration_sec": timings["totalDurationSec"] if timings else 0.0,
                "total_frames": timings["totalFrames"] if timings else 0,
                "error": status_error,
            },
        )


if __name__ == "__main__":
    main()
