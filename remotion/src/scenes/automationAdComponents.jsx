import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Circle, Polygon, Rect } from "@remotion/shapes";
import { FONT_CAIRO, LIGHT_AD_THEME } from "./automationAdTheme";

const C = LIGHT_AD_THEME.colors;

/**
 * BiDi-isolated LTR token for numbers, English badges, or phone/amount strings inside RTL Arabic.
 */
export const BiDiBadge = ({
  children,
  color = C.indigoText,
  bg = C.indigoSoft,
  border = C.indigoBorder,
  style = {},
}) => (
  <span
    dir="ltr"
    style={{
      display: "inline-block",
      unicodeBidi: "isolate",
      fontFamily: FONT_CAIRO,
      fontVariantNumeric: "tabular-nums",
      fontWeight: 700,
      color,
      background: bg,
      border: `1px solid ${border}`,
      borderRadius: 999,
      padding: "3px 10px",
      lineHeight: 1.35,
      ...style,
    }}
  >
    {children}
  </span>
);

/**
 * Word unit component (avoids calling hooks inside .map()).
 */
const WordToken = ({ word, index, delay, stepFrames, highlightWord, highlightColor, baseColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - (delay + index * stepFrames)),
    fps,
    config: LIGHT_AD_THEME.spring.snappy,
  });

  // Spring output stays unclamped for natural overshoot on translate/scale; opacity is clamped 0..1.
  const ty = interpolate(p, [0, 1], [24, 0]);
  const sc = interpolate(p, [0, 1], [0.92, 1]);
  const op = interpolate(p, [0, 0.45, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const clean = word.replace(/[،؟.!ـ:]/g, "");
  const isHi = Boolean(highlightWord && clean.includes(highlightWord));

  return (
    <span
      style={{
        display: "inline-block",
        opacity: op,
        transform: `translate3d(0, ${ty}px, 0) scale(${sc})`,
        color: isHi ? highlightColor : baseColor,
      }}
    >
      {word}
    </span>
  );
};

/**
 * RTL word-by-word kinetic Arabic reveal (zero letter-spacing, zero char split).
 */
export const KineticArabicLine = ({
  text,
  delay = 0,
  stepFrames = 3,
  highlightWord = "",
  highlightColor = C.emerald,
  fontSize = 38,
  fontWeight = 800,
  color = C.textPrimary,
  lineHeight = 1.32,
  align = "center",
}) => {
  const words = String(text || "").trim().split(/\s+/);

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        direction: "rtl",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : "flex-start",
        columnGap: 10,
        rowGap: 6,
        fontFamily: FONT_CAIRO,
        fontSize,
        fontWeight,
        lineHeight,
        textAlign: align,
        color,
      }}
    >
      {words.map((word, idx) => (
        <WordToken
          key={`${idx}-${word}`}
          word={word}
          index={idx}
          delay={delay}
          stepFrames={stepFrames}
          highlightWord={highlightWord}
          highlightColor={highlightColor}
          baseColor={color}
        />
      ))}
    </div>
  );
};

/**
 * Dual-side or vertical multi-property spring entrance (translate3d + scale + opacity; zero scaleX).
 */
export const GlideCard = ({
  children,
  fromSide = "up",
  delay = 0,
  distance = 44,
  scaleFrom = 0.94,
  preset = "standard",
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: LIGHT_AD_THEME.spring[preset] || LIGHT_AD_THEME.spring.standard,
  });

  const op = interpolate(p, [0, 0.4, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sc = interpolate(p, [0, 1], [scaleFrom, 1]);
  let tx = 0;
  let ty = 0;
  if (fromSide === "left") tx = interpolate(p, [0, 1], [-distance, 0]);
  else if (fromSide === "right") tx = interpolate(p, [0, 1], [distance, 0]);
  else if (fromSide === "up") ty = interpolate(p, [0, 1], [distance, 0]);
  else if (fromSide === "down") ty = interpolate(p, [0, 1], [-distance, 0]);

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
 * Subtle sinusoidal idle breathing for elements remaining on screen >2s.
 */
export const BreathingFloat = ({ children, amplitude = 0.016, periodFrames = 56, style = {} }) => {
  const frame = useCurrentFrame();
  const sc = 1 + amplitude * Math.sin((frame / periodFrames) * Math.PI * 2);
  const dy = Math.sin((frame / (periodFrames * 1.25)) * Math.PI * 2) * 3;
  return (
    <div style={{ transform: `translate3d(0, ${dy}px, 0) scale(${sc})`, ...style }}>
      {children}
    </div>
  );
};

/**
 * Subtle procedural SFX cue strictly between 0.12 and 0.18 volume.
 */
export const SubtleSfx = ({ file, atFrame = 0, volume = 0.14, sceneDuration = 150 }) => {
  const clampedVol = Math.max(0.12, Math.min(0.18, volume));
  const safeFrom = Math.max(0, Math.min(Math.max(0, sceneDuration - 4), atFrame));
  return (
    <Sequence from={safeFrom} durationInFrames={Math.max(4, sceneDuration - safeFrom)}>
      <Audio src={staticFile(`sfx/${file}`)} volume={clampedVol} />
    </Sequence>
  );
};

// =========================================================================
// 5-Layer Modern Light Depth Stack (zero heavy CSS blur, RTL-first)
// =========================================================================

const LayerDotGridBase = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const shift = (frame * 0.35) % 26;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(166deg, ${C.baseBgTint} 0%, ${C.baseBg} 46%, #FFFFFF 100%)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: -26,
          backgroundImage: "radial-gradient(#CBD5E1 1.35px, transparent 1.35px)",
          backgroundSize: "26px 26px",
          backgroundPosition: `${shift}px ${shift}px`,
          opacity: 0.55,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 5,
          background: accentColor,
        }}
      />
    </AbsoluteFill>
  );
};

