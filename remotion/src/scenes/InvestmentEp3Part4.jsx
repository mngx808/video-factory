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

const ProfitWaterfallSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 22], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 2, fps * 28], [456, 144], CLAMP);
  const barW = interpolate(frame, [fps * 6, fps * 32], [0, 170], CLAMP);
  const glow = interpolate(frame, [fps * 30, fps * 36], [0, 1], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={182} style={{ display: "block", direction: "ltr" }}>
      <defs>
        <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#10B981" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="800" fill="#0F172A" textAnchor="middle">
        تدفق ربح حق الشراء (مسألة السكشن)
      </text>

      <path d="M 464 78 L 136 78" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 464 78 L 136 78" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />

      <rect x={464} y={60} width={104} height={36} rx={18} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={516} y={82} fontFamily={FONT_MONO} fontSize={11.5} fontWeight="800" fill={accent} textAnchor="middle">540,000</text>

      <rect x={32} y={60} width={104} height={36} rx={18} fill={badgeBg} stroke={accent} strokeWidth={2.5} />
      <text x={84} y={82} fontFamily={FONT_MONO} fontSize={11.5} fontWeight="800" fill="#0F172A" textAnchor="middle">585,000</text>

      <circle cx={tokenX} cy={78} r={6} fill={accent} />

      <rect x={215} y={128} width={170} height={8} rx={4} fill="#E2E8F0" />
      <rect x={215} y={128} width={barW} height={8} rx={4} fill={accent} />

      <circle cx={300} cy={156} r={24} fill="url(#glowGrad)" opacity={glow} />
      <rect x={210} y={144} width={180} height={22} rx={11} fill="#10B981" stroke="#047857" strokeWidth={2} />
      <text x={300} y={159} fontFamily={FONT_MONO} fontSize={12} fontWeight="800" fill="#FFFFFF" textAnchor="middle">+17,850</text>

      <text x={300} y={188} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#334155" textAnchor="middle">
        صافي الربح النهائي بعد العمولة
      </text>
    </svg>
  );
};

const DualGatePutSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 22], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 2, fps * 28], [448, 152], CLAMP);
  const barW = interpolate(frame, [fps * 6, fps * 32], [0, 170], CLAMP);
  const glow = interpolate(frame, [fps * 30, fps * 36], [0, 1], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={182} style={{ display: "block", direction: "ltr" }}>
      <defs>
        <radialGradient id="stopGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#DC2626" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="profitGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#059669" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#059669" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="800" fill="#0F172A" textAnchor="middle">
        بوابة حق البيع: الممارسة مقابل السوق
      </text>

      <path d="M 454 78 L 146 78" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 454 78 L 146 78" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />

      <rect x={456} y={60} width={114} height={36} rx={18} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={513} y={82} fontFamily={FONT_MONO} fontSize={11.5} fontWeight="800" fill={accent} textAnchor="middle">2,000,000</text>

      <rect x={30} y={60} width={114} height={36} rx={18} fill={badgeBg} stroke={accent} strokeWidth={2.5} />
      <text x={87} y={82} fontFamily={FONT_MONO} fontSize={11.5} fontWeight="800" fill="#0F172A" textAnchor="middle">1,800,000</text>

      <circle cx={tokenX} cy={78} r={6} fill={accent} />

      <rect x={215} y={128} width={170} height={8} rx={4} fill="#E2E8F0" />
      <rect x={215} y={128} width={barW} height={8} rx={4} fill={accent} />

      <circle cx={300} cy={156} r={24} fill="url(#stopGlow)" opacity={glow} />
      <rect x={210} y={144} width={180} height={22} rx={11} fill="#DC2626" stroke="#B91C1C" strokeWidth={2} />
      <text x={300} y={159} fontFamily={FONT_MONO} fontSize={12} fontWeight="800" fill="#FFFFFF" textAnchor="middle">-380,000</text>

      <text x={300} y={188} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#334155" textAnchor="middle">
        الخسارة الإجمالية عند الممارسة
      </text>
    </svg>
  );
};

