import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import fullCues from "../cues/investment_ep2_full_cues.json";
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

const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 2";
const TOTAL_SCENES = 7;
const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };

const SpotMarketSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 0.5, fps * 12], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 2, fps * 20], [490, 110], CLAMP);
  const barW = interpolate(frame, [fps * 4, fps * 16], [0, 140], CLAMP);
  const gateProg = interpolate(frame, [fps * 14, fps * 22], [0, 1], CLAMP);
  const badgeScale = interpolate(frame, [fps * 18, fps * 22, fps * 26], [0.85, 1.05, 1.0], CLAMP);

  const pill1Prog = interpolate(frame, [fps * 4, fps * 12], [0, 1], CLAMP);
  const pill2Prog = interpolate(frame, [fps * 7, fps * 15], [0, 1], CLAMP);
  const pill3Prog = interpolate(frame, [fps * 10, fps * 18], [0, 1], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={208} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      {/* Band 1: Primary market */}
      <text x={300} y={22} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        السوق الأولي (توكيل سيارة جديدة)
      </text>
      <path d="M 490 54 L 110 54" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 490 54 L 110 54" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <path d="M 116 54 L 106 50 L 106 58 Z" fill={accent} style={{ opacity: drawProg, transform: `scale(${drawProg})`, transformOrigin: "110 54" }} />
      <circle cx={490} cy={54} r={22} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={490} y={58} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">
        مستثمر
      </text>
      <circle cx={110} cy={54} r={22} fill={badgeBg} stroke={accent} strokeWidth={2.5} />
      <text x={110} y={58} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
        خزينة الشركة
      </text>
      <circle cx={tokenX} cy={54} r={6} fill={accent} style={{ opacity: drawProg }} />

      {/* Band 2: Secondary market */}
      <text x={300} y={88} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        السوق الثانوي (البورصة / مستعملة)
      </text>
      <path d="M 490 114 L 240 114" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 490 114 L 240 114" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <path d="M 246 114 L 236 110 L 236 118 Z" fill={accent} style={{ opacity: drawProg, transform: `scale(${drawProg})`, transformOrigin: "240 114" }} />
      <circle cx={490} cy={114} r={22} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={490} y={118} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">
        مستثمر أ
      </text>
      <circle cx={240} cy={114} r={22} fill={badgeBg} stroke={accent} strokeWidth={2.5} />
      <text x={240} y={118} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
        مستثمر ب
      </text>
      <circle cx={490 - (490 - 240) * drawProg} cy={114} r={6} fill={accent} style={{ opacity: drawProg }} />

      {/* Locked gate between treasury and investor exchange */}
      <g transform={`translate(140, 98) scale(${gateProg})`}>
        <rect x={0} y={0} width={36} height={32} rx={6} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={2} />
        <circle cx={18} cy={16} r={5} fill="#CBD5E1" stroke="#64748B" strokeWidth={1.5} />
        <line x1={10} y1={22} x2={26} y2={22} stroke="#64748B" strokeWidth={2} />
        <line x1={10} y1={26} x2={26} y2={26} stroke="#64748B" strokeWidth={2} />
      </g>
      <rect x={20} y={96} width={100} height={36} rx={6} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={2} />
      <text x={70} y={114} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle">
        خزينة مغلقة
      </text>

      {/* Band 3: Regime pills */}
      <g transform={`translate(${100 - 80}, 156) scale(${badgeScale})`}>
        <rect x={0} y={0} width={160} height={28} rx={8} fill={badgeBg} stroke={accent} strokeWidth={1.5} />
        <rect x={10} y={20} width={barW * pill1Prog} height={6} rx={3} fill={accent} />
        <text x={80} y={18} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle">
          منتظمة
        </text>
      </g>
      <g transform={`translate(${300 - 80}, 156) scale(${badgeScale})`}>
        <rect x={0} y={0} width={160} height={28} rx={8} fill={badgeBg} stroke={accent} strokeWidth={1.5} />
        <rect x={10} y={20} width={barW * pill2Prog} height={6} rx={3} fill={accent} />
        <text x={80} y={18} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle">
          غير منتظمة
        </text>
      </g>
      <g transform={`translate(${500 - 80}, 156) scale(${badgeScale})`}>
        <rect x={0} y={0} width={160} height={28} rx={8} fill={badgeBg} stroke={accent} strokeWidth={1.5} />
        <rect x={10} y={20} width={barW * pill3Prog} height={6} rx={3} fill={accent} />
        <text x={80} y={18} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle">
          احتكار
        </text>
      </g>
    </svg>
  );
};

