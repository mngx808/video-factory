import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

const DEFAULT_SPRING = { damping: 14, stiffness: 180, mass: 0.8 };
const FONT_AR = '"CairoLocal", sans-serif';
const FONT_MONO = '"Liberation Mono", "DejaVu Sans Mono", monospace';

/**
 * In-place element transformation supporting three modes:
 * - "filter": keeps valid items with a green badge and crosses out rejected items with an animated SVG X
 * - "split": springs grouped source text/formula into discrete token boxes with values underneath
 * - "bars": live spring-growing comparative metric bars
 */
export const MorphSequence = ({
  mode = "filter",
  items = [],
  sourceText = "",
  startFrame = 10,
  stepFrames = 8,
  accent = "#4F46E5",
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (mode === "filter") {
    return (
      <div
        dir="rtl"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          fontFamily: FONT_AR,
          ...style,
        }}
      >
        {items.map((item, idx) => {
          const itemStart = startFrame + idx * stepFrames;
          const enterP = spring({
            frame: Math.max(0, frame - itemStart),
            fps,
            config: DEFAULT_SPRING,
          });
          const actionP = spring({
            frame: Math.max(0, frame - (itemStart + 14)),
            fps,
            config: DEFAULT_SPRING,
          });

          const keep = item.keep !== false;
          const y = interpolate(enterP, [0, 1], [16, 0]);
          const scale = keep
            ? interpolate(actionP, [0, 1], [1, 1.015])
            : interpolate(actionP, [0, 1], [1, 0.96]);
          const xDash = interpolate(actionP, [0, 1], [28, 0]);

          return (
            <div
              key={idx}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
                background: keep ? "#ECFDF5" : "#FEF2F2",
                border: `1.5px solid ${keep ? "#059669" : "#DC2626"}55`,
                borderRadius: 14,
                padding: "10px 14px",
                transform: `translateY(${y}px) scale(${scale})`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    fontSize: 15.5,
                    fontWeight: 700,
                    color: keep ? "#065F46" : "#991B1B",
                    textDecoration: !keep && actionP > 0.5 ? "line-through" : "none",
                  }}
                >
                  {item.label}
                </span>
                {item.sub && (
                  <span
                    dir="ltr"
                    style={{
                      display: "inline-block",
                      unicodeBidi: "isolate",
                      fontFamily: FONT_MONO,
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#64748B",
                    }}
                  >
                    {item.sub}
                  </span>
                )}
              </div>

              {keep ? (
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    background: "#059669",
                    color: "#FFFFFF",
                    borderRadius: 999,
                    padding: "4px 11px",
                    fontSize: 12.5,
                    fontWeight: 900,
                    transform: `scale(${interpolate(actionP, [0, 1], [0.8, 1])})`,
                  }}
                >
                  <span>✓</span>
                  <span>{item.badge || "مقبول"}</span>
                </div>
              ) : (
                <svg width="26" height="26" viewBox="0 0 26 26" style={{ flexShrink: 0 }}>
                  <circle cx="13" cy="13" r="11" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
                  <path
                    d="M 8 8 L 18 18"
                    stroke="#DC2626"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeDasharray="28"
                    strokeDashoffset={xDash}
                  />
                  <path
                    d="M 18 8 L 8 18"
                    stroke="#DC2626"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeDasharray="28"
                    strokeDashoffset={xDash}
                  />
                </svg>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  if (mode === "split") {
    const headerP = spring({
      frame: Math.max(0, frame - Math.max(0, startFrame - 6)),
      fps,
      config: DEFAULT_SPRING,
    });
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, ...style }}>
        {sourceText && (
          <div
            dir="ltr"
            style={{
              background: "#0F172A",
              color: "#F8FAFC",
              borderRadius: 12,
              padding: "9px 14px",
              fontFamily: FONT_MONO,
              fontSize: 14,
              fontWeight: 700,
              textAlign: "center",
              border: `1.5px solid ${accent}55`,
              transform: `scale(${interpolate(headerP, [0, 1], [0.96, 1])})`,
            }}
          >
            {sourceText}
          </div>
        )}
        <div
          dir="ltr"
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          {items.map((tok, idx) => {
            const p = spring({
              frame: Math.max(0, frame - (startFrame + idx * stepFrames)),
              fps,
              config: DEFAULT_SPRING,
            });
            const spread = interpolate(p, [0, 1], [0, 1]);
            const tCol = tok.color || accent;
            return (
              <div
                key={idx}
                style={{
                  minWidth: 96,
                  background: "#FFFFFF",
                  border: `2px solid ${tCol}66`,
                  borderRadius: 14,
                  padding: "8px 12px",
                  textAlign: "center",
                  transform: `translateY(${interpolate(spread, [0, 1], [-12, 0])}px) scale(${interpolate(spread, [0, 1], [0.85, 1])})`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 14.5,
                    fontWeight: 900,
                    color: tCol,
                  }}
                >
                  {tok.token || tok.label}
                </div>
                {tok.value !== undefined && (
                  <div
                    dir="rtl"
                    style={{
                      marginTop: 5,
                      paddingTop: 4,
                      borderTop: "1px dashed #CBD5E1",
                      fontFamily: FONT_AR,
                      fontSize: 12.5,
                      fontWeight: 700,
                      color: "#334155",
                    }}
                  >
                    {tok.value}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // mode === "bars"
  return (
    <div
      dir="rtl"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 11,
        fontFamily: FONT_AR,
        ...style,
      }}
    >
      {items.map((bar, idx) => {
        const p = spring({
          frame: Math.max(0, frame - (startFrame + idx * stepFrames)),
          fps,
          config: DEFAULT_SPRING,
        });
        const ratio = Math.max(0, Math.min(1, Number(bar.ratio ?? 0.5)));
        const widthPct = ratio * 100 * p;
        const bCol = bar.color || accent;

        return (
          <div key={idx}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 5,
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 700, color: "#0F172A" }}>
                {bar.label}
              </span>
              <span
                dir="ltr"
                style={{
                  display: "inline-block",
                  unicodeBidi: "isolate",
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                  fontWeight: 900,
                  color: bCol,
                }}
              >
                {bar.valueLabel || `${Math.round(ratio * 100)}%`}
              </span>
            </div>
            <div style={{ height: 11, borderRadius: 999, background: "#E2E8F0", overflow: "hidden" }}>
              <div
                style={{
                  width: `${widthPct}%`,
                  height: "100%",
                  background: bCol,
                  borderRadius: 999,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
