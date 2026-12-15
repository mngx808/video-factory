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

const SCENE_SVG_H = 206;

const MoneyToolsSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg1 = interpolate(frame, [fps * 1, fps * 12], [0, 1], CLAMP);
  const drawProg2 = interpolate(frame, [fps * 3, fps * 14], [0, 1], CLAMP);
  const drawProg3 = interpolate(frame, [fps * 5, fps * 16], [0, 1], CLAMP);
  const tokenX1 = interpolate(frame, [fps * 2, fps * 13], [120, 300], CLAMP);
  const tokenX2 = interpolate(frame, [fps * 4, fps * 15], [120, 420], CLAMP);
  const tokenX3 = interpolate(frame, [fps * 6, fps * 17], [120, 540], CLAMP);
  const ring1 = interpolate(frame, [fps * 1, fps * 12], [0, 1], CLAMP);
  const ring2 = interpolate(frame, [fps * 3, fps * 14], [0, 1], CLAMP);
  const ring3 = interpolate(frame, [fps * 5, fps * 16], [0, 1], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={22} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        ثلاث أدوات مالية حديثة
      </text>

      <g>
        <text x={40} y={48} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#334155" textAnchor="start">
          شهادات الإيداع
        </text>
        <path d="M 40 68 L 300 68" stroke="#CBD5E1" strokeWidth={3} fill="none" />
        <path d="M 40 68 L 300 68" stroke={accent} strokeWidth={3} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg1)} fill="none" />
        <circle cx={40} cy={68} r={10} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
        <circle cx={tokenX1} cy={68} r={5} fill={accent} />
        <circle cx={40} cy={68} r={14} fill="none" stroke={accent} strokeWidth={1.5} strokeDasharray="8 4" strokeDashoffset={14 * (1 - ring1)} />
        <text x={40} y={92} fontFamily={FONT_AR} fontSize={11} fill="#475569" textAnchor="start">
          من شهر إلى ثلاثة شهور وقد تصل لتسعة
        </text>
        <text x={40} y={108} fontFamily={FONT_AR} fontSize={10} fill="#0F172A" textAnchor="start">
          اسمية خمسة وعشرون ألفاً · لحاملها مئة ألف
        </text>
      </g>

      <g>
        <text x={210} y={48} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#334155" textAnchor="start">
          الأوراق التجارية
        </text>
        <path d="M 210 68 L 420 68" stroke="#CBD5E1" strokeWidth={3} fill="none" />
        <path d="M 210 68 L 420 68" stroke={accent} strokeWidth={3} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg2)} fill="none" />
        <circle cx={210} cy={68} r={10} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
        <circle cx={tokenX2} cy={68} r={5} fill={accent} />
        <circle cx={210} cy={68} r={14} fill="none" stroke={accent} strokeWidth={1.5} strokeDasharray="8 4" strokeDashoffset={14 * (1 - ring2)} />
        <text x={210} y={92} fontFamily={FONT_AR} fontSize={11} fill="#475569" textAnchor="start">
          من ثلاثة إلى مئتين وسبعين يوماً
        </text>
        <text x={210} y={108} fontFamily={FONT_AR} fontSize={10} fill="#0F172A" textAnchor="start">
          مضاعفات خمسة وعشرين ألفاً · بخصم
        </text>
      </g>

      <g>
        <text x={380} y={48} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#334155" textAnchor="start">
          القبولات المصرفية
        </text>
        <path d="M 380 68 L 560 68" stroke="#CBD5E1" strokeWidth={3} fill="none" />
        <path d="M 380 68 L 560 68" stroke={accent} strokeWidth={3} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg3)} fill="none" />
        <circle cx={380} cy={68} r={10} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
        <circle cx={tokenX3} cy={68} r={5} fill={accent} />
        <circle cx={380} cy={68} r={14} fill="none" stroke={accent} strokeWidth={1.5} strokeDasharray="8 4" strokeDashoffset={14 * (1 - ring3)} />
        <text x={380} y={92} fontFamily={FONT_AR} fontSize={11} fill="#475569" textAnchor="start">
          من ثلاثين إلى مئتين وسبعين يوماً
        </text>
        <text x={380} y={108} fontFamily={FONT_AR} fontSize={10} fill="#0F172A" textAnchor="start">
          مقبول للتجارة الخارجية
        </text>
      </g>

      <text x={300} y={140} fontFamily={FONT_AR} fontSize={11} fill="#64748B" textAnchor="middle">
        الورقة التجارية لا تُرد قبل الاستحقاق
      </text>
      <text x={300} y={158} fontFamily={FONT_AR} fontSize={11} fill="#64748B" textAnchor="middle">
        مخاطر القبولات محدودة · تُباع بخصم
      </text>
    </svg>
  );
};

