---
name: remotion-performance
description: >-
  CPU-render performance rules for GitHub Actions Remotion renders in this repo
  (v4_modern_light 720x900, Kimi SVG/React scenes). Run the audit checklist on
  every .tsx/.jsx scene before triggering a CI render.
---

# Remotion Performance (GitHub Actions CPU rendering)

Applies to `remotion/src/` scenes rendered by `render_video.yml` and
`batch_render_9.yml` on 2-core GitHub Actions runners (no GPU, no GPU effects).

## 1. Deterministic animations only

- Motion comes ONLY from `useCurrentFrame()` + `interpolate()` / `spring()`.
- Every `interpolate(frame, ...)` sets `extrapolateLeft: "clamp"`,
  `extrapolateRight: "clamp"`. Exception: spring-progress interpolations keep
  natural overshoot unclamped.
- Banned: CSS `animation`/`@keyframes`/`transition`, `setTimeout`/`setInterval`,
  `requestAnimationFrame`, `Date.now()`, `Math.random()` without a seeded
  deterministic PRNG. They break frame-exact re-renders and chunked rendering.
- Never call hooks inside `.map()` — extract one child component per item.
- Keep `useCurrentFrame()` inside the smallest animated component so static
  containers do not re-render every frame.

## 2. CPU/Chromium speed

- No `backdrop-filter` anywhere. On CPU runners it re-rasterizes the backdrop
  every frame.
- Avoid `filter: blur()` / `drop-shadow()` (GPU-composited on real GPUs, very
  slow on CPU). Bake soft glows into a pre-rendered PNG/SVG radial gradient.
- Avoid animated `box-shadow` / `text-shadow`. Animate only `opacity` and
  `transform` (`translate3d`, `scale`, `rotate`); shadow stays static.
- Memoize static SVG paths, dot-grids and big JSX trees with `useMemo`
  (e.g. background dot-grid component = `useMemo(() => <div/>, [])`).
- Static full-scene backgrounds (gradients, dot grids) should be plain divs or a
  single static SVG, not per-frame animated DOM.

## 3. Media & Arabic fonts

- Use Remotion `<Img>` (never raw `<img>`), `<OffthreadVideo>` for video
  (or `<Video>` from `@remotion/media` if the project upgrades — it is the new
  fast path), and `staticFile()` for every asset path.
- Audio via `<Audio src={staticFile("audio/...")} />`; TTS WAVs live in
  `remotion/public/audio/`, SFX in `remotion/public/sfx/`, music in
  `remotion/public/music/` at VO-safe volumes.
- Fonts: prefer `@remotion/google-fonts/Cairo` with weights `["500","700","800"]`
  and `subsets: ["arabic","latin"]` — it calls `delayRender()` internally, so no
  layout shift. For local TTFs (`remotion/public/fonts/Cairo-*.ttf`), register a
  `FontFace` from `staticFile()` and wrap the load in `delayRender()` /
  `continueRender()` so frames never render before glyphs exist.
- Never fetch fonts over the network at render time; CI runners have no cache
  and missing glyphs are fatal.

## 4. Render & CLI tuning (2–4 vCPU runners)

- Keep JPEG frames (`--image-format=jpeg`, the default) unless the composition
  needs transparency — PNG is much slower.
- `--concurrency`: keep the workflow default `2` on `ubuntu-latest` 2-core
  runners; 3–4 max on 4 vCPU. Never above CPU thread count (Chromium OOM risk).
  Verify with `npx remotion benchmark` before changing defaults.
- `--gl`: pick one backend and use it everywhere. Use `--gl=angle` on GitHub
  Actions (Lambda default is `swangle`; never mix backends across renders of the
  same scene set). Avoid heavy WebGL content entirely on CPU runners.
- Chunked rendering: pass `--enforce-audio-track` on chunks so concatenation
  never drops the audio track; chunks must be frame-exact (rule 1).
- If a runner OOMs, set `--disallow-parallel-encoding` (since v4.0.533 parallel
  encoding is on by default and trades memory for speed).
- `--timeout`: raise only if legitimate `delayRender()` waits exceed 30s.
- Cleanup: intermediate HQ MP4s, stills and image sequences stay in `out/` and
  are deleted by the workflow after mobile compression. Never commit `out/`,
  `node_modules/` or media artifacts.

## 5. Pre-render audit checklist (run on every scene before dispatching CI)

Open each changed `.tsx`/`.jsx` scene and verify:

- [ ] Zero CSS `animation` / `transition` / `@keyframes`; all motion is
      `useCurrentFrame()` + `interpolate()`/`spring()`.
- [ ] All frame `interpolate()` calls clamped (except spring-progress overshoot).
- [ ] Payoff/flash effects gated on `frame >= start` (nothing leaks at frame 0).
- [ ] No hooks inside `.map()`; per-item child components extracted.
- [ ] `useCurrentFrame()` lives in the smallest possible component.
- [ ] No `backdrop-filter`, no `filter: blur()/drop-shadow()`, no animated
      `box-shadow`/`text-shadow`; static SVG/dot-grid memoized with `useMemo`.
- [ ] Images via `<Img>` + `staticFile()`; video via `<OffthreadVideo>`; audio
      via `<Audio src={staticFile(...)} />`.
- [ ] Arabic font loads via `@remotion/google-fonts/Cairo` (or local TTF with
      `delayRender()`); no network font fetches.
- [ ] Arabic text: `dir="rtl"`, zero positive `letter-spacing`, zero `scaleX`,
      LTR tokens BiDi-isolated.
- [ ] `<TransitionSeries>` overlap frames `(N - 1) * transitionFrames` subtracted
      from `durationInFrames`.
- [ ] Scene renders as a still (`npx remotion still`) without console errors
      before `gh workflow run`.

Reference: https://www.remotion.dev/docs/performance
