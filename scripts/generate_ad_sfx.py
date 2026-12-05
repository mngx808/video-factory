#!/usr/bin/env python3
"""
Deterministic Programmatic SFX & Corporate Ambient Bed Generator.
Generates 16-bit 44.1kHz stereo WAV files inside remotion/public/sfx/ using
pure ffmpeg lavfi synthesis (zero external downloads, zero audio/ pollution).
"""
from __future__ import annotations

import argparse
import subprocess
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_SFX_DIR = REPO_ROOT / "remotion" / "public" / "sfx"

SFX_SPECS: dict[str, tuple[float, str]] = {
    "whoosh.wav": (
        0.32,
        "anoisesrc=color=pink:r=44100:d=0.32,"
        "bandpass=f=900:width_type=h:w=1200,"
        "afade=t=in:st=0:d=0.10,afade=t=out:st=0.14:d=0.18,"
        "volume=0.45,aformat=channel_layouts=stereo",
    ),
    "impact.wav": (
        0.45,
        "sine=f=110:r=44100:d=0.35,afade=t=out:st=0.05:d=0.30,volume=0.55[sub];"
        "sine=f=55:r=44100:d=0.45,afade=t=out:st=0.08:d=0.37,volume=0.50[low];"
        "anoisesrc=color=white:r=44100:d=0.04,bandpass=f=2200:width_type=h:w=1500,"
        "afade=t=out:st=0.005:d=0.035,volume=0.30[hit];"
        "[sub][low][hit]amix=inputs=3:duration=longest:normalize=0,"
        "alimiter=limit=-2dB:level=disabled,aformat=channel_layouts=stereo",
    ),
    "pop.wav": (
        0.12,
        "sine=f=680:r=44100:d=0.07,afade=t=in:st=0:d=0.005,afade=t=out:st=0.015:d=0.055,volume=0.40[p1];"
        "sine=f=1020:r=44100:d=0.09,afade=t=in:st=0:d=0.005,afade=t=out:st=0.02:d=0.07,volume=0.25,adelay=15|15[p2];"
        "[p1][p2]amix=inputs=2:duration=longest:normalize=0,aformat=channel_layouts=stereo",
    ),
    "riser.wav": (
        0.85,
        "aevalsrc=0.35*sin(2*PI*(180+420*t*t)*t):s=44100:d=0.85,"
        "lowpass=f=1800,afade=t=in:st=0:d=0.45,afade=t=out:st=0.72:d=0.13,volume=0.45[sw];"
        "anoisesrc=color=pink:r=44100:d=0.85,bandpass=f=1400:width_type=h:w=1000,"
        "afade=t=in:st=0.15:d=0.55,afade=t=out:st=0.75:d=0.10,volume=0.16[air];"
        "[sw][air]amix=inputs=2:duration=first:normalize=0,"
        "alimiter=limit=-2dB:level=disabled,aformat=channel_layouts=stereo",
    ),
    "tick.wav": (
        0.06,
        "sine=f=1500:r=44100:d=0.035,afade=t=out:st=0.004:d=0.031,"
        "volume=0.38,apad=whole_dur=0.06,aformat=channel_layouts=stereo",
    ),
    "cta_chime.wav": (
        0.75,
        "sine=f=523.25:r=44100:d=0.75,afade=t=in:st=0:d=0.015,afade=t=out:st=0.18:d=0.57,volume=0.32[c5];"
        "sine=f=659.25:r=44100:d=0.70,afade=t=in:st=0:d=0.015,afade=t=out:st=0.16:d=0.54,volume=0.26,adelay=45|45[e5];"
        "sine=f=783.99:r=44100:d=0.65,afade=t=in:st=0:d=0.015,afade=t=out:st=0.16:d=0.49,volume=0.26,adelay=90|90[g5];"
        "[c5][e5][g5]amix=inputs=3:duration=longest:normalize=0,"
        "alimiter=limit=-2dB:level=disabled,aformat=channel_layouts=stereo",
    ),
    "ambient_bed.wav": (
        65.0,
        "sine=f=130.81:r=44100:d=65,volume=0.25[a1];"
        "sine=f=196.00:r=44100:d=65,volume=0.18[a2];"
        "sine=f=261.63:r=44100:d=65,volume=0.12[a3];"
        "sine=f=329.63:r=44100:d=65,volume=0.08[a4];"
        "[a1][a2][a3][a4]amix=inputs=4:duration=first:normalize=0,"
        "lowpass=f=620,afade=t=in:st=0:d=1.2,afade=t=out:st=63.2:d=1.8,"
        "volume=0.35,aformat=channel_layouts=stereo",
    ),
}


def generate_sfx_kit(sfx_dir: Path, force: bool = False) -> None:
    sfx_dir.mkdir(parents=True, exist_ok=True)
    for filename, (dur_sec, flt) in SFX_SPECS.items():
        dst = sfx_dir / filename
        if not force and dst.is_file() and dst.stat().st_size > 1024:
            print(f"[SFX_CACHE_HIT] {filename}")
            continue
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-v",
                "error",
                "-f",
                "lavfi",
                "-i",
                "anullsrc=r=44100:cl=stereo",
                "-filter_complex",
                flt,
                "-t",
                f"{dur_sec:.2f}",
                "-ar",
                "44100",
                "-ac",
                "2",
                "-c:a",
                "pcm_s16le",
                str(dst),
            ],
            check=True,
        )
        print(f"[SFX_CREATED] {filename} ({dur_sec:.2f}s)")


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate programmatic WAV SFX kit for Remotion")
    parser.add_argument("--sfx-dir", default=str(DEFAULT_SFX_DIR))
    parser.add_argument("--force", action="store_true")
    args = parser.parse_args()
    generate_sfx_kit(Path(args.sfx_dir), force=args.force)


if __name__ == "__main__":
    main()
