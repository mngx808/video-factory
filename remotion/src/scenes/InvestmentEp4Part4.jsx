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

const pulse = (frame, fps, startSec, endSec, min = 1, max = 1.08) => {
  const t = interpolate(frame, [startSec * fps, endSec * fps], [0, 1], CLAMP);
  const eased = t * t * (3 - 2 * t);
  return min + (max - min) * eased;
};

const GordonSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 18], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 2, fps * 25], [490, 110], CLAMP);
  const barW = interpolate(frame, [fps * 5, fps * 30], [0, 180], CLAMP);
  const lockScale = pulse(frame, fps, 20, 26, 1, 1.12);
  const gaugeFill = interpolate(frame, [fps * 60, fps * 70], [0, 180], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        نموذج جوردون للسعر العادل
      </text>

      <path d="M 436 74 L 164 74" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 436 74 L 164 74" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />

      <rect x={440} y={54} width={100} height={38} rx={19} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={490} y={78} fontFamily={FONT_MONO} fontSize={13} fontWeight="800" fill={accent} textAnchor="middle">15</text>
      <text x={490} y={110} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#64748B" textAnchor="middle">ربح العام القادم</text>

      <rect x={60} y={54} width={100} height={38} rx={19} fill={badgeBg} stroke={accent} strokeWidth={2.5} />
      <text x={110} y={78} fontFamily={FONT_MONO} fontSize={13} fontWeight="800" fill="#0F172A" textAnchor="middle">0.14</text>
      <text x={110} y={110} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#64748B" textAnchor="middle">المقام</text>

      <circle cx={interpolate(frame, [fps * 2, fps * 25], [430, 170], CLAMP)} cy={74} r={6} fill={accent} />

      <rect x={210} y={134} width={180} height={10} rx={5} fill="#E2E8F0" />
      <rect x={210} y={134} width={barW} height={10} rx={5} fill={accent} />
      <text x={300} y={156} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#334155" textAnchor="middle">
        السعر العادل
      </text>
      <text x={300} y={173} fontFamily={FONT_MONO} fontSize={13} fontWeight="700" fill="#059669" textAnchor="middle">107.14 ≈ 107</text>

      <g transform={`translate(540 150) scale(${lockScale}) translate(-540 -150)`}>
        <circle cx={540} cy={132} r={14} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
        <path d="M 526 132 L 526 146 L 554 146 L 554 132" stroke={accent} strokeWidth={3} fill="none" strokeLinecap="round" />
        <rect x={526} y={146} width={28} height={14} rx={4} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      </g>
      <text x={520} y={186} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#DC2626" textAnchor="middle">
        الشرط: العائد أكبر من النمو
      </text>
    </svg>
  );
};

