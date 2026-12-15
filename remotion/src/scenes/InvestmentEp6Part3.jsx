import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import fullCues from "../cues/investment_ep6_full_cues.json";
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

const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 6";
const TOTAL_SCENES = 8;
const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };

const SCENE_SVG_H = 212;
const SCENE_SVG_H_WB = 182;

const BondSeesawSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 22], [0, 1], CLAMP);
  const leftY = interpolate(frame, [fps * 2, fps * 20], [110, 150], CLAMP);
  const rightY = interpolate(frame, [fps * 2, fps * 20], [150, 110], CLAMP);
  const tokenX = interpolate(frame, [fps * 3, fps * 24], [120, 480], CLAMP);
  const barW = interpolate(frame, [fps * 5, fps * 30], [0, 220], CLAMP);
  const dcfProg = interpolate(frame, [fps * 10, fps * 28], [0, 1], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        مخاطر سعر الفائدة والخصم
      </text>
      <line x1={120} y1={130} x2={480} y2={130} stroke="#CBD5E1" strokeWidth={6} />
      <line x1={120} y1={130} x2={480} y2={130} stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <rect x={80} y={leftY} width={80} height={40} rx={8} fill="#DC2626" stroke="#B91C1C" strokeWidth={2} />
      <text x={120} y={leftY + 14} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#FFFFFF" textAnchor="middle">
        السند القديم
      </text>
      <text x={120} y={leftY + 28} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#FFFFFF" textAnchor="middle">
        10%
      </text>
      <rect x={440} y={rightY} width={80} height={40} rx={8} fill="#059669" stroke="#047857" strokeWidth={2} />
      <text x={480} y={rightY + 14} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#FFFFFF" textAnchor="middle">
        فائدة السوق
      </text>
      <text x={480} y={rightY + 28} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#FFFFFF" textAnchor="middle">
        12%
      </text>
      <circle cx={tokenX} cy={130} r={7} fill={accent} />
      <rect x={210} y={136} width={220} height={10} rx={5} fill="#E2E8F0" />
      <rect x={210} y={136} width={barW} height={10} rx={5} fill={accent} />
      <text x={300} y={166} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#334155" textAnchor="middle">
        علاقة عكسية بين الفائدة وسعر السند
      </text>
      <line x1={500} y1={100} x2={500} y2={160} stroke="#CBD5E1" strokeWidth={2} strokeDasharray="6 4" />
      <circle cx={500} cy={100} r={5} fill={accent} />
      <text x={500} y={90} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="middle">
        السنوات
      </text>
      <text x={500} y={170} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="middle">
        المتبقية
      </text>
      <path d="M 500 100 Q 540 100 540 120" stroke={accent} strokeWidth={2} fill="none" strokeDasharray="20" strokeDashoffset={20 * (1 - dcfProg)} />
      <circle cx={540} cy={120} r={5} fill={accent} />
      <text x={540} y={110} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="middle">
        الكوبون
      </text>
      <text x={540} y={130} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="middle">
        1/(1+r)^t
      </text>
      <path d="M 540 120 Q 580 120 580 150" stroke={accent} strokeWidth={2} fill="none" strokeDasharray="20" strokeDashoffset={20 * (1 - dcfProg)} />
      <circle cx={580} cy={150} r={5} fill={accent} />
      <text x={580} y={140} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="middle">
        الاسمية
      </text>
      <text x={580} y={160} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="middle">
        1/(1+r)^n
      </text>
      <rect x={420} y={176} width={160} height={14} rx={4} fill={badgeBg} stroke={accent} strokeWidth={1} />
      <text x={500} y={188} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="middle">
        السعر العادل
      </text>
    </svg>
  );
};

const FractionWaterfallSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 22], [0, 1], CLAMP);
  const bar1W = interpolate(frame, [fps * 3, fps * 12], [0, 89], CLAMP);
  const bar2W = interpolate(frame, [fps * 8, fps * 17], [0, 80], CLAMP);
  const bar3W = interpolate(frame, [fps * 13, fps * 22], [0, 71], CLAMP);
  const bar4W = interpolate(frame, [fps * 18, fps * 27], [0, 320], CLAMP);
  const meterW = interpolate(frame, [fps * 18, fps * 27], [0, 360], CLAMP);
  const tokenX = interpolate(frame, [fps * 4, fps * 26], [520, 80], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H_WB} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={21} fontFamily={FONT_AR} fontSize={12.5} fontWeight="700" fill="#0F172A" textAnchor="middle">
        التقييم كسراً بكسر
      </text>
      <text x={290} y={37} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill={accent} textAnchor="end">
        95.20
      </text>
      <text x={298} y={37} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#0F172A" textAnchor="start">
        جنيه
      </text>
      <circle cx={tokenX} cy={52} r={5} fill={accent} />

      <rect x={60} y={66} width={bar1W} height={14} rx={4} fill="#0284C7" />
      <text x={60 + bar1W / 2} y={76} fontFamily={FONT_MONO} fontSize={10.5} fontWeight="700" fill="#FFFFFF" textAnchor="middle">
        8.93
      </text>
      <rect x={60} y={85} width={bar2W} height={14} rx={4} fill="#0284C7" />
      <text x={60 + bar2W / 2} y={95} fontFamily={FONT_MONO} fontSize={10.5} fontWeight="700" fill="#FFFFFF" textAnchor="middle">
        7.97
      </text>
      <rect x={60} y={104} width={bar3W} height={14} rx={4} fill="#0284C7" />
      <text x={60 + bar3W / 2} y={114} fontFamily={FONT_MONO} fontSize={10.5} fontWeight="700" fill="#FFFFFF" textAnchor="middle">
        7.12
      </text>
      <rect x={60} y={123} width={bar4W} height={14} rx={4} fill="#059669" />
      <text x={60 + bar4W / 2} y={133} fontFamily={FONT_MONO} fontSize={10.5} fontWeight="700" fill="#FFFFFF" textAnchor="middle">
        71.18
      </text>

      <text x={480} y={84} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#334155" textAnchor="middle">
        المجموع النهائي
      </text>
      <text x={480} y={102} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill="#059669" textAnchor="middle">
        95.20 ≈ 95
      </text>
      <text x={480} y={120} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#DC2626" textAnchor="middle">
        أقل من المئة
      </text>

      <rect x={120} y={162} width={360} height={8} rx={4} fill="#E2E8F0" />
      <rect x={120} y={162} width={meterW} height={8} rx={4} fill={accent} />
      <text x={300} y={188} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#334155" textAnchor="middle">
        تطبيق كسراً بكسر على مسألة المحاضرة والشيت
      </text>
    </svg>
  );
};

const VictoryStaircaseSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 22], [0, 1], CLAMP);
  const step1X = interpolate(frame, [fps * 2, fps * 10], [520, 480], CLAMP);
  const step2X = interpolate(frame, [fps * 5, fps * 13], [520, 360], CLAMP);
  const step3X = interpolate(frame, [fps * 8, fps * 16], [520, 240], CLAMP);
  const step4X = interpolate(frame, [fps * 11, fps * 19], [520, 120], CLAMP);
  const tokenX = interpolate(frame, [fps * 3, fps * 20], [520, 120], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        الروشتة الرباعية للإجابة
      </text>
      <rect x={step1X} y={110} width={100} height={40} rx={8} fill="#E2E8F0" stroke="#CBD5E1" strokeWidth={2} />
      <text x={step1X + 50} y={124} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#334155" textAnchor="middle">
        1
      </text>
      <text x={step1X + 50} y={138} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#334155" textAnchor="middle">
        القانون لفظياً
      </text>
      <rect x={step2X} y={130} width={100} height={40} rx={8} fill="#E2E8F0" stroke="#CBD5E1" strokeWidth={2} />
      <text x={step2X + 50} y={144} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#334155" textAnchor="middle">
        2
      </text>
      <text x={step2X + 50} y={158} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#334155" textAnchor="middle">
        القانون بالرموز
      </text>
      <rect x={step3X} y={150} width={100} height={40} rx={8} fill="#E2E8F0" stroke="#CBD5E1" strokeWidth={2} />
      <text x={step3X + 50} y={164} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#334155" textAnchor="middle">
        3
      </text>
      <text x={step3X + 50} y={178} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#334155" textAnchor="middle">
        المعطيات الوسيطة
      </text>
      <rect x={step4X} y={156} width={100} height={40} rx={8} fill={accent} stroke="#7C3AED" strokeWidth={2} />
      <text x={step4X + 50} y={170} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#FFFFFF" textAnchor="middle">
        4
      </text>
      <text x={step4X + 50} y={184} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#FFFFFF" textAnchor="middle">
        التفسير اللفظي
      </text>
      <circle cx={tokenX} cy={150} r={7} fill={accent} />
      <text x={300} y={170} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#334155" textAnchor="middle">
        تدرج الفوز حتى الخطوة الرابعة
      </text>
    </svg>
  );
};

