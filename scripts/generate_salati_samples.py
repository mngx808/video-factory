#!/usr/bin/env python3
"""
Standalone Salati Arabic voice sample & Quran-stitch generator (stdlib + ffmpeg).

- Loads Gemini API keys from env vars (never prints raw keys):
  1. GEMINI_API_KEYS (comma- or newline-separated)
  2. GEMINI_API_KEY
  3. GEMINI_KEY_1 .. GEMINI_KEY_10 (video-factory GitHub Secrets compatibility)
- Calls Gemini TTS model-first across all healthy keys:
  1. gemini-3.1-flash-tts-preview
  2. gemini-2.5-flash-preview-tts
- Strict 1.0x natural speed (NO atempo speedup), lightweight FFmpeg QC, loudnorm,
  and Opus-in-OGG output (libvorbis fallback if libopus is unavailable).
"""
from __future__ import annotations

import argparse
import base64
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
import wave
from dataclasses import dataclass
from pathlib import Path
from typing import Any

GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta"
TTS_MODELS: tuple[str, ...] = (
    "gemini-3.1-flash-tts-preview",
    "gemini-2.5-flash-preview-tts",
)

SAMPLE_SENTENCE = "يا بطل، حان وقت الصلاة، هيا نتوضأ لنرتاح ونطمئن"
SAMPLE_STYLE = (
    "اقرأ الجملة العربية التالية بصوت دافئ ولطيف وهادئ ومحبب للأطفال "
    "وبسرعة طبيعية سلسة، دون أي إضافات: "
)
SAMPLE_VOICES: tuple[str, ...] = ("Puck", "Leda", "Aoede", "Kore")

QURAN_STYLE = (
    "اقرأ النص العربي التالي بصوت هادئ وصادق ومؤثر "
    "وبسرعة طبيعية سلسة، دون أي إضافات: "
)
QURAN_PART_A = (
    "قف مع نفسك وقفة صدق، ماذا ستقول لربك حين يسألك الملائكة في القبر عن صلاتك؟ "
    "وبأي وجه ستسمع قول أهل النار:"
)
QURAN_PART_B = "أنقذ رقبتك من النار اليوم."
QURAN_VERSES: tuple[tuple[str, str], ...] = (
    ("074042.mp3", "https://everyayah.com/data/MaherAlMuaiqly128kbps/074042.mp3"),
    ("074043.mp3", "https://everyayah.com/data/MaherAlMuaiqly128kbps/074043.mp3"),
)

CONTINUITY_HINTS: tuple[str, ...] = (
    "",
    "حافظ على تدفق الكلام بسلاسة طبيعية دون توقف طويل أو صمت مفاجئ: ",
    "اقرأ الجملة متواصلة وهادئة بنطق واضح ومستقر من البداية حتى النهاية: ",
)

OUTPUT_DIR = Path("voice_samples")
TARGET_SAMPLE_RATE = 48000
QC_MIN_DURATION_SEC = 0.6
QC_MAX_DURATION_SEC = 35.0
QC_MIN_MAX_VOLUME_DB = -40.0
QC_MAX_INTERNAL_SILENCE_SEC = 1.6


class GenerationError(RuntimeError):
    """Fatal error during key loading, download, TTS, or audio processing."""


@dataclass(frozen=True)
class ApiKeyEntry:
    label: str
    value: str


def load_api_keys(environ: dict[str, str] | None = None) -> list[ApiKeyEntry]:
    """Load deduplicated Gemini API keys in priority order without printing secrets."""
    env = os.environ if environ is None else environ
    entries: list[ApiKeyEntry] = []
    seen: set[str] = set()

    def _add(label: str, raw: str) -> None:
        key = raw.strip()
        if not key or key in seen:
            return
        seen.add(key)
        entries.append(ApiKeyEntry(label=label, value=key))

    multi_raw = env.get("GEMINI_API_KEYS", "")
    if multi_raw:
        parts = re.split(r"[,\r\n]+", multi_raw)
        idx = 1
        for part in parts:
            cleaned = part.strip()
            if cleaned:
                _add(f"GEMINI_API_KEYS[{idx}]", cleaned)
                idx += 1

    single = env.get("GEMINI_API_KEY", "")
    if single:
        _add("GEMINI_API_KEY", single)

    for idx in range(1, 11):
        name = f"GEMINI_KEY_{idx}"
        val = env.get(name, "")
        if val:
            _add(name, val)

    return entries