export const Scene03SpotMarkets = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes?.scene3?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 59.7 });

  const cards = [
    { id: "c1", sticker: "rocket", title: "السوق الأولي (إصدار جديد)", body: "طرح أول مرة عند التأسيس أو التوسع؛ النقود تدخل خزينة الشركة (مثل توكيل جديد)." },
    { id: "c2", sticker: "handshake", title: "السوق الثانوي (تداول قائم)", body: "تبادل الأوراق السابقة بين المستثمرين بالبورصة دون دخول أموال للشركة." },
    { id: "c3", sticker: "check_mark", title: "الأسواق المنتظمة", body: "تعمل داخل الدولة وتحت رقابة القوانين وفي مكان منظم كالبورصة الرسمية." },
    { id: "c4", sticker: "thinking", title: "غير المنتظمة والاحتكار", body: "غير المنتظمة خارج اللوائح (كالسوق السوداء)، والاحتكار سيطرة جهة واحدة." },
  ];

  return (
    <V3SceneShell
      mood="concept_thinking"
      lessonLabel={LESSON_LABEL}
      sectionTitle="3 · الأسواق الحاضرة ومفاهيمها الخمسة"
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
            <HeroHeader badge="فروع رأس المال (1)" title="الأسواق الحاضرة: التسليم والدفع فوراً" subtitle={null} mood="concept_thinking" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="coin" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <SpotMarketSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        title="السوق الأولي يمول خزينة الشركة، بينما السوق الثانوي تداول بين المستثمرين فقط"
        pill={<CalmBadge label="5 مفاهيم" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

const FuturesVsOptionsSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 0.5, fps * 12], [0, 1], CLAMP);
  const chainProg = interpolate(frame, [fps * 14, fps * 22], [0, 1], CLAMP);
  const branchScale = interpolate(frame, [fps * 18, fps * 22, fps * 26], [0.85, 1.05, 1.0], CLAMP);
  const branch1Prog = interpolate(frame, [fps * 18, fps * 26], [0, 1], CLAMP);
  const branch2Prog = interpolate(frame, [fps * 20, fps * 28], [0, 1], CLAMP);
  const token1X = interpolate(frame, [fps * 18, fps * 26], [296, 104], CLAMP);
  const token1Y = interpolate(frame, [fps * 18, fps * 26], [92, 66], CLAMP);
  const token2X = interpolate(frame, [fps * 20, fps * 28], [296, 104], CLAMP);
  const token2Y = interpolate(frame, [fps * 20, fps * 28], [92, 122], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={212} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      {/* Right zone: Futures */}
      <text x={450} y={42} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        الأسواق المستقبلية (العقود المستقبلية)
      </text>
      <circle cx={490} cy={78} r={22} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={490} y={82} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">
        البائع
      </text>
      <circle cx={330} cy={78} r={22} fill={badgeBg} stroke={accent} strokeWidth={2.5} />
      <text x={330} y={82} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
        المشتري
      </text>
      <path d="M 352 78 L 468 78" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 352 78 L 468 78" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - chainProg)} fill="none" />
      <path d="M 474 78 L 484 74 L 484 82 Z" fill={accent} style={{ opacity: chainProg, transform: `scale(${chainProg})`, transformOrigin: "468 78" }} />
      <g transform={`translate(430, 100) scale(${chainProg})`}>
        <rect x={0} y={0} width={40} height={34} rx={6} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={2} />
        <circle cx={20} cy={17} r={6} fill="#CBD5E1" stroke="#64748B" strokeWidth={1.5} />
        <line x1={14} y1={24} x2={26} y2={24} stroke="#64748B" strokeWidth={2} />
        <line x1={14} y1={28} x2={26} y2={28} stroke="#64748B" strokeWidth={2} />
      </g>
      <rect x={316} y={152} width={268} height={30} rx={8} fill={badgeBg} stroke={accent} strokeWidth={1.5} />
      <text x={450} y={172} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">
        إلزام كامل للطرفين
      </text>

      {/* Left zone: Options */}
      <text x={150} y={42} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">
        أسواق الاختيار (عقود الخيارات)
      </text>
      <circle cx={245} cy={92} r={14} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={245} y={96} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill={accent} textAnchor="middle">
        قسط
      </text>
      <path d="M 259 92 L 296 92" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 259 92 L 296 92" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <path d="M 302 92 L 312 88 L 312 96 Z" fill={accent} style={{ opacity: drawProg }} />

      {/* Switch node */}
      <circle cx={296} cy={92} r={8} fill="#FFFFFF" stroke={accent} strokeWidth={2} />

      {/* Upper green branch */}
      <path d="M 296 92 L 186 66" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 296 92 L 186 66" stroke="#059669" strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - branch1Prog)} fill="none" />
      <rect x={22} y={46} width={164} height={40} rx={8} fill="#D1FAE5" stroke="#059669" strokeWidth={1.5} style={{ opacity: branchScale, transform: `scale(${branchScale})`, transformOrigin: "104 66" }} />
      <text x={104} y={66} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle" style={{ opacity: branchScale }}>
        السوق لصالحك: تمارس وتربح
      </text>
      <circle cx={token1X} cy={token1Y} r={5} fill="#059669" style={{ opacity: branch1Prog }} />

      {/* Lower slate branch */}
      <path d="M 296 92 L 186 122" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 296 92 L 186 122" stroke="#DC2626" strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - branch2Prog)} fill="none" />
      <rect x={22} y={102} width={164} height={40} rx={8} fill="#FEE2E2" stroke="#DC2626" strokeWidth={1.5} style={{ opacity: branchScale, transform: `scale(${branchScale})`, transformOrigin: "104 122" }} />
      <text x={104} y={122} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle" style={{ opacity: branchScale }}>
        السوق ضدك: تتراجع ولا تمارس
      </text>
      <circle cx={token2X} cy={token2Y} r={5} fill="#DC2626" style={{ opacity: branch2Prog }} />

      {/* Options status pill */}
      <rect x={24} y={152} width={256} height={30} rx={8} fill={badgeBg} stroke={accent} strokeWidth={1.5} />
      <text x={152} y={172} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="middle">
        حق الشراء أو البيع مقابل ثمن الحق
      </text>
    </svg>
  );
};

