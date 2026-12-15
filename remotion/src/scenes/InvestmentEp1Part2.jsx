import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import fullCues from "../cues/investment_ep1_full_cues.json";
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

const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 1";
const TOTAL_SCENES = 6;
const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };

const SavingVsInvestingSvg = ({ frame, fps, accent, badgeBg }) => {
  const emerald = "#059669";
  const indigo = "#4F46E5";

  // Row 1: المفهوم والهدف [12s..34s]
  const drawProg1 = interpolate(frame, [fps * 12, fps * 34], [0, 1], CLAMP);
  const bar1W1 = interpolate(frame, [fps * 12, fps * 34], [0, 342], CLAMP);
  const bar2W1 = interpolate(frame, [fps * 12, fps * 34], [0, 342], CLAMP);
  const dot1X1 = interpolate(frame, [fps * 12, fps * 34], [68, 410], CLAMP);
  const dot2X1 = interpolate(frame, [fps * 12, fps * 34], [68, 410], CLAMP);

  // Row 2: المدة الزمنية [35s..52s]
  const drawProg2 = interpolate(frame, [fps * 35, fps * 52], [0, 1], CLAMP);
  const bar1W2 = interpolate(frame, [fps * 35, fps * 52], [0, 342], CLAMP);
  const bar2W2 = interpolate(frame, [fps * 35, fps * 52], [0, 342], CLAMP);
  const dot1X2 = interpolate(frame, [fps * 35, fps * 52], [68, 410], CLAMP);
  const dot2X2 = interpolate(frame, [fps * 35, fps * 52], [68, 410], CLAMP);

  // Row 3: السيولة والوصول [55s..70s]
  const drawProg3 = interpolate(frame, [fps * 55, fps * 70], [0, 1], CLAMP);
  const bar1W3 = interpolate(frame, [fps * 55, fps * 70], [0, 342], CLAMP);
  const bar2W3 = interpolate(frame, [fps * 55, fps * 70], [0, 342], CLAMP);
  const dot1X3 = interpolate(frame, [fps * 55, fps * 70], [68, 410], CLAMP);
  const dot2X3 = interpolate(frame, [fps * 55, fps * 70], [68, 410], CLAMP);

  // Row 4: المخاطر والعائد [70s..89s]
  const drawProg4 = interpolate(frame, [fps * 70, fps * 89], [0, 1], CLAMP);
  const bar1W4 = interpolate(frame, [fps * 70, fps * 89], [0, 342], CLAMP);
  const bar2W4 = interpolate(frame, [fps * 70, fps * 89], [0, 342], CLAMP);
  const dot1X4 = interpolate(frame, [fps * 70, fps * 89], [68, 410], CLAMP);
  const dot2X4 = interpolate(frame, [fps * 70, fps * 89], [68, 410], CLAMP);

  const rows = [
    { cy: 56, label: "المفهوم والهدف", bar1W: bar1W1, bar2W: bar2W1, dot1X: dot1X1, dot2X: dot2X1, drawProg: drawProg1 },
    { cy: 92, label: "المدة الزمنية", bar1W: bar1W2, bar2W: bar2W2, dot1X: dot1X2, dot2X: dot2X2, drawProg: drawProg2 },
    { cy: 128, label: "السيولة والوصول", bar1W: bar1W3, bar2W: bar2W3, dot1X: dot1X3, dot2X: dot2X3, drawProg: drawProg3 },
    { cy: 164, label: "المخاطر والعائد", bar1W: bar1W4, bar2W: bar2W4, dot1X: dot1X4, dot2X: dot2X4, drawProg: drawProg4 },
  ];

  return (
    <svg viewBox="0 0 600 205" width="100%" height={212} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        مقارنة الادخار والاستثمار
      </text>

      {/* Legend pills at y=10..28 */}
      <rect x={460} y={10} width={108} height={18} rx={9} fill={emerald} />
      <text x={514} y={22} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#FFFFFF" textAnchor="middle">الادخار</text>
      <rect x={340} y={10} width={108} height={18} rx={9} fill={indigo} />
      <text x={394} y={22} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#FFFFFF" textAnchor="middle">الاستثمار</text>

      {rows.map((row, i) => (
        <g key={i}>
          {/* Pure Arabic label at x=572, textAnchor="end" */}
          <text x={572} y={row.cy + 2} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#334155" textAnchor="end">
            {row.label}
          </text>
          {/* Twin stacked bars at x=68..410 */}
          <path d={`M 68 ${row.cy - 8} L ${68 + row.bar1W} ${row.cy - 8}`} stroke={emerald} strokeWidth={6} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - row.drawProg)} fill="none" />
          <path d={`M 68 ${row.cy + 3} L ${68 + row.bar2W} ${row.cy + 3}`} stroke={indigo} strokeWidth={6} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - row.drawProg)} fill="none" />
          {/* Moving tip circles following each bar tip */}
          <circle cx={row.dot1X} cy={row.cy - 8} r={5} fill={emerald} />
          <circle cx={row.dot2X} cy={row.cy + 3} r={5} fill={indigo} />
        </g>
      ))}

      {/* Clean bottom caption area y=182..196 */}
      <line x1={68} y1={182} x2={532} y2={182} stroke="#E2E8F0" strokeWidth={1} />
      <text x={300} y={191} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#64748B" textAnchor="middle">
        مقارنة ثمانية أوجه
      </text>
    </svg>
  );
};

