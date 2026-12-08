#!/usr/bin/env python3
"""
Curated Kenney CC0 Interface & UI Sound Library Fetcher + MP3 Masterer.

Downloads 60 verified CC0 studio UI/interface WAVs from Calinou's Kenney mirrors,
trims leading silence, normalizes/limits peak to -1.5 dBFS, encodes to 44.1 kHz
stereo 128 kbps MP3s in remotion/public/sfx/, validates via ffprobe, and writes
remotion/public/sfx/kenney_manifest.json for merging into sfx/catalog.json.
"""
from __future__ import annotations

import argparse
import concurrent.futures
import json
import subprocess
import sys
import tempfile
import urllib.error
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_SFX_DIR = REPO_ROOT / "remotion" / "public" / "sfx"

IFACE_BASE = "https://raw.githubusercontent.com/Calinou/kenney-interface-sounds/master/addons/kenney_interface_sounds"
UI_BASE = "https://raw.githubusercontent.com/Calinou/kenney-ui-audio/master/addons/kenney_ui_audio"
LICENSE_STR = "CC0-1.0 (Kenney.nl Interface & UI Audio)"

# (clean_id, url, category, recommended_volume)
KENNEY_SPECS: list[tuple[str, str, str, float]] = [
    # UI Clicks & Taps (12)
    ("ui_click_1", f"{IFACE_BASE}/click_001.wav", "ui_clicks", 0.16),
    ("ui_click_2", f"{IFACE_BASE}/click_002.wav", "ui_clicks", 0.16),
    ("ui_click_3", f"{IFACE_BASE}/click_003.wav", "ui_clicks", 0.16),
    ("ui_click_4", f"{IFACE_BASE}/click_004.wav", "ui_clicks", 0.16),
    ("ui_click_5", f"{IFACE_BASE}/click_005.wav", "ui_clicks", 0.16),
    ("ui_mouse_click", f"{UI_BASE}/mouseclick1.wav", "ui_clicks", 0.16),
    ("ui_mouse_release", f"{UI_BASE}/mouserelease1.wav", "ui_clicks", 0.15),
    ("ui_rollover_1", f"{UI_BASE}/rollover1.wav", "ui_clicks", 0.14),
    ("ui_rollover_2", f"{UI_BASE}/rollover2.wav", "ui_clicks", 0.14),
    ("ui_rollover_3", f"{UI_BASE}/rollover3.wav", "ui_clicks", 0.14),
    ("ui_select_soft", f"{IFACE_BASE}/select_001.wav", "ui_clicks", 0.16),
    ("ui_select_crisp", f"{IFACE_BASE}/select_002.wav", "ui_clicks", 0.16),
    # Switches & Toggles (8)
    ("ui_toggle_on", f"{IFACE_BASE}/toggle_001.wav", "ui_toggles", 0.17),
    ("ui_toggle_off", f"{IFACE_BASE}/toggle_002.wav", "ui_toggles", 0.17),
    ("ui_toggle_soft", f"{IFACE_BASE}/toggle_003.wav", "ui_toggles", 0.16),
    ("ui_switch_1", f"{IFACE_BASE}/switch_001.wav", "ui_toggles", 0.16),
    ("ui_switch_2", f"{IFACE_BASE}/switch_002.wav", "ui_toggles", 0.16),
    ("ui_switch_3", f"{IFACE_BASE}/switch_003.wav", "ui_toggles", 0.16),
    ("ui_switch_4", f"{IFACE_BASE}/switch_004.wav", "ui_toggles", 0.16),
    ("ui_switch_5", f"{IFACE_BASE}/switch_005.wav", "ui_toggles", 0.16),
    # Open / Close / Pop Windows (12)
    ("ui_maximize_1", f"{IFACE_BASE}/maximize_001.wav", "ui_windows", 0.17),
    ("ui_maximize_2", f"{IFACE_BASE}/maximize_002.wav", "ui_windows", 0.17),
    ("ui_maximize_3", f"{IFACE_BASE}/maximize_003.wav", "ui_windows", 0.17),
    ("ui_maximize_4", f"{IFACE_BASE}/maximize_004.wav", "ui_windows", 0.17),
    ("ui_minimize_1", f"{IFACE_BASE}/minimize_001.wav", "ui_windows", 0.17),
    ("ui_minimize_2", f"{IFACE_BASE}/minimize_002.wav", "ui_windows", 0.17),
    ("ui_minimize_3", f"{IFACE_BASE}/minimize_003.wav", "ui_windows", 0.17),
    ("ui_minimize_4", f"{IFACE_BASE}/minimize_004.wav", "ui_windows", 0.17),
    ("ui_open_1", f"{IFACE_BASE}/open_001.wav", "ui_windows", 0.17),
    ("ui_open_2", f"{IFACE_BASE}/open_002.wav", "ui_windows", 0.17),
    ("ui_close_1", f"{IFACE_BASE}/close_001.wav", "ui_windows", 0.17),
    ("ui_close_2", f"{IFACE_BASE}/close_002.wav", "ui_windows", 0.17),
    # Confirmations, Glass & Plucks (10)
    ("ui_confirm_1", f"{IFACE_BASE}/confirmation_001.wav", "ui_payoffs", 0.18),
    ("ui_confirm_2", f"{IFACE_BASE}/confirmation_002.wav", "ui_payoffs", 0.18),
    ("ui_confirm_3", f"{IFACE_BASE}/confirmation_003.wav", "ui_payoffs", 0.18),
    ("ui_confirm_4", f"{IFACE_BASE}/confirmation_004.wav", "ui_payoffs", 0.18),
    ("ui_glass_1", f"{IFACE_BASE}/glass_001.wav", "ui_payoffs", 0.16),
    ("ui_glass_2", f"{IFACE_BASE}/glass_002.wav", "ui_payoffs", 0.16),
    ("ui_glass_3", f"{IFACE_BASE}/glass_003.wav", "ui_payoffs", 0.16),
    ("ui_glass_4", f"{IFACE_BASE}/glass_004.wav", "ui_payoffs", 0.16),
    ("ui_pluck_1", f"{IFACE_BASE}/pluck_001.wav", "ui_payoffs", 0.17),
    ("ui_pluck_2", f"{IFACE_BASE}/pluck_002.wav", "ui_payoffs", 0.17),
    # Alerts, Questions & Errors (8)
    ("ui_error_1", f"{IFACE_BASE}/error_001.wav", "ui_alerts", 0.17),
    ("ui_error_2", f"{IFACE_BASE}/error_002.wav", "ui_alerts", 0.17),
    ("ui_error_3", f"{IFACE_BASE}/error_003.wav", "ui_alerts", 0.17),
    ("ui_error_4", f"{IFACE_BASE}/error_004.wav", "ui_alerts", 0.17),
    ("ui_question_1", f"{IFACE_BASE}/question_001.wav", "ui_alerts", 0.17),
    ("ui_question_2", f"{IFACE_BASE}/question_002.wav", "ui_alerts", 0.17),
    ("ui_question_3", f"{IFACE_BASE}/question_003.wav", "ui_alerts", 0.17),
    ("ui_bong_deep", f"{IFACE_BASE}/bong_001.wav", "ui_alerts", 0.18),
    # Motion, Drops, Scratches & Ticks (10)
    ("ui_drop_1", f"{IFACE_BASE}/drop_001.wav", "ui_motion", 0.16),
    ("ui_drop_2", f"{IFACE_BASE}/drop_002.wav", "ui_motion", 0.16),
    ("ui_drop_3", f"{IFACE_BASE}/drop_003.wav", "ui_motion", 0.16),
    ("ui_glitch_1", f"{IFACE_BASE}/glitch_001.wav", "ui_motion", 0.15),
    ("ui_glitch_2", f"{IFACE_BASE}/glitch_002.wav", "ui_motion", 0.15),
    ("ui_glitch_3", f"{IFACE_BASE}/glitch_003.wav", "ui_motion", 0.15),
    ("ui_scratch_1", f"{IFACE_BASE}/scratch_001.wav", "ui_motion", 0.15),
    ("ui_scratch_2", f"{IFACE_BASE}/scratch_002.wav", "ui_motion", 0.15),
    ("ui_scroll_1", f"{IFACE_BASE}/scroll_001.wav", "ui_motion", 0.15),
    ("ui_tick_1", f"{IFACE_BASE}/tick_001.wav", "ui_motion", 0.15),
]


