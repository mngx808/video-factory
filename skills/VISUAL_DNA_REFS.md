# Visual DNA Reference Standard (`Download/refs/`)

Extracted from direct keyframe visual inspection (35 keyframes across all 7 reference videos) combined with programmatic FFmpeg cadence, luma, edge-density, and palette measurements (`config/visual_dna_profile.json`, `docs/visual_dna_analysis.md`).

---

## 1. Per-Reference Visual DNA Breakdown

| # | Reference Video | Format / Dur / FPS | Visual Composition & Techniques Observed | Palette & Tone | Cadence & Rhythm |
| --- | --- | --- | --- | --- | --- |
| 1 | `1M impressions...` | `736x414` · `38.02s` · `25fps` | Abrupt full-bleed emerald flash card (`Found a RUNNER?`), 3D-tilted trading charts + mobile screen, glowing emerald `Desktop` pill badge, staggered kinetic text | Dark (`#081818`, `#080808`) + Electric Mint (`#08F8B8`, `#08E8A8`) | `44.4%` stillness holds, `19.9%` bursts, `1.25s` motion beat, `3` polarity flips |
| 2 | `Acuity Studios` | `736x414` · `25.00s` · `60fps` | Multi-window tilted SaaS cards, cursor click on `Moony` pill, layered magenta/purple/amber UI sub-cards, isometric desk (`AS` cube), crisp white logo outro | Hybrid (`#080838` navy, `#B8D8F8` sky, `#F898C8` pink, `#F8F8F8` white) | `28.3%` still, `50.5%` smooth, `21.2%` burst, `1.62s` beat, `4` polarity flips, `10.1` edge proxy |
| 3 | `Call to voice note template` | `736x414` · `14.87s` · `30fps` | Luminous violet mesh backdrop, stacked white workflow nodes (`Wait 3 days`) morphing into diagonal connected icon dots and thin orbital rings | Hybrid Lavender (`#7868D8`, `#8888F8`, `#9888F8`, `#FFFFFF`) | `37.9%` still, `58.6%` smooth, `2.0s` motion beat, `8.6` edge proxy |
| 4 | `I create this video... (NeuraMade)` | `736x414` · `14.79s` · `30fps` | Radial purple horizon bloom, concentric orbital icon ring (`New Updates`), dark AI chat/prompt card, 3D fanned/curved glass panels | Dark Plum (`#080808`, `#180828`, `#280838`, `#380848`) | `36.2%` still, `43.1%` smooth, `20.7%` burst, `1.0s` motion beat, `8.6` edge proxy |
| 5 | `Motion Graphics Explainer (Microsoft-Style SaaS)` | `736x414` · `6.66s` · `25fps` | Tilted paper invoice + frosted `English/Spanish` toggle clicked by bold indigo 3D cursor, floating vector icons (bubble/bell/envelope), live tilted SaaS data table click (`+ Create`) | Light Pastel (`#D8D8E8`, `#C8C8E8`, `#F8FAFC`) + Indigo/Violet accents | `3.8%` still, `76.9%` smooth, `19.2%` burst, `0.75s` beat, `12.3` edge proxy |
| 6 | `Motion inspiration - Life` | `720x1278` · `9.40s` · `30fps` | Vertical (`9:16`) single-hero scenes: backlit house + 4-point sparkle star, crimson burst, orange light pillar, vertical stacked 3D coral crowns | Dark (`#080808`) + Vivid Hero Spots (`#484888`, `#F8E8E8`, crimson/mint/coral) | `8.3%` still, `52.8%` smooth, `38.9%` burst, `0.75s` beat, `2` polarity flips |
| 7 | `Video-explainer for Just AI Company` | `1280x720` · `93.00s` · `30fps` | Phone + floating spheres, orbiting 3D balls, bold geometric shapes (`X`/circle/quarter-circle), light-mode balance beam on technical grid, centered rocket inside thin mint orbital circle | Dark + Light flips (`#080818`, `#C8B8E8`, `#D8C8E8`) | `27.6%` still, `46.5%` smooth, `25.9%` burst, `1.25s` beat, `8` polarity flips |

---

## 2. Synthesized Visual DNA Blueprint (Inherited by All Future Ads & Explainers)

