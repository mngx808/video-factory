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

const BondInverseScaleSvg = ({ frame, fps, duration, palette }) => {
  const beamRotate = interpolate(
    frame,
    [15 * fps, 21.5 * fps, 27.5 * fps, duration],
    [0, -10, 10, 10],
    CLAMP
  );
  const badgeOpacity = interpolate(frame, [14.5 * fps, 16 * fps], [0, 1], CLAMP);
  const sweepX = interpolate(frame, [44 * fps, 50.5 * fps], [30, 560], CLAMP);
  const sweepOpacity = interpolate(frame, [44 * fps, 45 * fps, 49.5 * fps, 51 * fps], [0, 0.9, 0.9, 0], CLAMP);

  return (
    <svg viewBox="0 0 600 185" width="100%" height={178} style={{ display: "block" }}>
      <rect x={1} y={1} width={598} height={183} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      <g opacity={badgeOpacity}>
        <rect x={195} y={10} width={210} height={26} rx={13} fill={palette.badgeBg} stroke={palette.accent} strokeWidth={1.5} />
        <text x={300} y={27} fontFamily={FONT_AR} fontSize={12.5} fontWeight={800} fill={palette.accent} textAnchor="middle">
          علاقة عكسية ثابتة
        </text>
      </g>

      {/* Fulcrum */}
      <polygon points="300,78 286,122 314,122" fill="#CBD5E1" stroke="#64748B" strokeWidth={1.5} />
      <rect x={265} y={122} width={70} height={8} rx={4} fill="#64748B" />

      {/* Rotating Beam + Attached Counter-Rotated Pans */}
      <g transform={`translate(300, 74) rotate(${beamRotate})`}>
        <line x1={-165} y1={0} x2={165} y2={0} stroke={palette.accent} strokeWidth={8} strokeLinecap="round" />
        <circle cx={0} cy={0} r={9} fill="#FFFFFF" stroke={palette.accent} strokeWidth={3} />

        {/* Left Pan (Yield) */}
        <g transform={`translate(-165, 0) rotate(${-beamRotate})`}>
          <line x1={0} y1={0} x2={0} y2={16} stroke={palette.accent} strokeWidth={2} />
          <rect x={-58} y={16} width={116} height={28} rx={8} fill="#FFFFFF" stroke={palette.accent} strokeWidth={2} />
          <text x={0} y={35} fontFamily={FONT_AR} fontSize={13} fontWeight={800} fill={palette.accent} textAnchor="middle">
            العائد الجاري
          </text>
        </g>

        {/* Right Pan (Bond Price) */}
        <g transform={`translate(165, 0) rotate(${-beamRotate})`}>
          <line x1={0} y1={0} x2={0} y2={16} stroke="#059669" strokeWidth={2} />
          <rect x={-58} y={16} width={116} height={28} rx={8} fill="#FFFFFF" stroke="#059669" strokeWidth={2} />
          <text x={0} y={35} fontFamily={FONT_AR} fontSize={13} fontWeight={800} fill="#047857" textAnchor="middle">
            سعر السند
          </text>
        </g>
      </g>

      {/* Bottom Sign-Rule Split Bars (Non-Overlapping Single-Script Nodes) */}
      <rect x={306} y={142} width={274} height={32} rx={8} fill="#DCFCE7" stroke="#059669" strokeWidth={1.5} />
      <text x={542} y={163} fontFamily={FONT_AR} fontSize={12} fontWeight={800} fill="#065F46" textAnchor="middle">
        الاسمية
      </text>
      <text x={505} y={163} fontFamily={FONT_MONO} fontSize={13} fontWeight={900} fill="#059669" textAnchor="middle">
        &gt;
      </text>
      <text x={464} y={163} fontFamily={FONT_AR} fontSize={12} fontWeight={800} fill="#065F46" textAnchor="middle">
        السوقية
      </text>
      <text x={372} y={163} fontFamily={FONT_AR} fontSize={12} fontWeight={800} fill="#047857" textAnchor="middle">
        ربح رأسمالي
      </text>
      <text x={324} y={163} fontFamily={FONT_MONO} fontSize={12} fontWeight={900} fill="#059669" textAnchor="middle">
        (+)
      </text>

      <rect x={20} y={142} width={274} height={32} rx={8} fill="#FEE2E2" stroke="#DC2626" strokeWidth={1.5} />
      <text x={256} y={163} fontFamily={FONT_AR} fontSize={12} fontWeight={800} fill="#991B1B" textAnchor="middle">
        الاسمية
      </text>
      <text x={219} y={163} fontFamily={FONT_MONO} fontSize={13} fontWeight={900} fill="#DC2626" textAnchor="middle">
        &lt;
      </text>
      <text x={178} y={163} fontFamily={FONT_AR} fontSize={12} fontWeight={800} fill="#991B1B" textAnchor="middle">
        السوقية
      </text>
      <text x={88} y={163} fontFamily={FONT_AR} fontSize={12} fontWeight={800} fill="#B91C1C" textAnchor="middle">
        خسارة رأسمالية
      </text>
      <text x={36} y={163} fontFamily={FONT_MONO} fontSize={12} fontWeight={900} fill="#DC2626" textAnchor="middle">
        (−)
      </text>

      <rect x={sweepX - 3} y={142} width={6} height={32} rx={3} fill={palette.accent} opacity={sweepOpacity} />
    </svg>
  );
};

