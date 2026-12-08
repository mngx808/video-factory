/**
 * Canva-Style Animated Sticker & Hand-Drawn Arrow Kit Tokens
 * Harmonized with v4_modern_light & Visual DNA Reference Analysis (config/visual_dna_profile.json)
 */

export const STICKER_KIT_VERSION = "2.0.0";

export const STICKER_PALETTES = {
  modernLight: {
    name: "Modern Light",
    bg: "#FFFFFF",
    tint: "#EEF2FF",
    ink: "#0F172A",
    accent: "#4F46E5",
    secondary: "#10B981",
    highlight: "#FEF08A",
    border: "#0F172A",
    dieCut: "#FFFFFF",
  },
  mintDark: {
    name: "Mint Tech (Ref 1)",
    bg: "#081818",
    tint: "#0D2B2B",
    ink: "#F8FAFC",
    accent: "#08F8B8",
    secondary: "#08E8A8",
    highlight: "#08F8B838",
    border: "#08F8B8",
    dieCut: "#FFFFFF",
  },
  violetPop: {
    name: "Violet Pop (Refs 3 & 7)",
    bg: "#EDE9FE",
    tint: "#F5F3FF",
    ink: "#1E1B4B",
    accent: "#7C3AED",
    secondary: "#8B5CF6",
    highlight: "#DDD6FE",
    border: "#5B21B6",
    dieCut: "#FFFFFF",
  },
  sunburst: {
    name: "Sunburst Sticky",
    bg: "#FEF3C7",
    tint: "#FFFBEB",
    ink: "#78350F",
    accent: "#F59E0B",
    secondary: "#B45309",
    highlight: "#FEF08A",
    border: "#B45309",
    dieCut: "#FFFFFF",
  },
  coralAlert: {
    name: "Coral Alert",
    bg: "#FEE2E2",
    tint: "#FEF2F2",
    ink: "#7F1D1D",
    accent: "#EF4444",
    secondary: "#DC2626",
    highlight: "#FECACA",
    border: "#991B1B",
    dieCut: "#FFFFFF",
  },
  skyUi: {
    name: "Sky SaaS UI (Refs 2 & 5)",
    bg: "#E0F2FE",
    tint: "#F0F9FF",
    ink: "#0C4A6E",
    accent: "#0284C7",
    secondary: "#F472B6",
    highlight: "#BAE6FD",
    border: "#0369A1",
    dieCut: "#FFFFFF",
  },
  cobaltMesh: {
    name: "Cobalt Mesh (Ref 8)",
    bg: "#E8EEF9",
    tint: "#DBEAFE",
    ink: "#050B18",
    accent: "#3B6FE8",
    secondary: "#38BDF8",
    highlight: "#BFDBFE",
    border: "#1E3A8A",
    dieCut: "#FFFFFF",
  },
  larkPrism: {
    name: "Lark Prism (Ref 9)",
    bg: "#FFFBEB",
    tint: "#FEF3C7",
    ink: "#0F172A",
    accent: "#6366F1",
    secondary: "#EC4899",
    highlight: "#FDE68A",
    border: "#312E81",
    dieCut: "#FFFFFF",
  },
  stakeCoral: {
    name: "Stake Coral (Ref 10)",
    bg: "#F5F3FF",
    tint: "#EDE9FE",
    ink: "#1E1B4B",
    accent: "#F45D5D",
    secondary: "#10B981",
    highlight: "#FECDD3",
    border: "#4C1D95",
    dieCut: "#FFFFFF",
  },
};

export const CANVA_SPRINGS = {
  pop: { damping: 11, stiffness: 230, mass: 0.72 },
  rise: { damping: 15, stiffness: 190, mass: 0.8 },
  tumble: { damping: 12, stiffness: 170, mass: 0.85 },
  stomp: { damping: 18, stiffness: 320, mass: 0.65 },
  snappy: { damping: 16, stiffness: 240, mass: 0.7 },
  smooth: { damping: 20, stiffness: 130, mass: 0.9 },
};

export const CANVA_BEZIER = {
  easeOutExpo: [0.16, 1, 0.3, 1],
  easeInExpo: [0.7, 0, 0.84, 0],
  easeOutBack: [0.34, 1.56, 0.64, 1],
  easeInOutCubic: [0.65, 0, 0.35, 1],
};

export const STICKER_SHADOWS = {
  dieCut: "0 6px 0 rgba(15, 23, 42, 0.16), 0 10px 18px rgba(15, 23, 42, 0.12)",
  hardOffset: "4px 5px 0 #0F172A",
  softCard: "0 10px 24px -6px rgba(15, 23, 42, 0.12), 0 4px 10px -4px rgba(15, 23, 42, 0.06)",
  noteLift: "0 14px 26px -8px rgba(15, 23, 42, 0.16), 3px 4px 0 rgba(15, 23, 42, 0.14)",
};

export const getStickerPalette = (name = "modernLight") =>
  STICKER_PALETTES[name] || STICKER_PALETTES.modernLight;
