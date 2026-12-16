#!/usr/bin/env python3
"""
Mandatory Post-TTS Audio QC Gate (Colab Factory)
Detects glitches, digital zero-dropouts, excessive mute gaps, clipping,
clicks/pops, static/vocoder noise bursts, loudness anomalies, and F0/speech-rate drift.
Exits non-zero (1) on FAIL so no TTS pipeline can ship defective audio.
"""
import argparse
import json
import os
import sys
import numpy as np
import soundfile as sf
import librosa

DEFAULT_THRESHOLDS = {
    "raw_ref": {
        "min_sample_rate": 16000,
        "min_duration_sec": 1.0,
        "max_duration_sec": 180.0,
        "min_chars_per_sec": 5.5,
        "max_chars_per_sec": 26.0,
        "max_zero_run_ms": 35.0,
        "zero_amp_eps": 1e-4,
        "silence_db": -45.0,
        "max_internal_silence_sec": 1.6,
        "min_active_speech_ratio": 0.45,
        "clip_amp": 0.995,
        "max_clipped_ratio": 0.001,
        "max_consecutive_clipped": 6,
        "click_min_step": 0.35,
        "click_local_ratio": 18.0,
        "max_isolated_clicks": 1,
        "noise_flatness_thresh": 0.45,
        "noise_rms_db_thresh": -28.0,
        "max_noise_burst_sec": 0.35,
        "min_active_rms_db": -32.0,
        "max_active_rms_db": -5.0,
        "min_voiced_ratio": 0.18,
        "min_f0_hz": 80.0,
        "max_f0_hz": 290.0,
    },
    "prod_clip": {
        "min_sample_rate": 16000,
        "min_duration_sec": 0.6,
        "max_duration_sec": 180.0,
        "min_chars_per_sec": 6.5,
        "max_chars_per_sec": 30.0,
        "max_zero_run_ms": 85.0,
        "zero_amp_eps": 1e-4,
        "silence_db": -45.0,
        "max_internal_silence_sec": 0.6,
        "min_active_speech_ratio": 0.55,
        "clip_amp": 0.995,
        "max_clipped_ratio": 0.001,
        "max_consecutive_clipped": 5,
        "click_min_step": 0.35,
        "click_local_ratio": 18.0,
        "max_isolated_clicks": 1,
        "noise_flatness_thresh": 0.45,
        "noise_rms_db_thresh": -28.0,
        "max_noise_burst_sec": 0.30,
        "min_active_rms_db": -26.0,
        "max_active_rms_db": -6.0,
        "min_voiced_ratio": 0.20,
        "min_f0_hz": 80.0,
        "max_f0_hz": 290.0,
    },
}


def longest_true_run(mask: np.ndarray) -> int:
    if mask.size == 0 or not np.any(mask):
        return 0
    padded = np.concatenate(([False], mask, [False]))
    diff = np.diff(padded.astype(np.int8))
    starts = np.where(diff == 1)[0]
    ends = np.where(diff == -1)[0]
    return int(np.max(ends - starts)) if starts.size else 0


