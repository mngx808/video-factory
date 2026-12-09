#!/usr/bin/env python3
"""
Stdlib-only resilient Remotion video renderer and ffprobe validator for CI batch runs.
Supports chunked 3-part rendering with per-chunk retry & verification, full render, and still preview.
Always writes a structured JSON status file (--status-out) even on failure.
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
import time
from pathlib import Path
from typing import Any, Optional

REPO_ROOT = Path(__file__).resolve().parent.parent


def _write_json_atomic(path: Path, payload: dict[str, Any]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = path.with_suffix(path.suffix + ".tmp")
    tmp_path.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    tmp_path.replace(path)


def probe_media(path: Path) -> Optional[dict[str, Any]]:
    """Run ffprobe and return parsed format/streams info, or None if unreadable."""
    if not path.is_file() or path.stat().st_size == 0:
        return None
    proc = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate",
            "-of",
            "json",
            str(path),
        ],
        capture_output=True,
        text=True,
    )
    if proc.returncode != 0:
        return None
    try:
        data = json.loads(proc.stdout)
    except json.JSONDecodeError:
        return None
    if not isinstance(data, dict) or not data.get("streams"):
        return None
    return data


def _extract_probe_metrics(
    probe: Optional[dict[str, Any]], require_audio: bool = True
) -> tuple[bool, float, int, str, str]:
    if not probe:
        return False, 0.0, 0, "", "ffprobe returned empty or unreadable output"
    fmt = probe.get("format") or {}
    streams = probe.get("streams") or []
    try:
        dur = float(fmt.get("duration") or 0.0)
    except (TypeError, ValueError):
        dur = 0.0
    try:
        size = int(fmt.get("size") or 0)
    except (TypeError, ValueError):
        size = 0
    by_type = {s.get("codec_type"): s.get("codec_name", "") for s in streams}
    if "video" not in by_type:
        return False, dur, size, "", "missing video stream"
    if require_audio and "audio" not in by_type:
        return False, dur, size, "", "missing audio stream"
    if dur <= 1.0:
        return False, dur, size, "", f"duration too short ({dur:.2f}s)"
    if size <= 10240:
        return False, dur, size, "", f"file size too small ({size} bytes)"
    codecs = f"{by_type.get('video', '?')}+{by_type.get('audio', 'none')}"
    return True, dur, size, codecs, ""


def _run_remotion_render(
    remotion_dir: Path,
    composition_id: str,
    target_mp4: Path,
    crf: str,
    concurrency: str,
    frame_range: Optional[str] = None,
    retries: int = 1,
    require_audio: bool = True,
) -> tuple[float, int, str]:
    """Render a full video or frame range with retry + ffprobe verification."""
    last_err = ""
    for attempt in range(max(0, retries) + 1):
        if attempt > 0:
            print(f"[RENDER_RETRY {attempt}/{retries}] {target_mp4.name} after error: {last_err}", flush=True)
            if target_mp4.exists():
                target_mp4.unlink()
            time.sleep(5)

        cmd = [
            "npx",
            "remotion",
            "render",
            "src/index.js",
            composition_id,
            str(target_mp4),
            "--codec=h264",
            "--pixel-format=yuv420p",
            f"--crf={crf}",
            f"--concurrency={concurrency}",
            "--log=error",
        ]
        if frame_range:
            cmd.append(f"--frames={frame_range}")

        proc = subprocess.run(cmd, cwd=str(remotion_dir))
        if proc.returncode != 0:
            last_err = f"remotion exited with code {proc.returncode}"
            continue

        probe = probe_media(target_mp4)
        ok, dur, size, codecs, reason = _extract_probe_metrics(probe, require_audio=require_audio)
        if ok:
            return dur, size, codecs
        last_err = f"ffprobe validation failed ({reason})"

    raise RuntimeError(f"Failed rendering {target_mp4.name} after {retries + 1} attempt(s): {last_err}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Resilient Remotion renderer with ffprobe validation")
    parser.add_argument("--lesson-id", required=True)
    parser.add_argument("--composition-id", required=True)
    parser.add_argument("--output-name", required=True)
    parser.add_argument(
        "--render-mode",
        choices=["chunked", "full", "preview_3min", "preview_1min", "still_preview"],
        default="chunked",
    )
    parser.add_argument("--frame-range", default="", help="Optional explicit Remotion frame range (e.g. 0-5400)")
    parser.add_argument("--crf", default="20")
    parser.add_argument("--concurrency", default="2")
    parser.add_argument("--chunk-retries", type=int, default=1)
    parser.add_argument("--remotion-dir", default=str(REPO_ROOT / "remotion"))
    parser.add_argument("--out-dir", default=str(REPO_ROOT / "out"))
    parser.add_argument("--status-out", default=str(REPO_ROOT / "out" / "render_status.json"))
    args = parser.parse_args()

    remotion_dir = Path(args.remotion_dir).resolve()
    out_dir = Path(args.out_dir).resolve()
    status_out = Path(args.status_out).resolve()
    chunks_dir = out_dir / "chunks"
    out_dir.mkdir(parents=True, exist_ok=True)
    chunks_dir.mkdir(parents=True, exist_ok=True)

    status = "failed"
    duration_sec = 0.0
    size_bytes = 0
    chunks_rendered: list[str] = []
    error_msg = ""

    try:
        timings_path = remotion_dir / "src" / "timings.json"
        audio_dir = remotion_dir / "public" / "audio"
        if not timings_path.is_file():
            raise FileNotFoundError(f"Missing timings.json: {timings_path}")
        if not audio_dir.is_dir() or not any(audio_dir.glob("*.wav")):
            raise FileNotFoundError(f"Missing WAV clips in audio directory: {audio_dir}")

        timings = json.loads(timings_path.read_text(encoding="utf-8"))
        final_mp4 = out_dir / args.output_name

        if args.render_mode == "still_preview":
            preview_png = out_dir / "preview_frame.png"
            proc = subprocess.run(
                [
                    "npx",
                    "remotion",
                    "still",
                    "src/index.js",
                    args.composition_id,
                    str(preview_png),
                    "--frame=60",
                    "--log=error",
                ],
                cwd=str(remotion_dir),
            )
            if proc.returncode != 0 or not preview_png.is_file() or preview_png.stat().st_size == 0:
                raise RuntimeError("Still preview render failed or produced empty PNG")
            size_bytes = preview_png.stat().st_size
            status = "success"
            print(f"[STILL_OK] {preview_png} ({size_bytes} bytes)", flush=True)
        elif args.render_mode == "chunked":
            chunks = timings.get("chunks") or {}
            part_names = ("part1", "part2", "part3")
            for pname in part_names:
                if pname not in chunks or len(chunks[pname]) != 2:
                    raise ValueError(f"Missing chunk range '{pname}' in {timings_path}")

            part_files: list[Path] = []
            for pname in part_names:
                start_f, end_f = int(chunks[pname][0]), int(chunks[pname][1])
                part_mp4 = chunks_dir / f"{pname}.mp4"
                existing_ok, _, _, _, _ = _extract_probe_metrics(probe_media(part_mp4), require_audio=False)
                if existing_ok:
                    print(f"[CHUNK_CACHE_HIT] {part_mp4.name} ({start_f}-{end_f})", flush=True)
                else:
                    print(f"[RENDER_START] {pname} ({start_f}-{end_f})", flush=True)
                    _run_remotion_render(
                        remotion_dir=remotion_dir,
                        composition_id=args.composition_id,
                        target_mp4=part_mp4,
                        crf=str(args.crf),
                        concurrency=str(args.concurrency),
                        frame_range=f"{start_f}-{end_f}",
                        retries=args.chunk_retries,
                        require_audio=False,
                    )
                chunks_rendered.append(pname)
                part_files.append(part_mp4)

            concat_txt = chunks_dir / "concat.txt"
            concat_txt.write_text(
                "".join(f"file '{p.name}'\n" for p in part_files),
                encoding="utf-8",
            )
            subprocess.run(
                [
                    "ffmpeg",
                    "-y",
                    "-v",
                    "error",
                    "-f",
                    "concat",
                    "-safe",
                    "0",
                    "-i",
                    str(concat_txt),
                    "-c",
                    "copy",
                    "-movflags",
                    "+faststart",
                    str(final_mp4),
                ],
                check=True,
            )
            ok, duration_sec, size_bytes, codecs, reason = _extract_probe_metrics(
                probe_media(final_mp4), require_audio=True
            )
            if not ok:
                raise RuntimeError(f"Merged MP4 failed ffprobe validation: {reason}")
            status = "success"
            print(
                f"[RENDER_OK] {final_mp4.name} codecs={codecs} dur={duration_sec:.2f}s size={size_bytes / 1048576:.2f}MB",
                flush=True,
            )
        elif args.render_mode in ("preview_3min", "preview_1min"):
            fps = int(timings.get("fps") or 30)
            preview_sec = 60 if args.render_mode == "preview_1min" else 180
            total_frames = int(timings.get("totalFrames") or (fps * preview_sec + 1))
            max_end = max(1, total_frames - 1)
            default_end = min(fps * preview_sec, max_end)
            frame_range = args.frame_range.strip() or f"0-{default_end}"
            print(f"[{args.render_mode.upper()}_START] {final_mp4.name} frames={frame_range}", flush=True)
            duration_sec, size_bytes, codecs = _run_remotion_render(
                remotion_dir=remotion_dir,
                composition_id=args.composition_id,
                target_mp4=final_mp4,
                crf=str(args.crf),
                concurrency=str(args.concurrency),
                frame_range=frame_range,
                retries=args.chunk_retries,
                require_audio=True,
            )
            status = "success"
            print(
                f"[RENDER_OK] {final_mp4.name} codecs={codecs} dur={duration_sec:.2f}s size={size_bytes / 1048576:.2f}MB",
                flush=True,
            )
        else:
            duration_sec, size_bytes, codecs = _run_remotion_render(
                remotion_dir=remotion_dir,
                composition_id=args.composition_id,
                target_mp4=final_mp4,
                crf=str(args.crf),
                concurrency=str(args.concurrency),
                frame_range=args.frame_range.strip() or None,
                retries=args.chunk_retries,
                require_audio=True,
            )
            status = "success"
            print(
                f"[RENDER_OK] {final_mp4.name} codecs={codecs} dur={duration_sec:.2f}s size={size_bytes / 1048576:.2f}MB",
                flush=True,
            )
    except Exception as exc:
        error_msg = f"{exc.__class__.__name__}: {exc}"
        print(f"[RENDER_FAIL] {args.lesson_id}: {error_msg}", file=sys.stderr, flush=True)
    finally:
        _write_json_atomic(
            status_out,
            {
                "lesson_id": args.lesson_id,
                "composition_id": args.composition_id,
                "output_name": args.output_name,
                "render_mode": args.render_mode,
                "status": status,
                "duration_sec": round(duration_sec, 3),
                "size_bytes": size_bytes,
                "size_mb": round(size_bytes / 1048576, 2) if size_bytes else 0.0,
                "chunks_rendered": chunks_rendered,
                "error": error_msg,
            },
        )

    if status != "success":
        sys.exit(1)


if __name__ == "__main__":
    main()
