# Video Factory (`mngx808/video-factory`)

Automated Arabic educational video production pipeline combining **Remotion (`v4_modern_light`)**, **Gemini TTS 4-Tier Model+Voice Rotation (`1.0x`)**, and **Automated Post-TTS Audio QC (`audio_qc_gate.py`)**.

## Structure
- `scripts/gemini_key_rotator.py` — Stdlib-only 4-tier Gemini TTS key rotator (reads `~/.secrets/gemini_keys.json` locally or `GEMINI_KEY_1..4` env vars in GitHub Actions).
- `scripts/audio_qc_gate.py` — Mandatory FFmpeg/DSP post-TTS Audio QC gate.
- `scripts/ci_generate_tts.py` — CI-native Gemini TTS generator, pure-FFmpeg SFX builder, Audio QC runner, and `timings.json` generator.
- `scripts/examples/` — Reference Lesson 3 TTS & chunked Remotion scripts.
- `config/` — `master_video_config.json` & `master_voice_config.json`.
- `remotion/` — `v4_modern_light` Remotion project (`package.json`, `src/lib/` universal motion graphics library, `MotionLibShowcase`, `Lesson3Light4x5`, `public/fonts/`).
- `.github/workflows/render_video.yml` — Manual (`workflow_dispatch`, `lesson_id` input) GitHub Actions TTS + Remotion render pipeline.

## Motion Style Guide & Standalone Components
- `docs/motion_style_guide.md` — Default `v4_modern_light` (`720x900`, `Cairo` RTL, spring physics) spec for technical & academic lessons.
- `remotion/src/components/motion/` — Standalone additive components (`HeroStage`, `MorphSequence`, `ConnectorArc`, `ProgressHUD`, `SmartCaption`) exported via `index.js`.

## GitHub Actions Secrets Configured
- `GEMINI_KEY_1`, `GEMINI_KEY_2`, `GEMINI_KEY_3`, `GEMINI_KEY_4`, `GEMINI_KEYS_JSON`

## Running CI/CD Render
Trigger a single video manually from the GitHub Actions tab or via `gh`:
```bash
gh workflow run render_video.yml -f lesson_id=lesson3 -f render_mode=chunked -f run_tts=true
```

## Unattended Cloud Batch (All 9 Explainers)
`config/batch_explainers.json` defines all 9 explainer videos (`db_video1..4`, `sd_video1..5` -> `lesson_01.mp4`..`lesson_09.mp4` at `720x900`, `30fps`, H.264 + AAC), orchestrated by `.github/workflows/batch_render_9.yml`:
- **Stage 1 (`plan`):** Validates all lesson JSONs and `Root.jsx` compositions.
- **Stage 2 (`render`):** Controlled parallel matrix (`max-parallel: 3`, `fail-fast: false`) restoring `GEMINI_KEYS_JSON` to runner temp, running Gemini TTS + `audio_qc_gate.py` (with cache reuse and retries), rendering Remotion MP4s with chunk retry + `ffprobe` validation, and uploading `lesson_01.mp4`..`lesson_09.mp4` artifacts (30-day retention).
- **Stage 3 (`summary`):** Generates a consolidated Markdown summary and publishes all succeeded `.mp4` files to GitHub Release `batch-9-explainers` for 1-click download.

Dispatch once and close Termux immediately:
```bash
gh workflow run batch_render_9.yml
```

Resume only failed videos (or render a specific subset/series):
```bash
gh workflow run batch_render_9.yml -f videos=database
gh workflow run batch_render_9.yml -f videos=db_video2,sd_video4
```
