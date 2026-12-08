import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Star } from "@remotion/shapes";
import {
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { FONT_AR, FONT_MONO } from "../tokens";
import { CANVA_BEZIER, CANVA_SPRINGS, STICKER_SHADOWS, getStickerPalette } from "./tokens";
import { StickerMotion } from "./CanvaMotion";

const CheckVectorIcon = ({ size = 20, strokeWidth = 3 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M 5 12.5 L 10 17.5 L 19.5 7"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IdeaVectorIcon = ({ size = 20, strokeWidth = 2.4 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.8 10.6c.7.6 1.2 1.4 1.3 2.4h5c.1-1 .6-1.8 1.3-2.4A6 6 0 0 0 12 3Z"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const FireVectorIcon = ({ size = 20, strokeWidth = 2.3 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3c.8 3.2 4.5 5.2 4.5 9.2a4.5 4.5 0 1 1-9 0c0-2.1 1-3.8 2.2-5.1.2 1.5 1.1 2.3 2.3 2.4C11.4 7.5 11.5 5 12 3Z"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const AlertVectorIcon = ({ size = 20, strokeWidth = 2.4 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3.5 21 19.5H3L12 3.5Z"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
    <path d="M12 9.5v4.5M12 16.8h.01" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

const HeartVectorIcon = ({ size = 20, strokeWidth = 2.3 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 20.5s-7-4.5-8.5-9A4.8 4.8 0 0 1 12 6.8a4.8 4.8 0 0 1 8.5 4.7c-1.5 4.5-8.5 9-8.5 9Z"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
  </svg>
);

const StarVectorIcon = ({ size = 20, strokeWidth = 2.3 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3.2 14.8 8.9 21 9.8 16.5 14.2 17.6 20.4 12 17.5 6.4 20.4 7.5 14.2 3 9.8 9.2 8.9 12 3.2Z"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
  </svg>
);

const REACTION_ICONS = {
  check: { Icon: CheckVectorIcon, bg: "#10B981", fg: "#FFFFFF", ring: "#047857" },
  cross: { Icon: X, bg: "#EF4444", fg: "#FFFFFF", ring: "#B91C1C" },
  idea: { Icon: IdeaVectorIcon, bg: "#F59E0B", fg: "#FFFFFF", ring: "#B45309" },
  fire: { Icon: FireVectorIcon, bg: "#F97316", fg: "#FFFFFF", ring: "#C2410C" },
  alert: { Icon: AlertVectorIcon, bg: "#EF4444", fg: "#FFFFFF", ring: "#991B1B" },
  heart: { Icon: HeartVectorIcon, bg: "#EC4899", fg: "#FFFFFF", ring: "#BE185D" },
  zap: { Icon: Zap, bg: "#4F46E5", fg: "#FFFFFF", ring: "#3730A3" },
  star: { Icon: StarVectorIcon, bg: "#7C3AED", fg: "#FFFFFF", ring: "#5B21B6" },
};

/**
 * Translucent masking/washi tape strip with torn zigzag SVG edges.
 */
export const TapeSticker = ({
  width = 110,
  height = 28,
  color = "#FDE68A",
  stripeColor = "rgba(180, 83, 9, 0.16)",
  rotateDeg = -6,
  delay = 0,
  entrance = "rise",
  idle = "none",
  exitFrame = null,
  style = {},
}) => {
  const teeth = 5;
  const step = height / teeth;
  let leftEdge = `M 6 0`;
  for (let i = 0; i < teeth; i++) {
    leftEdge += ` L 0 ${(i + 0.5) * step} L 6 ${(i + 1) * step}`;
  }
  let rightEdge = `L ${width - 6} ${height}`;
  for (let i = teeth - 1; i >= 0; i--) {
    rightEdge += ` L ${width} ${(i + 0.5) * step} L ${width - 6} ${i * step}`;
  }
  const tapePath = `${leftEdge} ${rightEdge} Z`;

  return (
    <StickerMotion
      entrance={entrance}
      idle={idle}
      delay={delay}
      exitFrame={exitFrame}
      tiltDeg={rotateDeg}
      style={style}
    >
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block" }}>
        <path d={tapePath} fill={color} fillOpacity={0.86} stroke="rgba(15, 23, 42, 0.14)" strokeWidth="1.2" />
        <path
          d={`M 14 4 L 22 ${height - 4} M 32 4 L 40 ${height - 4} M ${width - 36} 4 L ${width - 28} ${height - 4}`}
          stroke={stripeColor}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </StickerMotion>
  );
};

/**
 * Folded-corner animated sticky note card with optional top tape, RTL Arabic support, and hard-offset shadow.
 */
export const StickyNoteSticker = ({
  title = "",
  children,
  palette = "sunburst",
  bg,
  borderColor,
  inkColor,
  width = 250,
  rotateDeg = -2.5,
  showTape = true,
  tapeColor = "#BAE6FD",
  delay = 0,
  entrance = "tumble",
  idle = "float",
  exitFrame = null,
  rtl = true,
  style = {},
}) => {
  const pal = getStickerPalette(palette);
  const noteBg = bg || pal.bg;
  const noteBorder = borderColor || pal.border;
  const noteInk = inkColor || pal.ink;

  return (
    <StickerMotion
      entrance={entrance}
      idle={idle}
      delay={delay}
      exitFrame={exitFrame}
      tiltDeg={rotateDeg}
      style={{ position: "relative", width, ...style }}
    >
      {showTape && (
        <div
          style={{
            position: "absolute",
            top: -13,
            left: "50%",
            transform: "translate3d(-50%, 0, 0)",
            zIndex: 3,
          }}
        >
          <TapeSticker width={88} height={24} color={tapeColor} rotateDeg={2} entrance="none" />
        </div>
      )}
      <div
        dir={rtl ? "rtl" : "ltr"}
        lang={rtl ? "ar" : "en"}
        style={{
          position: "relative",
          background: noteBg,
          border: `2.5px solid ${noteBorder}`,
          borderRadius: "14px 14px 14px 4px",
          padding: showTape ? "20px 16px 16px" : "15px 16px",
          boxShadow: STICKER_SHADOWS.noteLift,
          fontFamily: FONT_AR,
          color: noteInk,
          textAlign: rtl ? "right" : "left",
        }}
      >
        {/* Folded bottom-left corner accent */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: 20,
            height: 20,
            background: "linear-gradient(135deg, rgba(15,23,42,0.14) 50%, transparent 50%)",
            borderTopRightRadius: 6,
            pointerEvents: "none",
          }}
        />
        {title && (
          <div
            style={{
              fontSize: 16.5,
              fontWeight: 900,
              lineHeight: 1.3,
              marginBottom: children ? 6 : 0,
            }}
          >
            {title}
          </div>
        )}
        {children && (
          <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.45, opacity: 0.94 }}>
            {children}
          </div>
        )}
      </div>
    </StickerMotion>
  );
};

/**
 * Multi-point scalloped starburst seal with white die-cut outline and optional slow spin.
 */
export const BurstBadgeSticker = ({
  label = "جديد",
  sublabel = "",
  size = 128,
  points = 12,
  bg = "#4F46E5",
  textColor = "#FFFFFF",
  dieCutColor = "#FFFFFF",
  borderColor = "#0F172A",
  delay = 0,
  entrance = "pop",
  idle = "breathe",
  spinSpeed = 0,
  exitFrame = null,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const rot = spinSpeed !== 0 ? ((frame - delay) * spinSpeed) % 360 : 0;
  const outerR = size * 0.46;
  const innerR = size * 0.36;

  return (
    <StickerMotion
      entrance={entrance}
      idle={idle}
      delay={delay}
      exitFrame={exitFrame}
      style={{ position: "relative", width: size, height: size, ...style }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `rotate(${rot}deg)`,
        }}
      >
        <Star
          points={points}
          innerRadius={innerR}
          outerRadius={outerR}
          fill={bg}
          stroke={dieCutColor}
          strokeWidth={6}
        />
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `rotate(${rot}deg)`,
          pointerEvents: "none",
        }}
      >
        <Star
          points={points}
          innerRadius={innerR}
          outerRadius={outerR}
          fill="none"
          stroke={borderColor}
          strokeWidth={2}
        />
      </div>
      <div
        dir="rtl"
        lang="ar"
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: 12,
          fontFamily: FONT_AR,
          color: textColor,
          pointerEvents: "none",
        }}
      >
        <span style={{ fontSize: Math.max(14, size * 0.17), fontWeight: 900, lineHeight: 1.1 }}>
          {label}
        </span>
        {sublabel && (
          <span
            dir="ltr"
            style={{
              display: "inline-block",
              unicodeBidi: "isolate",
              fontFamily: FONT_MONO,
              fontSize: Math.max(10.5, size * 0.1),
              fontWeight: 700,
              marginTop: 2,
              opacity: 0.94,
            }}
          >
            {sublabel}
          </span>
        )}
      </div>
    </StickerMotion>
  );
};

