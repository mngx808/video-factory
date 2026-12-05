import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AD_THEME } from "./b2bAdTheme";

const C = AD_THEME.colors;

// =========================================================================
// BiDi & Typography Helpers (remotion-best-practices arabic-text rules)
// =========================================================================

export const BiDiLtr = ({ children, color, bg, border, padding = "0 6px", style = {} }) => (
  <span
    dir="ltr"
    style={{
      display: "inline-block",
      unicodeBidi: "isolate",
      fontFamily: AD_THEME.fonts.mono,
      fontVariantNumeric: "tabular-nums",
      color: color || "inherit",
      background: bg || "transparent",
      border: border || "none",
      borderRadius: bg ? 10 : 0,
      padding: bg ? padding : 0,
      fontWeight: 700,
      ...style,
    }}
  >
    {children}
  </span>
);

/**
 * Word-level RTL kinetic reveal (never character-split Arabic!).
 * Highlights at most ONE target token to preserve visual hierarchy.
 */
export const AdWordReveal = ({
  text,
  highlightWord,
  highlightColor = C.hero,
  delay = 0,
  stepFrames = 3,
  fontSize = 50,
  fontWeight = 900,
  color = C.textPrimary,
  lineHeight = 1.24,
  align = "right",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = String(text || "").trim().split(/\s+/);

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : "flex-start",
        columnGap: 14,
        rowGap: 8,
        fontFamily: AD_THEME.fonts.arabic,
        fontSize,
        fontWeight,
        lineHeight,
        color,
        textAlign: align,
      }}
    >
      {words.map((word, idx) => {
        const start = delay + idx * stepFrames;
        const p = spring({
          frame: Math.max(0, frame - start),
          fps,
          config: AD_THEME.spring.snappy,
        });
        const y = interpolate(p, [0, 1], [26, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const sc = interpolate(p, [0, 1], [0.92, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const op = interpolate(p, [0, 0.35, 1], [0, 1, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const clean = word.replace(/[،؟.!ـ]/g, "");
        const isHighlight = Boolean(highlightWord && clean.includes(highlightWord));
        const isNumeric = /^[0-9+\-%]+$/.test(clean);

        return (
          <span
            key={`${idx}-${word}`}
            dir={isNumeric ? "ltr" : "rtl"}
            style={{
              display: "inline-block",
              unicodeBidi: isNumeric ? "isolate" : "normal",
              opacity: op,
              transform: `translate3d(0, ${y}px, 0) scale(${sc})`,
              color: isHighlight ? highlightColor : color,
              fontVariantNumeric: isNumeric ? "tabular-nums" : "normal",
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

/**
 * Multi-property spring entrance (translate + scale + opacity, never opacity-only).
 */
export const AdReveal = ({
  children,
  delay = 0,
  distance = 28,
  scaleFrom = 0.94,
  direction = "up",
  preset = "standard",
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: AD_THEME.spring[preset] || AD_THEME.spring.standard,
  });

  const op = interpolate(p, [0, 0.4, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sc = interpolate(p, [0, 1], [scaleFrom, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let tx = 0;
  let ty = 0;
  if (direction === "up") ty = interpolate(p, [0, 1], [distance, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (direction === "down") ty = interpolate(p, [0, 1], [-distance, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (direction === "left") tx = interpolate(p, [0, 1], [distance, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (direction === "right") tx = interpolate(p, [0, 1], [-distance, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        opacity: op,
        transform: `translate3d(${tx}px, ${ty}px, 0) scale(${sc})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Bezier-eased numeric counter with tabular-nums (zero linear interpolation).
 */
export const AdCounter = ({
  from = 0,
  to = 100,
  startFrame = 0,
  durationFrames = 26,
  prefix = "",
  suffix = "",
  color = C.textPrimary,
  fontSize = 64,
}) => {
  const frame = useCurrentFrame();
  const val = interpolate(frame, [startFrame, startFrame + Math.max(1, durationFrames)], [from, to], {
    easing: Easing.bezier(...AD_THEME.bezier.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <span
      dir="ltr"
      style={{
        display: "inline-block",
        unicodeBidi: "isolate",
        fontFamily: AD_THEME.fonts.mono,
        fontVariantNumeric: "tabular-nums",
        fontWeight: 900,
        fontSize,
        lineHeight: 1.05,
        color,
      }}
    >
      {`${prefix}${Math.round(val)}${suffix}`}
    </span>
  );
};

// =========================================================================
// Custom Vector SVG Icons (Zero Emoji Policy)
// =========================================================================

export const MihwarLogoSvg = ({ size = 76, color = C.hero }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <rect x="6" y="6" width="68" height="68" rx="20" fill={`${color}18`} stroke={color} strokeWidth="2.5" />
    <path
      d="M40 18 L58 29 V51 L40 62 L22 51 V29 Z"
      stroke={color}
      strokeWidth="3"
      strokeLinejoin="round"
      fill={`${color}14`}
    />
    <circle cx="40" cy="40" r="7" fill={color} />
    <path d="M40 18 V33 M58 29 L46 36 M58 51 L46 44 M40 62 V47 M22 51 L34 44 M22 29 L34 36" stroke={C.textPrimary} strokeWidth="2" strokeLinecap="round" opacity="0.85" />
  </svg>
);

export const ClockAlertSvg = ({ size = 40, color = C.danger }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="21" r="14" stroke={color} strokeWidth="2.6" fill={`${color}18`} />
    <path d="M20 13 V21 L26 24" stroke={C.textPrimary} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 4 H26" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

export const InboxDelaySvg = ({ size = 38, color = C.danger }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <rect x="5" y="9" width="30" height="22" rx="6" stroke={color} strokeWidth="2.4" fill={`${color}14`} />
    <path d="M6 12 L20 22 L34 12" stroke={C.textPrimary} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="32" cy="10" r="5" fill={color} />
  </svg>
);

export const SheetsChaosSvg = ({ size = 38, color = C.danger }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <rect x="6" y="7" width="20" height="24" rx="4" stroke={color} strokeWidth="2.2" fill={`${color}12`} />
    <rect x="14" y="11" width="20" height="24" rx="4" stroke={C.textSecondary} strokeWidth="2.2" fill={C.surface} />
    <path d="M18 18 H30 M18 23 H26 M18 28 H28" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const MissedDealSvg = ({ size = 38, color = C.danger }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <path d="M6 12 L16 21 L22 15 L33 27" stroke={color} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M25 27 H33 V19" stroke={color} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CrmNodeSvg = ({ size = 36, color = C.hero }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <circle cx="15" cy="15" r="5.5" stroke={color} strokeWidth="2.4" />
    <path d="M6 31 C6 25.5 10 23 15 23 C20 23 24 25.5 24 31" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="28" cy="16" r="4" stroke={C.accent} strokeWidth="2.2" />
    <path d="M26 24 C30.5 24 34 26 34 31" stroke={C.accent} strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const InvoiceNodeSvg = ({ size = 36, color = C.hero }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <rect x="9" y="5" width="22" height="30" rx="5" stroke={color} strokeWidth="2.4" fill={`${color}14`} />
    <path d="M14 14 H26 M14 20 H26 M14 26 H21" stroke={C.textPrimary} strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const AiSparkSvg = ({ size = 36, color = C.hero }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <path
      d="M20 5 L23.5 16.5 L35 20 L23.5 23.5 L20 35 L16.5 23.5 L5 20 L16.5 16.5 Z"
      fill={`${color}26`}
      stroke={color}
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
  </svg>
);

export const CheckCircleSvg = ({ size = 28, color = C.hero }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <circle cx="14" cy="14" r="12" fill={`${color}22`} stroke={color} strokeWidth="2.2" />
    <path d="M8.5 14.2 L12.2 17.8 L19.5 10.5" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ShieldTrustSvg = ({ size = 28, color = C.hero }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path
      d="M14 3 L23 7 V14 C23 19.8 19.1 24 14 25.5 C8.9 24 5 19.8 5 14 V7 L14 3 Z"
      fill={`${color}20`}
      stroke={color}
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <path d="M10 14.2 L13 17.2 L18.5 11.5" stroke={C.textPrimary} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowLeftSvg = ({ size = 26, color = "#06120E" }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path d="M22 14 H6 M12 8 L6 14 L12 20" stroke={color} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// =========================================================================
// 5-Layer Motion Graphics Scene Stack (remotion-motion-graphics)
// =========================================================================

const AdLayerBgMesh = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const dx1 = Math.sin(frame / 48) * 36;
  const dy1 = Math.cos(frame / 62) * 28;
  const gridShift = (frame * 0.45) % 36;

  return (
    <AbsoluteFill style={{ background: `linear-gradient(165deg, ${C.baseBgAlt} 0%, ${C.baseBg} 58%, #040812 100%)` }}>
      <div
        style={{
          position: "absolute",
          width: 920,
          height: 920,
          borderRadius: "50%",
          top: -340 + dy1,
          right: -240 + dx1,
          background: `radial-gradient(circle, ${accentColor}26 0%, transparent 64%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 780,
          height: 780,
          borderRadius: "50%",
          bottom: -320 - dy1,
          left: -240 - dx1,
          background: `radial-gradient(circle, ${C.accent}1A 0%, transparent 66%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: -36,
          backgroundImage: `radial-gradient(${C.borderStrong} 1.4px, transparent 1.4px)`,
          backgroundSize: "36px 36px",
          backgroundPosition: `${gridShift}px ${gridShift}px`,
          opacity: 0.34,
        }}
      />
    </AbsoluteFill>
  );
};

const AdLayerDepthArcs = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const rot = (frame * 0.14) % 360;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <svg
        width="1080"
        height="1350"
        viewBox="0 0 1080 1350"
        style={{ position: "absolute", inset: 0, opacity: 0.22 }}
      >
        <g transform={`rotate(${rot} 540 675)`}>
          <circle
            cx="540"
            cy="675"
            r="470"
            fill="none"
            stroke={accentColor}
            strokeWidth="1.5"
            strokeDasharray="10 18"
          />
          <circle
            cx="540"
            cy="675"
            r="590"
            fill="none"
            stroke={C.borderStrong}
            strokeWidth="1.2"
            strokeDasharray="4 14"
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const AdLayerGradeAndGrain = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const noiseSvg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E")`;

  return (
    <>
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <AbsoluteFill
          style={{
            background: `linear-gradient(180deg, ${accentColor}12 0%, transparent 28%, transparent 74%, rgba(2, 6, 14, 0.42) 100%)`,
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          backgroundImage: noiseSvg,
          backgroundSize: "220px 220px",
          backgroundPosition: `${(frame * 7) % 220}px ${(frame * 11) % 220}px`,
          opacity: 0.045,
          mixBlendMode: "overlay",
        }}
      />
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background: "radial-gradient(ellipse at center, transparent 58%, rgba(2, 4, 10, 0.48) 100%)",
        }}
      />
    </>
  );
};

const AdStageExit = ({ children, enableExit = true }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  if (!enableExit || durationInFrames <= 20) {
    return <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>{children}</div>;
  }

  const exitStart = durationInFrames - 10;
  const exitEnd = durationInFrames - 1;
  const p = interpolate(frame, [exitStart, exitEnd], [0, 1], {
    easing: Easing.bezier(...AD_THEME.bezier.easeInExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ty = interpolate(p, [0, 1], [0, -34], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sc = interpolate(p, [0, 1], [1, 0.96], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const op = interpolate(p, [0, 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        opacity: op,
        transform: `translate3d(0, ${ty}px, 0) scale(${sc})`,
      }}
    >
      {children}
    </div>
  );
};

const AdTopChrome = ({
  brandNameAr,
  brandNameEn,
  sceneNum,
  totalScenes,
  globalFrame,
  totalFrames,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const progress = Math.min(1, Math.max(0, (globalFrame + frame) / Math.max(1, totalFrames)));

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: 42,
        left: AD_THEME.safeZone.horizontal,
        right: AD_THEME.safeZone.horizontal,
        zIndex: 20,
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <MihwarLogoSvg size={38} color={C.hero} />
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                fontFamily: AD_THEME.fonts.arabic,
                fontSize: 23,
                fontWeight: 900,
                color: C.textPrimary,
              }}
            >
              {brandNameAr}
            </span>
            <BiDiLtr
              color={C.textSecondary}
              bg="rgba(255,255,255,0.06)"
              border={`1px solid ${C.border}`}
              padding="3px 10px"
              style={{ fontSize: 15 }}
            >
              {brandNameEn}
            </BiDiLtr>
          </div>
        </div>

        <BiDiLtr
          color={accentColor}
          bg={C.surface}
          border={`1.5px solid ${accentColor}55`}
          padding="5px 14px"
          style={{ fontSize: 16 }}
        >
          {`${String(sceneNum).padStart(2, "0")} / ${String(totalScenes).padStart(2, "0")}`}
        </BiDiLtr>
      </div>

      <div style={{ height: 5, borderRadius: 999, background: C.border, overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            width: `${progress * 100}%`,
            background: accentColor,
            borderRadius: 999,
          }}
        />
      </div>
    </div>
  );
};

export const AdFiveLayerShell = ({
  children,
  accentColor = C.hero,
  brandNameAr = "مِحور",
  brandNameEn = "Mihwar AI",
  sceneNum = 1,
  totalScenes = 6,
  globalFrame = 0,
  totalFrames = 1380,
  enableExit = true,
}) => (
  <AbsoluteFill>
    {/* Layer 1: Animated background mesh & drifting grid */}
    <AdLayerBgMesh accentColor={accentColor} />
    {/* Layer 2: Orbital depth geometry */}
    <AdLayerDepthArcs accentColor={accentColor} />
    {/* Layer 3: Safe-zone foreground content & chrome */}
    <AdTopChrome
      brandNameAr={brandNameAr}
      brandNameEn={brandNameEn}
      sceneNum={sceneNum}
      totalScenes={totalScenes}
      globalFrame={globalFrame}
      totalFrames={totalFrames}
      accentColor={accentColor}
    />
    <div
      style={{
        position: "absolute",
        top: AD_THEME.safeZone.top + 18,
        left: AD_THEME.safeZone.horizontal,
        right: AD_THEME.safeZone.horizontal,
        bottom: AD_THEME.safeZone.bottom,
        display: "flex",
        flexDirection: "column",
        zIndex: 10,
      }}
    >
      <AdStageExit enableExit={enableExit}>{children}</AdStageExit>
    </div>
    {/* Layers 4 & 5: Studio grade + grain + vignette */}
    <AdLayerGradeAndGrain accentColor={accentColor} />
  </AbsoluteFill>
);

export const AdBadge = ({ text, color = C.hero, bg = C.heroSoft, border = C.heroBorder, delay = 0 }) => (
  <AdReveal delay={delay} distance={14} scaleFrom={0.9}>
    <div
      dir="rtl"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        background: bg,
        color,
        border: `1.5px solid ${border}`,
        borderRadius: 999,
        padding: "8px 20px",
        fontFamily: AD_THEME.fonts.arabic,
        fontSize: 22,
        fontWeight: 900,
      }}
    >
      <span style={{ width: 9, height: 9, borderRadius: 999, background: color, display: "inline-block" }} />
      <span>{text}</span>
    </div>
  </AdReveal>
);

export const AdBottomAnchor = ({ text, color = C.hero, delay = 18 }) => (
  <AdReveal delay={delay} distance={18} style={{ marginTop: "auto" }}>
    <div
      dir="rtl"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: C.surfaceElevated,
        border: `1.5px solid ${C.borderStrong}`,
        borderRadius: 18,
        padding: "16px 22px",
        fontFamily: AD_THEME.fonts.arabic,
        fontSize: 23,
        fontWeight: 700,
        color: C.textPrimary,
      }}
    >
      <span>{text}</span>
      <span style={{ width: 12, height: 12, borderRadius: 999, background: color, flexShrink: 0 }} />
    </div>
  </AdReveal>
);

export const AdMetricBar = ({ label, valueText, ratio, color = C.hero, delay = 10 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: AD_THEME.spring.standard,
  });
  const pct = Math.max(0, Math.min(1, ratio)) * 100 * p;

  return (
    <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: AD_THEME.fonts.arabic, fontSize: 22, fontWeight: 700, color: C.textSecondary }}>
          {label}
        </span>
        <BiDiLtr color={color} style={{ fontSize: 22 }}>
          {valueText}
        </BiDiLtr>
      </div>
      <div style={{ height: 14, borderRadius: 999, background: C.border, overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            width: `${pct}%`,
            borderRadius: 999,
            background: color,
          }}
        />
      </div>
    </div>
  );
};
