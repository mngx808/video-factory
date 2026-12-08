import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_AR, FONT_MONO } from "../tokens";
import { CANVA_BEZIER, CANVA_SPRINGS, STICKER_SHADOWS } from "./tokens";

/**
 * Sample a piecewise linear/smooth waypoint track deterministically at progress u in [0, 1].
 */
function sampleTrack(waypoints, u) {
  if (!waypoints || waypoints.length === 0) return { x: 0, y: 0 };
  if (waypoints.length === 1) return waypoints[0];
  const segCount = waypoints.length - 1;
  const scaled = Math.max(0, Math.min(segCount, u * segCount));
  const idx = Math.min(segCount - 1, Math.floor(scaled));
  const localT = scaled - idx;
  const p0 = waypoints[Math.max(0, idx - 1)];
  const p1 = waypoints[idx];
  const p2 = waypoints[idx + 1];
  const p3 = waypoints[Math.min(segCount, idx + 2)];

  // Catmull-Rom spline interpolation for smooth comet arcs
  const t2 = localT * localT;
  const t3 = t2 * localT;
  const x =
    0.5 *
    (2 * p1.x +
      (-p0.x + p2.x) * localT +
      (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
      (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
  const y =
    0.5 *
    (2 * p1.y +
      (-p0.y + p2.y) * localT +
      (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
      (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
  return { x, y };
}

/**
 * 1. GuideOrbTrail — StakeSeeker (Ref 10) & Just AI (Ref 7) traveling kinetic comet sphere
 * with a tapered SVG motion tail and soft radial halo (zero CSS blur filters).
 */
export const GuideOrbTrail = ({
  waypoints = [
    { x: 90, y: 200 },
    { x: 360, y: 150 },
    { x: 590, y: 280 },
    { x: 360, y: 460 },
  ],
  startFrame = 0,
  durationFrames = 90,
  color = "#F45D5D",
  trailColor = "#FCA5A5",
  orbSize = 26,
  width = 720,
  height = 900,
  style = {},
}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame) return null;

  const u = interpolate(frame, [startFrame, startFrame + Math.max(1, durationFrames)], [0, 1], {
    easing: Easing.bezier(...CANVA_BEZIER.easeInOutCubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pos = sampleTrack(waypoints, u);
  const tailSteps = 10;
  const tailPoints = [];
  for (let i = tailSteps; i >= 0; i--) {
    const tu = Math.max(0, u - (i / tailSteps) * 0.16);
    tailPoints.push(sampleTrack(waypoints, tu));
  }
  const pathD = tailPoints
    .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "visible",
        ...style,
      }}
    >
      <defs>
        <radialGradient id="guide-orb-sphere" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor={color} />
          <stop offset="100%" stopColor="#991B1B" />
        </radialGradient>
        <radialGradient id="guide-orb-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.34" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="guide-orb-tail" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={trailColor} stopOpacity="0" />
          <stop offset="100%" stopColor={color} stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <path
        d={pathD}
        fill="none"
        stroke="url(#guide-orb-tail)"
        strokeWidth={orbSize * 0.42}
        strokeLinecap="round"
      />
      <circle cx={pos.x} cy={pos.y} r={orbSize * 1.45} fill="url(#guide-orb-halo)" />
      <circle
        cx={pos.x}
        cy={pos.y}
        r={orbSize / 2}
        fill="url(#guide-orb-sphere)"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
    </svg>
  );
};

const IsometricLayerCard = ({ layer, index, total, delay, stagger, tiltX, tiltZ, spreadY }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const itemDelay = delay + index * stagger;
  const p =
    frame < itemDelay
      ? 0
      : spring({ frame: frame - itemDelay, fps, config: CANVA_SPRINGS.snappy });

  const baseY = (index - (total - 1) / 2) * spreadY;
  const ty = interpolate(p, [0, 1], [baseY + 28, baseY]);
  const op = interpolate(p, [0, 0.35, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const accent = layer.accent || "#4F46E5";

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: 250,
        minHeight: 74,
        marginLeft: -125,
        marginTop: -37,
        opacity: op,
        transform: `translate3d(0, ${ty}px, ${(total - index) * 24}px) perspective(1100px) rotateX(${tiltX}deg) rotateZ(${tiltZ}deg)`,
        background: layer.bg || "rgba(255,255,255,0.94)",
        border: `2.5px solid ${accent}`,
        borderRadius: 16,
        padding: "10px 16px",
        boxShadow: STICKER_SHADOWS.softCard,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
        fontFamily: FONT_AR,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span style={{ fontSize: 15, fontWeight: 900, color: "#0F172A" }}>{layer.title}</span>
        {layer.subtitle ? (
          <span style={{ fontSize: 12, fontWeight: 700, color: "#475569" }}>{layer.subtitle}</span>
        ) : null}
      </div>
      {layer.badge ? (
        <span
          dir="ltr"
          style={{
            display: "inline-block",
            unicodeBidi: "isolate",
            fontFamily: FONT_MONO,
            fontSize: 11,
            fontWeight: 900,
            color: "#FFFFFF",
            background: accent,
            borderRadius: 999,
            padding: "3px 9px",
          }}
        >
          {layer.badge}
        </span>
      ) : null}
    </div>
  );
};

/**
 * 2. IsometricUiStack — StakeSeeker (Ref 10) & Lark (Ref 9) exploded 3D-tilted UI card stack.
 */
export const IsometricUiStack = ({
  layers = [
    { title: "طبقة استقبال الطلبات", subtitle: "WhatsApp Webhook", badge: "01", accent: "#4F46E5" },
    { title: "معالجة الذكاء الاصطناعي", subtitle: "Intent + Reply", badge: "02", accent: "#7C3AED" },
    { title: "تحديث قاعدة البيانات", subtitle: "Google Sheets / CRM", badge: "03", accent: "#10B981" },
  ],
  delay = 0,
  stagger = 8,
  tiltX = 36,
  tiltZ = -10,
  spreadY = 66,
  width = 340,
  height = 280,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const connProg = interpolate(frame, [delay + 10, delay + 34], [0, 1], {
    easing: Easing.bezier(...CANVA_BEZIER.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "relative", width, height, ...style }}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <path
          d={`M ${width * 0.16} ${height * 0.25} Q ${width * 0.04} ${height * 0.5} ${width * 0.16} ${height * 0.78}`}
          fill="none"
          stroke="#6366F1"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          strokeDashoffset={160 * (1 - connProg)}
        />
        <path
          d={`M ${width * 0.84} ${height * 0.25} Q ${width * 0.96} ${height * 0.5} ${width * 0.84} ${height * 0.78}`}
          fill="none"
          stroke="#10B981"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          strokeDashoffset={160 * (1 - connProg)}
        />
      </svg>
      {layers.map((layer, idx) => (
        <IsometricLayerCard
          key={`${idx}-${layer.title}`}
          layer={layer}
          index={idx}
          total={layers.length}
          delay={delay}
          stagger={stagger}
          tiltX={tiltX}
          tiltZ={tiltZ}
          spreadY={spreadY}
        />
      ))}
    </div>
  );
};

const NetworkSatelliteNode = ({ node, index, delay, accentColor, dark }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nodeDelay = delay + 10 + index * 5;
  const p =
    frame < nodeDelay
      ? 0
      : spring({ frame: frame - nodeDelay, fps, config: CANVA_SPRINGS.pop });
  const sc = interpolate(p, [0, 1], [0.4, 1]);
  const op = interpolate(p, [0, 0.4, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const floatY = Math.sin((frame + index * 15) * 0.08) * 3;

  return (
    <div
      style={{
        position: "absolute",
        left: node.x,
        top: node.y,
        transform: `translate(-50%, -50%) translate3d(0, ${floatY}px, 0) scale(${sc})`,
        opacity: op,
        background: dark ? "#0F172A" : "#FFFFFF",
        color: dark ? "#F8FAFC" : "#0F172A",
        border: `2px solid ${node.color || accentColor}`,
        borderRadius: 12,
        padding: "6px 12px",
        boxShadow: STICKER_SHADOWS.dieCut,
        fontFamily: node.rtl ? FONT_AR : FONT_MONO,
        fontSize: 12,
        fontWeight: 800,
        whiteSpace: "nowrap",
      }}
    >
      {node.label}
    </div>
  );
};

/**
 * 3. NetworkHubGrid — StakeSeeker (Ref 10) 3D perspective floor grid + glowing hub + beams.
 */
export const NetworkHubGrid = ({
  hubLabel = "Automation Hub",
  nodes = [
    { x: 95, y: 65, label: "WhatsApp", color: "#10B981" },
    { x: 465, y: 65, label: "Sheets", color: "#0284C7" },
    { x: 95, y: 215, label: "Paymob", color: "#F59E0B" },
    { x: 465, y: 215, label: "CRM", color: "#7C3AED" },
  ],
  accentColor = "#6366F1",
  dark = false,
  delay = 0,
  width = 560,
  height = 280,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const beamProg = interpolate(frame, [delay + 6, delay + 32], [0, 1], {
    easing: Easing.bezier(...CANVA_BEZIER.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cx = width / 2;
  const cy = height / 2;
  const gridStroke = dark ? "rgba(148,163,184,0.18)" : "rgba(79,70,229,0.14)";

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius: 20,
        overflow: "hidden",
        background: dark
          ? "radial-gradient(circle at 50% 50%, #1E1B4B 0%, #050B18 100%)"
          : "radial-gradient(circle at 50% 50%, #EEF2FF 0%, #F8FAFC 100%)",
        border: `2px solid ${dark ? "#312E81" : "#C7D2FE"}`,
        ...style,
      }}
    >
      <svg width={width} height={height} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {[0.25, 0.45, 0.65, 0.85].map((ry, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={height * ry}
            x2={width}
            y2={height * ry}
            stroke={gridStroke}
            strokeWidth="1.2"
          />
        ))}
        {[0.15, 0.32, 0.5, 0.68, 0.85].map((rx, i) => (
          <line
            key={`v-${i}`}
            x1={width * rx}
            y1="0"
            x2={cx + (width * rx - cx) * 1.45}
            y2={height}
            stroke={gridStroke}
            strokeWidth="1.2"
          />
        ))}
        {nodes.map((node, idx) => (
          <line
            key={`beam-${idx}`}
            x1={cx}
            y1={cy}
            x2={node.x}
            y2={node.y}
            stroke={node.color || accentColor}
            strokeWidth="2.5"
            strokeDasharray="240"
            strokeDashoffset={240 * (1 - beamProg)}
            opacity="0.85"
          />
        ))}
      </svg>

      <div
        dir="ltr"
        style={{
          position: "absolute",
          left: cx,
          top: cy,
          transform: "translate(-50%, -50%)",
          background: accentColor,
          color: "#FFFFFF",
          border: "3px solid #FFFFFF",
          borderRadius: 16,
          padding: "10px 18px",
          fontFamily: FONT_MONO,
          fontSize: 14,
          fontWeight: 900,
          boxShadow: STICKER_SHADOWS.hardOffset,
        }}
      >
        {hubLabel}
      </div>

      {nodes.map((node, idx) => (
        <NetworkSatelliteNode
          key={`${idx}-${node.label}`}
          node={node}
          index={idx}
          delay={delay}
          accentColor={accentColor}
          dark={dark}
        />
      ))}
    </div>
  );
};

/**
 * 4. HandTapGesture — Lark Suite (Ref 9) stylized translucent outlined hand tapping at (x, y).
 */
export const HandTapGesture = ({
  x = 0,
  y = 0,
  tapFrame = 18,
  delay = 0,
  color = "#4F46E5",
  size = 54,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < delay) return null;

  const enterP = spring({ frame: frame - delay, fps, config: CANVA_SPRINGS.snappy });
  const enterX = interpolate(enterP, [0, 1], [x + 34, x]);
  const enterY = interpolate(enterP, [0, 1], [y + 34, y]);
  const enterOp = interpolate(enterP, [0, 0.35, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isTap = frame >= tapFrame && frame <= tapFrame + 14;
  const tapScale = isTap
    ? interpolate(frame, [tapFrame, tapFrame + 4, tapFrame + 12], [1, 0.84, 1], {
        easing: Easing.bezier(0.22, 1, 0.36, 1),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  const showRipple = frame >= tapFrame && frame <= tapFrame + 22;
  const r1 = showRipple
    ? interpolate(frame, [tapFrame, tapFrame + 20], [8, 42], {
        easing: Easing.bezier(...CANVA_BEZIER.easeOutExpo),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;
  const rOp = showRipple
    ? interpolate(frame, [tapFrame, tapFrame + 4, tapFrame + 20], [0, 0.85, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: enterX,
        top: enterY,
        opacity: enterOp,
        pointerEvents: "none",
        ...style,
      }}
    >
      {showRipple && (
        <div
          style={{
            position: "absolute",
            left: 10 - r1,
            top: 4 - r1,
            width: r1 * 2,
            height: r1 * 2,
            borderRadius: 999,
            border: `2.5px solid ${color}`,
            background: `${color}1A`,
            opacity: rOp,
          }}
        />
      )}
      <div style={{ transform: `scale(${tapScale})`, transformOrigin: "12px 6px" }}>
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <path
            d="M17 24V9.5a3.5 3.5 0 0 1 7 0V21l2.5-1.2a3 3 0 0 1 4.2 1.8l.8 1.9a3 3 0 0 1 4 1.2l1.6 3.2c1.2 2.4 1.3 5.2.2 7.7l-1.5 3.4A6 6 0 0 1 30.3 43H20a7 7 0 0 1-6.2-3.8l-4-7.8a3.2 3.2 0 0 1 5.1-3.8L17 29.5V24Z"
            fill="rgba(255,255,255,0.88)"
            stroke={color}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};

const AvatarChip = ({ avatar, index, delay, stagger, accentColor, overlap }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const itemDelay = delay + index * stagger;
  const p =
    frame < itemDelay
      ? 0
      : spring({ frame: frame - itemDelay, fps, config: CANVA_SPRINGS.pop });
  const sc = interpolate(p, [0, 1], [0.3, 1]);
  const op = interpolate(p, [0, 0.35, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        width: 44,
        height: 44,
        borderRadius: 999,
        background: avatar.bg || accentColor,
        color: "#FFFFFF",
        border: "3px solid #FFFFFF",
        boxShadow: STICKER_SHADOWS.dieCut,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: FONT_AR,
        fontSize: 15,
        fontWeight: 900,
        marginLeft: index > 0 ? overlap : 0,
        transform: `scale(${sc})`,
        opacity: op,
      }}
    >
      {avatar.initials}
      {avatar.online !== false ? (
        <span
          style={{
            position: "absolute",
            right: -1,
            bottom: -1,
            width: 11,
            height: 11,
            borderRadius: 999,
            background: "#10B981",
            border: "2px solid #FFFFFF",
          }}
        />
      ) : null}
    </div>
  );
};

/**
 * 5. AvatarRailBadge — Lark (Ref 9) & Just AI (Ref 7) floating circular team/customer avatar rail.
 */
export const AvatarRailBadge = ({
  avatars = [
    { initials: "أ", bg: "#4F46E5" },
    { initials: "م", bg: "#0284C7" },
    { initials: "س", bg: "#7C3AED" },
    { initials: "+9", bg: "#0F172A", online: false },
  ],
  orientation = "row",
  delay = 0,
  stagger = 4,
  accentColor = "#4F46E5",
  style = {},
}) => {
  return (
    <div
      dir="ltr"
      style={{
        display: "inline-flex",
        flexDirection: orientation === "column" ? "column" : "row",
        alignItems: "center",
        gap: orientation === "column" ? 6 : 0,
        ...style,
      }}
    >
      {avatars.map((av, idx) => (
        <AvatarChip
          key={`${idx}-${av.initials}`}
          avatar={av}
          index={idx}
          delay={delay}
          stagger={stagger}
          accentColor={accentColor}
          overlap={orientation === "column" ? 0 : -10}
        />
      ))}
    </div>
  );
};

/**
 * 6. CircularSpotlightLoupe — TradeLocker (Ref 8) circular callout magnifier ring with crisp double-stroke rim.
 */
export const CircularSpotlightLoupe = ({
  x = 0,
  y = 0,
  radius = 46,
  label = "",
  color = "#38BDF8",
  delay = 0,
  pulse = true,
  rtl = true,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < delay) return null;

  const p = spring({ frame: frame - delay, fps, config: CANVA_SPRINGS.pop });
  const pulseScale = pulse ? 1 + 0.04 * Math.sin((frame - delay) * 0.14) : 1;
  const sc = interpolate(p, [0, 1], [0.45, 1]) * pulseScale;
  const op = interpolate(p, [0, 0.4, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x - radius,
        top: y - radius,
        width: radius * 2,
        height: radius * 2,
        opacity: op,
        transform: `scale(${sc})`,
        pointerEvents: "none",
        ...style,
      }}
    >
      <svg width={radius * 2} height={radius * 2} viewBox={`0 0 ${radius * 2} ${radius * 2}`}>
        <circle
          cx={radius}
          cy={radius}
          r={radius - 4}
          fill="rgba(56,189,248,0.10)"
          stroke={color}
          strokeWidth="4"
        />
        <circle
          cx={radius}
          cy={radius}
          r={radius - 10}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeDasharray="6 6"
        />
      </svg>
      {label ? (
        <div
          dir={rtl ? "rtl" : "ltr"}
          lang={rtl ? "ar" : "en"}
          style={{
            position: "absolute",
            top: radius * 2 + 6,
            left: "50%",
            transform: "translateX(-50%)",
            background: "#0F172A",
            color: "#FFFFFF",
            border: `2px solid ${color}`,
            borderRadius: 999,
            padding: "3px 12px",
            fontFamily: rtl ? FONT_AR : FONT_MONO,
            fontSize: 12,
            fontWeight: 800,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </div>
      ) : null}
    </div>
  );
};
