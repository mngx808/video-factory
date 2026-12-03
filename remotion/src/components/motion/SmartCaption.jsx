import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

const DEFAULT_SPRING = { damping: 14, stiffness: 180, mass: 0.8 };
const FONT_AR = '"CairoLocal", sans-serif';

const BADGE_STYLES = {
  "?": { bg: "#FEF3C7", fg: "#B45309", border: "#F59E0B" },
  "!": { bg: "#FEE2E2", fg: "#B91C1C", border: "#EF4444" },
  "✓": { bg: "#D1FAE5", fg: "#047857", border: "#10B981" },
};

/**
 * Concise bottom RTL Arabic caption (3-5 words max) highlighting one keyword
 * in accent color with a spring pop + optional micro-reaction badge (? / ! / ✓).
 */
export const SmartCaption = ({
  text = "",
  keyword = "",
  accent = "#4F46E5",
  badge = "",
  delay = 0,
  bottom = 44,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterP = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: DEFAULT_SPRING,
  });
  const popP = spring({
    frame: Math.max(0, frame - (delay + 5)),
    fps,
    config: { damping: 11, stiffness: 210, mass: 0.7 },
  });

  const renderText = () => {
    if (!keyword || !text.includes(keyword)) {
      return <span>{text}</span>;
    }
    const idx = text.indexOf(keyword);
    const before = text.slice(0, idx);
    const after = text.slice(idx + keyword.length);
    const popScale = interpolate(popP, [0, 1], [0.88, 1]);

    return (
      <>
        <span>{before}</span>
        <span
          style={{
            display: "inline-block",
            color: accent,
            background: `${accent}18`,
            border: `1.5px solid ${accent}44`,
            borderRadius: 10,
            padding: "1px 9px",
            margin: "0 4px",
            fontWeight: 900,
            transform: `scale(${popScale})`,
          }}
        >
          {keyword}
        </span>
        <span>{after}</span>
      </>
    );
  };

  const badgeCfg = BADGE_STYLES[badge] || {
    bg: `${accent}18`,
    fg: accent,
    border: accent,
  };

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        bottom,
        left: 34,
        right: 34,
        zIndex: 24,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        ...style,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          background: "#FFFFFF",
          border: `1.5px solid ${accent}44`,
          borderRadius: 16,
          padding: "8px 16px",
          boxShadow: "0 10px 24px -6px rgba(15, 23, 42, 0.12)",
          fontFamily: FONT_AR,
          fontSize: 18,
          fontWeight: 700,
          color: "#0F172A",
          lineHeight: 1.4,
          transform: `translateY(${interpolate(enterP, [0, 1], [14, 0])}px) scale(${interpolate(
            enterP,
            [0, 1],
            [0.95, 1]
          )})`,
        }}
      >
        <span>{renderText()}</span>
        {badge && (
          <span
            style={{
              width: 26,
              height: 26,
              borderRadius: 999,
              background: badgeCfg.bg,
              color: badgeCfg.fg,
              border: `1.5px solid ${badgeCfg.border}`,
              fontSize: 15,
              fontWeight: 900,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              transform: `scale(${interpolate(popP, [0, 1], [0.7, 1])})`,
            }}
          >
            {badge}
          </span>
        )}
      </div>
    </div>
  );
};
