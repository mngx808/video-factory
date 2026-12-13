import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import {
  LIGHT_THEME,
  FONT_AR,
  FONT_MONO,
  fmtTime,
  getMoodPalette,
} from "./tokens";
import { useSpringProgress, SpringReveal } from "./motion";

/**
 * Modern Light Mode canvas with subtle animated dot-grid and top mood accent bar.
 */
export const LightCanvas = ({ mood = "hook_excited", dotSpeed = 0.25 }) => {
  const frame = useCurrentFrame();
  const palette = getMoodPalette(mood);
  const shift = (frame * dotSpeed) % 24;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(168deg, ${palette.bgTint} 0%, ${LIGHT_THEME.baseBg} 44%, #FFFFFF 100%)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: -24,
          backgroundImage: "radial-gradient(#CBD5E1 1.3px, transparent 1.3px)",
          backgroundSize: "24px 24px",
          backgroundPosition: `${shift}px ${shift}px`,
          opacity: 0.48,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          background: palette.accent,
        }}
      />
    </div>
  );
};

/**
 * Spring-animated safe content stage for 720x900 (4:5) scenes.
 */
export const SceneStage = ({
  children,
  gap = 14,
  top = 80,
  bottom = 68,
  horizontal = 34,
  style = {},
}) => {
  const p = useSpringProgress(0, "standard");
  const y = interpolate(p, [0, 1], [24, 0]);
  const s = interpolate(p, [0, 1], [0.98, 1]);

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: horizontal,
        right: horizontal,
        bottom,
        display: "flex",
        flexDirection: "column",
        gap,
        transform: `translateY(${y}px) scale(${s})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Top lesson/mood/scene pills + bottom timeline progress bar.
 */
export const UniversalChrome = ({
  mood = "hook_excited",
  lessonLabel = "الدرس",
  sectionTitle = "",
  footerLabel = "Python Automation · Modern Light 4:5",
  sceneNum = 1,
  totalScenes = 1,
  globalFrame = 0,
  totalFrames = 1,
  fps = 24,
}) => {
  const palette = getMoodPalette(mood);
  const progress = globalFrame / Math.max(1, totalFrames);
  const timeLabel = `${fmtTime(globalFrame / fps)} / ${fmtTime(totalFrames / fps)}`;
  const isArabicFooter = /[\u0600-\u06FF]/.test(String(footerLabel || ""));

  return (
    <>
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 22,
          left: 34,
          right: 34,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 10,
          fontFamily: FONT_AR,
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            maxWidth: 445,
            minWidth: 0,
            background: LIGHT_THEME.cardSurface,
            border: `1.5px solid ${LIGHT_THEME.cardBorder}`,
            borderRadius: 999,
            padding: "6px 14px",
            boxShadow: "0 4px 12px rgba(15, 23, 42, 0.06)",
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: palette.accent,
              display: "inline-block",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontSize: 13.8,
              fontWeight: 700,
              color: LIGHT_THEME.textPrimary,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {sectionTitle ? (<>{lessonLabel} · {sectionTitle}</>) : lessonLabel}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <div
            style={{
              background: palette.badgeBg,
              color: palette.accent,
              borderRadius: 999,
              padding: "5px 13px",
              fontSize: 13,
              fontWeight: 700,
              border: `1.5px solid ${palette.accent}33`,
              whiteSpace: "nowrap",
            }}
          >
            {palette.moodLabel}
          </div>
          <div
            dir="ltr"
            style={{
              display: "inline-block",
              unicodeBidi: "isolate",
              fontFamily: FONT_MONO,
              fontSize: 13,
              fontWeight: 700,
              color: LIGHT_THEME.textSecondary,
              background: LIGHT_THEME.cardSurface,
              border: `1.5px solid ${LIGHT_THEME.cardBorder}`,
              borderRadius: 999,
              padding: "5px 11px",
              whiteSpace: "nowrap",
            }}
          >
            {String(sceneNum).padStart(2, "0")} / {String(totalScenes).padStart(2, "0")}
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 18, left: 34, right: 34, zIndex: 20 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 5,
            fontFamily: FONT_MONO,
            fontSize: 11.5,
            color: LIGHT_THEME.textMuted,
          }}
        >
          <span
            dir={isArabicFooter ? "rtl" : "ltr"}
            style={{
              display: "inline-block",
              unicodeBidi: "isolate",
              fontFamily: isArabicFooter ? FONT_AR : FONT_MONO,
              fontWeight: 700,
            }}
          >
            {footerLabel}
          </span>
          <span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate", color: palette.accent, fontWeight: 700 }}>
            {timeLabel}
          </span>
        </div>
        <div style={{ height: 7, borderRadius: 999, background: "#E2E8F0", overflow: "hidden" }}>
          <div
            style={{
              height: "100%",
              width: `${Math.min(100, Math.max(0, progress * 100))}%`,
              background: palette.accent,
              borderRadius: 999,
            }}
          />
        </div>
      </div>
    </>
  );
};

/**
 * RTL hero header with pill badge, bold Arabic headline, and optional subtitle.
 */
export const HeroHeader = ({
  badge,
  title,
  subtitle,
  mood = "hook_excited",
  accent,
  badgeBg,
}) => {
  const palette = getMoodPalette(mood);
  const finalAccent = accent || palette.accent;
  const finalBadgeBg = badgeBg || palette.badgeBg;
  const p = useSpringProgress(0, "standard");

  return (
    <div
      dir="rtl"
      style={{
        textAlign: "right",
        fontFamily: FONT_AR,
        transform: `translateY(${interpolate(p, [0, 1], [14, 0])}px)`,
      }}
    >
      {badge && (
        <div
          style={{
            display: "inline-block",
            background: finalBadgeBg,
            color: finalAccent,
            border: `1.5px solid ${finalAccent}40`,
            borderRadius: 999,
            padding: "4px 14px",
            fontSize: 13.5,
            fontWeight: 700,
            marginBottom: 7,
          }}
        >
          {badge}
        </div>
      )}
      <h1
        style={{
          margin: "0 0 5px 0",
          fontSize: 28,
          fontWeight: 900,
          color: LIGHT_THEME.textPrimary,
          lineHeight: 1.26,
        }}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          style={{
            margin: 0,
            fontSize: 15.6,
            fontWeight: 400,
            color: LIGHT_THEME.textSecondary,
            lineHeight: 1.48,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

/**
 * Clean elevated white card surface (no CSS blur).
 */
export const SurfaceCard = ({
  children,
  borderAccent,
  bg = LIGHT_THEME.cardSurface,
  padding = "16px 18px",
  style = {},
}) => (
  <div
    style={{
      background: bg,
      borderRadius: 18,
      border: `1.5px solid ${borderAccent || LIGHT_THEME.cardBorder}`,
      boxShadow:
        "0 10px 24px -6px rgba(15, 23, 42, 0.08), 0 4px 10px -4px rgba(15, 23, 42, 0.04)",
      padding,
      ...style,
    }}
  >
    {children}
  </div>
);

/**
 * Horizontal callout banner for takeaway rules, URLs, or challenge prompts.
 */
export const CalloutBanner = ({
  icon = "💡",
  title,
  pill,
  accent = "#059669",
  bg = "#ECFDF5",
  delay = 0,
  style = {},
}) => (
  <SpringReveal delay={delay} direction="up" distance={14}>
    <SurfaceCard
      borderAccent={accent}
      bg={bg}
      padding="10px 14px"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 10,
        ...style,
      }}
    >
      <div
        dir="rtl"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontFamily: FONT_AR,
          fontSize: 14.5,
          fontWeight: 900,
          color: LIGHT_THEME.textPrimary,
        }}
      >
        {icon && <span>{icon}</span>}
        <span>{title}</span>
      </div>
      {pill && <div>{pill}</div>}
    </SurfaceCard>
  </SpringReveal>
);

/**
 * 2-column RTL comparison cards (e.g. Fragile Code vs Solid Code).
 */
export const SplitCompare = ({ left, right, delay = 8 }) => {
  const renderCol = (col, dirDelay) => {
    const colAccent = col.accent || "#4F46E5";
    const colBg = col.bg || "#FFFFFF";
    return (
      <SpringReveal delay={dirDelay} direction="up" distance={16} style={{ flex: 1 }}>
        <SurfaceCard
          borderAccent={`${colAccent}66`}
          bg={colBg}
          padding="13px 14px"
          style={{ height: "100%", boxSizing: "border-box" }}
        >
          {col.badge && (
            <div
              style={{
                display: "inline-block",
                background: `${colAccent}18`,
                color: colAccent,
                border: `1px solid ${colAccent}44`,
                borderRadius: 999,
                padding: "3px 10px",
                fontFamily: FONT_AR,
                fontSize: 12,
                fontWeight: 900,
                marginBottom: 6,
              }}
            >
              {col.badge}
            </div>
          )}
          <div
            style={{
              fontFamily: FONT_AR,
              fontSize: 16,
              fontWeight: 900,
              color: LIGHT_THEME.textPrimary,
              marginBottom: 8,
            }}
          >
            {col.title}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {(col.items || []).map((item, idx) => (
              <div
                key={idx}
                style={{
                  fontFamily: FONT_AR,
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: LIGHT_THEME.textSecondary,
                  background: "#FFFFFF",
                  border: `1px solid ${colAccent}28`,
                  borderRadius: 10,
                  padding: "6px 9px",
                  lineHeight: 1.45,
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </SurfaceCard>
      </SpringReveal>
    );
  };

  return (
    <div dir="rtl" style={{ display: "flex", gap: 12, alignItems: "stretch" }}>
      {renderCol(left || {}, delay)}
      {renderCol(right || {}, delay + 8)}
    </div>
  );
};

/**
 * Numbered RTL step checklist with active highlight & spring entrance.
 */
export const StepChecklist = ({
  steps = [],
  activeIdx = -1,
  accent = "#4F46E5",
  startFrame = 8,
  stepFrames = 10,
}) => (
  <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 9, fontFamily: FONT_AR }}>
    {steps.map((step, idx) => {
      const isNow = activeIdx === idx;
      const numText = step.num !== undefined ? String(step.num) : String(idx + 1);
      return (
        <SpringReveal key={idx} delay={startFrame + idx * stepFrames} direction="up" distance={14}>
          <SurfaceCard
            padding="10px 14px"
            borderAccent={isNow ? accent : LIGHT_THEME.cardBorder}
            bg={isNow ? `${accent}10` : LIGHT_THEME.cardSurface}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 11,
            }}
          >
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 10,
                background: isNow ? accent : `${accent}1A`,
                color: isNow ? "#FFFFFF" : accent,
                fontWeight: 900,
                fontSize: 14.5,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {numText}
            </div>
            <div
              style={{
                fontSize: 14.8,
                fontWeight: 700,
                color: LIGHT_THEME.textPrimary,
                lineHeight: 1.45,
              }}
            >
              {step.label}
            </div>
          </SurfaceCard>
        </SpringReveal>
      );
    })}
  </div>
);