export const Scene05InterestRateRisk = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("warning_pitfall");
  const cues = fullCues.scenes?.scene5?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 48.5 });

  const cards = [
    { id: "c1", sticker: "balance_scale", title: "آلية الهبوط الفوري للسعر", body: <>لن يشتري أحد سندك القديم الذي يعطي عشرة في المئة بينما يمكنه شراء سند جديد يعطي اثني عشر في المئة بنفس السعر، فينخفض سعره حتى يصبح عائده مجزياً للمشتري الجديد.</> },
    { id: "c2", sticker: "bar_chart", title: "معادلة خصم التدفقات النقدية", body: <>نقسم كل كوبون سنوي على واحد زائد معدل فائدة السوق مرفوعاً لأس رقم السنة من السنة الأولى للأخيرة، ونجمع القيمة المخصومة للاسمية على واحد زائد معدل فائدة السوق مرفوعاً لأس عدد السنوات الكلي.</> },
  ];

  return (
    <V3SceneShell
      mood="warning_pitfall"
      lessonLabel={LESSON_LABEL}
      sectionTitle="5 · مخاطر سعر الفائدة وخصم التدفقات"
      footerLabel={footerLabel}
      sceneNum={5}
      totalScenes={TOTAL_SCENES}
      from={from}
      duration={duration}
      totalFrames={totalFrames}
      fps={fps}
      audioFile="audio/scene5.wav"
      enterSfx="whoosh_soft"
    >
      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <HeroHeader badge="الخطر المنتظم الرابع" title="لماذا ينخفض سعر السند عند صعود فائدة السوق؟" subtitle={null} mood="warning_pitfall" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="chart_down" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <BondSeesawSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        icon=""
        title="العلاقة عكسية تماماً بين معدل فائدة السوق والقيمة السوقية الحالية للسند، والتقييم يكون بخصم التدفقات النقدية"
        pill={<CalmBadge label="DCF" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

export const Scene06InterestRateWorked = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("aha_surprised");
  const cues = fullCues.scenes?.scene6?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 16.98 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 75.22 });

  const whiteboardRows = [
    { enterSec: 16.98, content: <>المحاضرة (اسمية <Ltr>100</Ltr> × <Ltr>10% = 10</Ltr>، <Ltr>3</Ltr> سنوات، <Ltr>12%</Ltr>): س1 <Ltr>10÷1.12 = 8.93</Ltr></> },
    { enterSec: 38.82, content: <>س2 <Ltr>10÷1.12² (1.2544) = 7.97</Ltr> ثم س3 <Ltr>10÷1.12³ = 7.12</Ltr> ثم اسمية <Ltr>100÷1.12³ = 71.18</Ltr></> },
    { enterSec: 65.51, content: <>المجموع: <Ltr>8.93 + 7.97 + 7.12 + 71.18 = 95.20 ≈ 95</Ltr> جنيه (ارتفاع الفائدة خفّض القيمة العادلة من <Ltr>100</Ltr> إلى حوالي <Ltr>95</Ltr>)</> },
    { enterSec: 89.78, content: <>الشيت (اسمية <Ltr>1,400</Ltr>، كوبون <Ltr>14% = 196</Ltr>، <Ltr>6</Ltr> سنوات، <Ltr>16%</Ltr>): مجموع الكوبونات المخصومة <Ltr>721.9</Ltr> زائد الاسمية المخصومة <Ltr>574.6</Ltr> يساوي <Ltr>1,296.5</Ltr> جنيه</> },
  ];

  const cards = [
    { id: "c1", sticker: "check_mark", title: "ممنوع الاختصار في الحل", body: <>كما يطلب الدكتور: احسب كل كسر على حدة ثم اجمع الكوبونات المخصومة مع الاسمية المخصومة.</> },
    { id: "c2", sticker: "lightbulb", title: "التفسير اللفظي للمحاضرة", body: <>ارتفاع فائدة السوق إلى <Ltr>12%</Ltr> خفّض القيمة العادلة للسند من <Ltr>100</Ltr> إلى حوالي <Ltr>95</Ltr> جنيهاً.</> },
  ];

  return (
    <V3SceneShell
      mood="aha_surprised"
      lessonLabel={LESSON_LABEL}
      sectionTitle="6 · حل مسألتي سعر الفائدة كسراً بكسر"
      footerLabel={footerLabel}
      sceneNum={6}
      totalScenes={TOTAL_SCENES}
      from={from}
      duration={duration}
      totalFrames={totalFrames}
      fps={fps}
      audioFile="audio/scene6.wav"
      enterSfx="whoosh_soft"
    >
      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <HeroHeader badge="تطبيق مفصل بدون اختصار" title="مسألتا المحاضرة والشيت" subtitle={null} mood="aha_surprised" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="trophy" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <FractionWaterfallSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        icon=""
        title="احسب كل كسر منفصلاً دون اختصار ثم أضف الاسمية المخصومة، ولا تنسَ سطر التفسير"
        pill={<CalmBadge label="95.20 / 1,296.5" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

export const Scene07FinalExamRecipe = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("hook_excited");
  const cues = fullCues.scenes?.scene7?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 40.2 });

  const cards = [
    { id: "c1", sticker: "books", title: "القانون لفظياً بالعربية", body: <>اكتب نص القانون واضحاً بالكلمات قبل أي رقم لأن عليها جزءاً أساسياً من درجة السؤال.</> },
    { id: "c2", sticker: "brain", title: "القانون بالرموز المعتمدة", body: "التزم بالرموز الرياضية المعتمدة في المحاضرة ومذكرة السندات لتثبيت المسار." },
    { id: "c3", sticker: "gear", title: "جهّز المعطيات الوسيطة", body: <>الكوبون من الاسمية، عدد الأسهم × معامل التجزئة أولاً في الأسهم، ربح العام × (<Ltr>1</Ltr> + النمو) في جوردون، <Ltr>360</Ltr> يوماً في أذون الخزانة، ثم كسراً بكسر.</> },
    { id: "c4", sticker: "gold_medal", title: "سطر التفسير اللفظي", body: <>لا تسلم ورقتك قبل أن تكتب تحت الناتج النهائي سطر التفسير اللفظي لمعنى الرقم، مثل القول بأن ارتفاع الفائدة خفّض السند إلى <Ltr>95</Ltr> جنيهاً.</> },
  ];

  return (
    <V3SceneShell
      mood="hook_excited"
      lessonLabel={LESSON_LABEL}
      sectionTitle="7 · الروشتة الذهبية للإجابة النموذجية"
      footerLabel={footerLabel}
      sceneNum={7}
      totalScenes={TOTAL_SCENES}
      from={from}
      duration={duration}
      totalFrames={totalFrames}
      fps={fps}
      audioFile="audio/scene7.wav"
      enterSfx="whoosh_soft"
    >
      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <HeroHeader badge="خلاصة السلسلة الكاملة" title="الترتيب الرباعي للإجابة النموذجية بالامتحان" subtitle={null} mood="hook_excited" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="crown" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <VictoryStaircaseSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        icon=""
        title="اكتب القانون لفظياً ثم اكتب القانون بالرموز ثم ابدأ دائماً بتجهيز المعطيات الوسيطة ثم اكتب تحت الناتج النهائي سطر التفسير اللفظي للدرجة النهائية"
        pill={<CalmBadge label="روشتة الامتحان" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