/**
 * Hand-sketched comic/explainer speech bubble with configurable directional tail.
 */
export const SpeechBubbleSticker = ({
  children,
  tail = "bottom-right",
  bg = "#FFFFFF",
  borderColor = "#0F172A",
  textColor = "#0F172A",
  accentBadge = "",
  accentColor = "#4F46E5",
  maxWidth = 310,
  delay = 0,
  entrance = "pop",
  idle = "none",
  exitFrame = null,
  rtl = true,
  style = {},
}) => {
  const isTop = tail.startsWith("top");
  const isRight = tail.endsWith("right");
  const tailXStyle = isRight ? { right: 26 } : { left: 26 };
  const tailYStyle = isTop ? { top: -15 } : { bottom: -15 };

  return (
    <StickerMotion
      entrance={entrance}
      idle={idle}
      delay={delay}
      exitFrame={exitFrame}
      style={{ maxWidth, ...style }}
    >
      <div
        dir={rtl ? "rtl" : "ltr"}
        lang={rtl ? "ar" : "en"}
        style={{
          position: "relative",
          background: bg,
          border: `2.5px solid ${borderColor}`,
          borderRadius: 20,
          padding: "12px 16px",
          boxShadow: STICKER_SHADOWS.hardOffset,
          fontFamily: FONT_AR,
          color: textColor,
          fontSize: 15.5,
          fontWeight: 800,
          lineHeight: 1.42,
          textAlign: rtl ? "right" : "left",
        }}
      >
        {accentBadge && (
          <div
            style={{
              display: "inline-block",
              background: `${accentColor}1A`,
              color: accentColor,
              border: `1.5px solid ${accentColor}55`,
              borderRadius: 999,
              padding: "2px 10px",
              fontSize: 12,
              fontWeight: 900,
              marginBottom: 5,
            }}
          >
            {accentBadge}
          </div>
        )}
        <div>{children}</div>

        {/* Directional SVG Speech Tail */}
        <svg
          width="24"
          height="16"
          viewBox="0 0 24 16"
          style={{
            position: "absolute",
            ...tailXStyle,
            ...tailYStyle,
            transform: `${isTop ? "scaleY(-1)" : ""} ${isRight ? "" : "scaleX(-1)"}`.trim(),
          }}
        >
          <path d="M 2 0 L 18 14 L 18 0 Z" fill={bg} />
          <path
            d="M 2 0 L 18 14 L 18 0"
            fill="none"
            stroke={borderColor}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </StickerMotion>
  );
};

