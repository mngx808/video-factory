import React from "react";
import { Audio, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";

/**
 * Studio SFX Library (95 stereo MP3s in remotion/public/sfx/*.mp3)
 * Combines 60 Kenney CC0 interface/UI sounds + 35 deterministic Node DSP motion SFX.
 */
export const SFX_CATEGORIES = {
  ui_clicks: [
    "ui_click_1",
    "ui_click_2",
    "ui_click_3",
    "ui_click_4",
    "ui_click_5",
    "ui_mouse_click",
    "ui_mouse_release",
    "ui_rollover_1",
    "ui_rollover_2",
    "ui_rollover_3",
    "ui_select_soft",
    "ui_select_crisp",
  ],
  ui_toggles: [
    "ui_toggle_on",
    "ui_toggle_off",
    "ui_toggle_soft",
    "ui_switch_1",
    "ui_switch_2",
    "ui_switch_3",
    "ui_switch_4",
    "ui_switch_5",
  ],
  ui_windows: [
    "ui_maximize_1",
    "ui_maximize_2",
    "ui_maximize_3",
    "ui_maximize_4",
    "ui_minimize_1",
    "ui_minimize_2",
    "ui_minimize_3",
    "ui_minimize_4",
    "ui_open_1",
    "ui_open_2",
    "ui_close_1",
    "ui_close_2",
  ],
  ui_payoffs: [
    "ui_confirm_1",
    "ui_confirm_2",
    "ui_confirm_3",
    "ui_confirm_4",
    "ui_glass_1",
    "ui_glass_2",
    "ui_glass_3",
    "ui_glass_4",
    "ui_pluck_1",
    "ui_pluck_2",
  ],
  ui_alerts: [
    "ui_error_1",
    "ui_error_2",
    "ui_error_3",
    "ui_error_4",
    "ui_question_1",
    "ui_question_2",
    "ui_question_3",
    "ui_bong_deep",
  ],
  ui_motion: [
    "ui_drop_1",
    "ui_drop_2",
    "ui_drop_3",
    "ui_glitch_1",
    "ui_glitch_2",
    "ui_glitch_3",
    "ui_scratch_1",
    "ui_scratch_2",
    "ui_scroll_1",
    "ui_tick_1",
  ],
  whooshes: [
    "whoosh_soft",
    "whoosh_fast",
    "whoosh_deep",
    "whoosh_reverse",
    "swipe_card",
    "page_flip",
    "zoom_in",
    "zoom_out",
  ],
  pops_stickers: [
    "pop_bubble",
    "pop_double",
    "sticker_peel",
    "sticker_slap",
    "spring_boing",
    "bloop_up",
  ],
  impacts: [
    "impact_sub",
    "impact_punch",
    "stamp_thud",
    "slam_cinematic",
    "boom_reveal",
  ],
  risers: [
    "riser_short",
    "riser_cinematic",
    "riser_sparkle",
    "sweep_bright",
    "countdown_beep",
  ],
  notifications: [
    "notify_whatsapp",
    "notify_soft",
    "coin_cash",
    "level_up",
    "sparkle_magic",
  ],
  foley: [
    "marker_draw",
    "highlighter_swipe",
    "paper_rustle",
    "confetti_pop",
    "typewriter_burst",
    "camera_shutter",
  ],
};

export const SFX_CATALOG = Object.values(SFX_CATEGORIES).flat();

/**
 * 8 VO-safe seamless stereo loop music beds in remotion/public/music/*.mp3
 */
export const MUSIC_CATALOG = {
  corporate_clean_light: {
    id: "corporate_clean_light",
    file: "corporate_clean_light.mp3",
    bpm: 108,
    key: "C maj",
    defaultVolume: 0.11,
  },
  saas_upbeat_promo: {
    id: "saas_upbeat_promo",
    file: "saas_upbeat_promo.mp3",
    bpm: 120,
    key: "G maj",
    defaultVolume: 0.11,
  },
  fintech_dark_pulse: {
    id: "fintech_dark_pulse",
    file: "fintech_dark_pulse.mp3",
    bpm: 114,
    key: "A min",
    defaultVolume: 0.1,
  },
  lofi_coding_focus: {
    id: "lofi_coding_focus",
    file: "lofi_coding_focus.mp3",
    bpm: 86,
    key: "F maj7",
    defaultVolume: 0.11,
  },
  kinetic_ad_drive: {
    id: "kinetic_ad_drive",
    file: "kinetic_ad_drive.mp3",
    bpm: 126,
    key: "E min",
    defaultVolume: 0.1,
  },
  minimal_explainer_calm: {
    id: "minimal_explainer_calm",
    file: "minimal_explainer_calm.mp3",
    bpm: 96,
    key: "D maj",
    defaultVolume: 0.1,
  },
  canva_playful_bounce: {
    id: "canva_playful_bounce",
    file: "canva_playful_bounce.mp3",
    bpm: 116,
    key: "F maj",
    defaultVolume: 0.11,
  },
  ambient_horizon_pad: {
    id: "ambient_horizon_pad",
    file: "ambient_horizon_pad.mp3",
    bpm: 90,
    key: "C maj9",
    defaultVolume: 0.11,
  },
};

export const getSfxByCategory = (category) => SFX_CATEGORIES[category] || [];

export const getSfxPath = (name = "pop_bubble") => {
  const safeName = SFX_CATALOG.includes(name) ? name : "pop_bubble";
  return staticFile(`sfx/${safeName}.mp3`);
};

export const getMusicPath = (name = "corporate_clean_light") => {
  const safeName = Object.prototype.hasOwnProperty.call(MUSIC_CATALOG, name)
    ? name
    : "corporate_clean_light";
  return staticFile(`music/${safeName}.mp3`);
};

/**
 * Beat-synced SFX cue triggering `leadFrames` ahead of a visual impact frame.
 * Enforces VO-safe volume ceiling (default 0.17, clamped to [0, 0.35]).
 */
export const SfxCue = ({
  name = "pop_bubble",
  at = 0,
  leadFrames = 2,
  durationFrames = 45,
  volume = 0.17,
  playbackRate = 1,
}) => {
  const startFrame = Math.max(0, Math.round(at - leadFrames));
  const clampedVol = Math.max(0, Math.min(0.35, volume));

  return (
    <Sequence from={startFrame} durationInFrames={Math.max(1, durationFrames)} layout="none">
      <Audio src={getSfxPath(name)} volume={clampedVol} playbackRate={playbackRate} />
    </Sequence>
  );
};

/**
 * Seamless VO-friendly background music bed with smooth clamped fade-in/out and optional VO ducking.
 */
export const MusicBed = ({
  name = "corporate_clean_light",
  volume = null,
  fadeInFrames = 20,
  fadeOutFrames = 30,
  totalFrames = null,
  duckRanges = [],
  duckFactor = 0.45,
  loop = true,
}) => {
  const { durationInFrames } = useVideoConfig();
  const track = MUSIC_CATALOG[name] || MUSIC_CATALOG.corporate_clean_light;
  const baseVol = Math.max(0, Math.min(0.22, volume !== null ? volume : track.defaultVolume));
  const endFrame = Math.max(fadeInFrames + fadeOutFrames + 2, totalFrames || durationInFrames);

  const volumeFn = (f) => {
    const fin =
      fadeInFrames > 0
        ? interpolate(f, [0, fadeInFrames], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 1;
    const fout =
      fadeOutFrames > 0
        ? interpolate(f, [endFrame - fadeOutFrames, endFrame], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 1;

    let duck = 1;
    for (let i = 0; i < duckRanges.length; i++) {
      const r = duckRanges[i];
      if (r && typeof r.from === "number" && typeof r.to === "number" && f >= r.from - 6 && f <= r.to + 6) {
        const down = interpolate(f, [r.from - 6, r.from], [1, duckFactor], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const up = interpolate(f, [r.to, r.to + 6], [duckFactor, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        duck = Math.min(duck, f < r.from ? down : f > r.to ? up : duckFactor);
      }
    }
    return baseVol * fin * fout * duck;
  };

  return <Audio src={getMusicPath(name)} loop={loop} volume={volumeFn} />;
};
