import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import fullCues from "../cues/investment_principles_full_cues.json";
import {
  AnimatedSticker,
  CalmBadge,
  CueCalloutBanner,
  CueMotionBox,
  FONT_AR,
  FONT_MONO,
  HeroHeader,
  Ltr,
  SurfaceCard,
  V3SceneShell,
  getCueElementState,
  getGroupCueStates,
  getMoodPalette,
} from "../lib";

const LESSON_LABEL = "مبادئ الاستثمار";
const TOTAL_SCENES = 11;
const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };

const ROADMAP_STATIONS = [
  { x: 510, y: 48, label: "الدخل والادخار", at: 5.5, color: "#4F46E5" },
  { x: 300, y: 48, label: "الأسواق المالية", at: 9.5, color: "#0284C7" },
  { x: 135, y: 48, label: "الأوراق والأدوات", at: 13.0, color: "#7C3AED" },
  { x: 215, y: 144, label: "عوائد الأسهم والسندات", at: 16.0, color: "#059669" },
  { x: 445, y: 144, label: "مخاطر الاستثمار", at: 18.5, color: "#DC2626" },
];

function RoadmapSvg({ frame, fps, accent, badgeBg }) {
  const draw = interpolate(frame, [Math.round(4 * fps), Math.round(19 * fps)], [960, 0], CLAMP);
  const tokenProgress = interpolate(frame, [Math.round(4 * fps), Math.round(18.5 * fps)], [0, 1], CLAMP);
  const tokenOpacity = interpolate(frame, [Math.round(3.5 * fps), Math.round(4.5 * fps)], [0, 1], CLAMP);
  const pulsePhase = (frame / fps) * 2;
  const pulseT = Math.abs((((pulsePhase % 2) + 2) % 2) - 1);
  const haloR = interpolate(pulseT, [0, 1], [24, 33], CLAMP);
  const haloOpacity = interpolate(pulseT, [0, 1], [0.55, 0.12], CLAMP);

  const pathD = "M 510 48 L 135 48 C 60 48 60 144 135 144 L 460 144";
  const tokenX = interpolate(tokenProgress, [0, 0.25, 0.5, 0.75, 1], [510, 300, 135, 215, 445], CLAMP);
  const tokenY = interpolate(tokenProgress, [0, 0.25, 0.5, 0.75, 1], [48, 48, 48, 144, 144], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={230} style={{ display: "block", direction: "ltr" }}>
      <rect x={1} y={1} width={598} height={203} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <path d={pathD} fill="none" stroke="#CBD5E1" strokeWidth={10} strokeLinecap="round" opacity={0.35} />
      <path
        d={pathD}
        fill="none"
        stroke={accent}
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray="960"
        strokeDashoffset={draw}
      />
      <path d="M 468 144 l -14 -7 l 0 14 z" fill={accent} opacity={draw < 100 ? 1 : 0.15} />
      <circle cx={tokenX} cy={tokenY} r={12} fill={badgeBg} opacity={0.75 * tokenOpacity} />
      <circle cx={tokenX} cy={tokenY} r={6.5} fill="#FFFFFF" stroke={accent} strokeWidth={3} opacity={tokenOpacity} />
      <circle cx={tokenX} cy={tokenY} r={2.4} fill={accent} opacity={tokenOpacity} />
      {ROADMAP_STATIONS.map((s, idx) => {
        const start = Math.round(s.at * fps);
        const local = spring({
          frame: Math.max(0, frame - start),
          fps,
          config: { damping: 15, stiffness: 170, mass: 0.7 },
        });
        const active = frame >= start;
        const scale = active ? 0.75 + 0.25 * local : 0.75;
        const labelOpacity = interpolate(frame, [start, start + 10], [0.42, 1], CLAMP);
        const labelY = s.y < 100 ? 88 : 182;
        return (
          <g key={s.label} opacity={active ? 1 : 0.45}>
            <circle cx={s.x} cy={s.y} r={active ? haloR : 26} fill="none" stroke={s.color} strokeWidth={2} opacity={active ? haloOpacity : 0.12} />
            <circle cx={s.x} cy={s.y} r={21 * scale} fill={active ? s.color : "#FFFFFF"} stroke={s.color} strokeWidth={2.4} />
            <text x={s.x} y={s.y + 6} textAnchor="middle" fontFamily={FONT_MONO} fontSize={15} fontWeight={800} fill={active ? "#FFFFFF" : s.color}>
              {idx + 1}
            </text>
            <text x={s.x} y={labelY} textAnchor="middle" fontFamily={FONT_AR} fontSize={13} fontWeight={800} fill={active ? "#0F172A" : "#64748B"} opacity={labelOpacity}>
              {s.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function IncomeSankeySvg({ frame, fps, accent, badgeBg }) {
  const reveal = interpolate(frame, [Math.round(2.5 * fps), Math.round(10.5 * fps)], [420, 0], CLAMP);
  const threshold = frame >= Math.round(23 * fps);
  const thresholdOpacity = interpolate(frame, [Math.round(23 * fps), Math.round(24.2 * fps)], [0, 1], CLAMP);
  const destinations = [
    { y: 18, h: 32, label: "الاستهلاك", color: "#0284C7", d: "M 460 72 C 350 72 280 34 142 34", cy: 46 },
    { y: 58, h: 32, label: "الادخار", color: "#059669", d: "M 460 72 C 350 72 280 74 142 74", cy: 73 },
    { y: 98, h: 32, label: "الاستثمار", color: "#4F46E5", d: "M 460 72 C 350 72 280 114 142 114", cy: 102 },
  ];
  return (
    <svg viewBox="0 0 600 165" width="100%" height={215} style={{ display: "block", direction: "ltr" }}>
      <rect x={1} y={1} width={598} height={163} rx={13} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <rect x={460} y={44} width={118} height={56} rx={12} fill={badgeBg} stroke={accent} strokeWidth={2.2} />
      <circle cx={548} cy={72} r={11} fill={accent} opacity={0.16} />
      <circle cx={548} cy={72} r={5.5} fill={accent} />
      <text x={508} y={79} textAnchor="middle" fontFamily={FONT_AR} fontSize={18} fontWeight={900} fill="#0F172A">الدخل</text>
      {destinations.map((item, idx) => {
        const p = interpolate(frame, [Math.round((4 + idx * 2.2) * fps), Math.round((9 + idx * 2.2) * fps)], [0, 1], CLAMP);
        const dotX = interpolate(p, [0, 0.5, 1], [460, 300, 142], CLAMP);
        const dotY = interpolate(p, [0, 0.5, 1], [72, item.cy, item.y + 16], CLAMP);
        const dotOpacity = interpolate(p, [0, 0.08, 0.9, 1], [0, 1, 1, 0], CLAMP);
        return (
          <g key={item.label}>
            <path d={item.d} fill="none" stroke={item.color} strokeWidth={idx === 0 ? 12 : idx === 1 ? 8.5 : 6.5} strokeLinecap="round" opacity={0.2} strokeDasharray="420" strokeDashoffset={reveal} />
            <path d={item.d} fill="none" stroke={item.color} strokeWidth={3} strokeLinecap="round" strokeDasharray="420" strokeDashoffset={reveal} />
            <rect x={24} y={item.y} width={118} height={item.h} rx={10} fill="#FFFFFF" stroke={item.color} strokeWidth={threshold && idx === 1 ? 3 : 1.8} />
            <rect x={24} y={item.y} width={8} height={item.h} rx={4} fill={item.color} />
            <text x={88} y={item.y + 21} textAnchor="middle" fontFamily={FONT_AR} fontSize={15} fontWeight={800} fill={item.color}>{item.label}</text>
            <circle cx={dotX} cy={dotY} r={6.5} fill="#FFFFFF" stroke={item.color} strokeWidth={2.8} opacity={dotOpacity} />
            <circle cx={dotX} cy={dotY} r={2.2} fill={item.color} opacity={dotOpacity} />
          </g>
        );
      })}
      <g opacity={thresholdOpacity}>
        <rect x={295} y={130} width={285} height={26} rx={13} fill="#ECFDF5" stroke="#059669" strokeWidth={1.6} />
        <text x={437} y={147} textAnchor="middle" fontFamily={FONT_AR} fontSize={12} fontWeight={800} fill="#047857">
          عند حد معين: يهدأ الاستهلاك ويزيد الادخار
        </text>
      </g>
    </svg>
  );
}

function AssetsCompareSvg({ frame, fps, accent, badgeBg }) {
  const split = interpolate(frame, [Math.round(1.5 * fps), Math.round(5.5 * fps)], [0, 1], CLAMP);
  const arrow1 = interpolate(frame, [Math.round(0.8 * fps), Math.round(2.1 * fps)], [60, 0], CLAMP);
  const arrow2 = interpolate(frame, [Math.round(2.1 * fps), Math.round(3.5 * fps)], [60, 0], CLAMP);
  const flowPhase = (frame / fps) * 1.4;
  const flowT = Math.abs((((flowPhase % 2) + 2) % 2) - 1);
  const flow = interpolate(flowT, [0, 1], [0, 1], CLAMP);
  const tiles = [
    { x: 350, y: 14, c: "#4F46E5", label: "الأسهم" },
    { x: 438, y: 14, c: "#0284C7", label: "السندات" },
    { x: 350, y: 66, c: "#059669", label: "التجزئة" },
    { x: 438, y: 66, c: "#7C3AED", label: "السيولة" },
  ];
  return (
    <svg viewBox="0 0 600 140" width="100%" height={190} style={{ display: "block", direction: "ltr" }}>
      <rect x={1} y={1} width={598} height={138} rx={13} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <rect x={28} y={28} width={142} height={78} rx={10} fill="#64748B" stroke="#475569" strokeWidth={2} />
      <rect x={42} y={41} width={28} height={22} rx={3} fill="#CBD5E1" />
      <rect x={80} y={41} width={28} height={22} rx={3} fill="#CBD5E1" />
      <rect x={118} y={41} width={28} height={22} rx={3} fill="#CBD5E1" />
      <rect x={78} y={74} width={42} height={32} rx={4} fill="#334155" />
      <rect x={48} y={110} width={102} height={7} rx={3.5} fill="#475569" />
      <text x={99} y={22} textAnchor="middle" fontFamily={FONT_AR} fontSize={15} fontWeight={900} fill="#334155">العقارات</text>
      <path d="M 178 70 L 228 70" fill="none" stroke={accent} strokeWidth={3} strokeDasharray="60" strokeDashoffset={arrow1} strokeLinecap="round" />
      <path d="M 282 70 L 336 70" fill="none" stroke={accent} strokeWidth={3} strokeDasharray="60" strokeDashoffset={arrow2} strokeLinecap="round" />
      <path d="M 336 70 l -11 -6 l 0 12 z" fill={accent} opacity={arrow2 < 15 ? 1 : 0.2} />
      <circle cx={255} cy={70} r={24} fill={badgeBg} stroke={accent} strokeWidth={2} />
      <text x={255} y={75} textAnchor="middle" fontFamily={FONT_AR} fontSize={13.5} fontWeight={900} fill={accent}>مقابل</text>
      <rect x={350} y={14} width={166} height={96} rx={14} fill="none" stroke={accent} strokeWidth={2} opacity={1 - split} />
      {tiles.map((t, idx) => {
        const x = interpolate(split, [0, 1], [394, t.x], CLAMP);
        const y = interpolate(split, [0, 1], [44, t.y], CLAMP);
        const w = 78;
        const barW = interpolate(flow, [0, 1], [28, 56], CLAMP);
        const dotX = x + 11 + barW;
        return (
          <g key={t.label}>
            <rect x={x} y={y} width={w} height={44} rx={9} fill="#FFFFFF" stroke={t.c} strokeWidth={2} />
            <text x={x + w / 2} y={y + 19} textAnchor="middle" fontFamily={FONT_AR} fontSize={12.5} fontWeight={800} fill={t.c}>{t.label}</text>
            <rect x={x + 11} y={y + 28} width={56} height={4} rx={2} fill={t.c} opacity={0.22} />
            <rect x={x + 11} y={y + 28} width={barW} height={4} rx={2} fill={t.c} opacity={0.8} />
            <circle cx={dotX} cy={y + 30} r={3.5} fill="#059669" opacity={0.85} />
          </g>
        );
      })}
      <text x={432} y={131} textAnchor="middle" fontFamily={FONT_AR} fontSize={14.5} fontWeight={900} fill="#0F172A">الأصول المالية</text>
      <text x={99} y={133} textAnchor="middle" fontFamily={FONT_AR} fontSize={12.5} fontWeight={700} fill="#64748B">الأصول المادية</text>
    </svg>
  );
}

const FeatureCard = ({ state, icon, title, body, bullets, accent, duration, compact = false }) => {
  const stickerDelay = Math.max(2, state?.enterFrame ?? 4);
  return (
    <CueMotionBox state={state}>
      <SurfaceCard
        borderAccent={state?.isActive ? accent : undefined}
        style={{ direction: "rtl", height: "100%", boxSizing: "border-box" }}
        padding={compact ? "11px 13px" : "12px 14px"}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: compact ? 4 : 6 }}>
          <AnimatedSticker name={icon} size={compact ? 25 : 29} loop={false} delay={stickerDelay} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
          <div style={{ fontFamily: FONT_AR, fontSize: compact ? 14 : 15, fontWeight: 900, color: "#0F172A", lineHeight: 1.35 }}>{title}</div>
        </div>
        {bullets ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 3, fontFamily: FONT_AR, fontSize: 12, fontWeight: 600, color: "#475569", lineHeight: 1.45 }}>
            {bullets.map((b, i) => (
              <div key={i}>• {b}</div>
            ))}
          </div>
        ) : (
          <div style={{ fontFamily: FONT_AR, fontSize: compact ? 12.2 : 13, fontWeight: 600, color: "#475569", lineHeight: 1.55 }}>{body}</div>
        )}
      </SurfaceCard>
    </CueMotionBox>
  );
};

export const Scene01Roadmap = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const frame = useCurrentFrame();
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const palette = getMoodPalette("hook_excited");
  const cues = fullCues.scenes?.scene1?.elements || {};
  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const roadmapState = getCueElementState(frame, fps, duration, cues.roadmapCard || { enterSec: 0.5 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.summaryCards || [], { activeScale: 1.02 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 19.0 });
  const summaries = [
    { id: "c1", icon: "graduation_cap", title: "خريطة مترابطة", body: "تغطي كل فصول المادة بتسلسل واضح من الأساسيات." },
    { id: "c2", icon: "chart_up", title: "الأسواق والأدوات والعوائد", body: "أذون الخزانة والسندات والأسهم وحسابات المخاطر." },
  ];
  return (
    <V3SceneShell mood="hook_excited" lessonLabel={LESSON_LABEL} sectionTitle="1 · خريطة مبادئ الاستثمار" footerLabel={footerLabel} sceneNum={1} totalScenes={TOTAL_SCENES} from={from} duration={duration} totalFrames={totalFrames} fps={fps} audioFile="audio/scene1.wav" enterSfx="whoosh_soft">
      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <HeroHeader badge="المراجعة الشاملة · مبادئ الاستثمار" title="مبادئ الاستثمار: الخريطة الكاملة" subtitle="من الدخل والادخار حتى تقييم الأسهم والسندات ومخاطر الاستثمار" />
          </div>
          <AnimatedSticker name="rocket" size={42} loop={false} delay={5} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>
      <CueMotionBox state={roadmapState}>
        <SurfaceCard borderAccent={palette.accent} padding="12px 14px" style={{ direction: "rtl" }}>
          <div dir="rtl" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6, fontFamily: FONT_AR }}>
            <span style={{ fontSize: 15, fontWeight: 900, color: "#0F172A" }}>خريطة كاملة ومترابطة لكل فصول المادة</span>
          </div>
          <RoadmapSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>
      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {summaries.map((card, idx) => (
          <FeatureCard key={card.id} state={cardStates[idx]} icon={card.icon} title={card.title} body={card.body} accent={palette.accent} duration={duration} />
        ))}
      </div>
      <CueCalloutBanner state={calloutState} icon="🎯" title="مع التطبيق العملي على أهم المسائل" pill={<CalmBadge label="جاهز للامتحان" accent={palette.accent} bg={palette.badgeBg} />} />
    </V3SceneShell>
  );
};

