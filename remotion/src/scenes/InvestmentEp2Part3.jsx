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

const SCENE_SVG_H = 208;

const FamaRingsSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 18], [0, 1], CLAMP);
  const pulseScale = interpolate(frame, [fps * 20, fps * 34], [1, 1.18], CLAMP);
  const tokenR = interpolate(frame, [fps * 36, fps * 50], [4, 14], CLAMP);
  const ringDash = interpolate(frame, [fps * 52, fps * 70], [0, 1], CLAMP);

  const cx = 445;
  const cy = 100;
  const rOuter = 60;
  const rMid = 42;
  const rInner = 25;

  const famaProg = interpolate(frame, [fps * 45, fps * 82], [0, 1], CLAMP);
  const famaDash = interpolate(frame, [fps * 45, fps * 82], [0, 1], CLAMP);
  const famaTokenY = interpolate(frame, [fps * 45, fps * 82], [156, 72], CLAMP);

  const levels = [
    { label: "ضعيفة: تاريخية فقط", y: 146, w: 96 },
    { label: "شبه قوية: تاريخية + علنية", y: 108, w: 128 },
    { label: "قوية: شاملة للسرية", y: 70, w: 156 },
  ];

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <defs>
        <radialGradient id="famaGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E0E7FF" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </radialGradient>
      </defs>

      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <text x={300} y={22} fontFamily={FONT_AR} fontSize={13} fontWeight="800" fill="#0F172A" textAnchor="middle">
        نموذج فاما: السعر يعادل القيمة الحقيقية
      </text>

      <circle cx={cx} cy={cy} r={rOuter} fill="none" stroke="#CBD5E1" strokeWidth={2} />
      <circle cx={cx} cy={cy} r={rMid} fill="none" stroke="#CBD5E1" strokeWidth={2} />
      <circle cx={cx} cy={cy} r={rInner} fill="none" stroke={accent} strokeWidth={3} />

      <path d={`M ${cx} ${cy - rOuter} A ${rOuter} ${rOuter} 0 1 1 ${cx} ${cy - rOuter + 0.01}`} stroke={accent} strokeWidth={3} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} fill="none" />

      <g transform={`translate(${cx}, ${cy}) scale(${pulseScale}) translate(${-cx}, ${-cy})`}>
        <circle cx={cx} cy={cy} r={rInner} fill={badgeBg} stroke={accent} strokeWidth={2.5} />
      </g>

      <text x={cx} y={cy + 4} fontFamily={FONT_AR} fontSize={9.5} fontWeight="800" fill="#0F172A" textAnchor="middle">
        السعر = القيمة
      </text>

      {/* 5 Perimeter Requirement Nodes safely inside y=34..172 and x=365..580 */}
      <circle cx={cx} cy={cy - rOuter} r={tokenR * 0.45} fill={accent} />
      <circle cx={cx + rOuter} cy={cy - 18} r={tokenR * 0.45} fill={accent} />
      <circle cx={cx + 42} cy={cy + 44} r={tokenR * 0.45} fill={accent} />
      <circle cx={cx - 42} cy={cy + 44} r={tokenR * 0.45} fill={accent} />
      <circle cx={cx - rOuter} cy={cy - 18} r={tokenR * 0.45} fill={accent} />

      <text x={cx} y={35} fontFamily={FONT_AR} fontSize={9.5} fontWeight="700" fill="#334155" textAnchor="middle">
        معلومات مجانية
      </text>
      <text x={cx + rOuter + 8} y={cy - 14} fontFamily={FONT_AR} fontSize={9.5} fontWeight="700" fill="#334155" textAnchor="start">
        انتشار متساوٍ
      </text>
      <text x={cx + 52} y={162} fontFamily={FONT_AR} fontSize={9.5} fontWeight="700" fill="#334155" textAnchor="start">
        محللون
      </text>
      <text x={cx - 52} y={162} fontFamily={FONT_AR} fontSize={9.5} fontWeight="700" fill="#334155" textAnchor="end">
        بائعون ومشترون
      </text>
      <text x={cx - rOuter - 8} y={cy - 14} fontFamily={FONT_AR} fontSize={9.5} fontWeight="700" fill="#334155" textAnchor="end">
        عدم احتكار
      </text>

      <text x={445} y={186} fontFamily={FONT_AR} fontSize={10.5} fontWeight="700" fill="#059669" textAnchor="middle">
        شروط متكاملة → سوق كفؤ (خمس شروط)
      </text>

      <g>
        <text x={115} y={48} fontFamily={FONT_AR} fontSize={11} fontWeight="800" fill="#0F172A" textAnchor="middle">
          أشكال فاما الثلاثة
        </text>
        {levels.map((lvl, i) => {
          const barW = interpolate(frame, [fps * 45, fps * 82], [0, lvl.w], CLAMP);
          return (
            <g key={i}>
              <text x={24} y={lvl.y - 4} fontFamily={FONT_AR} fontSize={9.5} fontWeight="700" fill="#334155" textAnchor="start">
                {lvl.label}
              </text>
              <rect x={24} y={lvl.y} width={lvl.w} height={12} rx={4} fill="#E2E8F0" />
              <rect x={24} y={lvl.y} width={barW} height={12} rx={4} fill={badgeBg} stroke={accent} strokeWidth={1.5} />
            </g>
          );
        })}
      </g>

      <path d="M 16 156 L 16 72" stroke={accent} strokeWidth={2} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - famaDash)} fill="none" />
      <circle cx={16} cy={famaTokenY} r={5} fill={accent} stroke="#FFFFFF" strokeWidth={2} />
    </svg>
  );
};

