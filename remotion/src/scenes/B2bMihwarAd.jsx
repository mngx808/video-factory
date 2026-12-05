import React from "react";
import {
  Audio,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AD_THEME, DEFAULT_B2B_AD_VARIANT } from "./b2bAdTheme";
import {
  AdBadge,
  AdBottomAnchor,
  AdCounter,
  AdFiveLayerShell,
  AdMetricBar,
  AdReveal,
  AdWordReveal,
  AiSparkSvg,
  ArrowLeftSvg,
  BiDiLtr,
  CheckCircleSvg,
  ClockAlertSvg,
  CrmNodeSvg,
  InboxDelaySvg,
  InvoiceNodeSvg,
  MihwarLogoSvg,
  MissedDealSvg,
  SheetsChaosSvg,
  ShieldTrustSvg,
} from "./b2bAdComponents";
import timings from "../timings.json";

const C = AD_THEME.colors;
const TOTAL_SCENES = 6;

const DEFAULT_FALLBACK_SCENES = {
  scene1: { from: 0, duration: 156 },
  scene2: { from: 156, duration: 240 },
  scene3: { from: 396, duration: 240 },
  scene4: { from: 636, duration: 264 },
  scene5: { from: 900, duration: 240 },
  scene6: { from: 1140, duration: 240 },
};

const resolveScenes = (t) => {
  const src = t && t.scenes ? t.scenes : {};
  const hasAll = ["scene1", "scene2", "scene3", "scene4", "scene5", "scene6"].every(
    (k) => src[k] && typeof src[k].from === "number" && typeof src[k].duration === "number"
  );
  if (hasAll) {
    return { scenes: src, totalFrames: t.totalFrames || 1380 };
  }
  return { scenes: DEFAULT_FALLBACK_SCENES, totalFrames: 1380 };
};

const SfxCue = ({ file, atFrame = 0, volume = 0.5, sceneDuration = 120 }) => {
  const safeFrom = Math.max(0, Math.min(Math.max(0, sceneDuration - 4), atFrame));
  return (
    <Sequence from={safeFrom} durationInFrames={Math.max(4, sceneDuration - safeFrom)}>
      <Audio src={staticFile(`sfx/${file}`)} volume={volume} />
    </Sequence>
  );
};

const AmbientBedAudio = ({ totalFrames }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 18], [0, 0.055], {
    easing: Easing.bezier(...AD_THEME.bezier.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [Math.max(18, totalFrames - 24), totalFrames], [1, 0], {
    easing: Easing.bezier(...AD_THEME.bezier.easeInExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return <Audio src={staticFile("sfx/ambient_bed.wav")} volume={fadeIn * fadeOut} />;
};

// =========================================================================
// SCENE 01: SCROLL-STOPPING HOOK (0-1.5s motion + 18 hrs danger gauge)
// =========================================================================
const HookRadialGauge = ({ hoursLost, gaugeLabel }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - 2), fps, config: AD_THEME.spring.standard });
  const r = 104;
  const circ = 2 * Math.PI * r;
  const targetRatio = 0.72 * p;
  const dashOffset = circ * (1 - targetRatio);
  const pulse = 1 + 0.018 * Math.sin((frame / 18) * Math.PI * 2);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: C.surface,
        border: `1.5px solid ${C.dangerBorder}`,
        borderRadius: 28,
        padding: "28px 32px",
        gap: 24,
      }}
    >
      <div style={{ position: "relative", width: 244, height: 244, flexShrink: 0, transform: `scale(${pulse})` }}>
        <svg width="244" height="244" viewBox="0 0 244 244">
          <circle cx="122" cy="122" r={r} fill="none" stroke={C.border} strokeWidth="18" />
          <circle
            cx="122"
            cy="122"
            r={r}
            fill="none"
            stroke={C.danger}
            strokeWidth="18"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 122 122)"
          />
        </svg>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
          }}
        >
          <AdCounter from={0} to={hoursLost} startFrame={2} durationFrames={26} color={C.danger} fontSize={78} />
          <span style={{ fontFamily: AD_THEME.fonts.arabic, fontSize: 19, fontWeight: 700, color: C.textSecondary }}>
            {gaugeLabel}
          </span>
        </div>
      </div>

      <div dir="rtl" style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <ClockAlertSvg size={42} color={C.danger} />
          <span style={{ fontFamily: AD_THEME.fonts.arabic, fontSize: 28, fontWeight: 900, color: C.danger }}>
            ساعات ضائعة كل أسبوع
          </span>
        </div>
        <div style={{ fontFamily: AD_THEME.fonts.arabic, fontSize: 24, fontWeight: 700, color: C.textPrimary, lineHeight: 1.42 }}>
          إدخال يدوي متكرر بين البريد والفواتير وجداول المتابعة
        </div>
      </div>
    </div>
  );
};