### A. Color Palettes, Background Layering & Lighting
1. **Never Flat Backgrounds:** Even minimal scenes (Refs 3, 4, 5, 7) use subtle radial light blooms, soft mesh tints, or drifting micro-grids (`LightCanvas` / 5-layer stack) to create depth without clutter.
2. **High-Contrast Polarity Flips:** Top-performing explainers (Refs 1, 2, 6, 7) alternate surface polarity or deploy a full-accent flash card (like Ref 1's `#08F8B8` hook beat) to reset viewer attention between problem agitation and solution payoff.
3. **One-Hero-Accent Discipline:** Keep base surfaces clean (`#F8FAFC` / `#FFFFFF` in `v4_modern_light`, or `#081818` / `#080818` in dark tech scenes) and spotlight ONE vibrant accent (`#4F46E5` Indigo, `#10B981` / `#08F8B8` Emerald/Mint, `#7C3AED` Violet, `#F59E0B` Amber).
4. **Zero Heavy CSS Blur:** Achieve glow and depth via soft radial SVG/CSS gradients, clean `2–3px` colored borders, and crisp hard-offset shadows (`4px 5px 0 #0F172A`) rather than slow `backdrop-filter` / `blur()` filters.

### B. Pacing, Scene Density & UI-Card Framing
1. **2-Second Micro-Beat Ceiling (`0.75s–2.0s`, median `1.25s`):** Never leave the frame visually unchanged past `2s`. Trigger a cursor tap, hand-drawn arrow/circle, pill badge pop, or Lottie sticker micro-beat every `30–60` frames.
2. **Hold-Then-Pop Cadence (`~28–44%` Stillness Holds):** Pair crisp `10–16` frame spring entrances with deliberate `15–24` frame reading holds so Arabic claims register clearly.
3. **3D-Tilted SaaS & Device Framing (Refs 1, 2, 5):** Present dashboards, invoices, chat cards, and mobile mockups inside crisp rounded bezels (`perspective(1100px) rotateY(...) rotateX(...)`) with floating 3D geometric spheres or stacked UI sub-cards.
4. **Node-to-Constellation Flow (Ref 3):** Connect workflow steps (`Trigger -> Wait -> Action`) with clean thin lines or rough hand-drawn connector curves, morphing lists into icon nodes.

### C. Typography Hierarchy, Badges & Callouts
1. **Weight Contrast:** Pair heavy display headlines (`CairoLocal` weight `800–900`) with lighter supporting labels (`400–700`), and isolate one highlighted keyword via `HighlighterSwipe`, `HandDrawnUnderline`, or pill badge.
2. **Floating Pill & Die-Cut Badges (Refs 1, 2, 5):** Use high-contrast pill tags (`Desktop`, `+ Create`, `New Updates`) with crisp borders, notification counters, and vector reaction icons (`SocialBadge`, `AnimatedSticker`).
3. **Strict Arabic RTL & BiDi Rules (Non-Negotiable):**
   - Always set `dir="rtl"` and `lang="ar"` on Arabic containers with pre-bundled `Cairo` / `CairoLocal` (`weights: 400/500/700/800/900`).
   - **ZERO Arabic `letter-spacing`** (`letterSpacing`) and **ZERO `textTransform`** on Arabic text (preserves connected Arabic ligatures).
   - Animate Arabic by **word or card**—never `split("")` character splits, and never stretch text with `scaleX`.
   - Wrap all Latin terms, numbers, KPIs, and code inside `<span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate", fontVariantNumeric: "tabular-nums" }}>`.

### D. Motion & Transition Patterns
1. **Animated Pointer + Click Ripple (Refs 2, 5):** Guide viewer eyes to active buttons/toggles with a smooth Bezier pointer (`PointerTapSticker` / `AnimatedCursor`) triggering a click press + ripple ring.
2. **Orbital & Radial Accents (Refs 3, 4, 7):** Use thin dashed/solid rotating orbital rings and 4-point sparkle bursts (`ConfettiBurst`, `SparkleCluster`) behind hero badges and payoff moments.
3. **Canva-Style Sticker & Marker Layer (`CanvaMotionKit.jsx`):**
   - `AnimatedSticker` (`@remotion/lottie` + Google Noto Lottie JSONs in `remotion/public/stickers/`): `pop`/`rise`/`tumble` spring reaction badges synced to voice punchlines.
   - `HandDrawnArrow` (`@remotion/paths` + `roughjs`): progressive `evolvePath()` marker arrows (`curved`, `straight`) and callout ovals (`circle`) pointing directly at key Arabic keywords and UI panels.
   - `ConfettiBurst` & `SocialBadge`: celebratory payoff bursts and RTL social proof / notification counters.
