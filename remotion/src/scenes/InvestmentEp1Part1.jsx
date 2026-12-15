import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import fullCues from "../cues/investment_ep1_full_cues.json";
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

const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 1";
const TOTAL_SCENES = 6;
const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };

const SCENE1_SVG_H = 212;
const SCENE2_SVG_H = 182;

const IntroRoadmapSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 14, fps * 56], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 14, fps * 56], [492, 108], CLAMP);

  const stations = [
    { x: 500, y: 74, label: "الدخل" },
    { x: 366, y: 74, label: "الاستهلاك" },
    { x: 234, y: 74, label: "الادخار" },
    { x: 100, y: 74, label: "الاستثمار" },
  ];

  const steps = [
    { x: 512, label: "أولاً فهم الفكرة" },
    { x: 372, label: "ثانياً القانون" },
    { x: 232, label: "ثالثاً حل المسائل" },
    { x: 92, label: "رابعاً التريكات" },
  ];

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE1_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        المسار المالي من الدخل إلى الاستثمار
      </text>

      <path d="M 500 74 L 100 74" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 500 74 L 100 74" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />

      {stations.map((s, i) => {
        const ringProg = Math.min(1, Math.max(0, (drawProg - i * 0.22) / 0.22));
        return (
          <g key={s.label}>
            <circle cx={s.x} cy={s.y} r={21} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={2.5} />
            <circle cx={s.x} cy={s.y} r={21} fill="none" stroke={accent} strokeWidth={2.5} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - ringProg)} />
            <text x={s.x} y={s.y + 34} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">{s.label}</text>
          </g>
        );
      })}

      <circle cx={tokenX} cy={44} r={5.5} fill={accent} />

      <text x={300} y={132} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#334155" textAnchor="middle">
        منهجية الدورة: فهم الفكرة ← القانون ← حل المسائل ← تريكات الامتحان
      </text>

      {steps.map((s, i) => {
        const stepProg = Math.min(1, Math.max(0, (drawProg - i * 0.22) / 0.22));
        const stepOpacity = interpolate(frame, [fps * (14 + i * 10), fps * (14 + i * 10 + 8)], [0, 1], CLAMP);
        const badgeW = interpolate(frame, [fps * (14 + i * 10), fps * (14 + i * 10 + 8)], [0, 124], CLAMP);
        return (
          <g key={s.label} opacity={stepOpacity}>
            <rect x={s.x - 62} y={146} width={badgeW} height={24} rx={12} fill="#FFFFFF" stroke={accent} strokeWidth={1.5} />
            <text x={s.x} y={162} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle">{s.label}</text>
            {i < 3 && (
              <line x1={s.x - 65} y1={158} x2={s.x - 75} y2={158} stroke={accent} strokeWidth={2.5} opacity={stepProg} />
            )}
          </g>
        );
      })}
    </svg>
  );
};

const IncomeSurplusSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 15, fps * 85], [0, 1], CLAMP);
  const consFlowX = interpolate(frame, [fps * 15, fps * 85], [440, 358], CLAMP);
  const consFlowProg = interpolate(frame, [fps * 15, fps * 85], [0, 1], CLAMP);
  const surFlowX = interpolate(frame, [fps * 15, fps * 85], [244, 162], CLAMP);
  const surFlowProg = interpolate(frame, [fps * 15, fps * 85], [0, 1], CLAMP);
  const curveProg = interpolate(frame, [fps * 15, fps * 85], [0, 1], CLAMP);
  const traceX = interpolate(frame, [fps * 15, fps * 85], [76, 524], CLAMP);
  const traceY = interpolate(frame, [fps * 15, fps * 85], [148, 108], CLAMP);
  const gaugeW = interpolate(frame, [fps * 15, fps * 85], [0, 200], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE2_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={22} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        تقسيم الدخل إلى استهلاك وفائض
      </text>

      {/* Income pill */}
      <rect x={446} y={36} width={114} height={42} rx={12} fill="#FFFFFF" stroke={accent} strokeWidth={2.2} />
      <text x={503} y={53} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">الدخل</text>
      <text x={503} y={70} fontFamily={FONT_MONO} fontSize={12} fontWeight="800" fill={accent} textAnchor="middle">10,000</text>

      <path d="M 446 57 L 354 57" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 446 57 L 354 57" stroke="#0284C7" strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <circle cx={consFlowX} cy={57} r={5} fill="#0284C7" opacity={consFlowProg} />

      {/* Consumption pill */}
      <rect x={244} y={36} width={110} height={42} rx={12} fill={badgeBg} stroke="#0284C7" strokeWidth={2.2} />
      <text x={299} y={53} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0284C7" textAnchor="middle">الاستهلاك</text>
      <text x={299} y={70} fontFamily={FONT_MONO} fontSize={12} fontWeight="800" fill="#0284C7" textAnchor="middle">7,000</text>

      <path d="M 244 57 L 154 57" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 244 57 L 154 57" stroke="#059669" strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <circle cx={surFlowX} cy={57} r={5} fill="#059669" opacity={surFlowProg} />

      {/* Surplus pill */}
      <rect x={40} y={36} width={114} height={42} rx={12} fill="#ECFDF5" stroke="#059669" strokeWidth={2.2} />
      <text x={97} y={53} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#059669" textAnchor="middle">فائض الدخل</text>
      <text x={97} y={70} fontFamily={FONT_MONO} fontSize={12} fontWeight="800" fill="#059669" textAnchor="middle">3,000</text>

      {/* Bottom consumption slowdown curve */}
      <line x1={70} y1={154} x2={530} y2={154} stroke="#CBD5E1" strokeWidth={2} />
      <text x={70} y={168} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#334155" textAnchor="start">10,000</text>
      <text x={530} y={168} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#334155" textAnchor="end">50,000</text>

      <path d="M 70 148 Q 270 110 530 108" stroke="#CBD5E1" strokeWidth={3} fill="none" />
      <path d="M 70 148 Q 270 110 530 108" stroke={accent} strokeWidth={3} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - curveProg)} fill="none" />
      <circle cx={traceX} cy={traceY} r={5} fill={accent} />

      <rect x={200} y={164} width={200} height={8} rx={4} fill="#E2E8F0" />
      <rect x={200} y={164} width={gaugeW} height={8} rx={4} fill={accent} />

      <text x={300} y={190} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#334155" textAnchor="middle">
        نمو الاستهلاك يتباطأ عند الدخل المرتفع ويزيد الادخار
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
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 48.07 });

  const cards = [
    { id: "c1", sticker: "graduation_cap", title: "الفهم لا الحفظ", body: "ربط الفكرة بالواقع وحل المسائل رقماً برقماً حتى التفسير." },
    { id: "c2", sticker: "brain", title: "منهجية الأربع خطوات", body: "فكرة بسيطة → قانون لفظي وبالرموز → حل سكاشن → تريكات الامتحان." },
    { id: "c3", sticker: "coin", title: "ركائز علم المال الأربع", body: "الدخل والاستهلاك والادخار والاستثمار كبوابة لكل الفصول." },
    { id: "c4", sticker: "chart_up", title: "من الأساس للتطبيق", body: "أساس ضروري قبل أذون الخزانة وتقييم الأسهم والسندات." },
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
            <HeroHeader badge="الحلقة الأولى · مبادئ الاستثمار" title="المفاهيم الأساسية الأربعة في علم المال" subtitle={"نبدأ من الجذور الحقيقية بالفهم والتطبيق لا بالحفظ المؤقت"} mood="hook_excited" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="rocket" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <IntroRoadmapSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 8 }}>
        {cards.map((card, idx) => {
          const state = cardStates[idx] || { opacity: 1, scale: 1, translateY: 0, isActive: false };
          return (
            <CueMotionBox key={card.id} state={state} style={{ marginTop: 0 }}>
              <SurfaceCard borderAccent={state.isActive ? palette.accent : "#CBD5E1"} bg="#FFFFFF" padding="9px 11px" style={{ display: "flex", alignItems: "center", gap: 8, direction: "rtl", height: "100%", minHeight: 74, boxSizing: "border-box" }}>
                <AnimatedSticker name={card.sticker} size={24} loop={false} delay={2} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: FONT_AR, fontSize: 13, fontWeight: 800, color: "#0F172A" }}>{card.title}</div>
                  <div style={{ fontFamily: FONT_AR, fontSize: 11.6, color: "#475569", marginTop: 2, lineHeight: 1.38 }}>{card.body}</div>
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}
      </div>

      <CueCalloutBanner
        state={calloutState}
        icon="⚠️"
        title="نبدأ بالفهم العميق لبناء ركائز الدخل والاستهلاك والادخار والاستثمار"
        pill={<CalmBadge label="ركائز 4" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

export const Scene02IncomeSurplus = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes?.scene2?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 15.99 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 70.8 });

  const whiteboardRows = [
    { enterSec: 20.55, content: "أولاً: معادلة الأساس: الدخل يساوي الاستهلاك زائد الادخار زائد الاستثمار، وتُختصر أحياناً بأن الدخل يساوي الاستهلاك زائد الادخار" },
    { enterSec: 51.39, content: "ثانياً: فائض الدخل يساوي الدخل ناقص إجمالي النفقات والالتزامات" },
    { enterSec: 77.65, content: <>ثالثاً: التطبيق العددي: <Ltr>10,000 − 7,000 = 3,000</Ltr> جنيه فائض</> },
  ];

  const cards = [
    { id: "c1", sticker: "coin", title: "تعريف الدخل", body: "كل الموارد والنقود خلال فترة محددة من عمل أو تجارة أو عوائد." },
    { id: "c2", sticker: "balance_scale", title: "سلوك الاستهلاك", body: <>يرتفع طردياً مع الدخل، لكنه يتباطأ عند القفز من <Ltr>10,000</Ltr> إلى <Ltr>50,000</Ltr> جنيه.</> },
    { id: "c3", sticker: "chart_up", title: "أهمية الفائض", body: <>مبلغ <Ltr>3,000</Ltr> جنيه المتبقي هو نقطة انطلاق الادخار والاستثمار.</> },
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
        <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <HeroHeader badge="المفاهيم والمعادلات" title="الدخل والاستهلاك وفائض الدخل" subtitle={null} mood="concept_thinking" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="coin" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <IncomeSurplusSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <CueMotionBox state={wbState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 12px" style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          {whiteboardRows.map((row) => {
            const rowOp = interpolate(frame, [row.enterSec * fps - 6, row.enterSec * fps + 10], [0.22, 1], CLAMP);
            return (
              <div key={row.enterSec} style={{ padding: "4px 8px", borderRadius: 8, background: "#F8FAFC", border: "1px solid #E2E8F0", opacity: rowOp, fontFamily: FONT_AR, fontSize: 12.2, fontWeight: 700, color: "#0F172A", direction: "rtl" }}>
                {row.content}
              </div>
            );
          })}
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 8 }}>
        {cards.map((card, idx) => {
          const state = cardStates[idx] || { opacity: 1, scale: 1, translateY: 0, isActive: false };
          return (
            <CueMotionBox key={card.id} state={state} style={{ marginTop: 0 }}>
              <SurfaceCard borderAccent={state.isActive ? palette.accent : "#CBD5E1"} bg="#FFFFFF" padding="9px 11px" style={{ display: "flex", alignItems: "center", gap: 8, direction: "rtl", height: "100%", minHeight: 74, boxSizing: "border-box" }}>
                <AnimatedSticker name={card.sticker} size={24} loop={false} delay={2} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: FONT_AR, fontSize: 13, fontWeight: 800, color: "#0F172A" }}>{card.title}</div>
                  <div style={{ fontFamily: FONT_AR, fontSize: 11.6, color: "#475569", marginTop: 2, lineHeight: 1.38 }}>{card.body}</div>
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}
      </div>

      <CueCalloutBanner
        state={calloutState}
        icon="⚠️"
        title="العلاقة بين الدخل والاستهلاك طردية لكن الاستهلاك لا يزيد بنفس سرعة الدخل"
        pill={<CalmBadge label="تريكة امتحان" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
