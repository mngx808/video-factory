import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  Num, Pill, Enter, Words, Backdrop, Chrome, SlideInner, Piece, MovingBits, EdgeWipe, SceneTitle,
  W, H, FPS, AR, MONO, clamp, lerp, pop, isLightBg, cycleFor, CYCLE_DARK, CYCLE_LIGHT
} from "../lib/InvestmentStyleBaseFull";

export const FormulaBox = ({ formula, f, at, style = {} }) => (
  <Enter f={f} at={at} y={14} scale={0.97}>
    <div dir="ltr" style={{
      fontFamily: MONO,
      fontSize: 24,
      fontWeight: 800,
      color: "#151515",
      background: "#FFF8ED",
      border: "2px solid #E8BBA9",
      borderRadius: 12,
      padding: "16px 20px",
      textAlign: "center",
      direction: "ltr",
      ...style
    }}>
      {formula}
    </div>
  </Enter>
);

export const NumberStep = ({ label, value, f, at, accent, style = {} }) => (
  <Enter f={f} at={at} y={12} scale={0.98}>
    <div dir="rtl" style={{
      display: "flex",
      alignItems: "center",
      gap: 16,
      fontFamily: AR,
      fontSize: 18,
      fontWeight: 700,
      color: "#151515",
      background: "#FFFFFF",
      border: `2px solid ${accent}`,
      borderRadius: 10,
      padding: "12px 16px",
      ...style
    }}>
      <span style={{ color: "#625D52" }}>{label}</span>
      <Num style={{ color: accent, fontSize: 22, fontWeight: 900 }}>{value}</Num>
    </div>
  </Enter>
);

export const RuleBox = ({ title, content, f, at, accent, style = {} }) => (
  <Enter f={f} at={at} y={16} scale={0.96}>
    <div dir="rtl" style={{
      fontFamily: AR,
      background: "#FFFFFF",
      border: `3px solid ${accent}`,
      borderRadius: 14,
      padding: "16px 20px",
      ...style
    }}>
      <div style={{
        fontSize: 19,
        fontWeight: 900,
        color: accent,
        marginBottom: 8
      }}>{title}</div>
      <div style={{
        fontSize: 16,
        fontWeight: 700,
        color: "#151515",
        lineHeight: 1.5
      }}>{content}</div>
    </div>
  </Enter>
);

export const ComparisonTable = ({ headers, rows, f, at, rowAts, accent, style = {} }) => (
  <Enter f={f} at={at} y={20} scale={0.94}>
    <div dir="rtl" style={{
      fontFamily: AR,
      border: `2px solid ${accent}`,
      borderRadius: 12,
      overflow: "hidden",
      ...style
    }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: `repeat(${Math.max(1, headers.length)}, 1fr)`,
        background: accent,
        color: "#FFFFFF",
        fontWeight: 800,
        fontSize: 15
      }}>
        {headers.map((h, i) => (
          <div key={i} style={{ padding: "10px 8px", textAlign: "center", borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.3)" : "none" }}>{h}</div>
        ))}
      </div>
      {rows.map((row, ri) => {
        const rowAt = Array.isArray(rowAts) && rowAts[ri] != null ? rowAts[ri] : null;
        const rowNode = (
          <div key={ri} style={{
            display: "grid",
            gridTemplateColumns: `repeat(${Math.max(1, headers.length)}, 1fr)`,
            background: ri % 2 === 0 ? "#FFF8ED" : "#FFFFFF",
            fontWeight: 700,
            fontSize: 14,
            color: "#151515"
          }}>
            {row.map((cell, ci) => (
              <div key={ci} style={{ padding: "10px 8px", textAlign: "center", borderLeft: ci > 0 ? "1px solid #E8BBA9" : "none" }}>{cell}</div>
            ))}
          </div>
        );
        return rowAt === null ? rowNode : (
          <Enter key={`row-${ri}`} f={f} at={rowAt} y={14} scale={0.97}>{rowNode}</Enter>
        );
      })}
    </div>
  </Enter>
);

export const BulletList = ({ items, f, at, accent, style = {} }) => (
  <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 10, ...style }}>
    {items.map((item, i) => (
      <Enter key={i} f={f} at={(Array.isArray(at) ? at[i] : at + i * 8) ?? at} y={14} scale={0.98}>
        <div style={{
          fontFamily: AR,
          fontSize: 17,
          fontWeight: 700,
          color: "#151515",
          background: "#FFFFFF",
          border: `2px solid ${accent}`,
          borderRadius: 10,
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          gap: 10
        }}>
          <span style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: accent,
            flexShrink: 0
          }} />
          {item}
        </div>
      </Enter>
    ))}
  </div>
);