/**
 * Rubber-stamp impact seal with high-stiffness stomp entrance + damped impact micro-shake.
 */
export const StampSticker = ({
  text = "مُعتمد",
  subtext = "VERIFIED",
  color = "#059669",
  bg = "rgba(236, 253, 245, 0.94)",
  icon = "check",
  rotateDeg = -8,
  delay = 0,
  exitFrame = null,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < delay) return null;
  if (exitFrame !== null && frame > exitFrame + 9) return null;

  const localF = Math.max(0, frame - delay);
  const p = spring({
    frame: localF,
    fps,
    config: CANVA_SPRINGS.stomp,
  });

  // Damped micro-shake right as the stamp hits (frames 3..12)
  const shakeDecay = localF >= 2 && localF <= 14 ? Math.exp(-(localF - 2) * 0.38) : 0;
  const shakeX = Math.sin(localF * 2.4) * 5.5 * shakeDecay;
  const shakeY = Math.cos(localF * 3.1) * 3.5 * shakeDecay;

  const sc = interpolate(p, [0, 1], [1.55, 1]);
  const op = interpolate(p, [0, 0.3, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitOp =
    exitFrame !== null && frame >= exitFrame
      ? interpolate(frame, [exitFrame, exitFrame + 9], [1, 0], {
          easing: Easing.bezier(...CANVA_BEZIER.easeInExpo),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const iconCfg = REACTION_ICONS[icon];
  const IconComp = iconCfg ? iconCfg.Icon : CheckVectorIcon;

  return (
    <div
      style={{
        display: "inline-block",
        opacity: op * exitOp,
        transform: `translate3d(${shakeX}px, ${shakeY}px, 0) rotate(${rotateDeg}deg) scale(${sc})`,
        transformOrigin: "center center",
        ...style,
      }}
    >
      <div
        dir="rtl"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: bg,
          border: `3.5px solid ${color}`,
          borderRadius: 14,
          padding: "6px 14px",
          boxShadow: `inset 0 0 0 2px #FFFFFF, 3px 4px 0 ${color}44`,
        }}
      >
        <div
          style={{
            width: 26,
            height: 26,
            borderRadius: 999,
            background: color,
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconComp size={16} strokeWidth={3} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontFamily: FONT_AR,
              fontSize: 17,
              fontWeight: 900,
              color,
              lineHeight: 1.15,
            }}
          >
            {text}
          </span>
          {subtext && (
            <span
              dir="ltr"
              style={{
                display: "inline-block",
                unicodeBidi: "isolate",
                fontFamily: FONT_MONO,
                fontSize: 10.5,
                fontWeight: 700,
                color,
                opacity: 0.85,
              }}
            >
              {subtext}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

const SparklePiece = ({ index, total, triggerFrame, duration, radius, color, accent, variant }) => {
  const frame = useCurrentFrame();
  if (frame < triggerFrame || frame > triggerFrame + duration) return null;

  const t = interpolate(frame, [triggerFrame, triggerFrame + duration], [0, 1], {
    easing: Easing.bezier(...CANVA_BEZIER.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const op = interpolate(frame, [triggerFrame, triggerFrame + 4, triggerFrame + duration], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const angle = (index / Math.max(1, total)) * Math.PI * 2 - Math.PI / 2;
  const dist = interpolate(t, [0, 1], [10, radius], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tx = Math.cos(angle) * dist;
  const ty = Math.sin(angle) * dist;
  const sc = interpolate(t, [0, 0.35, 1], [0.4, 1.1, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fill = index % 2 === 0 ? color : accent;

  if (variant === "accentRays") {
    const deg = (angle * 180) / Math.PI;
    return (
      <div
        style={{
          position: "absolute",
          opacity: op,
          transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${deg}deg) scale(${sc})`,
        }}
      >
        <div style={{ width: 16, height: 4, borderRadius: 999, background: fill }} />
      </div>
    );
  }

  if (variant === "confetti") {
    const spin = index * 45 + t * 140;
    return (
      <div
        style={{
          position: "absolute",
          opacity: op,
          transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${spin}deg) scale(${sc})`,
        }}
      >
        <div
          style={{
            width: index % 2 === 0 ? 11 : 8,
            height: index % 2 === 0 ? 7 : 8,
            borderRadius: index % 3 === 0 ? 999 : 2,
            background: fill,
          }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        opacity: op,
        transform: `translate3d(${tx}px, ${ty}px, 0) scale(${sc})`,
      }}
    >
      <Star points={4} innerRadius={4} outerRadius={11} fill={fill} />
    </div>
  );
};

/**
 * Window-gated animated accent doodle cluster ("sparkles" | "accentRays" | "confetti").
 * Zero hooks inside .map() — delegates animation to SparklePiece child component.
 */
export const SparkleCluster = ({
  triggerFrame = 0,
  durationFrames = 26,
  count = 6,
  radius = 74,
  variant = "sparkles",
  color = "#4F46E5",
  accent = "#F59E0B",
  style = {},
}) => {
  const frame = useCurrentFrame();
  if (frame < triggerFrame || frame > triggerFrame + durationFrames) return null;

  const indices = Array.from({ length: Math.max(3, count) }, (_, i) => i);

  return (
    <div
      style={{
        position: "relative",
        width: radius * 2,
        height: radius * 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        ...style,
      }}
    >
      {indices.map((idx) => (
        <SparklePiece
          key={idx}
          index={idx}
          total={indices.length}
          triggerFrame={triggerFrame}
          duration={durationFrames}
          radius={radius}
          color={color}
          accent={accent}
          variant={variant}
        />
      ))}
    </div>
  );
};

/**
 * Die-cut white-bordered Canva reaction sticker using crisp lucide-react icons (zero emojis).
 */
export const ReactionSticker = ({
  type = "idea",
  size = 54,
  delay = 0,
  entrance = "pop",
  idle = "wiggle",
  rotateDeg = -6,
  exitFrame = null,
  style = {},
}) => {
  const cfg = REACTION_ICONS[type] || REACTION_ICONS.idea;
  const IconComp = cfg.Icon;

  return (
    <StickerMotion
      entrance={entrance}
      idle={idle}
      delay={delay}
      exitFrame={exitFrame}
      tiltDeg={rotateDeg}
      style={style}
    >
      <div
        style={{
          width: size,
          height: size,
          borderRadius: 999,
          background: "#FFFFFF",
          padding: 4,
          boxShadow: STICKER_SHADOWS.dieCut,
          border: `2px solid ${cfg.ring}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 999,
            background: cfg.bg,
            color: cfg.fg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <IconComp size={Math.round(size * 0.48)} strokeWidth={2.75} />
        </div>
      </div>
    </StickerMotion>
  );
};

/**
 * Tilted die-cut annotation sticker pill with vector icon and RTL Arabic or BiDi LTR label.
 */
export const StickerPillTag = ({
  label = "نصيحة",
  icon = "sparkles",
  bg = "#4F46E5",
  textColor = "#FFFFFF",
  borderColor = "#0F172A",
  rotateDeg = -3,
  delay = 0,
  entrance = "pop",
  idle = "boil",
  exitFrame = null,
  rtl = true,
  style = {},
}) => {
  const cfg = REACTION_ICONS[icon];
  const IconComp = cfg ? cfg.Icon : Sparkles;

  return (
    <StickerMotion
      entrance={entrance}
      idle={idle}
      delay={delay}
      exitFrame={exitFrame}
      tiltDeg={rotateDeg}
      style={style}
    >
      <div
        dir={rtl ? "rtl" : "ltr"}
        lang={rtl ? "ar" : "en"}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 7,
          background: "#FFFFFF",
          padding: 3.5,
          borderRadius: 999,
          border: `2px solid ${borderColor}`,
          boxShadow: STICKER_SHADOWS.dieCut,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            background: bg,
            color: textColor,
            borderRadius: 999,
            padding: "5px 13px",
            fontFamily: rtl ? FONT_AR : FONT_MONO,
            fontSize: 14,
            fontWeight: 900,
          }}
        >
          <IconComp size={15} strokeWidth={2.7} />
          <span>{label}</span>
        </div>
      </div>
    </StickerMotion>
  );
};

/**
 * Hand-drawn pointer cursor sticker with window-gated tap ripple and press bounce.
 */
export const PointerTapSticker = ({
  tapFrame = 18,
  delay = 0,
  color = "#4F46E5",
  size = 42,
  exitFrame = null,
  style = {},
}) => {
  const frame = useCurrentFrame();
  if (frame < delay) return null;
  if (exitFrame !== null && frame > exitFrame + 9) return null;

  const isTapping = frame >= tapFrame && frame <= tapFrame + 14;
  const tapScale = isTapping
    ? interpolate(frame, [tapFrame, tapFrame + 3, tapFrame + 11], [1, 0.8, 1], {
        easing: Easing.bezier(0.22, 1, 0.36, 1),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  const showRipple = frame >= tapFrame && frame <= tapFrame + 20;
  const rippleR = showRipple
    ? interpolate(frame, [tapFrame, tapFrame + 18], [6, 36], {
        easing: Easing.bezier(...CANVA_BEZIER.easeOutExpo),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;
  const rippleOp = showRipple
    ? interpolate(frame, [tapFrame, tapFrame + 4, tapFrame + 18], [0, 0.85, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <StickerMotion
      entrance="pop"
      idle="none"
      delay={delay}
      exitFrame={exitFrame}
      style={{ position: "relative", width: size, height: size, ...style }}
    >
      {showRipple && (
        <div
          style={{
            position: "absolute",
            left: 8 - rippleR,
            top: 8 - rippleR,
            width: rippleR * 2,
            height: rippleR * 2,
            borderRadius: 999,
            border: `3px solid ${color}`,
            background: `${color}1F`,
            opacity: rippleOp,
            pointerEvents: "none",
          }}
        />
      )}
      <div style={{ transform: `scale(${tapScale})`, transformOrigin: "6px 6px" }}>
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
          <path
            d="M 7 5 L 16 32 L 21.5 21.5 L 33 16.5 L 7 5 Z"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M 10 8.5 L 16.5 27.5 L 20.5 19.5 L 28.5 16 L 10 8.5 Z"
            fill={color}
          />
        </svg>
      </div>
    </StickerMotion>
  );
};

/**
 * 10. Angled Canva promo/section ribbon banner with folded back tails.
 */
export const RibbonBannerSticker = ({
  text = "ميزة جديدة",
  subtext = "",
  palette = "modernLight",
  bg = null,
  textColor = "#FFFFFF",
  rotateDeg = -2.5,
  rtl = true,
  delay = 0,
  exitFrame = null,
  style = {},
}) => {
  const pal = getStickerPalette(palette);
  const fill = bg || pal.accent;

  return (
    <StickerMotion
      entrance="pop"
      idle="breathe"
      delay={delay}
      exitFrame={exitFrame}
      tiltDeg={rotateDeg}
      style={style}
    >
      <div
        dir={rtl ? "rtl" : "ltr"}
        lang={rtl ? "ar" : "en"}
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 22px",
        }}
      >
        <svg
          width="28"
          height="46"
          viewBox="0 0 28 46"
          style={{ position: "absolute", left: 0, top: 8, pointerEvents: "none" }}
        >
          <polygon points="0,4 28,4 28,42 0,42 10,23" fill={pal.border} opacity="0.88" />
        </svg>
        <svg
          width="28"
          height="46"
          viewBox="0 0 28 46"
          style={{ position: "absolute", right: 0, top: 8, pointerEvents: "none" }}
        >
          <polygon points="0,4 28,4 18,23 28,42 0,42" fill={pal.border} opacity="0.88" />
        </svg>
        <div
          style={{
            position: "relative",
            background: fill,
            color: textColor,
            border: `2.5px solid ${pal.border}`,
            borderRadius: 10,
            padding: "9px 24px",
            boxShadow: STICKER_SHADOWS.hardOffset,
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            fontFamily: rtl ? FONT_AR : FONT_MONO,
          }}
        >
          <span style={{ fontSize: 19, fontWeight: 900 }}>{text}</span>
          {subtext ? (
            <span
              dir="ltr"
              style={{
                display: "inline-block",
                unicodeBidi: "isolate",
                fontVariantNumeric: "tabular-nums",
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 800,
                background: "rgba(255,255,255,0.22)",
                borderRadius: 999,
                padding: "2px 9px",
              }}
            >
              {subtext}
            </span>
          ) : null}
        </div>
      </div>
    </StickerMotion>
  );
};

/**
 * 11. Die-cut tilted price/offer tag with punched eyelet hole and tabular LTR value.
 */
export const PriceTagSticker = ({
  value = "499 EGP",
  label = "عرض الإطلاق",
  oldValue = "",
  palette = "sunburst",
  rotateDeg = -5,
  rtl = true,
  delay = 0,
  exitFrame = null,
  style = {},
}) => {
  const pal = getStickerPalette(palette);

  return (
    <StickerMotion
      entrance="tumble"
      idle="float"
      delay={delay}
      exitFrame={exitFrame}
      tiltDeg={rotateDeg}
      style={style}
    >
      <div
        dir={rtl ? "rtl" : "ltr"}
        lang={rtl ? "ar" : "en"}
        style={{
          position: "relative",
          display: "inline-flex",
          flexDirection: "column",
          gap: 4,
          background: pal.bg,
          color: pal.ink,
          border: `2.5px solid ${pal.border}`,
          outline: `4px solid ${pal.dieCut}`,
          borderRadius: 16,
          padding: "12px 18px 12px 34px",
          boxShadow: STICKER_SHADOWS.dieCut,
          fontFamily: rtl ? FONT_AR : FONT_MONO,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 11,
            top: "50%",
            transform: "translateY(-50%)",
            width: 12,
            height: 12,
            borderRadius: 999,
            background: "#FFFFFF",
            border: `2.5px solid ${pal.border}`,
          }}
        />
        <span style={{ fontSize: 12, fontWeight: 800, color: pal.secondary }}>{label}</span>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <span
            dir="ltr"
            style={{
              display: "inline-block",
              unicodeBidi: "isolate",
              fontVariantNumeric: "tabular-nums",
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 900,
              color: pal.ink,
            }}
          >
            {value}
          </span>
          {oldValue ? (
            <span
              dir="ltr"
              style={{
                display: "inline-block",
                unicodeBidi: "isolate",
                fontVariantNumeric: "tabular-nums",
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 700,
                textDecoration: "line-through",
                opacity: 0.65,
              }}
            >
              {oldValue}
            </span>
          ) : null}
        </div>
      </div>
    </StickerMotion>
  );
};

/**
 * 12. Animated SVG radial donut ring with clamped count-up percentage (tabular LTR).
 */
export const ProgressRingSticker = ({
  percent = 92,
  label = "نسبة الإنجاز",
  size = 118,
  color = "#10B981",
  trackColor = "#E2E8F0",
  delay = 0,
  duration = 28,
  rtl = true,
  exitFrame = null,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const safePercent = Math.max(0, Math.min(100, percent));
  const progress = interpolate(frame, [delay, delay + Math.max(1, duration)], [0, 1], {
    easing: Easing.bezier(...CANVA_BEZIER.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const currentPct = Math.round(safePercent * progress);
  const strokeWidth = 10;
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - (safePercent / 100) * progress);

  return (
    <StickerMotion
      entrance="pop"
      idle="none"
      delay={delay}
      exitFrame={exitFrame}
      style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 8, ...style }}
    >
      <div
        style={{
          position: "relative",
          width: size,
          height: size,
          background: "#FFFFFF",
          borderRadius: 999,
          border: "2.5px solid #0F172A",
          boxShadow: STICKER_SHADOWS.dieCut,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={trackColor} strokeWidth={strokeWidth} />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <span
          dir="ltr"
          style={{
            position: "absolute",
            display: "inline-block",
            unicodeBidi: "isolate",
            fontVariantNumeric: "tabular-nums",
            fontFamily: FONT_MONO,
            fontSize: Math.round(size * 0.23),
            fontWeight: 900,
            color: "#0F172A",
          }}
        >
          {currentPct}%
        </span>
      </div>
      {label ? (
        <span
          dir={rtl ? "rtl" : "ltr"}
          lang={rtl ? "ar" : "en"}
          style={{
            fontFamily: rtl ? FONT_AR : FONT_MONO,
            fontSize: 13,
            fontWeight: 800,
            color: "#0F172A",
            background: "#FFFFFF",
            border: "2px solid #0F172A",
            borderRadius: 999,
            padding: "2px 10px",
          }}
        >
          {label}
        </span>
      ) : null}
    </StickerMotion>
  );
};

const ChecklistRowItem = ({ text, itemDelay, accent, ink, rtl }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < itemDelay) {
    return (
      <div style={{ opacity: 0, height: 24, display: "flex", alignItems: "center" }}>
        <span>{text}</span>
      </div>
    );
  }
  const p = spring({ frame: frame - itemDelay, fps, config: CANVA_SPRINGS.snappy });
  const tx = interpolate(p, [0, 1], [rtl ? 16 : -16, 0]);
  const op = interpolate(p, [0, 0.5, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        opacity: op,
        transform: `translate3d(${tx}px, 0, 0)`,
      }}
    >
      <div
        style={{
          width: 20,
          height: 20,
          borderRadius: 6,
          background: accent,
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <CheckVectorIcon size={13} strokeWidth={3} />
      </div>
      <span style={{ fontSize: 14, fontWeight: 700, color: ink }}>{text}</span>
    </div>
  );
};

/**
 * 13. Crisp bordered Canva checklist card with staggered child rows (zero hooks in .map).
 */
export const ChecklistCardSticker = ({
  title = "خطوات التشغيل",
  items = ["ربط الحساب", "ضبط الرد التلقائي", "إطلاق الحملة"],
  palette = "modernLight",
  delay = 0,
  stagger = 8,
  rtl = true,
  exitFrame = null,
  style = {},
}) => {
  const pal = getStickerPalette(palette);

  return (
    <StickerMotion
      entrance="rise"
      idle="none"
      delay={delay}
      exitFrame={exitFrame}
      style={style}
    >
      <div
        dir={rtl ? "rtl" : "ltr"}
        lang={rtl ? "ar" : "en"}
        style={{
          background: pal.bg,
          border: `2.5px solid ${pal.border}`,
          borderRadius: 16,
          padding: "14px 18px",
          boxShadow: STICKER_SHADOWS.hardOffset,
          fontFamily: rtl ? FONT_AR : FONT_MONO,
          minWidth: 230,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <div
          style={{
            fontSize: 15,
            fontWeight: 900,
            color: pal.accent,
            borderBottom: `1.5px solid ${pal.tint}`,
            paddingBottom: 6,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {items.map((item, idx) => (
            <ChecklistRowItem
              key={`${idx}-${item}`}
              text={item}
              itemDelay={delay + 8 + idx * stagger}
              accent={pal.secondary}
              ink={pal.ink}
              rtl={rtl}
            />
          ))}
        </div>
      </div>
    </StickerMotion>
  );
};

/**
 * 14. Live ticking urgency/quiz countdown pill with pulsing ring and tabular LTR counter.
 */
export const CountdownBadgeSticker = ({
  seconds = 4,
  label = "الوقت المتبقي",
  palette = "coralAlert",
  delay = 0,
  fpsOverride = null,
  rtl = true,
  exitFrame = null,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps: videoFps } = useVideoConfig();
  const fps = fpsOverride || videoFps;
  const elapsedSec = Math.max(0, (frame - delay) / Math.max(1, fps));
  const remaining = Math.max(0, Math.ceil(seconds - elapsedSec));
  const formatted = `00:${String(remaining).padStart(2, "0")}`;
  const pal = getStickerPalette(palette);
  const pulse = 1 + 0.05 * Math.sin(Math.max(0, frame - delay) * 0.35);

  return (
    <StickerMotion
      entrance="pop"
      idle="none"
      delay={delay}
      exitFrame={exitFrame}
      style={style}
    >
      <div
        dir={rtl ? "rtl" : "ltr"}
        lang={rtl ? "ar" : "en"}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          background: pal.bg,
          color: pal.ink,
          border: `2.5px solid ${pal.border}`,
          borderRadius: 999,
          padding: "7px 16px",
          boxShadow: STICKER_SHADOWS.dieCut,
          fontFamily: rtl ? FONT_AR : FONT_MONO,
        }}
      >
        <span style={{ fontSize: 14, fontWeight: 800 }}>{label}</span>
        <span
          dir="ltr"
          style={{
            display: "inline-block",
            unicodeBidi: "isolate",
            fontVariantNumeric: "tabular-nums",
            fontFamily: FONT_MONO,
            fontSize: 16,
            fontWeight: 900,
            background: pal.accent,
            color: "#FFFFFF",
            borderRadius: 999,
            padding: "2px 10px",
            transform: `scale(${remaining > 0 ? pulse : 1})`,
          }}
        >
          {formatted}
        </span>
      </div>
    </StickerMotion>
  );
};

/**
 * 15. StakeSeeker-inspired crisp pop-out KPI card with animated SVG mini-sparkline.
 */
export const MetricPopCard = ({
  label = "معدل التحويل",
  value = "+248%",
  delta = "+34%",
  positive = true,
  sparkline = [18, 26, 22, 38, 34, 52, 68],
  palette = "stakeCoral",
  delay = 0,
  exitFrame = null,
  rtl = true,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const pal = getStickerPalette(palette);
  const drawProg = interpolate(frame, [delay + 6, delay + 28], [0, 1], {
    easing: Easing.bezier(...CANVA_BEZIER.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const w = 136;
  const h = 38;
  const minV = Math.min(...sparkline);
  const maxV = Math.max(...sparkline, minV + 1);
  const pts = sparkline
    .map((v, idx) => {
      const px = (idx / Math.max(1, sparkline.length - 1)) * w;
      const py = h - 4 - ((v - minV) / (maxV - minV)) * (h - 8);
      return `${px.toFixed(1)},${py.toFixed(1)}`;
    })
    .join(" ");

  const lineColor = positive ? "#10B981" : "#EF4444";

  return (
    <StickerMotion
      entrance="pop"
      idle="float"
      delay={delay}
      exitFrame={exitFrame}
      style={style}
    >
      <div
        dir={rtl ? "rtl" : "ltr"}
        lang={rtl ? "ar" : "en"}
        style={{
          background: "#FFFFFF",
          border: `2.5px solid ${pal.border}`,
          borderRadius: 16,
          padding: "12px 16px",
          boxShadow: STICKER_SHADOWS.softCard,
          fontFamily: rtl ? FONT_AR : FONT_MONO,
          display: "flex",
          flexDirection: "column",
          gap: 6,
          minWidth: 190,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 800, color: "#475569" }}>{label}</span>
          <span
            dir="ltr"
            style={{
              display: "inline-block",
              unicodeBidi: "isolate",
              fontVariantNumeric: "tabular-nums",
              fontFamily: FONT_MONO,
              fontSize: 12,
              fontWeight: 900,
              color: lineColor,
              background: positive ? "#ECFDF5" : "#FEF2F2",
              borderRadius: 999,
              padding: "2px 8px",
            }}
          >
            {delta}
          </span>
        </div>
        <span
          dir="ltr"
          style={{
            display: "inline-block",
            unicodeBidi: "isolate",
            fontVariantNumeric: "tabular-nums",
            fontFamily: FONT_MONO,
            fontSize: 24,
            fontWeight: 900,
            color: "#0F172A",
          }}
        >
          {value}
        </span>
        <svg width={w} height={h} style={{ overflow: "visible" }}>
          <polyline
            fill="none"
            stroke={lineColor}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={pts}
            strokeDasharray="260"
            strokeDashoffset={260 * (1 - drawProg)}
          />
        </svg>
      </div>
    </StickerMotion>
  );
};

/**
 * 16. Canva testimonial / insight quote card with oversized SVG quotation mark badge.
 */
export const QuoteCardSticker = ({
  quote = "وفرنا ٣ ساعات يومياً في الرد على الرسائل",
  author = "أحمد منصور",
  role = "مدير متجر إلكتروني",
  palette = "violetPop",
  rotateDeg = 1.5,
  delay = 0,
  exitFrame = null,
  rtl = true,
  style = {},
}) => {
  const pal = getStickerPalette(palette);

  return (
    <StickerMotion
      entrance="rise"
      idle="none"
      delay={delay}
      exitFrame={exitFrame}
      tiltDeg={rotateDeg}
      style={style}
    >
      <div
        dir={rtl ? "rtl" : "ltr"}
        lang={rtl ? "ar" : "en"}
        style={{
          position: "relative",
          background: "#FFFFFF",
          border: `2.5px solid ${pal.border}`,
          borderRadius: 18,
          padding: "16px 18px 14px",
          boxShadow: STICKER_SHADOWS.hardOffset,
          fontFamily: rtl ? FONT_AR : FONT_MONO,
          maxWidth: 320,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -13,
            right: rtl ? 16 : undefined,
            left: rtl ? undefined : 16,
            background: pal.accent,
            color: "#FFFFFF",
            borderRadius: 999,
            width: 28,
            height: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: `2px solid ${pal.border}`,
            fontFamily: FONT_MONO,
            fontSize: 16,
            fontWeight: 900,
          }}
        >
          “
        </div>
        <div style={{ fontSize: 15, fontWeight: 800, color: "#0F172A", lineHeight: 1.45, marginTop: 4 }}>
          {quote}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#475569" }}>
          <strong style={{ color: pal.accent }}>{author}</strong>
          {role ? <span>· {role}</span> : null}
        </div>
      </div>
    </StickerMotion>
  );
};

/**
 * 17. Realistic floating WhatsApp/SaaS notification toast banner with unread counter pill.
 */
export const NotificationToastSticker = ({
  appName = "WhatsApp Bot",
  title = "عميل جديد سأل عن السعر",
  message = "تم إرسال التفاصيل ورابط الحجز تلقائياً",
  time = "الآن",
  badgeCount = 1,
  accentColor = "#10B981",
  delay = 0,
  exitFrame = null,
  rtl = true,
  style = {},
}) => {
  return (
    <StickerMotion
      entrance="slideRight"
      idle="none"
      delay={delay}
      exitFrame={exitFrame}
      style={style}
    >
      <div
        dir={rtl ? "rtl" : "ltr"}
        lang={rtl ? "ar" : "en"}
        style={{
          background: "#FFFFFF",
          border: "2px solid #0F172A",
          borderRadius: 16,
          padding: "10px 14px",
          boxShadow: STICKER_SHADOWS.dieCut,
          fontFamily: rtl ? FONT_AR : FONT_MONO,
          display: "flex",
          alignItems: "center",
          gap: 12,
          minWidth: 280,
          maxWidth: 360,
        }}
      >
        <div
          style={{
            position: "relative",
            width: 38,
            height: 38,
            borderRadius: 11,
            background: accentColor,
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Zap size={20} strokeWidth={2.5} />
          {badgeCount > 0 ? (
            <span
              dir="ltr"
              style={{
                position: "absolute",
                top: -6,
                left: -6,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                unicodeBidi: "isolate",
                fontVariantNumeric: "tabular-nums",
                fontFamily: FONT_MONO,
                fontSize: 11,
                fontWeight: 900,
                background: "#EF4444",
                color: "#FFFFFF",
                border: "2px solid #FFFFFF",
                borderRadius: 999,
                minWidth: 19,
                height: 19,
                padding: "0 4px",
              }}
            >
              {badgeCount}
            </span>
          ) : null}
        </div>
        <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
            <span
              dir="ltr"
              style={{
                display: "inline-block",
                unicodeBidi: "isolate",
                fontFamily: FONT_MONO,
                fontSize: 11,
                fontWeight: 800,
                color: accentColor,
              }}
            >
              {appName}
            </span>
            <span style={{ fontSize: 11, fontWeight: 700, color: "#64748B" }}>{time}</span>
          </div>
          <div style={{ fontSize: 14, fontWeight: 900, color: "#0F172A" }}>{title}</div>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#475569" }}>{message}</div>
        </div>
      </div>
    </StickerMotion>
  );
};
