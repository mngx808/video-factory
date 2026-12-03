import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { SPRING_PRESETS, FONT_AR, FONT_MONO } from "./tokens";

/**
 * Spring physics helper (0 -> 1) driven by preset name or config object.
 */
export const useSpringProgress = (delayFrames = 0, preset = "standard") => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const config =
    typeof preset === "string"
      ? SPRING_PRESETS[preset] || SPRING_PRESETS.standard
      : preset;
  return spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config,
  });
};

/**
 * Divides a scene duration into discrete visual beats (0 .. beatCount - 1).
 */
export const useBeatIndex = (durationFrames, beatCount = 3) => {
  const frame = useCurrentFrame();
  const safeCount = Math.max(1, beatCount);
  const ratio = Math.max(0, Math.min(0.9999, frame / Math.max(1, durationFrames)));
  return Math.floor(ratio * safeCount);
};

/**
 * Pure spring transform reveal (translate + scale, zero PowerPoint opacity fades).
 */
export const SpringReveal = ({
  children,
  delay = 0,
  direction = "up",
  distance = 20,
  scaleFrom = 0.97,
  preset = "standard",
  style = {},
}) => {
  const p = useSpringProgress(delay, preset);
  const scale = interpolate(p, [0, 1], [scaleFrom, 1]);
  let tx = 0;
  let ty = 0;
  if (direction === "up") ty = interpolate(p, [0, 1], [distance, 0]);
  else if (direction === "down") ty = interpolate(p, [0, 1], [-distance, 0]);
  else if (direction === "left") tx = interpolate(p, [0, 1], [distance, 0]);
  else if (direction === "right") tx = interpolate(p, [0, 1], [-distance, 0]);

  return (
    <div
      style={{
        transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Staggered spring list container for cards, checklist steps, or feature chips.
 */
export const StaggerList = ({
  items = [],
  renderItem,
  startFrame = 6,
  stepFrames = 10,
  direction = "up",
  gap = 10,
  dir = "rtl",
  style = {},
}) => (
  <div
    dir={dir}
    style={{
      display: "flex",
      flexDirection: "column",
      gap,
      ...style,
    }}
  >
    {items.map((item, idx) => (
      <SpringReveal
        key={item && item.id !== undefined ? item.id : idx}
        delay={startFrame + idx * stepFrames}
        direction={direction}
        distance={16}
        scaleFrom={0.98}
      >
        {renderItem(item, idx)}
      </SpringReveal>
    ))}
  </div>
);

/**
 * Attention-drawing badge with subtle spring + sine micro-pulse (no blur/glow filters).
 */
export const PulseBadge = ({
  label,
  icon,
  accent = "#4F46E5",
  bg = "#E0E7FF",
  style = {},
}) => {
  const frame = useCurrentFrame();
  const p = useSpringProgress(0, "bouncy");
  const pulse = 1 + 0.022 * Math.sin((frame / 18) * Math.PI * 2);
  const scale = interpolate(p, [0, 1], [0.88, 1]) * pulse;

  return (
    <div
      dir="rtl"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        background: bg,
        color: accent,
        border: `1.5px solid ${accent}44`,
        borderRadius: 999,
        padding: "5px 14px",
        fontFamily: FONT_AR,
        fontSize: 13.5,
        fontWeight: 900,
        transform: `scale(${scale})`,
        ...style,
      }}
    >
      {icon && <span>{icon}</span>}
      <span>{label}</span>
    </div>
  );
};

/**
 * Animated numeric counter for KPIs, benchmarks, and countdown metrics.
 */
export const CounterNumber = ({
  from = 0,
  to = 100,
  startFrame = 0,
  durationFrames = 30,
  prefix = "",
  suffix = "",
  decimals = 0,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const progress = Math.max(
    0,
    Math.min(1, (frame - startFrame) / Math.max(1, durationFrames))
  );
  const val = interpolate(progress, [0, 1], [from, to]);
  const formatted = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));

  return (
    <span
      dir="ltr"
      style={{
        display: "inline-block",
        unicodeBidi: "isolate",
        fontFamily: FONT_MONO,
        fontWeight: 900,
        ...style,
      }}
    >
      {`${prefix}${formatted}${suffix}`}
    </span>
  );
};

/**
 * Mandatory BiDi-isolated LTR inline token for English terms, APIs, and code inside RTL Arabic text.
 */
export const Ltr = ({ children, accent = "#4F46E5", bg, mono = true }) => (
  <span
    dir="ltr"
    style={{
      display: "inline-block",
      unicodeBidi: "isolate",
      fontFamily: mono ? FONT_MONO : FONT_AR,
      color: accent,
      background: bg || `${accent}14`,
      border: mono ? `1.5px solid ${accent}38` : "none",
      padding: mono ? "1px 8px" : 0,
      margin: mono ? "0 3px" : 0,
      borderRadius: mono ? 8 : 0,
      fontWeight: 700,
      fontSize: mono ? "0.88em" : "inherit",
      lineHeight: 1.35,
      verticalAlign: "baseline",
    }}
  >
    {children}
  </span>
);
