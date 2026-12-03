import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

const DEFAULT_SPRING = { damping: 14, stiffness: 180, mass: 0.8 };

/**
 * Persistent central visual container that smoothly transitions scale, position,
 * accent state, and subtle breathing pulse via spring().
 */
export const HeroStage = ({
  children,
  fromScale = 0.94,
  targetScale = 1,
  fromX = 0,
  fromY = 20,
  targetX = 0,
  targetY = 0,
  delay = 0,
  accent = "#4F46E5",
  bgTint = "#FFFFFF",
  borderColor,
  breatheAmplitude = 0.008,
  breathePeriodFrames = 72,
  padding = "16px 18px",
  borderRadius = 20,
  springConfig = DEFAULT_SPRING,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: springConfig,
  });

  const x = interpolate(p, [0, 1], [fromX, targetX]);
  const y = interpolate(p, [0, 1], [fromY, targetY]);
  const baseScale = interpolate(p, [0, 1], [fromScale, targetScale]);
  const breathe =
    breatheAmplitude > 0
      ? 1 + breatheAmplitude * Math.sin((frame / Math.max(1, breathePeriodFrames)) * Math.PI * 2)
      : 1;

  return (
    <div
      style={{
        background: bgTint,
        border: `2px solid ${borderColor || `${accent}44`}`,
        borderRadius,
        padding,
        boxShadow:
          "0 12px 28px -8px rgba(15, 23, 42, 0.10), 0 4px 10px -4px rgba(15, 23, 42, 0.05)",
        transform: `translate3d(${x}px, ${y}px, 0) scale(${baseScale * breathe})`,
        transformOrigin: "center center",
        ...style,
      }}
    >
      {children}
    </div>
  );
};
