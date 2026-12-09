# Arabic Pro Ads Master Rulebook (Harmonized 3-Skill Standard)

Unified production standard for Arabic RTL motion-graphics ads in `mngx808/video-factory`, combining:
1. **`remotion-dev/skills`** (`skills/remotion-dev-skills/`) — Technical & API authority
2. **`haidrrrry/claude-remotion-skill`** (`skills/claude-remotion-skill/`) — Creative, choreography & SFX authority
3. **`fernandokaraka/remotion-motion-graphics-skill`** (`skills/fernandokaraka-remotion-motion-graphics/`) — QA & polish authority

---

## Conflict Resolution Hierarchy

When rules across the 3 skills conflict, resolve strictly in this order:

1. **Priority 1 — Syntax & APIs (`remotion-dev/skills`):**
   - Use valid Remotion v4.0.547 APIs: `<TransitionSeries>`, `springTiming`, `slide()`, `wipe()`, `@remotion/shapes`, `@remotion/google-fonts`, `AbsoluteFill`, `Sequence`, `Audio`, `staticFile`, `useCurrentFrame()`, `useVideoConfig()`.
   - Keep `useCurrentFrame()` localized inside the smallest animated component so unrelated static containers do not re-render every frame.
   - Subtract `<TransitionSeries.Transition>` overlap frames `(N - 1) * transitionFrames` from total `<Composition durationInFrames>` so there is zero dead air.
   - NEVER call React hooks (`spring`, `useCurrentFrame`, etc.) inside `.map()` callbacks — extract a child component per mapped item.
2. **Priority 2 — Choreography & SFX (`haidrrrry/claude-remotion-skill`):**
   - 5-layer depth stack in every scene: (1) layered light gradient + animated dot grid, (2) soft `@remotion/shapes` geometric depth accents, (3) foreground RTL cards/type/icons, (4) subtle studio sheen grade, (5) soft edge vignette.
   - Multi-property `spring()` entrances (`translate3d` + `scale` + `opacity`) — never opacity-only fades.
   - 3–6 frame stagger across sibling items; dual-side glide entrances (left & right); faster exits (`~8–10f`) than entrances (`~18f`).
   - Subtle sinusoidal breathing motion on hero elements remaining on screen >2s.
   - Procedural Node.js 16-bit WAV SFX (`whoosh.wav`, `pop.wav`, `tick.wav`, `chime.wav`) placed in `remotion/public/sfx/` (never `remotion/public/audio/`).
3. **Priority 3 — QA & Polish (`fernandokaraka/remotion-motion-graphics-skill`):**
   - Follow `references/polish.md` and `references/traps.md`:
     - Frame-driven `interpolate(frame, ...)` MUST ALWAYS set `extrapolateLeft: "clamp"` and `extrapolateRight: "clamp"`.
     - Spring-progress `interpolate(springVal, [0, 1], ...)` keeps natural overshoot unclamped.
     - Gate payoff/flash effects explicitly on `frame >= start` so they never leak at frame 0.
     - NEVER stretch or squash text with `scaleX` / non-uniform scaling.
     - Enforce clean typography hierarchy and 5–10% title-safe margins.

---

## Mandatory Arabic RTL Overrides (Supersede English/Dark Defaults)

- **Strict RTL Layout:** Set `direction: "rtl"` (`dir="rtl"`, `lang="ar"`) on root and all Arabic text containers. Wrap any embedded Latin/digits/status numbers in BiDi-isolated `<span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate", fontVariantNumeric: "tabular-nums" }}>`.
- **Arabic Typography (`@remotion/google-fonts/Cairo`):**
  - Load `Cairo` weights `["500", "700", "800"]` (`subsets: ["arabic", "latin"]`).
  - **CRITICAL:** NEVER apply positive `letter-spacing` (`letterSpacing`) or `textTransform` to Arabic text — it breaks connected Arabic ligatures.
  - Animate Arabic text by word or card, NEVER by `split("")` characters.
