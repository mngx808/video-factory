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

const SCENE_SVG_H = 182;

const FisherGaugeSvg = ({ frame, fps, accent, badgeBg }) => {
  const t = frame / fps;
  const potatoProg = interpolate(t, [0.5, 8], [0, 1], CLAMP);
  const salaryProg = interpolate(t, [9, 16], [0, 1], CLAMP);
  const fisherProg = interpolate(t, [17, 24], [0, 1], CLAMP);
  const tokenX = interpolate(t, [0.5, 24], [540, 60], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        تآكل القوة الشرائية
      </text>

      {/* Top Right: Potato example */}
      <g opacity={potatoProg}>
        <text x={450} y={42} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#334155" textAnchor="middle">
          مثال البطاطس: من عشرة إلى ثلاثين جنيهاً
        </text>
        <path d="M 330 68 L 570 68" stroke="#CBD5E1" strokeWidth={4} fill="none" />
        <path d="M 330 68 L 570 68" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - potatoProg)} fill="none" />
        <circle cx={340} cy={68} r={15} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
        <text x={340} y={72} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">10</text>
        <circle cx={560} cy={68} r={15} fill={badgeBg} stroke={accent} strokeWidth={2} />
        <text x={560} y={72} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">30</text>
        <circle cx={340 + 220 * potatoProg} cy={68} r={5} fill={accent} />
        <text x={450} y={96} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#334155" textAnchor="middle">
          القوة الشرائية المتبقية ثلاث وثلاثون كيلو فقط
        </text>
      </g>

      {/* Top Left: Salary example */}
      <g opacity={salaryProg}>
        <text x={150} y={42} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#334155" textAnchor="middle">
          تآكل الراتب الحقيقي عند التضخم
        </text>
        <rect x={30} y={58} width={240} height={14} rx={7} fill="#E2E8F0" />
        <rect x={30} y={58} width={200 * salaryProg} height={14} rx={7} fill={accent} />
        <text x={150} y={96} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
          6,000 − 1,000 = 5,000
        </text>
      </g>

      {/* Bottom Band: Exact vs Approx Fisher Cards */}
      <g opacity={fisherProg}>
        <rect x={30} y={118} width={255} height={68} rx={10} fill="#FFFFFF" stroke={accent} strokeWidth={1.5} />
        <text x={157} y={138} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#0F172A" textAnchor="middle">
          القانون التقريبي
        </text>
        <text x={157} y={160} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">
          العائد الظاهري ناقص معدل التضخم
        </text>
        <text x={157} y={178} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#64748B" textAnchor="middle">
          15% - 5% = 10%
        </text>

        <rect x={315} y={118} width={255} height={68} rx={10} fill="#FFFFFF" stroke={accent} strokeWidth={1.5} />
        <text x={442} y={138} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#0F172A" textAnchor="middle">
          فيشر الدقيق
        </text>
        <text x={442} y={160} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill={accent} textAnchor="middle">
          واحد زائد الظاهري على واحد زائد التضخم ناقص واحد
        </text>
        <text x={442} y={178} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#059669" textAnchor="middle">
          (1.15 / 1.05) - 1 = 9.52%
        </text>
      </g>
    </svg>
  );
};

const FisherWhiteboardRows = [
  { enterSec: 20.56, content: <>العائد الحقيقي: التقريبي = الظاهري − التضخم | فيشر الدقيق = ((<Ltr>1</Ltr>+ظاهري) ÷ (<Ltr>1</Ltr>+تضخم)) − <Ltr>1</Ltr></> },
  { enterSec: 53.11, content: <>العائد الظاهري المطلوب: التقريبي = الحقيقي + التضخم | الدقيق = (<Ltr>1</Ltr>+حقيقي) × (<Ltr>1</Ltr>+تضخم) − <Ltr>1</Ltr></> },
];