def build_tts_payload(text: str, voice: str) -> dict[str, Any]:
    return {
        "contents": [{"parts": [{"text": text}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {
                    "prebuiltVoiceConfig": {
                        "voiceName": voice,
                    }
                }
            },
        },
    }


def _short_err(text: str, limit: int = 200) -> str:
    return " ".join(text.split())[:limit]


class GeminiTtsClient:
    def __init__(self, keys: list[ApiKeyEntry], models: tuple[str, ...] = TTS_MODELS) -> None:
        if not keys:
            raise GenerationError(
                "No Gemini API keys found. Checked env vars: "
                "GEMINI_API_KEYS, GEMINI_API_KEY, GEMINI_KEY_1..GEMINI_KEY_10."
            )
        self.keys = keys
        self.models = models
        self._next_key_idx = 0
        self._cooldowns: dict[tuple[str, int], float] = {}
        self._disabled: set[tuple[str, int]] = set()

    def _ordered_key_indices(self, model: str) -> list[int]:
        now = time.time()
        n = len(self.keys)
        indices: list[int] = []
        for offset in range(n):
            idx = (self._next_key_idx + offset) % n
            if (model, idx) in self._disabled:
                continue
            if self._cooldowns.get((model, idx), 0.0) <= now:
                indices.append(idx)
        return indices

    def synthesize(self, text: str, voice: str, timeout: int = 90) -> tuple[dict[str, Any], str, str]:
        """Try gemini-3.1-flash-tts-preview across all keys, then fall back to 2.5."""
        payload = build_tts_payload(text=text, voice=voice)
        body = json.dumps(payload).encode("utf-8")
        all_errors: list[str] = []

        for model in self.models:
            candidates = self._ordered_key_indices(model)
            if not candidates:
                all_errors.append(f"{model}: no ready keys")
                continue

            url = f"{GEMINI_BASE_URL}/models/{model}:generateContent"
            for idx in candidates:
                entry = self.keys[idx]
                headers = {
                    "x-goog-api-key": entry.value,
                    "Content-Type": "application/json",
                }
                for net_attempt in range(2):  # Initial attempt + at most 1 network retry
                    req = urllib.request.Request(url=url, data=body, headers=headers, method="POST")
                    try:
                        with urllib.request.urlopen(req, timeout=timeout) as resp:
                            raw = resp.read().decode("utf-8")
                        data = json.loads(raw)
                        self._next_key_idx = (idx + 1) % len(self.keys)
                        return data, model, entry.label
                    except urllib.error.HTTPError as exc:
                        err_body = ""
                        try:
                            err_body = exc.read().decode("utf-8", errors="replace")
                        except Exception:
                            err_body = str(exc)
                        detail = _short_err(err_body)
                        msg = f"{model} [{entry.label}] HTTP {exc.code}: {detail}"
                        all_errors.append(msg)
                        print(f"  WARN: {msg}", flush=True)

                        if exc.code in (429, 500, 502, 503, 504):
                            cd = 60.0 if exc.code == 429 else 15.0
                            retry_after = exc.headers.get("Retry-After") if exc.headers else None
                            if retry_after:
                                try:
                                    cd = max(cd, min(float(retry_after), 180.0))
                                except ValueError:
                                    pass
                            self._cooldowns[(model, idx)] = time.time() + cd
                            self._next_key_idx = (idx + 1) % len(self.keys)
                            time.sleep(2.0)
                            break  # rotate to next key
                        if exc.code in (401, 403):
                            self._disabled.add((model, idx))
                            self._next_key_idx = (idx + 1) % len(self.keys)
                            break  # rotate to next key
                        if exc.code == 404:
                            # Model not available on endpoint; jump to next model
                            break
                        # Other 4xx errors (e.g., 400): stop retrying this model on same payload
                        break
                    except (urllib.error.URLError, TimeoutError, ConnectionError, OSError) as exc:
                        reason = getattr(exc, "reason", exc)
                        msg = f"{model} [{entry.label}] NET(attempt {net_attempt + 1}/2): {reason}"
                        all_errors.append(msg)
                        print(f"  WARN: {msg}", flush=True)
                        if net_attempt == 0:
                            time.sleep(2.0)
                            continue
                        raise GenerationError(
                            f"Network error persisted after 1 retry ({reason}). Stopping."
                        ) from exc
                    except json.JSONDecodeError as exc:
                        msg = f"{model} [{entry.label}] invalid JSON response: {exc}"
                        all_errors.append(msg)
                        print(f"  WARN: {msg}", flush=True)
                        break
                else:
                    continue

                # If the model itself returned HTTP 404, move directly to the fallback model.
                if all_errors and "HTTP 404:" in all_errors[-1]:
                    break
                # On unexpected 400 payload error, do not spam remaining keys on the same model.
                if all_errors and "HTTP 400:" in all_errors[-1]:
                    break

        raise GenerationError(
            "All Gemini TTS models/keys failed for voice "
            f"'{voice}': " + " | ".join(all_errors)
        )


def extract_pcm_to_wav(resp_data: dict[str, Any], raw_wav: Path) -> None:
    """Decode Gemini inlineData audio payload into a WAV file."""
    candidates = resp_data.get("candidates") or []
    if not candidates:
        raise GenerationError(f"No candidates in TTS response: {list(resp_data.keys())}")
    parts = (candidates[0].get("content") or {}).get("parts") or []
    if not parts:
        raise GenerationError(f"No content parts in TTS response: {list(candidates[0].keys())}")

    audio_b64 = None
    mime = ""
    for part in parts:
        inline = part.get("inlineData") or part.get("inline_data")
        if inline and inline.get("data"):
            audio_b64 = inline["data"]
            mime = inline.get("mimeType") or inline.get("mime_type") or ""
            break
    if not audio_b64:
        raise GenerationError(f"No inline audio data in TTS response: {list(resp_data.keys())}")

    raw_bytes = base64.b64decode(audio_b64)
    if raw_bytes[:4] == b"RIFF":
        raw_wav.write_bytes(raw_bytes)
        return

    rate = 24000
    if "rate=" in mime:
        try:
            rate = int(mime.split("rate=", 1)[1].split(";", 1)[0].strip())
        except ValueError:
            pass
    with wave.open(str(raw_wav), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(rate)
        wf.writeframes(raw_bytes)


def detect_ogg_codec() -> tuple[str, list[str]]:
    """Prefer libopus for compact high-quality speech; fall back to libvorbis."""
    proc = subprocess.run(
        ["ffmpeg", "-hide_banner", "-encoders"],
        capture_output=True,
        text=True,
        check=True,
    )
    if re.search(r"\blibopus\b", proc.stdout):
        return "libopus", ["-c:a", "libopus", "-b:a", "64k", "-vbr", "on"]
    return "libvorbis", ["-c:a", "libvorbis", "-q:a", "4"]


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


def clean_and_normalize_wav(src_audio: Path, dst_wav: Path, silence_threshold_db: int = -48) -> None:
    """Clean/normalize audio at strict 1.0x speed (no atempo) to 48kHz mono PCM WAV."""
    af = (
        "highpass=f=70,"
        "adeclick=w=55:o=75:a=2:t=2,"
        f"silenceremove=start_periods=1:start_silence=0.04:start_threshold={silence_threshold_db}dB,"
        "areverse,"
        f"silenceremove=start_periods=1:start_silence=0.04:start_threshold={silence_threshold_db}dB,"
        "areverse,"
        "loudnorm=I=-16:TP=-1.5:LRA=11"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-i", str(src_audio),
            "-af", af,
            "-ar", str(TARGET_SAMPLE_RATE),
            "-ac", "1",
            "-c:a", "pcm_s16le",
            str(dst_wav),
        ],
        check=True,
    )


def run_lightweight_qc(wav_path: Path) -> tuple[bool, str, float]:
    """Check duration, peak loudness (not silent), and internal dropouts."""
    duration = ffprobe_duration(wav_path)
    if duration < QC_MIN_DURATION_SEC or duration > QC_MAX_DURATION_SEC:
        return False, f"duration {duration:.2f}s outside [{QC_MIN_DURATION_SEC}, {QC_MAX_DURATION_SEC}]s", duration

    proc = subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-nostats",
            "-i", str(wav_path),
            "-af", f"volumedetect,silencedetect=n=-45dB:d={QC_MAX_INTERNAL_SILENCE_SEC:.2f}",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    log = proc.stderr

    max_vol_match = re.search(r"max_volume:\s*(-?[0-9]+(?:\.[0-9]+)?|-inf)\s*dB", log)
    if not max_vol_match or max_vol_match.group(1) == "-inf":
        return False, "audio appears completely silent (max_volume=-inf)", duration
    max_vol = float(max_vol_match.group(1))
    if max_vol <= QC_MIN_MAX_VOLUME_DB:
        return False, f"max_volume too low ({max_vol:.1f} dB <= {QC_MIN_MAX_VOLUME_DB} dB)", duration

    # Parse silencedetect pairs and ignore leading/trailing edges.
    starts = [float(x) for x in re.findall(r"silence_start:\s*([0-9]+(?:\.[0-9]+)?)", log)]
    ends = [float(x) for x in re.findall(r"silence_end:\s*([0-9]+(?:\.[0-9]+)?)", log)]
    for idx, s_start in enumerate(starts):
        s_end = ends[idx] if idx < len(ends) else duration
        if s_start > 0.15 and s_end < (duration - 0.15):
            return False, f"internal silence dropout {s_start:.2f}s..{s_end:.2f}s ({s_end - s_start:.2f}s)", duration

    return True, f"ok (dur={duration:.2f}s, max_vol={max_vol:.1f}dB)", duration


def encode_ogg(src_wav: Path, dst_ogg: Path, codec_args: list[str]) -> None:
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-i", str(src_wav),
            "-ar", str(TARGET_SAMPLE_RATE),
            "-ac", "1",
            *codec_args,
            str(dst_ogg),
        ],
        check=True,
    )


