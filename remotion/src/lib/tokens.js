/**
 * Universal v4_modern_light Design Tokens & Format Constants
 * Remotion 4.x | 720x900 (4:5) @ 24fps | RTL Arabic + BiDi-Isolated English/Code
 */

export const LIBRARY_VERSION = "1.0.0";

export const VIDEO_FORMAT = {
  width: 720,
  height: 900,
  fps: 24,
  aspectRatio: "4:5",
};

export const LIGHT_THEME = {
  baseBg: "#F8FAFC",
  cardSurface: "#FFFFFF",
  cardBorder: "#E2E8F0",
  textPrimary: "#0F172A",
  textSecondary: "#334155",
  textMuted: "#64748B",
  codeBg: "#0F172A",
  codeHeaderBg: "#1E293B",
  codeText: "#F8FAFC",
  codeBorder: "#334155",
  syntax: {
    keyword: "#C084FC",
    func: "#38BDF8",
    string: "#34D399",
    param: "#FBBF24",
    plain: "#F8FAFC",
    comment: "#94A3B8",
    danger: "#FB7185",
  },
};

export const MOOD_PALETTES = {
  hook_excited: {
    bgTint: "#EEF2FF",
    accent: "#4F46E5",
    badgeBg: "#E0E7FF",
    moodLabel: "حماسي · Hook",
  },
  concept_thinking: {
    bgTint: "#F0F9FF",
    accent: "#0284C7",
    badgeBg: "#E0F2FE",
    moodLabel: "مفهوم · Concept",
  },
  aha_surprised: {
    bgTint: "#ECFDF5",
    accent: "#059669",
    badgeBg: "#D1FAE5",
    moodLabel: "تطبيق · Aha!",
  },
  warning_pitfall: {
    bgTint: "#FEF2F2",
    accent: "#DC2626",
    badgeBg: "#FEE2E2",
    moodLabel: "تحذير · Pitfall",
  },
  quiz_challenge: {
    bgTint: "#F5F3FF",
    accent: "#7C3AED",
    badgeBg: "#EDE9FE",
    moodLabel: "اختبار · Quiz",
  },
};

export const SPRING_PRESETS = {
  standard: { damping: 14, stiffness: 180, mass: 0.8 },
  snappy: { damping: 16, stiffness: 240, mass: 0.7 },
  bouncy: { damping: 11, stiffness: 170, mass: 0.8 },
  gentle: { damping: 20, stiffness: 120, mass: 0.9 },
};

export const FONT_AR = '"CairoLocal", sans-serif';
export const FONT_MONO = '"Liberation Mono", "DejaVu Sans Mono", monospace';

export const clamp01 = (v) => Math.max(0, Math.min(1, v));

export const fmtTime = (sec) => {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
};

export const getMoodPalette = (mood = "hook_excited") =>
  MOOD_PALETTES[mood] || MOOD_PALETTES.hook_excited;
