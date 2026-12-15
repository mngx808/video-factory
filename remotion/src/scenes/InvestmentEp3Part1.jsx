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

const SecuritiesTreeSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 20], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 2, fps * 22], [300, 100], CLAMP);
  const tokenY = interpolate(frame, [fps * 2, fps * 22], [86, 130], CLAMP);
  const barW = interpolate(frame, [fps * 5, fps * 25], [0, 220], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={212} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        الورقة المالية: صك قانوني بحق مالي
      </text>
      <circle cx={300} cy={62} r={24} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={300} y={66} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">
        الورقة
      </text>
      <path d="M 300 86 L 100 130" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 300 86 L 100 130" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <path d="M 300 86 L 500 130" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 300 86 L 500 130" stroke="#059669" strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <circle cx={100} cy={130} r={20} fill="#FFFFFF" stroke="#0284C7" strokeWidth={2.5} />
      <text x={100} y={134} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0284C7" textAnchor="middle">
        مديونية
      </text>
      <circle cx={500} cy={130} r={20} fill="#FFFFFF" stroke="#059669" strokeWidth={2.5} />
      <text x={500} y={134} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#059669" textAnchor="middle">
        ملكية
      </text>
      <text x={100} y={154} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle">
        صفتك: دائن ومقرض
      </text>
      <text x={500} y={154} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle">
        صفتك: شريك ومالك
      </text>
      <text x={100} y={171} fontFamily={FONT_AR} fontSize={9.5} fontWeight="700" fill="#0284C7" textAnchor="middle">
        عائد محدد وأولوية بالتصفية
      </text>
      <text x={100} y={186} fontFamily={FONT_AR} fontSize={9.5} fontWeight="700" fill="#0284C7" textAnchor="middle">
        أذون الخزانة · السندات
      </text>
      <text x={500} y={171} fontFamily={FONT_AR} fontSize={9.5} fontWeight="700" fill="#059669" textAnchor="middle">
        مشاركة بالربح وتبيع بالسوق
      </text>
      <text x={500} y={186} fontFamily={FONT_AR} fontSize={9.5} fontWeight="700" fill="#059669" textAnchor="middle">
        الأسهم العادية · الممتازة
      </text>
      <circle cx={tokenX} cy={tokenY} r={7} fill={accent} />
      <rect x={190} y={166} width={220} height={8} rx={4} fill="#E2E8F0" />
      <rect x={190} y={166} width={barW} height={8} rx={4} fill={accent} />
      <text x={300} y={191} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#334155" textAnchor="middle">
        خمس مسائل عملية قادمة
      </text>
    </svg>
  );
};

export const Scene01SecuritiesTree = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("hook_excited");
  const cues = fullCues.scenes?.scene1?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 40.0 });

  const cards = [
    {
      id: "c1",
      sticker: "locked",
      title: "صكوك المديونية (دائن ومُقرض)",
      body: <>تقرض الدولة أو الشركة؛ لك استرداد الأصل في الاستحقاق وعائد محدد وأولوية قبل الملاك بالتصفية.</>,
      mini: <>دائن · استرداد الأصل · أولوية بالتصفية</>,
    },
    {
      id: "c2",
      sticker: "chart_up",
      title: "صكوك الملكية (شريك ومالك)",
      body: <>تشتري حصة من رأس المال؛ تشارك بالنمو والخسارة ولا تسترد من الشركة بل تبيع سهمك في السوق.</>,
      mini: <>شريك · ربح وخسارة · بيع بالسوق</>,
    },
  ];

  return (
    <V3SceneShell
      mood="hook_excited"
      lessonLabel={LESSON_LABEL}
      sectionTitle="1 · عائلتا الأوراق المالية التقليدية"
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
            <HeroHeader badge="الحلقة الثالثة · الفصل الثالث" title="صكوك المديونية مقابل صكوك الملكية" subtitle={null} mood="hook_excited" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="books" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <SecuritiesTreeSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
                  <div style={{ fontFamily: FONT_AR, fontSize: 10, color: "#64748B", marginTop: 3 }}>{card.mini}</div>
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}
      </div>

      <CueCalloutBanner
        state={calloutState}
        icon=""
        title="صك المديونية يجعلك دائناً تسترد الأصل عند الاستحقاق، والملكية تجعلك شريكاً يبيع بالسوق"
        pill={<CalmBadge label="عائلتان" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

const TreasuryBridgeSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 20], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 2, fps * 22], [100, 500], CLAMP);
  const tokenY = interpolate(frame, [fps * 2, fps * 22], [78, 102], CLAMP);
  const barW = interpolate(frame, [fps * 5, fps * 25], [0, 220], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={182} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        أذون الخزانة: البيع بخصم ومسألتي الشهور والأيام
      </text>
      <circle cx={100} cy={78} r={22} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={100} y={82} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">
        ثمن الشراء
      </text>
      <text x={82} y={96} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">
        97
      </text>
      <text x={115} y={96} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">
        مليون
      </text>
      <path d="M 100 102 L 500 102" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 100 102 L 500 102" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <circle cx={500} cy={78} r={22} fill={badgeBg} stroke={accent} strokeWidth={2.5} />
      <text x={500} y={82} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
        القيمة الاسمية
      </text>
      <text x={480} y={96} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
        100
      </text>
      <text x={516} y={96} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
        مليون
      </text>
      <circle cx={tokenX} cy={tokenY} r={6} fill={accent} />
      <rect x={210} y={136} width={220} height={10} rx={5} fill="#E2E8F0" />
      <rect x={210} y={136} width={barW} height={10} rx={5} fill={accent} />
      <text x={300} y={150} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#334155" textAnchor="middle">
        الفجوة بين الشراء والاستحقاق
      </text>
      <text x={300} y={164} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#059669" textAnchor="middle">
        ربح ثلاثة ملايين بدون فائدة دورية
      </text>
      <rect x={20} y={174} width={128} height={18} rx={6} fill="#E0F2FE" stroke="#0284C7" strokeWidth={1.5} />
      <text x={46} y={187} fontFamily={FONT_MONO} fontSize={9.5} fontWeight="700" fill="#0284C7" textAnchor="middle">
        12%
      </text>
      <text x={102} y={187} fontFamily={FONT_AR} fontSize={9.5} fontWeight="700" fill="#0284C7" textAnchor="middle">
        لثلاثة شهور
      </text>
      <rect x={452} y={174} width={128} height={18} rx={6} fill="#E0F2FE" stroke="#0284C7" strokeWidth={1.5} />
      <text x={480} y={187} fontFamily={FONT_MONO} fontSize={9.5} fontWeight="700" fill="#0284C7" textAnchor="middle">
        11.86%
      </text>
      <text x={540} y={187} fontFamily={FONT_AR} fontSize={9.5} fontWeight="700" fill="#0284C7" textAnchor="middle">
        سنة تجارية
      </text>
      <text x={260} y={193} fontFamily={FONT_MONO} fontSize={9.5} fontWeight="700" fill="#64748B" textAnchor="middle">
        91 · 182 · 273 · 364
      </text>
      <text x={352} y={193} fontFamily={FONT_AR} fontSize={9.5} fontWeight="700" fill="#64748B" textAnchor="middle">
        يوماً
      </text>
    </svg>
  );
};