const Scene01Hook = ({ v, from, duration, totalFrames }) => (
  <AdFiveLayerShell
    accentColor={C.danger}
    brandNameAr={v.brandNameAr}
    brandNameEn={v.brandNameEn}
    sceneNum={1}
    totalScenes={TOTAL_SCENES}
    globalFrame={from}
    totalFrames={totalFrames}
  >
    <div dir="rtl" style={{ flex: 1, display: "flex", flexDirection: "column", gap: 26, paddingTop: 12 }}>
      <AdBadge text={v.hook.badge} color={C.danger} bg={C.dangerSoft} border={C.dangerBorder} delay={0} />
      <AdWordReveal
        text={v.hook.headline}
        highlightWord={v.hook.highlightWord}
        highlightColor={C.danger}
        delay={2}
        stepFrames={3}
        fontSize={52}
      />
      <AdReveal delay={10} distance={24}>
        <HookRadialGauge hoursLost={v.hook.hoursLost} gaugeLabel={v.hook.gaugeLabel} />
      </AdReveal>
      <AdReveal delay={18} distance={16}>
        <div style={{ fontFamily: AD_THEME.fonts.arabic, fontSize: 25, fontWeight: 700, color: C.textSecondary, lineHeight: 1.45 }}>
          {v.hook.subline}
        </div>
      </AdReveal>
      <AdBottomAnchor text={v.hook.anchor} color={C.danger} delay={24} />
    </div>

    <Audio src={staticFile("audio/scene1.wav")} volume={1} />
    <SfxCue file="impact.wav" atFrame={0} volume={0.45} sceneDuration={duration} />
    <SfxCue file="tick.wav" atFrame={6} volume={0.22} sceneDuration={duration} />
    <SfxCue file="tick.wav" atFrame={12} volume={0.22} sceneDuration={duration} />
    <SfxCue file="tick.wav" atFrame={18} volume={0.22} sceneDuration={duration} />
  </AdFiveLayerShell>
);

// =========================================================================
// SCENE 02: AGITATE THE PAIN (3 staggered cards + leakage connector)
// =========================================================================
const PainIcon = ({ id }) => {
  if (id === "inbox") return <InboxDelaySvg size={38} color={C.danger} />;
  if (id === "sheets") return <SheetsChaosSvg size={38} color={C.danger} />;
  return <MissedDealSvg size={38} color={C.danger} />;
};

