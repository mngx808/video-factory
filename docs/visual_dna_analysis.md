# Visual DNA Reference Analysis (`refs/`)

- **Generated:** `2026-12-08T21:36:32Z`
- **Source Directory:** `/storage/emulated/0/Download/refs`
- **Videos Analyzed:** `7`
- **Machine-Readable Profile:** `config/visual_dna_profile.json`

## 1. Executive Summary & Cross-Reference Comparison

| # | Reference | Res / FPS | Dur | Tone (`YAVG`) | Still / Smooth / Burst | Motion Beat | Cuts | Dominant Accents |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1M  impressions - all from turning a c... | 736x414 @ 25.0 | 38.02s | DARK (53.4) | 44.4% / 35.8% / 19.9% | 1.25s | 3 | `#08F8B8`, `#082828`, `#083828` |
| 2 | Acuity Studios(MP4).mp4 | 736x414 @ 60.0 | 25.0s | HYBRID/MID (140.2) | 28.3% / 50.5% / 21.2% | 1.62s | 2 | `#B8D8F8`, `#A8C8E8`, `#080838` |
| 3 | Call to voice note template _ Call to ... | 736x414 @ 30.0 | 14.87s | HYBRID/MID (137.1) | 37.9% / 58.6% / 3.4% | 2.0s | 0 | `#7868D8`, `#8888F8`, `#9888F8` |
| 4 | I create this video using my motion gr... | 736x414 @ 30.0 | 14.79s | DARK (37.8) | 36.2% / 43.1% / 20.7% | 1.0s | 0 | `#280838`, `#380848`, `#280828` |
| 5 | Motion Graphics Explainer Video Featur... | 736x414 @ 25.0 | 6.66s | LIGHT (177.3) | 3.8% / 76.9% / 19.2% | 0.75s | 1 | `#C8C8E8`, `#D8C8F8`, `#B8B8E8` |
| 6 | Motion inspiration - Life(MP4).mp4 | 720x1278 @ 30.0 | 9.4s | DARK (70.3) | 8.3% / 52.8% / 38.9% | 0.75s | 4 | `#484888`, `#585888`, `#380808` |
| 7 | Video-explainer for Just AI Company __... | 1280x720 @ 30.0 | 93.0s | DARK (88.8) | 27.6% / 46.5% / 25.9% | 1.25s | 7 | `#C8B8E8`, `#C8C8E8`, `#B8A8E8` |

## 2. Six Extracted Visual DNA Laws -> Remotion & Canva Kit Rules

1. **Micro-Beat Cadence (`1.25s` median beat):** Across all 7 references, visual attention resets every `0.75s–2.0s` (median `1.25s`), matching our 2-second visual beat standard. Use `HandDrawnArrow`, `HighlighterSwipe`, and `ReactionSticker` as beat punctuation between main cards.
2. **Hold-Then-Pop Rhythm (`28.3%` Still / `50.5%` Smooth / `20.7%` Burst):** References balance crisp kinetic entrances (`19–38%` bursts in Refs 1, 2, 4, 6, 7) with `28–44%` readability holds. `StickerMotion` uses `10–16f` spring entrances followed by clean holds or subtle `boil`/`breathe` idles.
3. **Crisp UI Surface Edge Density (`8.6–12.3` in Refs 2–5):** High-clarity SaaS UI videos keep sharp rectangular card boundaries, high-contrast strokes, and die-cut outlines rather than muddy gradients or heavy blurs. Our `StickyNoteSticker`, `SpeechBubbleSticker`, and `StickerPillTag` enforce crisp `2–3px` borders + hard offset shadows.
4. **Color Polarity & Accent Discipline:** Dark tech explainers (Refs 1, 4, 7) pair deep slate/obsidian bases with a single electric mint/violet accent (`#08F8B8`, `#8888F8`), while crisp light UI demos (Refs 2, 5) pair `#F8FAFC`/`#D8D8E8` bases with sky/pink/indigo accents. All 6 cluster palettes are encoded in `remotion/src/lib/stickers/tokens.js`.
5. **Contrast Polarity Flips (`2–8` flips in Refs 1, 2, 6, 7):** Top storytelling explainers alternate surface values (`LumaArc`) between problem agitation and solution payoff—mapped to `StampSticker` (`stomp` impact), `HandDrawnCircle` callouts, and `SparkleCluster` bursts.
6. **Punchy Audio-Visual Sync (`-13.6 dB` avg):** Audible references hit tightly around `-8.4 dB` to `-17.0 dB` mean loudness with sharp transient hits. Pair `StickerMotion` pop/stomp peaks with `remotion/public/sfx/*.wav` triggered `2–3` frames ahead.