def analyze_audio(path: str, mode: str = "raw_ref", transcript: str = "", overrides: dict = None) -> dict:
    cfg = dict(DEFAULT_THRESHOLDS[mode])
    if overrides:
        cfg.update(overrides)

    failures = []
    warnings = []
    metrics = {"file": path, "mode": mode}

    if not os.path.isfile(path) or os.path.getsize(path) < 1024:
        return {
            "passed": False,
            "file": path,
            "mode": mode,
            "failures": ["file_missing_or_too_small"],
            "warnings": [],
            "metrics": metrics,
        }

    try:
        data, sr = sf.read(path, always_2d=False)
    except Exception as e:
        return {
            "passed": False,
            "file": path,
            "mode": mode,
            "failures": [f"unreadable_audio: {e}"],
            "warnings": [],
            "metrics": metrics,
        }

    if data.ndim > 1:
        x = np.mean(data, axis=1).astype(np.float32)
        channels = int(data.shape[1])
    else:
        x = data.astype(np.float32)
        channels = 1

    if not np.all(np.isfinite(x)):
        failures.append("non_finite_samples_nan_or_inf")
        x = np.nan_to_num(x, nan=0.0, posinf=1.0, neginf=-1.0)

    n = len(x)
    dur = float(n / sr) if sr > 0 else 0.0
    metrics.update({"sample_rate": int(sr), "channels": channels, "duration_sec": round(dur, 3)})

    if sr < cfg["min_sample_rate"]:
        failures.append(f"sample_rate_too_low ({sr} < {cfg['min_sample_rate']})")
    if dur < cfg["min_duration_sec"]:
        failures.append(f"duration_too_short ({dur:.2f}s < {cfg['min_duration_sec']}s)")
    if dur > cfg["max_duration_sec"]:
        failures.append(f"duration_too_long ({dur:.2f}s > {cfg['max_duration_sec']}s)")

    if transcript:
        clean_chars = len("".join(transcript.split()))
        cps = clean_chars / max(dur, 1e-6)
        metrics["transcript_chars"] = clean_chars
        metrics["chars_per_sec"] = round(cps, 2)
        if cps < cfg["min_chars_per_sec"]:
            failures.append(f"speaking_rate_too_slow_possible_hallucination ({cps:.2f} cps < {cfg['min_chars_per_sec']})")
        elif cps > cfg["max_chars_per_sec"]:
            failures.append(f"speaking_rate_too_fast_possible_truncation ({cps:.2f} cps > {cfg['max_chars_per_sec']})")

    # Frame RMS (20ms win, 10ms hop)
    win = max(1, int(sr * 0.020))
    hop = max(1, int(sr * 0.010))
    rms = librosa.feature.rms(y=x, frame_length=win, hop_length=hop, center=False)[0]
    rms_db = 20.0 * np.log10(np.maximum(rms, 1e-8))
    active_frames = rms_db > cfg["silence_db"]
    active_idx = np.where(active_frames)[0]

    if active_idx.size == 0:
        failures.append("completely_silent_audio")
        metrics["active_speech_ratio"] = 0.0
        return {"passed": False, "file": path, "mode": mode, "failures": failures, "warnings": warnings, "metrics": metrics}

    first_f, last_f = int(active_idx[0]), int(active_idx[-1])
    active_ratio = float(np.mean(active_frames))
    leading_sil_s = float(first_f * hop / sr)
    trailing_sil_s = float(max(0, (len(rms) - 1 - last_f) * hop / sr))
    internal_sil_mask = ~active_frames[first_f : last_f + 1]
    max_int_sil_s = float(longest_true_run(internal_sil_mask) * hop / sr)

    metrics["active_speech_ratio"] = round(active_ratio, 3)
    metrics["leading_silence_sec"] = round(leading_sil_s, 3)
    metrics["trailing_silence_sec"] = round(trailing_sil_s, 3)
    metrics["max_internal_silence_sec"] = round(max_int_sil_s, 3)

    if active_ratio < cfg["min_active_speech_ratio"]:
        failures.append(f"low_active_speech_ratio ({active_ratio:.2f} < {cfg['min_active_speech_ratio']})")
    if max_int_sil_s > cfg["max_internal_silence_sec"]:
        failures.append(f"excessive_internal_silence_gap ({max_int_sil_s:.2f}s > {cfg['max_internal_silence_sec']}s)")

    # Hard digital dropout (zero-run inside active speech span)
    s0 = first_f * hop
    s1 = min(n, last_f * hop + win)
    x_active_span = x[s0:s1]
    zero_mask = np.abs(x_active_span) < cfg["zero_amp_eps"]
    max_zero_run_ms = float(longest_true_run(zero_mask) * 1000.0 / sr)
    metrics["max_internal_zero_run_ms"] = round(max_zero_run_ms, 2)
    if max_zero_run_ms >= cfg["max_zero_run_ms"]:
        failures.append(f"digital_zero_dropout ({max_zero_run_ms:.1f}ms >= {cfg['max_zero_run_ms']}ms)")

    # Clipping / Saturation
    peak = float(np.max(np.abs(x)))
    clip_mask = np.abs(x) >= cfg["clip_amp"]
    clipped_ratio = float(np.mean(clip_mask))
    max_consec_clip = longest_true_run(clip_mask)
    metrics["peak_amp"] = round(peak, 4)
    metrics["clipped_ratio"] = round(clipped_ratio, 6)
    metrics["max_consecutive_clipped"] = max_consec_clip
    if clipped_ratio > cfg["max_clipped_ratio"]:
        failures.append(f"excessive_clipping_ratio ({clipped_ratio:.5f} > {cfg['max_clipped_ratio']})")
    if max_consec_clip >= cfg["max_consecutive_clipped"]:
        failures.append(f"consecutive_clipped_samples ({max_consec_clip} >= {cfg['max_consecutive_clipped']})")

    # Click / Pop / Isolated Impulse Discontinuity (context-aware: ignores natural loud plosives/sibilants)
    diffs = np.abs(np.diff(x))
    max_step = float(np.max(diffs)) if diffs.size else 0.0
    blk = max(16, int(sr * 0.002))
    iso_clicks = 0
    max_spike_ratio = 0.0
    for offset in (0, blk // 2):
        sub = diffs[offset:]
        n_blk = len(sub) // blk
        if n_blk > 0:
            mat = sub[: n_blk * blk].reshape(n_blk, blk)
            b_max = np.max(mat, axis=1)
            b_med = np.median(mat, axis=1)
            ratios = b_max / np.maximum(b_med, 1e-4)
            hits = (b_max > cfg["click_min_step"]) & (ratios > cfg["click_local_ratio"])
            iso_clicks = max(iso_clicks, int(np.sum(hits)))
            if ratios.size:
                max_spike_ratio = max(max_spike_ratio, float(np.max(ratios[b_max > cfg["click_min_step"]])) if np.any(b_max > cfg["click_min_step"]) else 0.0)
    metrics["max_sample_step"] = round(max_step, 4)
    metrics["isolated_click_count"] = iso_clicks
    metrics["max_click_spike_ratio"] = round(max_spike_ratio, 2)
    if iso_clicks > cfg["max_isolated_clicks"]:
        failures.append("isolated_clicks_or_pops (count={} > {}, max_ratio={:.1f}x)".format(
            iso_clicks, cfg["max_isolated_clicks"], max_spike_ratio
        ))

    # Static / Vocoder Noise-Burst Detection via Spectral Flatness
    n_fft = 512
    flat = librosa.feature.spectral_flatness(y=x, n_fft=n_fft, hop_length=hop, center=False)[0]
    m_len = min(len(flat), len(rms_db))
    noise_mask = (flat[:m_len] > cfg["noise_flatness_thresh"]) & (rms_db[:m_len] > cfg["noise_rms_db_thresh"])
    max_noise_burst_s = float(longest_true_run(noise_mask) * hop / sr)
    metrics["max_noise_burst_sec"] = round(max_noise_burst_s, 3)
    if max_noise_burst_s > cfg["max_noise_burst_sec"]:
        failures.append(f"static_or_vocoder_noise_burst ({max_noise_burst_s:.2f}s > {cfg['max_noise_burst_sec']}s)")

    # Active Speech Loudness
    active_rms_db = float(np.median(rms_db[active_frames]))
    metrics["median_active_rms_db"] = round(active_rms_db, 2)
    if active_rms_db < cfg["min_active_rms_db"]:
        failures.append(f"audio_too_quiet ({active_rms_db:.1f} dBFS < {cfg['min_active_rms_db']})")
    elif active_rms_db > cfg["max_active_rms_db"]:
        failures.append(f"audio_too_loud_slammed ({active_rms_db:.1f} dBFS > {cfg['max_active_rms_db']})")

    # Pitch (F0) & Voiced Speech Check
    f0 = librosa.yin(x, fmin=65, fmax=400, sr=sr, frame_length=2048, hop_length=hop)
    m_f0 = min(len(f0), len(active_frames))
    voiced_f0 = f0[:m_f0][active_frames[:m_f0] & (f0[:m_f0] > 70) & (f0[:m_f0] < 380)]
    voiced_ratio = float(len(voiced_f0) / max(1, len(f0)))
    median_f0 = float(np.median(voiced_f0)) if voiced_f0.size else 0.0
    metrics["voiced_ratio"] = round(voiced_ratio, 3)
    metrics["median_f0_hz"] = round(median_f0, 1)

    if voiced_ratio < cfg["min_voiced_ratio"]:
        failures.append(f"low_voiced_speech_ratio ({voiced_ratio:.2f} < {cfg['min_voiced_ratio']})")
    if median_f0 < cfg["min_f0_hz"] or median_f0 > cfg["max_f0_hz"]:
        failures.append(f"abnormal_pitch_f0 ({median_f0:.1f} Hz outside [{cfg['min_f0_hz']}, {cfg['max_f0_hz']}])")

    return {
        "passed": len(failures) == 0,
        "file": path,
        "mode": mode,
        "failures": failures,
        "warnings": warnings,
        "metrics": metrics,
    }




def run_ffmpeg_qc(path: str, max_peak_dbfs: float = -0.5, dropout_sec: float = 0.6) -> dict:
    import re, subprocess
    cmd = [
        "ffmpeg", "-hide_banner", "-nostats", "-i", path,
        "-af", "volumedetect,silencedetect=n=-45dB:d={},astats=metadata=0:reset=0".format(dropout_sec),
        "-f", "null", "-"
    ]
    p = subprocess.run(cmd, capture_output=True, text=True)
    log = p.stderr
    m1 = re.search(r"max_volume:\s*([-\d.]+)\s*dB", log)
    m2 = re.search(r"mean_volume:\s*([-\d.]+)\s*dB", log)
    sil_durs = [round(float(v), 3) for v in re.findall(r"silence_duration:\s*([\d.]+)", log)]
    max_vol = float(m1.group(1)) if m1 else None
    mean_vol = float(m2.group(1)) if m2 else None
    ff_failures = []
    if max_vol is not None and max_vol > max_peak_dbfs:
        ff_failures.append("ffmpeg_peak_above_ceiling ({:.2f} dBFS > {:.2f} dBFS)".format(max_vol, max_peak_dbfs))
    return {
        "max_volume_dbfs": max_vol,
        "mean_volume_dbfs": mean_vol,
        "dropouts_gt_threshold": sil_durs,
        "failures": ff_failures,
    }


def main():
    p = argparse.ArgumentParser(description="Mandatory Post-TTS Audio QC Gate")
    p.add_argument("files", nargs="+", help="Audio file path(s) to verify")
    p.add_argument("--mode", choices=["raw_ref", "prod_clip"], default="raw_ref")
    p.add_argument("--transcript", default="", help="Optional transcript for single-file speech-rate check")
    p.add_argument("--max-silence", type=float, default=None, help="Override max_internal_silence_sec")
    p.add_argument("--min-cps", type=float, default=None, help="Override min_chars_per_sec for formula-heavy clips")
    p.add_argument("--json-out", default="", help="Optional JSON report output path")
    args = p.parse_args()

    overrides = {}
    if args.max_silence is not None:
        overrides["max_internal_silence_sec"] = args.max_silence
    if args.min_cps is not None:
        overrides["min_chars_per_sec"] = args.min_cps

    results = []
    all_passed = True
    for fp in args.files:
        tr = args.transcript if len(args.files) == 1 else ""
        res = analyze_audio(fp, mode=args.mode, transcript=tr, overrides=overrides)
        results.append(res)
        status = "PASS" if res["passed"] else "FAIL"
        m = res["metrics"]
        print(
            f"[QC {status}] {os.path.basename(fp)} | dur={m.get('duration_sec',0)}s "
            f"f0={m.get('median_f0_hz',0)}Hz rms={m.get('median_active_rms_db',0)}dB "
            f"maxSil={m.get('max_internal_silence_sec',0)}s zeroRun={m.get('max_internal_zero_run_ms',0)}ms "
            f"clicks={m.get('isolated_click_count',0)} noise={m.get('max_noise_burst_sec',0)}s"
        )
        if not res["passed"]:
            all_passed = False
            print("   FAILURES:", "; ".join(res["failures"]))

    if args.json_out:
        with open(args.json_out, "w", encoding="utf-8") as f:
            json.dump({"all_passed": all_passed, "results": results}, f, ensure_ascii=False, indent=2)

    sys.exit(0 if all_passed else 1)


if __name__ == "__main__":
    main()