const DecisionTreeSvg = ({ frame, fps, accent, badgeBg }) => {
  const emerald = "#059669";
  const indigo = "#4F46E5";

  // Right branch draw [12s..34s]
  const drawRight = interpolate(frame, [fps * 12, fps * 34], [0, 1], CLAMP);
  // Left branch draw [36s..58s]
  const drawLeft = interpolate(frame, [fps * 36, fps * 58], [0, 1], CLAMP);

  // Quadratic Bezier helper: P(t) = (1-t)^2*P0 + 2(1-t)t*P1 + t^2*P2
  const bezierX = (t, x0, x1, x2) => (1 - t) ** 2 * x0 + 2 * (1 - t) * t * x1 + t * t * x2;
  const bezierY = (t, y0, y1, y2) => (1 - t) ** 2 * y0 + 2 * (1 - t) * t * y1 + t * t * y2;

  const tokenRightX = interpolate(frame, [fps * 12, fps * 34], [0, 1], CLAMP);
  const tokenRightY = interpolate(frame, [fps * 12, fps * 34], [0, 1], CLAMP);
  const tokenLeftX = interpolate(frame, [fps * 36, fps * 58], [0, 1], CLAMP);
  const tokenLeftY = interpolate(frame, [fps * 36, fps * 58], [0, 1], CLAMP);

  return (
    <svg viewBox="0 0 600 205" width="100%" height={212} style={{ display: "block", direction: "ltr" }}>
      <rect x={2} y={2} width={596} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={300} y={24} fontFamily={FONT_AR} fontSize={13} fontWeight="700" fill="#0F172A" textAnchor="middle">
        شجرة القرار المالي
      </text>

      {/* Top node rectangle x=200..400, y=14..48 */}
      <rect x={200} y={14} width={200} height={34} rx={8} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
      <text x={300} y={32} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">فائض شهري</text>
      <text x={300} y={46} fontFamily={FONT_MONO} fontSize={12} fontWeight="700" fill="#0F172A" textAnchor="middle">3,000</text>

      {/* Right curved branch M 300 48 Q 380 62 455 86 */}
      <path d={`M 300 48 Q 380 62 455 86`} stroke="#CBD5E1" strokeWidth={3} fill="none" />
      <path d={`M 300 48 Q 380 62 455 86`} stroke={emerald} strokeWidth={3} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawRight)} fill="none" />
      <circle cx={bezierX(tokenRightX, 300, 380, 455)} cy={bezierY(tokenRightY, 48, 62, 86)} r={6} fill={emerald} />

      {/* Left curved branch M 300 48 Q 220 62 145 86 */}
      <path d={`M 300 48 Q 220 62 145 86`} stroke="#CBD5E1" strokeWidth={3} fill="none" />
      <path d={`M 300 48 Q 220 62 145 86`} stroke={indigo} strokeWidth={3} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - drawLeft)} fill="none" />
      <circle cx={bezierX(tokenLeftX, 300, 220, 145)} cy={bezierY(tokenLeftY, 48, 62, 86)} r={6} fill={indigo} />

      {/* Right Outcome Box x=320..580, y=86..158 */}
      <rect x={320} y={86} width={260} height={72} rx={10} fill="#FFFFFF" stroke={emerald} strokeWidth={2} />
      <text x={450} y={108} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#059669" textAnchor="middle">احتياج قريب</text>
      <text x={450} y={126} fontFamily={FONT_AR} fontSize={11} fill="#334155" textAnchor="middle">ستة شهور</text>
      <rect x={370} y={138} width={160} height={22} rx={11} fill={emerald} />
      <text x={450} y={152} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#FFFFFF" textAnchor="middle">ادخار كامل</text>

      {/* Left Outcome Box x=20..280, y=86..158 */}
      <rect x={20} y={86} width={260} height={72} rx={10} fill="#FFFFFF" stroke={indigo} strokeWidth={2} />
      <text x={150} y={108} fontFamily={FONT_AR} fontSize={12} fontWeight="700" fill="#4F46E5" textAnchor="middle">بناء ثروة</text>
      <text x={150} y={126} fontFamily={FONT_AR} fontSize={11} fill="#334155" textAnchor="middle">خمس إلى عشر سنوات</text>
      <rect x={60} y={138} width={180} height={22} rx={11} fill={indigo} />
      <text x={150} y={152} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#FFFFFF" textAnchor="middle">استثمار طويل الأجل</text>

      {/* Bottom threshold pill x=190..410, y=168..194 */}
      <rect x={190} y={168} width={220} height={26} rx={13} fill={badgeBg} stroke={accent} strokeWidth={1.5} />
      <text x={330} y={185} fontFamily={FONT_AR} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">الحد الزمني الفاصل</text>
      <text x={220} y={185} fontFamily={FONT_MONO} fontSize={11} fontWeight="700" fill="#0F172A" textAnchor="middle">3</text>
    </svg>
  );
};

