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

const stationData = [
  { x: 515, label: "الدخل", at: 18.5, color: "#4F46E5", index: 1 },
  { x: 372, label: "الاستهلاك", at: 20.0, color: "#0284C7", index: 2 },
  { x: 228, label: "الادخار", at: 21.5, color: "#059669", index: 3 },
  { x: 85, label: "الاستثمار", at: 23.0, color: "#7C3AED", index: 4 },
];

const FourConceptsRoadmapSvg = ({ frame, fps, accent, badgeBg }) => {
  const tokenX = interpolate(frame, [fps * 18.5, fps * 20.0, fps * 21.5, fps * 23.0], [515, 372, 228, 85], CLAMP);
  const tokenOpacity = interpolate(frame, [fps * 17.5, fps * 18.5], [0, 1], CLAMP);
  const drawProgress = interpolate(frame, [fps * 16.5, fps * 23.5], [0, 1], CLAMP);
  const drawOffset = 430 * (1 - drawProgress);
  const badgeOpacity = interpolate(frame, [fps * 3, fps * 5], [0.55, 1], CLAMP);

  const haloR = () => {
    const t = frame % (fps * 2);
    const tri = t < fps ? t / fps : 2 - t / fps;
    return 10 + tri * 10;
  };

  const chevrons = [
    { x: 444, thresh: 0.165 },
    { x: 300, thresh: 0.5 },
    { x: 156, thresh: 0.835 },
  ];

  return (
    <svg viewBox="0 0 600 205" width="100%" height={244} style={{ display: "block", direction: "ltr" }}>
      <rect x={1} y={1} width={598} height={203} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <path d="M 515 62 L 85 62" stroke="#E2E8F0" strokeWidth={3} fill="none" />
      <path d="M 515 62 L 85 62" stroke={accent} strokeWidth={3} strokeDasharray={430} strokeDashoffset={drawOffset} fill="none" />
      {chevrons.map((c) => (
        <path
          key={c.x}
          d={`M ${c.x + 5} 57 L ${c.x - 5} 62 L ${c.x + 5} 67`}
          fill="none"
          stroke={drawProgress >= c.thresh ? accent : "#94A3B8"}
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      <g opacity={tokenOpacity}>
        <circle cx={tokenX} cy={62} r={haloR()} fill={accent} opacity={0.35} />
        <circle cx={tokenX} cy={62} r={5} fill="#FFFFFF" />
        <circle cx={tokenX} cy={62} r={2.5} fill={accent} />
      </g>
      {stationData.map((s) => {
        const active = frame >= fps * s.at;
        return (
          <g key={s.x}>
            <circle cx={s.x} cy={62} r={active ? haloR() + 4 : 24} fill={s.color} opacity={active ? 0.22 : 0.08} />
            <circle cx={s.x} cy={62} r={22} fill={active ? s.color : "#FFFFFF"} stroke={s.color} strokeWidth={2.5} />
            <text x={s.x} y={66} fontFamily={FONT_MONO} fontSize={13} fill={active ? "#FFFFFF" : s.color} textAnchor="middle" fontWeight="700">
              {s.index}
            </text>
            <text x={s.x} y={108} fontFamily={FONT_AR} fontSize={14} fill={active ? s.color : "#0F172A"} textAnchor="middle" fontWeight="700">
              {s.label}
            </text>
          </g>
        );
      })}
      <rect x={130} y={145} width={340} height={36} rx={18} fill={badgeBg} stroke={accent} strokeWidth={1.6} opacity={badgeOpacity} />
      <text x={300} y={168} fontFamily={FONT_AR} fontSize={13} fill="#0F172A" textAnchor="middle" fontWeight="700" opacity={badgeOpacity}>
        من الكلمات الأربع إلى الأصول المالية
      </text>
    </svg>
  );
};

export const Scene01CourseIntro = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("hook_excited");
  const cues = fullCues.scenes?.scene1?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const roadmapState = getCueElementState(frame, fps, duration, cues.roadmapCard || { enterSec: 0.5 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.pillarCards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 23.0 });

  const pillarCards = [
    { id: "c1", sticker: "graduation_cap", title: "الفهم قبل الحفظ", body: "ربط كل فكرة بالواقع وحل المسائل خطوة بخطوة بسهولة." },
    { id: "c2", sticker: "chart_up", title: "الأصول المالية مقابل المادية", body: "لماذا يفضل المستثمرون الأسهم والسندات على العقارات والآلات؟" },
  ];

  return (
    <V3SceneShell
      mood="hook_excited"
      lessonLabel={LESSON_LABEL}
      sectionTitle="1 · الفصل الأول: المفاهيم الأساسية"
      footerLabel={footerLabel}
      sceneNum={1}
      totalScenes={TOTAL_SCENES}
      from={from}
      duration={duration}
      totalFrames={totalFrames}
      fps={fps}
      audioFile="audio/scene1.wav"
      enterSfx="whoosh_soft"
    >
      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <HeroHeader
              badge="الحلقة الأولى · الفصل الأول"
              title="مبادئ الاستثمار: المفاهيم الأساسية"
              subtitle="رحلة الفهم العميق من جذور كل فكرة حتى التطبيق بالخطوات"
              mood="hook_excited"
              accent={palette.accent}
              badgeBg={palette.badgeBg}
            />
          </div>
          <AnimatedSticker name="rocket" size={44} loop={false} delay={5} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={roadmapState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="10px 12px" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <FourConceptsRoadmapSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 12 }}>
        {pillarCards.map((card, idx) => {
          const state = cardStates[idx];
          return (
            <CueMotionBox key={card.id} state={state} style={{ marginTop: 0 }}>
              <SurfaceCard borderAccent={state?.isActive ? palette.accent : "#CBD5E1"} bg="#FFFFFF" padding="14px 16px" style={{ display: "flex", alignItems: "center", gap: 10, direction: "rtl", height: "100%", minHeight: 118, boxSizing: "border-box" }}>
                <AnimatedSticker name={card.sticker} size={30} loop={false} delay={2} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: FONT_AR, fontSize: 14.8, fontWeight: 800, color: "#0F172A" }}>{card.title}</div>
                  <div style={{ fontFamily: FONT_AR, fontSize: 13, color: "#475569", marginTop: 4, lineHeight: 1.52 }}>{card.body}</div>
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}
      </div>

      <CueCalloutBanner
        state={calloutState}
        icon="🎯"
        title="أربع كلمات هي أساس علم المال: الدخل · الاستهلاك · الادخار · الاستثمار"
        pill={<CalmBadge label="الحلقة 1" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 12 }}
      />
    </V3SceneShell>
  );
};

const IncomeSankeyCurveSvg = ({ frame, fps, accent }) => {
  const topProgress = interpolate(frame, [fps * 10.5, fps * 14], [0, 1], CLAMP);
  const bottomProgress = interpolate(frame, [fps * 40, fps * 44], [0, 1], CLAMP);
  const curveProgress = interpolate(frame, [fps * 23, fps * 33], [0, 1], CLAMP);
  const curveTokenT = interpolate(frame, [fps * 27.5, fps * 33], [0, 1], CLAMP);

  const tt = topProgress;
  const topDotX = (1 - tt) * (1 - tt) * 488 + 2 * (1 - tt) * tt * 464 + tt * tt * 438;
  const topDotY = (1 - tt) * (1 - tt) * 92 + 2 * (1 - tt) * tt * 65 + tt * tt * 65;

  const bt = bottomProgress;
  const bottomDotX = (1 - bt) * (1 - bt) * 488 + 2 * (1 - bt) * bt * 464 + bt * bt * 438;
  const bottomDotY = (1 - bt) * (1 - bt) * 116 + 2 * (1 - bt) * bt * 143 + bt * bt * 143;

  const ct = curveTokenT;
  const curveTokenX = (1 - ct) * (1 - ct) * 48 + 2 * (1 - ct) * ct * 140 + ct * ct * 258;
  const curveTokenY = (1 - ct) * (1 - ct) * 158 + 2 * (1 - ct) * ct * 82 + ct * ct * 76;

  return (
    <svg viewBox="0 0 600 205" width="100%" height={236} style={{ display: "block", direction: "ltr" }}>
      <rect x={1} y={1} width={598} height={203} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <line x1={296} y1={14} x2={296} y2={192} stroke="#CBD5E1" strokeWidth={1.5} strokeDasharray="6 4" />

      <text x={148} y={24} fontFamily={FONT_AR} fontSize={13} fill="#334155" textAnchor="middle" fontWeight="700">نمو الاستهلاك يتباطأ</text>
      <text x={448} y={24} fontFamily={FONT_AR} fontSize={13} fill="#334155" textAnchor="middle" fontWeight="700">توزيع الدخل والإنفاق</text>

      <g>
        <circle cx={522} cy={104} r={34} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
        <text x={522} y={98} fontFamily={FONT_AR} fontSize={13.5} fill="#0F172A" textAnchor="middle" fontWeight="700">الدخل</text>
        <text x={522} y={118} fontFamily={FONT_MONO} fontSize={13} fill="#0F172A" textAnchor="middle" fontWeight="700">10,000</text>
      </g>

      <path d="M 488 92 Q 464 65 438 65" stroke="#0284C7" strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - topProgress)} fill="none" />
      <path d="M 488 116 Q 464 143 438 143" stroke="#059669" strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - bottomProgress)} fill="none" />

      <rect x={318} y={42} width={120} height={46} rx={10} fill="#EFF6FF" stroke="#0284C7" strokeWidth={2} opacity={topProgress} />
      <text x={378} y={61} fontFamily={FONT_AR} fontSize={13} fill="#0F172A" textAnchor="middle" fontWeight="700" opacity={topProgress}>الاستهلاك</text>
      <text x={378} y={78} fontFamily={FONT_MONO} fontSize={13} fill="#0284C7" textAnchor="middle" fontWeight="700" opacity={topProgress}>7,000</text>

      <rect x={318} y={120} width={120} height={46} rx={10} fill="#D1FAE5" stroke="#059669" strokeWidth={2} opacity={bottomProgress} />
      <text x={378} y={139} fontFamily={FONT_AR} fontSize={13} fill="#0F172A" textAnchor="middle" fontWeight="700" opacity={bottomProgress}>فائض الدخل</text>
      <text x={378} y={156} fontFamily={FONT_MONO} fontSize={13} fill="#059669" textAnchor="middle" fontWeight="700" opacity={bottomProgress}>3,000</text>

      <circle cx={topDotX} cy={topDotY} r={4.5} fill="#0284C7" opacity={topProgress > 0.04 ? 1 : 0} />
      <circle cx={bottomDotX} cy={bottomDotY} r={4.5} fill="#059669" opacity={bottomProgress > 0.04 ? 1 : 0} />

      <line x1={38} y1={168} x2={268} y2={168} stroke="#94A3B8" strokeWidth={1.5} />
      <line x1={38} y1={46} x2={38} y2={168} stroke="#94A3B8" strokeWidth={1.5} />
      <path d="M 48 158 Q 140 82 258 76" stroke="#0284C7" strokeWidth={3} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - curveProgress)} fill="none" />
      <text x={54} y={184} fontFamily={FONT_MONO} fontSize={11.5} fill="#0F172A" textAnchor="middle">10,000</text>
      <text x={250} y={184} fontFamily={FONT_MONO} fontSize={11.5} fill="#0F172A" textAnchor="middle">50,000</text>
      <circle cx={curveTokenX} cy={curveTokenY} r={5} fill="#0284C7" opacity={curveProgress > 0.04 ? 1 : 0} />
    </svg>
  );
};