export const Scene02TreasuryBills = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes?.scene2?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 8.0 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 40.0 });

  const whiteboardRows = [
    { enterSec: 19.75, content: <>قانون نسبة العائد السنوي: ((القيمة الاسمية <Ltr>−</Ltr> ثمن الشراء) <Ltr>÷</Ltr> القيمة الاسمية) <Ltr>×</Ltr> (<Ltr>12</Ltr> أو <Ltr>360</Ltr> <Ltr>÷</Ltr> المدة)</> },
    { enterSec: 46.07, content: <>الخصم (<Ltr>100</Ltr> مليون اسمية، <Ltr>97</Ltr> شراء): (<Ltr>100</Ltr> <Ltr>−</Ltr> <Ltr>97</Ltr>) <Ltr>÷</Ltr> <Ltr>100</Ltr> = <Ltr>0.03</Ltr> (<Ltr>3</Ltr> مليون ربح)</> },
    { enterSec: 68.01, content: <>حالة <Ltr>3</Ltr> شهور: <Ltr>0.03</Ltr> <Ltr>×</Ltr> (<Ltr>12</Ltr> <Ltr>÷</Ltr> <Ltr>3</Ltr>) = <Ltr>0.03</Ltr> <Ltr>×</Ltr> <Ltr>4</Ltr> = <Ltr>12%</Ltr> سنوياً</> },
    { enterSec: 83.37, content: <>حالة <Ltr>91</Ltr> يوماً: <Ltr>0.03</Ltr> <Ltr>×</Ltr> (<Ltr>360</Ltr> <Ltr>÷</Ltr> <Ltr>91</Ltr>) = <Ltr>0.03</Ltr> <Ltr>×</Ltr> <Ltr>3.95604</Ltr> = <Ltr>11.86%</Ltr> (المنهج <Ltr>360</Ltr>، البنوك <Ltr>365</Ltr>)</> },
  ];

  const cards = [
    {
      id: "c1",
      sticker: "alarm_clock",
      title: "سمات أذون الخزانة الحكومية",
      body: <>تصدرها وزارة المالية لسد العجز المؤقت، من <Ltr>91</Ltr> إلى <Ltr>364</Ltr> يوماً وتُباع بخصم بدون فائدة دورية شهرية.</>,
    },
    {
      id: "c2",
      sticker: "lightbulb",
      title: <>فارق <Ltr>360</Ltr> مقابل <Ltr>365</Ltr> يوماً</>,
      body: <>امتحانات المنهج تحسب السنة التجارية <Ltr>360</Ltr> يوماً، بينما الواقع المصرفي يحسب <Ltr>365</Ltr> يوماً.</>,
    },
  ];

  return (
    <V3SceneShell
      mood="concept_thinking"
      lessonLabel={LESSON_LABEL}
      sectionTitle="2 · أذون الخزانة ومسائل الخصم"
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
            <HeroHeader badge="صكوك المديونية الحكومية" title="أذون الخزانة: البيع بخصم ومسألتي الشهور والأيام" subtitle={null} mood="concept_thinking" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="coin" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <TreasuryBridgeSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        icon=""
        title="أذون الخزانة لا تمنح فائدة دورية بل تُباع بخصم، والمنهج يحسب السنة ثلاثمئة وستين يوماً"
        pill={<CalmBadge label="صح وخطأ" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
