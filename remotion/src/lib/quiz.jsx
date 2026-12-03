import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { LIGHT_THEME, FONT_AR, FONT_MONO, getMoodPalette } from "./tokens";
import { useSpringProgress } from "./motion";
import { LightCanvas, SceneStage, SurfaceCard } from "./layouts";
import { ProgressRing } from "./diagrams";

/**
 * Reusable interactive quiz intro slide (RTL Arabic + BiDi-isolated subtitle tokens).
 */
export const QuizIntroSlide = ({
  badge = "اختبار الفهم التفاعلي",
  title,
  subtitle,
  mood = "quiz_challenge",
}) => {
  const p = getMoodPalette(mood);
  const scaleP = useSpringProgress(0, "bouncy");

  return (
    <AbsoluteFill>
      <LightCanvas mood={mood} />
      <SceneStage>
        <div
          dir="rtl"
          style={{
            margin: "auto 0",
            textAlign: "center",
            fontFamily: FONT_AR,
            transform: `scale(${interpolate(scaleP, [0, 1], [0.94, 1])})`,
          }}
        >
          <div
            style={{
              display: "inline-block",
              background: p.badgeBg,
              color: p.accent,
              border: `2px solid ${p.accent}55`,
              borderRadius: 999,
              padding: "7px 20px",
              fontSize: 16,
              fontWeight: 900,
              marginBottom: 16,
            }}
          >
            {badge}
          </div>
          <h1
            style={{
              fontSize: 34,
              fontWeight: 900,
              color: LIGHT_THEME.textPrimary,
              margin: "0 0 12px 0",
              lineHeight: 1.3,
            }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              style={{
                fontSize: 18,
                color: LIGHT_THEME.textSecondary,
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </SceneStage>
    </AbsoluteFill>
  );
};

/**
 * Reusable progressive RTL quiz card with countdown bar, ProgressRing, and spring reveal.
 */
export const InteractiveQuizCard = ({
  questionIndex = 1,
  totalQuestions = 5,
  question,
  options = [],
  correctIdx = 0,
  takeaway = "",
  qFrames = 180,
  cdFrames = 96,
  countdownSec = 4,
  waitingHint = "استمع للسؤال واختر إجابتك قبل انتهاء العدّاد...",
  mood = "quiz_challenge",
}) => {
  const frame = useCurrentFrame();
  const p = getMoodPalette(mood);

  const isCounting = frame >= qFrames && frame < qFrames + cdFrames;
  const isRevealed = frame >= qFrames + cdFrames;
  const cdElapsed = Math.max(0, Math.min(cdFrames, frame - qFrames));
  const cdRatio = isRevealed ? 0 : isCounting ? Math.max(0, 1 - cdElapsed / Math.max(1, cdFrames)) : 1;
  const secLeft = isRevealed ? 0 : isCounting ? Math.max(0, countdownSec * cdRatio) : countdownSec;
  const revealP = useSpringProgress(qFrames + cdFrames, "standard");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
      <div dir="rtl" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: FONT_AR }}>
        <div>
          <div
            style={{
              display: "inline-block",
              background: p.badgeBg,
              color: p.accent,
              border: `1.5px solid ${p.accent}44`,
              borderRadius: 999,
              padding: "4px 14px",
              fontSize: 13.5,
              fontWeight: 900,
              marginBottom: 5,
            }}
          >
            تحدّي الفهم السريع · السؤال {questionIndex} من {totalQuestions}
          </div>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
            {isRevealed ? "الإجابة الصحيحة!" : "فكّر سريعاً قبل انتهاء العدّاد!"}
          </h2>
        </div>

        <ProgressRing
          progress={isRevealed ? 1 : cdRatio}
          size={78}
          strokeWidth={7}
          accent={isRevealed ? "#059669" : p.accent}
          label={isRevealed ? "✓" : `${secLeft.toFixed(1)}s`}
          sublabel={isRevealed ? "تم الكشف" : `${countdownSec}ث`}
        />
      </div>

      <div style={{ height: 9, borderRadius: 999, background: "#E2E8F0", overflow: "hidden" }}>
        <div
          style={{
            width: `${cdRatio * 100}%`,
            height: "100%",
            background: isRevealed ? "#059669" : `linear-gradient(90deg, ${p.accent}, #4F46E5)`,
            borderRadius: 999,
          }}
        />
      </div>

      <SurfaceCard borderAccent={`${p.accent}66`} bg="#FFFFFF" padding="16px 18px">
        <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 19, fontWeight: 900, color: LIGHT_THEME.textPrimary, lineHeight: 1.5 }}>
          {question}
        </div>
      </SurfaceCard>

      <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 10, fontFamily: FONT_AR }}>
        {options.map((opt, idx) => {
          const isWin = isRevealed && idx === correctIdx;
          const isDim = isRevealed && idx !== correctIdx;
          return (
            <SurfaceCard
              key={opt.k || idx}
              padding="12px 15px"
              borderAccent={isWin ? "#059669" : LIGHT_THEME.cardBorder}
              bg={isWin ? "#ECFDF5" : "#FFFFFF"}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                opacity: isDim ? 0.45 : 1,
                transform: isWin ? `scale(${interpolate(revealP, [0, 1], [0.97, 1.02])})` : "none",
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: isWin ? "#059669" : p.badgeBg,
                  color: isWin ? "#FFFFFF" : p.accent,
                  fontWeight: 900,
                  fontSize: 16.5,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {isWin ? "✓" : opt.k}
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: isWin ? "#065F46" : LIGHT_THEME.textPrimary, lineHeight: 1.4 }}>
                {opt.t}
              </div>
            </SurfaceCard>
          );
        })}
      </div>

      <div
        dir="rtl"
        style={{
          textAlign: "center",
          fontFamily: FONT_AR,
          fontSize: 14.5,
          fontWeight: 700,
          color: isRevealed ? "#065F46" : p.accent,
          background: isRevealed ? "#D1FAE5" : p.bgTint,
          border: `1.5px solid ${isRevealed ? "#059669" : `${p.accent}55`}`,
          borderRadius: 14,
          padding: "10px 14px",
        }}
      >
        {isRevealed ? takeaway : waitingHint}
      </div>
    </div>
  );
};
