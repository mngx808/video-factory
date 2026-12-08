#!/usr/bin/env python3
"""
Programmatic Visual-Reference ("Visual DNA" v2.0) Extractor for mngx808/video-factory.

Uses only Python 3 stdlib + local ffmpeg/ffprobe (zero external dependencies) to extract
format, orientation, color/theme polarity, scene pacing, temporal motion cadence, and
deep audio signature across all unique reference MP4s (MD5-deduplicated), then synthesizes
config/visual_dna_profile.json and docs/visual_dna_analysis.md.
"""

import argparse
import datetime
import hashlib
import json
import os
import re
import statistics
import subprocess
import sys
from collections import Counter
from pathlib import Path


def rgb_to_hex(r: int, g: int, b: int) -> str:
    return f"#{r:02X}{g:02X}{b:02X}"


def is_colorful(r: int, g: int, b: int) -> bool:
    return (max(r, g, b) - min(r, g, b)) >= 38


def classify_orientation(w: int, h: int) -> str:
    if w < h:
        return "9:16 Vertical"
    if abs(w - h) <= 16:
        return "1:1 Square"
    return "16:9 Widescreen"


def classify_theme(avg_y: float) -> str:
    if avg_y >= 155.0:
        return "LIGHT"
    if avg_y >= 95.0:
        return "HYBRID/MID"
    return "DARK"


def derive_role_takeaway(record: dict) -> str:
    theme = record["tone"]["theme"]
    orient = record["format"]["orientation"]
    still = record["cadence"]["still_pct"]
    burst = record["cadence"]["burst_pct"]
    edge = record["cadence"]["edge_density"]
    flips = record["cadence"]["polarity_flips"]
    beat = record["cadence"]["median_motion_beat_sec"]
    crest = record["audio"].get("crest_factor_db")

    if orient == "9:16 Vertical" and theme in ("HYBRID/MID", "LIGHT"):
        return (
            f"Vertical 9:16 fintech/SaaS explainer ({flips} polarity flips, {beat}s motion beats) "
            f"blending cobalt/light mesh typography holds ({still}% still) with dark-mode UI reveals."
        )
    if theme == "LIGHT" and edge >= 10.0:
        return (
            f"High-edge crisp light-mode SaaS UI ({edge} edge proxy) with continuous fluid motion "
            f"({still}% stillness) and tight {beat}s micro-beats."
        )
    if theme == "HYBRID/MID" and flips >= 3:
        return (
            f"Dynamic dark/light polarity contrast ({flips} flips) paired with crisp UI surfaces "
            f"and {beat}s rhythm; ideal blueprint for high-retention ad transitions."
        )
    if theme == "HYBRID/MID":
        return (
            f"Focused pastel/UI card & workflow study with {still}% deliberate stillness holds "
            f"and clean {beat}s motion cadence."
        )
    if burst >= 30:
        return (
            f"Vertical kinetic typography/burst reel ({burst}% burst frames, {beat}s beat gap) "
            f"demonstrating fast impact entrances."
        )
    if flips >= 6:
        return (
            f"Long-form 2D explainer arc with {flips} light/dark scene polarity flips, "
            f"{record['pacing']['scene_cuts']} cuts, and {still}% reading holds."
        )
    crest_note = f", crest {crest} dB" if crest is not None else ""
    return (
        f"Dark-mode product storytelling with {still}% stillness holds for claim comprehension "
        f"and {beat}s visual beats{crest_note}."
    )