export const Scene09BondsYtm = ({
  from,
  duration,
  totalFrames,
  fps: fpsProp,
  footerLabel,
}) => {
  const frame = useCurrentFrame();
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes?.scene9?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.bondScaleSvgCard || { enterSec: 0.5 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.bondCards || [], { activeScale: 1.02 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 44.5 });

  const cards = [
    {
      id: "currentYield",
      sticker: "balance_scale",
      title: "العائد السنوي الجاري",
      body: (
        <>
          الفوائد السنوية <Ltr>÷</Ltr> سعر السند في السوق (كلما ارتفع السعر انخفض العائد والعكس).
        </>
      ),
    },
    {
      id: "ytmCard",
      sticker: "chart_up",
      title: "العائد حتى تاريخ الاستحقاق",
      body: (
        <>
          الكوبون السنوي <Ltr>±</Ltr> متوسط الأرباح أو الخسائر الرأسمالية السنوية <Ltr>÷</Ltr> متوسط الاستثمار <Ltr>(</Ltr>الاسمية <Ltr>+</Ltr> السوقية<Ltr>) ÷ 2</Ltr>.
        </>
      ),
    },
  ];

  return (
    <V3SceneShell
      mood="concept_thinking"
      lessonLabel={LESSON_LABEL}
      sectionTitle="9 · تقييم السندات والعائد"
      footerLabel={footerLabel}
      sceneNum={9}
      totalScenes={TOTAL_SCENES}
      from={from}
      duration={duration}
      totalFrames={totalFrames}
      fps={fps}
      audioFile={staticFile("audio/scene9.wav")}
      enterSfx="whoosh_soft"
    >
      <CueMotionBox state={headerState}>
        <HeroHeader
          badge="الفصل الخامس"
          title="تقييم السندات: العائد الجاري والعائد حتى الاستحقاق"
          subtitle={null}
          mood="concept_thinking"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      <CueMotionBox state={svgState}>
        <SurfaceCard borderAccent={palette.accent} padding="10px 12px" style={{ direction: "rtl" }}>
          <BondInverseScaleSvg frame={frame} fps={fps} duration={duration} palette={palette} />
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
        {cards.map((c, idx) => {
          const st = cardStates[idx];
          return (
            <CueMotionBox key={c.id} state={st}>
              <SurfaceCard
                borderAccent={st?.isActive ? palette.accent : `${palette.accent}55`}
                padding="10px 12px"
                style={{ direction: "rtl", height: "100%", boxSizing: "border-box" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 5 }}>
                  <AnimatedSticker
                    name={c.sticker}
                    size={22}
                    delay={Math.max(2, st?.enterFrame ?? 4)}
                    loop={false}
                    exitFrame={Math.max(12, duration - 11)}
                    style={{ flexShrink: 0 }}
                  />
                  <div style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: palette.accent }}>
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
        icon="⚖️"
        title="القاعدة الذهبية: الاسمية أكبر نجمع الربح، وأصغر نطرح الخسارة"
        pill={<CalmBadge label="قاعدة الإشارة" accent={palette.accent} bg={palette.badgeBg} />}
      />
    </V3SceneShell>
  );
};

const RisksFisherDiscountSvg = ({ frame, fps, palette }) => {
  const leftPathDash = interpolate(frame, [8 * fps, 13 * fps], [140, 0], CLAMP);
  const rightPathDash = interpolate(frame, [13 * fps, 20 * fps], [140, 0], CLAMP);
  const unsysOpacity = interpolate(frame, [10.5 * fps, 12 * fps], [0, 1], CLAMP);
  const sysOpacity = interpolate(frame, [20 * fps, 21.5 * fps], [0, 1], CLAMP);

  const gaugeOpacity = interpolate(frame, [25 * fps, 27 * fps], [0, 1], CLAMP);
  const outerBarWidth = interpolate(frame, [26 * fps, 31 * fps], [0, 232], CLAMP);
  const innerBarWidth = interpolate(frame, [27 * fps, 34 * fps, 40 * fps], [0, 232, 138], CLAMP);

  const discountOpacity = interpolate(frame, [40 * fps, 42 * fps], [0, 1], CLAMP);
  const a1 = interpolate(frame, [41 * fps, 45 * fps], [0, 1], CLAMP);
  const a2 = interpolate(frame, [45 * fps, 49 * fps], [0, 1], CLAMP);
  const a3 = interpolate(frame, [49 * fps, 53 * fps], [0, 1], CLAMP);

  return (
    <svg viewBox="0 0 600 198" width="100%" height={186} style={{ display: "block" }}>
      <rect x={1} y={1} width={598} height={196} rx={14} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />

      {/* Top Classification Tree */}
      <rect x={238} y={8} width={124} height={24} rx={12} fill={palette.badgeBg} stroke={palette.accent} strokeWidth={1.5} />
      <text x={300} y={24} fontFamily={FONT_AR} fontSize={12} fontWeight={800} fill={palette.accent} textAnchor="middle">
        مخاطر الاستثمار
      </text>

      <path d="M 358 20 Q 435 20 450 40" fill="none" stroke="#DC2626" strokeWidth={2.2} strokeDasharray="140" strokeDashoffset={leftPathDash} />
      <path d="M 242 20 Q 165 20 150 40" fill="none" stroke="#0284C7" strokeWidth={2.2} strokeDasharray="140" strokeDashoffset={rightPathDash} />

      <g opacity={unsysOpacity}>
        <rect x={312} y={40} width={270} height={28} rx={8} fill="#FFFFFF" stroke="#DC2626" strokeWidth={1.5} />
        <text x={447} y={58} fontFamily={FONT_AR} fontSize={12} fontWeight={800} fill="#991B1B" textAnchor="middle">
          غير منتظمة: مخاطر الإدارة
        </text>
      </g>

      <g opacity={sysOpacity}>
        <rect x={18} y={40} width={270} height={28} rx={8} fill="#FFFFFF" stroke="#0284C7" strokeWidth={1.5} />
        <text x={153} y={58} fontFamily={FONT_AR} fontSize={11.5} fontWeight={800} fill="#0369A1" textAnchor="middle">
          منتظمة: السوق · التضخم · سعر الفائدة
        </text>
      </g>

      <line x1={300} y1={74} x2={300} y2={190} stroke="#CBD5E1" strokeWidth={1.5} strokeDasharray="4 4" />

      {/* Bottom-Right Half: Fisher Exact + Approx */}
      <g opacity={gaugeOpacity}>
        <text x={450} y={89} fontFamily={FONT_AR} fontSize={12} fontWeight={800} fill="#0F172A" textAnchor="middle">
          مخاطر التضخم (معادلة فيشر)
        </text>
        <rect x={324} y={96} width={250} height={18} rx={5} fill="#E2E8F0" />
        <rect x={324} y={96} width={outerBarWidth} height={18} rx={5} fill="#FDE68A" stroke="#D97706" strokeWidth={1} />
        <text x={449} y={109} fontFamily={FONT_AR} fontSize={11} fontWeight={800} fill="#92400E" textAnchor="middle">
          العائد الظاهري
        </text>

        <rect x={324} y={120} width={250} height={18} rx={5} fill="#E2E8F0" />
        <rect x={324} y={120} width={innerBarWidth} height={18} rx={5} fill="#10B981" />
        <text x={392} y={133} fontFamily={FONT_AR} fontSize={11} fontWeight={800} fill="#064E3B" textAnchor="middle">
          العائد الحقيقي
        </text>

        <rect x={324} y={144} width={250} height={20} rx={6} fill="#ECFDF5" stroke="#059669" strokeWidth={1} />
        <text x={449} y={158} fontFamily={FONT_AR} fontSize={10.5} fontWeight={700} fill="#065F46" textAnchor="middle">
          دقيق: (واحد + الظاهري) ÷ (واحد + التضخم) − واحد
        </text>

        <rect x={324} y={168} width={250} height={20} rx={6} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1} />
        <text x={449} y={182} fontFamily={FONT_AR} fontSize={10.5} fontWeight={700} fill="#334155" textAnchor="middle">
          تقريبي: العائد الظاهري − معدل التضخم
        </text>
      </g>

      {/* Bottom-Left Half: Bond Interest Rate Discounting */}
      <g opacity={discountOpacity}>
        <text x={150} y={89} fontFamily={FONT_AR} fontSize={11.5} fontWeight={800} fill="#0F172A" textAnchor="middle">
          سعر الفائدة عكسية مع قيمة السند
        </text>

        <rect x={20} y={104} width={86} height={78} rx={9} fill="#EFF6FF" stroke="#0284C7" strokeWidth={1.8} />
        <text x={63} y={139} fontFamily={FONT_AR} fontSize={12} fontWeight={800} fill="#0369A1" textAnchor="middle">
          القيمة
        </text>
        <text x={63} y={156} fontFamily={FONT_AR} fontSize={12} fontWeight={800} fill="#0369A1" textAnchor="middle">
          الحالية
        </text>

        {[
          { y: 112, prog: a1, label: "كوبون" },
          { y: 140, prog: a2, label: "كوبون" },
          { y: 168, prog: a3, label: "كوبون والاسمية" },
        ].map((row, idx) => {
          const xEnd = 200 - 82 * row.prog;
          return (
            <g key={idx}>
              <line x1={202} y1={row.y} x2={xEnd} y2={row.y} stroke="#0284C7" strokeWidth={2.2} strokeLinecap="round" />
              <polygon points={`${xEnd},${row.y} ${xEnd + 8},${row.y - 4} ${xEnd + 8},${row.y + 4}`} fill="#0284C7" opacity={row.prog > 0.1 ? 1 : 0} />
              <text x={244} y={row.y + 4} fontFamily={FONT_AR} fontSize={11} fontWeight={700} fill="#334155" textAnchor="middle">
                {row.label}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

export const Scene10InvestmentRisks = ({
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
  const cues = fullCues.scenes?.scene10?.elements || {};

  const headerState = getCueElementState(frame, fps, duration, cues.header || { enterSec: 0 }, { distance: 14 });
  const svgState = getCueElementState(frame, fps, duration, cues.risksSvgCard || { enterSec: 0.5 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.riskCards || [], { activeScale: 1.02 });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout || { enterSec: 55.0 });

  const cards = [
    {
      id: "unsystematic",
      sticker: "warning",
      title: "مخاطر غير منتظمة",
      body: "يمكن السيطرة عليها: مخاطر الإدارة مثل تقادم المنتجات أو الاعتماد على عميل واحد.",
    },
    {
      id: "systematic",
      sticker: "chart_down",
      title: "مخاطر منتظمة (عامة)",
      body: "السوق · التضخم (القانون الدقيق لمعادلة فيشر والقانون التقريبي) · سعر الفائدة.",
    },
  ];

  return (
    <V3SceneShell
      mood="warning_pitfall"
      lessonLabel={LESSON_LABEL}
      sectionTitle="10 · مخاطر الاستثمار الأربعة"
      footerLabel={footerLabel}
      sceneNum={10}
      totalScenes={TOTAL_SCENES}
      from={from}
      duration={duration}
      totalFrames={totalFrames}
      fps={fps}
      audioFile={staticFile("audio/scene10.wav")}
      enterSfx="whoosh_soft"
    >
      <CueMotionBox state={headerState}>
        <HeroHeader
          badge="الفصل السادس"
          title="مخاطر الاستثمار الأربعة وترتيب الحل"
          subtitle={null}
          mood="warning_pitfall"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      <CueMotionBox state={svgState}>
        <SurfaceCard borderAccent={palette.accent} padding="10px 12px" style={{ direction: "rtl" }}>
          <RisksFisherDiscountSvg frame={frame} fps={fps} palette={palette} />
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
        {cards.map((c, idx) => {
          const st = cardStates[idx];
          return (
            <CueMotionBox key={c.id} state={st}>
              <SurfaceCard
                borderAccent={st?.isActive ? palette.accent : `${palette.accent}55`}
                padding="10px 12px"
                style={{ direction: "rtl", height: "100%", boxSizing: "border-box" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 5 }}>
                  <AnimatedSticker
                    name={c.sticker}
                    size={22}
                    delay={Math.max(2, st?.enterFrame ?? 4)}
                    loop={false}
                    exitFrame={Math.max(12, duration - 11)}
                    style={{ flexShrink: 0 }}
                  />
                  <div style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: palette.accent }}>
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
        icon="📝"
        title="في الامتحان: القانون لفظياً ← بالرموز ← عوض خطوة بخطوة ← التفسير اللفظي"
        pill={<CalmBadge label={<><Ltr>4</Ltr> خطوات</>} accent={palette.accent} bg={palette.badgeBg} />}
      />
    </V3SceneShell>
  );
};