export const Scene05ModernMoneyTools = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes?.scene5?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 53.93 });

  const cards = [
    {
      id: "c1",
      sticker: "coin",
      title: "1. شهادات الإيداع القابلة للتداول",
      body: <>من البنوك الكبرى والمؤسسات شبه المصرفية، ومعظمها لحامله، مدتها من شهر إلى ثلاثة شهور وقد تصل لتسعة شهور؛ حد أدنى <Ltr>$25,000</Ltr> للاسمية و<Ltr>$100,000</Ltr> لحاملها حتى مليون.</>,
    },
    {
      id: "c2",
      sticker: "locked",
      title: "2. الأوراق التجارية (كمبيالات شركات)",
      body: <>كمبيالات لحاملها تصدرها الشركات القوية مالياً لتمويل الأجور والإيجار والكهرباء والمياه، من ثلاثة إلى مئتين وسبعين يوماً بمضاعفات <Ltr>$25,000</Ltr>، تُباع بخصم وتتميز بالسيولة خلال يوم أو يومين، ولا تُرد قبل الاستحقاق.</>,
    },
    {
      id: "c3",
      sticker: "globe_africa",
      title: "3. القبولات المصرفية",
      body: <>أوامر دفع آجلة يختمها البنك بكلمة مقبول لتمويل التجارة الخارجية بين المستورد والمصدر، من ثلاثين إلى مئتين وسبعين يوماً، وغالباً من شهر لثلاثة شهور، تُباع بخصم ومخاطرها محدودة.</>,
    },
  ];

  return (
    <V3SceneShell
      mood="concept_thinking"
      lessonLabel={LESSON_LABEL}
      sectionTitle="5 · الأدوات المالية الحديثة في أسواق النقد"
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
            <HeroHeader badge="حدود وأرقام الامتحان" title="شهادات الإيداع والأوراق التجارية والقبولات" subtitle={null} mood="concept_thinking" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="bar_chart" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <MoneyToolsSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 8 }}>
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
        icon="💡"
        title="احفظ أرقام الامتحان: الاسمية 25 ألف دولار، لحاملها 100 ألف دولار وقد تصل فئاتها لمليون دولار، والورقة التجارية لا تُرد قبل الاستحقاق"
        pill={<CalmBadge label="أرقام دقيقة" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

const OptionsSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 38, fps * 76], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 38, fps * 76], [120, 520], CLAMP);
  const ring1 = interpolate(frame, [fps * 38, fps * 44], [0, 1], CLAMP);
  const ring2 = interpolate(frame, [fps * 44, fps * 50], [0, 1], CLAMP);
  const ring3 = interpolate(frame, [fps * 50, fps * 56], [0, 1], CLAMP);
  const ring4 = interpolate(frame, [fps * 56, fps * 62], [0, 1], CLAMP);
  const ring5 = interpolate(frame, [fps * 62, fps * 68], [0, 1], CLAMP);
  const ring6 = interpolate(frame, [fps * 68, fps * 74], [0, 1], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={22} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        محرك عقود الخيارات والخطوات الست
      </text>

      <g>
        <circle cx={120} cy={78} r={16} fill={badgeBg} stroke={accent} strokeWidth={2} />
        <text x={120} y={82} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
          عربون
        </text>
        <text x={120} y={98} fontFamily={FONT_AR} fontSize={10} fill="#64748B" textAnchor="middle">
          غير مسترد
        </text>
        <path d="M 140 78 L 260 78" stroke={accent} strokeWidth={2} fill="none" markerEnd="url(#arrowCall)" />
        <path d="M 140 78 L 260 78" stroke={accent} strokeWidth={2} fill="none" strokeDasharray="6 4" strokeDashoffset={6 * (1 - drawProg)} />
        <text x={300} y={60} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#334155" textAnchor="middle">
          حق الشراء
        </text>
        <text x={300} y={78} fontFamily={FONT_AR} fontSize={10} fill="#475569" textAnchor="middle">
          تتوقع الصعود → تشتري بالممارسة الأرخص
        </text>
        <text x={300} y={96} fontFamily={FONT_AR} fontSize={10} fill="#475569" textAnchor="middle">
          وتبيع بالسوق الغالي وتربح الفرق
        </text>
        <path d="M 140 78 L 260 78" stroke={accent} strokeWidth={2} fill="none" markerStart="url(#arrowPut)" />
        <text x={300} y={120} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#334155" textAnchor="middle">
          حق البيع
        </text>
        <text x={300} y={138} fontFamily={FONT_AR} fontSize={10} fill="#475569" textAnchor="middle">
          تتوقع الهبوط → تشتري من السوق الرخيص
        </text>
        <text x={300} y={156} fontFamily={FONT_AR} fontSize={10} fill="#475569" textAnchor="middle">
          وتبيع بالممارسة الأعلى
        </text>
      </g>

      <defs>
        <marker id="arrowCall" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
          <path d="M 0 0 L 10 3 L 0 6 Z" fill={accent} />
        </marker>
        <marker id="arrowPut" markerWidth="10" markerHeight="10" refX="1" refY="3" orient="auto" markerUnits="strokeWidth">
          <path d="M 10 0 L 0 3 L 10 6 Z" fill={accent} />
        </marker>
      </defs>

      <g>
        <text x={300} y={172} fontFamily={FONT_AR} fontSize={10.5} fill="#64748B" textAnchor="middle">
          مسار الخطوات الست
        </text>
        <path d="M 80 188 L 520 188" stroke="#CBD5E1" strokeWidth={3} fill="none" />
        <path d="M 80 188 L 520 188" stroke={accent} strokeWidth={3} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
        <circle cx={tokenX} cy={188} r={6} fill={accent} />
        {[1, 2, 3, 4, 5, 6].map((step, i) => {
          const cx = 80 + (i * 88);
          const ring = [ring1, ring2, ring3, ring4, ring5, ring6][i];
          return (
            <g key={step}>
              <circle cx={cx} cy={188} r={11} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
              <text x={cx} y={192} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill={accent} textAnchor="middle">
                {step}
              </text>
              <circle cx={cx} cy={188} r={15} fill="none" stroke={accent} strokeWidth={1.5} strokeDasharray="8 4" strokeDashoffset={15 * (1 - ring)} />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

export const Scene06OptionsMechanics = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes?.scene6?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 49.41 });

  const cards = [
    {
      id: "c1",
      sticker: "chart_up",
      title: "فكرة الخيار والعربون",
      body: <>عربون غير مسترد اسمه ثمن الحق لتثبيت سعر سهم معين خلال فترة زمنية محددة: في حق الشراء تتوقع الصعود، وفي حق البيع تتوقع الهبوط.</>,
    },
    {
      id: "c2",
      sticker: "check_mark",
      title: "الخطوات الست النموذجية",
      body: <>إجمالي ثمن الحق <Ltr>→</Ltr> شراء ممارسة <Ltr>→</Ltr> بيع سوق <Ltr>→</Ltr> ربح محقق <Ltr>→</Ltr> صافي ربح <Ltr>→</Ltr> طرح العمولة.</>,
    },
  ];

  return (
    <V3SceneShell
      mood="concept_thinking"
      lessonLabel={LESSON_LABEL}
      sectionTitle="6 · منطق عقود الخيارات والخطوات الست"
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
        <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <HeroHeader badge="مشتقات السوق" title="حق الشراء وحق البيع وخطوات الحل الست" subtitle={null} mood="concept_thinking" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="target" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <OptionsSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        icon="💡"
        title="حق الشراء: نشتري بممارسة أرخص ونبيع بسوق أعلى؛ وننصح بالممارسة إذا غطى الخسارة أو يحقق ربحاً إيجابياً"
        pill={<CalmBadge label="6 خطوات" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
