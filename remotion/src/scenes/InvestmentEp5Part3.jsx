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

const SCENE_SVG_H_5_6 = 182;
const SCENE_SVG_H_7 = 212;

const DualTrapSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 18], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 2, fps * 25], [490, 110], CLAMP);
  const barW = interpolate(frame, [fps * 5, fps * 30], [0, 180], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H_5_6} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      {/* Trap 1: Time */}
      <text x={150} y={24} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        فخ الزمن الأول
      </text>
      <text x={150} y={44} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#DC2626" textAnchor="middle">
        15 − 5 = 10
      </text>
      <path d="M 40 78 L 260 78" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 40 78 L 260 78" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <circle cx={40} cy={78} r={18} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={40} y={82} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">
        15
      </text>
      <circle cx={150} cy={78} r={18} fill="#FEE2E2" stroke={accent} strokeWidth={2.5} />
      <text x={150} y={82} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#DC2626" textAnchor="middle">
        5
      </text>
      <circle cx={260} cy={78} r={18} fill={badgeBg} stroke={accent} strokeWidth={2.5} />
      <text x={260} y={82} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
        10
      </text>
      <circle cx={tokenX} cy={110} r={6} fill={accent} />

      {/* Trap 2: Quantity */}
      <text x={450} y={24} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        فخ الكمية الثاني
      </text>
      <text x={450} y={44} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#DC2626" textAnchor="middle">
        1,800 ÷ 18 = 100
      </text>
      <path d="M 340 78 L 560 78" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 340 78 L 560 78" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <rect x={306} y={62} width={68} height={32} rx={16} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={340} y={82} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">
        1,800
      </text>
      <circle cx={450} cy={78} r={18} fill="#FEE2E2" stroke={accent} strokeWidth={2.5} />
      <text x={450} y={82} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#DC2626" textAnchor="middle">
        18
      </text>
      <circle cx={560} cy={78} r={18} fill={badgeBg} stroke={accent} strokeWidth={2.5} />
      <text x={560} y={82} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
        100
      </text>
      <text x={542} y={108} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#334155" textAnchor="end">
        اسمية
      </text>
      <text x={548} y={108} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#334155" textAnchor="start">
        110
      </text>

      {/* Bottom funnel */}
      <text x={300} y={132} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        العائد حتى الاستحقاق
      </text>
      <text x={300} y={152} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#059669" textAnchor="middle">
        (11 + 1) ÷ 105 = 11.43%
      </text>
      <path d="M 150 170 L 300 170 L 450 170" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 150 170 L 300 170 L 450 170" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <rect x={210} y={180} width={180} height={10} rx={5} fill="#E2E8F0" />
      <rect x={210} y={180} width={barW} height={10} rx={5} fill={accent} />
    </svg>
  );
};

const SectionNov29Svg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 18], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 2, fps * 25], [490, 110], CLAMP);
  const barW = interpolate(frame, [fps * 5, fps * 30], [0, 180], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H_5_6} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <text x={300} y={22} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        أنبوب الحساب الأربع مراحل
      </text>

      {/* Stage 1 */}
      <text x={100} y={48} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
        الكوبون
      </text>
      <text x={100} y={66} fontFamily={FONT_MONO} fontSize={10.5} fontWeight="700" fill="#0284C7" textAnchor="middle">
        60,000 × 17% = 10,200
      </text>
      <rect x={54} y={76} width={92} height={30} rx={15} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={100} y={95} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">
        10,200
      </text>

      {/* Stage 2 */}
      <text x={285} y={48} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
        المتبقي والربح
      </text>
      <text x={285} y={66} fontFamily={FONT_MONO} fontSize={10.5} fontWeight="700" fill="#0284C7" textAnchor="middle">
        10 − 4 = 6 | 8,000 ÷ 6
      </text>
      <rect x={239} y={76} width={92} height={30} rx={15} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={285} y={95} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">
        1,333.33
      </text>

      {/* Stage 3 */}
      <text x={475} y={48} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
        المتوسط
      </text>
      <text x={475} y={66} fontFamily={FONT_MONO} fontSize={10.5} fontWeight="700" fill="#0284C7" textAnchor="middle">
        (60,000+52,000)÷2
      </text>
      <rect x={429} y={76} width={92} height={30} rx={15} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={475} y={95} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">
        56,000
      </text>

      {/* Stage 4 safely above progress strip */}
      <text x={300} y={132} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#0F172A" textAnchor="middle">
        الناتج النهائي
      </text>
      <text x={274} y={158} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#059669" textAnchor="end">
        11,533.33 ÷ 56,000 =
      </text>
      <rect x={284} y={139} width={76} height={28} rx={14} fill={badgeBg} stroke={accent} strokeWidth={2.5} />
      <text x={322} y={157} fontFamily={FONT_MONO} fontSize={11} fontWeight="800" fill="#0F172A" textAnchor="middle">
        20.6%
      </text>

      <rect x={210} y={184} width={180} height={6} rx={3} fill="#E2E8F0" />
      <rect x={210} y={184} width={barW} height={6} rx={3} fill={accent} />
      <circle cx={tokenX} cy={116} r={5} fill={accent} />
    </svg>
  );
};

const GoldenRulesSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 18], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 2, fps * 25], [490, 110], CLAMP);
  const barW = interpolate(frame, [fps * 5, fps * 30], [0, 180], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H_7} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <text x={300} y={24} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        القواعد الذهبية الثلاث
      </text>

      {/* Shield 1 */}
      <path d="M 100 50 L 130 80 L 100 110 L 70 80 Z" fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={100} y={42} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="middle">
        القاعدة الأولى: العائد الجاري
      </text>
      <text x={100} y={128} fontFamily={FONT_MONO} fontSize={10.5} fontWeight="700" fill={accent} textAnchor="middle">
        120 / 80
      </text>

      {/* Shield 2 */}
      <path d="M 300 50 L 330 80 L 300 110 L 270 80 Z" fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={300} y={42} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="middle">
        القاعدة الثانية: الكمية والزمن
      </text>
      <text x={300} y={128} fontFamily={FONT_MONO} fontSize={10.5} fontWeight="700" fill={accent} textAnchor="middle">
        18 / 60,000
      </text>

      {/* Shield 3 */}
      <path d="M 500 50 L 530 80 L 500 110 L 470 80 Z" fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={500} y={42} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="middle">
        القاعدة الثالثة: الإشارة والقانون
      </text>
      <text x={500} y={128} fontFamily={FONT_MONO} fontSize={10.5} fontWeight="700" fill={accent} textAnchor="middle">
        +13.5% / -7%
      </text>

      <rect x={210} y={178} width={180} height={8} rx={4} fill="#E2E8F0" />
      <rect x={210} y={178} width={barW} height={8} rx={4} fill={accent} />
      <circle cx={tokenX} cy={148} r={6} fill={accent} />
    </svg>
  );
};

