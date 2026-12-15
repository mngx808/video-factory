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

const SCENE_SVG_H = 208;

const YtmSignSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 18], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 2, fps * 25], [490, 110], CLAMP);
  const barW = interpolate(frame, [fps * 5, fps * 30], [0, 180], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        منطق العائد حتى الاستحقاق
      </text>

      <line x1={40} y1={46} x2={560} y2={46} stroke="#CBD5E1" strokeWidth={2} />
      <text x={40} y={42} fontFamily={FONT_AR} fontSize={11} fill="#64748B" textAnchor="start">الزمن المتبقي</text>
      <text x={560} y={42} fontFamily={FONT_AR} fontSize={11} fill="#64748B" textAnchor="end">الاستحقاق</text>

      <path d="M 40 78 L 560 78" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 40 78 L 560 78" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />

      <circle cx={40} cy={78} r={22} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={40} y={82} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill={accent} textAnchor="middle">170</text>

      <circle cx={560} cy={78} r={22} fill={badgeBg} stroke={accent} strokeWidth={2.5} />
      <text x={560} y={82} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">200</text>

      <circle cx={tokenX} cy={78} r={6} fill={accent} />

      <rect x={210} y={136} width={180} height={10} rx={5} fill="#E2E8F0" />
      <rect x={210} y={136} width={barW} height={10} rx={5} fill={accent} />

      <text x={300} y={176} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#334155" textAnchor="middle">
        الربح الرأسمالي يُجمع في البسط
      </text>
    </svg>
  );
};

export const Scene03YtmLogicAndSigns = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("warning_pitfall");
  const cues = fullCues.scenes?.scene3?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 40.0 });

  const cards = [
    {
      id: "c1",
      sticker: "balance_scale",
      title: "قاعدة الإشارة الحاسمة",
      body: "الاسمية أكبر من السوقية تعني ربحاً رأسمالياً يُجمع؛ والاسمية أصغر تعني خسارة رأسمالية تُطرح.",
    },
    {
      id: "c2",
      sticker: "hourglass",
      title: "تريكة السنوات والخطوات الأربع",
      body: "المقام هو المتبقي (الكلي − المنقضي)، والحل: كوبون ثم متوسط ربح أو خسارة ثم متوسط استثمار ثم القانون.",
    },
  ];

  return (
    <V3SceneShell
      mood="warning_pitfall"
      lessonLabel={LESSON_LABEL}
      sectionTitle="3 · منطق العائد حتى الاستحقاق وقاعدة الإشارة"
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
            <HeroHeader badge="المؤشر الثاني للعائد للاستحقاق" title="لماذا نجمع بالخصم ونطرح بالعلاوة؟" subtitle={null} mood="warning_pitfall" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="lightbulb" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <YtmSignSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        title="الاسمية أكبر من السوقية تعني جمع الربح، والاسمية أصغر تعني طرح الخسارة، ونقسم على المتبقي فقط"
        pill={<CalmBadge label="قاعدة الإشارة" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

const YtmOppositeSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 18], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 2, fps * 25], [490, 110], CLAMP);
  const barW = interpolate(frame, [fps * 5, fps * 30], [0, 180], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={182} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        مقارنة الحالتين المتعاكستين
      </text>

      <line x1={40} y1={46} x2={560} y2={46} stroke="#CBD5E1" strokeWidth={2} />
      <text x={40} y={42} fontFamily={FONT_AR} fontSize={11} fill="#64748B" textAnchor="start">السعر السوقي</text>
      <text x={560} y={42} fontFamily={FONT_AR} fontSize={11} fill="#64748B" textAnchor="end">القيمة الاسمية</text>

      <path d="M 40 78 L 560 78" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 40 78 L 560 78" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />

      <circle cx={40} cy={78} r={22} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={40} y={82} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill={accent} textAnchor="middle">170</text>

      <circle cx={560} cy={78} r={22} fill={badgeBg} stroke={accent} strokeWidth={2.5} />
      <text x={560} y={82} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">200</text>

      <circle cx={tokenX} cy={78} r={6} fill={accent} />

      <rect x={210} y={136} width={180} height={10} rx={5} fill="#E2E8F0" />
      <rect x={210} y={136} width={barW} height={10} rx={5} fill={accent} />

      <text x={300} y={176} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#334155" textAnchor="middle">
        العائد يتقلب حسب الإشارة في البسط
      </text>
    </svg>
  );
};

export const Scene04YtmOppositeCases = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("aha_surprised");
  const cues = fullCues.scenes?.scene4?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 8.0 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 40.0 });

  const whiteboardRows = [
    { enterSec: 14.36, content: <>معطيات مشتركة: اسمية <Ltr>200</Ltr> × <Ltr>10%</Ltr> = <Ltr>20</Ltr> جنيهاً | المتبقي <Ltr>6</Ltr> سنوات | متوسط الفرق: <Ltr>30 ÷ 6 = 5</Ltr></> },
    { enterSec: 43.07, content: <>حالة 1 (سوق <Ltr>170</Ltr>، خصم): متوسط استثمار <Ltr>(170+200)÷2 = 185</Ltr> → <Ltr>(20+5) ÷ 185 = 13.51% ≈ 13.5%</Ltr></> },
    { enterSec: 71.78, content: <>حالة 2 (سوق <Ltr>230</Ltr>، علاوة): متوسط استثمار <Ltr>(230+200)÷2 = 215</Ltr> → <Ltr>(20−5) ÷ 215 = 6.98% ≈ 7%</Ltr></> },
  ];

  const cards = [
    {
      id: "c1",
      sticker: "chart_up",
      title: <>نتيجة الشراء بخصم (<Ltr>170</Ltr> جنيه)</>,
      body: <>العائد <Ltr>13.51%</Ltr> أعلى من الكوبون <Ltr>10%</Ltr> لوجود ربح رأسمالي <Ltr>+5</Ltr> جنيهات سنوياً.</>,
    },
    {
      id: "c2",
      sticker: "chart_down",
      title: <>نتيجة الشراء بعلاوة (<Ltr>230</Ltr> جنيه)</>,
      body: <>العائد <Ltr>6.98%</Ltr> أقل من الكوبون <Ltr>10%</Ltr> لوجود خسارة رأسمالية <Ltr>-5</Ltr> جنيهات سنوياً.</>,
    },
  ];

  return (
    <V3SceneShell
      mood="aha_surprised"
      lessonLabel={LESSON_LABEL}
      sectionTitle="4 · مسألتا المذكرة المتعاكستان (الخصم مقابل العلاوة)"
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
            <HeroHeader badge="مقارنة مزدوجة حية" title="نفس السند بسعر الخصم مقابل سعر العلاوة" subtitle={null} mood="aha_surprised" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="balance_scale" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <YtmOppositeSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        title="نفس الكوبون عشرين جنيهاً لكن الإشارة قلبت العائد من الربح إلى الخسارة"
        pill={<CalmBadge label="حالتان عكسيتان" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