export const Scene04FuturesVsOptions = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("warning_pitfall");
  const cues = fullCues.scenes?.scene4?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 54.25 });

  const cards = [
    { id: "c1", sticker: "locked", title: "الأسواق المستقبلية: عقد إلزامي", body: "اتفاق اليوم على سعر وكمية وتنفيذ مستقبلي؛ لا يحق لأي طرف التراجع عند حلول الموعد مهما تغير السعر." },
    { id: "c2", sticker: "check_mark", title: "أسواق الاختيار: حق بدون إلزام", body: "دفع ثمن بسيط مقابل حق الشراء أو البيع بسعر محدد؛ تمارس إذا ربحت وتتخلى إذا خسرت." },
  ];

  return (
    <V3SceneShell
      mood="warning_pitfall"
      lessonLabel={LESSON_LABEL}
      sectionTitle="4 · الأسواق المستقبلية مقابل الاختيار"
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
            <HeroHeader badge="فروع رأس المال (2 و3)" title="الفرق الحاسم: الإلزام مقابل الحق" subtitle={null} mood="warning_pitfall" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="balance_scale" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <FuturesVsOptionsSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        title="الامتحان في كلمة واحدة: المستقبلية تعني الإلزام للطرفين، والاختيار يعني الحق فقط"
        pill={<CalmBadge label="كلمة مفتاحية" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