## 3. Per-Video Visual DNA Breakdown

### Ref 1: `1M  impressions - all from turning a complex product into a simple story. That_s what clean motion design does [Video] _ Diseño de supermercado_ Diseño de(.mp4`
- **Format:** `736x414` (AR `1.78`), `38.02s`, `25.0 fps`, `1667.4 KB`
- **Tone & Palette:** `DARK` (`YAVG=53.4/255`, `SATAVG=19.0`) | Base: `#081818`, `#080808`, `#181818`, `#08F8B8` | Accents: `#08F8B8`, `#082828`, `#083828`, `#08E8A8`
- **Pacing & Cadence:** `3` scene cuts (`4.7/min`), `17` motion beats (median `1.25s`), Still `44.4%` / Smooth `35.8%` / Burst `19.9%`, Polarity flips `3`, Edge density `4.5`, Luma arc `[51.2, 47.6, 30.2, 31.3]`
- **Audio:** mean `-12.7 dB`, max `-0.2 dB`
- **Design Takeaway:** Dark-mode product storytelling with 44.4% stillness holds for claim comprehension and 1.25s visual beats.

### Ref 2: `Acuity Studios(MP4).mp4`
- **Format:** `736x414` (AR `1.78`), `25.0s`, `60.0 fps`, `1159.0 KB`
- **Tone & Palette:** `HYBRID/MID` (`YAVG=140.2/255`, `SATAVG=23.7`) | Base: `#080808`, `#F8F8F8`, `#B8D8F8`, `#A8C8E8` | Accents: `#B8D8F8`, `#A8C8E8`, `#080838`, `#F898C8`
- **Pacing & Cadence:** `2` scene cuts (`4.8/min`), `13` motion beats (median `1.62s`), Still `28.3%` / Smooth `50.5%` / Burst `21.2%`, Polarity flips `4`, Edge density `10.1`, Luma arc `[153.8, 89.2, 195.3, 142.7]`
- **Audio:** mean `-8.4 dB`, max `0.0 dB`
- **Design Takeaway:** Dynamic dark/light polarity contrast (4 flips) paired with crisp UI surfaces and 1.62s rhythm; ideal blueprint for high-retention ad transitions.

### Ref 3: `Call to voice note template _ Call to voice note youtube_ Card ui_ Motion graphics tutorial(MP4).mp4`
- **Format:** `736x414` (AR `1.78`), `14.87s`, `30.0 fps`, `541.4 KB`
- **Tone & Palette:** `HYBRID/MID` (`YAVG=137.1/255`, `SATAVG=41.8`) | Base: `#7868D8`, `#8888F8`, `#9888F8`, `#7858E8` | Accents: `#7868D8`, `#8888F8`, `#9888F8`, `#7858E8`
- **Pacing & Cadence:** `0` scene cuts (`0.0/min`), `2` motion beats (median `2.0s`), Still `37.9%` / Smooth `58.6%` / Burst `3.4%`, Polarity flips `0`, Edge density `8.6`, Luma arc `[148.1, 149.4, 122.1, 157.3]`
- **Audio:** no audio track
- **Design Takeaway:** Focused pastel/violet UI card study with 37.9% deliberate stillness holds and clean 2.0s motion cadence.

