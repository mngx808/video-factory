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

const StockReturnFunnelSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 0.5, fps * 12], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 2, fps * 20], [520, 300], CLAMP);
  const badgeScale = interpolate(frame, [fps * 18, fps * 22], [0.85, 1], CLAMP);
  const trackProg = interpolate(frame, [fps * 10, fps * 24], [0, 1], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={212} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        مصدرا عائد السهم
      </text>

      <path d="M 60 78 L 290 78" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 60 78 L 290 78" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <circle cx={60} cy={78} r={20} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={60} y={82} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">
        1
      </text>
      <text x={175} y={102} fontFamily={FONT_AR} fontSize={11} fill="#334155" textAnchor="middle">
        التغير السعري
      </text>
      <text x={175} y={118} fontFamily={FONT_AR} fontSize={10} fill="#64748B" textAnchor="middle">
        سعر البيع ناقص سعر الشراء
      </text>

      <path d="M 540 78 L 310 78" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 540 78 L 310 78" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <circle cx={540} cy={78} r={20} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={540} y={82} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">
        2
      </text>
      <text x={425} y={102} fontFamily={FONT_AR} fontSize={11} fill="#334155" textAnchor="middle">
        التوزيعات النقدية
      </text>
      <text x={425} y={118} fontFamily={FONT_AR} fontSize={10} fill="#64748B" textAnchor="middle">
        ممتازة ثابتة عادية متغيرة
      </text>

      <circle cx={tokenX} cy={78} r={7} fill={accent} />

      <g transform={`translate(300, 150) scale(${badgeScale})`}>
        <rect x={-30} y={-20} width={60} height={40} rx={8} fill={badgeBg} stroke={accent} strokeWidth={2} />
        <text x={0} y={6} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
          إجمالي
        </text>
        <text x={0} y={20} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
          عائد السهم
        </text>
      </g>

      <path d="M 40 160 L 560 160" stroke="#CBD5E1" strokeWidth={2} fill="none" />
      <path d="M 40 160 L 560 160" stroke={accent} strokeWidth={2} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - trackProg)} fill="none" />
      {[0, 1, 2, 3, 4].map((i) => {
        const cx = 40 + (i * 130);
        const nodeProg = interpolate(frame, [fps * (12 + i * 2), fps * (16 + i * 2)], [0, 1], CLAMP);
        return (
          <g key={i}>
            <circle cx={cx} cy={160} r={9} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
            <text x={cx} y={164} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill={accent} textAnchor="middle" opacity={nodeProg}>
              {i + 1}
            </text>
            <text x={cx} y={180} fontFamily={FONT_AR} fontSize={9} fill="#64748B" textAnchor="middle" opacity={nodeProg}>
              مسألة
            </text>
          </g>
        );
      })}

      <text x={300} y={194} fontFamily={FONT_AR} fontSize={10} fill="#64748B" textAnchor="middle">
        تسع مسائل قادمة
      </text>
    </svg>
  );
};

