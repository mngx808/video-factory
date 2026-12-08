import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_AR, FONT_MONO } from "../tokens";
import { CANVA_BEZIER, CANVA_SPRINGS } from "./tokens";
import {
  buildArrowHeadPath,
  buildHandDrawnEllipsePoints,
  buildLoopArrowPoints,
  buildOrganicPolyline,
  pointsToSmoothSvgPath,
  sampleCubicPoints,
  samplePointAtProgress,
  samplePolylineLength,
  sampleQuadPoints,
} from "./pathMath";

const computeDrawProgress = (frame, delay, duration) =>
  interpolate(frame, [delay, delay + Math.max(1, duration)], [0, 1], {
    easing: Easing.bezier(...CANVA_BEZIER.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

/**
 * Progressive Canva-style hand-drawn arrow with organic ink wobble, optional double-sketch pass,
 * tangent-aligned arrowhead tracking, and optional RTL/LTR floating label pill.
 */
export const HandDrawnArrow = ({
  x1 = 70,
  y1 = 130,
  x2 = 550,
  y2 = 130,
  variant = "curved",
  curveOffset = -55,
  color = "#4F46E5",
  strokeWidth = 4,
  delay = 0,
  drawDuration = 18,
  arrowStyle = "open_v",
  headSize = 15,
  doubleStroke = true,
  dashed = false,
  boil = false,
  label = "",
  labelRtl = true,
  width = 620,
  height = 220,
  seed = 42,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < delay) return null;

  const progress = computeDrawProgress(frame, delay, drawDuration);
  const boilStep = boil ? Math.floor((frame - delay) / Math.max(1, Math.round(fps / 6))) : 0;
  const activeSeed = seed + boilStep * 17;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;

  let basePoints = [];
  if (variant === "sCurve") {
    const c1 = { x: x1 + dx * 0.32, y: y1 + curveOffset };
    const c2 = { x: x1 + dx * 0.68, y: y2 - curveOffset };
    basePoints = sampleCubicPoints({ x: x1, y: y1 }, c1, c2, { x: x2, y: y2 }, 42);
  } else if (variant === "loop") {
    basePoints = buildLoopArrowPoints(x1, y1, x2, y2, {
      loopSize: Math.max(20, Math.abs(curveOffset) * 0.55),
      flip: curveOffset > 0,
      steps: 54,
    });
  } else if (variant === "elbow") {
    const cornerX = x1 + dx * 0.5;
    const rawPts = [
      { x: x1, y: y1 },
      { x: x1 + dx * 0.25, y: y1 },
      { x: cornerX, y: y1 },
      { x: cornerX, y: my },
      { x: cornerX, y: y2 },
      { x: x1 + dx * 0.75, y: y2 },
      { x: x2, y: y2 },
    ];
    basePoints = rawPts;
  } else {
    const ctrl = { x: mx, y: my + curveOffset };
    basePoints = sampleQuadPoints({ x: x1, y: y1 }, ctrl, { x: x2, y: y2 }, 36);
  }

  const organicMain = buildOrganicPolyline(basePoints, {
    roughness: variant === "elbow" ? 1.1 : 1.55,
    seed: activeSeed,
  });
  const pathMain = pointsToSmoothSvgPath(organicMain);
  const totalLen = Math.max(1, samplePolylineLength(organicMain));
  const dashOffset = totalLen * (1 - progress);

  const secondaryPts = doubleStroke
    ? buildOrganicPolyline(basePoints, { roughness: 2.3, seed: activeSeed + 101 })
    : null;
  const pathSecondary = secondaryPts ? pointsToSmoothSvgPath(secondaryPts) : "";

  const headPos = samplePointAtProgress(organicMain, Math.max(0.05, progress));
  const headInfo = buildArrowHeadPath(headPos.x, headPos.y, headPos.angleRad, {
    size: headSize,
    style: arrowStyle,
    roughness: 0.75,
    seed: activeSeed + 19,
  });

  const headScale =
    progress > 0.15
      ? spring({
          frame: Math.max(0, frame - (delay + Math.round(drawDuration * 0.2))),
          fps,
          config: CANVA_SPRINGS.pop,
        })
      : 0;

  const labelPos = samplePointAtProgress(organicMain, 0.5);
  const labelSpring = spring({
    frame: Math.max(0, frame - (delay + Math.round(drawDuration * 0.45))),
    fps,
    config: CANVA_SPRINGS.pop,
  });

  return (
    <div style={{ position: "relative", width: "100%", ...style }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: "100%", height: "auto", display: "block", overflow: "visible" }}
      >
        {doubleStroke && (
          <path
            d={pathSecondary}
            fill="none"
            stroke={color}
            strokeWidth={Math.max(1.8, strokeWidth * 0.58)}
            strokeOpacity={0.34}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={dashed ? "10 8" : `${totalLen} ${totalLen}`}
            strokeDashoffset={dashed ? dashOffset : dashOffset}
          />
        )}

        <path
          d={pathMain}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={dashed ? "10 8" : `${totalLen} ${totalLen}`}
          strokeDashoffset={dashOffset}
        />

        {progress > 0.12 && (
          <g
            transform={`translate(${headPos.x}, ${headPos.y}) scale(${headScale}) translate(${-headPos.x}, ${-headPos.y})`}
          >
            <path
              d={headInfo.d}
              fill={headInfo.filled ? color : "none"}
              stroke={color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {label && (
          <g
            transform={`translate(${labelPos.x}, ${labelPos.y - 24}) scale(${interpolate(
              labelSpring,
              [0, 1],
              [0.6, 1]
            )})`}
            opacity={interpolate(labelSpring, [0, 0.4, 1], [0, 1, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          >
            <rect
              x="-88"
              y="-16"
              width="176"
              height="32"
              rx="16"
              fill="#FFFFFF"
              stroke={color}
              strokeWidth="2"
            />
            <text
              x="0"
              y="5"
              textAnchor="middle"
              direction={labelRtl ? "rtl" : "ltr"}
              fontFamily={labelRtl ? FONT_AR : FONT_MONO}
              fontSize="13.5"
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

/**
 * Hand-drawn marker underline with RTL (right-to-left) sweep support for Arabic headlines.
 */
export const HandDrawnUnderline = ({
  width = 220,
  height = 26,
  variant = "single",
  color = "#F59E0B",
  strokeWidth = 5,
  delay = 0,
  drawDuration = 16,
  rtl = true,
  seed = 11,
  style = {},
}) => {
  const frame = useCurrentFrame();
  if (frame < delay) return null;

  const progress = computeDrawProgress(frame, delay, drawDuration);
  const startX = rtl ? width - 6 : 6;
  const endX = rtl ? 6 : width - 6;
  const midY = height * 0.52;

  const makeLinePts = (yBase, amp, freq) => {
    const pts = [];
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = startX + (endX - startX) * t;
      const arch = Math.sin(t * Math.PI) * -3.2;
      const wave = freq > 0 ? Math.sin(t * Math.PI * freq) * amp : 0;
      pts.push({ x, y: yBase + arch + wave });
    }
    return buildOrganicPolyline(pts, { roughness: 1.2, seed });
  };

  const mainPts =
    variant === "wave"
      ? makeLinePts(midY, 4.2, 5)
      : makeLinePts(midY, 0, 0);
  const mainPath = pointsToSmoothSvgPath(mainPts);
  const mainLen = Math.max(1, samplePolylineLength(mainPts));

  const secondPts =
    variant === "double" ? makeLinePts(midY + 6.5, 0, 0) : null;
  const secondPath = secondPts ? pointsToSmoothSvgPath(secondPts) : "";
  const secondLen = secondPts ? Math.max(1, samplePolylineLength(secondPts)) : 1;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ display: "block", overflow: "visible", ...style }}
    >
      <path
        d={mainPath}
        fill="none"
        stroke={color}
        strokeWidth={variant === "brush" ? strokeWidth * 1.65 : strokeWidth}
        strokeOpacity={variant === "brush" ? 0.85 : 1}
        strokeLinecap="round"
        strokeDasharray={`${mainLen} ${mainLen}`}
        strokeDashoffset={mainLen * (1 - progress)}
      />
      {variant === "double" && secondPts && (
        <path
          d={secondPath}
          fill="none"
          stroke={color}
          strokeWidth={Math.max(2.2, strokeWidth * 0.72)}
          strokeLinecap="round"
          strokeDasharray={`${secondLen} ${secondLen}`}
          strokeDashoffset={secondLen * (1 - Math.max(0, (progress - 0.18) / 0.82))}
        />
      )}
    </svg>
  );
};

/**
 * Overlapping hand-drawn marker oval around KPIs, numbers, or key Arabic phrases.
 */
export const HandDrawnCircle = ({
  width = 220,
  height = 92,
  color = "#EF4444",
  strokeWidth = 4.2,
  delay = 0,
  drawDuration = 20,
  doubleStroke = true,
  seed = 19,
  style = {},
}) => {
  const frame = useCurrentFrame();
  if (frame < delay) return null;

  const progress = computeDrawProgress(frame, delay, drawDuration);
  const cx = width / 2;
  const cy = height / 2;
  const rx = Math.max(12, width / 2 - 8);
  const ry = Math.max(10, height / 2 - 8);

  const pts1 = buildHandDrawnEllipsePoints(cx, cy, rx, ry, {
    overshootRad: 0.45,
    roughness: 1.8,
    seed,
  });
  const path1 = pointsToSmoothSvgPath(pts1);
  const len1 = Math.max(1, samplePolylineLength(pts1));

  const pts2 = doubleStroke
    ? buildHandDrawnEllipsePoints(cx, cy, rx * 0.98, ry * 1.03, {
        overshootRad: 0.25,
        roughness: 2.1,
        seed: seed + 53,
      })
    : null;
  const path2 = pts2 ? pointsToSmoothSvgPath(pts2) : "";
  const len2 = pts2 ? Math.max(1, samplePolylineLength(pts2)) : 1;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ display: "block", overflow: "visible", pointerEvents: "none", ...style }}
    >
      {doubleStroke && (
        <path
          d={path2}
          fill="none"
          stroke={color}
          strokeWidth={Math.max(2, strokeWidth * 0.55)}
          strokeOpacity={0.35}
          strokeLinecap="round"
          strokeDasharray={`${len2} ${len2}`}
          strokeDashoffset={len2 * (1 - progress)}
        />
      )}
      <path
        d={path1}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={`${len1} ${len1}`}
        strokeDashoffset={len1 * (1 - progress)}
      />
    </svg>
  );
};

/**
 * Translucent highlighter marker sweep behind RTL Arabic or LTR text without breaking ligatures.
 */
export const HighlighterSwipe = ({
  children,
  color = "#FEF08A",
  delay = 0,
  duration = 14,
  rtl = true,
  skewDeg = -4,
  padding = "2px 10px",
  borderRadius = 8,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const progress =
    frame < delay
      ? 0
      : interpolate(frame, [delay, delay + Math.max(1, duration)], [0, 1], {
          easing: Easing.bezier(...CANVA_BEZIER.easeOutExpo),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const clipPct = (1 - progress) * 100;
  const clipPath = rtl
    ? `inset(0 0 0 ${clipPct}%)`
    : `inset(0 ${clipPct}% 0 0)`;

  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        padding,
        ...style,
      }}
    >
      <span
        style={{
          position: "absolute",
          inset: "2px 0",
          background: color,
          borderRadius,
          transform: `skewX(${skewDeg}deg)`,
          clipPath,
          opacity: 0.82,
          zIndex: 0,
        }}
      />
      <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
    </span>
  );
};

/**
 * Hand-drawn curly brace doodle bracket for grouping bullet lists or callouts.
 */
export const DoodleBracket = ({
  height = 120,
  width = 32,
  side = "right",
  color = "#4F46E5",
  strokeWidth = 3.5,
  delay = 0,
  drawDuration = 16,
  seed = 29,
  style = {},
}) => {
  const frame = useCurrentFrame();
  if (frame < delay) return null;

  const progress = computeDrawProgress(frame, delay, drawDuration);
  const h = Math.max(40, height);
  const w = Math.max(20, width);
  const isRight = side === "right";
  const xOuter = isRight ? 4 : w - 4;
  const xMid = isRight ? w * 0.55 : w * 0.45;
  const xTip = isRight ? w - 4 : 4;

  const rawPts = [
    { x: xOuter, y: 4 },
    { x: xMid, y: h * 0.1 },
    { x: xMid, y: h * 0.36 },
    { x: xTip, y: h * 0.5 },
    { x: xMid, y: h * 0.64 },
    { x: xMid, y: h * 0.9 },
    { x: xOuter, y: h - 4 },
  ];
  const organic = buildOrganicPolyline(rawPts, { roughness: 1.15, seed });
  const d = pointsToSmoothSvgPath(organic);
  const len = Math.max(1, samplePolylineLength(organic));

  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{ display: "block", overflow: "visible", flexShrink: 0, ...style }}
    >
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={`${len} ${len}`}
        strokeDashoffset={len * (1 - progress)}
      />
    </svg>
  );
};
