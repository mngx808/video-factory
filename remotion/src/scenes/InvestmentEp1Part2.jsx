import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  V3SceneShell,
  HeroHeader,
  SurfaceCard,
  CueMotionBox,
  CueCalloutBanner,
  CalmBadge,
  AnimatedSticker,
  Ltr,
  getCueElementState,
  getGroupCueStates,
  getMoodPalette,
  FONT_AR,
  FONT_MONO,
} from "../lib";
import fullCues from "../cues/investment_ep1_full_cues.json";

const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 1";
const TOTAL_SCENES = 6;
const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };

const monoText = (x, y, text, fill, size = 13) => (
  <text
    x={x}
    y={y}
    fill={fill}
    fontFamily={FONT_MONO}
    fontSize={size}
    fontWeight="700"
    textAnchor="middle"
    dominantBaseline="middle"
  >
    {text}
  </text>
);

const SavingVsInvestingMetersSvg = ({ frame, fps }) => {
  const rows = [
    { label: "المفهوم والهدف", savingPct: 45, investingPct: 78, enterSec: 16 },
    { label: "طول المدة الزمنية", savingPct: 28, investingPct: 92, enterSec: 39 },
    { label: "السيولة والأمان", savingPct: 95, investingPct: 42, enterSec: 50 },
    { label: "المخاطر والعائد", savingPct: 20, investingPct: 88, enterSec: 60 },
  ];

  const barY = [64, 102, 140, 178];
  const maxW = 344;
  const barX = 64;

  return (
    <svg viewBox="0 0 600 205" width="100%" height={240} style={{ display: "block", direction: "ltr" }}>
      <rect x={1} y={1} width={598} height={203} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <text x={24} y={24} fill="#334155" fontFamily={FONT_AR} fontSize={12.5} fontWeight="700" textAnchor="start" dominantBaseline="middle">
        توجيه فائض الثلاثة آلاف جنيه
      </text>

      <rect x={346} y={12} width={104} height={22} rx={11} fill="#EEF2FF" stroke="#4F46E5" strokeWidth={1.5} />
      <text x={398} y={23} fill="#4F46E5" fontFamily={FONT_AR} fontSize={12} fontWeight="800" textAnchor="middle" dominantBaseline="middle">
        الاستثمار
      </text>

      <rect x={464} y={12} width={104} height={22} rx={11} fill="#D1FAE5" stroke="#059669" strokeWidth={1.5} />
      <text x={516} y={23} fill="#059669" fontFamily={FONT_AR} fontSize={12} fontWeight="800" textAnchor="middle" dominantBaseline="middle">
        الادخار
      </text>

      <line x1={418} y1={44} x2={418} y2={192} stroke="#E2E8F0" strokeWidth={1.5} />

      {rows.map((row, i) => {
        const y = barY[i];
        const savProg = interpolate(frame, [row.enterSec * fps, (row.enterSec + 4) * fps], [0, 1], CLAMP);
        const invProg = interpolate(frame, [(row.enterSec + 1.2) * fps, (row.enterSec + 5.2) * fps], [0, 1], CLAMP);
        const rowOpacity = interpolate(frame, [(row.enterSec - 0.5) * fps, (row.enterSec + 0.5) * fps], [0.72, 1], CLAMP);

        const savingW = maxW * (row.savingPct / 100) * savProg;
        const investingW = maxW * (row.investingPct / 100) * invProg;

        return (
          <g key={row.label} opacity={rowOpacity}>
            <text x={54} y={y - 6} fill="#059669" fontFamily={FONT_MONO} fontSize={11} fontWeight="700" textAnchor="end" dominantBaseline="middle">
              {row.savingPct}%
            </text>
            <text x={54} y={y + 7} fill="#4F46E5" fontFamily={FONT_MONO} fontSize={11} fontWeight="700" textAnchor="end" dominantBaseline="middle">
              {row.investingPct}%
            </text>

            <rect x={barX} y={y - 10} width={maxW} height={7} rx={3.5} fill="#E2E8F0" />
            <rect x={barX} y={y + 3} width={maxW} height={7} rx={3.5} fill="#E2E8F0" />

            <rect x={barX} y={y - 10} width={savingW} height={7} rx={3.5} fill="#059669" />
            {savingW > 2 && <circle cx={barX + savingW} cy={y - 6.5} r={4} fill="#059669" />}

            <rect x={barX} y={y + 3} width={investingW} height={7} rx={3.5} fill="#4F46E5" />
            {investingW > 2 && <circle cx={barX + investingW} cy={y + 6.5} r={4} fill="#4F46E5" />}

            <text x={504} y={y} fill="#1E293B" fontFamily={FONT_AR} fontSize={12.5} fontWeight="700" textAnchor="middle" dominantBaseline="middle">
              {row.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const Scene03SavingVsInvesting = ({
  from,
  duration,
  totalFrames,
  fps: fpsProp,
  footerLabel,
}) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes?.scene3?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.metersSvgCard || { enterSec: 0.5 });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 54.0 });

  return (
    <V3SceneShell
      mood="concept_thinking"
      lessonLabel={LESSON_LABEL}
      sectionTitle="3 · الادخار مقابل الاستثمار"
      footerLabel={footerLabel}
      sceneNum={3}
      totalScenes={TOTAL_SCENES}
      from={from}
      duration={duration}
      totalFrames={totalFrames}
      fps={fps}
      audioFile="audio/scene3.wav"
      enterSfx="whoosh_soft"
    >
      <CueMotionBox state={headerState}>
        <HeroHeader
          badge="مقارنة في 8 أوجه"
          title="الادخار مقابل الاستثمار"
          subtitle={null}
          mood="concept_thinking"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard padding="10px 12px" borderAccent="#059669">
          <SavingVsInvestingMetersSvg frame={frame} fps={fps} />
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 12 }}>
        {compareStates.map((state, i) => {
          const card = cues.compareCards?.[i];
          const isSaving = card?.id === "savingCard";
          return (
            <CueMotionBox key={card?.id || i} state={state}>
              <SurfaceCard
                padding="13px 14px"
                borderAccent={state?.isActive ? (isSaving ? "#059669" : "#4F46E5") : "#CBD5E1"}
                style={{ direction: "rtl", fontSize: 12.2, lineHeight: 1.52, height: "100%", boxSizing: "border-box" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <AnimatedSticker name={isSaving ? "coin" : "chart_up"} size={24} loop={false} delay={2} exitFrame={Math.max(12, duration - 11)} />
                  <div style={{ fontWeight: "800", color: isSaving ? "#059669" : "#4F46E5" }}>
                    {isSaving ? "الادخار (قصير ومتوسط الأجل)" : "الاستثمار (طويل الأجل)"}
                  </div>
                </div>
                <ul style={{ margin: 0, padding: 0, listStyle: "none", color: "#334155" }}>
                  <li style={{ marginBottom: 4 }}>
                    {isSaving
                      ? "المفهوم: احتفاظ بجزء من الدخل دون إنفاقه"
                      : "المفهوم: توظيف الأموال في أصول لزيادة رأس المال"}
                  </li>
                  <li style={{ marginBottom: 4 }}>
                    {isSaving
                      ? "الهدف: احتياطي للطوارئ والأهداف القريبة"
                      : "الهدف: تنمية الثروة وأهداف طويلة الأجل"}
                  </li>
                  <li style={{ marginBottom: 4 }}>
                    <>
                      {isSaving
                        ? <>المدة والسيولة: <Ltr>3</Ltr> شهور – <Ltr>3</Ltr> سنوات · سحب سريع ويسير</>
                        : <>المدة والسيولة: أكثر من <Ltr>3</Ltr> سنوات · تسييل يحتاج وقتاً</>}
                    </>
                  </li>
                  <li>
                    {isSaving
                      ? "المخاطر والعائد: شبه منعدمة · عائد محدود"
                      : "المخاطر والعائد: موجودة ومتفاوتة · عائد متوقع أعلى"}
                  </li>
                </ul>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}
      </div>

      <CueCalloutBanner
        state={calloutState}
        icon="⚖️"
        title="الادخار: أمان وسيولة قريبة · الاستثمار: نمو ثروة وعائد أعلى"
        pill={<CalmBadge label={<><Ltr>8</Ltr> أوجه</>} accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 12 }}
      />
    </V3SceneShell>
  );
};

const DecisionFlowSvg = ({ frame, fps, duration, accent, badgeBg }) => {
  const rightPathProg = interpolate(frame, [fps * 5.0, fps * 8.5], [0, 1], CLAMP);
  const leftPathProg = interpolate(frame, [fps * 14.0, fps * 18.5], [0, 1], CLAMP);
  const rightDotProg = interpolate(frame, [fps * 5.5, fps * 10.5], [0, 1], CLAMP);
  const leftDotProg = interpolate(frame, [fps * 14.0, fps * 21.0], [0, 1], CLAMP);

  const rightCardState = getCueElementState(frame, fps, duration, { enterSec: 5.5, endSec: 15.5 }, { distance: 14 });
  const leftCardState = getCueElementState(frame, fps, duration, { enterSec: 14.0, endSec: 24.5 }, { distance: 14 });

  const rt = rightDotProg;
  const rightDotX = (1 - rt) * (1 - rt) * 410 + 2 * (1 - rt) * rt * 470 + rt * rt * 460;
  const rightDotY = (1 - rt) * (1 - rt) * 31 + 2 * (1 - rt) * rt * 31 + rt * rt * 68;

  const lt = leftDotProg;
  const leftDotX = (1 - lt) * (1 - lt) * 190 + 2 * (1 - lt) * lt * 130 + lt * lt * 140;
  const leftDotY = (1 - lt) * (1 - lt) * 31 + 2 * (1 - lt) * lt * 31 + lt * lt * 68;

  const rightCardOpacity = interpolate(rightCardState.opacity, [0, 1], [0, 1], CLAMP);
  const rightCardScale = interpolate(rightCardState.opacity, [0, 1], [0.96, 1], CLAMP);
  const rightCardStroke = rightCardState.opacity > 0.5 ? "#059669" : "#E2E8F0";
  const rightCardStrokeWidth = rightCardState.opacity > 0.5 ? 2.5 : 1.5;

  const leftCardOpacity = interpolate(leftCardState.opacity, [0, 1], [0, 1], CLAMP);
  const leftCardScale = interpolate(leftCardState.opacity, [0, 1], [0.96, 1], CLAMP);
  const leftCardStroke = leftCardState.opacity > 0.5 ? "#4F46E5" : "#E2E8F0";
  const leftCardStrokeWidth = leftCardState.opacity > 0.5 ? 2.5 : 1.5;

  return (
    <svg viewBox="0 0 600 210" width="100%" height={248} style={{ display: "block", direction: "ltr" }}>
      <rect x={1} y={1} width={598} height={208} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <rect x={190} y={14} width={220} height={34} rx={10} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.5} />
      <text x={300} y={31} fill="#0F172A" fontFamily={FONT_AR} fontSize={12.5} fontWeight="800" textAnchor="middle" dominantBaseline="middle">
        ربط القرار بالهدف والوقت
      </text>

      <path d="M 410 31 Q 470 31 460 68" fill="none" stroke="#059669" strokeWidth={3} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - rightPathProg)} />
      <path d="M 190 31 Q 130 31 140 68" fill="none" stroke="#4F46E5" strokeWidth={3} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - leftPathProg)} />

      <circle cx={rightDotX} cy={rightDotY} r={5} fill="#059669" opacity={rightPathProg > 0.05 ? 1 : 0} />
      <circle cx={leftDotX} cy={leftDotY} r={5} fill="#4F46E5" opacity={leftPathProg > 0.05 ? 1 : 0} />

      <g transform={`translate(449 132) scale(${rightCardScale}) translate(-449 -132)`} opacity={rightCardOpacity}>
        <rect x={318} y={68} width={262} height={128} rx={10} fill="#FFFFFF" stroke={rightCardStroke} strokeWidth={rightCardStrokeWidth} />
        <text x={449} y={86} fill="#059669" fontFamily={FONT_AR} fontSize={12.5} fontWeight="800" textAnchor="middle" dominantBaseline="middle">
          احتياج خلال
        </text>
        {monoText(449, 107, "6", "#0F172A", 16)}
        <text x={449} y={127} fill="#059669" fontFamily={FONT_AR} fontSize={12.5} fontWeight="800" textAnchor="middle" dominantBaseline="middle">
          شهور
        </text>
        <text x={449} y={148} fill="#334155" fontFamily={FONT_AR} fontSize={11} fontWeight="600" textAnchor="middle" dominantBaseline="middle">
          مصاريف دراسة أو طوارئ صحية
        </text>
        <rect x={348} y={166} width={202} height={22} rx={11} fill="#D1FAE5" stroke="#059669" strokeWidth={1.3} />
        <text x={449} y={177} fill="#065F46" fontFamily={FONT_AR} fontSize={10.5} fontWeight="800" textAnchor="middle" dominantBaseline="middle">
          الادخار · سيولة فورية وأمان
        </text>
      </g>

      <g transform={`translate(151 132) scale(${leftCardScale}) translate(-151 -132)`} opacity={leftCardOpacity}>
        <rect x={20} y={68} width={262} height={128} rx={10} fill="#FFFFFF" stroke={leftCardStroke} strokeWidth={leftCardStrokeWidth} />
        <text x={151} y={86} fill="#4F46E5" fontFamily={FONT_AR} fontSize={12.5} fontWeight="800" textAnchor="middle" dominantBaseline="middle">
          بناء ثروة لـ
        </text>
        {monoText(151, 107, "5-10", "#0F172A", 16)}
        <text x={151} y={127} fill="#4F46E5" fontFamily={FONT_AR} fontSize={12.5} fontWeight="800" textAnchor="middle" dominantBaseline="middle">
          سنوات
        </text>
        <text x={151} y={148} fill="#334155" fontFamily={FONT_AR} fontSize={11} fontWeight="600" textAnchor="middle" dominantBaseline="middle">
          تحمل تقلبات السوق لنمو أكبر
        </text>
        <rect x={50} y={166} width={202} height={22} rx={11} fill="#EEF2FF" stroke="#4F46E5" strokeWidth={1.3} />
        <text x={151} y={177} fill="#3730A3" fontFamily={FONT_AR} fontSize={10.5} fontWeight="800" textAnchor="middle" dominantBaseline="middle">
          الاستثمار · تنمية الثروة
        </text>
      </g>
    </svg>
  );
};