export const Scene01StockReturnSources = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("hook_excited");
  const cues = fullCues.scenes?.scene1?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 47.42 });

  const cards = [
    { id: "c1", sticker: "chart_up", title: "المصدر 1: التغير السعري (رأسمالي)", body: "الفرق بين سعر البيع وسعر الشراء؛ قد يكون مكسباً رأسمالياً أو خسارة عند هبوط السوق." },
    { id: "c2", sticker: "coin", title: "المصدر 2: التوزيعات النقدية الجارية", body: "توزيعات الأرباح عن كل سهم؛ تكون ثابتة في الأسهم الممتازة ومتغيرة في الأسهم العادية." },
  ];

  return (
    <V3SceneShell
      mood="hook_excited"
      lessonLabel={LESSON_LABEL}
      sectionTitle="1 · مصدرا عائد الأسهم وخريطة الحلقة"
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
            <HeroHeader badge="الحلقة الرابعة · الفصل الرابع" title="مصدرا العائد في الأسهم وتقييمها العادل" subtitle={null} mood="hook_excited" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="rocket" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <StockReturnFunnelSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        title="عائد أي سهم يأتي من مصدرين: التغير السعري الرأسمالي والتوزيعات النقدية الجارية"
        pill={<CalmBadge label="تسع مسائل" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

const PortfolioStackingSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 0.5, fps * 12], [0, 1], CLAMP);
  const bar1W = interpolate(frame, [fps * 2, fps * 10], [0, 120], CLAMP);
  const bar2W = interpolate(frame, [fps * 4, fps * 12], [0, 160], CLAMP);
  const token1X = interpolate(frame, [fps * 6, fps * 14], [140, 260], CLAMP);
  const token2X = interpolate(frame, [fps * 8, fps * 16], [380, 500], CLAMP);
  const badge1Scale = interpolate(frame, [fps * 10, fps * 14], [0.85, 1], CLAMP);
  const badge2Scale = interpolate(frame, [fps * 12, fps * 16], [0.85, 1], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={182} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        عائد المحفظة بدون تجزئة
      </text>

      <text x={60} y={62} fontFamily={FONT_AR} fontSize={11} fill="#334155">
        المسألة
      </text>
      <text x={90} y={62} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#334155" textAnchor="start">
        1
      </text>
      <text x={60} y={76} fontFamily={FONT_AR} fontSize={10} fill="#64748B">
        البداية
      </text>
      <text x={100} y={76} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="start">
        50,000
      </text>
      <rect x={60} y={90} width={120} height={20} rx={4} fill="#E2E8F0" />
      <rect x={60} y={90} width={bar1W} height={20} rx={4} fill={accent} />
      <text x={60 + bar1W} y={104} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="start">
        60,000
      </text>
      <rect x={180} y={90} width={40} height={12} rx={4} fill="#34D399" />
      <text x={200} y={102} fontFamily={FONT_MONO} fontSize={9} fontWeight="700" fill="#0F172A" textAnchor="start">
        +10,000
      </text>
      <text x={220} y={90} fontFamily={FONT_AR} fontSize={10} fill="#64748B">
        رأسمالي
      </text>
      <circle cx={token1X} cy={100} r={6} fill={accent} />

      <g transform={`translate(460, 100) scale(${badge1Scale})`}>
        <rect x={-22} y={-14} width={44} height={28} rx={6} fill={badgeBg} stroke={accent} strokeWidth={2} />
        <text x={0} y={6} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
          30%
        </text>
      </g>

      <text x={60} y={122} fontFamily={FONT_AR} fontSize={11} fill="#334155">
        المسألة
      </text>
      <text x={90} y={122} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#334155" textAnchor="start">
        2
      </text>
      <text x={60} y={136} fontFamily={FONT_AR} fontSize={10} fill="#64748B">
        البداية
      </text>
      <text x={100} y={136} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="start">
        200,000
      </text>
      <rect x={60} y={150} width={160} height={20} rx={4} fill="#E2E8F0" />
      <rect x={60} y={150} width={bar2W} height={20} rx={4} fill={accent} />
      <text x={60 + bar2W} y={164} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="start">
        250,000
      </text>
      <rect x={220} y={150} width={50} height={12} rx={4} fill="#34D399" />
      <text x={245} y={162} fontFamily={FONT_MONO} fontSize={9} fontWeight="700" fill="#0F172A" textAnchor="start">
        +50,000
      </text>
      <text x={270} y={150} fontFamily={FONT_AR} fontSize={10} fill="#64748B">
        رأسمالي
      </text>
      <circle cx={token2X} cy={160} r={6} fill={accent} />

      <g transform={`translate(460, 160) scale(${badge2Scale})`}>
        <rect x={-22} y={-14} width={44} height={28} rx={6} fill={badgeBg} stroke={accent} strokeWidth={2} />
        <text x={0} y={6} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
          45%
        </text>
      </g>

      <rect x={2} y={176} width={596} height={2} stroke="#E2E8F0" strokeWidth={1} fill="none" />
      <text x={300} y={191} fontFamily={FONT_AR} fontSize={10} fill="#0F172A" textAnchor="middle">
        القانون: (النهاية ناقص البداية زائد التوزيعات) مقسوماً على البداية
      </text>
    </svg>
  );
};