- **Modern Crisp Light Mode Palette:**
  - Base background `#F8FAFC` with animated dot grid and soft `@remotion/shapes` geometric accents.
  - Primary text `#0F172A` (deep slate), secondary `#334155`, muted `#64748B`.
  - Primary accents: Emerald `#10B981` and Indigo `#4F46E5` (clean light cards `#FFFFFF`, border `#E2E8F0`).
  - **NO** code editor, **NO** terminal, **NO** quiz questions, **NO** heavy CSS `blur()` filters.
- **Audio Mix & TTS Discipline:**
  - Egyptian Arabic voiceover generated at natural `1.0x` speed via Gemini TTS rotator (`scripts/ci_generate_tts.py`) + mandatory `scripts/audio_qc_gate.py`.
  - Procedural SFX (`whoosh`, `pop`, `tick`, `chime`) strictly mixed at **`0.12`–`0.18` volume** so the Arabic voiceover remains 100% crystal clear.
- **Security & CI Build:**
  - Heavy `npm install` and Chromium rendering run strictly on GitHub Actions (`mngx808/video-factory`).
  - ZERO API keys, `.secrets`, or `keys.json` committed to Git.

---

## V2 High-Retention SaaS Motion-Graphics Rules (Mandatory for All Future Ads)

### High-Retention Motion & Visual Density Standard

1. **2-Second Visual Beat Rule:**
   - NEVER hold a single static composition for more than `2–2.5` seconds (`60–75` frames @ `30fps`). Every scene must choreograph sequential micro-beats (elements popping, state flips, camera zooms, cursor clicks, or kinetic callout badges) synced to the voiceover cadence.
   - Divide every scene longer than `5s` into `3–5` voice-synced sub-beats proportional to the narration timeline.
2. **Virtual Camera Rig:**
   - Wrap scene stages in a smooth camera transform (`scale` zooms `1.0 -> 1.18` on key UI highlights, subtle pan `translateX/Y`, gentle 3D tilt `perspective(1100px) rotateY(-6deg..6deg) rotateX(2deg..6deg)` on device mockups)—never flat motionless slide layouts.
3. **Realistic Device & UI Density:**
   - Always render authentic-looking smartphone mockups (bezel, notch/dynamic island, status bar, WhatsApp green header `#075E54`, unread red counters, typing dots `...`, blue double-check ticks, animated cursor/tap ripple, live progress bars, animated counters) instead of sparse floating boxes.
4. **Kinetic Arabic Highlights:**
   - Pop bold Cairo-800 accent keywords/pills synced to spoken punchlines (strict `direction: "rtl"`, ZERO positive Arabic `letter-spacing`, ZERO `scaleX` on text, ZERO heavy CSS `blur()`, ZERO hooks inside `.map()`, all frame-driven `interpolate()` strictly clamped).
5. **Voice-Synced Beat Captions & Tight SFX Mix:**
   - Anchor concise `3–5` word RTL Arabic captions in the bottom safe zone synced to each narration beat, and trigger procedural Node.js SFX (`whoosh.wav`, `pop.wav`, `tick.wav`, `chime.wav`) strictly at **`0.14–0.20` volume** on every major beat and click so Arabic VO remains crystal clear.
6. **Transition Overlap Discipline:**
   - Subtract `<TransitionSeries.Transition>` overlap frames `(N - 1) * transitionFrames` from `totalFrames` and reuse verified cached audio (`--cache-only`) when visuals are upgraded without script changes.

---

## Visual DNA Reference Standard, Sticker Kit & Studio Audio Library (Mandatory Inheritance)

