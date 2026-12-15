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

const SCENE_SVG_H = 182;

// ============================ SCENE 5 ============================
const CommonSinglePeriodSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 18], [0, 1], CLAMP);
  const upTokenX = interpolate(frame, [fps * 2, fps * 22], [490, 110], CLAMP);
  const downTokenX = interpolate(frame, [fps * 2, fps * 22], [490, 110], CLAMP);
  const upBarW = interpolate(frame, [fps * 5, fps * 30], [0, 180], CLAMP);
  const downBarW = interpolate(frame, [fps * 5, fps * 30], [0, 180], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={20} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        السعر العادل للشراء
      </text>
      <text x={300} y={36} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        100
      </text>
      <path d="M 490 66 Q 300 32 140 66" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 490 66 Q 300 32 140 66" stroke="#059669" strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <circle cx={490} cy={66} r={19} fill="#FFFFFF" stroke="#059669" strokeWidth={2.5} />
      <text x={490} y={70} fontFamily={FONT_MONO} fontSize={11.5} fontWeight="700" fill="#059669" textAnchor="middle">
        100
      </text>
      <circle cx={140} cy={66} r={19} fill="#D1FAE5" stroke="#059669" strokeWidth={2.5} />
      <text x={140} y={70} fontFamily={FONT_MONO} fontSize={11.5} fontWeight="700" fill="#0F172A" textAnchor="middle">
        110
      </text>
      <circle cx={upTokenX} cy={66} r={5} fill="#059669" />
      <text x={66} y={56} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#059669" textAnchor="middle">
        مكسب رأسمالي
      </text>
      <text x={66} y={70} fontFamily={FONT_MONO} fontSize={10.5} fontWeight="700" fill="#059669" textAnchor="middle">
        +10 | +5
      </text>
      <text x={66} y={84} fontFamily={FONT_MONO} fontSize={11.5} fontWeight="800" fill="#059669" textAnchor="middle">
        +15%
      </text>

      <path d="M 490 132 Q 300 166 140 132" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 490 132 Q 300 166 140 132" stroke="#DC2626" strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <circle cx={490} cy={132} r={19} fill="#FFFFFF" stroke="#DC2626" strokeWidth={2.5} />
      <text x={490} y={136} fontFamily={FONT_MONO} fontSize={11.5} fontWeight="700" fill="#DC2626" textAnchor="middle">
        100
      </text>
      <circle cx={140} cy={132} r={19} fill="#FEE2E2" stroke="#DC2626" strokeWidth={2.5} />
      <text x={140} y={136} fontFamily={FONT_MONO} fontSize={11.5} fontWeight="700" fill="#0F172A" textAnchor="middle">
        92
      </text>
      <circle cx={downTokenX} cy={132} r={5} fill="#DC2626" />
      <text x={66} y={122} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#DC2626" textAnchor="middle">
        خسارة رأسمالية
      </text>
      <text x={66} y={136} fontFamily={FONT_MONO} fontSize={10.5} fontWeight="700" fill="#DC2626" textAnchor="middle">
        -8 | +5
      </text>
      <text x={66} y={150} fontFamily={FONT_MONO} fontSize={11.5} fontWeight="800" fill="#DC2626" textAnchor="middle">
        -3%
      </text>

      <rect x={210} y={176} width={180} height={8} rx={4} fill="#E2E8F0" />
      <rect x={210} y={176} width={upBarW} height={8} rx={4} fill={accent} />
      <text x={300} y={193} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#475569" textAnchor="middle">
        الربح الرأسمالي يرتبط بصعود وهبوط السهم
      </text>
    </svg>
  );
};

