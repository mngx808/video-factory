import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

const DEFAULT_SPRING = { damping: 14, stiffness: 180, mass: 0.8 };
const FONT_MONO = '"Liberation Mono", "DejaVu Sans Mono", monospace';
const FONT_AR = '"CairoLocal", sans-serif';

/**
 * Animated dashed SVG curved arrow connecting (x1, y1) -> (x2, y2)
 * via strokeDashoffset reveal + optional floating label pill.
 */
export const ConnectorArc = ({
  x1 = 80,
  y1 = 120,
  x2 = 540,
  y2 = 120,
  curveOffset = -55,
  color = "#4F46E5",
  strokeWidth = 3.5,
  delay = 0,
  label = "",
  labelRtl = false,
  width = 620,
  height = 200,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: DEFAULT_SPRING,
  });

  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + curveOffset;
  const pathD = `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const approxLen = Math.hypot(dx, dy) + Math.abs(curveOffset) * 1.2 + 40;
  const dashOffset = interpolate(p, [0, 1], [approxLen, 0]);

  const tx = x2 - mx;
  const ty = y2 - my;
  const angleDeg = (Math.atan2(ty, tx) * 180) / Math.PI;

  // Quadratic Bezier midpoint at t = 0.5
  const labelX = 0.25 * x1 + 0.5 * mx + 0.25 * x2;
  const labelY = 0.25 * y1 + 0.5 * my + 0.25 * y2;
  const pillScale = interpolate(p, [0, 1], [0.78, 1]);

  return (
    <div style={{ position: "relative", width: "100%", ...style }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: "100%", height: "auto", display: "block", overflow: "visible" }}
      >
        <path
          d={pathD}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray="8 6"
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />
        <g
          transform={`translate(${x2}, ${y2}) rotate(${angleDeg}) scale(${interpolate(
            p,
            [0, 1],
            [0.3, 1]
          )})`}
        >
          <polygon points="-10,-6 2,0 -10,6" fill={color} />
        </g>

        {label && (
          <g transform={`translate(${labelX}, ${labelY}) scale(${pillScale})`}>
            <rect
              x="-86"
              y="-16"
              width="172"
              height="32"
              rx="16"
              fill="#FFFFFF"
              stroke={color}
              strokeWidth="1.8"
            />
            <text
              x="0"
              y="5"
              textAnchor="middle"
              fontFamily={labelRtl ? FONT_AR : FONT_MONO}
              fontSize="12.5"
              fontWeight="700"
              fill={color}
            >
              {label}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