def synthesize_clean_wav(
    client: GeminiTtsClient,
    style: str,
    sentence: str,
    voice: str,
    tmp_dir: Path,
    tag: str,
) -> tuple[Path, str, str, float]:
    """Generate TTS -> extract WAV -> clean/normalize -> QC (up to 2 QC retries)."""
    last_reason = "unknown"
    for attempt, hint in enumerate(CONTINUITY_HINTS):
        prompt = f"{style}{hint}{sentence}"
        resp, model_used, key_label = client.synthesize(text=prompt, voice=voice)
        raw_wav = tmp_dir / f"{tag}_raw_{attempt}.wav"
        clean_wav = tmp_dir / f"{tag}_clean_{attempt}.wav"
        extract_pcm_to_wav(resp, raw_wav)
        clean_and_normalize_wav(raw_wav, clean_wav, silence_threshold_db=-48)
        ok, qc_msg, dur = run_lightweight_qc(clean_wav)
        if ok:
            print(f"  OK [{tag}] voice={voice} model={model_used} key={key_label} {qc_msg}", flush=True)
            return clean_wav, model_used, key_label, dur
        last_reason = qc_msg
        print(f"  QC RETRY {attempt + 1}/3 [{tag}]: {qc_msg}", flush=True)

    raise GenerationError(f"Audio QC failed for '{tag}' (voice={voice}) after 3 attempts: {last_reason}")


