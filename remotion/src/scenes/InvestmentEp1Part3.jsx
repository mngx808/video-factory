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

const ApartmentVsSharesSvg = ({ frame, fps, accent, badgeBg }) => {
  const seconds = frame / fps;

  // Draw-on connecting segments cleanly flanking circle at cx=256, r=24 [4.5s..12s]
  const seg1Prog = interpolate(seconds, [4.5, 8.0], [0, 1], CLAMP);
  const seg2Prog = interpolate(seconds, [8.0, 12.0], [0, 1], CLAMP);
  const circleOpacity = interpolate(seconds, [4.0, 5.5], [0, 1], CLAMP);

  // Animated splitting block [16.5s..22s] + liquidity bars [20s..38s]
  const splitProgress = interpolate(seconds, [16.5, 22.0], [0, 1], CLAMP);
  const unifiedOpacity = interpolate(splitProgress, [0, 1], [1, 0], CLAMP);
  const tileOpacity = interpolate(splitProgress, [0.15, 1], [0, 1], CLAMP);
  const pulseWidth = interpolate(seconds, [20.0, 38.0], [0, 94], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={238} style={{ display: "block", direction: "ltr" }}>
      {/* Outer canvas */}
      <rect x={1} y={1} width={598} height={203} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      {/* LEFT: Physical Assets */}
      <g>
        <text x={104} y={24} fontFamily={FONT_AR} fontSize={14.5} fontWeight="700" fill="#0F172A" textAnchor="middle">العقارات والآلات</text>
        <rect x={34} y={44} width={140} height={96} rx={6} fill="#64748B" />
        {/* Roof */}
        <path d="M34,44 L104,34 L174,44 Z" fill="#475569" />
        {/* Door */}
        <rect x={93} y={108} width={22} height={32} rx={3} fill="#94A3B8" />
        {/* 6 windows */}
        <rect x={46} y={62} width={14} height={14} rx={2} fill="#CBD5E1" />
        <rect x={148} y={62} width={14} height={14} rx={2} fill="#CBD5E1" />
        <rect x={46} y={88} width={14} height={14} rx={2} fill="#CBD5E1" />
        <rect x={148} y={88} width={14} height={14} rx={2} fill="#CBD5E1" />
        <rect x={76} y={74} width={14} height={14} rx={2} fill="#CBD5E1" />
        <rect x={118} y={74} width={14} height={14} rx={2} fill="#CBD5E1" />
        {/* Dashed divider slash */}
        <path d="M104,44 L104,140" stroke="#F8FAFC" strokeWidth={2} strokeDasharray="5,4" opacity={0.85} />
        <text x={104} y={181} fontFamily={FONT_AR} fontSize={12.5} fill="#475569" fontWeight="600" textAnchor="middle">لا تتجزأ · بيعها يستغرق شهوراً</text>
      </g>

      {/* CENTER: مقابل (non-crossing segments around circle) */}
      <g>
        <path d="M 180 96 L 230 96" stroke={accent} strokeWidth={3} pathLength={50} strokeDasharray={50} strokeDashoffset={50 * (1 - seg1Prog)} fill="none" />
        <circle cx={256} cy={96} r={24} fill="#FFFFFF" stroke={accent} strokeWidth={2} opacity={circleOpacity} />
        <text x={256} y={101} fontFamily={FONT_AR} fontSize={13.5} fontWeight="700" fill={accent} textAnchor="middle" opacity={circleOpacity}>مقابل</text>
        <path d="M 282 96 L 326 96" stroke={accent} strokeWidth={3} pathLength={44} strokeDasharray={44} strokeDashoffset={44 * (1 - seg2Prog)} fill="none" />
        <path d="M 334 96 L 324 90 L 324 102 Z" fill={accent} opacity={seg2Prog > 0.2 ? 1 : 0} />
      </g>

      {/* RIGHT: Financial Assets */}
      <g>
        <text x={456} y={24} fontFamily={FONT_AR} fontSize={14.5} fontWeight="700" fill="#0F172A" textAnchor="middle">الأصول المالية</text>

        {/* Unified block before split */}
        <g opacity={unifiedOpacity}>
          <rect x={340} y={44} width={232} height={108} rx={10} fill="#E2E8F0" stroke="#CBD5E1" strokeWidth={1.5} />
          <text x={456} y={102} fontFamily={FONT_AR} fontSize={14} fontWeight="700" fill="#475569" textAnchor="middle">أصل مالي قابل للتجزئة الفورية</text>
        </g>

        {/* Tile 1: 10 أسهم */}
        <g opacity={tileOpacity}>
          <rect x={340} y={44} width={110} height={50} rx={8} fill="#4F46E5" />
          <text x={395} y={60} fontFamily={FONT_MONO} fontSize={15} fontWeight="700" fill="#FFFFFF" textAnchor="middle">10</text>
          <text x={395} y={76} fontFamily={FONT_AR} fontSize={12} fill="#FFFFFF" textAnchor="middle">أسهم</text>
          <rect x={348} y={84} width={94} height={4} rx={2} fill="#FFFFFF" opacity={0.28} />
          <rect x={348} y={84} width={pulseWidth} height={4} rx={2} fill="#34D399" />
        </g>

        {/* Tile 2: 100 سهم */}
        <g opacity={tileOpacity}>
          <rect x={462} y={44} width={110} height={50} rx={8} fill="#0284C7" />
          <text x={517} y={60} fontFamily={FONT_MONO} fontSize={15} fontWeight="700" fill="#FFFFFF" textAnchor="middle">100</text>
          <text x={517} y={76} fontFamily={FONT_AR} fontSize={12} fill="#FFFFFF" textAnchor="middle">سهم</text>
          <rect x={470} y={84} width={94} height={4} rx={2} fill="#FFFFFF" opacity={0.28} />
          <rect x={470} y={84} width={pulseWidth} height={4} rx={2} fill="#34D399" />
        </g>

        {/* Tile 3: السندات */}
        <g opacity={tileOpacity}>
          <rect x={340} y={102} width={110} height={50} rx={8} fill="#059669" />
          <text x={395} y={124} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#FFFFFF" textAnchor="middle">السندات</text>
          <rect x={348} y={142} width={94} height={4} rx={2} fill="#FFFFFF" opacity={0.28} />
          <rect x={348} y={142} width={pulseWidth} height={4} rx={2} fill="#34D399" />
        </g>

        {/* Tile 4: أذون الخزانة */}
        <g opacity={tileOpacity}>
          <rect x={462} y={102} width={110} height={50} rx={8} fill="#7C3AED" />
          <text x={517} y={124} fontFamily={FONT_AR} fontSize={12.5} fontWeight="700" fill="#FFFFFF" textAnchor="middle">أذون الخزانة</text>
          <rect x={470} y={142} width={94} height={4} rx={2} fill="#FFFFFF" opacity={0.28} />
          <rect x={470} y={142} width={pulseWidth} height={4} rx={2} fill="#34D399" />
        </g>

        <rect x={344} y={164} width={224} height={26} rx={13} fill={badgeBg} stroke={accent} strokeWidth={1.2} />
        <text x={456} y={181} fontFamily={FONT_AR} fontSize={12} fill="#065F46" fontWeight="700" textAnchor="middle">سهولة التجزئة · بيع في ثوانٍ</text>
      </g>
    </svg>
  );
};

