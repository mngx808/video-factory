import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import fullCues from "../cues/investment_ep3_full_cues.json";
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

const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 3";
const TOTAL_SCENES = 9;
const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };

const BondScaleSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 18], [0, 1], CLAMP);
  const beamTilt = interpolate(frame, [fps * 1, fps * 18], [0, 4], CLAMP);
  const leftBarH = interpolate(frame, [fps * 2, fps * 20], [0, 42], CLAMP);
  const rightBarH = interpolate(frame, [fps * 2, fps * 20], [0, 26], CLAMP);
  const tokenX = interpolate(frame, [fps * 3, fps * 22], [120, 480], CLAMP);
  const gaugeProg = interpolate(frame, [fps * 4, fps * 24], [0, 1], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={212} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        الميزان بين السندات المضمونة وغير المضمونة
      </text>
      <line x1={300} y1={70} x2={300} y2={150} stroke="#94A3B8" strokeWidth={3} />
      <path d={`M 120 100 Q 300 ${70 + beamTilt} 480 100`} stroke="#64748B" strokeWidth={6} fill="none" />
      <path d={`M 120 100 Q 300 ${70 + beamTilt} 480 100`} stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <circle cx={300} cy={70 + beamTilt} r={14} fill={accent} />
      <rect x={40} y={130 - leftBarH} width={60} height={leftBarH} rx={4} fill="#DC2626" />
      <rect x={500} y={130 - rightBarH} width={60} height={rightBarH} rx={4} fill="#059669" />
      <circle cx={tokenX} cy={100} r={7} fill={accent} />
      <rect x={20} y={160} width={200 * gaugeProg} height={10} rx={4} fill={badgeBg} />
      <circle cx={70} cy={100} r={10} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
      <path d="M 65 95 L 75 105 L 80 95" fill="none" stroke={accent} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={530} cy={100} r={10} fill="#FFFFFF" stroke="#059669" strokeWidth={2} />
      <path d="M 525 95 L 535 105 L 540 95" fill="none" stroke="#059669" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <text x={70} y={124} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#DC2626" textAnchor="middle">غير مضمونة</text>
      <text x={530} y={124} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#059669" textAnchor="middle">مضمونة</text>
      <text x={70} y={148} fontFamily={FONT_AR} fontSize={10} fill="#DC2626" textAnchor="middle">فائدة أعلى للتعويض</text>
      <text x={530} y={148} fontFamily={FONT_AR} fontSize={10} fill="#059669" textAnchor="middle">فائدة أقل</text>
      <text x={70} y={172} fontFamily={FONT_AR} fontSize={10} fill="#DC2626" textAnchor="middle">ترتيب تالٍ بالتصفية</text>
      <text x={530} y={172} fontFamily={FONT_AR} fontSize={10} fill="#059669" textAnchor="middle">أولوية السداد</text>
    </svg>
  );
};

const BondCards = [
  {
    id: "c1",
    sticker: "locked",
    title: "السندات المضمونة",
    body: <>ترهن أصولاً عينية كالعقارات أو خطوط الإنتاج؛ تُسدد أولاً عند التعثر، ولأن أمانها أعلى ففائدتها أقل.</>,
  },
  {
    id: "c2",
    sticker: "chart_up",
    title: "السندات غير المضمونة",
    body: <>بلا أصول مرهونة وتعتمد على سمعة الشركة؛ تأتي تالية بالتصفية ومخاطرها أعلى فتمنح فائدة أعلى تعويضاً.</>,
  },
];