export const Scene03SavingVsInvesting = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes?.scene3?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 64.38 });

  const cards = [
    { id: "c1", sticker: "locked", title: "المفهوم والهدف", body: "الادخار يحتفظ بقيمة الفائض للطوارئ؛ الاستثمار يوظفها لتنمية الثروة." },
    { id: "c2", sticker: "hourglass", title: "المدة الزمنية", body: <>الادخار قصير/متوسط (<Ltr>3</Ltr> شهور–<Ltr>3</Ltr> سنوات)؛ الاستثمار أطول من <Ltr>3</Ltr> سنوات.</> },
    { id: "c3", sticker: "zap", title: "السيولة والوصول", body: "الادخار سيولة مرتفعة فورية؛ الاستثمار تتفاوت سيولته حسب نوع الأصل." },
    { id: "c4", sticker: "chart_up", title: "المخاطر والعائد", body: "الادخار مخاطره قليلة جداً وعائده محدود؛ الاستثمار مخاطره أعلى وعائده المتوقع أكبر." },
  ];

  return (
    <V3SceneShell
      mood="concept_thinking"
      lessonLabel={LESSON_LABEL}
      sectionTitle="3 · الادخار مقابل الاستثمار (8 أوجه)"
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
            <HeroHeader badge="مقارنة شاملة" title="الادخار مقابل الاستثمار في ثمانية أوجه" subtitle={null} mood="concept_thinking" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="balance_scale" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <SavingVsInvestingSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        title="الادخار يحمي السيولة الفورية بينما الاستثمار يحمي الثروة وينميها عبر السنوات"
        pill={<CalmBadge label="8 أوجه" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};

export const Scene04DecisionRule = ({ from, duration, totalFrames, fps: fpsProp, footerLabel }) => {
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const frame = useCurrentFrame();
  const palette = getMoodPalette("warning_pitfall");
  const cues = fullCues.scenes?.scene4?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.svgCard || { enterSec: 0.4 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards || [], { activeScale: 1.02, dimOpacity: 0.78 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 47.18 });

  const cards = [
    { id: "c1", sticker: "alarm_clock", title: <>الحالة الأولى: احتياج قريب (<Ltr>6</Ltr> شهور)</>, body: "سداد مصاريف دراسية أو طوارئ عائلية بأمان وسيولة فورية = ادخار 100%." },
    { id: "c2", sticker: "rocket", title: <>الحالة الثانية: بناء ثروة (<Ltr>5–10</Ltr> سنوات)</>, body: "عدم الحاجة القريبة للمال وتحمل تقلبات السوق لنمو رأس المال = استثمار." },
  ];

  return (
    <V3SceneShell
      mood="warning_pitfall"
      lessonLabel={LESSON_LABEL}
      sectionTitle="4 · القاعدة الذهبية للقرار المالي"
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
            <HeroHeader badge="تطبيق عملي" title="كيف تحسم القرار بين الادخار والاستثمار؟" subtitle={null} mood="warning_pitfall" accent={palette.accent} badgeBg={palette.badgeBg} />
          </div>
          <AnimatedSticker name="target" size={40} loop={false} delay={4} exitFrame={Math.max(12, duration - 11)} style={{ flexShrink: 0 }} />
        </div>
      </CueMotionBox>

      <CueMotionBox state={svgState} style={{ marginTop: 8 }}>
        <SurfaceCard borderAccent={palette.accent} bg="#FFFFFF" padding="8px 10px">
          <DecisionTreeSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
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
        title="شهور حتى ثلاث سنوات للطوارئ تعني الادخار، وأكثر من ثلاث سنوات لبناء الثروة تعني الاستثمار"
        pill={<CalmBadge label="القاعدة الذهبية" accent={palette.accent} bg={palette.badgeBg} />}
        accent={palette.accent}
        bg={palette.badgeBg}
        style={{ marginTop: 8 }}
      />
    </V3SceneShell>
  );
};
