import { loadFont } from "@remotion/google-fonts/Cairo";

const { fontFamily: cairoGoogle } = loadFont("normal", {
  weights: ["500", "700", "800"],
  subsets: ["arabic", "latin"],
});

export const FONT_CAIRO = `${cairoGoogle}, "CairoLocal", sans-serif`;

export const LIGHT_AD_THEME = {
  format: {
    width: 720,
    height: 900,
    fps: 30,
    aspectRatio: "4:5",
    direction: "rtl",
  },
  colors: {
    baseBg: "#F8FAFC",
    baseBgTint: "#EEF2FF",
    cardBg: "#FFFFFF",
    cardSubtle: "#F1F5F9",
    border: "#E2E8F0",
    borderStrong: "#CBD5E1",
    textPrimary: "#0F172A",
    textSecondary: "#334155",
    textMuted: "#64748B",
    emerald: "#10B981",
    emeraldSoft: "#ECFDF5",
    emeraldBorder: "#A7F3D0",
    emeraldText: "#047857",
    indigo: "#4F46E5",
    indigoSoft: "#EEF2FF",
    indigoBorder: "#C7D2FE",
    indigoText: "#3730A3",
    danger: "#EF4444",
    dangerSoft: "#FEF2F2",
    dangerBorder: "#FECACA",
    amber: "#F59E0B",
    amberSoft: "#FFFBEB",
    amberBorder: "#FDE68A",
    amberText: "#B45309",
    waHeader: "#075E54",
    waChatBg: "#EFEAE2",
    waOutgoing: "#D9FDD3",
    waBlueTick: "#38BDF8",
    vodafoneRed: "#E60000",
  },
  spring: {
    snappy: { damping: 16, stiffness: 230, mass: 0.75 },
    standard: { damping: 14, stiffness: 185, mass: 0.8 },
    bouncy: { damping: 12, stiffness: 190, mass: 0.82 },
    smooth: { damping: 20, stiffness: 130, mass: 0.9 },
  },
  bezier: {
    easeOutExpo: [0.16, 1, 0.3, 1],
    easeInExpo: [0.7, 0, 0.84, 0],
    easeInOutCubic: [0.65, 0, 0.35, 1],
  },
  sfxVolume: {
    whoosh: 0.15,
    pop: 0.17,
    tick: 0.15,
    chime: 0.19,
  },
};
