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
- `GEMINI_KEY_1`, `GEMINI_KEY_2`, `GEMINI_KEY_3`, `GEMINI_KEY_4`

## Running CI/CD Render
Trigger manually from the GitHub Actions tab or via `gh`:
```bash
gh workflow run render_video.yml -f lesson_id=lesson3 -f render_mode=chunked -f run_tts=true
```