export const HighlightNumber = ({ label, value, unit, f, at, accent, style = {} }) => (
  <Enter f={f} at={at} y={14} scale={0.97}>
    <div dir="rtl" style={{
      fontFamily: AR,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 4,
      background: "#FFFFFF",
      border: `3px solid ${accent}`,
      borderRadius: 14,
      padding: "20px 28px",
      ...style
    }}>
      <div style={{ fontSize: 15, fontWeight: 700, color: "#625D52" }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
        <Num style={{ fontSize: 42, fontWeight: 900, color: accent }}>{value}</Num>
        {unit && <span style={{ fontSize: 20, fontWeight: 700, color: accent }}>{unit}</span>}
      </div>
    </div>
  </Enter>
);

export const TwoColumn = ({ left, right, f, at, accent, style = {} }) => (
  <Enter f={f} at={at} y={16} scale={0.96}>
    <div dir="rtl" style={{
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 16,
      ...style
    }}>
      <div style={{
        fontFamily: AR,
        fontSize: 17,
        fontWeight: 700,
        color: "#151515",
        background: "#FFFFFF",
        border: `2px solid ${accent}`,
        borderRadius: 12,
        padding: "16px 20px"
      }}>{left}</div>
      <div style={{
        fontFamily: AR,
        fontSize: 17,
        fontWeight: 700,
        color: "#151515",
        background: "#FFFFFF",
        border: `2px solid ${accent}`,
        borderRadius: 12,
        padding: "16px 20px"
      }}>{right}</div>
    </div>
  </Enter>
);

export const TimelineStep = ({ step, title, desc, f, at, accent, totalSteps, style = {} }) => (
  <Enter f={f} at={at} y={18} scale={0.95}>
    <div dir="rtl" style={{
      fontFamily: AR,
      display: "flex",
      alignItems: "flex-start",
      gap: 16,
      background: "#FFFFFF",
      border: `2px solid ${accent}`,
      borderRadius: 14,
      padding: "16px 20px",
      ...style
    }}>
      <div style={{
        width: 44,
        height: 44,
        borderRadius: "50%",
        background: accent,
        color: "#FFFFFF",
        fontWeight: 900,
        fontSize: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0
      }}>{step}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 18, fontWeight: 800, color: accent, marginBottom: 4 }}>{title}</div>
        <div style={{ fontSize: 15, fontWeight: 600, color: "#151515", lineHeight: 1.4 }}>{desc}</div>
      </div>
    </div>
  </Enter>
);

export const TrapAlert = ({ title, content, f, at, accent, style = {} }) => (
  <Enter f={f} at={at} y={20} scale={0.94}>
    <div dir="rtl" style={{
      fontFamily: AR,
      background: "#FFF0F0",
      border: `3px solid ${accent}`,
      borderRadius: 14,
      padding: "18px 22px",
      position: "relative",
      ...style
    }}>
      <div style={{
        position: "absolute",
        top: -12,
        right: 20,
        background: accent,
        color: "#FFFFFF",
        fontWeight: 900,
        fontSize: 14,
        padding: "4px 16px",
        borderRadius: 999
      }}>⚠️ فخ امتحان</div>
      <div style={{ fontSize: 19, fontWeight: 900, color: accent, marginBottom: 8 }}>{title}</div>
      <div style={{ fontSize: 16, fontWeight: 700, color: "#151515", lineHeight: 1.5 }}>{content}</div>
    </div>
  </Enter>
);

export const GoldenRule = ({ content, f, at, accent, style = {} }) => (
  <Enter f={f} at={at} y={16} scale={0.96}>
    <div dir="rtl" style={{
      fontFamily: AR,
      fontSize: 20,
      fontWeight: 900,
      color: "#151515",
      background: "linear-gradient(135deg, #FFF8ED 0%, #FFF0E8 100%)",
      border: `3px solid ${accent}`,
      borderRadius: 16,
      padding: "24px 28px",
      textAlign: "center",
      position: "relative",
      ...style
    }}>
      <div style={{
        position: "absolute",
        top: -14,
        right: 30,
        background: accent,
        color: "#FFFFFF",
        fontWeight: 900,
        fontSize: 15,
        padding: "4px 18px",
        borderRadius: 999
      }}>🏆 قاعدة ذهبية</div>
      {content}
    </div>
  </Enter>
);

export const ExamTip = ({ title, content, f, at, accent, style = {} }) => (
  <Enter f={f} at={at} y={14} scale={0.97}>
    <div dir="rtl" style={{
      fontFamily: AR,
      background: "#FFFFFF",
      border: `2px dashed ${accent}`,
      borderRadius: 12,
      padding: "16px 20px",
      ...style
    }}>
      <div style={{ fontSize: 17, fontWeight: 800, color: accent, marginBottom: 6, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 20 }}>💡</span>
        {title}
      </div>
      <div style={{ fontSize: 15, fontWeight: 700, color: "#151515", lineHeight: 1.5 }}>{content}</div>
    </div>
  </Enter>
);