const FisherCards = [
  { id: "c1", sticker: "chart_down", title: "معنى التضخم وانخفاض القوة الشرائية", body: <>صعود الأسعار المستمر يقلص السلع المشتراة (<Ltr>100 → 33</Ltr> كيلو) ويقتطع جزءاً من الراتب.</> },
  { id: "c2", sticker: "lightbulb", title: "سبب الفرق بين الدقيق والتقريبي", body: <>القانون الدقيق لإيرفينج فيشر يأخذ في الحسبان أثر التضخم على جزء العائد نفسه.</> },
];

export const Scene03InflationAndFisher = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes?.scene3?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 11.99 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 53.11 });

  return (
    <V3SceneShell
      mood="concept_thinking"
      lessonLabel={LESSON_LABEL}
      sectionTitle="3 · مخاطر التضخم ومعادلة إيرفينج فيشر"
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
            <HeroHeader badge="الخطر المنتظم الثاني" title="تآكل القوة الشرائية: التقريبي مقابل فيشر الدقيق" subtitle={null} mood="concept_thinking" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="money_wings" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <FisherGaugeSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <CueMotionBox state={wbState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 12px" style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          {FisherWhiteboardRows.map((row) => {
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
        {FisherCards.map((card, idx) => {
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
        title="في الامتحان احفظ القانونين معاً: التقريبي السريع ومعادلة إيرفينج فيشر الدقيقة"
        pill={<CalmBadge label="فيشر والتقريبي" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

const FisherComparisonSvg = ({ frame, fps, accent, badgeBg }) => {
  const t = frame / fps;
  const pair1Prog = interpolate(t, [0.5, 12], [0, 1], CLAMP);
  const pair2Prog = interpolate(t, [13, 24], [0, 1], CLAMP);
  const tokenX = interpolate(t, [0.5, 24], [540, 60], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        الدقيق مقابل التقريبي
      </text>

      <g opacity={pair1Prog}>
        <text x={300} y={42} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#334155" textAnchor="middle">
          الزوج الأول: العائد خمسة عشر بالمئة والتضخم خمسة
        </text>
        <rect x={60} y={54} width={220} height={8} rx={4} fill="#E2E8F0" />
        <rect x={60} y={54} width={185} height={8} rx={4} fill={accent} />
        <text x={150} y={76} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="end">
          تقريبي
        </text>
        <text x={158} y={76} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="start">
          10%
        </text>
        <rect x={320} y={54} width={220} height={8} rx={4} fill="#E2E8F0" />
        <rect x={320} y={54} width={175} height={8} rx={4} fill="#059669" />
        <text x={410} y={76} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="end">
          دقيق
        </text>
        <text x={418} y={76} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#059669" textAnchor="start">
          9.52%
        </text>

        <rect x={60} y={84} width={220} height={8} rx={4} fill="#E2E8F0" />
        <rect x={60} y={84} width={200} height={8} rx={4} fill={accent} />
        <text x={150} y={106} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="end">
          ظاهري تقريبي
        </text>
        <text x={158} y={106} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="start">
          20%
        </text>
        <rect x={320} y={84} width={220} height={8} rx={4} fill="#E2E8F0" />
        <rect x={320} y={84} width={212} height={8} rx={4} fill="#059669" />
        <text x={410} y={106} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="end">
          ظاهري دقيق
        </text>
        <text x={418} y={106} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#059669" textAnchor="start">
          20.75%
        </text>
      </g>

      <g opacity={pair2Prog}>
        <text x={300} y={128} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#334155" textAnchor="middle">
          الزوج الثاني: العائد ثمانية عشر بالمئة والتضخم خمسة
        </text>
        <rect x={60} y={138} width={220} height={8} rx={4} fill="#E2E8F0" />
        <rect x={60} y={138} width={190} height={8} rx={4} fill={accent} />
        <text x={150} y={159} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="end">
          تقريبي
        </text>
        <text x={158} y={159} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="start">
          13%
        </text>
        <rect x={320} y={138} width={220} height={8} rx={4} fill="#E2E8F0" />
        <rect x={320} y={138} width={182} height={8} rx={4} fill="#059669" />
        <text x={410} y={159} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="end">
          دقيق
        </text>
        <text x={418} y={159} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#059669" textAnchor="start">
          12.38%
        </text>

        <rect x={60} y={168} width={220} height={8} rx={4} fill="#E2E8F0" />
        <rect x={60} y={168} width={208} height={8} rx={4} fill={accent} />
        <text x={150} y={190} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="end">
          ظاهري تقريبي
        </text>
        <text x={158} y={190} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="start">
          23%
        </text>
        <rect x={320} y={168} width={220} height={8} rx={4} fill="#E2E8F0" />
        <rect x={320} y={168} width={218} height={8} rx={4} fill="#059669" />
        <text x={410} y={190} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="end">
          ظاهري دقيق
        </text>
        <text x={418} y={190} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#059669" textAnchor="start">
          23.9%
        </text>
      </g>

      <circle cx={tokenX} cy={32} r={5} fill={accent} />
    </svg>
  );
};

const FisherWorkedWhiteboardRows = [
  { enterSec: 13.75, content: <>المحاضرة (<Ltr>15%</Ltr>، تضخم <Ltr>5%</Ltr>): حقيقي تقريبي <Ltr>10%</Ltr> | دقيق (<Ltr>1.15 ÷ 1.05</Ltr>) − <Ltr>1 = 1.0952 − 1 = 9.52%</Ltr></> },
  { enterSec: 41.24, content: <>الشق العكسي (حقيقي <Ltr>15%</Ltr>): ظاهري تقريبي <Ltr>15+5 = 20%</Ltr> | دقيق (<Ltr>1.15 × 1.05</Ltr>) − <Ltr>1 = 1.2075 − 1 = 20.75%</Ltr></> },
  { enterSec: 66.77, content: <>الشيت: ظاهري <Ltr>18%</Ltr> وتضخم <Ltr>5%</Ltr> → حقيقي تقريبي <Ltr>13%</Ltr> مقابل دقيق <Ltr>12.38%</Ltr> | للحفاظ على حقيقي <Ltr>18%</Ltr>: ظاهري تقريبي <Ltr>23%</Ltr> مقابل دقيق <Ltr>23.9%</Ltr></> },
];

const FisherWorkedCards = [
  { id: "c1", sticker: "check_mark", title: "قاعدة الاتجاه في الأرقام", body: <>الحقيقي الدقيق (<Ltr>9.52%</Ltr>, <Ltr>12.38%</Ltr>) أقل قليلاً من التقريبي، بينما الظاهري الدقيق (<Ltr>20.75%</Ltr>, <Ltr>23.9%</Ltr>) أعلى.</> },
  { id: "c2", sticker: "graduation_cap", title: "لا تكتفِ بطريقة واحدة", body: <>وصية الدكتور في الامتحان: حل دائماً بالطريقتين الدقيق والتقريبي معاً في نفس السؤال.</> },
];

export const Scene04InflationWorked = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("aha_surprised");
  const cues = fullCues.scenes?.scene4?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 13.75 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 60.88 });

  return (
    <V3SceneShell
      mood="aha_surprised"
      lessonLabel={LESSON_LABEL}
      sectionTitle="4 · مسألتا المحاضرة والشيت في التضخم"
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
            <HeroHeader badge="وصية الدكتور الحاسمة" title="الحل بالطريقتين الدقيق والتقريبي معاً" subtitle={null} mood="aha_surprised" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="bar_chart" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <FisherComparisonSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <CueMotionBox state={wbState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 12px" style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          {FisherWorkedWhiteboardRows.map((row) => {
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
        {FisherWorkedCards.map((card, idx) => {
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
        title="وصية الدكتور: حل مسائل التضخم دائماً بالطريقتين معاً (تقريبي + فيشر دقيق)"
        pill={<CalmBadge label="9.52% و 20.75%" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