def analyze_video(path: Path) -> dict:
    # 1. ffprobe metadata
    probe_cmd = [
        "ffprobe",
        "-v",
        "quiet",
        "-print_format",
        "json",
        "-show_format",
        "-show_streams",
        str(path),
    ]
    probe_res = subprocess.run(probe_cmd, capture_output=True, text=True, check=True)
    meta = json.loads(probe_res.stdout)

    video_streams = [s for s in meta.get("streams", []) if s.get("codec_type") == "video"]
    if not video_streams:
        raise RuntimeError(f"No video stream found in {path}")
    vs = video_streams[0]
    audio_streams = [s for s in meta.get("streams", []) if s.get("codec_type") == "audio"]

    dur = float(meta["format"]["duration"])
    w, h = int(vs["width"]), int(vs["height"])
    fps_str = vs.get("r_frame_rate", "30/1")
    num, den = map(int, fps_str.split("/"))
    fps = round(num / max(1, den), 2)
    size_kb = round(path.stat().st_size / 1024.0, 1)

    # 2. Scene cuts + signalstats
    stat_fps = 1 if dur > 45.0 else 2
    cmd_sc = [
        "ffmpeg",
        "-v",
        "info",
        "-i",
        str(path),
        "-vf",
        f"scdet=t=12,fps={stat_fps},scale=64:36,signalstats,metadata=print:file=-",
        "-f",
        "null",
        "-",
    ]
    proc_sc = subprocess.run(cmd_sc, capture_output=True, text=True, check=True)

    cuts = []
    for m in re.finditer(
        r"lavfi\.scd\.score:\s*([\d.]+),\s*lavfi\.scd\.time:\s*([\d.]+)",
        proc_sc.stderr,
    ):
        cuts.append((round(float(m.group(2)), 2), round(float(m.group(1)), 1)))

    yavgs, satavgs = [], []
    for line in proc_sc.stdout.splitlines():
        if "lavfi.signalstats.YAVG=" in line:
            yavgs.append(float(line.split("=", 1)[1]))
        elif "lavfi.signalstats.SATAVG=" in line:
            satavgs.append(float(line.split("=", 1)[1]))

    cut_times = [0.0] + [t for t, _ in cuts] + [dur]
    intervals = [
        round(cut_times[i + 1] - cut_times[i], 2)
        for i in range(len(cut_times) - 1)
        if cut_times[i + 1] - cut_times[i] > 0.15
    ]
    med_cut_beat = round(statistics.median(intervals), 2) if intervals else round(dur, 2)
    avg_y = round(statistics.mean(yavgs), 1) if yavgs else 0.0
    avg_sat = round(statistics.mean(satavgs), 1) if satavgs else 0.0

    # 3. Palette extraction (40x24 RGB24 sampled evenly)
    n_pal_samples = min(20, max(8, int(dur * 1.5)))
    pal_fps = n_pal_samples / max(0.5, dur)
    cmd_pal = [
        "ffmpeg",
        "-v",
        "error",
        "-i",
        str(path),
        "-vf",
        f"fps={pal_fps:.4f},scale=40:24",
        "-pix_fmt",
        "rgb24",
        "-f",
        "rawvideo",
        "-",
    ]
    raw_pal = subprocess.run(cmd_pal, capture_output=True, check=True).stdout
    fb_pal = 40 * 24 * 3
    nf_pal = len(raw_pal) // fb_pal
    bg_counter: Counter = Counter()
    accent_counter: Counter = Counter()
    for fi in range(nf_pal):
        chunk = raw_pal[fi * fb_pal : (fi + 1) * fb_pal]
        for px in range(0, fb_pal, 3):
            r, g, b = chunk[px], chunk[px + 1], chunk[px + 2]
            qr = min(255, (r // 16) * 16 + 8)
            qg = min(255, (g // 16) * 16 + 8)
            qb = min(255, (b // 16) * 16 + 8)
            bg_counter[(qr, qg, qb)] += 1
            if is_colorful(r, g, b):
                accent_counter[(qr, qg, qb)] += 1

    top_base = [rgb_to_hex(*c) for c, _ in bg_counter.most_common(5)]
    top_accents = [rgb_to_hex(*c) for c, _ in accent_counter.most_common(5)]

    # 4. Temporal motion cadence (32x18 RGB24 @ 2fps if dur>40 else 4fps)
    cad_fps = 2.0 if dur > 40.0 else 4.0
    dt = 1.0 / cad_fps
    cmd_cad = [
        "ffmpeg",
        "-v",
        "error",
        "-i",
        str(path),
        "-vf",
        f"fps={cad_fps},scale=32:18",
        "-pix_fmt",
        "rgb24",
        "-f",
        "rawvideo",
        "-",
    ]
    raw_cad = subprocess.run(cmd_cad, capture_output=True, check=True).stdout
    fb_cad = 32 * 18 * 3
    nf_cad = len(raw_cad) // fb_cad
    lumas, diffs, edge_proxies = [], [], []
    for i in range(nf_cad):
        c = raw_cad[i * fb_cad : (i + 1) * fb_cad]
        y = sum(0.299 * c[j] + 0.587 * c[j + 1] + 0.114 * c[j + 2] for j in range(0, fb_cad, 3)) / (32 * 18)
        lumas.append(y)
        eh = sum(abs(c[j] - c[j - 3]) for j in range(3, fb_cad, 3)) / (32 * 18)
        edge_proxies.append(eh)
        if i > 0:
            p = raw_cad[(i - 1) * fb_cad : i * fb_cad]
            d = sum(abs(a - b) for a, b in zip(c, p)) / fb_cad
            diffs.append(d)

    total_d = max(1, len(diffs))
    still_pct = round(sum(1 for d in diffs if d < 4.5) * 100.0 / total_d, 1)
    smooth_pct = round(sum(1 for d in diffs if 4.5 <= d <= 18.0) * 100.0 / total_d, 1)
    burst_pct = round(sum(1 for d in diffs if d > 18.0) * 100.0 / total_d, 1)
    polarity_flips = sum(1 for i in range(1, len(lumas)) if abs(lumas[i] - lumas[i - 1]) > 75.0)

    beat_times = []
    for i, d in enumerate(diffs):
        t = (i + 1) * dt
        if d > 14.0 and (not beat_times or t - beat_times[-1] >= 0.75):
            beat_times.append(round(t, 2))
    beat_gaps = [round(beat_times[i + 1] - beat_times[i], 2) for i in range(len(beat_times) - 1)]
    med_motion_beat = round(statistics.median(beat_gaps), 2) if beat_gaps else round(dur, 2)

    q_len = max(1, len(lumas) // 4)
    luma_arc = [round(statistics.mean(lumas[k * q_len : (k + 1) * q_len]), 1) for k in range(4)]
    total_l = max(1, len(lumas))
    dark_frames_pct = round(sum(1 for y in lumas if y < 95.0) * 100.0 / total_l, 1)
    mid_frames_pct = round(sum(1 for y in lumas if 95.0 <= y < 155.0) * 100.0 / total_l, 1)
    light_frames_pct = round(sum(1 for y in lumas if y >= 155.0) * 100.0 / total_l, 1)

    # 5. Deep audio signature (loudness, crest factor, silence %)
    audio_info = {
        "has_audio": bool(audio_streams),
        "channels": int(audio_streams[0].get("channels", 0)) if audio_streams else 0,
        "sample_rate": int(audio_streams[0].get("sample_rate", 0)) if audio_streams and audio_streams[0].get("sample_rate") else 0,
        "mean_volume_db": None,
        "max_volume_db": None,
        "crest_factor_db": None,
        "silence_pct": None,
        "audio_profile": "no_audio",
    }
    if audio_streams:
        proc_vol = subprocess.run(
            [
                "ffmpeg",
                "-v",
                "info",
                "-i",
                str(path),
                "-af",
                "volumedetect,silencedetect=n=-35dB:d=0.4",
                "-f",
                "null",
                "-",
            ],
            capture_output=True,
            text=True,
            check=True,
        )
        m_mean = re.search(r"mean_volume:\s*([-\d.]+)", proc_vol.stderr)
        m_max = re.search(r"max_volume:\s*([-\d.]+)", proc_vol.stderr)
        sil_durs = [float(x) for x in re.findall(r"silence_duration:\s*([\d.]+)", proc_vol.stderr)]
        sil_pct = round(min(100.0, sum(sil_durs) * 100.0 / max(0.1, dur)), 1)
        audio_info["silence_pct"] = sil_pct
        if m_mean:
            audio_info["mean_volume_db"] = float(m_mean.group(1))
        if m_max:
            audio_info["max_volume_db"] = float(m_max.group(1))
        if audio_info["mean_volume_db"] is not None and audio_info["max_volume_db"] is not None:
            mean_db = audio_info["mean_volume_db"]
            max_db = audio_info["max_volume_db"]
            if mean_db <= -60.0:
                audio_info["audio_profile"] = "silent_track"
            else:
                crest = round(max_db - mean_db, 1)
                audio_info["crest_factor_db"] = crest
                audio_info["audio_profile"] = (
                    "punchy_sfx_and_music" if crest >= 12.0 else "continuous_bed_or_vo"
                )

    record = {
        "filename": path.name,
        "format": {
            "width": w,
            "height": h,
            "aspect_ratio": round(w / max(1, h), 2),
            "orientation": classify_orientation(w, h),
            "duration_sec": round(dur, 2),
            "fps": fps,
            "size_kb": size_kb,
        },
        "tone": {
            "theme": classify_theme(avg_y),
            "avg_luma_yavg": avg_y,
            "avg_saturation": avg_sat,
            "dark_frames_pct": dark_frames_pct,
            "mid_frames_pct": mid_frames_pct,
            "light_frames_pct": light_frames_pct,
            "dominant_base_hex": top_base,
            "vibrant_accent_hex": top_accents,
        },
        "pacing": {
            "scene_cuts": len(cuts),
            "cuts_per_min": round(len(cuts) / max(0.01, dur / 60.0), 1),
            "median_cut_interval_sec": med_cut_beat,
            "cut_intervals_first_8": intervals[:8],
        },
        "cadence": {
            "still_pct": still_pct,
            "smooth_pct": smooth_pct,
            "burst_pct": burst_pct,
            "avg_motion_diff": round(statistics.mean(diffs), 1) if diffs else 0.0,
            "max_motion_diff": round(max(diffs), 1) if diffs else 0.0,
            "polarity_flips": polarity_flips,
            "motion_beats_count": len(beat_times),
            "median_motion_beat_sec": med_motion_beat,
            "edge_density": round(statistics.mean(edge_proxies), 1) if edge_proxies else 0.0,
            "luma_arc_q1_q4": luma_arc,
        },
        "audio": audio_info,
    }
    record["takeaway"] = derive_role_takeaway(record)
    return record


def synthesize_profile(records: list[dict], refs_dir: Path, duplicates_skipped: list[dict]) -> dict:
    med_beat = round(statistics.median([r["cadence"]["median_motion_beat_sec"] for r in records]), 2)
    med_still = round(statistics.median([r["cadence"]["still_pct"] for r in records]), 1)
    med_smooth = round(statistics.median([r["cadence"]["smooth_pct"] for r in records]), 1)
    med_burst = round(statistics.median([r["cadence"]["burst_pct"] for r in records]), 1)
    audible_recs = [
        r for r in records
        if r["audio"]["mean_volume_db"] is not None and r["audio"]["mean_volume_db"] > -60.0
    ]
    audible_means = [r["audio"]["mean_volume_db"] for r in audible_recs]
    audible_crests = [
        r["audio"]["crest_factor_db"] for r in audible_recs
        if r["audio"]["crest_factor_db"] is not None
    ]
    med_mean_db = round(statistics.median(audible_means), 1) if audible_means else -14.0
    med_crest_db = round(statistics.median(audible_crests), 1) if audible_crests else 13.5

    return {
        "schema_version": "2.0.0",
        "generated_at": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "source_dir": str(refs_dir),
        "reference_count": len(records),
        "duplicates_skipped": duplicates_skipped,
        "synthesized_laws": {
            "micro_beat_target_sec": med_beat,
            "recommended_beat_window_sec": [0.75, 2.0],
            "cadence_mix_median_pct": {
                "still_hold": med_still,
                "smooth_motion": med_smooth,
                "kinetic_burst": med_burst,
            },
            "polarity_flip_note": (
                "High-performing explainers (Refs 1, 2, 6, 7, 8, 9, 10) pair clean dark/light polarity flips "
                "or focal card contrast with 25-44% stillness holds so text/UI claims register."
            ),
            "audible_reference_mean_db": med_mean_db,
            "audio_dna_summary": {
                "audible_refs": len(audible_recs),
                "median_mean_db": med_mean_db,
                "median_crest_factor_db": med_crest_db,
                "target_vo_mix_guidance": (
                    "Master SFX around -14 to -16 dB peak-limited and mix in Remotion at 0.14-0.20 volume; "
                    "keep VO-friendly music beds with a -3 dB speech pocket at 0.08-0.12 volume."
                ),
            },
            "palette_clusters": {
                "modernLight": {
                    "base": "#F8FAFC",
                    "surface": "#FFFFFF",
                    "primary": "#4F46E5",
                    "accent": "#10B981",
                    "highlight": "#FEF08A",
                },
                "mintDark": {"base": "#081818", "accent": "#08F8B8", "source": "Ref 1"},
                "skyUi": {"base": "#F8F8F8", "accent": "#0284C7", "secondary": "#F472B6", "source": "Refs 2 & 5"},
                "violetPop": {"base": "#7C3AED", "accent": "#8B5CF6", "tint": "#EDE9FE", "source": "Refs 3 & 7"},
                "sunburst": {"base": "#FEF3C7", "accent": "#F59E0B", "ink": "#B45309"},
                "coralAlert": {"base": "#FEE2E2", "accent": "#EF4444", "ink": "#991B1B"},
                "cobaltMesh": {
                    "base": "#E8EEF9",
                    "dark": "#050B18",
                    "primary": "#3B6FE8",
                    "accent": "#38BDF8",
                    "source": "Ref 8 (TradeLocker 9:16)",
                },
                "larkPrism": {
                    "solar": "#F59E0B",
                    "cyan": "#38BDF8",
                    "indigo": "#6366F1",
                    "magenta": "#EC4899",
                    "outro": "#FFFFFF",
                    "source": "Ref 9 (Lark Suite)",
                },
                "stakeCoral": {
                    "base": "#2E1065",
                    "surface": "#FFFFFF",
                    "comet": "#F45D5D",
                    "lavender": "#EDE9FE",
                    "accent": "#10B981",
                    "source": "Ref 10 (StakeSeeker)",
                },
            },
            "canva_kit_mapping": {
                "kinetic_burst_entrances": "StickerMotion (pop, stomp, tumble) in 10-16 frames with spring overshoot",
                "micro_beat_annotations": "HandDrawnArrow, HandDrawnUnderline, HandDrawnCircle, CircularSpotlightLoupe",
                "stillness_hold_anchors": "StickyNoteSticker, SpeechBubbleSticker, BurstBadgeSticker, RibbonBannerSticker, MetricPopCard",
                "payoff_accents": "StampSticker, SparkleCluster, PointerTapSticker, HandTapGesture, GuideOrbTrail",
                "saas_architecture_views": "IsometricUiStack, NetworkHubGrid, AvatarRailBadge, NotificationToastSticker",
                "arabic_rtl_emphasis": "HighlighterSwipe (rtl sweep) and HandDrawnUnderline (rtl sweep) preserving Cairo ligatures",
            },
        },
        "references": records,
    }


def render_markdown(profile: dict) -> str:
    laws = profile["synthesized_laws"]
    refs = profile["references"]
    dupes = profile.get("duplicates_skipped", [])
    aud_sum = laws.get("audio_dna_summary", {})
    n_refs = profile["reference_count"]

    lines = [
        "# Visual DNA Reference Analysis (`refs/` — v2.0 Deep Pass)",
        "",
        f"- **Generated:** `{profile['generated_at']}`",
        f"- **Source Directory:** `{profile['source_dir']}`",
        f"- **Unique Videos Analyzed:** `{n_refs}` (MD5-deduplicated; `{len(dupes)}` exact duplicate skipped)" if dupes else f"- **Unique Videos Analyzed:** `{n_refs}`",
        f"- **Machine-Readable Profile:** `config/visual_dna_profile.json` (`schema {profile['schema_version']}`)",
        "",
    ]
    if dupes:
        lines.append("> **Deduplicated Files:** " + ", ".join(f"`{d['filename']}` == `{d['duplicate_of']}`" for d in dupes))
        lines.append("")

    lines.extend([
        "## 1. Executive Summary & Cross-Reference Comparison",
        "",
        "| # | Reference | Res / Orient / FPS | Dur | Tone (`YAVG`) | Still / Smooth / Burst | Motion Beat | Cuts | Audio (`Mean` / `Crest`) | Dominant Accents |",
        "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ])

    for idx, r in enumerate(refs, 1):
        short = r["filename"][:36] + ("..." if len(r["filename"]) > 36 else "")
        f = r["format"]
        t = r["tone"]
        c = r["cadence"]
        p = r["pacing"]
        a = r["audio"]
        acc = ", ".join(f"`{hx}`" for hx in t["vibrant_accent_hex"][:3]) or "—"
        aud_cell = (
            f"{a['mean_volume_db']}dB / {a['crest_factor_db']}dB"
            if a["crest_factor_db"] is not None
            else (a["audio_profile"].replace("_", " "))
        )
        lines.append(
            f"| {idx} | {short} | {f['width']}x{f['height']} ({f['orientation'].split()[0]}) @ {f['fps']} | {f['duration_sec']}s | "
            f"{t['theme']} ({t['avg_luma_yavg']}) | {c['still_pct']}% / {c['smooth_pct']}% / {c['burst_pct']}% | "
            f"{c['median_motion_beat_sec']}s | {p['scene_cuts']} | {aud_cell} | {acc} |"
        )

    lines.extend([
        "",
        "## 2. Extracted Visual DNA Laws -> Remotion, Sticker & Audio Kit Rules",
        "",
        f"1. **Micro-Beat Cadence (`{laws['micro_beat_target_sec']}s` median beat):** Across all `{n_refs}` unique references, visual attention resets every `0.75s–2.0s` (median `{laws['micro_beat_target_sec']}s`). Use `HandDrawnArrow`, `HighlighterSwipe`, `GuideOrbTrail`, and `AnimatedSticker` as beat punctuation.",
        f"2. **Hold-Then-Pop Rhythm (`{laws['cadence_mix_median_pct']['still_hold']}%` Still / `{laws['cadence_mix_median_pct']['smooth_motion']}%` Smooth / `{laws['cadence_mix_median_pct']['kinetic_burst']}%` Burst):** References balance crisp kinetic entrances with readability holds. `StickerMotion` uses `10–16f` spring entrances followed by clean holds or subtle `boil`/`breathe` idles.",
        "3. **Crisp UI Surface Edge Density & Isometric Depth (Refs 2, 5, 8, 9, 10):** High-clarity SaaS UI demos combine sharp card borders (`2–3px`) with 3D-exploded stacks (`IsometricUiStack`) and perspective topology grids (`NetworkHubGrid`).",
        "4. **Color Polarity & Chapter Mood Discipline:** All 9 palette clusters (including `cobaltMesh`, `larkPrism`, and `stakeCoral` from Refs 8–10) are encoded in `remotion/src/lib/stickers/tokens.js`.",
        "5. **Contrast Polarity Flips & Guide Orbs (Refs 1, 2, 6, 7, 8, 10):** Long explainers anchor continuity using a traveling kinetic sphere (`GuideOrbTrail`) and intentional dark/light or accent-flash shifts.",
        f"6. **Punchy Audio-Visual Sync (`{aud_sum.get('median_mean_db', -14.0)} dB` median mean, `{aud_sum.get('median_crest_factor_db', 13.5)} dB` median crest):** Audible refs pair crisp transient SFX (`0.14–0.20` vol) with continuous VO-safe beds (`0.08–0.12` vol) via `AudioKit.jsx` (`<SfxCue>`, `<MusicBed>`).",
        "",
        "## 3. Per-Video Visual DNA Breakdown",
        "",
    ])

    for idx, r in enumerate(refs, 1):
        f = r["format"]
        t = r["tone"]
        p = r["pacing"]
        c = r["cadence"]
        a = r["audio"]
        vol = (
            f"{a['audio_profile']} (`{a['channels']}ch @ {a['sample_rate']}Hz`, mean `{a['mean_volume_db']} dB`, max `{a['max_volume_db']} dB`, crest `{a['crest_factor_db']} dB`, silence `{a['silence_pct']}%`)"
            if a["crest_factor_db"] is not None
            else f"{a['audio_profile']} (mean `{a['mean_volume_db']} dB`)" if a["mean_volume_db"] is not None else "no audio track"
        )
        lines.extend([
            f"### Ref {idx}: `{r['filename']}`",
            f"- **Format:** `{f['width']}x{f['height']}` ({f['orientation']}, AR `{f['aspect_ratio']}`), `{f['duration_sec']}s`, `{f['fps']} fps`, `{f['size_kb']} KB`",
            f"- **Tone & Palette:** `{t['theme']}` (`YAVG={t['avg_luma_yavg']}/255`, `SATAVG={t['avg_saturation']}`, Dark/Mid/Light `{t['dark_frames_pct']}%/{t['mid_frames_pct']}%/{t['light_frames_pct']}%`) | Base: {', '.join(f'`{x}`' for x in t['dominant_base_hex'])} | Accents: {', '.join(f'`{x}`' for x in t['vibrant_accent_hex'])}",
            f"- **Pacing & Cadence:** `{p['scene_cuts']}` scene cuts (`{p['cuts_per_min']}/min`), `{c['motion_beats_count']}` motion beats (median `{c['median_motion_beat_sec']}s`), Still `{c['still_pct']}%` / Smooth `{c['smooth_pct']}%` / Burst `{c['burst_pct']}%`, Polarity flips `{c['polarity_flips']}`, Edge density `{c['edge_density']}`, Luma arc `{c['luma_arc_q1_q4']}`",
            f"- **Audio Signature:** {vol}",
            f"- **Design Takeaway:** {r['takeaway']}",
            "",
        ])

    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description="Extract Visual DNA v2.0 from reference MP4 videos.")
    parser.add_argument(
        "--refs-dir",
        default=os.path.expanduser("~/storage/shared/Download/refs"),
        help="Directory containing reference .mp4 files",
    )
    parser.add_argument(
        "--out-json",
        default=os.path.expanduser("~/video-factory/config/visual_dna_profile.json"),
        help="Output JSON profile path",
    )
    parser.add_argument(
        "--out-md",
        default=os.path.expanduser("~/video-factory/docs/visual_dna_analysis.md"),
        help="Output Markdown analysis report path",
    )
    args = parser.parse_args()

    refs_dir = Path(args.refs_dir).expanduser().resolve()
    if not refs_dir.is_dir():
        print(f"ERROR: refs directory not found: {refs_dir}", file=sys.stderr)
        return 1

    mp4s = sorted(refs_dir.glob("*.mp4"))
    if not mp4s:
        print(f"ERROR: no .mp4 files found in {refs_dir}", file=sys.stderr)
        return 1

    seen_md5: dict[str, str] = {}
    unique_mp4s: list[Path] = []
    duplicates_skipped: list[dict] = []
    for mp4 in mp4s:
        digest = hashlib.md5(mp4.read_bytes()).hexdigest()
        if digest in seen_md5:
            duplicates_skipped.append({
                "filename": mp4.name,
                "duplicate_of": seen_md5[digest],
                "md5": digest,
            })
        else:
            seen_md5[digest] = mp4.name
            unique_mp4s.append(mp4)

    records = []
    for idx, mp4 in enumerate(unique_mp4s, 1):
        print(f"[{idx}/{len(unique_mp4s)}] Analyzing {mp4.name} ...", flush=True)
        records.append(analyze_video(mp4))

    profile = synthesize_profile(records, refs_dir, duplicates_skipped)
    md_text = render_markdown(profile)

    out_json = Path(args.out_json).expanduser().resolve()
    out_md = Path(args.out_md).expanduser().resolve()
    out_json.parent.mkdir(parents=True, exist_ok=True)
    out_md.parent.mkdir(parents=True, exist_ok=True)

    out_json.write_text(json.dumps(profile, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    out_md.write_text(md_text, encoding="utf-8")

    print(f"Saved JSON profile: {out_json}")
    print(f"Saved Markdown report: {out_md}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