export const Scene05CommonSinglePeriod = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("warning_pitfall");
  const cues = fullCues.scenes?.scene5?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 13.86 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 61.37 });

  const whiteboardRows = [
    { enterSec: 17.82, content: "القانون: معدل العائد = (الربح الموزع + المكسب الرأسمالي أو − الخسارة الرأسمالية) ÷ ثمن الشراء" },
    { enterSec: 43.55, content: <>حالة 1 (شراء <Ltr>100</Ltr>، توزيع <Ltr>5</Ltr>، سوق <Ltr>110</Ltr>): مكسب <Ltr>10</Ltr> → (<Ltr>5</Ltr> + <Ltr>10</Ltr>) ÷ <Ltr>100</Ltr> = <Ltr>+15%</Ltr></> },
    { enterSec: 67.31, content: <>حالة 2 (هبوط السوق إلى <Ltr>92</Ltr>): خسارة <Ltr>8</Ltr> → (<Ltr>5</Ltr> − <Ltr>8</Ltr>) ÷ <Ltr>100</Ltr> = <Ltr>-3</Ltr> ÷ <Ltr>100</Ltr> = <Ltr>-3%</Ltr></> },
  ];

  const cards = [
    { id: "c1", sticker: "chart_up", title: <>معنى المكسب المركب</>, body: <>ارتفاع السعر مع التوزيعات يجمع الربحين (<Ltr>+10</Ltr> رأسمالي + <Ltr>+5</Ltr> توزيع = <Ltr>+15%</Ltr>).</> },
    { id: "c2", sticker: "chart_down", title: <>درس الخسارة الصافية</>, body: <>استلام توزيع <Ltr>5</Ltr> جنيهات لا يمنع الخسارة الكلية (<Ltr>-3%</Ltr>) إذا هبط السهم <Ltr>8</Ltr> جنيهات.</> },
  ];

  return (
    <V3SceneShell
      mood="warning_pitfall"
      lessonLabel={LESSON_LABEL}
      sectionTitle="5 · عائد السهم العادي لفترة واحدة"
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
            <HeroHeader badge="تطبيق حالتي الصعود والهبوط" title="عائد السهم العادي خلال سنة: صعود وهبوط" subtitle={null} mood="warning_pitfall" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="chart_up" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <CommonSinglePeriodSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        title="استلام توزيعات نقدية لا يمنع الخسارة الكلية إذا هبط سعر السهم بمبلغ أكبر"
        pill={<CalmBadge label="صعود وهبوط" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

// ============================ SCENE 6 ============================
const CommonPerpetualSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 18], [0, 1], CLAMP);
  const tokenT = interpolate(frame, [fps * 2, fps * 25], [0.06, 0.94], CLAMP);
  const bezX = (t, x0, x1, x2) => (1 - t) ** 2 * x0 + 2 * (1 - t) * t * x1 + t * t * x2;
  const bezY = (t, y0, y1, y2) => (1 - t) ** 2 * y0 + 2 * (1 - t) * t * y1 + t * t * y2;
  const tokenX2 = interpolate(frame, [fps * 2, fps * 25], [430, 198], CLAMP);
  const barW = interpolate(frame, [fps * 5, fps * 30], [0, 180], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={22} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        العائد المتوقع لما لا نهاية
      </text>
      <text x={490} y={40} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        ∞
      </text>
      <path d="M 436 74 Q 312 36 190 74" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 436 74 Q 312 36 190 74" stroke="#0284C7" strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <rect x={440} y={56} width={100} height={36} rx={18} fill="#FFFFFF" stroke="#0284C7" strokeWidth={2.5} />
      <text x={490} y={78} fontFamily={FONT_MONO} fontSize={12} fontWeight="800" fill="#0284C7" textAnchor="middle">
        10%
      </text>
      <rect x={44} y={56} width={144} height={36} rx={18} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2.5} />
      <text x={116} y={78} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0284C7" textAnchor="middle">
        عائد التوزيعات الجاري
      </text>
      <circle cx={bezX(tokenT, 436, 312, 190)} cy={bezY(tokenT, 74, 36, 74)} r={5.5} fill="#0284C7" />

      <path d="M 436 128 L 190 128" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 436 128 L 190 128" stroke="#059669" strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <rect x={440} y={110} width={100} height={36} rx={18} fill="#FFFFFF" stroke="#059669" strokeWidth={2.5} />
      <text x={490} y={132} fontFamily={FONT_MONO} fontSize={12} fontWeight="800" fill="#059669" textAnchor="middle">
        2%
      </text>
      <rect x={44} y={110} width={144} height={36} rx={18} fill="#D1FAE5" stroke="#059669" strokeWidth={2.5} />
      <text x={116} y={132} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#059669" textAnchor="middle">
        النمو
      </text>
      <circle cx={tokenX2} cy={128} r={5.5} fill="#059669" />

      <rect x={210} y={166} width={180} height={8} rx={4} fill="#E2E8F0" />
      <rect x={210} y={166} width={barW} height={8} rx={4} fill={accent} />
      <text x={274} y={191} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#334155" textAnchor="end">
        المجموع
      </text>
      <text x={282} y={191} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill="#059669" textAnchor="start">
        12%
      </text>
    </svg>
  );
};

export const Scene06CommonPerpetual = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("aha_surprised");
  const cues = fullCues.scenes?.scene6?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 11.28 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 49.94 });

  const whiteboardRows = [
    { enterSec: 16.11, content: "القانون (الاحتفاظ لما لا نهاية): معدل العائد المتوقع = (الربح الموزع ÷ سعر السهم) + معدل النمو" },
    { enterSec: 38.67, content: <>الخطوة 1 (عائد التوزيعات): <Ltr>10</Ltr> ÷ <Ltr>100</Ltr> = <Ltr>0.10</Ltr> = <Ltr>10%</Ltr></> },
    { enterSec: 58.0, content: <>الخطوة 2 (جمع النمو <Ltr>2%</Ltr>): <Ltr>10%</Ltr> + <Ltr>2%</Ltr> = <Ltr>12%</Ltr> معدل العائد المتوقع الإجمالي</> },
  ];

  const cards = [
    { id: "c1", sticker: "coin", title: <>عائد التوزيعات الجارية (<Ltr>10%</Ltr>)</>, body: <>يمثل العائد النقدي الفوري الناتج عن قسمة <Ltr>10</Ltr> جنيهات على سعر الشراء <Ltr>100</Ltr> جنيه.</> },
    { id: "c2", sticker: "rocket", title: <>عائد النمو الرأسمالي (<Ltr>+2%</Ltr>)</>, body: <>يدمج توسع الشركة المستقبلي ليصل العائد المتوقع في رقم واحد إلى <Ltr>12%</Ltr>.</> },
  ];

  return (
    <V3SceneShell
      mood="aha_surprised"
      lessonLabel={LESSON_LABEL}
      sectionTitle="6 · عائد السهم العادي لما لا نهاية"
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
            <HeroHeader badge="الاحتفاظ المستمر بالنمو" title="معدل العائد المتوقع: التوزيع الجاري + معدل النمو" subtitle={null} mood="aha_surprised" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="chart_up" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <CommonPerpetualSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        icon="∞"
        title="لا يوجد تاريخ بيع، ثم نجمع عليه معدل النمو لنحصل على العائد المتوقع"
        pill={<CalmBadge label="عائد مستمر" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
