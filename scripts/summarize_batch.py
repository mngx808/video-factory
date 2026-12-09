#!/usr/bin/env python3
"""
Stdlib-only batch artifact scanner and Markdown report generator.
Scans downloaded GitHub Actions artifacts recursively (immune to path-prefix stripping),
builds a consolidated batch summary table, and writes failed IDs & MP4 paths for release upload.
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

SCRIPTS_DIR = Path(__file__).resolve().parent
REPO_ROOT = SCRIPTS_DIR.parent
sys.path.insert(0, str(SCRIPTS_DIR))
from plan_batch import load_manifest, select_videos  # noqa: E402


def _index_artifacts(artifacts_dir: Path) -> tuple[dict[str, dict[str, Any]], dict[str, dict[str, Any]], dict[str, Path]]:
    tts_by_id: dict[str, dict[str, Any]] = {}
    render_by_id: dict[str, dict[str, Any]] = {}
    mp4_by_name: dict[str, Path] = {}

    if not artifacts_dir.is_dir():
        return tts_by_id, render_by_id, mp4_by_name

    for p in sorted(artifacts_dir.rglob("tts_status.json")):
        try:
            data = json.loads(p.read_text(encoding="utf-8"))
            lid = str(data.get("lesson_id", "")).strip()
            if lid:
                tts_by_id[lid] = data
        except (json.JSONDecodeError, OSError):
            continue

    for p in sorted(artifacts_dir.rglob("render_status.json")):
        try:
            data = json.loads(p.read_text(encoding="utf-8"))
            lid = str(data.get("lesson_id", "")).strip()
            if lid:
                prev = render_by_id.get(lid)
                if prev is None or (prev.get("status") != "success" and data.get("status") == "success"):
                    render_by_id[lid] = data
        except (json.JSONDecodeError, OSError):
            continue

    for p in sorted(artifacts_dir.rglob("*.mp4")):
        if p.is_file() and p.stat().st_size > 0:
            mp4_by_name[p.name] = p

    return tts_by_id, render_by_id, mp4_by_name


def main() -> None:
    parser = argparse.ArgumentParser(description="Summarize explainer batch artifacts")
    parser.add_argument("--manifest", default=str(REPO_ROOT / "config" / "batch_explainers.json"))
    parser.add_argument("--videos", default="all")
    parser.add_argument("--artifacts-dir", required=True)
    parser.add_argument("--report-out", default=str(REPO_ROOT / "out" / "batch_report.md"))
    parser.add_argument("--failed-out", default=str(REPO_ROOT / "out" / "failed_videos.txt"))
    parser.add_argument("--mp4-list-out", default=str(REPO_ROOT / "out" / "rendered_mp4s.txt"))
    parser.add_argument("--release-tag", default="")
    parser.add_argument("--repo", default="")
    parser.add_argument("--step-summary", default="")
    parser.add_argument("--allow-partial", action="store_true")
    args = parser.parse_args()

    manifest = load_manifest(Path(args.manifest))
    selected = select_videos(manifest, args.videos)
    tts_by_id, render_by_id, mp4_by_name = _index_artifacts(Path(args.artifacts_dir))

    rows: list[str] = []
    failed_ids: list[str] = []
    mp4_paths: list[str] = []
    rendered_count = 0

    for idx, entry in enumerate(selected, start=1):
        lid = str(entry["lesson_id"])
        comp = str(entry["composition_id"])
        tts_info = tts_by_id.get(lid) or {}
        ren_info = render_by_id.get(lid) or {}
        out_name = str(ren_info.get("output_name") or entry["output_name"])
        out_path = Path(out_name)
        mobile_name = f"{out_path.stem}_mobile{out_path.suffix}"
        mp4_path = mp4_by_name.get(out_name)
        mobile_path = mp4_by_name.get(mobile_name)

        tts_state = str(tts_info.get("status") or ("success" if mp4_path else "missing"))
        ren_state = str(ren_info.get("status") or ("success" if mp4_path else "missing"))
        is_still = ren_info.get("render_mode") == "still_preview"

        if tts_info:
            tts_cell = f"`{tts_state}` ({tts_info.get('clips_passed', 0)}/{tts_info.get('clips_total', 0)})"
        else:
            tts_cell = f"`{tts_state}`"

        dur_sec = ren_info.get("duration_sec") or tts_info.get("total_duration_sec") or 0.0
        size_mb = ren_info.get("size_mb") or (
            round(mp4_path.stat().st_size / 1048576, 2) if mp4_path else 0.0
        )
        mobile_mb = round(mobile_path.stat().st_size / 1048576, 2) if mobile_path else 0.0

        succeeded = (ren_state == "success") and (is_still or mp4_path is not None)
        if succeeded:
            rendered_count += 1
            if mp4_path is not None:
                if mobile_path is not None:
                    mp4_paths.append(str(mobile_path))
                mp4_paths.append(str(mp4_path))
                if mobile_path is not None:
                    out_cell = f"`{mobile_path.name}` · `{mp4_path.name}`"
                else:
                    out_cell = f"`{mp4_path.name}`"
            else:
                out_cell = "`preview_frame.png`"
        else:
            failed_ids.append(lid)
            err_note = ren_info.get("error") or tts_info.get("error") or "artifact missing"
            short_err = str(err_note).replace("|", "/").replace("\n", " ")[:60]
            out_cell = f"FAILED ({short_err})"

        dur_cell = f"{float(dur_sec):.1f}s" if dur_sec else "-"
        if mobile_mb and size_mb:
            size_cell = f"{float(mobile_mb):.2f} MB (mobile) / {float(size_mb):.2f} MB (HQ)"
        elif size_mb:
            size_cell = f"{float(size_mb):.2f} MB"
        else:
            size_cell = "-"
        rows.append(
            f"| {idx} | `{lid}` | `{comp}` | {tts_cell} | `{ren_state}` | {dur_cell} | {size_cell} | {out_cell} |"
        )

    total_count = len(selected)
    lines = [
        "## Explainer Batch Render Summary",
        "",
        f"- **Rendered:** `{rendered_count}/{total_count}` video(s)",
    ]
    if args.release_tag.strip() and args.repo.strip():
        tag = args.release_tag.strip()
        repo = args.repo.strip()
        lines.append(f"- **GitHub Release:** [`{tag}`](https://github.com/{repo}/releases/tag/{tag})")
    elif args.release_tag.strip():
        lines.append(f"- **Release Tag:** `{args.release_tag.strip()}`")

    lines.extend(
        [
            "",
            "| # | Lesson ID | Composition | TTS | Render | Duration | Size | Output |",
            "| --- | --- | --- | --- | --- | --- | --- | --- |",
            *rows,
            "",
        ]
    )

    if failed_ids:
        failed_csv = ",".join(failed_ids)
        lines.extend(
            [
                f"**Failed Videos ({len(failed_ids)}):** `{failed_csv}`",
                "",
                "Resume only the failed videos with:",
                "```bash",
                f"gh workflow run batch_render_9.yml -f videos={failed_csv}",
                "```",
                "",
            ]
        )
    else:
        lines.append("All planned explainer videos rendered and passed validation.")
        lines.append("")

    report_text = "\n".join(lines)

    report_out = Path(args.report_out)
    report_out.parent.mkdir(parents=True, exist_ok=True)
    report_out.write_text(report_text, encoding="utf-8")

    failed_out = Path(args.failed_out)
    failed_out.parent.mkdir(parents=True, exist_ok=True)
    failed_out.write_text(",".join(failed_ids) + ("\n" if failed_ids else ""), encoding="utf-8")

    mp4_list_out = Path(args.mp4_list_out)
    mp4_list_out.parent.mkdir(parents=True, exist_ok=True)
    mp4_list_out.write_text("\n".join(mp4_paths) + ("\n" if mp4_paths else ""), encoding="utf-8")

    if args.step_summary.strip():
        summary_path = Path(args.step_summary.strip())
        summary_path.parent.mkdir(parents=True, exist_ok=True)
        with summary_path.open("a", encoding="utf-8") as fh:
            fh.write(report_text)

    print(report_text)

    if failed_ids and not args.allow_partial:
        sys.exit(1)


if __name__ == "__main__":
    main()
