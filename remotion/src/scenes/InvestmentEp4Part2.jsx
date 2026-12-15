import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import fullCues from "../cues/investment_ep4_full_cues.json";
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

const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 4";
const TOTAL_SCENES = 9;
const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };

const SCENE_SVG_H = 186;

const StockSplitSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 18], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 2, fps * 25], [490, 110], CLAMP);
  const barW = interpolate(frame, [fps * 5, fps * 30], [0, 180], CLAMP);
  const sheetTokenX = interpolate(frame, [fps * 28, fps * 42], [490, 110], CLAMP);
  const sheetBarW = interpolate(frame, [fps * 31, fps * 46], [0, 180], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <text x={300} y={22} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        تجزئة الأسهم
      </text>

      {/* Track 1: Cairo Co. */}
      <rect x={40} y={56} width={120} height={44} rx={8} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
      <text x={100} y={78} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        2,000
      </text>
      <text x={100} y={94} fontFamily={FONT_AR} fontSize={11} fill="#334155" textAnchor="middle">
        سهم
      </text>

      <path d="M 160 78 L 200 78" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 160 78 L 200 78" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />

      <rect x={210} y={56} width={120} height={44} rx={8} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
      <text x={270} y={78} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        × 3
      </text>

      <path d="M 330 78 L 370 78" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 330 78 L 370 78" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />

      <rect x={380} y={56} width={120} height={44} rx={8} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
      <text x={440} y={78} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        6,000
      </text>
      <text x={440} y={94} fontFamily={FONT_AR} fontSize={11} fill="#334155" textAnchor="middle">
        سهم
      </text>

      <circle cx={tokenX} cy={78} r={6} fill={accent} />

      <text x={282} y={122} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#334155" textAnchor="end">
        القيمة ثابتة، العدد
      </text>
      <text x={294} y={122} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill={accent} textAnchor="start">
        × 3
      </text>

      {/* Track 2: Sheet Co. */}
      <rect x={40} y={132} width={120} height={44} rx={8} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
      <text x={100} y={154} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        3,000
      </text>
      <text x={100} y={170} fontFamily={FONT_AR} fontSize={11} fill="#334155" textAnchor="middle">
        سهم
      </text>

      <path d="M 160 154 L 200 154" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 160 154 L 200 154" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />

      <rect x={210} y={132} width={120} height={44} rx={8} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
      <text x={270} y={154} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        × 4
      </text>

      <path d="M 330 154 L 370 154" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 330 154 L 370 154" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />

      <rect x={380} y={132} width={120} height={44} rx={8} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
      <text x={440} y={154} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        12,000
      </text>
      <text x={440} y={170} fontFamily={FONT_AR} fontSize={11} fill="#334155" textAnchor="middle">
        سهم
      </text>

      <circle cx={sheetTokenX} cy={154} r={6} fill={accent} />

      <text x={246} y={193} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#334155" textAnchor="end">
        النهاية
      </text>
      <text x={256} y={193} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="start">
        240,000 → +20%
      </text>
    </svg>
  );
};