export const Scene05FinancialVsPhysical = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("aha_surprised");
  const cues = fullCues.scenes?.scene5?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.assetsSvgCard || { enterSec: 0.5 });
  const kpiStates = getGroupCueStates(frame, fps, duration, cues.kpiCards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 40.0 });

  const kpis = [
    {
      id: "k1",
      sticker: "scissors",
      title: <><Ltr>1</Ltr> · سهولة التجزئة</>,
      body: <>لا تبيع غرفة من شقة، لكن تشتري أو تبيع <Ltr>10</Ltr> أو <Ltr>100</Ltr> سهم فقط.</>,
    },
    {
      id: "k2",
      sticker: "hourglass",
      title: <><Ltr>2</Ltr> · قصر فترة الاحتفاظ</>,
      body: "فترة الاحتفاظ بها أقصر مقارنة بالعقار الذي يحتاج سنوات لتقليبه.",
    },
    {
      id: "k3",
      sticker: "zap",
      title: <><Ltr>3</Ltr> · سرعة الرواج والسيولة</>,
      body: "السهم في البورصة يُباع بضغطة زر في ثوانٍ مقابل شهور للعقار.",
    },
    {
      id: "k4",
      sticker: "magnifying_glass",
      title: <><Ltr>4</Ltr> · وفرة المعلومات</>,
      body: "أسعار الأسهم والقوائم المالية للشركات منشورة وواضحة للجميع يومياً.",
    },
  ];

  return (
    <V3SceneShell
      mood="aha_surprised"
      lessonLabel={LESSON_LABEL}
      sectionTitle="5 · الأصول المالية والمادية"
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
        <HeroHeader
          badge="أنواع الأصول"
          title="الأصول المالية مقابل الأصول المادية"
          subtitle="لماذا تتفوق الأسهم والسندات وأذون الخزانة على العقارات والآلات؟"
          mood="aha_surprised"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 10, marginBottom: 10 }}>
        <SurfaceCard borderAccent={palette.accent} padding="10px 12px" bg="#FFFFFF">
          <ApartmentVsSharesSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
        {kpis.map((k, i) => {
          const state = kpiStates[i] || { opacity: 0, scale: 1, translateY: 20 };
          return (
            <CueMotionBox key={k.id} state={state} style={{ marginBottom: 0 }}>
              <SurfaceCard
                padding="12px 13px"
                borderAccent={state?.isActive ? palette.accent : "#CBD5E1"}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  direction: "rtl",
                  height: "100%",
                  minHeight: 96,
                  boxSizing: "border-box",
                  boxShadow: state?.isActive ? "0 10px 22px -6px rgba(5, 150, 105, 0.22)" : undefined,
                }}
              >
                <AnimatedSticker name={k.sticker} size={24} loop={false} delay={2} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: "700", color: "#0F172A" }}>{k.title}</div>
                  <div style={{ fontFamily: FONT_AR, fontSize: 12.2, color: "#334155", marginTop: 3, lineHeight: 1.48 }}>{k.body}</div>
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}
      </div>

      <CueCalloutBanner
        state={calloutState}
        icon="✨"
        title="الأصول المالية تجمع بين التجزئة والسيولة السريعة ووضوح المعلومات يومياً"
        pill={<CalmBadge label={<><Ltr>4</Ltr> مزايا</>} accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 4 }}
      />
    </V3SceneShell>
  );
};