const LeakMeter = ({ label, valueText }) => {
  const frame = useCurrentFrame();
  const dashOffset = -(frame * 2.4) % 24;
  const fillRatio = interpolate(frame, [26, 70], [0.22, 0.86], {
    easing: Easing.bezier(...AD_THEME.bezier.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      dir="rtl"
      style={{
        background: C.dangerSoft,
        border: `1.5px solid ${C.dangerBorder}`,
        borderRadius: 22,
        padding: "20px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: AD_THEME.fonts.arabic, fontSize: 23, fontWeight: 900, color: C.textPrimary }}>
          {label}
        </span>
        <span style={{ fontFamily: AD_THEME.fonts.arabic, fontSize: 20, fontWeight: 700, color: C.danger }}>
          {valueText}
        </span>
      </div>
      <svg width="100%" height="10" viewBox="0 0 880 10" preserveAspectRatio="none">
        <path
          d="M 0 5 H 880"
          stroke={C.danger}
          strokeWidth="3"
          strokeDasharray="10 8"
          strokeDashoffset={dashOffset}
          opacity="0.5"
        />
      </svg>
      <div style={{ height: 14, borderRadius: 999, background: C.surface, overflow: "hidden" }}>
        <div style={{ width: `${fillRatio * 100}%`, height: "100%", borderRadius: 999, background: C.danger }} />
      </div>
    </div>
  );
};

const Scene02Agitate = ({ v, from, duration, totalFrames }) => (
  <AdFiveLayerShell
    accentColor={C.danger}
    brandNameAr={v.brandNameAr}
    brandNameEn={v.brandNameEn}
    sceneNum={2}
    totalScenes={TOTAL_SCENES}
    globalFrame={from}
    totalFrames={totalFrames}
  >
    <div dir="rtl" style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22, paddingTop: 10 }}>
      <AdBadge text={v.agitate.badge} color={C.danger} bg={C.dangerSoft} border={C.dangerBorder} delay={0} />
      <AdWordReveal
        text={v.agitate.headline}
        highlightWord={v.agitate.highlightWord}
        highlightColor={C.danger}
        delay={4}
        stepFrames={3}
        fontSize={46}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {v.agitate.pains.map((item, idx) => (
          <AdReveal key={item.id} delay={12 + idx * 5} distance={24}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 18,
                background: C.surface,
                border: `1.5px solid ${C.border}`,
                borderRadius: 22,
                padding: "18px 22px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18, flex: 1 }}>
                <div
                  style={{
                    width: 62,
                    height: 62,
                    borderRadius: 16,
                    background: C.dangerSoft,
                    border: `1.5px solid ${C.dangerBorder}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <PainIcon id={item.id} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <span style={{ fontFamily: AD_THEME.fonts.arabic, fontSize: 25, fontWeight: 900, color: C.textPrimary }}>
                    {item.title}
                  </span>
                  <span style={{ fontFamily: AD_THEME.fonts.arabic, fontSize: 20, fontWeight: 400, color: C.textSecondary }}>
                    {item.detail}
                  </span>
                </div>
              </div>
              <BiDiLtr
                color={C.danger}
                bg={C.dangerSoft}
                border={`1px solid ${C.dangerBorder}`}
                padding="6px 14px"
                style={{ fontSize: 20, flexShrink: 0 }}
              >
                {item.metric}
              </BiDiLtr>
            </div>
          </AdReveal>
        ))}
      </div>

      <AdReveal delay={28} distance={20}>
        <LeakMeter label={v.agitate.leakLabel} valueText={v.agitate.leakValue} />
      </AdReveal>
      <AdBottomAnchor text={v.agitate.anchor} color={C.danger} delay={34} />
    </div>

    <Audio src={staticFile("audio/scene2.wav")} volume={1} />
    <SfxCue file="whoosh.wav" atFrame={0} volume={0.35} sceneDuration={duration} />
    <SfxCue file="pop.wav" atFrame={10} volume={0.28} sceneDuration={duration} />
    <SfxCue file="pop.wav" atFrame={15} volume={0.28} sceneDuration={duration} />
    <SfxCue file="pop.wav" atFrame={20} volume={0.28} sceneDuration={duration} />
  </AdFiveLayerShell>
);

// =========================================================================
// SCENE 03: SOLUTION REVEAL (Brand mark with ONE emerald hero glow)
// =========================================================================
const ModuleIcon = ({ id }) => {
  if (id === "crm") return <CrmNodeSvg size={36} color={C.hero} />;
  if (id === "billing") return <InvoiceNodeSvg size={36} color={C.hero} />;
  return <AiSparkSvg size={36} color={C.hero} />;
};

const BreathingHubCard = ({ brandNameAr, brandNameEn }) => {
  const frame = useCurrentFrame();
  const breathe = 1 + 0.018 * Math.sin((frame / 22) * Math.PI * 2);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: C.surfaceElevated,
        border: `2px solid ${C.heroBorder}`,
        borderRadius: 28,
        padding: "26px 30px",
        boxShadow: C.heroGlow, // ONE glowing hero element on frame
        transform: `scale(${breathe})`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <MihwarLogoSvg size={78} color={C.hero} />
        <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={{ fontFamily: AD_THEME.fonts.arabic, fontSize: 42, fontWeight: 900, color: C.textPrimary, lineHeight: 1.1 }}>
            {brandNameAr}
          </span>
          <BiDiLtr color={C.hero} style={{ fontSize: 22 }}>
            {brandNameEn}
          </BiDiLtr>
        </div>
      </div>

      <div
        dir="rtl"
        style={{
          background: C.heroSoft,
          border: `1.5px solid ${C.heroBorder}`,
          borderRadius: 16,
          padding: "12px 18px",
          fontFamily: AD_THEME.fonts.arabic,
          fontSize: 21,
          fontWeight: 900,
          color: C.hero,
        }}
      >
        يعمل تلقائياً 24/7
      </div>
    </div>
  );
};

const Scene03Solution = ({ v, from, duration, totalFrames }) => (
  <AdFiveLayerShell
    accentColor={C.hero}
    brandNameAr={v.brandNameAr}
    brandNameEn={v.brandNameEn}
    sceneNum={3}
    totalScenes={TOTAL_SCENES}
    globalFrame={from}
    totalFrames={totalFrames}
  >
    <div dir="rtl" style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24, paddingTop: 10 }}>
      <AdBadge text={v.solution.badge} color={C.hero} bg={C.heroSoft} border={C.heroBorder} delay={0} />
      <AdWordReveal
        text={v.solution.headline}
        highlightWord={v.solution.highlightWord}
        highlightColor={C.hero}
        delay={6}
        stepFrames={3}
        fontSize={46}
      />
      <AdReveal delay={14} distance={28} preset="bouncy">
        <BreathingHubCard brandNameAr={v.brandNameAr} brandNameEn={v.brandNameEn} />
      </AdReveal>

      <div style={{ display: "flex", gap: 16 }}>
        {v.solution.modules.map((mod, idx) => (
          <AdReveal key={mod.id} delay={26 + idx * 5} distance={22} style={{ flex: 1 }}>
            <div
              style={{
                background: C.surface,
                border: `1.5px solid ${C.borderStrong}`,
                borderRadius: 22,
                padding: "22px 16px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: 12,
                height: "100%",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 18,
                  background: C.heroSoft,
                  border: `1.5px solid ${C.heroBorder}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ModuleIcon id={mod.id} />
              </div>
              <span style={{ fontFamily: AD_THEME.fonts.arabic, fontSize: 22, fontWeight: 900, color: C.textPrimary, lineHeight: 1.3 }}>
                {mod.title}
              </span>
              <BiDiLtr color={C.accent} bg={C.accentSoft} padding="4px 10px" style={{ fontSize: 15 }}>
                {mod.code}
              </BiDiLtr>
            </div>
          </AdReveal>
        ))}
      </div>

      <AdReveal delay={40} distance={14}>
        <div style={{ fontFamily: AD_THEME.fonts.arabic, fontSize: 24, fontWeight: 700, color: C.textSecondary, textAlign: "center" }}>
          {v.solution.subline}
        </div>
      </AdReveal>

      <AdBottomAnchor text={v.solution.anchor} color={C.hero} delay={44} />
    </div>

    <Audio src={staticFile("audio/scene3.wav")} volume={1} />
    <SfxCue file="riser.wav" atFrame={0} volume={0.32} sceneDuration={duration} />
    <SfxCue file="impact.wav" atFrame={14} volume={0.42} sceneDuration={duration} />
    <SfxCue file="pop.wav" atFrame={25} volume={0.26} sceneDuration={duration} />
    <SfxCue file="pop.wav" atFrame={30} volume={0.26} sceneDuration={duration} />
    <SfxCue file="pop.wav" atFrame={35} volume={0.26} sceneDuration={duration} />
  </AdFiveLayerShell>
);

// =========================================================================
// SCENE 04: LIVE MECHANISM (Animated SVG workflow + live execution rows)
// =========================================================================
const LiveWorkflowSvg = ({ nodes }) => {
  const frame = useCurrentFrame();
  const dashOffset = -(frame * 2.5) % 24;
  const pkt1 = interpolate(frame % 44, [0, 43], [220, 415], {
    easing: Easing.bezier(...AD_THEME.bezier.easeInOutCubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pkt2 = interpolate(frame % 44, [0, 43], [535, 730], {
    easing: Easing.bezier(...AD_THEME.bezier.easeInOutCubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        background: C.surface,
        border: `1.5px solid ${C.borderStrong}`,
        borderRadius: 24,
        padding: "22px 20px",
      }}
    >
      <svg viewBox="0 0 950 220" style={{ width: "100%", height: 215, display: "block" }}>
        <path
          d="M 220 110 C 290 60, 345 60, 415 110"
          fill="none"
          stroke={C.hero}
          strokeWidth="3.5"
          strokeDasharray="8 6"
          strokeDashoffset={dashOffset}
        />
        <circle cx={pkt1} cy={110 - Math.sin(((pkt1 - 220) / 195) * Math.PI) * 38} r="8" fill={C.hero} />

        <path
          d="M 535 110 C 605 160, 660 160, 730 110"
          fill="none"
          stroke={C.accent}
          strokeWidth="3.5"
          strokeDasharray="8 6"
          strokeDashoffset={dashOffset}
        />
        <circle cx={pkt2} cy={110 + Math.sin(((pkt2 - 535) / 195) * Math.PI) * 38} r="8" fill={C.accent} />

        {nodes.map((n, idx) => {
          const x = idx === 0 ? 18 : idx === 1 ? 375 : 732;
          const isCenter = idx === 1;
          const stroke = isCenter ? C.hero : C.borderStrong;
          return (
            <g key={n.id}>
              <rect
                x={x}
                y="34"
                width="200"
                height="152"
                rx="22"
                fill={isCenter ? "#0F2924" : C.surfaceElevated}
                stroke={stroke}
                strokeWidth={isCenter ? "2.8" : "1.8"}
              />
              <text
                x={x + 100}
                y="100"
                textAnchor="middle"
                fontFamily={AD_THEME.fonts.arabic}
                fontSize="24"
                fontWeight="900"
                fill={C.textPrimary}
              >
                {n.title}
              </text>
              <text
                x={x + 100}
                y="138"
                textAnchor="middle"
                fontFamily={AD_THEME.fonts.mono}
                fontSize="16"
                fontWeight="700"
                fill={isCenter ? C.hero : C.accent}
              >
                {n.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const ExecutionStepRow = ({ step, index, triggerFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const doneP = spring({
    frame: Math.max(0, frame - triggerFrame),
    fps,
    config: AD_THEME.spring.snappy,
  });
  const isDone = frame >= triggerFrame;

  return (
    <AdReveal delay={14 + index * 5} distance={20}>
      <div
        dir="rtl"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          background: isDone ? "#0D2420" : C.surface,
          border: `1.5px solid ${isDone ? C.heroBorder : C.border}`,
          borderRadius: 20,
          padding: "18px 22px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ transform: `scale(${0.75 + 0.25 * doneP})` }}>
            <CheckCircleSvg size={32} color={isDone ? C.hero : C.textMuted} />
          </div>
          <span style={{ fontFamily: AD_THEME.fonts.arabic, fontSize: 23, fontWeight: 700, color: C.textPrimary }}>
            {step.label}
          </span>
        </div>
        <BiDiLtr
          color={isDone ? C.hero : C.textMuted}
          bg={isDone ? C.heroSoft : "rgba(255,255,255,0.04)"}
          border={`1px solid ${isDone ? C.heroBorder : C.border}`}
          padding="5px 14px"
          style={{ fontSize: 19 }}
        >
          {step.time}
        </BiDiLtr>
      </div>
    </AdReveal>
  );
};

const Scene04Mechanism = ({ v, from, duration, totalFrames }) => (
  <AdFiveLayerShell
    accentColor={C.hero}
    brandNameAr={v.brandNameAr}
    brandNameEn={v.brandNameEn}
    sceneNum={4}
    totalScenes={TOTAL_SCENES}
    globalFrame={from}
    totalFrames={totalFrames}
  >
    <div dir="rtl" style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22, paddingTop: 10 }}>
      <AdBadge text={v.mechanism.badge} color={C.hero} bg={C.heroSoft} border={C.heroBorder} delay={0} />
      <AdWordReveal
        text={v.mechanism.headline}
        highlightWord={v.mechanism.highlightWord}
        highlightColor={C.hero}
        delay={4}
        stepFrames={3}
        fontSize={44}
      />
      <AdReveal delay={10} distance={22}>
        <LiveWorkflowSvg nodes={v.mechanism.nodes} />
      </AdReveal>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {v.mechanism.steps.map((st, idx) => (
          <ExecutionStepRow key={st.time} step={st} index={idx} triggerFrame={26 + idx * 18} />
        ))}
      </div>
      <AdBottomAnchor text={v.mechanism.anchor} color={C.hero} delay={42} />
    </div>

    <Audio src={staticFile("audio/scene4.wav")} volume={1} />
    <SfxCue file="whoosh.wav" atFrame={0} volume={0.35} sceneDuration={duration} />
    <SfxCue file="pop.wav" atFrame={24} volume={0.30} sceneDuration={duration} />
    <SfxCue file="pop.wav" atFrame={42} volume={0.30} sceneDuration={duration} />
    <SfxCue file="pop.wav" atFrame={60} volume={0.34} sceneDuration={duration} />
  </AdFiveLayerShell>
);

// =========================================================================
// SCENE 05: QUANTIFIED ROI PROOF (3 KPI cards + before/after bars + trust)
// =========================================================================
const Scene05Proof = ({ v, from, duration, totalFrames }) => (
  <AdFiveLayerShell
    accentColor={C.hero}
    brandNameAr={v.brandNameAr}
    brandNameEn={v.brandNameEn}
    sceneNum={5}
    totalScenes={TOTAL_SCENES}
    globalFrame={from}
    totalFrames={totalFrames}
  >
    <div dir="rtl" style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22, paddingTop: 10 }}>
      <AdBadge text={v.proof.badge} color={C.hero} bg={C.heroSoft} border={C.heroBorder} delay={0} />
      <AdWordReveal
        text={v.proof.headline}
        highlightWord={v.proof.highlightWord}
        highlightColor={C.hero}
        delay={4}
        stepFrames={3}
        fontSize={45}
      />

      <div style={{ display: "flex", gap: 16 }}>
        {v.proof.kpis.map((kpi, idx) => {
          const isPrimary = idx === 0;
          return (
            <AdReveal key={kpi.id} delay={12 + idx * 5} distance={24} preset="bouncy" style={{ flex: 1 }}>
              <div
                style={{
                  background: isPrimary ? "#0E2822" : C.surface,
                  border: `1.5px solid ${isPrimary ? C.heroBorder : C.borderStrong}`,
                  borderRadius: 24,
                  padding: "24px 16px",
                  boxShadow: isPrimary ? C.heroGlow : "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 12,
                  height: "100%",
                  boxSizing: "border-box",
                }}
              >
                <AdCounter
                  from={0}
                  to={kpi.value}
                  startFrame={14 + idx * 4}
                  durationFrames={28}
                  prefix={kpi.prefix}
                  suffix={kpi.suffix}
                  color={isPrimary ? C.hero : C.textPrimary}
                  fontSize={idx === 2 ? 42 : 52}
                />
                <span style={{ fontFamily: AD_THEME.fonts.arabic, fontSize: 21, fontWeight: 700, color: C.textSecondary, lineHeight: 1.35 }}>
                  {kpi.label}
                </span>
              </div>
            </AdReveal>
          );
        })}
      </div>

      <AdReveal delay={26} distance={20}>
        <div
          style={{
            background: C.surface,
            border: `1.5px solid ${C.borderStrong}`,
            borderRadius: 24,
            padding: "22px 26px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <AdMetricBar
            label={v.proof.compareBeforeLabel}
            valueText={v.proof.compareBeforeValue}
            ratio={0.9}
            color={C.danger}
            delay={28}
          />
          <AdMetricBar
            label={v.proof.compareAfterLabel}
            valueText={v.proof.compareAfterValue}
            ratio={0.22}
            color={C.hero}
            delay={34}
          />
        </div>
      </AdReveal>

      <AdReveal delay={38} distance={16} style={{ marginTop: "auto" }}>
        <div
          dir="rtl"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            background: C.heroSoft,
            border: `1.5px solid ${C.heroBorder}`,
            borderRadius: 18,
            padding: "16px 22px",
          }}
        >
          <ShieldTrustSvg size={30} color={C.hero} />
          <span style={{ fontFamily: AD_THEME.fonts.arabic, fontSize: 22, fontWeight: 900, color: C.textPrimary }}>
            {v.proof.trustBadge}
          </span>
        </div>
      </AdReveal>
    </div>

    <Audio src={staticFile("audio/scene5.wav")} volume={1} />
    <SfxCue file="riser.wav" atFrame={0} volume={0.30} sceneDuration={duration} />
    <SfxCue file="impact.wav" atFrame={14} volume={0.40} sceneDuration={duration} />
    <SfxCue file="tick.wav" atFrame={20} volume={0.22} sceneDuration={duration} />
    <SfxCue file="tick.wav" atFrame={25} volume={0.22} sceneDuration={duration} />
  </AdFiveLayerShell>
);

// =========================================================================
// SCENE 06: MESSAGE-MATCHED CTA (Calm executive close + glowing CTA)
// =========================================================================
const BreathingCtaButton = ({ text }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.02 * Math.sin((frame / 20) * Math.PI * 2);

  return (
    <div
      dir="rtl"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        background: C.hero,
        color: "#04160F",
        borderRadius: 24,
        padding: "26px 36px",
        fontFamily: AD_THEME.fonts.arabic,
        fontSize: 33,
        fontWeight: 900,
        boxShadow: C.heroGlow, // ONE glowing hero element on frame
        transform: `scale(${pulse})`,
      }}
    >
      <span>{text}</span>
      <ArrowLeftSvg size={32} color="#04160F" />
    </div>
  );
};

const Scene06Cta = ({ v, from, duration, totalFrames }) => (
  <AdFiveLayerShell
    accentColor={C.hero}
    brandNameAr={v.brandNameAr}
    brandNameEn={v.brandNameEn}
    sceneNum={6}
    totalScenes={TOTAL_SCENES}
    globalFrame={from}
    totalFrames={totalFrames}
    enableExit={false}
  >
    <div
      dir="rtl"
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        gap: 28,
      }}
    >
      <AdReveal delay={2} distance={18} preset="bouncy">
        <MihwarLogoSvg size={94} color={C.hero} />
      </AdReveal>

      <AdBadge text={v.cta.badge} color={C.hero} bg={C.heroSoft} border={C.heroBorder} delay={6} />

      <AdWordReveal
        text={v.cta.headline}
        highlightWord={v.cta.highlightWord}
        highlightColor={C.hero}
        delay={10}
        stepFrames={3}
        fontSize={54}
        align="center"
      />

      <AdReveal delay={20} distance={16}>
        <div style={{ fontFamily: AD_THEME.fonts.arabic, fontSize: 25, fontWeight: 700, color: C.textSecondary, lineHeight: 1.5, maxWidth: 820 }}>
          {v.cta.subline}
        </div>
      </AdReveal>

      <AdReveal delay={26} distance={24} preset="bouncy" style={{ width: "100%", maxWidth: 740 }}>
        <BreathingCtaButton text={v.cta.buttonText} />
      </AdReveal>

      <AdReveal delay={34} distance={14}>
        <BiDiLtr
          color={C.accent}
          bg={C.surface}
          border={`1.5px solid ${C.borderStrong}`}
          padding="12px 28px"
          style={{ fontSize: 26 }}
        >
          {v.cta.url}
        </BiDiLtr>
      </AdReveal>

      <AdReveal delay={40} distance={12}>
        <div style={{ fontFamily: AD_THEME.fonts.arabic, fontSize: 20, fontWeight: 700, color: C.textMuted }}>
          {v.cta.trustNote}
        </div>
      </AdReveal>
    </div>

    <Audio src={staticFile("audio/scene6.wav")} volume={1} />
    <SfxCue file="cta_chime.wav" atFrame={6} volume={0.48} sceneDuration={duration} />
  </AdFiveLayerShell>
);

// =========================================================================
// ROOT AD COMPOSITION (Data-Driven via variant prop)
// =========================================================================
export const B2bMihwarAd = ({ variant = DEFAULT_B2B_AD_VARIANT }) => {
  const v = variant || DEFAULT_B2B_AD_VARIANT;
  const { scenes, totalFrames } = resolveScenes(timings);

  return (
    <>
      <AmbientBedAudio totalFrames={totalFrames} />
      <Sequence from={scenes.scene1.from} durationInFrames={scenes.scene1.duration}>
        <Scene01Hook v={v} from={scenes.scene1.from} duration={scenes.scene1.duration} totalFrames={totalFrames} />
      </Sequence>
      <Sequence from={scenes.scene2.from} durationInFrames={scenes.scene2.duration}>
        <Scene02Agitate v={v} from={scenes.scene2.from} duration={scenes.scene2.duration} totalFrames={totalFrames} />
      </Sequence>
      <Sequence from={scenes.scene3.from} durationInFrames={scenes.scene3.duration}>
        <Scene03Solution v={v} from={scenes.scene3.from} duration={scenes.scene3.duration} totalFrames={totalFrames} />
      </Sequence>
      <Sequence from={scenes.scene4.from} durationInFrames={scenes.scene4.duration}>
        <Scene04Mechanism v={v} from={scenes.scene4.from} duration={scenes.scene4.duration} totalFrames={totalFrames} />
      </Sequence>
      <Sequence from={scenes.scene5.from} durationInFrames={scenes.scene5.duration}>
        <Scene05Proof v={v} from={scenes.scene5.from} duration={scenes.scene5.duration} totalFrames={totalFrames} />
      </Sequence>
      <Sequence from={scenes.scene6.from} durationInFrames={scenes.scene6.duration}>
        <Scene06Cta v={v} from={scenes.scene6.from} duration={scenes.scene6.duration} totalFrames={totalFrames} />
      </Sequence>
    </>
  );
};