All future ads and explainer videos MUST inherit the visual and audio standards documented in [`skills/VISUAL_DNA_REFS.md`](./VISUAL_DNA_REFS.md) (extracted across **10 unique references / 118 adaptive keyframes** in `Download/refs/`):
- **Cadence & Polarity:** `0.75s–2.0s` micro-beats (`1.25s` median), `28–44%` crisp reading holds paired with `19–38%` kinetic entrances, full-frame geometric shape wipes, stacked feature pills, and intentional dark/light or accent-flash polarity shifts across 9 palette clusters (`tokens.js`).
- **UI & Depth Framing:** 3D-tilted SaaS/device cards (`perspective(1100px)`), luminous radial/mesh backgrounds (zero flat fills, zero heavy CSS `blur()`), thin orbital rings, live AI prompt typing reveals, and crisp pointer-click micro-interactions.
- **Deep-Pass Studio Primitives (`remotion/src/lib/stickers/VisualDnaPrimitives.jsx`):** `GuideOrbTrail`, `IsometricUiStack`, `NetworkHubGrid`, `HandTapGesture`, `AvatarRailBadge`, and `CircularSpotlightLoupe`.
- **Massive Canva-Style Sticker & Hand-Drawn Kit (`CanvaMotionKit.jsx` + `remotion/src/lib/stickers/`):**
  - `AnimatedSticker` (`@remotion/lottie` + **150–200 curated Google Noto Lottie JSONs** in `remotion/public/stickers/` across 6 categories: `education`, `tech_ai`, `business_money`, `reactions`, `alerts_ui`, `celebration` via `STICKER_CATEGORIES` / `getStickersByCategory()`).
  - **17 procedural Canva die-cut stickers** (`CanvaStickers.jsx`) + **5 progressive marker/RoughJS tools** (`HandDrawnArrows.jsx`) + `ConfettiBurst` & `SocialBadge`.
  - Preserve strict Arabic RTL (`dir="rtl"`, `Cairo` / `CairoLocal`, ZERO Arabic `letter-spacing`, ZERO `scaleX` on text, BiDi-isolated LTR numbers/tokens).
- **Expanded Audio Kit & Background Music Rule (`scripts/gen_ad_sfx.mjs`, `CanvaMotionKit.jsx`, `AudioKit.jsx`):**
  - **12 procedural WAV SFX** (`whoosh_fast`, `whoosh_soft`, `swoosh_in`, `pop`, `bubble`, `tick`, `click`, `chime`, `success`, `alert`, `error_soft`, `shimmer`) + **3 seamless ambient WAV background loops** (`bg_tech_clean.wav`, `bg_explainer_calm.wav`, `bg_upbeat_ad.wav`), plus **95 studio MP3 SFX** and **8 VO-safe MP3 beds** in `AudioKit.jsx`.
  - **CRITICAL VO-Clarity Rule:** Background music loops (`remotion/public/music/*.wav` / `*.mp3`) MUST always stay at very low volume (**`0.06`–`0.10`**) so the Arabic voiceover remains 100% clear (SFX at `0.14–0.20`, VO at `1.0`).
  - Strictly keep `remotion/public/audio/` reserved for Gemini TTS VO `.wav` clips only.

---

## Zero-Overlap Layout Rule (Mandatory for All Explainers & Ads)

To prevent V2 stickers, callout pills, hand-drawn arrows, and captions from colliding with dense diagrams, ERD schemas, tables, or Arabic typography:

1. **NO Floating Overlays Over Text or Diagrams:**
   - NEVER place `position: "absolute"` callout pills, `HandDrawnArrow`, `HandDrawnCircle`, `CircularSpotlightLoupe`, `PointerTapSticker`, `HandTapGesture`, `SmartCaption`, or stickers on top of existing cards, tables, banners, or ERD nodes.
   - Any caption or legend (`SmartCaption`, badge pills, ERD legend chips) MUST sit in normal flex/grid flow inside dedicated whitespace zones below or beside the content—never overlapping it.
2. **Focus/Dim Choreography Instead of Slapping Pills:**
   - When highlighting a specific card, comparison column, or ERD concept (e.g., `M:M`, `PK/FK`, or multivalued attributes), smoothly dim non-active cards/nodes (`opacity: 0.25–0.35`, `scale: 0.985`) and elevate the active item (`opacity: 1.0`, `scale: 1.015–1.025`, crisp accent border and soft shadow) over a clamped `10`-frame ease—or place callouts/pills strictly inside built-in flex slots (`CalloutBanner.pill`) or dedicated margin legend strips.
3. **Clean Header & Vertical Breathing Room (`720x900` 4:5):**
   - Keep top scene headers uncluttered: **max 1 small badge** (via `HeroHeader`) **+ 1 subtle corner sticker** (`<= 50px`). NEVER stack multiple badges, `SocialBadge`, `StampSticker`, or double stickers over Arabic titles.
   - Keep inner `SceneStage` content height **`<= 730px`** (within the `752px` safe stage between `top: 80` and `bottom: 68`) so cards and callouts never collide with the top chrome or bottom progress bar.
