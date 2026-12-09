#!/usr/bin/env python3
"""
Download previously rendered lesson artifacts from a GitHub Actions run, slice cached audio per scene
directly from the rendered MP4s + timings.json (NEVER regenerating TTS), and extract Arabic word-level
Whisper timestamps using faster-whisper.
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

REPO_ROOT = Path(__file__).resolve().parent.parent
MANIFEST_PATH = REPO_ROOT / "config" / "batch_explainers.json"


def load_wav_float32(wav_path: Path) -> np.ndarray:
    with wave.open(str(wav_path), "rb") as wf:
        pcm = wf.readframes(wf.getnframes())
    return np.frombuffer(pcm, dtype=np.int16).astype(np.float32) / 32768.0


def load_manifest_map() -> dict[str, dict]:
    items = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    return {str(it["lesson_id"]): it for it in items}


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--run-id", required=True)
    parser.add_argument("--lessons", required=True, help="Comma-separated lesson IDs")
    parser.add_argument("--out-root", default="/tmp/wave_work")
    parser.add_argument("--model", default="small")
    args = parser.parse_args()

    manifest = load_manifest_map()
    lesson_ids = [x.strip() for x in args.lessons.split(",") if x.strip()]
    out_root = Path(args.out_root)
    out_root.mkdir(parents=True, exist_ok=True)

    print(f"[Whisper] Loading faster-whisper model '{args.model}' (int8, cpu)...")
    model = WhisperModel(args.model, device="cpu", compute_type="int8", cpu_threads=2)

    for lid in lesson_ids:
        if lid not in manifest:
            print(f"ERROR: Unknown lesson_id '{lid}'", file=sys.stderr)
            return 2

        entry = manifest[lid]
        out_name = entry["output_name"]
        work_dir = out_root / lid
        work_dir.mkdir(parents=True, exist_ok=True)

        mp4_path = work_dir / "out" / out_name
        timings_path = work_dir / "remotion" / "src" / "timings.json"
        if not mp4_path.is_file() or not timings_path.is_file():
            print(f"\n[{lid}] Downloading artifact '{out_name}' from run {args.run_id}...")
            subprocess.run(
                ["gh", "run", "download", str(args.run_id), "-n", out_name, "-D", str(work_dir)],
                cwd=str(REPO_ROOT),
                check=True,
            )
        else:
            print(f"\n[{lid}] Reusing already downloaded artifact in {work_dir}")

        timings = json.loads(timings_path.read_text(encoding="utf-8"))
        fps = float(timings.get("fps", 30))
        scenes_cfg = timings.get("scenes", {})

        slices: list[tuple[str, float, float, int, int]] = []
        scene_keys = sorted(
            [k for k in scenes_cfg.keys() if k.startswith("scene")],
            key=lambda k: int(k.replace("scene", "")),
        )
        for k in scene_keys:
            c = scenes_cfg[k]
            f0 = int(c["from"])
            dur_f = int(c["duration"])
            slices.append((k, f0 / fps, dur_f / fps, f0, dur_f))

        if "quiz" in scenes_cfg:
            qc = scenes_cfg["quiz"]
            qf = int(qc["from"])
            qintro_f = int(qc.get("introFrames", 300))
            slices.append(("quizIntro", qf / fps, qintro_f / fps, qf, qintro_f))

        audio_dir = work_dir / "audio_16k"
        audio_dir.mkdir(parents=True, exist_ok=True)

        result = {
            "lesson_id": lid,
            "composition_id": entry["composition_id"],
            "output_name": out_name,
            "fps": fps,
            "totalFrames": timings.get("totalFrames"),
            "scenes": {},
        }

        print(f"[{lid}] Extracting & transcribing {len(slices)} scene audio clips (fps={fps})...")
        for key, start_sec, dur_sec, f0, dur_f in slices:
            wav_p = audio_dir / f"{key}.wav"
            if not wav_p.is_file():
                subprocess.run(
                    [
                        "ffmpeg",
                        "-y",
                        "-v",
                        "error",
                        "-ss",
                        f"{start_sec:.3f}",
                        "-t",
                        f"{dur_sec:.3f}",
                        "-i",
                        str(mp4_path),
                        "-vn",
                        "-ac",
                        "1",
                        "-ar",
                        "16000",
                        str(wav_p),
                    ],
                    check=True,
                )

            audio_np = load_wav_float32(wav_p)
            segs, _ = model.transcribe(audio_np, language="ar", word_timestamps=True, beam_size=3)
            seg_list = []
            words = []
            for seg in segs:
                seg_text = (seg.text or "").strip()
                seg_words = []
                for w in (seg.words or []):
                    wo = {
                        "word": (w.word or "").strip(),
                        "start": round(float(w.start), 2),
                        "end": round(float(w.end), 2),
                    }
                    seg_words.append(wo)
                    words.append(wo)
                seg_list.append(
                    {
                        "start": round(float(seg.start), 2),
                        "end": round(float(seg.end), 2),
                        "text": seg_text,
                        "words": seg_words,
                    }
                )

            full_text = " ".join(s["text"] for s in seg_list).strip()
            result["scenes"][key] = {
                "fromFrame": f0,
                "durationFrames": dur_f,
                "durationSec": round(dur_sec, 2),
                "text": full_text,
                "segments": seg_list,
                "words": words,
            }
            print(f"  {key:<10} {dur_sec:>5.1f}s ({dur_f:>4}f) | {full_text[:85]}")

        out_json = work_dir / "whisper_transcript.json"
        out_json.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"[{lid}] Wrote {out_json}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