def download_file(url: str, dst: Path, min_bytes: int = 4096) -> None:
    """Download a file with max 1 retry on network error."""
    headers = {"User-Agent": "Mozilla/5.0"}
    last_err: Exception | None = None
    for attempt in range(2):
        req = urllib.request.Request(url=url, headers=headers, method="GET")
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                if resp.status != 200:
                    raise GenerationError(f"HTTP {resp.status} downloading {url}")
                data = resp.read()
            if len(data) <= min_bytes:
                raise GenerationError(f"Downloaded file too small ({len(data)} bytes) from {url}")
            dst.write_bytes(data)
            return
        except urllib.error.HTTPError as exc:
            raise GenerationError(f"HTTP {exc.code} downloading {url}") from exc
        except (urllib.error.URLError, TimeoutError, ConnectionError, OSError) as exc:
            last_err = exc
            print(f"  WARN: Download attempt {attempt + 1}/2 failed for {url}: {exc}", flush=True)
            if attempt == 0:
                time.sleep(2.0)
                continue
    raise GenerationError(f"Failed to download {url} after 1 retry: {last_err}")


def stitch_quran_test(
    part_a_wav: Path,
    verse_42_wav: Path,
    verse_43_wav: Path,
    part_b_wav: Path,
    dst_ogg: Path,
    codec_args: list[str],
) -> None:
    """Concatenate Part A -> 074042 -> 074043 -> Part B with natural breathing gaps."""
    filter_complex = (
        f"anullsrc=r={TARGET_SAMPLE_RATE}:cl=mono:d=0.30[g1];"
        f"anullsrc=r={TARGET_SAMPLE_RATE}:cl=mono:d=0.12[g2];"
        f"anullsrc=r={TARGET_SAMPLE_RATE}:cl=mono:d=0.35[g3];"
        "[0:a][g1][1:a][g2][2:a][g3][3:a]concat=n=7:v=0:a=1[out]"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-i", str(part_a_wav),
            "-i", str(verse_42_wav),
            "-i", str(verse_43_wav),
            "-i", str(part_b_wav),
            "-filter_complex", filter_complex,
            "-map", "[out]",
            "-ar", str(TARGET_SAMPLE_RATE),
            "-ac", "1",
            *codec_args,
            str(dst_ogg),
        ],
        check=True,
    )


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Generate Salati Arabic voice samples via Gemini TTS.")
    parser.add_argument(
        "--output-dir",
        type=Path,
        default=OUTPUT_DIR,
        help="Destination folder for generated .ogg samples (default: voice_samples)",
    )
    parser.add_argument(
        "--dry-run-check",
        action="store_true",
        help="Check key loading and ffmpeg encoder availability without making network calls.",
    )
    parser.add_argument(
        "--voices",
        type=str,
        default=",".join(SAMPLE_VOICES),
        help="Comma-separated Gemini TTS voice names to sample.",
    )
    parser.add_argument(
        "--skip-quran",
        action="store_true",
        help="Skip downloading verses and generating the Quran-stitch test clip.",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
        raise GenerationError("ffmpeg and ffprobe must be installed and on PATH.")

    selected_voices = tuple(v.strip() for v in args.voices.split(",") if v.strip())
    if not selected_voices:
        raise GenerationError("No voice names provided via --voices.")

    codec_name, codec_args = detect_ogg_codec()
    keys = load_api_keys()

    if args.dry_run_check:
        print(f"OGG codec: {codec_name}")
        print(f"Loaded {len(keys)} key(s): {[k.label for k in keys]}")
        print(f"Models: {list(TTS_MODELS)}")
        print(f"Sample voices: {list(selected_voices)}")
        print(f"Skip Quran stitch: {args.skip_quran}")
        return 0

    if not keys:
        raise GenerationError(
            "No Gemini API keys found. Checked env vars: "
            "GEMINI_API_KEYS, GEMINI_API_KEY, GEMINI_KEY_1..GEMINI_KEY_10."
        )

    print(f"Loaded {len(keys)} Gemini API key(s): {[k.label for k in keys]}", flush=True)
    print(f"Using OGG encoder: {codec_name} ({TARGET_SAMPLE_RATE} Hz mono, 1.0x natural speed)", flush=True)

    client = GeminiTtsClient(keys=keys)
    out_dir: Path = args.output_dir
    out_dir.mkdir(parents=True, exist_ok=True)
    summary: list[tuple[str, str, str, float, float]] = []

    with tempfile.TemporaryDirectory(prefix="salati_samples_") as tmp_name:
        tmp_dir = Path(tmp_name)

        # 1. Voice samples
        for voice in selected_voices:
            print(f"[Sample] Generating voice={voice}...", flush=True)
            wav_path, model_used, key_label, _ = synthesize_clean_wav(
                client=client,
                style=SAMPLE_STYLE,
                sentence=SAMPLE_SENTENCE,
                voice=voice,
                tmp_dir=tmp_dir,
                tag=f"sample_{voice}",
            )
            ogg_path = out_dir / f"sample_{voice}.ogg"
            encode_ogg(wav_path, ogg_path, codec_args)
            dur = ffprobe_duration(ogg_path)
            size_kb = ogg_path.stat().st_size / 1024.0
            summary.append((ogg_path.name, model_used, key_label, dur, size_kb))

        # 2. Quran-stitch test (Sentence 17 with Sheikh Maher Al-Muaiqly 074:42-43)
        if not args.skip_quran:
            print("[Quran Stitch] Downloading EveryAyah verses 074:42 and 074:43...", flush=True)
            verse_wavs: dict[str, Path] = {}
            for filename, url in QURAN_VERSES:
                mp3_path = tmp_dir / filename
                wav_path = tmp_dir / f"{Path(filename).stem}_norm.wav"
                download_file(url, mp3_path)
                clean_and_normalize_wav(mp3_path, wav_path, silence_threshold_db=-45)
                verse_wavs[filename] = wav_path
                print(f"  Downloaded & normalized {filename} ({ffprobe_duration(wav_path):.2f}s)", flush=True)

            print("[Quran Stitch] Generating Part A (Puck)...", flush=True)
            part_a_wav, model_a, key_a, _ = synthesize_clean_wav(
                client=client,
                style=QURAN_STYLE,
                sentence=QURAN_PART_A,
                voice="Puck",
                tmp_dir=tmp_dir,
                tag="s17_part_a",
            )

            print("[Quran Stitch] Generating Part B (Puck)...", flush=True)
            part_b_wav, model_b, key_b, _ = synthesize_clean_wav(
                client=client,
                style=QURAN_STYLE,
                sentence=QURAN_PART_B,
                voice="Puck",
                tmp_dir=tmp_dir,
                tag="s17_part_b",
            )

            stitch_ogg = out_dir / "test_sentence17_maher.ogg"
            stitch_quran_test(
                part_a_wav=part_a_wav,
                verse_42_wav=verse_wavs["074042.mp3"],
                verse_43_wav=verse_wavs["074043.mp3"],
                part_b_wav=part_b_wav,
                dst_ogg=stitch_ogg,
                codec_args=codec_args,
            )
            stitch_dur = ffprobe_duration(stitch_ogg)
            stitch_kb = stitch_ogg.stat().st_size / 1024.0
            models_label = model_a if model_a == model_b else f"{model_a}/{model_b}"
            keys_label = key_a if key_a == key_b else f"{key_a}/{key_b}"
            summary.append((stitch_ogg.name, models_label, keys_label, stitch_dur, stitch_kb))

    print("\n=== Salati Voice Samples Summary ===")
    print(f"{'File':<28} {'Model':<32} {'Key':<20} {'Duration':>9} {'Size':>9}")
    print("-" * 102)
    for fname, model_used, key_label, dur, size_kb in summary:
        print(f"{fname:<28} {model_used:<32} {key_label:<20} {dur:>8.2f}s {size_kb:>7.1f}KB")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except GenerationError as exc:
        print(f"ERROR: {exc}", file=sys.stderr, flush=True)
        raise SystemExit(1)
