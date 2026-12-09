#!/usr/bin/env python3
"""
Automated V3 Quality Gate for Remotion Explainer Videos.
Verifies:
  1) Zero legacy blind-loop components or non-zero breatheAmplitude
  2) Valid cues JSON + every AnimatedSticker name exists on disk & in catalog
  3) Clean Remotion bundle + per-scene pixel-fill density check (catches DEAD_BOTTOM)
"""
from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
REMOTION_DIR = REPO_ROOT / "remotion"
TIMINGS_FILE = REMOTION_DIR / "src" / "timings.json"
STICKERS_DIR = REMOTION_DIR / "public" / "stickers"
CANVA_KIT_PATH = REMOTION_DIR / "src" / "lib" / "CanvaMotionKit.jsx"

FORBIDDEN_PATTERNS = [
    ("useBeatIndex", r"\buseBeatIndex\b"),
    ("getFocusState", r"\bgetFocusState\b"),
    ("FocusSplitCompare", r"\bFocusSplitCompare\b"),
    ("PulseBadge", r"\bPulseBadge\b"),
    ("SpringReveal", r"\bSpringReveal\b"),
    ("StaggerList", r"\bStaggerList\b"),
    ("SplitCompare", r"\bSplitCompare\b"),
    ("CalloutBanner (legacy)", r"<CalloutBanner\b|\bCalloutBanner\b"),
    ("StepChecklist", r"\bStepChecklist\b"),
    ("guideWaypoints", r"\bguideWaypoints\b"),
    ("Math.sin", r"\bMath\.sin\b"),
    ("QuizIntroSlide", r"\bQuizIntroSlide\b"),
    ("Non-zero breatheAmplitude", r"breatheAmplitude=\{\s*0?\.[0-9]"),
]


def strip_comments(text: str) -> str:
    text = re.sub(r"/\*[\s\S]*?\*/", "", text)
    text = re.sub(r"//.*", "", text)
    return text


def run_static_gate(scene_paths: list[Path]) -> list[str]:
    errors: list[str] = []
    disk_stickers = {p.stem for p in STICKERS_DIR.glob("*.json")}
    kit_text = CANVA_KIT_PATH.read_text(encoding="utf-8")

    for sp in scene_paths:
        if not sp.is_file():
            errors.append(f"Missing scene file: {sp}")
            continue
        raw = sp.read_text(encoding="utf-8")
        cleaned = strip_comments(raw)
        for label, pat in FORBIDDEN_PATTERNS:
            for m in re.finditer(pat, cleaned):
                line_no = cleaned[: m.start()].count("\n") + 1
                errors.append(f"[{sp.name}:{line_no}] Forbidden pattern: {label}")

        # Verify literal sticker names in JSX
        for m in re.finditer(r'name="([a-z0-9_]+)"', raw):
            # Ignore SFX cues by checking local context
            ctx = raw[max(0, m.start() - 60) : m.start()]
            if "ProceduralSfxCue" in ctx or "SfxCue" in ctx or "ExplainerMusicLoop" in ctx:
                continue
            if "AnimatedSticker" in ctx or "sticker:" in ctx:
                st_name = m.group(1)
                if st_name not in disk_stickers or f'"{st_name}"' not in kit_text:
                    errors.append(f"[{sp.name}] Unknown sticker '{st_name}'")

        for m in re.finditer(r'sticker\s*:\s*"([a-z0-9_]+)"', raw):
            st_name = m.group(1)
            if st_name not in disk_stickers or f'"{st_name}"' not in kit_text:
                errors.append(f"[{sp.name}] Unknown sticker property '{st_name}'")

    return errors