def _probe_duration(path: Path) -> float | None:
    proc = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=nw=1:nk=1",
            str(path),
        ],
        capture_output=True,
        text=True,
    )
    if proc.returncode != 0:
        return None
    try:
        dur = float(proc.stdout.strip())
        return round(dur, 3) if dur > 0.01 else None
    except ValueError:
        return None


def _process_one(
    spec: tuple[str, str, str, float],
    sfx_dir: Path,
    tmp_dir: Path,
    force: bool,
) -> dict:
    sid, url, cat, rec_vol = spec
    dst = sfx_dir / f"{sid}.mp3"

    if not force and dst.is_file() and dst.stat().st_size > 256:
        dur = _probe_duration(dst)
        if dur is not None:
            return {
                "id": sid,
                "file": dst.name,
                "category": cat,
                "durationSec": dur,
                "bytes": dst.stat().st_size,
                "recommendedVolume": rec_vol,
                "source": "kenney_cc0",
                "license": LICENSE_STR,
                "status": "cached",
            }

    raw_wav = tmp_dir / f"{sid}.wav"
    req = urllib.request.Request(url, headers={"User-Agent": "video-factory-sfx-fetcher/2.0"})
    try:
        with urllib.request.urlopen(req, timeout=20.0) as resp:
            if resp.status != 200:
                return {"id": sid, "status": "failed"}
            raw_wav.write_bytes(resp.read())
    except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError, OSError):
        return {"id": sid, "status": "failed"}

    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-i",
            str(raw_wav),
            "-af",
            "silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.005,"
            "aformat=channel_layouts=stereo,alimiter=limit=-1.5dB:level=disabled",
            "-ar",
            "44100",
            "-ac",
            "2",
            "-codec:a",
            "libmp3lame",
            "-b:a",
            "128k",
            str(dst),
        ],
        check=True,
    )
    dur = _probe_duration(dst)
    if dur is None:
        dst.unlink(missing_ok=True)
        return {"id": sid, "status": "failed"}

    return {
        "id": sid,
        "file": dst.name,
        "category": cat,
        "durationSec": dur,
        "bytes": dst.stat().st_size,
        "recommendedVolume": rec_vol,
        "source": "kenney_cc0",
        "license": LICENSE_STR,
        "status": "downloaded",
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Fetch & master 60 Kenney CC0 SFX to stereo MP3")
    parser.add_argument("--sfx-dir", default=str(DEFAULT_SFX_DIR))
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--workers", type=int, default=6)
    args = parser.parse_args()

    sfx_dir = Path(args.sfx_dir).expanduser().resolve()
    sfx_dir.mkdir(parents=True, exist_ok=True)

    results: list[dict] = []
    with tempfile.TemporaryDirectory(prefix="kenney_sfx_") as tmp:
        tmp_dir = Path(tmp)
        with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, args.workers)) as pool:
            futs = [pool.submit(_process_one, spec, sfx_dir, tmp_dir, args.force) for spec in KENNEY_SPECS]
            for fut in concurrent.futures.as_completed(futs):
                results.append(fut.result())

    order_map = {s[0]: idx for idx, s in enumerate(KENNEY_SPECS)}
    ok = [r for r in results if r["status"] in ("cached", "downloaded")]
    failed = [r for r in results if r["status"] == "failed"]
    ok.sort(key=lambda r: order_map.get(r["id"], 999))

    cached_n = sum(1 for r in ok if r["status"] == "cached")
    dl_n = sum(1 for r in ok if r["status"] == "downloaded")
    total_kb = sum(r["bytes"] for r in ok) / 1024.0

    manifest_entries = [{k: v for k, v in r.items() if k != "status"} for r in ok]
    manifest_path = sfx_dir / "kenney_manifest.json"
    manifest_path.write_text(json.dumps(manifest_entries, indent=2) + "\n", encoding="utf-8")

    print(
        f"KENNEY_SFX_READY: total={len(ok)} (cached={cached_n}, downloaded={dl_n}, "
        f"failed={len(failed)}), size={total_kb:.1f} KB"
    )
    if failed:
        print("FAILED_KENNEY:", ", ".join(r["id"] for r in failed), file=sys.stderr)
    return 0 if len(ok) >= 50 else 1


if __name__ == "__main__":
    raise SystemExit(main())
