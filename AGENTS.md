# AGENTS.md — Video Factory (mngx808/video-factory)

Single entry point for every coding agent (Freebuff, agy, OpenCode, Kimi worker).
Read this file first. Read other docs ONLY when the task needs them.

## Non-negotiable core rules

1. **Audio-First pipeline.** Gemini TTS audio is generated and QC-passed first
   (`scripts/ci_generate_tts.py` + mandatory `scripts/audio_qc_gate.py`), then
   word-level Arabic timestamps (`faster-whisper`, `language="ar"`) drive every
   visual. No blind loops, no idle jitter: each entrance/highlight/exit maps to a
   spoken window (V3 standard, `remotion/src/lib/semanticCues.js`).
2. **Visual spec: `v4_modern_light`, 720x900 (4:5), 30fps.** Light palette `#F8FAFC`
   base, slate text, Emerald/Indigo accents. Cairo font, strict `direction: "rtl"`,
   ZERO positive Arabic `letter-spacing`, ZERO `scaleX` on text, BiDi-isolate LTR
   tokens. No code editor, no terminal, no quiz, no heavy CSS `blur()`.
3. **Render gate: `scripts/nvidia_worker.py`.** NIM executor + automated gate +
   cross-model reviewer. Profiles: `code` and `video` (creative = Kimi
   `moonshotai/kimi-k3.1-pro`). JSX targets get the V3/RTL gate automatically.
   It auto-injects `Video_Factory_Standard.md` from local vault paths if present.
4. **Output contract: one `_mobile.mp4` per lesson on GitHub Releases.** CI renders
   HQ H.264 + AAC, then compresses with FFmpeg (`-crf 30 -preset slow -tune
   animation -maxrate 240k -movflags +faststart -c:a aac -b:a 56k`) and deletes the
   HQ file. Publish only the `_mobile.mp4` to a GitHub Release — never commit videos.
5. **Never commit secrets.** Gemini keys (`GEMINI_KEY_1..4`, `GEMINI_KEYS_JSON`),
   `NVIDIA_API_KEY`, and `~/.secrets/*` stay in env vars or Actions secrets only.
6. **Heavy work runs in GitHub Actions only.** `npm install` and Chromium rendering
   never run locally (Termux). Dispatch `render_video.yml` / `batch_render_9.yml`.

## Progress logging (all projects)

7. **Progress log every 15 minutes.** Write a short progress comment to the user
   (done / in progress / next / blockers) and append a timestamped entry to
   `docs/PROGRESS_LOG.md` (done items, changed files, push/commit status, render
   status, next step). Append before and after every long or risky step (CI
   dispatch, big renders, large edits) so an interruption is always understandable.
   On resume, read `docs/PROGRESS_LOG.md` first. Never put secrets in the log.

## Skills index (`.agents/skills/`)

| Skill | Read when |
|---|---|
| `video-factory-standard` | Any scene, ads or explainer work — routes to the full rulebook |
| `remotion-performance` | Before writing or editing scenes, and before triggering a CI render |
| `remotion-best-practices` | Any Remotion API or markup question — routes to the official skills |

## Detailed docs (read only what you need)

- `skills/ARABIC_PRO_ADS_MASTER.md` — full rulebook: RTL overrides, conflict
  hierarchy, V2 retention, V3 audio-semantic sync, zero-overlap layout.
- `skills/VISUAL_DNA_REFS.md` — Visual DNA cadence, sticker kit, audio library,
  VO clarity volumes.
- `docs/motion_style_guide.md` — `v4_modern_light` (720x900, Cairo RTL) component spec.
- `docs/sticker_kit_usage.md`, `docs/audio_library_guide.md`, `docs/visual_dna_analysis.md`.
- `skills/remotion-dev-skills/skills/remotion-best-practices/SKILL.md` — official router.

## Render quick reference (CI, 2–4 vCPU, no GPU)

- Flags already set in `render_video.yml`: `--codec=h264 --pixel-format=yuv420p
  --crf=20 --concurrency=2 --log=error`, JPEG frames (image format default).
- Keep `--concurrency` at 2 (max 3–4) on GitHub Actions runners; run
  `npx remotion benchmark` before changing it.
- Full tuning + audit checklist: `.agents/skills/remotion-performance/SKILL.md`.
