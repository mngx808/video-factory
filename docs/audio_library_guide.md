# Studio Audio Library Guide (`remotion/public/sfx/`, `remotion/public/music/`, `AudioKit.jsx`)

Deterministic, zero-extra-dependency Remotion 4.x studio audio library combining **60 real CC0 Kenney interface/UI sounds**, **35 Node.js DSP motion-graphics SFX**, and **8 seamless VO-safe stereo music beds** calibrated to the Visual DNA audio profile (`-14.6 dB` median mean, `14.2 dB` median crest).

> **Strict Separation Rule:** NEVER place SFX or music inside `remotion/public/audio/` — that directory is reserved exclusively for Gemini TTS voiceover `.wav` clips validated by `scripts/audio_qc_gate.py`.

---

## 1. Remotion Mixing Rules (Arabic Voiceover Clarity)

| Layer | Directory / Helper | Recommended Remotion `volume` | Mastering & Timing Rules |
| --- | --- | --- | --- |
| **Arabic Voiceover (VO)** | `remotion/public/audio/*.wav` | `1.0` | Natural `1.0x` Gemini TTS, `audio_qc_gate.py`-verified |
| **Motion & UI SFX** | `remotion/public/sfx/*.mp3` + `<SfxCue>` | `0.14 – 0.20` (default `0.17`) | Peak-limited `-1.5 dBFS`, silence-trimmed; trigger `2–3` frames (`leadFrames={2}`) before visual peak |
| **VO-Safe Music Beds** | `remotion/public/music/*.mp3` + `<MusicBed>` | `0.08 – 0.12` (default `0.11`) | Circular-buffer seamless loop + `-3 dB` EQ speech pocket @ `1800 Hz`; smooth fade-in/out + optional `duckRanges` |

---

## 2. Quick Usage (`remotion/src/lib/AudioKit.jsx`)

```jsx
import { AbsoluteFill } from "remotion";
import { MusicBed, SfxCue } from "../lib";

export const MyArabicPromo = () => (
  <AbsoluteFill>
    {/* Seamless loop bed with VO ducking during key hook */}
    <MusicBed
      name="saas_upbeat_promo"
      volume={0.11}
      fadeInFrames={18}
      fadeOutFrames={24}
      duckRanges={[{ from: 60, to: 180 }]}
      duckFactor={0.45}
    />

    {/* Beat-synced SFX cues (leadFrames=2 triggers 2 frames before visual impact) */}
    <SfxCue name="whoosh_fast" at={0} leadFrames={0} volume={0.16} />
    <SfxCue name="pop_bubble" at={42} leadFrames={2} volume={0.17} />
    <SfxCue name="ui_confirm_1" at={90} leadFrames={2} volume={0.18} />
    <SfxCue name="stamp_thud" at={150} leadFrames={2} volume={0.18} />
    <SfxCue name="confetti_pop" at={240} leadFrames={2} volume={0.17} />
  </AbsoluteFill>
);
```

---

## 3. Seamless Loop Music Beds (`8` Tracks in `remotion/public/music/`)

| Track ID | BPM | Key | Mood & Style | Best Used For |
| --- | --- | --- | --- | --- |
| `corporate_clean_light` | `108` | `C maj` | Bright corporate explainer / clean SaaS light mode | Arabic explainers, Python & automation tutorials |
| `saas_upbeat_promo` | `120` | `G maj` | Upbeat modern SaaS ad & product launch | WhatsApp / CRM automation ads & promos |
| `fintech_dark_pulse` | `114` | `A min` | Sleek dark-tech / fintech & crypto analytics pulse | Dark-mode trading, AI & data hubs (Refs 1, 8, 10) |
| `lofi_coding_focus` | `86` | `F maj7` | Warm lo-fi Rhodes chill | Python coding walkthroughs & database lessons |
| `kinetic_ad_drive` | `126` | `E min` | High-energy kinetic typography & B2B hook drive | Fast 15–30s hooks & problem agitation beats |
| `minimal_explainer_calm` | `96` | `D maj` | Ultra-clean minimal piano/bell bed | Academic economics, software design & dense VO |
| `canva_playful_bounce` | `116` | `F maj` | Playful Canva-style bouncy pizzicato & kalimba | Sticker-rich explainers, quizzes & showcase reels |
| `ambient_horizon_pad` | `90` | `C maj9` | Beatless evolving warm ambient pad | B2B executive ads, summaries & calm transitions |

---

## 4. Studio SFX Catalog (`95` Stereo MP3s in `remotion/public/sfx/`)

Full machine-readable metadata is stored in `remotion/public/sfx/catalog.json` (plus `SFX_CATEGORIES` / `getSfxByCategory()` in `AudioKit.jsx`).

| Category | Count | Source | Available IDs |
| --- | --- | --- | --- |
| `ui_clicks` | `12` | Kenney CC0 | `ui_click_1`..`5`, `ui_mouse_click`, `ui_mouse_release`, `ui_rollover_1`..`3`, `ui_select_soft`, `ui_select_crisp` |
| `ui_toggles` | `8` | Kenney CC0 | `ui_toggle_on`, `ui_toggle_off`, `ui_toggle_soft`, `ui_switch_1`..`5` |
| `ui_windows` | `12` | Kenney CC0 | `ui_maximize_1`..`4`, `ui_minimize_1`..`4`, `ui_open_1`..`2`, `ui_close_1`..`2` |
| `ui_payoffs` | `10` | Kenney CC0 | `ui_confirm_1`..`4`, `ui_glass_1`..`4`, `ui_pluck_1`..`2` |
| `ui_alerts` | `8` | Kenney CC0 | `ui_error_1`..`4`, `ui_question_1`..`3`, `ui_bong_deep` |
| `ui_motion` | `10` | Kenney CC0 | `ui_drop_1`..`3`, `ui_glitch_1`..`3`, `ui_scratch_1`..`2`, `ui_scroll_1`, `ui_tick_1` |
| `whooshes` | `8` | Node DSP | `whoosh_soft`, `whoosh_fast`, `whoosh_deep`, `whoosh_reverse`, `swipe_card`, `page_flip`, `zoom_in`, `zoom_out` |
| `pops_stickers` | `6` | Node DSP | `pop_bubble`, `pop_double`, `sticker_peel`, `sticker_slap`, `spring_boing`, `bloop_up` |
| `impacts` | `5` | Node DSP | `impact_sub`, `impact_punch`, `stamp_thud`, `slam_cinematic`, `boom_reveal` |
| `risers` | `5` | Node DSP | `riser_short`, `riser_cinematic`, `riser_sparkle`, `sweep_bright`, `countdown_beep` |
| `notifications` | `5` | Node DSP | `notify_whatsapp`, `notify_soft`, `coin_cash`, `level_up`, `sparkle_magic` |
| `foley` | `6` | Node DSP | `marker_draw`, `highlighter_swipe`, `paper_rustle`, `confetti_pop`, `typewriter_burst`, `camera_shutter` |

> **Procedural CI WAV Generator (`scripts/gen_ad_sfx.mjs`):** Automatically generates **12 procedural 16-bit WAV SFX** (`whoosh_fast`, `whoosh_soft`, `swoosh_in`, `pop`, `bubble`, `tick`, `click`, `chime`, `success`, `alert`, `error_soft`, `shimmer` + legacy `whoosh.wav`) and **3 seamless 16s ambient WAV loops** (`bg_tech_clean.wav`, `bg_explainer_calm.wav`, `bg_upbeat_ad.wav`) at build time. Keep all background music loops strictly at **`0.06`–`0.10` volume** so Arabic voiceover stays 100% clear.