export const Scene02IncomeFlow = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const frame = useCurrentFrame();
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes?.scene2?.elements || {};
  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const sankeyState = getCueElementState(frame, fps, duration, cues.sankeyCard || { enterSec: 0.5 });
  const ruleState = getCueElementState(frame, fps, duration, cues.incomeRuleCard || { enterSec: 2.5 });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards || [], { activeScale: 1.02 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 36.5 });
  const cards = [
    {
      id: "saving",
      icon: "coin",
      color: "#059669",
      title: "الادخار",
      bullets: [
        <>قصير الأجل (<Ltr>3</Ltr> شهور – <Ltr>3</Ltr> سنوات)</>,
        "مخاطر تكاد تكون منعدمة",
        "الهدف: الطوارئ والسيولة السريعة",
      ],
    },
    {
      id: "investing",
      icon: "chart_up",
      color: "#4F46E5",
      title: "الاستثمار",
      bullets: [
        <>طويل الأجل (أكثر من <Ltr>3</Ltr> سنوات)</>,
        "قدر محسوب من المخاطرة",
        "الهدف: تنمية الثروة وعائد أعلى",
      ],
    },
  ];
  return (
    <V3SceneShell mood="concept_thinking" lessonLabel={LESSON_LABEL} sectionTitle="2 · الدخل والادخار والاستثمار" footerLabel={footerLabel} sceneNum={2} totalScenes={TOTAL_SCENES} from={from} duration={duration} totalFrames={totalFrames} fps={fps} audioFile="audio/scene2.wav" enterSfx="whoosh_soft">
      <CueMotionBox state={headerState}>
        <HeroHeader badge="الفصل الأول" title="الدخل والاستهلاك والادخار والاستثمار" subtitle={null} />
      </CueMotionBox>
      <CueMotionBox state={sankeyState}>
        <SurfaceCard borderAccent={palette.accent} padding="12px 14px" style={{ direction: "rtl" }}>
          <IncomeSankeySvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>
      <CueMotionBox state={ruleState}>
        <SurfaceCard borderAccent={palette.accent} padding="11px 14px" style={{ direction: "rtl" }}>
          <div style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 600, color: "#0F172A", lineHeight: 1.55 }}>
            العلاقة بين الدخل والاستهلاك علاقة طردية، لكن الاستهلاك لا يزيد بنفس سرعة زيادة الدخل.
          </div>
        </SurfaceCard>
      </CueMotionBox>
      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {cards.map((card, idx) => (
          <FeatureCard key={card.id} state={compareStates[idx]} icon={card.icon} title={card.title} bullets={card.bullets} accent={card.color} duration={duration} compact />
        ))}
      </div>
      <CueCalloutBanner state={calloutState} icon="💡" title="الفرق الجوهري: المدة والهدف والمخاطرة" pill={<CalmBadge label="قاعدة أساسية" accent={palette.accent} bg={palette.badgeBg} />} />
    </V3SceneShell>
  );
};

