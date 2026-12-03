import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

const DEFAULT_SPRING = { damping: 14, stiffness: 180, mass: 0.8 };
const FONT_AR = '"CairoLocal", sans-serif';
const FONT_MONO = '"Liberation Mono", "DejaVu Sans Mono", monospace';

/**
 * Top-right RTL stage badge (01 Title -> 02 Title) + bottom slim timeline bar
 * with animated milestone dots.
 */
export const ProgressHUD = ({
  stageNumber = 1,
  stageTitle = "المقدمة",
  totalStages = 5,
  milestones = [],
  globalFrame,
  totalFrames = 240,
  fps = 24,
  accent = "#4F46E5",
  footerLabel = "v4_modern_light",
  stageStartFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const cfg = useVideoConfig();
  const activeF = globalFrame !== undefined ? globalFrame : frame;
  const safeTotal = Math.max(1, totalFrames || cfg.durationInFrames);
  const progress = Math.max(0, Math.min(1, activeF / safeTotal));

  const badgeP = spring({
    frame: Math.max(0, frame - stageStartFrame),
    fps: fps || cfg.fps,
    config: DEFAULT_SPRING,
  });

  const stageCode = String(stageNumber).padStart(2, "0");
  const milestoneList =
    milestones.length > 0
      ? milestones
      : Array.from({ length: Math.max(2, totalStages) }, (_, i) => ({
          ratio: i / Math.max(1, totalStages - 1),
          title: String(i + 1).padStart(2, "0"),
        }));

  const formatClock = (sec) => {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  };

  return (
    <>
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 22,
          right: 34,
          zIndex: 25,
          display: "inline-flex",
          alignItems: "center",
          gap: 9,
          background: "#FFFFFF",
          border: `1.5px solid ${accent}44`,
          borderRadius: 999,
          padding: "6px 15px",
          boxShadow: "0 4px 14px rgba(15, 23, 42, 0.08)",
          fontFamily: FONT_AR,
          transform: `translateY(${interpolate(badgeP, [0, 1], [-10, 0])}px) scale(${interpolate(
            badgeP,
            [0, 1],
            [0.92, 1]
          )})`,
        }}
      >
        <span
          dir="ltr"
          style={{
            display: "inline-block",
            unicodeBidi: "isolate",
            background: accent,
            color: "#FFFFFF",
            fontFamily: FONT_MONO,
            fontSize: 12.5,
            fontWeight: 900,
            borderRadius: 999,
            padding: "2px 8px",
          }}
        >
          {stageCode}
        </span>
        <span style={{ fontSize: 14.5, fontWeight: 900, color: "#0F172A" }}>
          {stageTitle}
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 16,
          left: 34,
          right: 34,
          zIndex: 25,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 6,
            fontFamily: FONT_MONO,
            fontSize: 11.5,
            color: "#64748B",
          }}
        >
          <span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate", fontWeight: 700 }}>
            {footerLabel}
          </span>
          <span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate", color: accent, fontWeight: 900 }}>
            {formatClock(activeF / (fps || 24))} / {formatClock(safeTotal / (fps || 24))}
          </span>
        </div>

        <div style={{ position: "relative", height: 12, display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: "100%",
              height: 6,
              borderRadius: 999,
              background: "#E2E8F0",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progress * 100}%`,
                height: "100%",
                background: accent,
                borderRadius: 999,
              }}
            />
          </div>

          {milestoneList.map((ms, idx) => {
            const ratio = Math.max(0, Math.min(1, Number(ms.ratio ?? 0)));
            const reached = progress >= ratio;
            const isCurrent =
              reached &&
              (idx === milestoneList.length - 1 ||
                progress < Number(milestoneList[idx + 1].ratio ?? 1));
            const pulse = isCurrent ? 1 + 0.22 * Math.sin((frame / 12) * Math.PI * 2) : 1;

            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: `${ratio * 100}%`,
                  width: 11,
                  height: 11,
                  borderRadius: 999,
                  background: reached ? accent : "#FFFFFF",
                  border: `2px solid ${reached ? accent : "#94A3B8"}`,
                  transform: `translate(-50%, 0) scale(${pulse})`,
                }}
              />
            );
          })}
        </div>
      </div>
    </>
  );
};
