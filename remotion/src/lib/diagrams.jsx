import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { LIGHT_THEME, FONT_AR, FONT_MONO, clamp01 } from "./tokens";
import { useSpringProgress } from "./motion";
import { SurfaceCard } from "./layouts";

/**
 * Animated SVG request/response loop with dashed flow, moving data packets, and active node highlight.
 */
export const AnimatedFlowDiagram = ({
  leftNode = { icon: "🐍", title: "Client", subtitle: "العميل", color: "#4F46E5" },
  rightNode = { icon: "🌐", title: "Server", subtitle: "الخادم", color: "#D97706" },
  forwardLabel = "REQUEST",
  returnLabel = "RESPONSE",
  activeStage = 0,
  forwardColor = "#4F46E5",
  returnColor = "#059669",
  cycleFrames = 48,
  activeFlow = "both", // "both" | "forward" | "return" | "none"
}) => {
  const frame = useCurrentFrame();
  const forwardActive = activeFlow === "both" || activeFlow === "forward";
  const returnActive = activeFlow === "both" || activeFlow === "return";
  const forwardDash = forwardActive ? -(frame * 2.2) % 24 : 0;
  const returnDash = returnActive ? -(frame * 2.2) % 24 : 0;
  const phase = (frame % Math.max(1, cycleFrames)) / Math.max(1, cycleFrames);
  const packetX = interpolate(phase, [0, 1], [110, 510], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const returnX = interpolate(phase, [0, 1], [510, 110], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lCol = leftNode.color || "#4F46E5";
  const rCol = rightNode.color || "#D97706";
  const leftOpacity = activeStage === 2 ? 0.45 : 1;
  const rightOpacity = activeStage === 0 ? 0.45 : 1;

  return (
    <SurfaceCard borderAccent={`${forwardColor}44`} padding="12px 14px">
      <svg viewBox="0 0 620 205" style={{ width: "100%", height: 192, display: "block" }}>
        <path
          d="M 105 64 L 515 64"
          stroke={forwardColor}
          strokeWidth={forwardActive ? "4" : "2.5"}
          strokeDasharray="8 6"
          strokeDashoffset={forwardDash}
          opacity={forwardActive ? 1 : 0.45}
          fill="none"
        />
        <polygon points="515,56 530,64 515,72" fill={forwardColor} opacity={forwardActive ? 1 : 0.45} />
        {forwardActive && <circle cx={packetX} cy="64" r="7" fill="#0284C7" />}

        <rect
          x="195"
          y="16"
          width="230"
          height="32"
          rx="10"
          fill="#E0F2FE"
          stroke="#0284C7"
          strokeWidth={forwardActive ? "2.2" : "1.5"}
          opacity={forwardActive ? 1 : 0.65}
        />
        <text
          x="310"
          y="37"
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize="13.2"
          fontWeight="700"
          fill="#0369A1"
          opacity={forwardActive ? 1 : 0.7}
        >
          {forwardLabel}
        </text>

        <path
          d="M 515 144 L 105 144"
          stroke={returnColor}
          strokeWidth={returnActive ? "4" : "2.5"}
          strokeDasharray="8 6"
          strokeDashoffset={returnDash}
          opacity={returnActive ? 1 : 0.45}
          fill="none"
        />
        <polygon points="105,136 90,144 105,152" fill={returnColor} opacity={returnActive ? 1 : 0.45} />
        {returnActive && <circle cx={returnX} cy="144" r="7" fill={returnColor} />}

        <rect
          x="195"
          y="158"
          width="230"
          height="34"
          rx="10"
          fill="#D1FAE5"
          stroke={returnColor}
          strokeWidth={returnActive ? "2.2" : "1.5"}
          opacity={returnActive ? 1 : 0.65}
        />
        <text
          x="310"
          y="180"
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize="13"
          fontWeight="700"
          fill="#065F46"
          opacity={returnActive ? 1 : 0.7}
        >
          {returnLabel}
        </text>

        <g opacity={leftOpacity}>
          <rect
            x="12"
            y="44"
            width="96"
            height="118"
            rx="18"
            fill={activeStage === 0 ? `${lCol}18` : "#FFFFFF"}
            stroke={lCol}
            strokeWidth={activeStage === 0 ? "3.2" : "2"}
          />
          <text x="60" y="88" textAnchor="middle" fontSize="28">
            {leftNode.icon}
          </text>
          <text x="60" y="118" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="700" fill={LIGHT_THEME.textPrimary}>
            {leftNode.title}
          </text>
          <text x="60" y="140" textAnchor="middle" fontFamily={FONT_AR} fontSize="13" fontWeight="700" fill={lCol}>
            {leftNode.subtitle}
          </text>
        </g>

        <g opacity={rightOpacity}>
          <rect
            x="512"
            y="44"
            width="98"
            height="118"
            rx="18"
            fill={activeStage === 2 ? `${rCol}1F` : "#FFFFFF"}
            stroke={rCol}
            strokeWidth={activeStage === 2 ? "3.2" : "2"}
          />
          <text x="561" y="88" textAnchor="middle" fontSize="28">
            {rightNode.icon}
          </text>
          <text x="561" y="116" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="700" fill={LIGHT_THEME.textPrimary}>
            {rightNode.title}
          </text>
          <text x="561" y="140" textAnchor="middle" fontFamily={FONT_AR} fontSize="13" fontWeight="700" fill={rCol}>
            {rightNode.subtitle}
          </text>
        </g>
      </svg>
    </SurfaceCard>
  );
};

/**
 * Multi-step horizontal pipeline diagram (3-4 nodes connected with optional animated dashed arrows).
 */
export const PipelineNodesDiagram = ({
  nodes = [],
  activeIndex = 0,
  accent = "#4F46E5",
  animateArrows = true,
  nodeStates = null,
}) => {
  const frame = useCurrentFrame();
  const dashOffset = animateArrows ? -(frame * 1.8) % 16 : 0;

  return (
    <SurfaceCard borderAccent={`${accent}44`} padding="12px 14px">
      <div
        dir="ltr"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 6,
        }}
      >
        {nodes.map((node, idx) => {
          const st = Array.isArray(nodeStates) ? nodeStates[idx] : null;
          const isNow = st ? Boolean(st.isActive) : idx === activeIndex;
          const nCol = node.color || accent;
          const nodeOpacity = st ? st.opacity : 1;
          const nodeTranslateY = st ? st.translateY || 0 : 0;
          const nodeScale = st ? st.scale || 1 : isNow ? 1.03 : 1;
          const nextSt = Array.isArray(nodeStates) ? nodeStates[idx + 1] : null;
          const arrowOpacity = nextSt ? Math.min(nodeOpacity, nextSt.opacity) : nodeOpacity;
          return (
            <React.Fragment key={idx}>
              <div
                style={{
                  flex: 1,
                  background: isNow ? `${nCol}14` : "#F8FAFC",
                  border: `2px solid ${isNow ? nCol : LIGHT_THEME.cardBorder}`,
                  borderRadius: 14,
                  padding: "10px 8px",
                  textAlign: "center",
                  opacity: nodeOpacity,
                  transform: `translateY(${nodeTranslateY.toFixed(2)}px) scale(${nodeScale.toFixed(4)})`,
                  boxShadow: isNow ? `0 8px 18px -6px ${nCol}3A` : undefined,
                }}
              >
                {node.icon && <div style={{ fontSize: 22, marginBottom: 4 }}>{node.icon}</div>}
                <div style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
                  {node.title}
                </div>
                {node.sub && (
                  <div style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 700, color: nCol, marginTop: 3 }}>
                    {node.sub}
                  </div>
                )}
              </div>
              {idx < nodes.length - 1 && (
                <svg
                  width="28"
                  height="20"
                  viewBox="0 0 28 20"
                  style={{ flexShrink: 0, opacity: arrowOpacity }}
                >
                  <path
                    d="M 2 10 L 21 10"
                    stroke={nCol}
                    strokeWidth="2.5"
                    strokeDasharray="4 4"
                    strokeDashoffset={dashOffset}
                    fill="none"
                  />
                  <polygon points="20,6 27,10 20,14" fill={nCol} />
                </svg>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </SurfaceCard>
  );
};

/**
 * Circular SVG progress ring for countdown timers, completion percentages, or audio gauges.
 */
export const ProgressRing = ({
  progress = 0,
  size = 86,
  strokeWidth = 8,
  accent = "#7C3AED",
  trackColor = "#E2E8F0",
  label = "",
  sublabel = "",
}) => {
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const clamped = clamp01(progress);
  const offset = circumference * (1 - clamped);

  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={accent}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      {(label || sublabel) && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          {label && (
            <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: accent, lineHeight: 1 }}>
              {label}
            </span>
          )}
          {sublabel && (
            <span style={{ fontFamily: FONT_AR, fontSize: 10.5, fontWeight: 700, color: LIGHT_THEME.textSecondary, marginTop: 2 }}>
              {sublabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

/**
 * Spring-animated horizontal metric/benchmark bar.
 */
export const StatMetricBar = ({
  label,
  valueLabel,
  ratio = 0.75,
  accent = "#4F46E5",
  delay = 0,
}) => {
  const p = useSpringProgress(delay, "standard");
  const pct = clamp01(ratio) * 100 * p;

  return (
    <div dir="rtl" style={{ fontFamily: FONT_AR }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: LIGHT_THEME.textPrimary }}>{label}</span>
        <span dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 900, color: accent }}>
          {valueLabel}
        </span>
      </div>
      <div style={{ height: 10, borderRadius: 999, background: "#E2E8F0", overflow: "hidden" }}>
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            background: accent,
            borderRadius: 999,
          }}
        />
      </div>
    </div>
  );
};
