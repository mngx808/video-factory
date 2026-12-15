import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import fullCues from "../cues/investment_ep5_full_cues.json";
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

const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 5";
const TOTAL_SCENES = 8;
const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };

const BondSplitSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 18], [0, 1], CLAMP);
  const pulseAlpha = interpolate(frame, [fps * 2, fps * 20], [0, 1], CLAMP);
  const ind1 = interpolate(frame, [fps * 45, fps * 52], [0, 1], CLAMP);
  const ind2 = interpolate(frame, [fps * 78, fps * 85], [0, 1], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={212} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        وصية المذكرة وأساسيات تقييم السندات
      </text>

      <rect x={30} y={46} width={260} height={78} rx={10} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={160} y={66} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        القيمة الاسمية
      </text>
      <text x={160} y={84} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#059669" textAnchor="middle">
        ثابتة على الصك
      </text>
      <text x={160} y={104} fontFamily={FONT_AR} fontSize={10.5} fill="#334155" textAnchor="middle">
        لحساب الكوبون ورد الأصل
      </text>

      <rect x={310} y={46} width={260} height={78} rx={10} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={440} y={66} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        السعر السوقي
      </text>
      <text x={440} y={84} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#DC2626" textAnchor="middle">
        يتغير بالبورصة
      </text>
      <text x={440} y={104} fontFamily={FONT_AR} fontSize={10.5} fill="#334155" textAnchor="middle">
        صعوداً وهبوطاً اليوم
      </text>

      <path d="M 290 85 L 310 85" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 290 85 L 310 85" stroke="#FBBF24" strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <circle cx={300} cy={85} r={10} fill="#FFFFFF" stroke="#FBBF24" strokeWidth={2} opacity={pulseAlpha} />

      <rect x={30} y={142} width={260} height={44} rx={8} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth={1.5} opacity={ind1} />
      <text x={160} y={158} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#0F172A" textAnchor="middle" opacity={ind1}>
        العائد الجاري
      </text>
      <text x={160} y={175} fontFamily={FONT_AR} fontSize={10} fill="#334155" textAnchor="middle" opacity={ind1}>
        الكوبون ÷ السعر السوقي
      </text>

      <rect x={310} y={142} width={260} height={44} rx={8} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth={1.5} opacity={ind2} />
      <text x={440} y={158} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#0F172A" textAnchor="middle" opacity={ind2}>
        العائد حتى الاستحقاق
      </text>
      <text x={440} y={175} fontFamily={FONT_AR} fontSize={10} fill="#334155" textAnchor="middle" opacity={ind2}>
        سبع مسائل كاملة
      </text>
    </svg>
  );
};

export const Scene01BondFoundations = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("hook_excited");
  const cues = fullCues.scenes?.scene1?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 40.0 });

  const cards = [
    {
      id: "c1",
      sticker: "graduation_cap",
      title: "الوصية الذهبية بالأوراق",
      body: "اكتب القانون الأساسي بالكلام والرموز أولاً قبل التعويض بالأرقام لضمان الدرجة كاملة.",
    },
    {
      id: "c2",
      sticker: "balance_scale",
      title: "القيمة الاسمية مقابل السوقية",
      body: "الاسمية تُحسب عليها الفائدة وتُرد بالاستحقاق؛ والسوقية هي ثمن الشراء أو البيع اليوم في البورصة.",
    },
  ];

  return (
    <V3SceneShell
      mood="hook_excited"
      lessonLabel={LESSON_LABEL}
      sectionTitle="1 · وصية المذكرة وأساسيات السند"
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
            <HeroHeader badge="الحلقة الخامسة · الفصل الخامس" title="أساسيات السندات ووصية الدرجة الكاملة" subtitle={null} mood="hook_excited" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="books" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <BondSplitSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        title="الفائدة تُحسب دائماً من القيمة الاسمية، واكتب القانون لفظاً ورمزاً قبل أي رقم"
        pill={<CalmBadge label="وصية المذكرة" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

const CurrentYieldSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 18], [0, 1], CLAMP);
  const pulseAlpha = interpolate(frame, [fps * 2, fps * 20], [0, 1], CLAMP);
  const ex1 = interpolate(frame, [fps * 15, fps * 22], [0, 1], CLAMP);
  const ex2Hi = interpolate(frame, [fps * 40, fps * 47], [0, 1], CLAMP);
  const ex2Low = interpolate(frame, [fps * 65, fps * 72], [0, 1], CLAMP);
  const ex3Hi = interpolate(frame, [fps * 65, fps * 72], [0, 1], CLAMP);
  const ex3Low = interpolate(frame, [fps * 80, fps * 87], [0, 1], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={182} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        العائد السنوي الجاري والعلاقة العكسية
      </text>

      <rect x={30} y={46} width={260} height={78} rx={10} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={160} y={66} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        الكوبون الثابت
      </text>
      <text x={160} y={84} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#059669" textAnchor="middle">
        ثابت من القيمة الاسمية
      </text>
      <text x={160} y={104} fontFamily={FONT_AR} fontSize={10.5} fill="#334155" textAnchor="middle">
        ممنوع من السوق
      </text>

      <rect x={310} y={46} width={260} height={78} rx={10} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={440} y={66} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        السعر السوقي
      </text>
      <text x={440} y={84} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#DC2626" textAnchor="middle">
        يتغير صعوداً وهبوطاً
      </text>
      <text x={440} y={104} fontFamily={FONT_AR} fontSize={10.5} fill="#334155" textAnchor="middle">
        اللحظي في البورصة
      </text>

      <path d="M 290 85 L 310 85" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 290 85 L 310 85" stroke="#FBBF24" strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <circle cx={300} cy={85} r={10} fill="#FFFFFF" stroke="#FBBF24" strokeWidth={2} opacity={pulseAlpha} />

      <rect x={20} y={134} width={174} height={54} rx={8} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth={1.5} opacity={ex1} />
      <text x={107} y={152} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle" opacity={ex1}>
        التمرين الأول
      </text>
      <text x={107} y={173} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#059669" textAnchor="middle" opacity={ex1}>
        13 ÷ 100 = 13%
      </text>

      <rect x={208} y={134} width={184} height={54} rx={8} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth={1.5} opacity={ex2Hi} />
      <text x={300} y={150} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle" opacity={ex2Hi}>
        التمرين الثاني
      </text>
      <text x={300} y={166} fontFamily={FONT_MONO} fontSize={10.5} fontWeight="700" fill="#059669" textAnchor="middle" opacity={ex2Hi}>
        @120 → 12.5%
      </text>
      <text x={300} y={182} fontFamily={FONT_MONO} fontSize={10.5} fontWeight="700" fill="#DC2626" textAnchor="middle" opacity={ex2Low}>
        @80 → 18.75%
      </text>

      <rect x={406} y={134} width={174} height={54} rx={8} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth={1.5} opacity={ex3Hi} />
      <text x={493} y={150} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle" opacity={ex3Hi}>
        التمرين الثالث
      </text>
      <text x={493} y={166} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#059669" textAnchor="middle" opacity={ex3Hi}>
        @2,500 → 12.8%
      </text>
      <text x={493} y={182} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#DC2626" textAnchor="middle" opacity={ex3Low}>
        @1,800 → 17.78%
      </text>
    </svg>
  );
};