const LayerShapesGeometry = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const dy1 = Math.sin(frame / 42) * 10;
  const dy2 = Math.cos(frame / 48) * 12;
  const rot = (frame * 0.25) % 360;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 70 + dy1, left: -34, opacity: 0.22 }}>
        <Circle radius={78} fill="none" stroke={accentColor} strokeWidth={2.5} />
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 92 + dy2,
          right: -28,
          opacity: 0.16,
          transform: `rotate(${rot}deg)`,
        }}
      >
        <Polygon points={6} radius={68} cornerRadius={10} fill="none" stroke={C.indigo} strokeWidth={2.5} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 410 - dy1,
          right: 22,
          opacity: 0.14,
          transform: `rotate(${-rot * 0.6}deg)`,
        }}
      >
        <Rect width={44} height={44} cornerRadius={12} fill="none" stroke={C.emerald} strokeWidth={2} />
      </div>
    </AbsoluteFill>
  );
};

const LayerGradeAndVignette = ({ accentColor }) => (
  <>
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        background: `linear-gradient(180deg, ${accentColor}0A 0%, transparent 25%, transparent 78%, rgba(15, 23, 42, 0.04) 100%)`,
      }}
    />
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        background: "radial-gradient(ellipse at center, transparent 66%, rgba(15, 23, 42, 0.06) 100%)",
      }}
    />
  </>
);

const StageExitWrapper = ({ children, enableExit = true }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  if (!enableExit || durationInFrames <= 24) {
    return <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>{children}</div>;
  }

  const exitStart = durationInFrames - 10;
  const exitEnd = durationInFrames - 1;
  const p = interpolate(frame, [exitStart, exitEnd], [0, 1], {
    easing: Easing.bezier(...LIGHT_AD_THEME.bezier.easeInExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ty = interpolate(p, [0, 1], [0, -24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sc = interpolate(p, [0, 1], [1, 0.97], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const op = interpolate(p, [0, 1], [1, 0.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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

const TopSceneHeader = ({ badge, sceneNum, totalScenes, accentColor }) => (
  <div
    dir="rtl"
    style={{
      position: "absolute",
      top: 26,
      left: 38,
      right: 38,
      zIndex: 20,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      direction: "rtl",
    }}
  >
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        background: C.cardBg,
        border: `1.5px solid ${C.border}`,
        borderRadius: 999,
        padding: "6px 14px",
        boxShadow: "0 4px 12px rgba(15, 23, 42, 0.05)",
      }}
    >
      <span style={{ width: 9, height: 9, borderRadius: 999, background: accentColor, display: "inline-block" }} />
      <span style={{ fontFamily: FONT_CAIRO, fontSize: 15, fontWeight: 700, color: C.textPrimary }}>
        {badge}
      </span>
    </div>

    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      {Array.from({ length: totalScenes }).map((_, i) => {
        const active = i + 1 === sceneNum;
        const done = i + 1 < sceneNum;
        return (
          <div
            key={i}
            style={{
              width: active ? 24 : 8,
              height: 8,
              borderRadius: 999,
              background: active ? accentColor : done ? `${accentColor}66` : C.borderStrong,
            }}
          />
        );
      })}
    </div>
  </div>
);

export const LightAdShell = ({
  children,
  badge = "أتمتة الأعمال الذكية",
  accentColor = C.indigo,
  sceneNum = 1,
  totalScenes = 5,
  enableExit = true,
}) => (
  <AbsoluteFill dir="rtl" lang="ar" style={{ direction: "rtl", fontFamily: FONT_CAIRO }}>
    {/* Layer 1: Light gradient + animated dot grid */}
    <LayerDotGridBase accentColor={accentColor} />
    {/* Layer 2: Soft @remotion/shapes geometric accents */}
    <LayerShapesGeometry accentColor={accentColor} />
    {/* Layer 3: Foreground safe-zone RTL stage + header */}
    <TopSceneHeader
      badge={badge}
      sceneNum={sceneNum}
      totalScenes={totalScenes}
      accentColor={accentColor}
    />
    <div
      dir="rtl"
      style={{
        direction: "rtl",
        position: "absolute",
        top: 84,
        left: 38,
        right: 38,
        bottom: 52,
        display: "flex",
        flexDirection: "column",
        zIndex: 10,
      }}
    >
      <StageExitWrapper enableExit={enableExit}>{children}</StageExitWrapper>
    </div>
    {/* Layers 4 & 5: Studio grade + subtle vignette */}
    <LayerGradeAndVignette accentColor={accentColor} />
  </AbsoluteFill>
);