export const Scene03CorporateBonds = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes?.scene3?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 50.7 });

  return (
    <V3SceneShell
      mood="concept_thinking"
      lessonLabel={LESSON_LABEL}
      sectionTitle="3 · السندات غير الحكومية: المضمونة مقابل غير المضمونة"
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
            <HeroHeader badge="صكوك المديونية للشركات" title="مقارنة السندات المضمونة وغير المضمونة" subtitle={null} mood="concept_thinking" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="balance_scale" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <BondScaleSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 8 }}>
        {BondCards.map((card, idx) => {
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
        icon="⚖️"
        title="السندات المضمونة أقل مخاطرة وفائدة، وغير المضمونة أعلى مخاطرة وفائدتها أعلى"
        pill={<CalmBadge label="أولوية تصفية" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

const HybridBridgeSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 18], [0, 1], CLAMP);
  const leftArrowX = interpolate(frame, [fps * 2, fps * 20], [120, 220], CLAMP);
  const rightArrowX = interpolate(frame, [fps * 2, fps * 20], [480, 380], CLAMP);
  const glow = interpolate(frame, [fps * 3, fps * 25], [0, 1], CLAMP);
  const tokenY = interpolate(frame, [fps * 4, fps * 24], [150, 150], CLAMP);
  const gaugeProg = interpolate(frame, [fps * 5, fps * 26], [0, 1], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={212} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        الجسر الهجين: السهم العادي مقابل الممتاز
      </text>
      <rect x={40} y={70} width={120} height={90} rx={10} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.5} />
      <rect x={440} y={70} width={120} height={90} rx={10} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.5} />
      <rect x={240} y={70} width={120} height={90} rx={10} fill="#ECFDF5" stroke={accent} strokeWidth={2} />
      <text x={100} y={88} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#0F172A" textAnchor="middle">السهم العادي</text>
      <text x={100} y={108} fontFamily={FONT_AR} fontSize={10} fill="#334155" textAnchor="middle">حق التصويت</text>
      <text x={100} y={124} fontFamily={FONT_AR} fontSize={10} fill="#334155" textAnchor="middle">عائد متغير</text>
      <text x={100} y={140} fontFamily={FONT_AR} fontSize={10} fill="#334155" textAnchor="middle">آخر بالتصفية</text>
      <text x={500} y={88} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#0F172A" textAnchor="middle">صكوك الدين</text>
      <text x={500} y={108} fontFamily={FONT_AR} fontSize={10} fill="#334155" textAnchor="middle">عائد محدد</text>
      <text x={500} y={124} fontFamily={FONT_AR} fontSize={10} fill="#334155" textAnchor="middle">أولوية السداد</text>
      <text x={300} y={88} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#059669" textAnchor="middle">السهم الممتاز</text>
      <text x={300} y={108} fontFamily={FONT_AR} fontSize={10} fill="#059669" textAnchor="middle">الورقة المختلطة</text>
      <text x={300} y={124} fontFamily={FONT_AR} fontSize={10} fill="#059669" textAnchor="middle">عائد ثابت بدون إفلاس</text>
      <text x={300} y={140} fontFamily={FONT_AR} fontSize={10} fill="#059669" textAnchor="middle">ملكية بدون تصويت</text>
      <path d={`M ${leftArrowX} 150 L 220 150`} stroke={accent} strokeWidth={3} fill="none" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} markerEnd="url(#arrow)" />
      <path d={`M ${rightArrowX} 150 L 380 150`} stroke={accent} strokeWidth={3} fill="none" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} markerEnd="url(#arrow)" />
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <polygon points="0,0 0,8 8,4 0,0" fill={accent} />
        </marker>
      </defs>
      <circle cx={300} cy={150} r={10 + glow * 4} fill="none" stroke={accent} strokeWidth={2} opacity={0.6} />
      <circle cx={300} cy={tokenY} r={6} fill={accent} />
      <rect x={20} y={170} width={200 * gaugeProg} height={10} rx={4} fill={badgeBg} />
    </svg>
  );
};

const PreferredCards = [
  {
    id: "c1",
    sticker: "crown",
    title: "السهم العادي (حقوق ومخاطر عليا)",
    body: <>بلا استحقاق، حضور الجمعية والتصويت، عائد متغير مرتبط بالربح، أعلى مخاطرة وآخر من يحصل على حقه بالتصفية.</>,
  },
  {
    id: "c2",
    sticker: "gem",
    title: "السهم الممتاز (الورقة المختلطة)",
    body: <>يجمع الملكية والدين: عائد ثابت بلا إلزام إفلاس كالسند، تصويت محدود جداً، وأولوية أرباح وتصفية قبل العادي.</>,
  },
];

export const Scene04CommonVsPreferred = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("aha_surprised");
  const cues = fullCues.scenes?.scene4?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 54.05 });

  return (
    <V3SceneShell
      mood="aha_surprised"
      lessonLabel={LESSON_LABEL}
      sectionTitle="4 · الأسهم العادية والممتازة (الورقة المختلطة)"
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
            <HeroHeader badge="مقارنة هامة لشعبة نظم" title="السهم العادي مقابل السهم الممتاز المختلط" subtitle={null} mood="aha_surprised" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="graduation_cap" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <HybridBridgeSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 8 }}>
        {PreferredCards.map((card, idx) => {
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
        icon="⚖️"
        title="السهم الممتاز ورقة مختلطة: أولوية قبل السهم العادي ومخاطره وعائده أقل منه"
        pill={<CalmBadge label="تخصص نظم" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
