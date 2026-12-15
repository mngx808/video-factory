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

const DualAssetSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 0.5, fps * 12], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 13, fps * 22], [110, 490], CLAMP);
  const tile1Prog = interpolate(frame, [fps * 20, fps * 28], [0, 1], CLAMP);
  const tile2Prog = interpolate(frame, [fps * 26, fps * 36], [0, 1], CLAMP);
  const tile3Prog = interpolate(frame, [fps * 32, fps * 45], [0, 1], CLAMP);
  const tile4Prog = interpolate(frame, [fps * 38, fps * 55], [0, 1], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={208} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      {/* Left: Physical Assets */}
      <text x={104} y={24} fontFamily={FONT_AR} fontSize={12.5} fontWeight="700" fill="#0F172A" textAnchor="middle">
        الأصول المادية
      </text>

      {/* Apartment building */}
      <path d="M 34 144 L 104 44 L 174 144 Z" fill="#FFFFFF" stroke="#DC2626" strokeWidth={2} />
      <rect x={74} y={114} width={32} height={30} rx={4} fill="#FFFFFF" stroke="#DC2626" strokeWidth={2} />
      <rect x={46} y={74} width={24} height={24} rx={2} fill="#FEE2E2" stroke="#DC2626" strokeWidth={1} />
      <rect x={82} y={74} width={24} height={24} rx={2} fill="#FEE2E2" stroke="#DC2626" strokeWidth={1} />
      <rect x={118} y={74} width={24} height={24} rx={2} fill="#FEE2E2" stroke="#DC2626" strokeWidth={1} />
      <rect x={46} y={104} width={24} height={24} rx={2} fill="#FEE2E2" stroke="#DC2626" strokeWidth={1} />
      <rect x={82} y={104} width={24} height={24} rx={2} fill="#FEE2E2" stroke="#DC2626" strokeWidth={1} />
      <rect x={118} y={104} width={24} height={24} rx={2} fill="#FEE2E2" stroke="#DC2626" strokeWidth={1} />

      <path d="M 34 144 L 174 44" stroke="#DC2626" strokeWidth={3} strokeDasharray={200} strokeDashoffset={200 * (1 - drawProg)} fill="none" />
      <text x={104} y={156} fontFamily={FONT_AR} fontSize={11} fill="#DC2626" textAnchor="middle">
        شقة بمليون
      </text>
      <text x={104} y={170} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#DC2626" textAnchor="middle">
        1,000,000
      </text>
      <text x={104} y={185} fontFamily={FONT_AR} fontSize={11} fill="#DC2626" textAnchor="middle">
        لا تتجزأ لخمسين ألفاً
      </text>

      {/* Center connector */}
      <path d="M 180 95 L 430 95" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 180 95 L 430 95" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <path d="M 424 88 L 430 95 L 424 102 Z" fill={accent} />
      <circle cx={tokenX} cy={95} r={7} fill={accent} />

      {/* Right: Financial Assets */}
      <text x={510} y={24} fontFamily={FONT_AR} fontSize={12.5} fontWeight="700" fill="#0F172A" textAnchor="middle">
        الأصول المالية
      </text>

      {/* 2x2 tile grid */}
      <g opacity={tile1Prog} style={{ transform: `translateY(${20 * (1 - tile1Prog)}px)` }}>
        <rect x={338} y={42} width={116} height={56} rx={8} fill="#FFFFFF" stroke="#059669" strokeWidth={1.5} />
        <text x={396} y={58} fontFamily={FONT_MONO} fontSize={13} fontWeight="800" fill="#059669" textAnchor="middle">10</text>
        <text x={396} y={74} fontFamily={FONT_AR} fontSize={11} fill="#059669" textAnchor="middle">أسهم</text>
        <rect x={346} y={86} width={100} height={6} rx={3} fill="#E2E8F0" />
        <rect x={346} y={86} width={100 * tile1Prog} height={6} rx={3} fill="#059669" />
      </g>

      <g opacity={tile2Prog} style={{ transform: `translateY(${20 * (1 - tile2Prog)}px)` }}>
        <rect x={462} y={42} width={116} height={56} rx={8} fill="#FFFFFF" stroke="#059669" strokeWidth={1.5} />
        <text x={520} y={58} fontFamily={FONT_MONO} fontSize={13} fontWeight="800" fill="#059669" textAnchor="middle">100</text>
        <text x={520} y={74} fontFamily={FONT_AR} fontSize={11} fill="#059669" textAnchor="middle">سهم</text>
        <rect x={470} y={86} width={100} height={6} rx={3} fill="#E2E8F0" />
        <rect x={470} y={86} width={100 * tile2Prog} height={6} rx={3} fill="#059669" />
      </g>

      <g opacity={tile3Prog} style={{ transform: `translateY(${20 * (1 - tile3Prog)}px)` }}>
        <rect x={338} y={100} width={116} height={56} rx={8} fill="#FFFFFF" stroke="#059669" strokeWidth={1.5} />
        <text x={396} y={116} fontFamily={FONT_AR} fontSize={11} fill="#059669" textAnchor="middle">السندات</text>
        <rect x={346} y={130} width={100} height={6} rx={3} fill="#E2E8F0" />
        <rect x={346} y={130} width={100 * tile3Prog} height={6} rx={3} fill="#059669" />
      </g>

      <g opacity={tile4Prog} style={{ transform: `translateY(${20 * (1 - tile4Prog)}px)` }}>
        <rect x={462} y={100} width={116} height={56} rx={8} fill="#FFFFFF" stroke="#059669" strokeWidth={1.5} />
        <text x={520} y={116} fontFamily={FONT_AR} fontSize={11} fill="#059669" textAnchor="middle">أذون الخزانة</text>
        <rect x={470} y={130} width={100} height={6} rx={3} fill="#E2E8F0" />
        <rect x={470} y={130} width={100 * tile4Prog} height={6} rx={3} fill="#059669" />
      </g>

      {/* Bottom status pill */}
      <rect x={338} y={158} width={240} height={36} rx={8} fill={badgeBg} stroke={accent} strokeWidth={1.5} />
      <text x={458} y={180} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#0F172A" textAnchor="middle">
        أصول مالية مرنة وسريعة التسييل
      </text>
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
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 57.9 });

  const cards = [
    {
      id: "c1",
      sticker: "scissors",
      title: "سهولة التجزئة",
      body: <>لا تبيع شرفة من شقة بمليون؛ لكن تبيع <Ltr>10</Ltr> أو <Ltr>100</Ltr> سهم حسب حاجتك لـ <Ltr>50,000</Ltr>.</>,
    },
    {
      id: "c2",
      sticker: "hourglass",
      title: "قصر فترة الاحتفاظ",
      body: "فترة الاحتفاظ أقصر بكثير من العقار الذي يحتاج عدة سنوات لتقليبه.",
    },
    {
      id: "c3",
      sticker: "zap",
      title: "سرعة الرواج والسيولة",
      body: "السهم في البورصة يُباع بضغطة زر خلال ثوانٍ مقابل شهور طويلة للعقار.",
    },
    {
      id: "c4",
      sticker: "magnifying_glass",
      title: "وفرة المعلومات بشفافية",
      body: "الأسعار اليومية وأحجام التداول والقوائم المالية منشورة للجميع.",
    },
  ];

  return (
    <V3SceneShell
      mood="aha_surprised"
      lessonLabel={LESSON_LABEL}
      sectionTitle="5 · الأصول المالية مقابل المادية"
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
            <HeroHeader badge="ختام الفصل الأول" title="لماذا تتفوق الأصول المالية على العقارات؟" subtitle={null} mood="aha_surprised" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="gem" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <DualAssetSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        title="التجزئة وقصر المدة والسيولة الفورية ووفرة المعلومات هي قوة الأصول المالية"
        pill={<CalmBadge label="4 مزايا" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