export const Scene07GordonModel = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("aha_surprised");
  const cues = fullCues.scenes?.scene7?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 13.67 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 60.54 });

  const whiteboardRows = [
    { enterSec: 15.62, content: <>القانون (نموذج جوردون): السعر العادل اليوم <Ltr>=</Ltr> الربح المتوقع للعام القادم <Ltr>÷</Ltr> (معدل العائد المطلوب <Ltr>−</Ltr> معدل النمو)</> },
    { enterSec: 41.01, content: <>الخطوة 1 (شركة السلام، <Ltr>D1</Ltr><Ltr>=</Ltr><Ltr>15</Ltr>, <Ltr>g</Ltr><Ltr>=</Ltr><Ltr>3%</Ltr>, <Ltr>k</Ltr><Ltr>=</Ltr><Ltr>17%</Ltr>): المقام = <Ltr>17%</Ltr> − <Ltr>3%</Ltr> = <Ltr>14%</Ltr> = <Ltr>0.14</Ltr></> },
    { enterSec: 64.45, content: <>الخطوة 2 والتفسير: <Ltr>15</Ltr> ÷ <Ltr>0.14</Ltr> = <Ltr>107.14</Ltr> <Ltr>≈</Ltr> <Ltr>107</Ltr> جنيه (حد أقصى مستعد لدفعه اليوم)</> },
  ];

  const cards = [
    { id: "c1", sticker: "locked", title: "الشرط الرياضي وشروط الشركة", body: <>لا بد أن يكون <Ltr>k</Ltr> أكبر من <Ltr>g</Ltr> حتى لا يفسد المقام، ويناسب الشركات الناضجة المنتظمة في التوزيع.</> },
    { id: "c2", sticker: "check_mark", title: "التفسير اللفظي المطلوب بالامتحان", body: <>يكون المستثمر مستعداً لدفع <Ltr>107</Ltr> جنيهات كحد أقصى اليوم لشراء سهم شركة السلام.</> },
  ];

  return (
    <V3SceneShell
      mood="aha_surprised"
      lessonLabel={LESSON_LABEL}
      sectionTitle="7 · القيمة العادلة بنموذج جوردون"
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
            <HeroHeader badge="تقييم السهم العادي" title="نموذج جوردون للنمو الثابت ومثال شركة السلام" subtitle={null} mood="aha_surprised" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="gold_medal" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <GordonSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <CueMotionBox state={wbState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 12px" style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          {whiteboardRows.map((row) => {
            const rowOp = interpolate(frame, [row.enterSec * fps - 6, row.enterSec * fps + 10], [0.22, 1], CLAMP);
            return (
              <div key={row.enterSec} style={{ padding: "4px 8px", borderRadius: 8, background: "#F8FAFC", border: "1px solid #E2E8F0", opacity: rowOp, fontFamily: FONT_AR, fontSize: 12.2, fontWeight: 700, color: "#0F172A", direction: "rtl", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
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
        icon="✅"
        title="نموذج جوردون يشترط أن يفوق العائد المطلوب معدل النمو وتنتظم التوزيعات، والسعر العادل مئة وسبعة جنيهات"
        pill={<CalmBadge label="تقييم جوردون" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

const GordonTrapSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 18], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 2, fps * 25], [430, 170], CLAMP);
  const barW = interpolate(frame, [fps * 5, fps * 30], [0, 180], CLAMP);
  const pulseScale = pulse(frame, fps, 10, 14, 1, 1.12);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        تريكة جوردون: ربح هذا العام مقابل العام القادم
      </text>

      <path d="M 436 74 L 164 74" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 436 74 L 164 74" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />

      <rect x={440} y={54} width={100} height={38} rx={19} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={490} y={78} fontFamily={FONT_MONO} fontSize={13} fontWeight="800" fill={accent} textAnchor="middle">10</text>
      <text x={490} y={110} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#64748B" textAnchor="middle">ربح هذا العام</text>

      <rect x={60} y={54} width={100} height={38} rx={19} fill={badgeBg} stroke={accent} strokeWidth={2.5} />
      <text x={110} y={78} fontFamily={FONT_MONO} fontSize={13} fontWeight="800" fill="#0F172A" textAnchor="middle">10.5</text>
      <text x={110} y={110} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#64748B" textAnchor="middle">ربح العام القادم</text>

      <circle cx={tokenX} cy={74} r={6} fill={accent} />

      <rect x={210} y={134} width={180} height={10} rx={5} fill="#E2E8F0" />
      <rect x={210} y={134} width={barW} height={10} rx={5} fill={accent} />
      <text x={300} y={156} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#334155" textAnchor="middle">
        النتيجة
      </text>
      <text x={300} y={173} fontFamily={FONT_MONO} fontSize={13} fontWeight="700" fill="#059669" textAnchor="middle">105</text>

      <g transform={`translate(540 132) scale(${pulseScale}) translate(-540 -132)`}>
        <path d="M 540 116 L 526 130 L 554 130 Z" fill="#DC2626" />
        <path d="M 540 116 L 540 148" stroke="#DC2626" strokeWidth={3} fill="none" />
        <path d="M 522 132 L 558 132" stroke="#DC2626" strokeWidth={3} fill="none" />
      </g>
      <text x={540} y={168} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#DC2626" textAnchor="middle">
        تحذير: لا تقسم
      </text>
      <text x={540} y={181} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#DC2626" textAnchor="middle">10</text>
      <text x={540} y={193} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#DC2626" textAnchor="middle">
        مباشرة
      </text>
    </svg>
  );
};

export const Scene08GordonTrapAndEgx = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("warning_pitfall");
  const cues = fullCues.scenes?.scene8?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 11.35 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 50.28 });

  const whiteboardRows = [
    { enterSec: 12.98, content: <>التريكة: إذا أعطاك ربح هذا العام <Ltr>10</Ltr> بنمو <Ltr>5%</Ltr> وعائد <Ltr>15%</Ltr>، لا تقسم <Ltr>10</Ltr> أبداً!</> },
    { enterSec: 32.44, content: <>الخطوة 1 (تجهيز ربح العام القادم): <Ltr>10</Ltr> <Ltr>×</Ltr> (<Ltr>1</Ltr> <Ltr>+</Ltr> <Ltr>0.05</Ltr>) = <Ltr>10.5</Ltr> جنيه</> },
    { enterSec: 50.28, content: <>الخطوة 2 (السعر العادل): <Ltr>10.5</Ltr> <Ltr>÷</Ltr> (<Ltr>0.15</Ltr> <Ltr>−</Ltr> <Ltr>0.05</Ltr>) = <Ltr>10.5</Ltr> <Ltr>÷</Ltr> <Ltr>0.10</Ltr> = <Ltr>105</Ltr> جنيهات تماماً</> },
  ];

  const cards = [
    { id: "c1", sticker: "alarm_clock", title: "فحص صيغة المسألة فوراً", body: <>ربح هذا العام <Ltr>=</Ltr> اضرب في <Ltr>(1 + g)</Ltr> أولاً؛ الربح المتوقع للعام القادم <Ltr>=</Ltr> عوّض مباشرة.</> },
    { id: "c2", sticker: "books", title: "تكليف البورصة المصرية 2025", body: <>كل فريق من <Ltr>10</Ltr> طلاب يختار قطاعاً عبر موقع معلومات مباشر مصر؛ كل طالب شركة أو بنك مختلف بلا تكرار: بيانات وكود ولوجو ومبلغ ومعدل العائد.</> },
  ];

  return (
    <V3SceneShell
      mood="warning_pitfall"
      lessonLabel={LESSON_LABEL}
      sectionTitle="8 · تريكة جوردون وتكليف البورصة"
      footerLabel={footerLabel}
      sceneNum={8}
      totalScenes={TOTAL_SCENES}
      from={from}
      duration={duration}
      totalFrames={totalFrames}
      fps={fps}
      audioFile="audio/scene8.wav"
      enterSfx="whoosh_soft"
    >
      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <HeroHeader badge="احذر الفخ + التكليف العملي" title="تريكة توزيعات هذا العام وتكليف البورصة 2025" subtitle={null} mood="warning_pitfall" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="fire" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <GordonTrapSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <CueMotionBox state={wbState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 12px" style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          {whiteboardRows.map((row) => {
            const rowOp = interpolate(frame, [row.enterSec * fps - 6, row.enterSec * fps + 10], [0.22, 1], CLAMP);
            return (
              <div key={row.enterSec} style={{ padding: "4px 8px", borderRadius: 8, background: "#F8FAFC", border: "1px solid #E2E8F0", opacity: rowOp, fontFamily: FONT_AR, fontSize: 12.2, fontWeight: 700, color: "#0F172A", direction: "rtl", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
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
        icon="✅"
        title="انتبه لصيغة السؤال: ربح هذا العام يُضرب في (1 + النمو) ليصبح 10.5، والنتيجة 105 جنيهات"
        pill={<CalmBadge label="105 جنيهات" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