export const Scene04DecisionRule = ({
  from,
  duration,
  totalFrames,
  fps: fpsProp,
  footerLabel,
}) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("aha_surprised");
  const cues = fullCues.scenes?.scene4?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.decisionSvgCard || { enterSec: 0.5 });
  const pathStates = getGroupCueStates(frame, fps, duration, cues.pathCards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 24.0 });

  return (
    <V3SceneShell
      mood="aha_surprised"
      lessonLabel={LESSON_LABEL}
      sectionTitle="4 · متى تدخر ومتى تستثمر؟"
      footerLabel={footerLabel}
      sceneNum={4}
      totalScenes={TOTAL_SCENES}
      from={from}
      duration={duration}
      totalFrames={totalFrames}
      fps={fps}
      audioFile="audio/scene4.wav"
      enterSfx="whoosh_soft"
    >
      <CueMotionBox state={headerState}>
        <HeroHeader
          badge="القاعدة الذهبية للقرار"
          title="متى تدخر ومتى تستثمر؟"
          subtitle="اربط قرارك المالي بالهدف والموعد الزمني المطلوب"
          mood="aha_surprised"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard padding="10px 12px" borderAccent={palette.accent}>
          <DecisionFlowSvg frame={frame} fps={fps} duration={duration} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 12 }}>
        {pathStates.map((state, i) => {
          const card = cues.pathCards?.[i];
          const isShort = card?.id === "shortTerm";
          return (
            <CueMotionBox key={card?.id || i} state={state}>
              <SurfaceCard
                padding="14px 15px"
                borderAccent={state?.isActive ? (isShort ? "#059669" : "#4F46E5") : "#CBD5E1"}
                style={{ direction: "rtl", fontSize: 12.6, lineHeight: 1.54, height: "100%", minHeight: 126, boxSizing: "border-box" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <AnimatedSticker name={isShort ? "hourglass" : "target"} size={24} loop={false} delay={2} exitFrame={Math.max(12, duration - 11)} />
                  <div style={{ fontWeight: "800", color: isShort ? "#059669" : "#4F46E5" }}>
                    {isShort ? "احتياج قريب (دراسة / طوارئ)" : "بناء ثروة طويلة الأجل"}
                  </div>
                </div>
                <div style={{ color: "#334155" }}>
                  {isShort
                    ? "مكانه الصحيح هو الادخار لأنك تحتاج سيولة فورية وأماناً كاملاً."
                    : "مكانه الصحيح هو الاستثمار لتحقيق نمو أكبر لأموالك."}
                </div>
                <div style={{ marginTop: 5, color: isShort ? "#065F46" : "#3730A3", fontWeight: 700 }}>
                  {isShort
                    ? <>مثال: مصاريف دراسة أو طوارئ خلال <Ltr>6</Ltr> شهور.</>
                    : <>مثال: تنمية ثروتك خلال <Ltr>5</Ltr> إلى <Ltr>10</Ltr> سنوات.</>}
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}
      </div>

      <CueCalloutBanner
        state={calloutState}
        icon="💡"
        title="الادخار يحميك اليوم، والاستثمار ينمّي ثروتك غداً"
        pill={<CalmBadge label="القاعدة الذهبية" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 12 }}
      />
    </V3SceneShell>
  );
};
