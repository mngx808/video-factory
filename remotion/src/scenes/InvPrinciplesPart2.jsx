import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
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

function MarketsTreeSvg({ frame, fps, accent }) {
  const branchRoot = interpolate(frame, [fps * 10, fps * 14], [260, 0], CLAMP);
  const branchMoney = interpolate(frame, [fps * 14, fps * 18], [90, 0], CLAMP);
  const branchSpot = interpolate(frame, [fps * 22, fps * 29], [160, 0], CLAMP);
  const branchFuture = interpolate(frame, [fps * 30, fps * 37], [110, 0], CLAMP);
  const branchOption = interpolate(frame, [fps * 38, fps * 45], [160, 0], CLAMP);

  const moneyOn = frame >= fps * 14 && frame < fps * 19;
  const spotOn = frame >= fps * 22 && frame < fps * 31;
  const futureOn = frame >= fps * 31 && frame < fps * 40;
  const optionOn = frame >= fps * 40;

  return (
    <svg viewBox="0 0 600 198" width="100%" height={220} style={{ display: "block", direction: "ltr" }}>
      <rect x={1} y={1} width={598} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <rect x={220} y={10} width={160} height={32} rx={9} fill="#0284C7" />
      <text x={300} y={31} fontFamily={FONT_AR} fontSize={14} fontWeight={800} fill="#FFFFFF" textAnchor="middle">
        الأسواق المالية
      </text>

      <path d="M 220 26 Q 115 26 115 68" fill="none" stroke={accent} strokeWidth={2.8} strokeDasharray="260" strokeDashoffset={branchRoot} />
      <path d="M 380 26 Q 450 26 450 68" fill="none" stroke={accent} strokeWidth={2.8} strokeDasharray="260" strokeDashoffset={branchRoot} />

      {/* Money Market */}
      <rect x={35} y={68} width={160} height={36} rx={9} fill="#FFFFFF" stroke={moneyOn ? "#059669" : accent} strokeWidth={moneyOn ? 2.5 : 1.6} />
      <text x={115} y={85} fontFamily={FONT_AR} fontSize={12.5} fontWeight={800} fill="#0F172A" textAnchor="middle">
        أسواق النقد
      </text>
      <text x={115} y={99} fontFamily={FONT_AR} fontSize={10.5} fontWeight={700} fill="#64748B" textAnchor="middle">
        أقل من سنة
      </text>
      <path d="M 115 104 L 115 140" fill="none" stroke="#059669" strokeWidth={2.2} strokeDasharray="90" strokeDashoffset={branchMoney} />
      <rect x={42} y={140} width={146} height={38} rx={8} fill="#ECFDF5" stroke="#059669" strokeWidth={1.4} opacity={branchMoney < 85 ? 1 : 0.35} />
      <text x={115} y={158} fontFamily={FONT_AR} fontSize={11.5} fontWeight={800} fill="#065F46" textAnchor="middle">
        أدوات قصيرة الأجل
      </text>
      <text x={115} y={172} fontFamily={FONT_AR} fontSize={10} fontWeight={700} fill="#047857" textAnchor="middle">
        أذون الخزانة وشهادات الإيداع
      </text>

      {/* Capital Market */}
      <rect x={360} y={68} width={180} height={36} rx={9} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
      <text x={450} y={85} fontFamily={FONT_AR} fontSize={12.5} fontWeight={800} fill="#0F172A" textAnchor="middle">
        أسواق رأس المال
      </text>
      <text x={450} y={99} fontFamily={FONT_AR} fontSize={10.5} fontWeight={700} fill="#64748B" textAnchor="middle">
        أكثر من سنة
      </text>

      <path d="M 450 104 L 270 140" fill="none" stroke={accent} strokeWidth={2.2} strokeDasharray="160" strokeDashoffset={branchOption} />
      <path d="M 450 104 L 395 140" fill="none" stroke={accent} strokeWidth={2.2} strokeDasharray="110" strokeDashoffset={branchFuture} />
      <path d="M 450 104 L 525 140" fill="none" stroke={accent} strokeWidth={2.2} strokeDasharray="160" strokeDashoffset={branchSpot} />

      <rect x={468} y={140} width={114} height={42} rx={8} fill={spotOn ? "#DBEAFE" : "#FFFFFF"} stroke={accent} strokeWidth={spotOn ? 2.4 : 1.4} />
      <text x={525} y={158} fontFamily={FONT_AR} fontSize={11.5} fontWeight={800} fill="#0F172A" textAnchor="middle">
        الحاضرة (الفورية)
      </text>
      <text x={525} y={174} fontFamily={FONT_AR} fontSize={10} fontWeight={700} fill="#0369A1" textAnchor="middle">
        أولي · ثانوي · البورصة
      </text>

      <rect x={342} y={140} width={116} height={42} rx={8} fill={futureOn ? "#DBEAFE" : "#FFFFFF"} stroke={accent} strokeWidth={futureOn ? 2.4 : 1.4} />
      <text x={400} y={158} fontFamily={FONT_AR} fontSize={11.5} fontWeight={800} fill="#0F172A" textAnchor="middle">
        المستقبلية
      </text>
      <text x={400} y={174} fontFamily={FONT_AR} fontSize={10} fontWeight={700} fill="#0369A1" textAnchor="middle">
        عقود إلزامية
      </text>

      <rect x={210} y={140} width={122} height={42} rx={8} fill={optionOn ? "#DBEAFE" : "#FFFFFF"} stroke={accent} strokeWidth={optionOn ? 2.4 : 1.4} />
      <text x={271} y={158} fontFamily={FONT_AR} fontSize={11.5} fontWeight={800} fill="#0F172A" textAnchor="middle">
        الاختيار
      </text>
      <text x={271} y={174} fontFamily={FONT_AR} fontSize={10} fontWeight={700} fill="#0369A1" textAnchor="middle">
        حق وليس إلزام
      </text>
    </svg>
  );
}