export const Scene02PortfolioNoSplit = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes?.scene2?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 12.78 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 56.61 });

  const whiteboardRows = [
    { enterSec: 13.7, content: "القانون معدل العائد القيمة بالنهاية ناقص القيمة بالبداية زائد إجمالي التوزيعات مقسومة على القيمة بالبداية" },
    { enterSec: 34.69, content: <>مسألة 1 (<Ltr>500</Ltr> سهم: <Ltr>100 → 120</Ltr>، توزيع <Ltr>10</Ltr>): البداية <Ltr>50,000</Ltr> النهاية <Ltr>60,000</Ltr> توزيع <Ltr>5,000</Ltr></> },
    { enterSec: 51.13, content: <>المعدل 1: (<Ltr>10,000</Ltr> زائد <Ltr>5,000</Ltr>) يساوي <Ltr>15,000</Ltr> مقسومة على <Ltr>50,000</Ltr> تساوي <Ltr>30%</Ltr> (انتباه: مبلغ العائد مقابل إجمالي العائد)</> },
    { enterSec: 67.56, content: <>مسألة 2 (<Ltr>1,000</Ltr> سهم: <Ltr>200 → 250</Ltr>، توزيع <Ltr>40</Ltr>): (<Ltr>50,000</Ltr> زائد <Ltr>40,000</Ltr>) يساوي <Ltr>90,000</Ltr> مقسومة على <Ltr>200,000</Ltr> تساوي <Ltr>45%</Ltr></> },
  ];

  const cards = [
    { id: "c1", sticker: "magnifying_glass", title: "تنبيه مسمى مبلغ العائد", body: <>في ملف السكشن والامتحان: المكسب الرأسمالي (<Ltr>10,000</Ltr>) يسمى مبلغ العائد، ثم تضاف التوزيعات بالمعدل.</> },
    { id: "c2", sticker: "check_mark", title: "ملاحظة الكشكول والنتيجة", body: <>في الكشكول يُسمى المجموع (<Ltr>15,000</Ltr>) إجمالي العائد، ونتائج المسألتين <Ltr>30%</Ltr> و<Ltr>45%</Ltr>.</> },
  ];

  return (
    <V3SceneShell
      mood="concept_thinking"
      lessonLabel={LESSON_LABEL}
      sectionTitle="2 · عائد محفظة الأسهم (بدون تجزئة)"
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
            <HeroHeader badge="القانون العام" title="حل مسألتي السكشن لمحفظة الأسهم" subtitle={null} mood="concept_thinking" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="bar_chart" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <PortfolioStackingSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <CueMotionBox state={wbState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 12px" style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          {whiteboardRows.map((row) => {
            const rowOp = interpolate(frame, [row.enterSec * fps - 6, row.enterSec * fps + 10], [0, 1], CLAMP);
            return (
              <div key={row.enterSec} style={{ padding: "4px 8px", borderRadius: 8, background: "#F8FAFC", border: "1px solid #E2E8F0", opacity: rowOp, fontFamily: FONT_AR, fontSize: 12.2, fontWeight: 700, color: "#0F172A", direction: "rtl", lineHeight: 1.4 }}>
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
        title="تذكر الفرق المصطلحي بالسكشن: مبلغ العائد هو المكسب الرأسمالي قبل إضافة التوزيعات"
        pill={<CalmBadge label="ثلاثون في المئة وخمسة وأربعون في المئة" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