export const Scene05MarketEfficiency = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("aha_surprised");
  const cues = fullCues.scenes?.scene5?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 55.94 });

  const cards = [
    { id: "c1", sticker: "books", title: <>شروط المعلومات والمحللين <Ltr>(1–3)</Ltr></>, body: <>إتاحة المعلومات مجاناً أو بتكلفة منخفضة، انتشارها للجميع دون احتكار، وعدد كافٍ من المحللين.</> },
    { id: "c2", sticker: "balance_scale", title: <>شروط المنافسة والحرية <Ltr>(4–5)</Ltr></>, body: <>كثرة البائعين والمشترين وحرية الدخول والخروج، وعدم قدرة طرف واحد على التحكم بالأسعار.</> },
    { id: "c3", sticker: "bar_chart", title: "أشكال كفاءة يوجين فاما الثلاثة", body: <>ضعيفة (أسعار تاريخية)، وشبه قوية (كل المعلومات العلنية)، وقوية (تشمل المعلومات الداخلية السرية).</> },
  ];

  return (
    <V3SceneShell
      mood="aha_surprised"
      lessonLabel={LESSON_LABEL}
      sectionTitle="5 · كفاءة السوق المالي وشروطها الخمسة"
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
            <HeroHeader badge="عدالة التسعير" title="متى يكون السوق المالي كفؤاً؟ ونموذج فاما" subtitle={null} mood="aha_surprised" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="magnifying_glass" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <FamaRingsSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 8 }}>
        {cards.map((card, idx) => {
          const state = cardStates[idx] || { opacity: 1, scale: 1, translateY: 0, isActive: false };
          return (
            <CueMotionBox key={card.id} state={state} style={{ marginTop: 0, gridColumn: idx === 2 ? "1 / -1" : "auto" }}>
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
        icon="check_mark"
        title="السوق الكفء تعكس أسعاره كافة المعلومات المتاحة وتعبر بصدق عن القيمة الحقيقية"
        pill={<CalmBadge label="5 شروط" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

const InfoFunnelSvg = ({ frame, fps, accent, badgeBg }) => {
  const drawProg = interpolate(frame, [fps * 1, fps * 18], [0, 1], CLAMP);
  const tokenY = interpolate(frame, [fps * 18, fps * 78], [40, 160], CLAMP);

  const layers = [
    { title: "الاقتصادي الكلي", sub: "تضخم، كساد، ضرائب، استيراد", y: 40, h: 26 },
    { title: "القطاعات الاقتصادية", sub: "سياحة، بترول وغاز، زراعة، بنوك", y: 76, h: 26 },
    { title: "الشركة المصدرة", sub: "تصدير، خط إنتاج، استقالة رئيس", y: 112, h: 26 },
    { title: "الورقة المالية ذاتها", sub: "العائد والمخاطر", y: 148, h: 26 },
  ];

  const layerDraw = layers.map((_, i) => interpolate(frame, [fps * 18 + i * 6, fps * 18 + i * 6 + 10], [0, 1], CLAMP));
  const layerOpacity = layers.map((_, i) => interpolate(frame, [fps * 18 + i * 6, fps * 18 + i * 6 + 10], [0, 1], CLAMP));

  return (
    <svg viewBox="0 0 600 205" width="100%" height={SCENE_SVG_H} style={{ display: "block", direction: "ltr" }}>
      <defs>
        <linearGradient id="funnelGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>

      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="800" fill="#0F172A" textAnchor="middle">
        أربعة مستويات متدرجة لتحرك الأسعار
      </text>

      <path d="M 60 40 L 540 40 L 500 180 L 100 180 Z" fill="url(#funnelGrad)" stroke={accent} strokeWidth={2.5} />
      <path d="M 60 40 L 540 40 L 500 180 L 100 180 Z" fill="none" stroke={accent} strokeWidth={2.5} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawProg)} />

      <rect x={100} y={40} width={400} height={140} fill="none" stroke="#CBD5E1" strokeWidth={1} />

      {layers.map((layer, i) => {
        const yy = layer.y;
        const hh = layer.h;
        const cx = 300;
        const cy = yy + hh / 2;
        return (
          <g key={i} style={{ opacity: layerOpacity[i] }}>
            <rect x={140 + i * 40} y={yy} width={320 - i * 80} height={hh} rx={6} fill={i === 3 ? accent : badgeBg} stroke={accent} strokeWidth={2} />
            <text x={cx} y={cy + 4} fontFamily={FONT_AR} fontSize={10.5} fontWeight="800" fill={i === 3 ? "#FFFFFF" : "#0F172A"} textAnchor="middle">
              {layer.title}
            </text>
            <text x={cx} y={cy + 18} fontFamily={FONT_AR} fontSize={9.5} fontWeight="600" fill={i === 3 ? "#FFFFFF" : "#334155"} textAnchor="middle">
              {layer.sub}
            </text>
          </g>
        );
      })}

      <circle cx={300} cy={tokenY} r={7} fill={accent} stroke="#FFFFFF" strokeWidth={2} />

      <text x={300} y={186} fontFamily={FONT_AR} fontSize={11.5} fontWeight="700" fill="#059669" textAnchor="middle">
        من الاقتصاد الكلي → إلى الورقة نفسها
      </text>
    </svg>
  );
};

export const Scene06FourInfoLevels = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("aha_surprised");
  const cues = fullCues.scenes?.scene6?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 51.57 });

  const cards = [
    { id: "c1", sticker: "globe_africa", title: <><Ltr>1.</Ltr> الاقتصاد الكلي</>, body: <>التضخم، الانكماش، القوانين الضريبية والاستثمارية، وقيود الاستيراد والتصدير.</> },
    { id: "c2", sticker: "gear", title: <><Ltr>2.</Ltr> القطاعات الاقتصادية</>, body: <>انتعاش السياحة للفنادق والطيران، اكتشافات الطاقة، المحاصيل الزراعية، واستقرار البنوك.</> },
    { id: "c3", sticker: "rocket", title: <><Ltr>3.</Ltr> الشركة المصدرة</>, body: <>دخول أسواق تصدير أو خط إنتاج جديد يرفع السهم؛ استقالة رئيس أو هبوط أرباح يخفضه.</> },
    { id: "c4", sticker: "coin", title: <><Ltr>4.</Ltr> الورقة المالية ذاتها</>, body: <>معلومات الورقة نفسها من حيث العائد المتوقع ودرجة مخاطرها في السوق.</> },
  ];

  return (
    <V3SceneShell
      mood="aha_surprised"
      lessonLabel={LESSON_LABEL}
      sectionTitle="6 · المستويات الأربعة لتحرك الأسعار"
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
            <HeroHeader badge="ختام الفصل الثاني" title="ما الذي يحرك سعر السهم صعوداً وهبوطاً؟" subtitle={null} mood="aha_surprised" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="chart_up" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <InfoFunnelSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        icon="check_mark"
        title="تتدرج مؤثّرات السعر من دائرة الاقتصاد الكلي ثم القطاع ثم الشركة وصولاً للورقة نفسها"
        pill={<CalmBadge label="4 مستويات" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
