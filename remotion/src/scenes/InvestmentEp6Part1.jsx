import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import fullCues from "../cues/investment_ep6_full_cues.json";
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

const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 6";
const TOTAL_SCENES = 8;
const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };

const SCENE_SVG_H = 212;

const RiskTaxonomySvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 0.5, fps * 12], [0, 1], CLAMP);
  const tokenX = interpolate(frame, [fps * 13, fps * 22], [430, 170], CLAMP);
  const sysProg = interpolate(frame, [fps * 23, fps * 30], [0, 1], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="800" fill="#0F172A" textAnchor="middle">
        انحراف العائد الفعلي عن المتوقع
      </text>

      <path d="M 436 66 L 164 66" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 436 66 L 164 66" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />

      <rect x={440} y={48} width={100} height={36} rx={18} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={490} y={70} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill={accent} textAnchor="middle">المتوقع</text>

      <rect x={60} y={48} width={100} height={36} rx={18} fill={badgeBg} stroke={accent} strokeWidth={2.5} />
      <text x={110} y={70} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">الفعلي</text>

      <circle cx={tokenX} cy={66} r={6} fill={accent} />

      <line x1={300} y1={84} x2={300} y2={104} stroke="#CBD5E1" strokeWidth={2} />
      <line x1={154} y1={104} x2={451} y2={104} stroke="#CBD5E1" strokeWidth={2} />
      <line x1={154} y1={104} x2={154} y2={116} stroke="#CBD5E1" strokeWidth={2} />
      <line x1={451} y1={104} x2={451} y2={116} stroke="#CBD5E1" strokeWidth={2} />

      <rect x={18} y={116} width={272} height={60} rx={10} fill="#D1FAE5" stroke="#059669" strokeWidth={2} />
      <text x={154} y={136} fontFamily={FONT_AR} fontSize={11.5} fontWeight="800" fill="#065F46" textAnchor="middle">غير منتظمة / خاصة</text>
      <text x={154} y={154} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#065F46" textAnchor="middle">مخاطر الإدارة · يعالجها التنويع</text>

      <rect x={320} y={116} width={262} height={60} rx={10} fill="#FEE2E2" stroke="#DC2626" strokeWidth={2} />
      <text x={451} y={136} fontFamily={FONT_AR} fontSize={11.5} fontWeight="800" fill="#7F1D1D" textAnchor="middle">منتظمة / عامة · لا يعالجها التنويع</text>

      <rect x={328} y={147} width={76} height={22} rx={6} fill="#FFFFFF" stroke="#DC2626" strokeWidth={1.5} />
      <text x={366} y={161} fontFamily={FONT_AR} fontSize={9.5} fontWeight="700" fill="#7F1D1D" textAnchor="middle">مخاطر التضخم</text>

      <rect x={410} y={147} width={78} height={22} rx={6} fill="#FFFFFF" stroke="#DC2626" strokeWidth={1.5} />
      <text x={449} y={161} fontFamily={FONT_AR} fontSize={9.5} fontWeight="700" fill="#7F1D1D" textAnchor="middle">مخاطر السوق</text>

      <rect x={494} y={147} width={80} height={22} rx={6} fill="#FFFFFF" stroke="#DC2626" strokeWidth={1.5} />
      <text x={534} y={161} fontFamily={FONT_AR} fontSize={9.5} fontWeight="700" fill="#7F1D1D" textAnchor="middle">سعر الفائدة</text>

      <rect x={210} y={185} width={180} height={6} rx={3} fill="#E2E8F0" />
      <rect x={210} y={185} width={180 * sysProg} height={6} rx={3} fill={accent} />
    </svg>
  );
};