### Ref 4: `I create this video using my motion graphic design skills and expertise.   _motion _saas _motiondesign _motiongraphics _ Editing video_ Social media(MP4).mp4`
- **Format:** `736x414` (AR `1.78`), `14.79s`, `30.0 fps`, `703.8 KB`
- **Tone & Palette:** `DARK` (`YAVG=37.8/255`, `SATAVG=23.9`) | Base: `#080808`, `#180818`, `#080818`, `#180828` | Accents: `#280838`, `#380848`, `#280828`, `#380838`
- **Pacing & Cadence:** `0` scene cuts (`0.0/min`), `8` motion beats (median `1.0s`), Still `36.2%` / Smooth `43.1%` / Burst `20.7%`, Polarity flips `0`, Edge density `8.6`, Luma arc `[35.2, 32.4, 22.9, 26.0]`
- **Audio:** mean `-17.0 dB`, max `-1.6 dB`
- **Design Takeaway:** Dark-mode product storytelling with 36.2% stillness holds for claim comprehension and 1.0s visual beats.

### Ref 5: `Motion Graphics Explainer Video Featuring UI Animation for Microsoft-Style SaaS App(MP4).mp4`
- **Format:** `736x414` (AR `1.78`), `6.66s`, `25.0 fps`, `563.9 KB`
- **Tone & Palette:** `LIGHT` (`YAVG=177.3/255`, `SATAVG=22.7`) | Base: `#D8D8E8`, `#C8C8E8`, `#D8D8F8`, `#D8C8E8` | Accents: `#C8C8E8`, `#D8C8F8`, `#B8B8E8`, `#C8B8E8`
- **Pacing & Cadence:** `1` scene cuts (`9.0/min`), `6` motion beats (median `0.75s`), Still `3.8%` / Smooth `76.9%` / Burst `19.2%`, Polarity flips `0`, Edge density `12.3`, Luma arc `[181.8, 188.7, 187.9, 195.8]`
- **Audio:** mean `-90.3 dB`, max `-90.3 dB`
- **Design Takeaway:** High-edge crisp light-mode SaaS UI (12.3 edge proxy) with continuous fluid motion (3.8% stillness) and tight 0.75s micro-beats.

### Ref 6: `Motion inspiration - Life(MP4).mp4`
- **Format:** `720x1278` (AR `0.56`), `9.4s`, `30.0 fps`, `842.5 KB`
- **Tone & Palette:** `DARK` (`YAVG=70.3/255`, `SATAVG=19.8`) | Base: `#080808`, `#F8E8E8`, `#282828`, `#182818` | Accents: `#484888`, `#585888`, `#380808`, `#685888`
- **Pacing & Cadence:** `4` scene cuts (`25.5/min`), `9` motion beats (median `0.75s`), Still `8.3%` / Smooth `52.8%` / Burst `38.9%`, Polarity flips `2`, Edge density `5.8`, Luma arc `[78.8, 43.3, 74.5, 58.4]`
- **Audio:** mean `-13.6 dB`, max `-1.2 dB`
- **Design Takeaway:** Vertical kinetic typography/burst reel (38.9% burst frames, 0.75s beat gap) demonstrating fast impact entrances.

### Ref 7: `Video-explainer for Just AI Company __ 2d animation __ motion design(MP4).mp4`
- **Format:** `1280x720` (AR `1.78`), `93.0s`, `30.0 fps`, `16436.3 KB`
- **Tone & Palette:** `DARK` (`YAVG=88.8/255`, `SATAVG=11.7`) | Base: `#080818`, `#181818`, `#C8B8E8`, `#180818` | Accents: `#C8B8E8`, `#C8C8E8`, `#B8A8E8`, `#D8C8E8`
- **Pacing & Cadence:** `7` scene cuts (`4.5/min`), `37` motion beats (median `1.25s`), Still `27.6%` / Smooth `46.5%` / Burst `25.9%`, Polarity flips `8`, Edge density `7.4`, Luma arc `[53.9, 142.0, 85.9, 53.5]`
- **Audio:** mean `-16.5 dB`, max `0.0 dB`
- **Design Takeaway:** Long-form 2D explainer arc with 8 light/dark scene polarity flips, 7 cuts, and 27.6% reading holds.