export const Scene04MarketsTree = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const frame = useCurrentFrame();
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes?.scene4?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const treeState = getCueElementState(frame, fps, duration, cues.marketsTreeCard || { enterSec: 0.5 });
  const branchStates = getGroupCueStates(frame, fps, duration, cues.marketBranches || [], { activeScale: 1.02 });
  const effState = getCueElementState(frame, fps, duration, cues.efficientMarketCard || { enterSec: 30.0 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 48.0 });

  const branches = [
    {
      id: "moneyMarket",
      sticker: "coin",
      title: "أسواق النقد (أقل من سنة)",
      desc: "تداول الأدوات قصيرة الأجل الأقل من سنة.",
    },
    {
      id: "capitalMarket",
      sticker: "chart_up",
      title: "أسواق رأس المال (أكثر من سنة)",
      desc: "الحاضرة (السوق الأولي والثانوي كالبورصة)، المستقبلية الإلزامية، والاختيار.",
    },
  ];

  return (
    <V3SceneShell
      mood="concept_thinking"
      lessonLabel={LESSON_LABEL}
      sectionTitle="4 · الأسواق المالية وكفاءتها"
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
        <HeroHeader
          badge="الفصل الثاني"
          title="أنواع الأسواق المالية وكفاءتها"
          subtitle={null}
          mood="concept_thinking"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      <CueMotionBox state={treeState}>
        <SurfaceCard borderAccent={palette.accent} padding="10px 12px" style={{ direction: "rtl" }}>
          <MarketsTreeSvg frame={frame} fps={fps} accent={palette.accent} />
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
        {branches.map((b, idx) => {
          const st = branchStates[idx];
          return (
            <CueMotionBox key={b.id} state={st}>
              <SurfaceCard
                padding="11px 13px"
                borderAccent={st?.isActive ? palette.accent : `${palette.accent}55`}
                bg={palette.bgTint}
                style={{ direction: "rtl", height: "100%", boxSizing: "border-box" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 4 }}>
                  <AnimatedSticker
                    name={b.sticker}
                    size={22}
                    delay={Math.max(2, st?.enterFrame ?? 4)}
                    loop={false}
                    exitFrame={Math.max(12, duration - 11)}
                    style={{ flexShrink: 0 }}
                  />
                  <div style={{ fontFamily: FONT_AR, fontSize: 13.2, fontWeight: 900, color: palette.accent }}>
                    {b.title}
                  </div>
                </div>
                <div style={{ fontFamily: FONT_AR, fontSize: 11.8, fontWeight: 600, color: "#334155", lineHeight: 1.48 }}>
                  {b.desc}
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}
      </div>

      <CueMotionBox state={effState}>
        <SurfaceCard borderAccent={palette.accent} bg={palette.bgTint} padding="11px 13px" style={{ direction: "rtl" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 4 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <AnimatedSticker
                name="magnifying_glass"
                size={24}
                delay={Math.max(2, effState?.enterFrame ?? 4)}
                loop={false}
                exitFrame={Math.max(12, duration - 11)}
                style={{ flexShrink: 0 }}
              />
              <span style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: palette.accent }}>
                السوق المالي الكفء
              </span>
            </div>
            <CalmBadge label="شفافية كاملة" accent={palette.accent} bg={palette.badgeBg} />
          </div>
          <div style={{ fontFamily: FONT_AR, fontSize: 12.2, fontWeight: 600, color: "#334155", lineHeight: 1.5 }}>
            تعكس الأسعار كل المعلومات المتاحة للجميع مجاناً أو بتكلفة منخفضة، دون أن يحتكرها فرد واحد، مع وجود بائعين ومشترين ومحللين كُثر.
          </div>
        </SurfaceCard>
      </CueMotionBox>

      <CueCalloutBanner
        state={calloutState}
        icon="🏛️"
        title="السوق المالي الكفء يعكس كل المعلومات المتاحة دون احتكار"
        pill={<CalmBadge label="السوق الكفء" accent={palette.accent} bg={palette.badgeBg} />}
      />
    </V3SceneShell>
  );
};

function TBillCalcSvg({ frame, fps }) {
  const barFull = interpolate(frame, [fps * 26, fps * 33], [0, 280], CLAMP);
  const barBuy = interpolate(frame, [fps * 26, fps * 33], [0, 271], CLAMP);
  const gapOpacity = interpolate(frame, [fps * 30, fps * 34], [0, 1], CLAMP);
  const gauge1 = interpolate(frame, [fps * 31, fps * 41], [0, 1], CLAMP);
  const gauge2 = interpolate(frame, [fps * 42, fps * 51], [0, 1], CLAMP);

  const arcDash = 2 * Math.PI * 32;
  const offset1 = arcDash * (1 - gauge1 * 0.72);
  const offset2 = arcDash * (1 - gauge2 * 0.7);

  return (
    <svg viewBox="0 0 600 185" width="100%" height={215} style={{ display: "block", direction: "ltr" }}>
      <rect x={1} y={1} width={598} height={183} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      {/* Nominal Bar */}
      <text x={448} y={32} fontFamily={FONT_AR} fontSize={12.5} fontWeight={800} fill="#0F172A" textAnchor="start">
        القيمة الاسمية
      </text>
      <rect x={155} y={18} width={280} height={18} rx={6} fill="#E2E8F0" />
      <rect x={155} y={18} width={barFull} height={18} rx={6} fill="#0284C7" />
      <text x={144} y={32} fontFamily={FONT_MONO} fontSize={13} fontWeight={800} fill="#0369A1" textAnchor="end">
        100
      </text>
      <text x={96} y={32} fontFamily={FONT_AR} fontSize={11.5} fontWeight={700} fill="#475569" textAnchor="end">
        مليون
      </text>

      {/* Purchase Bar */}
      <text x={448} y={62} fontFamily={FONT_AR} fontSize={12.5} fontWeight={800} fill="#0F172A" textAnchor="start">
        ثمن الشراء
      </text>
      <rect x={155} y={48} width={280} height={18} rx={6} fill="#E2E8F0" />
      <rect x={155} y={48} width={barBuy} height={18} rx={6} fill="#F59E0B" />
      <rect x={426} y={48} width={9} height={18} rx={3} fill="#DC2626" opacity={gapOpacity} />
      <text x={144} y={62} fontFamily={FONT_MONO} fontSize={13} fontWeight={800} fill="#B45309" textAnchor="end">
        97
      </text>
      <text x={96} y={62} fontFamily={FONT_AR} fontSize={11.5} fontWeight={700} fill="#475569" textAnchor="end">
        مليون
      </text>

      {/* Discount Badge */}
      <g opacity={gapOpacity}>
        <rect x={208} y={74} width={184} height={22} rx={11} fill="#FEF2F2" stroke="#DC2626" strokeWidth={1.2} />
        <text x={342} y={89} fontFamily={FONT_AR} fontSize={11.5} fontWeight={800} fill="#B91C1C" textAnchor="middle">
          خصم الفرق
        </text>
        <text x={280} y={89} fontFamily={FONT_MONO} fontSize={12} fontWeight={900} fill="#DC2626" textAnchor="middle">
          3
        </text>
        <text x={244} y={89} fontFamily={FONT_AR} fontSize={11} fontWeight={700} fill="#B91C1C" textAnchor="middle">
          مليون
        </text>
      </g>

      {/* Gauge 1: 12% */}
      <circle cx={420} cy={132} r={32} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth={7} />
      <circle
        cx={420}
        cy={132}
        r={32}
        fill="none"
        stroke="#059669"
        strokeWidth={7}
        strokeDasharray={arcDash}
        strokeDashoffset={offset1}
        strokeLinecap="round"
        transform="rotate(-90 420 132)"
      />
      <text x={420} y={138} fontFamily={FONT_MONO} fontSize={15} fontWeight={900} fill="#059669" textAnchor="middle">
        12%
      </text>
      <text x={420} y={177} fontFamily={FONT_AR} fontSize={12} fontWeight={800} fill="#334155" textAnchor="middle">
        ثلاثة شهور
      </text>

      {/* Gauge 2: 11.86% */}
      <circle cx={180} cy={132} r={32} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth={7} />
      <circle
        cx={180}
        cy={132}
        r={32}
        fill="none"
        stroke="#0284C7"
        strokeWidth={7}
        strokeDasharray={arcDash}
        strokeDashoffset={offset2}
        strokeLinecap="round"
        transform="rotate(-90 180 132)"
      />
      <text x={180} y={138} fontFamily={FONT_MONO} fontSize={14} fontWeight={900} fill="#0284C7" textAnchor="middle">
        11.86%
      </text>
      <text x={180} y={177} fontFamily={FONT_AR} fontSize={12} fontWeight={800} fill="#334155" textAnchor="middle">
        واحد وتسعون يوماً
      </text>
    </svg>
  );
}

export const Scene05TreasuryBills = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const frame = useCurrentFrame();
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const palette = getMoodPalette("aha_surprised");
  const cues = fullCues.scenes?.scene5?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const diagramState = getCueElementState(frame, fps, duration, cues.tbillDiagramCard || { enterSec: 0.5 });
  const formulaState = getCueElementState(frame, fps, duration, cues.formulaCard || { enterSec: 11.0 });
  const exampleStates = getGroupCueStates(frame, fps, duration, cues.exampleCards || [], { activeScale: 1.02 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 43.0 });

  const examples = [
    {
      id: "ex3m",
      sticker: "check_mark",
      title: (
        <>
          مدة <Ltr>3</Ltr> شهور
        </>
      ),
      desc: (
        <>
          <Ltr>(3 ÷ 100) × (12 ÷ 3) = 12%</Ltr> سنوياً
        </>
      ),
    },
    {
      id: "ex91d",
      sticker: "zap",
      title: (
        <>
          مدة <Ltr>91</Ltr> يوماً
        </>
      ),
      desc: (
        <>
          <Ltr>(3 ÷ 100) × (360 ÷ 91) = 11.86%</Ltr> سنوياً
        </>
      ),
    },
  ];

  return (
    <V3SceneShell
      mood="aha_surprised"
      lessonLabel={LESSON_LABEL}
      sectionTitle="5 · أذون الخزانة وتطبيق عملي"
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
          badge="صكوك المديونية الحكومية"
          title="أذون الخزانة وحساب العائد السنوي"
          subtitle={null}
          mood="aha_surprised"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      <CueMotionBox state={diagramState}>
        <SurfaceCard borderAccent={palette.accent} padding="10px 12px" style={{ direction: "rtl" }}>
          <TBillCalcSvg frame={frame} fps={fps} />
        </SurfaceCard>
      </CueMotionBox>

      <CueMotionBox state={formulaState}>
        <SurfaceCard padding="10px 14px" bg={palette.bgTint} borderAccent={`${palette.accent}66`} style={{ direction: "rtl", textAlign: "center" }}>
          <div style={{ fontFamily: FONT_AR, fontSize: 13.2, fontWeight: 700, color: "#0F172A", lineHeight: 1.55 }}>
            نسبة العائد = (القيمة الاسمية − ثمن الشراء) ÷ القيمة الاسمية × (<Ltr>12</Ltr> أو <Ltr>360</Ltr> ÷ فترة الاستحقاق)
          </div>
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
        {examples.map((ex, idx) => {
          const st = exampleStates[idx];
          return (
            <CueMotionBox key={ex.id} state={st}>
              <SurfaceCard
                padding="11px 13px"
                borderAccent={st?.isActive ? palette.accent : `${palette.accent}55`}
                bg={palette.bgTint}
                style={{ direction: "rtl", height: "100%", boxSizing: "border-box" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 4 }}>
                  <AnimatedSticker
                    name={ex.sticker}
                    size={22}
                    delay={Math.max(2, st?.enterFrame ?? 4)}
                    loop={false}
                    exitFrame={Math.max(12, duration - 11)}
                    style={{ flexShrink: 0 }}
                  />
                  <div style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: palette.accent }}>
                    {ex.title}
                  </div>
                </div>
                <div style={{ fontFamily: FONT_AR, fontSize: 12.2, fontWeight: 700, color: "#334155" }}>
                  {ex.desc}
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}
      </div>

      <CueCalloutBanner
        state={calloutState}
        icon="🏦"
        title="أذون الخزانة لا تدفع فائدة دورية، بل تُباع بخصم من قيمتها الاسمية"
        pill={<CalmBadge label="وزارة المالية" accent={palette.accent} bg={palette.badgeBg} />}
      />
    </V3SceneShell>
  );
};

function RiskReturnGaugeSvg({ frame, fps }) {
  const trackDraw = interpolate(frame, [fps * 2, fps * 32], [520, 0], CLAMP);
  const sliderT = interpolate(frame, [fps * 4, fps * 12, fps * 20, fps * 28, fps * 35], [0, 0.25, 0.55, 0.85, 1], CLAMP);
  const sliderX = interpolate(sliderT, [0, 1], [500, 100], CLAMP);
  const sliderY = interpolate(sliderT, [0, 1], [122, 34], CLAMP);

  const stations = [
    { id: "bondsSecured", label: "سندات مضمونة", cx: 500, cy: 122, at: 5 },
    { id: "bondsUnsecured", label: "سندات غير مضمونة", cx: 367, cy: 93, at: 12 },
    { id: "stocksPreferred", label: "أسهم ممتازة", cx: 233, cy: 63, at: 26 },
    { id: "stocksOrdinary", label: "أسهم عادية", cx: 100, cy: 34, at: 19 },
  ];

  return (
    <svg viewBox="0 0 600 154" width="100%" height={195} style={{ display: "block", direction: "ltr" }}>
      <rect x={1} y={1} width={598} height={152} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <path d="M 500 122 L 100 34" fill="none" stroke="#CBD5E1" strokeWidth={7} strokeLinecap="round" opacity={0.4} />
      <path
        d="M 500 122 L 100 34"
        fill="none"
        stroke="#0284C7"
        strokeWidth={3.5}
        strokeDasharray="520"
        strokeDashoffset={trackDraw}
        strokeLinecap="round"
      />

      {stations.map((s) => {
        const active = frame >= fps * s.at;
        return (
          <g key={s.id} opacity={active ? 1 : 0.45}>
            <circle cx={s.cx} cy={s.cy} r={8} fill={active ? "#0284C7" : "#FFFFFF"} stroke="#0284C7" strokeWidth={2.2} />
            <text x={s.cx} y={s.cy - 15} fontFamily={FONT_AR} fontSize={11.5} fontWeight={800} fill="#0F172A" textAnchor="middle">
              {s.label}
            </text>
          </g>
        );
      })}

      <circle cx={sliderX} cy={sliderY} r={12} fill="#0284C7" opacity={0.22} />
      <circle cx={sliderX} cy={sliderY} r={6} fill="#FFFFFF" stroke="#0284C7" strokeWidth={3} />
      <text x={572} y={142} fontFamily={FONT_AR} fontSize={10.5} fontWeight={700} fill="#059669" textAnchor="end">
        مخاطرة وعائد أقل
      </text>
      <text x={28} y={142} fontFamily={FONT_AR} fontSize={10.5} fontWeight={700} fill="#DC2626" textAnchor="start">
        مخاطرة وعائد أعلى
      </text>
    </svg>
  );
}

export const Scene06SecuritiesGauge = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const frame = useCurrentFrame();
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes?.scene6?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const gaugeState = getCueElementState(frame, fps, duration, cues.gaugeCard || { enterSec: 0.5 });
  const secStates = getGroupCueStates(frame, fps, duration, cues.securitiesCards || [], { activeScale: 1.02 });
  const toolStates = getGroupCueStates(frame, fps, duration, cues.modernTools || [], { activeScale: 1.02 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 44.0 });

  const secCards = [
    {
      id: "bonds",
      sticker: "balance_scale",
      title: "السندات (مديونية طويلة)",
      desc: "مضمونة بأصول: مخاطرتها وفائدتها أقل · غير مضمونة: تعتمد على السمعة وفائدتها أعلى.",
    },
    {
      id: "stocks",
      sticker: "sparkles",
      title: "صكوك الملكية (الأسهم)",
      desc: "عادية: تصويت وعائد متغير بلا تاريخ استحقاق · ممتازة: مختلطة بعائد ثابت وأولوية.",
    },
  ];

  const tools = [
    {
      id: "cd",
      sticker: "coin",
      title: "شهادات الإيداع",
      desc: (
        <>
          حد أدنى <Ltr>25</Ltr> ألف دولار للاسمية و<Ltr>100</Ltr> ألف لحاملها
        </>
      ),
    },
    {
      id: "cp",
      sticker: "books",
      title: "الأوراق التجارية",
      desc: (
        <>
          الشركات الكبرى · <Ltr>3–270</Ltr> يوماً
        </>
      ),
    },
    {
      id: "ba",
      sticker: "globe_africa",
      title: "القبولات المصرفية",
      desc: "تسهل التجارة الخارجية",
    },
  ];

  return (
    <V3SceneShell
      mood="concept_thinking"
      lessonLabel={LESSON_LABEL}
      sectionTitle="6 · السندات والأسهم والأدوات"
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
        <HeroHeader
          badge="الفصل الثالث"
          title="السندات والأسهم والأدوات الحديثة"
          subtitle={null}
          mood="concept_thinking"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      <CueMotionBox state={gaugeState}>
        <SurfaceCard borderAccent={palette.accent} padding="10px 12px" style={{ direction: "rtl" }}>
          <RiskReturnGaugeSvg frame={frame} fps={fps} />
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
        {secCards.map((sc, idx) => {
          const st = secStates[idx];
          return (
            <CueMotionBox key={sc.id} state={st}>
              <SurfaceCard
                padding="10px 12px"
                borderAccent={st?.isActive ? palette.accent : `${palette.accent}55`}
                bg={palette.bgTint}
                style={{ direction: "rtl", height: "100%", boxSizing: "border-box" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 4 }}>
                  <AnimatedSticker
                    name={sc.sticker}
                    size={22}
                    delay={Math.max(2, st?.enterFrame ?? 4)}
                    loop={false}
                    exitFrame={Math.max(12, duration - 11)}
                    style={{ flexShrink: 0 }}
                  />
                  <div style={{ fontFamily: FONT_AR, fontSize: 13.2, fontWeight: 900, color: palette.accent }}>
                    {sc.title}
                  </div>
                </div>
                <div style={{ fontFamily: FONT_AR, fontSize: 11.8, fontWeight: 600, color: "#334155", lineHeight: 1.48 }}>
                  {sc.desc}
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}
      </div>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
        {tools.map((tl, idx) => {
          const st = toolStates[idx];
          return (
            <CueMotionBox key={tl.id} state={st}>
              <SurfaceCard
                padding="9px 11px"
                borderAccent={st?.isActive ? palette.accent : `${palette.accent}55`}
                bg="#FFFFFF"
                style={{ direction: "rtl", height: "100%", boxSizing: "border-box" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
                  <AnimatedSticker
                    name={tl.sticker}
                    size={20}
                    delay={Math.max(2, st?.enterFrame ?? 4)}
                    loop={false}
                    exitFrame={Math.max(12, duration - 11)}
                    style={{ flexShrink: 0 }}
                  />
                  <div style={{ fontFamily: FONT_AR, fontSize: 12.2, fontWeight: 900, color: palette.accent }}>
                    {tl.title}
                  </div>
                </div>
                <div style={{ fontFamily: FONT_AR, fontSize: 11, fontWeight: 600, color: "#334155", lineHeight: 1.45 }}>
                  {tl.desc}
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}
      </div>

      <CueCalloutBanner
        state={calloutState}
        icon="📊"
        title="تتنوع الصكوك والأدوات الحديثة بين الأمان والسيولة والعائد الأعلى"
        pill={<CalmBadge label="الأدوات المالية" accent={palette.accent} bg={palette.badgeBg} />}
      />
    </V3SceneShell>
  );
};