4. **Mandatory Visual Verification & Arabic RTL Integrity:**
   - Before committing/pushing scene layout changes, render representative stills with `npx remotion still` across intro, diagram, dense highlight, outro, and quiz frames and inspect every PNG visually to confirm **100% zero overlap**.
   - Preserve strict `direction: "rtl"` (`dir="rtl"`), `Cairo` / `CairoLocal` font, ZERO positive Arabic `letter-spacing`, ZERO `scaleX` stretching, BiDi-isolated LTR tokens (`Ltr`), and clamped `interpolate(..., { extrapolateLeft: "clamp", extrapolateRight: "clamp" })`.

---

## V3 Mandatory Standard: 100% Audio-Semantic Sync & Zero-Dead-Space Story Beats

All explainer videos and SaaS ads MUST follow the V3 choreography standard proven in `db_video1`:

1. **Strict Ban on Blind Loops & Idle Jitter:**
   - **NEVER** use `getFocusState()` modulo timers, unconditional `PulseBadge` / `Math.sin` pulses, `HeroStage` `breatheAmplitude > 0`, uncontrolled `AnimatedFlowDiagram` packet loops, random `guideWaypoints` orb trails, or indefinite `loop={true}` corner stickers sitting statically across entire scenes.
2. **Real Spoken-Word Alignment (No TTS Regeneration):**
   - Extract word-level Arabic timestamps directly from the verified cached TTS audio using `faster-whisper` (`language="ar"`, `word_timestamps=True`, `initial_prompt=<exact scene script>`) and store scene-local timestamps in `remotion/src/cues/<lesson_id>_full_cues.json`.
3. **1-to-1 Progressive Entrances, Semantic Highlights & Scene Exits (`remotion/src/lib/semanticCues.js`):**
   - Keep permanent cards/nodes hidden (`opacity: 0`) until their exact spoken `enterSec`. Reveal each item cleanly via Canva spring (`translateY: 22->0`, `scale: 0.92->1.0`, `opacity: 0->1`).
   - Highlight an item **ONLY** during its spoken `[startSec, endSec]` window(s), gently dimming entered sibling items to `0.36` ONLY during active focus windows. Outside active focus windows, all revealed items sit calm and steady (`opacity: 1, scale: 1`).
   - Animate every scene out cleanly with `getExitMotion()` (10–12 frame fade + directional slide + subtle scale-out) right before `<TransitionSeries>` cuts.
   - Trigger procedural WAV SFX (`0.14`–`0.16` volume) strictly on actual spoken entrances/highlights.
4. **Zero-Dead-Space Story Beats (`getBeatState`):**
   - Whenever permanent elements have not yet arrived on screen and leave an empty zone of canvas for **`> 2.5s`**, fill that exact empty space with a temporary **Story Beat** (curated Lottie stickers from `STICKER_CATALOG`, live mini-tables, mini-ERDs, visual contrasts, or animated highlight badges) illustrating the narrator's exact words.
   - Nest each Story Beat inside the `position: "relative"` container of the upcoming permanent element(s), and terminate its `getBeatState(frame, fps, startSec, endSec)` at least **`0.25s` BEFORE** the permanent card enters that space (Zero Overlap).
   - **Strict RTL & Card Alignment:** Because `SurfaceCard` does not forward React `dir` props automatically, ALWAYS set `direction: "rtl"` in `style={{ ... }}` on horizontal flex `SurfaceCard` banners, keep Arabic words outside `<Ltr>` monospace pills, and keep `1:1` / `1:M` / `M:M` SVG labels BiDi-isolated (`direction: "ltr", unicodeBidi: "isolate"`).
5. **Mandatory Per-Scene Visual Self-Check:**
   - Render `npx remotion still` (from `Cwd = remotion/`) across **EVERY SINGLE SCENE** (`01..N`), explicitly checking Story Beat frames, active spoken highlights, dense completed layouts, and quiz slides via `view_file` before committing/pushing.
6. **4G Mobile Data Saver CI Delivery:**
   - Always generate lightweight `*_mobile.mp4` (`ffmpeg -y -i input.mp4 -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 96k`) alongside HQ `*.mp4` in GitHub Actions and publish to GitHub Releases.