export const Scene02CurrentYield = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes?.scene2?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 14.48 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 64.14 });

  const whiteboardRows = [
    { enterSec: 14.48, content: <>القانون: الفوائد <Ltr>=</Ltr> الاسمية <Ltr>×</Ltr> المعدل (ممنوع من السوق!) | العائد الجاري <Ltr>=</Ltr> الفوائد <Ltr>÷</Ltr> السعر السوقي</> },
    { enterSec: 35.17, content: <>تمرين 1 (فوائد <Ltr>13</Ltr>، سوق <Ltr>100</Ltr>): <Ltr>13 ÷ 100 = 13%</Ltr></> },
    { enterSec: 53.79, content: <>تمرين 2 (اسمية <Ltr>100 × 15% = 15</Ltr>): عند <Ltr>120 → 12.5%</Ltr> | عند <Ltr>80 → 18.75%</Ltr></> },
    { enterSec: 74.48, content: <>تمرين 3 (اسمية <Ltr>2,000 × 16% = 320</Ltr>): عند <Ltr>2,500 → 12.8%</Ltr> | عند <Ltr>1,800 → 17.78%</Ltr></> },
  ];

  const cards = [
    {
      id: "c1",
      sticker: "locked",
      title: "ممنوع حساب الكوبون من السوق",
      body: "الفائدة السنوية تأتي حصراً بضرب القيمة الاسمية في معدل الفائدة السنوي.",
    },
    {
      id: "c2",
      sticker: "chart_down",
      title: "إثبات العلاقة العكسية",
      body: <>كلما ارتفع السعر السوقي (<Ltr>120</Ltr> أو <Ltr>2,500</Ltr>) انخفض العائد الجاري فوراً (<Ltr>12.5%</Ltr> و<Ltr>12.8%</Ltr>).</>,
    },
    {
      id: "c3",
      sticker: "chart_up",
      title: "قفزة العائد عند الخصم",
      body: <>هبوط السعر السوقي (<Ltr>80</Ltr> أو <Ltr>1,800</Ltr>) يرفع العائد الجاري إلى <Ltr>18.75%</Ltr> و<Ltr>17.78%</Ltr>.</>,
    },
  ];

  return (
    <V3SceneShell
      mood="concept_thinking"
      lessonLabel={LESSON_LABEL}
      sectionTitle="2 · العائد السنوي الجاري (3 تمارين)"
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
            <HeroHeader badge="المؤشر الأول للسندات" title="العائد السنوي الجاري وإثبات العلاقة العكسية" subtitle={null} mood="concept_thinking" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="chart_down" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <CurrentYieldSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        title="كلما ارتفع سعر السند في السوق انخفض العائد الجاري، والفائدة دائماً من الاسمية"
        pill={<CalmBadge label="3 تمارين" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
