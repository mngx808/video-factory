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

const SCENE1_DURATION_FRAMES = fullCues.scenes?.scene1?.durationFrames ?? 2558;
const SCENE1_DURATION_SEC = fullCues.scenes?.scene1?.audioDurationSec ?? 84.689;
const SCENE2_DURATION_FRAMES = fullCues.scenes?.scene2?.durationFrames ?? 2703;
const SCENE2_DURATION_SEC = fullCues.scenes?.scene2?.audioDurationSec ?? 89.55;

const MarketsBridgeSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 0.5, fps * 12], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 2, fps * 30], [520, 80], CLAMP);
  const pillOp = interpolate(frame, [fps * 35, fps * 78], [0, 1], CLAMP);
  const hubRing = interpolate(frame, [fps * 0.5, fps * 12], [0, 1], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={208} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={26} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        السوق المالي: بيع وشراء وتداول الأوراق المالية
      </text>
      <path d="M 520 100 Q 300 40 80 100" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 520 100 Q 300 40 80 100" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />
      <circle cx={520} cy={100} r={20} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={520} y={104} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">أصحاب</text>
      <text x={520} y={118} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">الفائض</text>
      <text x={520} y={132} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill={accent} textAnchor="middle">المالي</text>
      <circle cx={80} cy={100} r={20} fill={badgeBg} stroke={accent} strokeWidth={2.5} />
      <text x={80} y={104} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">طالبو</text>
      <text x={80} y={118} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">التمويل</text>
      <circle cx={tokenX} cy={100} r={6} fill={accent} />
      <circle cx={300} cy={100} r={14} fill="none" stroke={accent} strokeWidth={2} strokeDasharray={12} strokeDashoffset={12 * (1 - hubRing)} />
      <text x={300} y={146} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#334155" textAnchor="middle">
        قناة مالية متحركة تنقل الفائض إلى المشروعات المنتجة
      </text>
      <g opacity={pillOp}>
        <rect x={40} y={156} width={120} height={22} rx={8} fill="#E0E7FF" stroke={accent} strokeWidth={1.5} />
        <text x={100} y={174} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle">توجيه المدخرات</text>
        <rect x={180} y={156} width={120} height={22} rx={8} fill="#D1FAE5" stroke={accent} strokeWidth={1.5} />
        <text x={240} y={174} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle">إنتاج ونقل المعلومات</text>
        <rect x={320} y={156} width={120} height={22} rx={8} fill="#FEE2E2" stroke={accent} strokeWidth={1.5} />
        <text x={380} y={174} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle">وسائل تبادل وتسوية</text>
        <rect x={460} y={156} width={120} height={22} rx={8} fill="#EDE9FE" stroke={accent} strokeWidth={1.5} />
        <text x={520} y={174} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle">إدارة المخاطر</text>
      </g>
      <g opacity={pillOp}>
        <rect x={40} y={180} width={100} height={14} rx={6} fill="#FEE2E2" stroke={accent} strokeWidth={1.5} />
        <text x={90} y={192} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="middle">التنويع</text>
        <rect x={160} y={180} width={100} height={14} rx={6} fill="#D1FAE5" stroke={accent} strokeWidth={1.5} />
        <text x={210} y={192} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="middle">التغطية</text>
        <rect x={280} y={180} width={100} height={14} rx={6} fill="#E0E7FF" stroke={accent} strokeWidth={1.5} />
        <text x={330} y={192} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#0F172A" textAnchor="middle">التأمين</text>
      </g>
    </svg>
  );
};