export const Scene01RiskTaxonomy = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("hook_excited");
  const cues = fullCues.scenes?.scene1?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 44.6 });

  const cards = [
    {
      id: "c1",
      sticker: "locked",
      title: "المخاطر غير المنتظمة (الخاصة)",
      body: <>تنبع من داخل شركة واحدة فقط (مخاطر الإدارة) ويمكن السيطرة عليها وتقليصها بالتنويع.</>,
    },
    {
      id: "c2",
      sticker: "fire",
      title: "المخاطر المنتظمة (العامة)",
      body: <>تضرب السوق والاقتصاد كله ولا يمكن التخلص منها بالتنويع أو سيطرة مستثمر واحد.</>,
    },
  ];

  return (
    <V3SceneShell
      mood="hook_excited"
      lessonLabel={LESSON_LABEL}
      sectionTitle="1 · مفهوم المخاطرة وتصنيفها الثنائي"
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
            <HeroHeader badge="الحلقة السادسة والأخيرة" title="مخاطر الاستثمار في الأوراق المالية" subtitle={null} mood="hook_excited" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="target" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px" style={{ direction: "rtl" }}>
          <RiskTaxonomySvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        title="المخاطرة هي انحراف العائد الفعلي عن المتوقع: الخاصة يعالجها التنويع، والعامة تشمل السوق كله"
        pill={<CalmBadge label="خريطة المخاطر" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

const MgmtVsMarketSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 0.5, fps * 12], [0, 1], CLAMP);
  const waveY = interpolate(frame, [fps * 13, fps * 30], [116, 94], CLAMP);
  const gridProg = interpolate(frame, [fps * 13, fps * 20], [0, 1], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <text x={300} y={22} fontFamily={FONT_AR} fontSize={13} fontWeight="800" fill="#0F172A" textAnchor="middle">
        مخاطر الإدارة مقابل مخاطر السوق
      </text>

      <line x1={300} y1={38} x2={300} y2={176} stroke="#CBD5E1" strokeWidth={2} />

      <text x={150} y={48} fontFamily={FONT_AR} fontSize={11.5} fontWeight="800" fill="#065F46" textAnchor="middle">مخاطر الإدارة (غير منتظمة)</text>
      <text x={450} y={48} fontFamily={FONT_AR} fontSize={11.5} fontWeight="800" fill="#7F1D1D" textAnchor="middle">مخاطر السوق (منتظمة)</text>

      <circle cx={182} cy={78} r={11} fill="#FEE2E2" stroke="#DC2626" strokeWidth={2} />
      <text x={182} y={82} fontFamily={FONT_MONO} fontSize={9.5} fontWeight="700" fill="#7F1D1D" textAnchor="middle">1</text>
      <text x={96} y={82} fontFamily={FONT_AR} fontSize={9.8} fontWeight="700" fill="#7F1D1D" textAnchor="middle">حرائق/استقالة بلا بديل</text>

      <circle cx={182} cy={112} r={11} fill="#FEE2E2" stroke="#DC2626" strokeWidth={2} />
      <text x={182} y={116} fontFamily={FONT_MONO} fontSize={9.5} fontWeight="700" fill="#7F1D1D" textAnchor="middle">2</text>
      <text x={96} y={116} fontFamily={FONT_AR} fontSize={9.8} fontWeight="700" fill="#7F1D1D" textAnchor="middle">تقادم المنتجات</text>

      <circle cx={182} cy={146} r={11} fill="#FEE2E2" stroke="#DC2626" strokeWidth={2} />
      <text x={182} y={150} fontFamily={FONT_MONO} fontSize={9.5} fontWeight="700" fill="#7F1D1D" textAnchor="middle">3</text>
      <text x={96} y={150} fontFamily={FONT_AR} fontSize={9.8} fontWeight="700" fill="#7F1D1D" textAnchor="middle">عميل أو مورد واحد</text>

      <rect x={212} y={66} width={74} height={96} rx={8} fill="#D1FAE5" stroke="#059669" strokeWidth={2} opacity={gridProg} />
      <text x={249} y={118} fontFamily={FONT_AR} fontSize={11} fontWeight="800" fill="#065F46" textAnchor="middle">التنويع</text>

      <path d="M 316 116 Q 400 82 460 116 T 582 116" stroke="#CBD5E1" strokeWidth={4} fill="none" />
      <path d="M 316 116 Q 400 82 460 116 T 582 116" stroke={accent} strokeWidth={4} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />

      <circle cx={510} cy={waveY} r={8.5} fill="#34D399" />
      <circle cx={380} cy={waveY + 20} r={8.5} fill="#FB7185" />

      <text x={516} y={162} fontFamily={FONT_AR} fontSize={9.5} fontWeight="700" fill="#065F46" textAnchor="middle">سياحة وعملة وتصنيع</text>
      <text x={374} y={162} fontFamily={FONT_AR} fontSize={9.5} fontWeight="700" fill="#7F1D1D" textAnchor="middle">الكساد وضعف الإنتاج</text>

      <rect x={210} y={184} width={180} height={8} rx={4} fill="#E2E8F0" />
      <rect x={210} y={184} width={180 * drawProg} height={8} rx={4} fill={accent} />
    </svg>
  );
};

export const Scene02MgmtVsMarketRisk = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("warning_pitfall");
  const cues = fullCues.scenes?.scene2?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 50.47 });

  const cards = [
    {
      id: "c1",
      sticker: "check_mark",
      title: "مخاطر الإدارة وأخطاؤها الثلاثة",
      body: <>قرارات داخلية خاطئة (كوارث واستقالة بلا بديل، تقادم منتجات، عميل/مورد واحد) وعلاجها بالتنويع.</>,
    },
    {
      id: "c2",
      sticker: "chart_up",
      title: "مخاطر السوق العامة (الأخبار)",
      body: <>لا يمكن السيطرة عليها: ترتفع بالأخبار الإيجابية (سياحة وعملة وتصنيع) وتهبط مع الكساد.</>,
    },
  ];

  return (
    <V3SceneShell
      mood="warning_pitfall"
      lessonLabel={LESSON_LABEL}
      sectionTitle="2 · مخاطر الإدارة مقابل مخاطر السوق"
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
            <HeroHeader badge="المقارنة الحية" title="مخاطر الإدارة (يمكن علاجها) ومخاطر السوق" subtitle={null} mood="warning_pitfall" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="balance_scale" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px" style={{ direction: "rtl" }}>
          <MgmtVsMarketSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        title="مخاطر الإدارة هي النوع الوحيد الذي يمكن السيطرة عليه عبر التنويع بين الشركات والقطاعات"
        pill={<CalmBadge label="صح وخطأ" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
