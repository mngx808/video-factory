import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { LIGHT_THEME, FONT_AR, FONT_MONO } from "./tokens";
import { useSpringProgress } from "./motion";
import { SurfaceCard } from "./layouts";

/**
 * Live line-by-line code typing panel with syntax highlighting, active line highlight, and blinking cursor.
 */
export const LiveCodePanel = ({
  filename = "script.py",
  languageBadge = "PYTHON 3",
  lines = [],
  charsPerFrame = 1.6,
  startFrame = 6,
  accent = "#059669",
  activeLine = -1,
  fontSize = 14,
}) => {
  const frame = useCurrentFrame();
  const cardP = useSpringProgress(0, "standard");
  const elapsed = Math.max(0, frame - startFrame);
  let remainingChars = Math.floor(elapsed * charsPerFrame);
  const cursorVisible = Math.floor(frame / 7) % 2 === 0;

  return (
    <div
      dir="ltr"
      style={{
        background: LIGHT_THEME.codeBg,
        borderRadius: 18,
        border: `2px solid ${accent}66`,
        boxShadow: "0 14px 30px -8px rgba(15, 23, 42, 0.24)",
        overflow: "hidden",
        transform: `translateY(${interpolate(cardP, [0, 1], [16, 0])}px)`,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "9px 15px",
          background: LIGHT_THEME.codeHeaderBg,
          borderBottom: `1px solid ${LIGHT_THEME.codeBorder}`,
        }}
      >
        <div style={{ display: "flex", gap: 7 }}>
          <span style={{ width: 10, height: 10, borderRadius: 999, background: "#EF4444", display: "inline-block" }} />
          <span style={{ width: 10, height: 10, borderRadius: 999, background: "#F59E0B", display: "inline-block" }} />
          <span style={{ width: 10, height: 10, borderRadius: 999, background: "#10B981", display: "inline-block" }} />
        </div>
        <span style={{ fontFamily: FONT_MONO, fontSize: 12.5, fontWeight: 700, color: "#CBD5E1" }}>
          {filename}
        </span>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 11,
            fontWeight: 700,
            color: accent,
            background: `${accent}24`,
            padding: "2px 8px",
            borderRadius: 6,
          }}
        >
          {languageBadge}
        </span>
      </div>

      <div style={{ padding: "12px 13px", fontFamily: FONT_MONO, fontSize, lineHeight: 1.62, color: LIGHT_THEME.codeText }}>
        {lines.map((tokens, lineIdx) => {
          const fullLen = tokens.reduce((acc, tk) => acc + tk.t.length, 0);
          const charsForLine = Math.max(0, Math.min(fullLen, remainingChars));
          const isTypingHere = remainingChars > 0 && remainingChars <= fullLen;
          remainingChars = Math.max(0, remainingChars - fullLen - 4);
          const isHighlighted = activeLine === lineIdx || isTypingHere;
          let left = charsForLine;

          return (
            <div
              key={lineIdx}
              style={{
                display: "flex",
                alignItems: "flex-start",
                minHeight: 23,
                padding: "2px 8px",
                borderRadius: 8,
                background: isHighlighted ? `${accent}28` : "transparent",
                borderLeft: isHighlighted ? `3px solid ${accent}` : "3px solid transparent",
              }}
            >
              <span style={{ color: "#64748B", width: 22, fontSize: 12, paddingTop: 2, flexShrink: 0 }}>
                {lineIdx + 1}
              </span>
              <div style={{ flex: 1, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                {tokens.map((tk, tIdx) => {
                  if (left <= 0) return null;
                  const slice = tk.t.slice(0, left);
                  left -= slice.length;
                  return (
                    <span key={tIdx} style={{ color: tk.c || LIGHT_THEME.codeText, fontWeight: tk.b ? 700 : 500 }}>
                      {slice}
                    </span>
                  );
                })}
                {isTypingHere && cursorVisible && (
                  <span
                    style={{
                      display: "inline-block",
                      width: 8,
                      height: 15,
                      background: accent,
                      marginLeft: 2,
                      verticalAlign: "middle",
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Terminal / Output panel with optional progressive row reveal.
 */
export const LiveOutputPanel = ({
  title = "TERMINAL OUTPUT",
  badge = "UTF-8",
  accent = "#059669",
  rows = [],
  startFrame = 0,
  revealIntervalFrames = 0,
  fontSize = 13.2,
}) => {
  const frame = useCurrentFrame();
  const visibleRows =
    revealIntervalFrames > 0
      ? rows.filter((_, i) => frame >= startFrame + i * revealIntervalFrames)
      : rows;

  return (
    <div
      dir="ltr"
      style={{
        background: "#0B1220",
        borderRadius: 16,
        border: `1.5px solid ${accent}55`,
        overflow: "hidden",
        boxShadow: "0 10px 22px -6px rgba(15, 23, 42, 0.2)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "7px 14px",
          background: `${accent}22`,
          borderBottom: `1px solid ${accent}44`,
          fontFamily: FONT_MONO,
          fontSize: 11.8,
          fontWeight: 700,
          color: "#E2E8F0",
        }}
      >
        <span>{title}</span>
        <span style={{ color: accent }}>{badge}</span>
      </div>
      <div style={{ padding: "11px 14px", fontFamily: FONT_MONO, fontSize, lineHeight: 1.56, color: "#F8FAFC" }}>
        {visibleRows.map((r, i) => (
          <div
            key={i}
            style={{
              color: r.c || "#F8FAFC",
              fontWeight: r.b ? 700 : 400,
              textDecoration: r.strike ? "line-through" : "none",
              opacity: r.opacity !== undefined ? r.opacity : 1,
            }}
          >
            {r.t}
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Animated JSON Key:Value explorer highlighting active fields with Arabic explanations.
 */
export const JsonKeyValueExplorer = ({
  header = "RAW HTTP RESPONSE (JSON)",
  statusBadge = "200 OK",
  rows = [],
  activeIndex = -1,
  extractedExpr = "",
  accent = "#0284C7",
}) => (
  <SurfaceCard borderAccent={`${accent}55`} bg="#0F172A" padding="14px 16px">
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: 8,
        fontFamily: FONT_MONO,
        fontSize: 12,
        color: "#38BDF8",
        fontWeight: 700,
      }}
    >
      <span>{header}</span>
      <span style={{ color: "#34D399" }}>{statusBadge}</span>
    </div>

    <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.7, color: "#F8FAFC" }}>
      <div>{"{"}</div>
      {rows.map((row, idx) => {
        const hi = activeIndex === idx;
        return (
          <div
            key={idx}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "4px 10px",
              margin: "2px 0 2px 14px",
              borderRadius: 10,
              background: hi ? `${accent}33` : "transparent",
              borderLeft: hi ? `3px solid ${accent}` : "3px solid transparent",
              gap: 10,
            }}
          >
            <div>
              <span style={{ color: LIGHT_THEME.syntax.func, fontWeight: 700 }}>{row.k}</span>
              <span style={{ color: "#94A3B8" }}>: </span>
              <span style={{ color: LIGHT_THEME.syntax.string, fontWeight: 700 }}>{row.v}</span>
            </div>
            {row.desc && (
              <span
                dir="rtl"
                style={{
                  fontFamily: FONT_AR,
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: hi ? "#E0F2FE" : "#94A3B8",
                }}
              >
                {row.desc}
              </span>
            )}
          </div>
        );
      })}
      <div>{"}"}</div>
    </div>

    {extractedExpr && (
      <div
        dir="ltr"
        style={{
          marginTop: 10,
          padding: "7px 11px",
          borderRadius: 10,
          background: "#1E293B",
          border: `1px solid ${accent}55`,
          fontFamily: FONT_MONO,
          fontSize: 13,
          fontWeight: 700,
          color: "#34D399",
        }}
      >
        {extractedExpr}
      </div>
    )}
  </SurfaceCard>
);