export const Scene01MarketsOverview = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("hook_excited");
  const cues = fullCues.scenes?.scene1?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 52.51 });

  const cards = [
    { id: "c1", sticker: "money_wings", title: "1. توجيه المدخرات", body: "نقل أموال أصحاب الفائض نحو المشروعات المنتجة بدل بقائها معطلة." },
    { id: "c2", sticker: "bar_chart", title: "2. إنتاج ونقل المعلومات", body: "إتاحة معلومات الأسعار والعوائد والمخاطر بشفافية لجميع المتعاملين." },
    { id: "c3", sticker: "handshake", title: "3. وسائل تبادل وتسوية", body: "توفير آليات سهلة وآمنة لإتمام الصفقات وتسوية الحقوق." },
    { id: "c4", sticker: "locked", title: "4. إدارة المخاطر (ثلاث آليات)", body: "التنويع (محفظة مختلفة)، والتغطية (عقود مشتقات)، والتأمين على المحفظة." },
  ];

  return (
    <V3SceneShell
      mood="hook_excited"
      lessonLabel={LESSON_LABEL}
      sectionTitle="1 · الأسواق المالية ووظائفها الأربع"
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
            <HeroHeader badge="الحلقة الثانية · الفصل الثاني" title="الأسواق المالية ووظائفها الاقتصادية" subtitle={null} mood="hook_excited" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="globe_africa" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <MarketsBridgeSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        title="إدارة المخاطر تتحقق عبر ثلاث آليات عملية: التنويع والتغطية باستخدام عقود المشتقات والتأمين على المحفظة"
        pill={<CalmBadge label="4 وظائف" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

const MoneyVsCapitalSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 0.5, fps * 12], [0, 1], CLAMP);
  const gaugeW = interpolate(frame, [fps * 2, fps * 30], [0, 160], CLAMP);
  const tokenX = interpolate(frame, [fps * 2, fps * 30], [300, 560], CLAMP);
  const chipOps = [0, 1, 2, 3].map((i) => interpolate(frame, [fps * (45 + i * 8), fps * (49 + i * 8)], [0, 1], CLAMP));
  const needleRot = interpolate(frame, [fps * 2, fps * 30], [0, 45], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={212} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={26} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        خط سنة واحدة يفصل بين أسواق النقد ورأس المال
      </text>
      <line x1={300} y1={60} x2={300} y2={140} stroke="#D97706" strokeWidth={6} strokeDasharray={40} strokeDashoffset={40 * (1 - drawProg)} />
      <text x={300} y={44} fontFamily={FONT_MONO} fontSize={14} fontWeight="700" fill="#D97706" textAnchor="middle">1</text>
      <rect x={330} y={54} width={250} height={48} rx={8} fill="#E0F2FE" stroke={accent} strokeWidth={1.5} />
      <text x={455} y={74} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">أقل من سنة: أسواق النقد</text>
      <text x={455} y={92} fontFamily={FONT_AR} fontSize={10} fontWeight="600" fill="#334155" textAnchor="middle">سيولة عالية جداً ومخاطر محدودة</text>
      <rect x={20} y={54} width={260} height={48} rx={8} fill="#E0E7FF" stroke={accent} strokeWidth={1.5} />
      <text x={150} y={74} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">سنة فأكثر أو حتى عشر سنوات</text>
      <text x={150} y={92} fontFamily={FONT_AR} fontSize={10} fontWeight="600" fill="#334155" textAnchor="middle">أسواق رأس المال: عائد أكبر ومخاطر أعلى</text>
      <rect x={20} y={118} width={110} height={24} rx={6} fill="#FFFFFF" stroke={accent} strokeWidth={1.5} opacity={chipOps[0]} />
      <text x={75} y={134} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle" opacity={chipOps[0]}>السندات الطويلة</text>
      <rect x={140} y={118} width={140} height={24} rx={6} fill="#FFFFFF" stroke={accent} strokeWidth={1.5} opacity={chipOps[1]} />
      <text x={210} y={134} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle" opacity={chipOps[1]}>الأسهم العادية والممتازة</text>
      <g>
        <rect x={340} y={112} width={110} height={22} rx={6} fill="#FFFFFF" stroke={accent} strokeWidth={1.5} opacity={chipOps[0]} />
        <text x={395} y={128} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle" opacity={chipOps[0]}>أذون الخزانة</text>
        <rect x={460} y={112} width={110} height={22} rx={6} fill="#FFFFFF" stroke={accent} strokeWidth={1.5} opacity={chipOps[1]} />
        <text x={515} y={128} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle" opacity={chipOps[1]}>شهادات الإيداع</text>
        <rect x={340} y={140} width={110} height={22} rx={6} fill="#FFFFFF" stroke={accent} strokeWidth={1.5} opacity={chipOps[2]} />
        <text x={395} y={156} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle" opacity={chipOps[2]}>الأوراق التجارية</text>
        <rect x={460} y={140} width={110} height={22} rx={6} fill="#FFFFFF" stroke={accent} strokeWidth={1.5} opacity={chipOps[3]} />
        <text x={515} y={156} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#0F172A" textAnchor="middle" opacity={chipOps[3]}>القبولات المصرفية</text>
      </g>
      <rect x={20} y={160} width={160} height={10} rx={5} fill="#E2E8F0" />
      <rect x={20} y={160} width={gaugeW} height={10} rx={5} fill={accent} />
      <path d="M 100 150 L 100 170" stroke={accent} strokeWidth={2} fill="none" transform={`rotate(${needleRot}, 100, 160)`} />
      <text x={100} y={190} fontFamily={FONT_AR} fontSize={10} fontWeight="700" fill="#334155" textAnchor="middle">مقياس العائد والمخاطر المتصاعد</text>
      <circle cx={tokenX} cy={104} r={6} fill={accent} />
    </svg>
  );
};

export const Scene02MoneyVsCapital = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes?.scene2?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 55.52 });

  const cards = [
    { id: "c1", sticker: "zap", title: "أسواق النقد (أقل من سنة)", body: "أدوات قصيرة الأجل، سيولة عالية جداً، مخاطر محدودة: أذون خزانة، شهادات إيداع، أوراق تجارية، قبولات." },
    { id: "c2", sticker: "chart_up", title: "أسواق رأس المال (سنة فأكثر)", body: <>أدوات طويلة الأجل حتى <Ltr>10</Ltr> سنوات أو بلا استحقاق: السندات الطويلة والأسهم، فرص عائد أكبر ومخاطر أعلى.</> },
  ];

  return (
    <V3SceneShell
      mood="concept_thinking"
      lessonLabel={LESSON_LABEL}
      sectionTitle="2 · أسواق النقد مقابل أسواق رأس المال"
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
            <HeroHeader badge="التصنيف الزمني" title="حد السنة الفاصل بين النقد ورأس المال" subtitle={null} mood="concept_thinking" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="hourglass" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <MoneyVsCapitalSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        title="أقل من سنة هي سوق النقد فوراً، وسنة فأكثر هي سوق رأس المال"
        pill={<CalmBadge label="قاعدة التصنيف" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
