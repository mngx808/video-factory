#!/usr/bin/env python3
"""
Stdlib-only batch matrix planner and manifest validator for explainer videos.
Validates lesson JSON scripts and Remotion Root.jsx composition IDs before dispatching CI jobs.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parent.parent


def load_manifest(manifest_path: Path) -> list[dict[str, Any]]:
    if not manifest_path.is_file():
        raise FileNotFoundError(f"Batch manifest not found: {manifest_path}")
    data = json.loads(manifest_path.read_text(encoding="utf-8"))
    if not isinstance(data, list) or not data:
        raise ValueError(f"Batch manifest must be a non-empty JSON array: {manifest_path}")
    required = ("lesson_id", "composition_id", "output_name", "series", "fps", "pad_sec", "voice_style")
    seen_ids: set[str] = set()
    for idx, entry in enumerate(data):
        if not isinstance(entry, dict):
            raise ValueError(f"Manifest entry {idx} must be a JSON object")
        for key in required:
            if key not in entry or entry[key] in (None, ""):
                raise ValueError(f"Manifest entry {idx} missing required field '{key}'")
        lid = str(entry["lesson_id"]).strip()
        if lid in seen_ids:
            raise ValueError(f"Duplicate lesson_id in manifest: {lid}")
        seen_ids.add(lid)
    return data


def select_videos(manifest: list[dict[str, Any]], selector: str) -> list[dict[str, Any]]:
    raw = (selector or "all").strip()
    if not raw or raw.lower() == "all":
        return list(manifest)

    series_values = {str(item["series"]).strip().lower() for item in manifest}
    if raw.lower() in series_values and "," not in raw:
        target = raw.lower()
        return [item for item in manifest if str(item["series"]).strip().lower() == target]

    by_id = {str(item["lesson_id"]).strip(): item for item in manifest}
    selected: list[dict[str, Any]] = []
    seen: set[str] = set()
    unknown: list[str] = []
    for token in raw.split(","):
        lid = token.strip()
        if not lid:
            continue
        if lid not in by_id:
            unknown.append(lid)
            continue
        if lid not in seen:
            seen.add(lid)
            selected.append(by_id[lid])

    if unknown:
        valid = ", ".join(by_id.keys())
        raise ValueError(f"Unknown video ID(s): {', '.join(unknown)}. Valid IDs: {valid}")
    if not selected:
        raise ValueError(f"Video selection '{selector}' resolved to 0 videos.")
    return selected


def validate_video(entry: dict[str, Any], lessons_dir: Path, root_jsx_text: str) -> int:
    lid = str(entry["lesson_id"]).strip()
    comp_id = str(entry["composition_id"]).strip()

    clips_path = lessons_dir / f"{lid}.json"
    if not clips_path.is_file():
        raise FileNotFoundError(f"Missing lesson script JSON for '{lid}': {clips_path}")
    clips_data = json.loads(clips_path.read_text(encoding="utf-8"))
    if not isinstance(clips_data, list) or not clips_data:
        raise ValueError(f"Lesson script JSON must be a non-empty list: {clips_path}")

    for idx, item in enumerate(clips_data):
        if isinstance(item, dict):
            cid = str(item.get("id", "")).strip()
            txt = str(item.get("text", "")).strip()
        elif isinstance(item, (list, tuple)) and len(item) >= 2:
            cid = str(item[0]).strip()
            txt = str(item[1]).strip()
        else:
            raise ValueError(f"Invalid clip entry {idx} in {clips_path}")
        if not cid or not txt:
            raise ValueError(f"Empty id or text at index {idx} in {clips_path}")

    comp_pattern = re.compile(rf'id=["\']{re.escape(comp_id)}["\']')
    if not comp_pattern.search(root_jsx_text):
        raise ValueError(f"Composition ID '{comp_id}' for '{lid}' not found in Root.jsx")

    return len(clips_data)


def main() -> None:
    parser = argparse.ArgumentParser(description="Plan and validate explainer batch matrix")
    parser.add_argument("--manifest", default=str(REPO_ROOT / "config" / "batch_explainers.json"))
    parser.add_argument("--videos", default="all")
    parser.add_argument("--root-jsx", default=str(REPO_ROOT / "remotion" / "src" / "Root.jsx"))
    parser.add_argument("--lessons-dir", default=str(REPO_ROOT / "lessons"))
    parser.add_argument("--github-output", default="")
    args = parser.parse_args()

    manifest_path = Path(args.manifest)
    root_jsx_path = Path(args.root_jsx)
    lessons_dir = Path(args.lessons_dir)

    try:
        manifest = load_manifest(manifest_path)
        selected = select_videos(manifest, args.videos)
        if not root_jsx_path.is_file():
            raise FileNotFoundError(f"Root.jsx not found: {root_jsx_path}")
        root_jsx_text = root_jsx_path.read_text(encoding="utf-8")

        matrix_items: list[dict[str, Any]] = []
        for idx, entry in enumerate(selected, start=1):
            clip_count = validate_video(entry, lessons_dir, root_jsx_text)
            matrix_items.append(
                {
                    "index": idx,
                    "lesson_id": str(entry["lesson_id"]),
                    "composition_id": str(entry["composition_id"]),
                    "output_name": str(entry["output_name"]),
                    "series": str(entry["series"]),
                    "title": str(entry.get("title", entry["lesson_id"])),
                    "fps": str(entry["fps"]),
                    "pad_sec": str(entry["pad_sec"]),
                    "voice_style": str(entry["voice_style"]),
                    "clip_count": clip_count,
                }
            )
    except Exception as exc:
        print(f"BATCH_PLAN_ERROR: {exc}", file=sys.stderr)
        sys.exit(1)

    matrix_obj = {"include": matrix_items}
    matrix_compact = json.dumps(matrix_obj, separators=(",", ":"), ensure_ascii=False)
    summary_obj = {
        "video_count": len(matrix_items),
        "lesson_ids": [x["lesson_id"] for x in matrix_items],
        "matrix": matrix_obj,
    }
    print(json.dumps(summary_obj, indent=2, ensure_ascii=False))

    if args.github_output.strip():
        gh_out = Path(args.github_output.strip())
        gh_out.parent.mkdir(parents=True, exist_ok=True)
        with gh_out.open("a", encoding="utf-8") as fh:
            fh.write(f"matrix={matrix_compact}\n")
            fh.write(f"video_count={len(matrix_items)}\n")


if __name__ == "__main__":
    main()