export const Scene03StockSplit = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("warning_pitfall");
  const cues = fullCues.scenes?.scene3?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 14.24 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 63.05 });

  const whiteboardRows = [
    { enterSec: 18.3, content: <>عدد الأسهم النهائي <Ltr>=</Ltr> عدد الأسهم الأصلي <Ltr>×</Ltr> معامل التجزئة (قبل حساب قيمة النهاية)</> },
    { enterSec: 42.71, content: <>القاهرة (<Ltr>2,000</Ltr> سهم × <Ltr>100</Ltr> = <Ltr>200,000</Ltr>): تجزئة <Ltr>3:1</Ltr> → <Ltr>6,000</Ltr> سهم × <Ltr>40</Ltr> = <Ltr>240,000</Ltr></> },
    { enterSec: 58.98, content: <>معدل القاهرة: (<Ltr>240,000</Ltr> − <Ltr>200,000</Ltr>) ÷ <Ltr>200,000</Ltr> = <Ltr>40,000</Ltr> ÷ <Ltr>200,000</Ltr> = <Ltr>20%</Ltr></> },
    { enterSec: 76.27, content: <>الشيت (<Ltr>3,000</Ltr> × <Ltr>200</Ltr> = <Ltr>600,000</Ltr>): تجزئة <Ltr>4:1</Ltr> → <Ltr>12,000</Ltr> × <Ltr>70</Ltr> = <Ltr>840,000</Ltr> → ربح <Ltr>240,000</Ltr> = <Ltr>40%</Ltr></> },
  ];

  const cards = [
    { id: "c1", sticker: "lightbulb", title: "منطق التجزئة بالبورصة", body: "الشركة تجزئ السهم المرتفع ليصبح أرخص ويجذب صغار المستثمرين دون تغيير القيمة لحظياً." },
    { id: "c2", sticker: "check_mark", title: "مقارنة النتائج الصحيحة", body: <>شركة القاهرة تحقق <Ltr>20%</Ltr> بـ <Ltr>6,000</Ltr> سهم، ومسألة الشيت <Ltr>40%</Ltr> بـ <Ltr>12,000</Ltr> سهم.</> },
  ];

  return (
    <V3SceneShell
      mood="warning_pitfall"
      lessonLabel={LESSON_LABEL}
      sectionTitle="3 · تريكة تجزئة الأسهم في المحفظة"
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
        <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <HeroHeader badge="تجزئة الأسهم" title="اضرب عدد الأسهم في معامل التجزئة أولاً!" subtitle={null} mood="warning_pitfall" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="scissors" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <StockSplitSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        icon="⚠️"
        title="الخطوة الحاسمة: اضرب عدد الأسهم في معامل التجزئة قبل ضربها في سعر النهاية"
        pill={<CalmBadge label="العشرون والأربعون بالمئة" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

const PreferredReturnSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 18], [0, 1], CLAMP);
  const gaugeFill = interpolate(frame, [fps * 5, fps * 20], [0, 1], CLAMP);
  const pivotY = interpolate(frame, [fps * 1, fps * 18], [100, 100], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <text x={300} y={22} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        عائد السهم الممتاز
      </text>

      {/* Pivot / fixed coupon */}
      <rect x={280} y={88} width={40} height={14} rx={4} fill="#0F172A" />
      <text x={300} y={80} fontFamily={FONT_AR} fontSize={11} fill="#334155" textAnchor="middle">
        الربح الثابت
      </text>
      <text x={286} y={118} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="end">
        450
      </text>
      <text x={294} y={118} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="start">
        جنيه
      </text>

      {/* Left bar: market price drops to 2,700 (red) */}
      <rect x={60} y={120} width={100} height={40} rx={6} fill="#FEE2E2" stroke="#DC2626" strokeWidth={2} />
      <text x={110} y={142} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill="#DC2626" textAnchor="middle">
        2,700
      </text>
      <text x={110} y={158} fontFamily={FONT_AR} fontSize={10} fill="#334155" textAnchor="middle">
        السوق يهبط
      </text>

      {/* Right bar: market price rises to 3,500 (blue) */}
      <rect x={440} y={60} width={100} height={100} rx={6} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2} />
      <text x={490} y={82} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill="#0284C7" textAnchor="middle">
        3,500
      </text>
      <text x={490} y={158} fontFamily={FONT_AR} fontSize={10} fill="#334155" textAnchor="middle">
        السوق يصعد
      </text>

      {/* Return gauge track */}
      <rect x={200} y={160} width={200} height={12} rx={6} fill="#E2E8F0" />
      <rect x={200} y={160} width={200 * gaugeFill} height={12} rx={6} fill={accent} />

      {/* Gauge labels */}
      <text x={200} y={176} fontFamily={FONT_MONO} fontSize={11} fill="#334155" textAnchor="start">
        12.86%
      </text>
      <text x={400} y={176} fontFamily={FONT_MONO} fontSize={11} fill="#334155" textAnchor="end">
        16.67%
      </text>

      {/* Quick example badge */}
      <rect x={20} y={160} width={160} height={30} rx={8} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
      <text x={100} y={176} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
        10 ÷ 110 = 9.09%
      </text>
    </svg>
  );
};

export const Scene04PreferredReturn = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes?.scene4?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 13.37 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 59.23 });

  const whiteboardRows = [
    { enterSec: 17.2, content: <>الربح الموزع <Ltr>=</Ltr> الاسمية <Ltr>×</Ltr> النسبة | معدل العائد <Ltr>=</Ltr> الربح السنوي الموزع <Ltr>÷</Ltr> القيمة السوقية</> },
    { enterSec: 38.21, content: <>مثال سريع (اسمية <Ltr>100</Ltr> × <Ltr>10%</Ltr> = <Ltr>10</Ltr>، سوق <Ltr>110</Ltr>): <Ltr>10</Ltr> ÷ <Ltr>110</Ltr> = <Ltr>9.09%</Ltr></> },
    { enterSec: 57.32, content: <>السكشن (اسمية <Ltr>3,000</Ltr> × <Ltr>15%</Ltr> = <Ltr>450</Ltr>): عند صعود السوق لـ <Ltr>3,500</Ltr> → <Ltr>450</Ltr> ÷ <Ltr>3,500</Ltr> = <Ltr>12.86%</Ltr></> },
    { enterSec: 74.51, content: <>عند هبوط السوق لـ <Ltr>2,700</Ltr> → <Ltr>450</Ltr> ÷ <Ltr>2,700</Ltr> = <Ltr>16.67%</Ltr> (علاقة عكسية مؤكدة)</> },
  ];

  const cards = [
    { id: "c1", sticker: "coin", title: "حساب التوزيع الثابت", body: <>التوزيع يُحسب من القيمة الاسمية (<Ltr>3,000 × 15% = 450</Ltr>) ويظل ثابتاً لا يتأثر بسعر السوق.</> },
    { id: "c2", sticker: "chart_down", title: "الاستنتاج الذهبي (صح وخطأ)", body: "عند ثبات الربح الموزع توجد علاقة عكسية تماماً بين السعر السوقي ومعدل العائد." },
  ];

  return (
    <V3SceneShell
      mood="concept_thinking"
      lessonLabel={LESSON_LABEL}
      sectionTitle="4 · عائد السهم الممتاز والعلاقة العكسية"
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
        <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <HeroHeader badge="تقييم السهم الممتاز" title="ثبات الربح من الاسمية والعلاقة العكسية بالسوق" subtitle={null} mood="concept_thinking" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="balance_scale" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <PreferredReturnSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        icon="ℹ️"
        title="ارتفع السعر فهبط العائد، وهبط السعر فقفز العائد"
        pill={<CalmBadge label="علاقة عكسية" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