export const Scene05YtmDoubleTrap = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("warning_pitfall");
  const cues = fullCues.scenes?.scene5?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 8.0 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 72.46 });

  const whiteboardRows = [
    { enterSec: 18.7, content: <>تنظيف الفخين: الزمن <Ltr>15 − 5 = 10</Ltr> سنوات ثم سعر السوق للسند = <Ltr>1,800 ÷ 18 = 100</Ltr> جنيه</> },
    { enterSec: 46.75, content: <>الخطوة <Ltr>1</Ltr> والخطوة <Ltr>2</Ltr>: الكوبون <Ltr>110 × 10% = 11</Ltr> ثم ربح رأسمالي عشرة جنيهات نقسمه على عشر سنوات فيكون متوسط الربح جنيهاً واحداً سنوياً</> },
    { enterSec: 79.47, content: <>الخطوة <Ltr>3</Ltr> والخطوة <Ltr>4</Ltr>: متوسط الاستثمار <Ltr>(110+100)÷2 = 105</Ltr> ثم العائد = <Ltr>(11+1) ÷ 105 = 12 ÷ 105 = 11.43%</Ltr></> },
  ];

  const cards = [
    { id: "c1", sticker: "hourglass", title: "كشف فخ المدة الزمنية", body: <>إياك أن تقسم على <Ltr>15</Ltr> أو <Ltr>5</Ltr>؛ المتبقي لاستحقاق السند <Ltr>10</Ltr> سنوات فقط.</> },
    { id: "c2", sticker: "scissors", title: "كشف فخ توحيد السند", body: <>اقسم <Ltr>1,800</Ltr> على <Ltr>18</Ltr> أولاً ليتساوى سعر السوق <Ltr>100</Ltr> مع اسمية السند الواحد <Ltr>110</Ltr>.</> },
  ];

  return (
    <V3SceneShell
      mood="warning_pitfall"
      lessonLabel={LESSON_LABEL}
      sectionTitle="5 · مسألة الشيت (ثمانية عشر سنداً)"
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
            <HeroHeader badge="تريكة الفخين المزدوجة" title="تنظيف الزمن والكمية في مسألة ثمانية عشر سنداً" subtitle={null} mood="warning_pitfall" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="fire" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px" style={{ direction: "rtl" }}>
          <DualTrapSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <CueMotionBox state={wbState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 12px" style={{ display: "flex", flexDirection: "column", gap: 5, direction: "rtl" }}>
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
        title="فيكون العائد حتى الاستحقاق أحد عشر فاصل ثلاثة وأربعين في المئة"
        pill={<CalmBadge label="11.43%" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

export const Scene06YtmSectionNov29 = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("aha_surprised");
  const cues = fullCues.scenes?.scene6?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 8.0 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 63.24 });

  const whiteboardRows = [
    { enterSec: 16.32, content: <>الخطوة <Ltr>1</Ltr>: الكوبون السنوي: اسمية <Ltr>60,000 × 17% = 10,200</Ltr> جنيه سنوياً</> },
    { enterSec: 36.72, content: <>الخطوة <Ltr>2</Ltr>: المتبقي <Ltr>10 − 4 = 6</Ltr> سنوات ثم ربح <Ltr>60,000−52,000 = 8,000 ÷ 6 = +1,333.33</Ltr></> },
    { enterSec: 57.12, content: <>الخطوة <Ltr>3</Ltr>: متوسط الاستثمار <Ltr>(60,000 + 52,000) ÷ 2 = 112,000 ÷ 2 = 56,000</Ltr> جنيه</> },
    { enterSec: 76.5, content: <>الخطوة <Ltr>4</Ltr>: النتيجة النهائية <Ltr>(10,200 + 1,333.33) ÷ 56,000 = 11,533.33 ÷ 56,000 = 20.6%</Ltr></> },
  ];

  const cards = [
    { id: "c1", sticker: "check_mark", title: "مراجعة دقيقة للأرقام", body: <>العمر الكلي <Ltr>10</Ltr>، انقضى <Ltr>4</Ltr>، المتبقي <Ltr>6</Ltr>؛ اسمية <Ltr>60,000</Ltr> أكبر من السوق <Ltr>52,000</Ltr> فالربح يُجمع.</> },
    { id: "c2", sticker: "trophy", title: "النتيجة النموذجية", body: <>إضافة <Ltr>1,333.33</Ltr> فوق كوبون <Ltr>10,200</Ltr> على متوسط <Ltr>56,000</Ltr> تعطي <Ltr>20.6%</Ltr>.</> },
  ];

  return (
    <V3SceneShell
      mood="aha_surprised"
      lessonLabel={LESSON_LABEL}
      sectionTitle="6 · مسألة السكشن (ستون ألف جنيه)"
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
            <HeroHeader badge="تطبيق مدقق من السكشن" title="مسألة سند ستون ألف جنيه بأربع خطوات نموذجية" subtitle={null} mood="aha_surprised" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="gold_medal" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px" style={{ direction: "rtl" }}>
          <SectionNov29Svg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <CueMotionBox state={wbState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 12px" style={{ display: "flex", flexDirection: "column", gap: 5, direction: "rtl" }}>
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
        title="تطبيق دقيق لمسألة السكشن: جمع الكوبون ومتوسط الربح مقسوماً على متوسط الاستثمار"
        pill={<CalmBadge label="تطبيق السكشن" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

export const Scene07BondGoldenRules = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("hook_excited");
  const cues = fullCues.scenes?.scene7?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 43.05 });

  const cards = [
    { id: "c1", sticker: "coin", title: <>القاعدة <Ltr>1</Ltr>: العائد الجاري</>, body: <>الكوبون من الاسمية ÷ السعر السوقي فقط؛ أي صعود للسعر يخفض العائد فوراً (<Ltr>120</Ltr> مقابل <Ltr>80</Ltr>).</> },
    { id: "c2", sticker: "hourglass", title: <>القاعدة <Ltr>2</Ltr>: الكمية والزمن</>, body: <>تأكد أن السعر لسند واحد (مسألة <Ltr>18</Ltr> سنداً)، واطرح المنقضي من الكلي (مسألة <Ltr>60</Ltr> ألفاً).</> },
    { id: "c3", sticker: "check_mark", title: <>القاعدة <Ltr>3</Ltr>: الإشارة والقانون</>, body: <>إشارة موجبة كما في <Ltr>13.5%</Ltr> وإشارة سالبة كما في <Ltr>7%</Ltr>، واكتب القانون دائماً قبل التعويض.</> },
  ];

  return (
    <V3SceneShell
      mood="hook_excited"
      lessonLabel={LESSON_LABEL}
      sectionTitle="7 · القواعد الذهبية الثلاث"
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
            <HeroHeader badge="مراجعة قبل الاختبار" title="ثلاث قواعد تمنع أي خطأ في مسائل السندات" subtitle={null} mood="hook_excited" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="crown" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px" style={{ direction: "rtl" }}>
          <GoldenRulesSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        title="ثلاث قواعد ذهبية تحميك من كل فخ: الاسمية للكوبون وتوحيد الوحدة والزمن وفحص الإشارة"
        pill={<CalmBadge label="ملخص الفصل 5" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
