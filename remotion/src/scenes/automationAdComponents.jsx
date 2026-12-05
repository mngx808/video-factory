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
import { Circle, Polygon, Rect, Star } from "@remotion/shapes";
import { CheckCheck, Wifi } from "lucide-react";
import { FONT_CAIRO, LIGHT_AD_THEME } from "./automationAdTheme";

const C = LIGHT_AD_THEME.colors;

/**
 * Piecewise bezier track sampler with mandatory clamp on every segment.
 */
const sampleTrack = (frame, keyframes, field, fallback) => {
  if (!keyframes || keyframes.length === 0) return fallback;
  if (frame <= keyframes[0].f) {
    return keyframes[0][field] !== undefined ? keyframes[0][field] : fallback;
  }
  const last = keyframes[keyframes.length - 1];
  if (frame >= last.f) {
    return last[field] !== undefined ? last[field] : fallback;
  }
  for (let i = 0; i < keyframes.length - 1; i++) {
    const a = keyframes[i];
    const b = keyframes[i + 1];
    if (frame >= a.f && frame <= b.f) {
      const va = a[field] !== undefined ? a[field] : fallback;
      const vb = b[field] !== undefined ? b[field] : fallback;
      if (a.f === b.f || va === vb) return vb;
      return interpolate(frame, [a.f, b.f], [va, vb], {
        easing: Easing.bezier(0.22, 1, 0.36, 1),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
  }
  return fallback;
};

/**
 * Virtual camera rig (clamped zoom 1.0->1.18, pan, and subtle 3D perspective).
 */
export const CameraRig = ({ keyframes = [], children, style = {} }) => {
  const frame = useCurrentFrame();
  const scale = sampleTrack(frame, keyframes, "scale", 1);
  const x = sampleTrack(frame, keyframes, "x", 0);
  const y = sampleTrack(frame, keyframes, "y", 0);
  const tiltX = sampleTrack(frame, keyframes, "tiltX", 0);
  const tiltY = sampleTrack(frame, keyframes, "tiltY", 0);

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        transformOrigin: "center center",
        transform: `perspective(1100px) translate3d(${x}px, ${y}px, 0) scale(${scale}) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Window-gated click ripple ring (never visible before clickFrame).
 */
const ClickRipple = ({ clickFrame, x, y, color = C.emerald }) => {
  const frame = useCurrentFrame();
  if (frame < clickFrame || frame > clickFrame + 20) return null;

  const r = interpolate(frame, [clickFrame, clickFrame + 18], [8, 52], {
    easing: Easing.bezier(...LIGHT_AD_THEME.bezier.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const op = interpolate(frame, [clickFrame, clickFrame + 4, clickFrame + 18], [0, 0.78, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x - r,
        top: y - r,
        width: r * 2,
        height: r * 2,
        borderRadius: 999,
        border: `3px solid ${color}`,
        background: `${color}1A`,
        opacity: op,
        pointerEvents: "none",
      }}
    />
  );
};

/**
 * SaaS animated cursor with bezier pathing, click press scale, and ripple rings.
 */
export const AnimatedCursor = ({
  waypoints = [{ f: 0, x: 360, y: 450 }],
  clickFrames = [],
  rippleColor = C.emerald,
  enterFrame = 0,
  exitFrame = 9999,
}) => {
  const frame = useCurrentFrame();
  if (frame < enterFrame || frame > exitFrame) return null;

  const x = sampleTrack(frame, waypoints, "x", 360);
  const y = sampleTrack(frame, waypoints, "y", 450);

  const fadeIn = interpolate(frame, [enterFrame, enterFrame + 8], [0, 1], {
    easing: Easing.bezier(...LIGHT_AD_THEME.bezier.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut =
    exitFrame < 9000
      ? interpolate(frame, [exitFrame - 8, exitFrame], [1, 0], {
          easing: Easing.bezier(...LIGHT_AD_THEME.bezier.easeInExpo),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  let pressScale = 1;
  for (let i = 0; i < clickFrames.length; i++) {
    const cf = clickFrames[i];
    if (frame >= cf - 2 && frame <= cf + 10) {
      pressScale = interpolate(frame, [cf - 2, cf + 2, cf + 9], [1, 0.82, 1], {
        easing: Easing.bezier(0.22, 1, 0.36, 1),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      break;
    }
  }

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 45, opacity: fadeIn * fadeOut }}>
      {clickFrames.map((cf) => {
        const cx = sampleTrack(cf, waypoints, "x", x);
        const cy = sampleTrack(cf, waypoints, "y", y);
        return <ClickRipple key={cf} clickFrame={cf} x={cx} y={cy} color={rippleColor} />;
      })}
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          transformOrigin: "4px 4px",
          transform: `translate3d(-3px, -3px, 0) scale(${pressScale})`,
        }}
      >
        <svg width="34" height="34" viewBox="0 0 28 28" fill="none">
          <path
            d="M4 3 L11 23 L14.8 15.2 L23 12 L4 3 Z"
            fill={C.textPrimary}
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Pure-gradient diagonal shine sweep (zero heavy CSS blur, window-gated).
 */
export const ShineSweep = ({ triggerFrame = 10, durationFrames = 22, borderRadius = 24 }) => {
  const frame = useCurrentFrame();
  if (frame < triggerFrame || frame > triggerFrame + durationFrames) return null;

  const pct = interpolate(frame, [triggerFrame, triggerFrame + durationFrames], [-120, 145], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -20,
          bottom: -20,
          width: "55%",
          background:
            "linear-gradient(115deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 50%, rgba(255,255,255,0) 100%)",
          transform: `translate3d(${pct}%, 0, 0)`,
        }}
      />
    </div>
  );
};

/**
 * Window-gated radial spark particle burst for payoff moments.
 */
export const SparkBurst = ({ triggerFrame = 0, color = C.emerald, accent = C.indigo }) => {
  const frame = useCurrentFrame();
  if (frame < triggerFrame || frame > triggerFrame + 28) return null;

  const dist = interpolate(frame, [triggerFrame, triggerFrame + 26], [12, 92], {
    easing: Easing.bezier(...LIGHT_AD_THEME.bezier.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const op = interpolate(frame, [triggerFrame, triggerFrame + 5, triggerFrame + 26], [0, 0.95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sc = interpolate(frame, [triggerFrame, triggerFrame + 10, triggerFrame + 26], [0.4, 1.1, 0.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const angles = [0, 60, 120, 180, 240, 300];
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: op,
      }}
    >
      {angles.map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const tx = Math.cos(rad) * dist;
        const ty = Math.sin(rad) * dist;
        const fill = idx % 2 === 0 ? color : accent;
        return (
          <div
            key={deg}
            style={{
              position: "absolute",
              transform: `translate3d(${tx}px, ${ty}px, 0) scale(${sc})`,
            }}
          >
            <Star points={4} innerRadius={4} outerRadius={10} fill={fill} />
          </div>
        );
      })}
    </div>
  );
};

/**
 * Animated WhatsApp-style typing dots (...).
 */
export const TypingDots = ({ color = C.textMuted }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
      {[0, 1, 2].map((i) => {
        const y = Math.sin(frame * 0.34 + i * 1.1) * 2.6;
        return (
          <span
            key={i}
            style={{
              width: 6,
              height: 6,
              borderRadius: 999,
              background: color,
              transform: `translate3d(0, ${y}px, 0)`,
            }}
          />
        );
      })}
    </div>
  );
};

/**
 * Realistic smartphone mockup with bezel, Dynamic Island, status bar, WhatsApp header, and 3D tilt.
 */
export const RealisticPhoneMockup = ({
  title = "واتساب الأعمال",
  subtitle = "متصل الآن",
  unreadCount = null,
  headerColor = C.waHeader,
  bodyBg = C.waChatBg,
  rotateY = 0,
  rotateX = 0,
  width = "100%",
  maxWidth = 520,
  showWaHeader = true,
  shineFrame = -1,
  borderColor = "#334155",
  children,
}) => (
  <div
    style={{
      width,
      maxWidth,
      margin: "0 auto",
      background: "#0F172A",
      border: `3px solid ${borderColor}`,
      borderRadius: 34,
      padding: 8,
      boxShadow: "0 20px 44px rgba(15, 23, 42, 0.22)",
      transform: `perspective(1100px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
      position: "relative",
    }}
  >
    {shineFrame >= 0 && <ShineSweep triggerFrame={shineFrame} durationFrames={22} borderRadius={34} />}
    <div
      style={{
        background: bodyBg,
        borderRadius: 26,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Status Bar + Dynamic Island */}
      <div
        dir="ltr"
        style={{
          background: showWaHeader ? headerColor : "#FFFFFF",
          color: showWaHeader ? "#FFFFFF" : C.textPrimary,
          padding: "8px 16px 4px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: FONT_CAIRO,
          fontSize: 11.5,
          fontWeight: 700,
        }}
      >
        <span>9:41</span>
        <div style={{ width: 78, height: 17, borderRadius: 999, background: "#0F172A" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <Wifi size={12} />
          <div
            style={{
              width: 18,
              height: 9,
              borderRadius: 3,
              border: `1.5px solid ${showWaHeader ? "#FFFFFF" : C.textPrimary}`,
              padding: 1,
            }}
          >
            <div style={{ width: "80%", height: "100%", background: C.emerald, borderRadius: 1 }} />
          </div>
        </div>
      </div>

      {/* WhatsApp / App Header */}
      {showWaHeader && (
        <div
          dir="rtl"
          style={{
            background: headerColor,
            color: "#FFFFFF",
            padding: "8px 14px 10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 999,
                background: "rgba(255,255,255,0.18)",
                border: "1.5px solid rgba(255,255,255,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_CAIRO,
                fontSize: 15,
                fontWeight: 800,
              }}
            >
              م
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontFamily: FONT_CAIRO, fontSize: 14.5, fontWeight: 800, lineHeight: 1.2 }}>
                {title}
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <span style={{ width: 6, height: 6, borderRadius: 999, background: "#4ADE80" }} />
                <span style={{ fontFamily: FONT_CAIRO, fontSize: 11.5, fontWeight: 500, opacity: 0.9 }}>
                  {subtitle}
                </span>
              </div>
            </div>
          </div>

          {unreadCount !== null && (
            <BiDiBadge color="#FFFFFF" bg={C.danger} border="#FCA5A5" style={{ fontSize: 12 }}>
              {unreadCount}
            </BiDiBadge>
          )}
        </div>
      )}

      {/* Screen Content */}
      <div style={{ padding: "12px 12px 14px", display: "flex", flexDirection: "column", gap: 8 }}>
        {children}
      </div>
    </div>
  </div>
);

/**
 * WhatsApp blue double-check icon helper.
 */
export const BlueTicks = ({ size = 14 }) => <CheckCheck size={size} color={C.waBlueTick} />;

/**
 * Bezier-eased numeric counter with tabular-nums and BiDi isolation.
 */
export const AnimatedCounter = ({
  from = 0,
  to = 100,
  startFrame = 0,
  durationFrames = 24,
  prefix = "",
  suffix = "",
  color = C.textPrimary,
  fontSize = 30,
  fontWeight = 800,
}) => {
  const frame = useCurrentFrame();
  const val = interpolate(frame, [startFrame, startFrame + Math.max(1, durationFrames)], [from, to], {
    easing: Easing.bezier(...LIGHT_AD_THEME.bezier.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <span
      dir="ltr"
      style={{
        display: "inline-block",
        unicodeBidi: "isolate",
        fontFamily: FONT_CAIRO,
        fontVariantNumeric: "tabular-nums",
        fontWeight,
        fontSize,
        color,
        lineHeight: 1.15,
      }}
    >
      {`${prefix}${Math.round(val)}${suffix}`}
    </span>
  );
};

/**
 * BiDi-isolated LTR token for numbers, English badges, or statuses inside RTL Arabic.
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
 * Word unit component (never calls hooks inside mapped callbacks).
 */
const WordToken = ({ word, index, delay, stepFrames, highlightWord, highlightColor, baseColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - (delay + index * stepFrames)),
    fps,
    config: LIGHT_AD_THEME.spring.snappy,
  });

  const ty = interpolate(p, [0, 1], [22, 0]);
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
  fontSize = 36,
  fontWeight = 800,
  color = C.textPrimary,
  lineHeight = 1.3,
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
 * Dual-side or vertical multi-property spring entrance (zero horizontal text stretch).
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
 * Subtle sinusoidal idle breathing for hero elements lasting >2s.
 */
export const BreathingFloat = ({ children, amplitude = 0.015, periodFrames = 54, style = {} }) => {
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
 * Subtle procedural SFX cue strictly between 0.14 and 0.20 volume.
 */
export const SubtleSfx = ({ file, atFrame = 0, volume = 0.16, sceneDuration = 150 }) => {
  const clampedVol = Math.max(0.14, Math.min(0.20, volume));
  const safeFrom = Math.max(0, Math.min(Math.max(0, sceneDuration - 4), atFrame));
  return (
    <Sequence from={safeFrom} durationInFrames={Math.max(4, sceneDuration - safeFrom)}>
      <Audio src={staticFile(`sfx/${file}`)} volume={clampedVol} />
    </Sequence>
  );
};

/**
 * Voice-synced 3-5 word kinetic beat caption anchored inside bottom safe zone.
 */
export const SyncedBeatCaption = ({ beats = [] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = beats.find((b) => frame >= b.from && frame < b.to);
  if (!active) return null;

  const p = spring({
    frame: Math.max(0, frame - active.from),
    fps,
    config: LIGHT_AD_THEME.spring.snappy,
  });
  const ty = interpolate(p, [0, 1], [14, 0]);
  const sc = interpolate(p, [0, 1], [0.95, 1]);
  const op = interpolate(p, [0, 0.35, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const hiColor = active.color || C.emerald;
  const words = String(active.text || "").trim().split(/\s+/);

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        position: "absolute",
        bottom: 22,
        left: 34,
        right: 34,
        zIndex: 30,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          opacity: op,
          transform: `translate3d(0, ${ty}px, 0) scale(${sc})`,
          background: "rgba(255, 255, 255, 0.96)",
          border: `1.5px solid ${C.borderStrong}`,
          borderRadius: 999,
          padding: "8px 20px",
          boxShadow: "0 10px 26px rgba(15, 23, 42, 0.09)",
          display: "inline-flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 7,
          fontFamily: FONT_CAIRO,
          fontSize: 17.5,
          fontWeight: 800,
          color: C.textPrimary,
        }}
      >
        {words.map((w, idx) => {
          const clean = w.replace(/[،؟.!ـ:]/g, "");
          const isHi = Boolean(active.highlight && clean.includes(active.highlight));
          return (
            <span key={`${idx}-${w}`} style={{ color: isHi ? hiColor : C.textPrimary }}>
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// =========================================================================
// 5-Layer Modern Light Depth Stack (zero heavy CSS blur, RTL-first)
// =========================================================================

const LayerDotGridBase = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const shiftX = (frame * 0.42) % 24;
  const shiftY = (frame * 0.28) % 24;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(164deg, ${C.baseBgTint} 0%, ${C.baseBg} 46%, #FFFFFF 100%)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: -24,
          backgroundImage: "radial-gradient(#CBD5E1 1.35px, transparent 1.35px)",
          backgroundSize: "24px 24px",
          backgroundPosition: `${shiftX}px ${shiftY}px`,
          opacity: 0.56,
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
  const dy1 = Math.sin(frame / 36) * 12;
  const dy2 = Math.cos(frame / 42) * 14;
  const rot = (frame * 0.35) % 360;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 68 + dy1, left: -32, opacity: 0.22 }}>
        <Circle radius={74} fill="none" stroke={accentColor} strokeWidth={2.5} />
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
        <Polygon points={6} radius={66} cornerRadius={10} fill="none" stroke={C.indigo} strokeWidth={2.5} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 390 - dy1,
          right: 18,
          opacity: 0.14,
          transform: `rotate(${-rot * 0.7}deg)`,
        }}
      >
        <Rect width={42} height={42} cornerRadius={12} fill="none" stroke={C.emerald} strokeWidth={2} />
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 240 + dy1,
          left: 16,
          opacity: 0.15,
          transform: `rotate(${rot * 0.5}deg)`,
        }}
      >
        <Star points={4} innerRadius={10} outerRadius={22} fill={accentColor} />
      </div>
    </AbsoluteFill>
  );
};

const LayerGradeAndVignette = ({ accentColor }) => (
  <>
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        background: `linear-gradient(180deg, ${accentColor}0B 0%, transparent 24%, transparent 78%, rgba(15, 23, 42, 0.045) 100%)`,
      }}
    />
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        background: "radial-gradient(ellipse at center, transparent 65%, rgba(15, 23, 42, 0.065) 100%)",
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

  const exitStart = durationInFrames - 9;
  const exitEnd = durationInFrames - 1;
  const p = interpolate(frame, [exitStart, exitEnd], [0, 1], {
    easing: Easing.bezier(...LIGHT_AD_THEME.bezier.easeInExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ty = interpolate(p, [0, 1], [0, -22], {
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

const VoiceWaveformPill = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const bars = [0.55, 0.9, 0.65, 1.0, 0.7];

  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 3, height: 16 }}>
      {bars.map((amp, i) => {
        const h = 5 + 9 * amp * (0.5 + 0.5 * Math.sin(frame * 0.35 + i * 1.15));
        return (
          <div
            key={i}
            style={{
              width: 3,
              height: h,
              borderRadius: 999,
              background: accentColor,
            }}
          />
        );
      })}
    </div>
  );
};

const TopSceneHeader = ({ badge, sceneNum, totalScenes, accentColor }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const sceneProg = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: 20,
        left: 34,
        right: 34,
        zIndex: 25,
        display: "flex",
        flexDirection: "column",
        gap: 7,
        direction: "rtl",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 9,
            background: C.cardBg,
            border: `1.5px solid ${C.border}`,
            borderRadius: 999,
            padding: "5px 14px",
            boxShadow: "0 4px 12px rgba(15, 23, 42, 0.05)",
          }}
        >
          <VoiceWaveformPill accentColor={accentColor} />
          <span style={{ fontFamily: FONT_CAIRO, fontSize: 14.5, fontWeight: 800, color: C.textPrimary }}>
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

      <div style={{ height: 3.5, borderRadius: 999, background: C.border, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${sceneProg}%`, background: accentColor, borderRadius: 999 }} />
      </div>
    </div>
  );
};

export const LightAdShell = ({
  children,
  badge = "أتمتة الأعمال الذكية",
  accentColor = C.indigo,
  sceneNum = 1,
  totalScenes = 5,
  enableExit = true,
  beats = null,
}) => (
  <AbsoluteFill dir="rtl" lang="ar" style={{ direction: "rtl", fontFamily: FONT_CAIRO }}>
    <LayerDotGridBase accentColor={accentColor} />
    <LayerShapesGeometry accentColor={accentColor} />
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
        top: 72,
        left: 34,
        right: 34,
        bottom: beats && beats.length > 0 ? 82 : 38,
        display: "flex",
        flexDirection: "column",
        zIndex: 10,
      }}
    >
      <StageExitWrapper enableExit={enableExit}>{children}</StageExitWrapper>
    </div>
    {beats && beats.length > 0 && <SyncedBeatCaption beats={beats} />}
    <LayerGradeAndVignette accentColor={accentColor} />
  </AbsoluteFill>
);