def measure_fill(png_path: Path) -> tuple[float, float]:
    raw = subprocess.check_output(
        ["ffmpeg", "-v", "error", "-i", str(png_path), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
        stderr=subprocess.DEVNULL,
    )
    w = 720

    def region_fill(y0: int, y1: int) -> float:
        non_bg = 0
        total = 0
        for y in range(y0, y1, 2):
            row_off = y * w * 3
            for x in range(34, 686, 2):
                i = row_off + x * 3
                r, g, b = raw[i], raw[i + 1], raw[i + 2]
                mx = max(r, g, b)
                mn = min(r, g, b)
                if mn < 232 or (mx - mn) > 14:
                    non_bg += 1
                total += 1
        return 100.0 * non_bg / max(1, total)

    return region_fill(100, 460), region_fill(460, 825)


def build_sample_frames(timings: dict) -> list[tuple[str, int]]:
    fps = int(timings.get("fps", 30))
    scenes = timings.get("scenes", {})
    samples: list[tuple[str, int]] = []
    scene_keys = sorted(
        [k for k in scenes.keys() if k.startswith("scene")],
        key=lambda k: int(k.replace("scene", "")),
    )
    for k in scene_keys:
        cfg = scenes[k]
        s_from = int(cfg["from"])
        dur = int(cfg["duration"])
        # Sample early-beat (~22%) and dense late (~85%) frame inside every scene
        early = s_from + max(int(2.2 * fps), int(dur * 0.22))
        mid = s_from + max(int(5.0 * fps), int(dur * 0.50))
        late = s_from + max(dur - int(3.0 * fps), int(dur * 0.85))
        samples.append((f"{k}_early", early))
        samples.append((f"{k}_mid", mid))
        samples.append((f"{k}_late", late))

    quiz = scenes.get("quiz")
    if quiz:
        q_from = int(quiz["from"])
        intro_f = int(quiz.get("introFrames", 300))
        q1_f = int(quiz.get("q1Frames", 180))
        cd_f = int(quiz.get("cdFrames", 120))
        samples.append(("quiz_intro", q_from + max(30, int(intro_f * 0.65))))
        samples.append(("quiz_q1_ans", q_from + intro_f + q1_f + cd_f + 35))

    return samples


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--lesson", required=True)
    parser.add_argument("--comp", required=True)
    parser.add_argument("--scene-files", required=True)
    parser.add_argument("--cues", required=True)
    parser.add_argument("--timings", required=True)
    parser.add_argument("--out-dir", required=True)
    parser.add_argument("--min-bot-fill", type=float, default=12.0)
    parser.add_argument("--skip-render", action="store_true")
    args = parser.parse_args()

    scene_paths = [Path(p) if os.path.isabs(p) else (REPO_ROOT / p) for p in args.scene_files.split(",") if p.strip()]
    cues_path = Path(args.cues) if os.path.isabs(args.cues) else (REPO_ROOT / args.cues)
    timings_src = Path(args.timings) if os.path.isabs(args.timings) else (REPO_ROOT / args.timings)
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    # 1. Cues JSON check
    if not cues_path.is_file():
        print(f"ERROR: Missing cues JSON: {cues_path}", file=sys.stderr)
        return 2
    try:
        cues_obj = json.loads(cues_path.read_text(encoding="utf-8"))
        print(f"[Gate 1] JSON OK ({len(cues_obj.get('scenes', {}))} scenes in cues)")
    except Exception as exc:
        print(f"ERROR: Invalid JSON in {cues_path}: {exc}", file=sys.stderr)
        return 2

    # 2. Static code & sticker integrity gate
    code_errors = run_static_gate(scene_paths)
    if code_errors:
        print("[Gate 2] FAILED Static Code / Sticker Audit:", file=sys.stderr)
        for err in code_errors:
            print(f"  - {err}", file=sys.stderr)
        return 3
    print("[Gate 2] Static Code & Sticker Integrity OK (0 legacy patterns, 0 bad stickers)")

    if args.skip_render:
        return 0

    timings_data = json.loads(timings_src.read_text(encoding="utf-8"))
    orig_timings = TIMINGS_FILE.read_text(encoding="utf-8")
    bundle_dir = Path(f"/tmp/audit_bundle_{args.lesson}")

    try:
        shutil.copy2(timings_src, TIMINGS_FILE)
        subprocess.run(["node", "scripts/gen_ad_sfx.mjs"], cwd=str(REPO_ROOT), check=True)
        shutil.rmtree(bundle_dir, ignore_errors=True)
        print(f"[Gate 3] Bundling {args.comp} -> {bundle_dir} ...")
        subprocess.run(
            ["npx", "remotion", "bundle", "src/index.js", "--out-dir", str(bundle_dir)],
            cwd=str(REMOTION_DIR),
            check=True,
        )

        samples = build_sample_frames(timings_data)
        print(f"[Gate 3] Rendering {len(samples)} inspection frames across all scenes ...")

        # Render in batches of 3 in parallel using xargs-like thread pool
        from concurrent.futures import ThreadPoolExecutor

        def _render_one(item: tuple[str, int]) -> tuple[str, int, Path]:
            label, frm = item
            out_png = out_dir / f"{args.lesson}_{label}.png"
            subprocess.run(
                [
                    "npx",
                    "remotion",
                    "still",
                    str(bundle_dir),
                    args.comp,
                    str(out_png),
                    f"--frame={frm}",
                    "--browser-executable=/usr/bin/google-chrome",
                    "--log=error",
                ],
                cwd=str(REMOTION_DIR),
                check=True,
                stdout=subprocess.DEVNULL,
            )
            return label, frm, out_png

        with ThreadPoolExecutor(max_workers=3) as pool:
            rendered = list(pool.map(_render_one, samples))

        dead_frames: list[tuple[str, int, float]] = []
        print(f"\n{'Sample':<16} {'Frame':>7} {'TopFill%':>9} {'BotFill%':>9} {'Status'}")
        print("-" * 58)
        for label, frm, png_p in rendered:
            top_f, bot_f = measure_fill(png_p)
            is_dead = bot_f < args.min_bot_fill
            if is_dead:
                dead_frames.append((label, frm, bot_f))
            status = "DEAD_BOTTOM" if is_dead else "RICH_OK"
            print(f"{label:<16} {frm:>7} {top_f:>8.1f}% {bot_f:>8.1f}%  {status}")

        if dead_frames:
            print(f"\n[Gate 3] FAILED: {len(dead_frames)} frame(s) have BotFill < {args.min_bot_fill}%:", file=sys.stderr)
            for lbl, frm, bf in dead_frames:
                print(f"  - {lbl} (frame {frm}): BotFill={bf:.1f}%", file=sys.stderr)
            return 4

        print(f"\n[Gate 3] PASSED: All {len(rendered)} frames across {args.lesson} have BotFill >= {args.min_bot_fill}%!")
        return 0
    finally:
        TIMINGS_FILE.write_text(orig_timings, encoding="utf-8")
        shutil.rmtree(bundle_dir, ignore_errors=True)


if __name__ == "__main__":
    raise SystemExit(main())
