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

1. **2-Second Visual Beat Law (Anti-Static Rule):**
   - Never leave the canvas static for more than `2.2s` (`66` frames @ `30fps`) without a distinct visual beat, state change, cursor click, numeric counter, or camera motion.
   - Divide every scene longer than `5s` into `3–5` voice-synced sub-beats proportional to the narration timeline.
2. **Virtual Camera Choreography (`CameraRig`):**
   - Use smooth clamped `scale` pushes (`1.00–1.12`), `(x, y)` spotlight pans, and subtle 3D perspective (`perspective(1100px)`) to guide viewer attention across sub-beats—never leave scenes as flat motionless slides.
3. **Interactive SaaS Micro-UX:**
   - Animate real SaaS interactions: `AnimatedCursor` + expanding `ClickRipple` on active buttons/rows/toggles, diagonal pure-gradient `ShineSweep` (zero heavy CSS `blur()`), animated dashed SVG data-flow arcs (`strokeDashoffset` + moving packets), and `tabular-nums` spring/bezier counters.
4. **Voice-Synced Kinetic Beat Captions (`SyncedBeatCaption`):**
   - Anchor concise `3–5` word RTL Arabic captions in the bottom safe zone synced to each `2–3s` narration beat, highlighting one keyword per beat.
5. **Full-Timeline Subtle SFX Punctuation:**
   - Trigger procedural Node.js SFX (`whoosh`, `pop`, `tick`, `chime` strictly at **`0.12–0.17` volume**) across all major sub-beats throughout the scene so pacing stays tactile while Egyptian Arabic VO stays 100% crystal clear.
6. **Strict QA Invariants:**
   - Keep `direction: "rtl"`, `@remotion/google-fonts/Cairo` (`500`, `700`, `800`), ZERO positive `letter-spacing` on Arabic, ZERO `scaleX` on text, ZERO heavy `blur()`, ZERO hooks inside `.map()`, clamped frame-driven `interpolate()`, and `TransitionSeries` overlap subtraction.