export const Scene07CallOptionWorked = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("aha_surprised");
  const cues = fullCues.scenes?.scene7?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 13.65 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 60.44 });

  const whiteboardRows = [
    { enterSec: 13.65, content: <>السكشن (<Ltr>900</Ltr> سهم، حق <Ltr>30</Ltr>، ممارسة <Ltr>600</Ltr>، سوق <Ltr>650</Ltr>، عمولة <Ltr>150</Ltr>): الحق = <Ltr>900</Ltr>×<Ltr>30</Ltr> = <Ltr>27,000</Ltr></> },
    { enterSec: 31.2, content: <>شراء ممارسة: <Ltr>900</Ltr>×<Ltr>600</Ltr> = <Ltr>540,000</Ltr> | بيع سوق: <Ltr>900</Ltr>×<Ltr>650</Ltr> = <Ltr>585,000</Ltr> | محقق = <Ltr>45,000</Ltr></> },
    { enterSec: 48.74, content: <>طرح الحق والعمولة: <Ltr>45,000</Ltr> − <Ltr>27,000</Ltr> = <Ltr>18,000</Ltr> − <Ltr>150</Ltr> = <Ltr>+17,850</Ltr> (ننصح بالممارسة)</> },
    { enterSec: 66.29, content: <>الشيت (<Ltr>400</Ltr> سهم، حق <Ltr>8</Ltr>=<Ltr>3,200</Ltr>): <Ltr>124,000</Ltr> − <Ltr>120,000</Ltr> = <Ltr>4,000</Ltr> − <Ltr>3,200</Ltr> − <Ltr>100</Ltr> = <Ltr>+700</Ltr> (ننصح)</> },
  ];

  const cards = [
    { id: "c1", sticker: "gold_medal", title: "نتيجة مسألة السكشن الأولى", body: <>تحقق صافي ربح موجباً قدره <Ltr>17,850</Ltr> جنيهاً بعد العمولة → ننصح بالممارسة.</> },
    { id: "c2", sticker: "check_mark", title: "نتيجة مسألة الشيت الثانية", body: <>تحقق صافي ربح موجباً قدره <Ltr>700</Ltr> جنيه بعد الحق والعمولة → ننصح بالممارسة أيضاً.</> },
  ];

  return (
    <V3SceneShell
      mood="aha_surprised"
      lessonLabel={LESSON_LABEL}
      sectionTitle="7 · مسألتا حق الشراء بالخطوات الست"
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
            <HeroHeader badge="تطبيق عملي (حق الشراء)" title="حل مسألتي السكشن والشيت خطوة بخطوة" subtitle={null} mood="aha_surprised" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="trophy" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <ProfitWaterfallSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        icon="✅"
        title="في المسألتين يغطي الربح المحقق إجمالي ثمن الحق والعمولة، لذا ننصح بالممارسة"
        pill={<CalmBadge label="+17,850 / +700" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

export const Scene08PutOptionWorked = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("warning_pitfall");
  const cues = fullCues.scenes?.scene8?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const wbState = getCueElementState(frame, fps, duration, cues.mathWhiteboardCard || { enterSec: 12.53 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 55.5 });

  const whiteboardRows = [
    { enterSec: 14.32, content: "قاعدة حق البيع: نربح من الممارسة فقط عندما يكون سعر الممارسة أكبر من سعر السوق" },
    { enterSec: 32.23, content: <>مسألة الامتحان (<Ltr>2,000</Ltr> سهم، حق <Ltr>90</Ltr>، ممارسة <Ltr>900</Ltr>، سوق <Ltr>1,000</Ltr>): الحق = <Ltr>180,000</Ltr></> },
    { enterSec: 50.13, content: <>بالممارسة: بيع ممارسة <Ltr>1,800,000</Ltr> − شراء سوق <Ltr>2,000,000</Ltr> = خسارة إضافية <Ltr>-200,000</Ltr> (إجمالي <Ltr>-380,000</Ltr>)</> },
    { enterSec: 66.24, content: <>حالة رابحة (<Ltr>500</Ltr> سهم، ممارسة <Ltr>200</Ltr>، سوق <Ltr>160</Ltr>): شراء <Ltr>80,000</Ltr> وبيع <Ltr>100,000</Ltr> → الممارسة مربحة</> },
  ];

  const cards = [
    { id: "c1", sticker: "fire", title: <>القرار عند سوق <Ltr>1,000</Ltr> وممارسة <Ltr>900</Ltr></>, body: <>لا ننصح بالممارسة أبداً؛ التخلي يحصر الخسارة في <Ltr>180,000</Ltr> ويتفادى <Ltr>200,000</Ltr> خسارة إضافية.</> },
    { id: "c2", sticker: "check_mark", title: <>القرار عند سوق <Ltr>160</Ltr> وممارسة <Ltr>200</Ltr></>, body: <>الممارسة أعلى من السوق فنشتري بـ <Ltr>80,000</Ltr> ونبيع بـ <Ltr>100,000</Ltr> ونجني صافي ربح موجباً.</> },
  ];

  return (
    <V3SceneShell
      mood="warning_pitfall"
      lessonLabel={LESSON_LABEL}
      sectionTitle="8 · حق البيع ومتى نرفض الممارسة؟"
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
            <HeroHeader badge="تطبيق عملي (حق البيع)" title="القاعدة العكسية في حق البيع وحالة الخسارة" subtitle={null} mood="warning_pitfall" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="chart_down" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <DualGatePutSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        title="في حق البيع: لا نمارس إذا كان سعر السوق أعلى من الممارسة لأن الممارسة تضاعف الخسارة"
        pill={<CalmBadge label="لا ننصح" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