export const Scene03AssetsCompare = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const frame = useCurrentFrame();
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const palette = getMoodPalette("aha_surprised");
  const cues = fullCues.scenes?.scene3?.elements || {};
  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.assetsSvgCard || { enterSec: 0.5 });
  const kpiStates = getGroupCueStates(frame, fps, duration, cues.kpiCards || [], { activeScale: 1.02 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 13.5 });
  const kpis = [
    { id: "k1", icon: "scissors", title: "سهولة التجزئة", body: "سهلة التجزئة" },
    { id: "k2", icon: "hourglass", title: "فترة احتفاظ أقصر", body: "فترة الاحتفاظ بها أقصر" },
    { id: "k3", icon: "zap", title: "سرعة البيع والسيولة", body: "سريعة البيع والسيولة" },
    { id: "k4", icon: "lightbulb", title: "وفرة ووضوح المعلومات", body: "المعلومات المتاحة عنها وفيرة وواضحة للجميع" },
  ];
  return (
    <V3SceneShell mood="aha_surprised" lessonLabel={LESSON_LABEL} sectionTitle="3 · الأصول المالية والمادية" footerLabel={footerLabel} sceneNum={3} totalScenes={TOTAL_SCENES} from={from} duration={duration} totalFrames={totalFrames} fps={fps} audioFile="audio/scene3.wav" enterSfx="whoosh_soft">
      <CueMotionBox state={headerState}>
        <HeroHeader badge="مقارنة الأصول" title="الأصول المالية مقابل الأصول المادية" subtitle="لماذا تتفوق الأسهم والسندات في المرونة والسيولة مقارنة بالعقارات؟" />
      </CueMotionBox>
      <CueMotionBox state={svgState}>
        <SurfaceCard borderAccent={palette.accent} padding="12px 14px" style={{ direction: "rtl" }}>
          <AssetsCompareSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>
      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
        {kpis.map((kpi, idx) => (
          <FeatureCard key={kpi.id} state={kpiStates[idx]} icon={kpi.icon} title={kpi.title} body={kpi.body} accent={palette.accent} duration={duration} compact />
        ))}
      </div>
      <CueCalloutBanner state={calloutState} icon="✨" title="الأسهم والسندات تجمع بين السيولة ووضوح المعلومات" pill={<CalmBadge label={<><Ltr>4</Ltr> مزايا</>} accent={palette.accent} bg={palette.badgeBg} />} />
    </V3SceneShell>
  );
};
