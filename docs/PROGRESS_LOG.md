# Progress Log — Investment Course New Style (Ep1–Ep6)

Rule: append a short entry every ~15 minutes and before/after every long or risky step.

## 2026-12-16 14:12 — Checkpoint
- Done (local commit `34fcb96` on branch `sync-new-episodes`, based on `origin/main` `e066b33`):
  - New style base components: `remotion/src/lib/InvestmentStyleBaseFull.jsx`
  - Reusable slide pieces: `remotion/src/slides/SlideContent.jsx`
  - Ep1 content: `remotion/src/scenes/InvestmentEp1Content.jsx`
  - Episode entries: `remotion/src/scenes/InvestmentEp1New.jsx` .. `InvestmentEp6New.jsx`
  - Sample: `remotion/src/scenes/InvestmentStyleDemo.jsx`
  - Expanded narration: `lessons/investment_ep3..6.json` (ep1/ep2 already on origin)
- Already on `origin/main`: `InvestmentCourseNew.jsx`, `Root.jsx` with `InvestmentEp1New`..`InvestmentEp6New` + `InvestmentStyleDemo`, `config/batch_investment_course.json`, `lessons/investment_ep1..2.json`
- NOT pushed yet: the files listed above in the local commit (git push to origin/main fails: token auth error; GitHub integration file API works but must be fed content).
- Known gap before a CI render of Ep1: `InvestmentEp1New.jsx` still plays the OLD audio names (`audio/scene1..5.wav`, quiz files) with hard-coded durations. CI TTS from the new `lessons/investment_ep1.json` generates new clip WAVs (`scene1_intro.wav`, `scene1_methodology.wav`, ...). The component must read timings/clip ids (like `InvestmentEp1Light.jsx`) before rendering, otherwise audio is missing/mismatched.
- Ep2–Ep6 New components are skeleton layout only (no rich content components yet).
- Next: wire Ep1New to the new clip ids + timings, push remaining files via GitHub integration (or a working git credential), then dispatch `batch_investment_course.yml` (episodes=investment_ep1, mode=chunked) and verify the release asset.

## 2026-12-16 14:38 — Rule saved
- Saved global rule: account skill `progress-logging-rule` + updated skill `investment-video-style` (Progress Logging section).
- Repo `AGENTS.md` updated with rule 7 (progress log every 15 minutes) and pushed to main (`65691009`).
- `docs/PROGRESS_LOG.md` added to main (`752294e2`).
- Git push still fails (token invalid). Remaining local files not yet on main; CI render not started.
- Next: same as above — fix Ep1New audio wiring, push remaining JSX/lesson files, then dispatch TTS/render for ep1.
