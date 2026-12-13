import React from "react";
import { interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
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

const OptionsDecisionSvg = ({ frame, fps }) => {
  const callDraw = interpolate(frame, [fps * 10, fps * 15], [150, 0], CLAMP);
  const putDraw = interpolate(frame, [fps * 25.5, fps * 31], [150, 0], CLAMP);
  const callBar = interpolate(frame, [fps * 13, fps * 24], [0, 1], CLAMP);
  const putBar = interpolate(frame, [fps * 30, fps * 42], [0, 1], CLAMP);
  const callPulse = interpolate(frame, [fps * 10, fps * 16], [0, 1], CLAMP);
  const putPulse = interpolate(frame, [fps * 25.5, fps * 32], [0, 1], CLAMP);

  const callDotX = interpolate(callPulse, [0, 0.6, 1], [355, 445, 445], CLAMP);
  const callDotY = interpolate(callPulse, [0, 0.6, 1], [27, 27, 56], CLAMP);
  const putDotX = interpolate(putPulse, [0, 0.6, 1], [245, 155, 155], CLAMP);
  const putDotY = interpolate(putPulse, [0, 0.6, 1], [27, 27, 56], CLAMP);

  const callActive = frame >= fps * 10.5 && frame < fps * 26;
  const putActive = frame >= fps * 26;

  return (
    <svg viewBox="0 0 600 205" width="100%" height={192} style={{ display: "block" }}>
      <rect x={1} y={1} width={598} height={203} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <rect x={232} y={10} width={136} height={32} rx={9} fill="#334155" />
      <text x={300} y={31} fontFamily={FONT_AR} fontSize={13.5} fontWeight={800} fill="#FFFFFF" textAnchor="middle">
        عقود الخيارات
      </text>

      <path d="M 368 26 Q 445 26 445 56" fill="none" stroke="#059669" strokeWidth={3} strokeDasharray="150" strokeDashoffset={callDraw} strokeLinecap="round" />
      <path d="M 232 26 Q 155 26 155 56" fill="none" stroke="#DC2626" strokeWidth={3} strokeDasharray="150" strokeDashoffset={putDraw} strokeLinecap="round" />

      <circle cx={callDotX} cy={callDotY} r={5} fill="#059669" opacity={callPulse > 0 && callPulse < 1 ? 1 : 0} />
      <circle cx={putDotX} cy={putDotY} r={5} fill="#DC2626" opacity={putPulse > 0 && putPulse < 1 ? 1 : 0} />

      {/* Right Branch: Call Option */}
      <rect x={320} y={56} width={258} height={136} rx={12} fill="#FFFFFF" stroke="#059669" strokeWidth={callActive ? 2.5 : 1.5} />
      <text x={449} y={76} fontFamily={FONT_AR} fontSize={13.5} fontWeight={900} fill="#047857" textAnchor="middle">
        حق الشراء
      </text>
      <text x={548} y={96} fontFamily={FONT_AR} fontSize={11.5} fontWeight={700} fill="#475569" textAnchor="end">
        الأسهم
      </text>
      <text x={352} y={96} fontFamily={FONT_MONO} fontSize={12} fontWeight={700} fill="#0F172A" textAnchor="start">
        900
      </text>
      <rect x={342} y={104} width={214} height={13} rx={6.5} fill="#E2E8F0" />
      <rect x={342} y={104} width={214 * callBar} height={13} rx={6.5} fill="#059669" />
      <text x={400} y={136} fontFamily={FONT_MONO} fontSize={15} fontWeight={800} fill="#059669" textAnchor="middle">
        +17,850
      </text>
      <text x={500} y={135} fontFamily={FONT_AR} fontSize={11.5} fontWeight={700} fill="#334155" textAnchor="middle">
        جنيه صافي ربح
      </text>
      <rect x={356} y={150} width={186} height={28} rx={9} fill="#D1FAE5" stroke="#059669" strokeWidth={1.5} />
      <text x={449} y={169} fontFamily={FONT_AR} fontSize={12.5} fontWeight={800} fill="#065F46" textAnchor="middle">
        ننصح بالممارسة ✓
      </text>

      {/* Left Branch: Put Option */}
      <rect x={22} y={56} width={258} height={136} rx={12} fill="#FFFFFF" stroke="#DC2626" strokeWidth={putActive ? 2.5 : 1.5} />
      <text x={151} y={76} fontFamily={FONT_AR} fontSize={13.5} fontWeight={900} fill="#B91C1C" textAnchor="middle">
        حق البيع
      </text>

      <text x={262} y={95} fontFamily={FONT_AR} fontSize={10.5} fontWeight={700} fill="#334155" textAnchor="end">
        ممارسة
      </text>
      <rect x={95} y={85} width={118 * putBar} height={11} rx={5.5} fill="#64748B" />
      <text x={88} y={95} fontFamily={FONT_MONO} fontSize={11} fontWeight={700} fill="#334155" textAnchor="end">
        900
      </text>

      <text x={262} y={113} fontFamily={FONT_AR} fontSize={10.5} fontWeight={700} fill="#B45309" textAnchor="end">
        السوق
      </text>
      <rect x={95} y={103} width={132 * putBar} height={11} rx={5.5} fill="#F59E0B" />
      <text x={88} y={113} fontFamily={FONT_MONO} fontSize={11} fontWeight={700} fill="#B45309" textAnchor="end">
        1,000
      </text>

      <rect x={44} y={120} width={214} height={9} rx={4.5} fill="#E2E8F0" />
      <rect x={44} y={120} width={214 * putBar} height={9} rx={4.5} fill="#DC2626" />
      <text x={108} y={144} fontFamily={FONT_MONO} fontSize={14} fontWeight={800} fill="#DC2626" textAnchor="middle">
        -200,000
      </text>
      <text x={208} y={143} fontFamily={FONT_AR} fontSize={11} fontWeight={700} fill="#334155" textAnchor="middle">
        جنيه خسارة
      </text>
      <rect x={58} y={152} width={186} height={28} rx={9} fill="#FEE2E2" stroke="#DC2626" strokeWidth={1.5} />
      <text x={151} y={171} fontFamily={FONT_AR} fontSize={12.5} fontWeight={800} fill="#991B1B" textAnchor="middle">
        لا ننصح بالممارسة ✗
      </text>
    </svg>
  );
};

export const Scene07OptionsDecision = ({
  from,
  duration,
  totalFrames,
  fps: fpsProp,
  footerLabel,
}) => {
  const frame = useCurrentFrame();
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const palette = getMoodPalette("warning_pitfall");
  const cues = fullCues.scenes?.scene7?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.optionsSvgCard || { enterSec: 0.5 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.optionCards || [], { activeScale: 1.02 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 42.0 });

  const cards = [
    {
      id: "callCard",
      sticker: "check_mark",
      border: "#059669",
      titleColor: "#065F46",
      title: (
        <>
          حق الشراء (<Ltr>Call</Ltr>)
        </>
      ),
      body: (
        <>
          مثال <Ltr>900</Ltr> سهم: نحسب ثمن الحق ثم الشراء بسعر الممارسة والبيع في السوق ونخصم الحق والعمولة ← صافي ربح <Ltr>+17,850</Ltr> جنيهاً (ننصح بالممارسة).
        </>
      ),
    },
    {
      id: "putCard",
      sticker: "cross_mark",
      border: "#DC2626",
      titleColor: "#991B1B",
      title: (
        <>
          حق البيع (<Ltr>Put</Ltr>)
        </>
      ),
      body: (
        <>
          سعر الممارسة <Ltr>900</Ltr> جنيه وسعر السوق <Ltr>1,000</Ltr> جنيه ← الممارسة ستحقق خسارة <Ltr>200,000</Ltr> جنيه (لا ننصح بالممارسة).
        </>
      ),
    },
  ];

  return (
    <V3SceneShell
      mood="warning_pitfall"
      lessonLabel={LESSON_LABEL}
      sectionTitle="7 · عقود الخيارات: شراء وبيع"
      footerLabel={footerLabel}
      sceneNum={7}
      totalScenes={TOTAL_SCENES}
      from={from}
      duration={duration}
      totalFrames={totalFrames}
      fps={fps}
      audioFile={staticFile("audio/scene7.wav")}
      enterSfx="whoosh_soft"
    >
      <CueMotionBox state={headerState}>
        <HeroHeader
          badge="المشتقات المالية"
          title="عقود الخيارات: حق الشراء وحق البيع"
          subtitle={null}
          mood="warning_pitfall"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      <CueMotionBox state={svgState}>
        <SurfaceCard borderAccent={palette.accent} padding="10px 12px" style={{ direction: "rtl" }}>
          <OptionsDecisionSvg frame={frame} fps={fps} />
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
        {cards.map((c, idx) => {
          const st = cardStates[idx];
          return (
            <CueMotionBox key={c.id} state={st}>
              <SurfaceCard
                borderAccent={st?.isActive ? c.border : `${c.border}66`}
                padding="10px 12px"
                style={{ direction: "rtl", height: "100%", boxSizing: "border-box" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 5 }}>
                  <AnimatedSticker
                    name={c.sticker}
                    size={22}
                    loop={false}
                    delay={Math.max(2, st?.enterFrame ?? 4)}
                    exitFrame={Math.max(12, duration - 11)}
                    style={{ flexShrink: 0 }}
                  />
                  <div style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: c.titleColor }}>
                    {c.title}
                  </div>
                </div>
                <div style={{ fontFamily: FONT_AR, fontSize: 12, fontWeight: 600, color: "#334155", lineHeight: 1.5 }}>
                  {c.body}
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}
      </div>

      <CueCalloutBanner
        state={calloutState}
        icon="🛡️"
        title="التخلي عن الحق يحميك ويجعل خسارتك تقتصر على ثمن الحق فقط"
        pill={<CalmBadge label="قاعدة ذهبية" accent={palette.accent} bg={palette.badgeBg} />}
      />
    </V3SceneShell>
  );
};

const StockSplitGordonSvg = ({ frame, fps }) => {
  const splitProgress = interpolate(frame, [fps * 14, fps * 29], [0, 1], CLAMP);
  const pathDash = interpolate(frame, [fps * 14, fps * 22], [180, 0], CLAMP);
  const gordonProgress = interpolate(frame, [fps * 35, fps * 47], [0, 1], CLAMP);
  const gordonResultOpacity = interpolate(frame, [fps * 46, fps * 54], [0, 1], CLAMP);

  const tiles = [
    { x: 322, label: "2,000" },
    { x: 409, label: "2,000" },
    { x: 496, label: "2,000" },
  ];

  return (
    <svg viewBox="0 0 600 198" width="100%" height={186} style={{ display: "block" }}>
      <rect x={1} y={1} width={598} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <line x1={300} y1={14} x2={300} y2={184} stroke="#CBD5E1" strokeWidth={1.5} strokeDasharray="4 4" />

      {/* Right Half: 3-for-1 Stock Split */}
      <rect x={472} y={14} width={104} height={36} rx={8} fill="#E0F2FE" stroke="#0284C7" strokeWidth={1.8} />
      <text x={542} y={37} fontFamily={FONT_MONO} fontSize={14} fontWeight={800} fill="#0369A1" textAnchor="middle">
        2,000
      </text>
      <text x={496} y={37} fontFamily={FONT_AR} fontSize={12.5} fontWeight={800} fill="#0369A1" textAnchor="middle">
        سهم
      </text>

      <rect x={322} y={18} width={132} height={26} rx={13} fill="#FFFFFF" stroke="#0284C7" strokeWidth={1.5} />
      <text x={422} y={35} fontFamily={FONT_AR} fontSize={11.5} fontWeight={800} fill="#0284C7" textAnchor="middle">
        تجزئة
      </text>
      <text x={374} y={35} fontFamily={FONT_MONO} fontSize={12} fontWeight={800} fill="#0F172A" textAnchor="middle">
        3
      </text>
      <text x={356} y={35} fontFamily={FONT_AR} fontSize={11} fontWeight={700} fill="#475569" textAnchor="middle">
        لـ
      </text>
      <text x={338} y={35} fontFamily={FONT_MONO} fontSize={12} fontWeight={800} fill="#0F172A" textAnchor="middle">
        1
      </text>

      {tiles.map((t, idx) => (
        <g key={idx}>
          <path
            d={`M 524 50 Q ${(524 + t.x + 39) / 2} 56 ${t.x + 39} 68`}
            fill="none"
            stroke="#0284C7"
            strokeWidth={2.2}
            strokeDasharray="180"
            strokeDashoffset={pathDash}
          />
          <rect x={t.x} y={68} width={78} height={34} rx={8} fill="#0284C7" opacity={0.25 + 0.75 * splitProgress} />
          <text x={t.x + 39} y={84} fontFamily={FONT_MONO} fontSize={12.5} fontWeight={800} fill="#FFFFFF" textAnchor="middle">
            {t.label}
          </text>
          <text x={t.x + 39} y={97} fontFamily={FONT_AR} fontSize={10.5} fontWeight={700} fill="#E0F2FE" textAnchor="middle">
            سهم
          </text>
        </g>
      ))}

      <rect x={322} y={110} width={254} height={26} rx={7} fill="#DBEAFE" stroke="#0284C7" strokeWidth={1.5} opacity={splitProgress} />
      <text x={498} y={128} fontFamily={FONT_AR} fontSize={12} fontWeight={800} fill="#0F172A" textAnchor="middle">
        الإجمالي الفوري:
      </text>
      <text x={402} y={128} fontFamily={FONT_MONO} fontSize={13.5} fontWeight={900} fill="#0369A1" textAnchor="middle">
        6,000
      </text>
      <text x={352} y={128} fontFamily={FONT_AR} fontSize={12} fontWeight={800} fill="#0369A1" textAnchor="middle">
        سهم
      </text>

      <rect x={322} y={146} width={254} height={13} rx={6.5} fill="#E2E8F0" />
      <rect x={322} y={146} width={254 * splitProgress} height={13} rx={6.5} fill="#059669" />
      <text x={498} y={178} fontFamily={FONT_AR} fontSize={12} fontWeight={800} fill="#475569" textAnchor="middle">
        معدل العائد المحقق
      </text>
      <text x={372} y={179} fontFamily={FONT_MONO} fontSize={15} fontWeight={900} fill="#059669" textAnchor="middle">
        20%
      </text>

      {/* Left Half: Gordon Constant Growth Model */}
      <g opacity={gordonProgress}>
        <rect x={68} y={14} width={164} height={30} rx={9} fill="#FEF3C7" stroke="#D97706" strokeWidth={1.6} />
        <text x={150} y={34} fontFamily={FONT_AR} fontSize={13} fontWeight={900} fill="#92400E" textAnchor="middle">
          نموذج جوردون للنمو الثابت
        </text>

        <rect x={28} y={54} width={244} height={68} rx={10} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.5} />
        <text x={150} y={78} fontFamily={FONT_MONO} fontSize={18} fontWeight={900} fill="#D97706" textAnchor="middle">
          15
        </text>
        <line x1={62} y1={87} x2={238} y2={87} stroke="#94A3B8" strokeWidth={2} />
        <text x={82} y={109} fontFamily={FONT_MONO} fontSize={13.5} fontWeight={800} fill="#334155" textAnchor="middle">
          17%
        </text>
        <text x={112} y={109} fontFamily={FONT_MONO} fontSize={13.5} fontWeight={800} fill="#64748B" textAnchor="middle">
          −
        </text>
        <text x={140} y={109} fontFamily={FONT_MONO} fontSize={13.5} fontWeight={800} fill="#334155" textAnchor="middle">
          3%
        </text>
        <text x={170} y={109} fontFamily={FONT_MONO} fontSize={13.5} fontWeight={800} fill="#64748B" textAnchor="middle">
          =
        </text>
        <text x={208} y={109} fontFamily={FONT_MONO} fontSize={14} fontWeight={900} fill="#D97706" textAnchor="middle">
          14%
        </text>
      </g>

      <g opacity={gordonResultOpacity}>
        <rect x={46} y={134} width={208} height={42} rx={11} fill="#D1FAE5" stroke="#059669" strokeWidth={2} />
        <text x={108} y={161} fontFamily={FONT_MONO} fontSize={18} fontWeight={900} fill="#065F46" textAnchor="middle">
          107.14
        </text>
        <text x={198} y={160} fontFamily={FONT_AR} fontSize={13} fontWeight={800} fill="#047857" textAnchor="middle">
          جنيهاً عادلاً
        </text>
      </g>
    </svg>
  );
};

export const Scene08StocksGordon = ({
  from,
  duration,
  totalFrames,
  fps: fpsProp,
  footerLabel,
}) => {
  const frame = useCurrentFrame();
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const palette = getMoodPalette("aha_surprised");
  const cues = fullCues.scenes?.scene8?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.stocksGordonSvgCard || { enterSec: 0.5 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.formulaCards || [], { activeScale: 1.02 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 55.0 });

  const cards = [
    {
      id: "splitCard",
      sticker: "scissors",
      border: "#0284C7",
      titleColor: "#0369A1",
      title: "عائد الأسهم وتجزئة الأسهم",
      body: (
        <>
          معدل العائد = (سعر النهاية − البداية + التوزيعات) ÷ البداية · تجزئة <Ltr>3</Ltr> مقابل <Ltr>1</Ltr> على <Ltr>2,000</Ltr> سهم تصبح <Ltr>6,000</Ltr> سهم بعائد <Ltr>20%</Ltr>.
        </>
      ),
    },
    {
      id: "gordonCard",
      sticker: "target",
      border: "#D97706",
      titleColor: "#92400E",
      title: "السهم الممتاز ونموذج جوردون",
      body: (
        <>
          عائد الممتاز = الربح السنوي الموزع ÷ القيمة السوقية · جوردون: <Ltr>15 ÷ (17% − 3%) = 107.14</Ltr> جنيهاً.
        </>
      ),
    },
  ];

  return (
    <V3SceneShell
      mood="aha_surprised"
      lessonLabel={LESSON_LABEL}
      sectionTitle="8 · عائد الأسهم والتجزئة وجوردون"
      footerLabel={footerLabel}
      sceneNum={8}
      totalScenes={TOTAL_SCENES}
      from={from}
      duration={duration}
      totalFrames={totalFrames}
      fps={fps}
      audioFile={staticFile("audio/scene8.wav")}
      enterSfx="whoosh_soft"
    >
      <CueMotionBox state={headerState}>
        <HeroHeader
          badge="الفصل الرابع"
          title="عائد الأسهم وتجزئة الأسهم ونموذج جوردون"
          subtitle={null}
          mood="aha_surprised"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      <CueMotionBox state={svgState}>
        <SurfaceCard borderAccent={palette.accent} padding="10px 12px" style={{ direction: "rtl" }}>
          <StockSplitGordonSvg frame={frame} fps={fps} />
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
        {cards.map((c, idx) => {
          const st = cardStates[idx];
          return (
            <CueMotionBox key={c.id} state={st}>
              <SurfaceCard
                borderAccent={st?.isActive ? c.border : `${c.border}66`}
                padding="10px 12px"
                style={{ direction: "rtl", height: "100%", boxSizing: "border-box" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 5 }}>
                  <AnimatedSticker
                    name={c.sticker}
                    size={22}
                    loop={false}
                    delay={Math.max(2, st?.enterFrame ?? 4)}
                    exitFrame={Math.max(12, duration - 11)}
                    style={{ flexShrink: 0 }}
                  />
                  <div style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: c.titleColor }}>
                    {c.title}
                  </div>
                </div>
                <div style={{ fontFamily: FONT_AR, fontSize: 12, fontWeight: 600, color: "#334155", lineHeight: 1.5 }}>
                  {c.body}
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}
      </div>

      <CueCalloutBanner
        state={calloutState}
        icon="✨"
        title="التجزئة تضاعف عدد أسهمك فوراً قبل أن تضرب في سعر النهاية"
        pill={<CalmBadge label="تريكة امتحانية" accent={palette.accent} bg={palette.badgeBg} />}
      />
    </V3SceneShell>
  );
};
