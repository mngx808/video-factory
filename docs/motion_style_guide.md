# Motion Style Guide (`v4_modern_light`)

Default visual and motion specification for ALL future videos in `mngx808/video-factory` — covering both technical lessons (Python, Automation, Databases, Software Design) and academic subjects (Economics, Investment, Financial Math).

## 1. Core Canvas & Production Standards
- **Format & Frame:** `720x900` (`4:5`) @ `24fps`, H.264 (`yuv420p`).
- **Light Mode Surface:** `#F8FAFC` base background with subtle animated dot-grid (`24px` pattern) and crisp `#FFFFFF` elevated cards (`#E2E8F0` border, zero heavy CSS blur).
- **Typography & BiDi:** `Cairo` (`CairoLocal`) RTL Arabic typography (`#0F172A` primary, `#334155` secondary) with strict `<span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate" }}>` isolation for English terms, formulas, SQL, and code tokens.
- **Physics & Rhythm:** 100% `spring()`-driven motion (`damping: 14, stiffness: 180, mass: 0.8`), zero PowerPoint opacity fades, and a clear visual beat/pulse every `2–3s`.
- **Audio & Quizzes:** Natural `1.0x` Gemini TTS (`audio_qc_gate.py`-verified, no `atempo` speedup) + `5` progressive interactive questions per lesson with a `4s` countdown timer.

## 2. Universal Motion Principles
1. **Persistent Hero Object (`HeroStage`):** Keep one central visual anchor across transitions, smoothly morphing scale, `(x, y)` offset, accent border/tint, and subtle breathing pulse via `spring()`.
2. **State-Morphing Over Hard Cuts (`MorphSequence`):** Transform data in place:
   - `filter`: cross out invalid items with an animated red SVG `X` while keeping valid items with a green `✓` badge.
   - `split`: break text, equations, or records into discrete token boxes with computed values popping underneath.
   - `bars`: grow live comparative metric bars smoothly from zero.
3. **SVG Connector Arcs (`ConnectorArc`):** Connect related concepts, cashflows, API calls, or database tables using animated dashed quadratic Bézier curves (`strokeDashoffset` reveal) and a floating pill label.
4. **Top/Bottom Engineering HUD (`ProgressHUD`):** Display a top-right RTL stage badge (`01 Title` -> `02 Title`) paired with a slim bottom timeline bar and milestone dots.
5. **3–5 Word Highlighted Captions (`SmartCaption`):** Anchor concise bottom RTL captions (`3–5` words max) with one spring-popped `keyword` in accent color and an optional micro-reaction badge (`?`, `!`, `✓`).

## 3. Visual DNA, Canva Sticker Library & Studio Audio Stack
- **Reference Visual DNA (v2.0):** Extracted programmatically across all **10 unique reference videos** in `docs/visual_dna_analysis.md`, `config/visual_dna_profile.json`, and `skills/VISUAL_DNA_REFS.md` (`1.25s` median motion beat, `32.2%` stillness holds paired with `20.9%` kinetic bursts, 9 palette clusters, and `-14.6 dB` / `14.2 dB` crest audio profile).
- **Reusable Sticker & Visual-DNA Kit (`remotion/src/lib/stickers/` + `CanvaMotionKit.jsx`):**
  - **85 Lottie Stickers** across 8 categories (`remotion/public/stickers/*.json` + `catalog.json`), wired via `AnimatedSticker`, `STICKER_CATALOG`, and `getStickersByCategory()`.
  - **17 Procedural Canva Stickers** (`CanvaStickers.jsx`), **6 Visual-DNA Studio Primitives** (`VisualDnaPrimitives.jsx`: `GuideOrbTrail`, `IsometricUiStack`, `NetworkHubGrid`, `HandTapGesture`, `AvatarRailBadge`, `CircularSpotlightLoupe`), and **5 Hand-Drawn RoughJS/Marker Tools** (`HandDrawnArrows.jsx`).
  - Full guide in `docs/sticker_kit_usage.md` and live demo composition `StickerKitShowcase` (`300f @ 30fps`, `720x900` 4:5) in `remotion/src/Root.jsx`.
- **Studio Audio Library (`remotion/src/lib/AudioKit.jsx`):**
  - **95 stereo MP3 SFX** (60 Kenney CC0 + 35 Node DSP) + **8 seamless VO-safe stereo MP3 music beds** (`-3 dB` speech-pocket EQ) wired via `<SfxCue>` (`0.14–0.20` vol) and `<MusicBed>` (`0.08–0.12` vol). Full catalog in `docs/audio_library_guide.md`.
