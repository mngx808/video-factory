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
        <text x={110} y={48} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#334155" textAnchor="middle">
          شهادات الإيداع
        </text>
        <path d="M 46 66 L 174 66" stroke="#CBD5E1" strokeWidth={3} fill="none" />
        <path d="M 46 66 L 174 66" stroke={accent} strokeWidth={3} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg1)} fill="none" />
        <circle cx={46} cy={66} r={9} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
        <circle cx={Math.min(170, Math.max(58, tokenX1 * 0.45 + 35))} cy={66} r={4.5} fill={accent} />
        <circle cx={46} cy={66} r={13} fill="none" stroke={accent} strokeWidth={1.5} strokeDasharray="8 4" strokeDashoffset={13 * (1 - ring1)} />
        <text x={110} y={92} fontFamily={FONT_AR} fontSize={9.5} fill="#475569" textAnchor="middle">
          شهر إلى تسعة شهور
        </text>
        <text x={110} y={108} fontFamily={FONT_AR} fontSize={9.5} fill="#0F172A" textAnchor="middle">
          اسمية خمسة وعشرون · حامله مئة ألف
        </text>
      </g>

      <g>
        <text x={300} y={48} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#334155" textAnchor="middle">
          الأوراق التجارية
        </text>
        <path d="M 236 66 L 364 66" stroke="#CBD5E1" strokeWidth={3} fill="none" />
        <path d="M 236 66 L 364 66" stroke={accent} strokeWidth={3} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg2)} fill="none" />
        <circle cx={236} cy={66} r={9} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
        <circle cx={Math.min(360, Math.max(248, 240 + (tokenX2 - 210) * 0.55))} cy={66} r={4.5} fill={accent} />
        <circle cx={236} cy={66} r={13} fill="none" stroke={accent} strokeWidth={1.5} strokeDasharray="8 4" strokeDashoffset={13 * (1 - ring2)} />
        <text x={300} y={92} fontFamily={FONT_AR} fontSize={9.5} fill="#475569" textAnchor="middle">
          ثلاثة إلى مئتين وسبعين يوماً
        </text>
        <text x={300} y={108} fontFamily={FONT_AR} fontSize={9.5} fill="#0F172A" textAnchor="middle">
          مضاعفات خمسة وعشرين · بخصم
        </text>
      </g>

      <g>
        <text x={490} y={48} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#334155" textAnchor="middle">
          القبولات المصرفية
        </text>
        <path d="M 426 66 L 554 66" stroke="#CBD5E1" strokeWidth={3} fill="none" />
        <path d="M 426 66 L 554 66" stroke={accent} strokeWidth={3} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg3)} fill="none" />
        <circle cx={426} cy={66} r={9} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
        <circle cx={Math.min(550, Math.max(438, 430 + (tokenX3 - 380) * 0.65))} cy={66} r={4.5} fill={accent} />
        <circle cx={426} cy={66} r={13} fill="none" stroke={accent} strokeWidth={1.5} strokeDasharray="8 4" strokeDashoffset={13 * (1 - ring3)} />
        <text x={490} y={92} fontFamily={FONT_AR} fontSize={9.5} fill="#475569" textAnchor="middle">
          ثلاثون إلى مئتين وسبعين يوماً
        </text>
        <text x={490} y={108} fontFamily={FONT_AR} fontSize={9.5} fill="#0F172A" textAnchor="middle">
          مقبول للتجارة الخارجية
        </text>
      </g>

      <text x={300} y={142} fontFamily={FONT_AR} fontSize={11} fill="#64748B" textAnchor="middle">
        الورقة التجارية لا تُرد قبل الاستحقاق
      </text>
      <text x={300} y={162} fontFamily={FONT_AR} fontSize={11} fill="#64748B" textAnchor="middle">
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
      sectionTitle="5 · الأدوات الحديثة في أسواق النقد"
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
        <rect x={44} y={62} width={88} height={38} rx={10} fill={badgeBg} stroke={accent} strokeWidth={2} />
        <text x={88} y={78} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
          عربون
        </text>
        <text x={88} y={93} fontFamily={FONT_AR} fontSize={9.5} fill="#64748B" textAnchor="middle">
          غير مسترد
        </text>
        <path d="M 134 72 L 220 56" stroke={accent} strokeWidth={2.2} fill="none" markerEnd="url(#arrowCall)" strokeDasharray={100} pathLength={100} strokeDashoffset={100 * (1 - drawProg)} />
        <path d="M 134 90 L 220 112" stroke="#059669" strokeWidth={2.2} fill="none" markerEnd="url(#arrowCall)" strokeDasharray={100} pathLength={100} strokeDashoffset={100 * (1 - drawProg)} />

        <rect x={228} y={38} width={324} height={42} rx={8} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.5} />
        <text x={390} y={54} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">
          حق الشراء
        </text>
        <text x={390} y={71} fontFamily={FONT_AR} fontSize={9.5} fill="#475569" textAnchor="middle">
          تتوقع الصعود ← تشتري بالممارسة الأرخص وتبيع بالسوق الغالي
        </text>

        <rect x={228} y={88} width={324} height={42} rx={8} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.5} />
        <text x={390} y={104} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#059669" textAnchor="middle">
          حق البيع
        </text>
        <text x={390} y={121} fontFamily={FONT_AR} fontSize={9.5} fill="#475569" textAnchor="middle">
          تتوقع الهبوط ← تشتري من السوق الرخيص وتبيع بالممارسة الأعلى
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
        <text x={300} y={150} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#64748B" textAnchor="middle">
          مسار الخطوات الست
        </text>
        <path d="M 80 174 L 520 174" stroke="#CBD5E1" strokeWidth={3} fill="none" />
        <path d="M 80 174 L 520 174" stroke={accent} strokeWidth={3} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
        <circle cx={tokenX} cy={174} r={5.5} fill={accent} />
        {[1, 2, 3, 4, 5, 6].map((step, i) => {
          const cx = 80 + (i * 88);
          const ring = [ring1, ring2, ring3, ring4, ring5, ring6][i];
          return (
            <g key={step}>
              <circle cx={cx} cy={174} r={11} fill="#FFFFFF" stroke={accent} strokeWidth={2} />
              <text x={cx} y={178} fontFamily={FONT_MONO} fontSize={10} fontWeight="700" fill={accent} textAnchor="middle">
                {step}
              </text>
              <circle cx={cx} cy={174} r={15} fill="none" stroke={accent} strokeWidth={1.5} strokeDasharray="8 4" strokeDashoffset={15 * (1 - ring)} />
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
      sectionTitle="6 · عقود الخيارات والخطوات الست"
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