export const Scene02IncomeSurplus = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes?.scene2?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.sankeyCurveCard || { enterSec: 0.5 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 24.0 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.formulaCards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 57.0 });

  const whiteboardRows = [
    { enterSec: 35.5, content: "1. القانون: فائض الدخل = الدخل − إجمالي النفقات والالتزامات" },
    { enterSec: 43.0, content: <>2. التطبيق: <Ltr>10,000</Ltr> − <Ltr>7,000</Ltr> = <Ltr>3,000</Ltr> جنيه فائض دخل</> },
    { enterSec: 52.5, content: "3. معادلة الأساس: الدخل = الاستهلاك + الادخار + الاستثمار" },
  ];

  const formulaCards = [
    { id: "surplus", sticker: "coin", title: "الدخل وفائض الدخل", body: "الفائض هو ما يتبقى بعد خصم النفقات، ومنه يبدأ الادخار والاستثمار." },
    { id: "baseEq", sticker: "lightbulb", title: "سرعة نمو الاستهلاك", body: <>عند زيادة الدخل إلى <Ltr>50,000</Ltr> جنيه لا يزيد الطعام <Ltr>5</Ltr> أضعاف، بل يهدأ الاستهلاك.</> },
  ];

  return (
    <V3SceneShell
      mood="concept_thinking"
      lessonLabel={LESSON_LABEL}
      sectionTitle="2 · الدخل والاستهلاك وفائض الدخل"
      footerLabel={footerLabel}
      sceneNum={2}
      totalScenes={TOTAL_SCENES}
      from={from}
      duration={duration}
      totalFrames={totalFrames}
      fps={fps}
      audioFile="audio/scene2.wav"
      enterSfx="whoosh_soft"
    >
      <CueMotionBox state={headerState}>
        <HeroHeader badge="المفاهيم والحسابات" title="الدخل والاستهلاك وفائض الدخل" subtitle={null} mood="concept_thinking" accent={palette.accent} badgeBg={palette.badgeBg} />
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="10px 12px">
          <IncomeSankeyCurveSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <CueMotionBox state={wbState} style={{ marginTop: 10 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="10px 14px" style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          {whiteboardRows.map((row) => {
            const rowOp = interpolate(frame, [row.enterSec * fps - 8, row.enterSec * fps + 12], [0.28, 1], CLAMP);
            const isRowActive = frame >= row.enterSec * fps;
            return (
              <div
                key={row.enterSec}
                style={{
                  padding: "5px 10px",
                  borderRadius: 9,
                  background: isRowActive ? "#F0F9FF" : "#F8FAFC",
                  border: isRowActive ? "1px solid #BAE6FD" : "1px solid #E2E8F0",
                  opacity: rowOp,
                  fontFamily: FONT_AR,
                  fontSize: 13.5,
                  fontWeight: isRowActive ? 700 : 600,
                  color: "#0F172A",
                  lineHeight: 1.48,
                  direction: "rtl",
                }}
              >
                {row.content}
              </div>
            );
          })}
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 }}>
        {formulaCards.map((card, idx) => {
          const state = cardStates[idx];
          return (
            <CueMotionBox key={card.id} state={state} style={{ marginTop: 0 }}>
              <SurfaceCard borderAccent={state?.isActive ? palette.accent : "#CBD5E1"} bg="#FFFFFF" padding="12px 14px" style={{ display: "flex", alignItems: "center", gap: 10, direction: "rtl", height: "100%", minHeight: 96, boxSizing: "border-box" }}>
                <AnimatedSticker name={card.sticker} size={26} loop={false} delay={2} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 800, color: "#0F172A" }}>{card.title}</div>
                  <div style={{ fontFamily: FONT_AR, fontSize: 12, color: "#475569", marginTop: 3, direction: "rtl" }}>{card.body}</div>
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}
      </div>

      <CueCalloutBanner
        state={calloutState}
        icon="⚠️"
        title="تريكة الامتحان: العلاقة طردية لكن الاستهلاك لا يزيد بنفس سرعة الدخل"
        pill={<CalmBadge label="صح وخطأ" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 10 }}
      />
    </V3SceneShell>
  );
};
