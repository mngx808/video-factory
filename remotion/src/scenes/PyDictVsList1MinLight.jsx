import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import timings from "../timings.json";
import fullCues from "../cues/py_dict_vs_list_1min_full_cues.json";
import {
  AnimatedSticker,
  CueCalloutBanner,
  CueMotionBox,
  ExplainerMusicLoop,
  FONT_AR,
  FONT_MONO,
  HeroHeader,
  JsonKeyValueExplorer,
  LIGHT_THEME,
  LiveCodePanel,
  Ltr,
  SurfaceCard,
  V3QuizIntroWrapper,
  V3QuizQuestionWrapper,
  V3SceneShell,
  getCueElementState,
  getExplainerTransition,
  getGroupCueStates,
  getMoodPalette,
  getScene,
} from "../lib";

const T = 10;
const W = 720;
const H = 900;
const S = LIGHT_THEME.syntax;
const TOTAL_SCENES = 4;
const LESSON_LABEL = "بايثون: List vs Dict";

const DEFAULT_TIMINGS = {
  fps: 30,
  width: 720,
  height: 900,
  totalFrames: 2602,
  totalDurationSec: 86.73,
  transitionFrames: 10,
  scenes: {
    scene1: { from: 0, duration: 564 },
    scene2: { from: 564, duration: 545 },
    scene3: { from: 1109, duration: 523 },
    quiz: {
      from: 1632,
      introFrames: 243,
      cdFrames: 120,
      questionCount: 1,
      q1Frames: 259,
      a1Frames: 348,
      duration: 970,
    },
  },
};

const getLessonCfg = () => timings.py_dict_vs_list_1min || timings || DEFAULT_TIMINGS;

const QUIZ_ITEM = {
  id: "q1",
  q: "أي بنية بيانات في بايثون نختارها للبحث الفوري عن رقم هاتف عميل باسمه وسط مليون سجل بأعلى سرعة ممكنة؟",
  opts: [
    { k: "أ", t: "List (القائمة)" },
    { k: "ب", t: "Dictionary (القاموس)" },
    { k: "ج", t: "Tuple (الصف الثابت)" },
  ],
  correct: 1,
  takeaway: (
    <>
      القاموس (<Ltr>Dictionary</Ltr>) يستخدم جدول التجزئة للوصول المباشر عبر المفتاح بزمن ثابت <Ltr>O(1)</Ltr>.
    </>
  ),
};

const QUIZ_CATEGORIES = [
  { key: "catList", icon: "books", title: "القائمة List", sub: "ترتيب وفحص O(n)", col: "#2563EB", bg: "#EFF6FF" },
  { key: "catDict", icon: "locked", title: "القاموس Dict", sub: "مفتاح مباشر O(1)", col: "#059669", bg: "#ECFDF5" },
  { key: "catSpeed", icon: "rocket", title: "الاختيار الأسرع", sub: "أداء ثابت لمليون سجل", col: "#7C3AED", bg: "#F5F3FF" },
];

const scene1Cues = fullCues.scenes?.scene1?.elements || {};
const scene2Cues = fullCues.scenes?.scene2?.elements || {};
const scene3Cues = fullCues.scenes?.scene3?.elements || {};
const quizIntroCues = fullCues.scenes?.quizIntro?.elements || {};

function ListSvg({ frame, fps, duration, cue }) {
  const state = getCueElementState(frame, fps, duration, cue || { enterSec: 0.8 }, {
    distance: 18,
    scaleFrom: 0.94,
    exitFrames: 11,
  });
  const names = ["أحمد", "سارة", "عمر", "منى", "خالد"];
  const cellW = 96;
  const gap = 10;
  const cellH = 56;
  const startX = 40;
  const startY = 58;
  const scanStartSec = scene1Cues.featureCards?.[0]?.enterSec ?? 4.5;
  const scanEndSec = scene1Cues.featureCards?.[1]?.highlights?.[0]?.endSec ?? 15.5;
  const scanStartF = Math.round(scanStartSec * fps);
  const scanEndF = Math.round(scanEndSec * fps);
  const rawIdx = interpolate(frame, [scanStartF, scanEndF], [0, names.length - 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const currentIdx = Math.min(names.length - 1, Math.round(rawIdx));
  const scanX = interpolate(rawIdx, [0, names.length - 1], [startX + cellW / 2, startX + (names.length - 1) * (cellW + gap) + cellW / 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const step = currentIdx + 1;
  const scanVisible = frame >= scanStartF ? 1 : 0;

  return (
    <CueMotionBox state={state} style={{ width: "100%" }}>
      <svg viewBox="0 0 600 170" width="100%" height="156" style={{ display: "block", margin: "auto" }}>
        <defs>
          <marker id="listArrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#64748B" />
          </marker>
        </defs>
        <rect x={1} y={1} width={598} height={168} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" rx="12" />
        <text x={574} y={30} fontFamily={FONT_AR} fontSize="13.5" fontWeight="700" fill="#475569" textAnchor="end" direction="rtl">
          القائمة (<tspan style={{ direction: "ltr", unicodeBidi: "isolate" }}>List</tspan>) — مسح خطي متسلسل <tspan style={{ direction: "ltr", unicodeBidi: "isolate" }}>O(n)</tspan>
        </text>
        {names.map((name, i) => {
          const cx = startX + i * (cellW + gap);
          const visited = i < currentIdx;
          const active = i === currentIdx && scanVisible > 0;
          const isTarget = i === names.length - 1 && currentIdx === names.length - 1;
          return (
            <g key={i}>
              <rect
                x={cx}
                y={startY}
                width={cellW}
                height={cellH}
                rx="10"
                fill={isTarget ? "#D1FAE5" : active ? "#DBEAFE" : visited ? "#FEF3C7" : "#F8FAFC"}
                stroke={isTarget ? "#059669" : active ? "#2563EB" : visited ? "#D97706" : "#CBD5E1"}
                strokeWidth={active || isTarget ? 2.5 : 1.5}
              />
              <text
                x={cx + cellW / 2}
                y={startY + 28}
                fontFamily={FONT_AR}
                fontSize="15"
                fontWeight="700"
                fill={isTarget ? "#065F46" : active ? "#1E3A8A" : "#334155"}
                textAnchor="middle"
                direction="rtl"
              >
                {name}
              </text>
              <text
                x={cx + cellW / 2}
                y={startY + 47}
                fontFamily={FONT_MONO}
                fontSize="11"
                fill="#64748B"
                textAnchor="middle"
              >
                [{i}]
              </text>
              {i < names.length - 1 && (
                <line
                  x1={cx + cellW}
                  y1={startY + cellH / 2}
                  x2={cx + cellW + gap - 1}
                  y2={startY + cellH / 2}
                  stroke="#94A3B8"
                  strokeWidth="1.8"
                  markerEnd="url(#listArrow)"
                />
              )}
            </g>
          );
        })}
        <circle
          cx={scanX}
          cy={startY + cellH / 2}
          r={16}
          fill="none"
          stroke="#DC2626"
          strokeWidth="2.8"
          strokeDasharray="6 4"
          opacity={scanVisible}
        />
        <text x={574} y={148} fontFamily={FONT_AR} fontSize="13" fill="#DC2626" fontWeight="800" textAnchor="end" direction="rtl">
          {scanVisible ? (
            `فحص متسلسل: خطوة ${step} من 5`
          ) : (
            <>
              العناصر محفوظة بالتسلسل من <tspan style={{ direction: "ltr", unicodeBidi: "isolate" }}>[0]</tspan> إلى <tspan style={{ direction: "ltr", unicodeBidi: "isolate" }}>[4]</tspan>
            </>
          )}
        </text>
      </svg>
    </CueMotionBox>
  );
}

function HashSvg({ frame, fps, duration, cue, activeRow, stepStartSec = 5.5 }) {
  const state = getCueElementState(frame, fps, duration, cue || { enterSec: 0.8 }, {
    distance: 18,
    scaleFrom: 0.94,
    exitFrames: 11,
  });
  const row = activeRow || { k: '"ali"', rawVal: "010-991", bucket: "#42" };
  const sF = Math.round(stepStartSec * fps);
  const midF = sF + Math.round(0.9 * fps);
  const endF = sF + Math.round(2.4 * fps);
  const arrow1Offset = interpolate(frame, [sF, midF], [90, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const arrow2Offset = interpolate(frame, [midF, endF], [190, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const step1Visible = frame >= sF;
  const step2Visible = frame >= midF;
  const hitBucket = frame >= endF - Math.round(0.3 * fps);
  const keyX = 92;
  const keyY = 76;
  const hashX = 276;
  const hashY = 76;
  const bucketX = 486;
  const bucketY = 76;
  const buckets = ["#03", "#17", "#29", "#42", "#61", "#88", "#95"];

  return (
    <CueMotionBox state={state} style={{ width: "100%" }}>
      <svg viewBox="0 0 600 165" width="100%" height="150" style={{ display: "block", margin: "auto" }}>
        <defs>
          <marker id="hashArrow1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L0,8 L8,4 z" fill="#D97706" />
          </marker>
          <marker id="hashArrow2" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
            <path d="M0,0 L0,10 L10,5 z" fill="#059669" />
          </marker>
        </defs>
        <rect x={1} y={1} width={598} height={163} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" rx="12" />
        <text x={574} y={26} fontFamily={FONT_AR} fontSize="13.5" fontWeight="700" fill="#475569" textAnchor="end" direction="rtl">
          القاموس (<tspan style={{ direction: "ltr", unicodeBidi: "isolate" }}>Dict</tspan>) — قفزة مباشرة عبر جدول التجزئة <tspan style={{ direction: "ltr", unicodeBidi: "isolate" }}>O(1)</tspan>
        </text>
        <rect x={keyX - 46} y={keyY - 22} width={92} height={44} rx="9" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
        <text x={keyX} y={keyY + 5} fontFamily={FONT_MONO} fontSize="13.5" fontWeight="700" fill="#0369A1" textAnchor="middle">
          {row.k}
        </text>
        <rect x={hashX - 58} y={hashY - 22} width={116} height={44} rx="9" fill="#FEF3C7" stroke="#D97706" strokeWidth={step1Visible && !hitBucket ? 2.5 : 2} />
        <text x={hashX} y={hashY + 5} fontFamily={FONT_MONO} fontSize="12.5" fontWeight="700" fill="#92400E" textAnchor="middle">
          {`hash(${row.k})`}
        </text>
        <rect
          x={bucketX - 66}
          y={bucketY - 22}
          width={132}
          height={44}
          rx="9"
          fill={hitBucket ? "#A7F3D0" : "#ECFDF5"}
          stroke={hitBucket ? "#059669" : "#6EE7B7"}
          strokeWidth={hitBucket ? 3 : 1.5}
        />
        <text x={bucketX} y={bucketY + 5} fontFamily={FONT_MONO} fontSize="13" fontWeight="700" fill="#065F46" textAnchor="middle">
          {`${row.bucket} → ${row.rawVal}`}
        </text>
        <line
          x1={keyX + 46}
          y1={keyY}
          x2={hashX - 60}
          y2={hashY}
          stroke="#D97706"
          strokeWidth="2.8"
          strokeDasharray="90"
          strokeDashoffset={arrow1Offset}
          markerEnd="url(#hashArrow1)"
          opacity={step1Visible ? 1 : 0.2}
        />
        <path
          d={`M ${hashX + 58} ${hashY} Q ${(hashX + bucketX) / 2} ${hashY - 38} ${bucketX - 68} ${bucketY}`}
          fill="none"
          stroke="#059669"
          strokeWidth="3"
          strokeDasharray="190"
          strokeDashoffset={arrow2Offset}
          markerEnd="url(#hashArrow2)"
          opacity={step2Visible ? 1 : 0.18}
        />
        {buckets.map((b, i) => {
          const bx = 66 + i * 78;
          const isSelected = b === row.bucket && hitBucket;
          return (
            <g key={b} opacity={isSelected ? 1 : 0.45}>
              <rect
                x={bx - 32}
                y={122}
                width={64}
                height={28}
                rx="6"
                fill={isSelected ? "#D1FAE5" : "#F1F5F9"}
                stroke={isSelected ? "#059669" : "#CBD5E1"}
                strokeWidth={isSelected ? 2 : 1}
              />
              <text x={bx} y={140} fontFamily={FONT_MONO} fontSize="11" fill={isSelected ? "#065F46" : "#94A3B8"} textAnchor="middle">
                {b}
              </text>
            </g>
          );
        })}
      </svg>
    </CueMotionBox>
  );
}

function SpeedSvg({ frame, fps, duration, cue }) {
  const state = getCueElementState(frame, fps, duration, cue || { enterSec: 4.0 }, {
    distance: 18,
    scaleFrom: 0.94,
    exitFrames: 11,
  });
  const startF = Math.round(4.0 * fps);
  const endF = Math.round(14.5 * fps);
  const listW = interpolate(frame, [startF, endF], [12, 355], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dictW = interpolate(frame, [startF, Math.round(7.5 * fps)], [12, 46], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <CueMotionBox state={state} style={{ width: "100%" }}>
      <svg viewBox="0 0 600 124" width="100%" height="114" style={{ display: "block", margin: "auto" }}>
        <rect x={1} y={1} width={598} height={122} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" rx="12" />
        <text x={574} y={24} fontFamily={FONT_AR} fontSize="13" fontWeight="700" fill="#475569" textAnchor="end" direction="rtl">
          مقارنة زمن البحث وسط مليون سجل
        </text>
        <text x={24} y={56} fontFamily={FONT_MONO} fontSize="12.5" fontWeight="700" fill="#B45309">
          <tspan style={{ direction: "ltr", unicodeBidi: "isolate" }}>List · O(n)</tspan>
        </text>
        <rect x={150} y={42} width={listW} height={20} rx="5" fill="#F59E0B" />
        <text x={150 + listW + 10} y={57} fontFamily={FONT_MONO} fontSize="11" fontWeight="700" fill="#B45309">
          1,000,000 ops
        </text>
        <text x={24} y={96} fontFamily={FONT_MONO} fontSize="12.5" fontWeight="700" fill="#047857">
          <tspan style={{ direction: "ltr", unicodeBidi: "isolate" }}>Dict · O(1)</tspan>
        </text>
        <rect x={150} y={82} width={dictW} height={20} rx="5" fill="#059669" />
        <text x={150 + dictW + 10} y={97} fontFamily={FONT_MONO} fontSize="11" fontWeight="700" fill="#059669">
          1 op!
        </text>
      </svg>
    </CueMotionBox>
  );
}

function Scene1({ from, duration }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cfg = getLessonCfg();
  const totalFrames = cfg.totalFrames || DEFAULT_TIMINGS.totalFrames;
  const totalSec = Math.round(cfg.totalDurationSec || DEFAULT_TIMINGS.totalDurationSec);
  const palette = getMoodPalette("concept_thinking");
  const headerState = getCueElementState(frame, fps, duration, scene1Cues.header || { enterSec: 0.0 }, { distance: 18, scaleFrom: 0.94, exitFrames: 11 });
  const featureStates = getGroupCueStates(frame, fps, duration, scene1Cues.featureCards || [], { distance: 16, scaleFrom: 0.94, exitFrames: 11 });
  const summaryState = getCueElementState(frame, fps, duration, scene1Cues.summaryCallout || { enterSec: 15.4 }, { distance: 18, scaleFrom: 0.94, exitFrames: 11 });

  return (
    <V3SceneShell
      mood="concept_thinking"
      lessonLabel={LESSON_LABEL}
      sectionTitle="1 · القائمة (List)"
      footerLabel={`سلسلة بايثون العملي · ${totalSec} ثانية`}
      sceneNum={1}
      totalScenes={TOTAL_SCENES}
      from={from}
      duration={duration}
      totalFrames={totalFrames}
      fps={fps}
      audioFile="audio/scene1.wav"
    >
      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 12, width: "100%" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <HeroHeader
              badge="PYTHON LIST [ ]"
              title="التخزين بالترتيب والفهرس"
              subtitle="وصول مباشر بالرقم، لكن البحث بالاسم يفحص العناصر واحداً تلو الآخر"
              mood="concept_thinking"
              accent={palette.accent}
              badgeBg={palette.badgeBg}
            />
          </div>
          <AnimatedSticker
            name="books"
            size={44}
            delay={4}
            exitFrame={Math.max(12, duration - 11)}
            loop={false}
          />
        </div>
      </CueMotionBox>

      <SurfaceCard dir="rtl" borderAccent={palette.accent} padding="12px 14px" style={{ direction: "rtl" }}>
        <ListSvg frame={frame} fps={fps} duration={duration} cue={scene1Cues.listCard} />
      </SurfaceCard>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, width: "100%" }}>
        {featureStates.map((s) => {
          const isIdx = s.id === "indexed";
          return (
            <CueMotionBox
              key={s.id}
              state={s}
              style={{
                padding: 12,
                borderRadius: 12,
                border: `1.5px solid ${palette.accent}`,
                background: palette.bgTint,
                direction: "rtl",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <AnimatedSticker
                  name={isIdx ? "target" : "magnifying_glass"}
                  size={24}
                  exitFrame={Math.max(12, duration - 11)}
                  loop={false}
                />
                <div style={{ fontFamily: FONT_AR, fontSize: 13, fontWeight: 800, color: LIGHT_THEME.textPrimary }}>
                  {isIdx ? "الوصول عبر الفهرس" : "البحث التسلسلي"}
                </div>
              </div>
              <div style={{ fontFamily: FONT_AR, fontSize: 12, color: LIGHT_THEME.textSecondary, lineHeight: 1.5 }}>
                {isIdx ? (
                  <>
                    ترتيب محدد بدءاً من <Ltr>[0]</Ltr> و <Ltr>[1]</Ltr>
                  </>
                ) : (
                  "يفحص كل عنصر بالتسلسل حتى يجد الهدف"
                )}
              </div>
            </CueMotionBox>
          );
        })}
      </div>

      <CueCalloutBanner
        state={summaryState}
        icon="⚠️"
        title={<>التعقيد الزمني الخطي: <Ltr>O(n)</Ltr></>}
        pill="زمن خطي"
        accent="#DC2626"
        bg="#FEE2E2"
      />
    </V3SceneShell>
  );
}

function Scene2({ from, duration }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cfg = getLessonCfg();
  const totalFrames = cfg.totalFrames || DEFAULT_TIMINGS.totalFrames;
  const totalSec = Math.round(cfg.totalDurationSec || DEFAULT_TIMINGS.totalDurationSec);
  const palette = getMoodPalette("aha_surprised");
  const headerState = getCueElementState(frame, fps, duration, scene2Cues.header || { enterSec: 0.0 }, { distance: 18, scaleFrom: 0.94, exitFrames: 11 });
  const dictCardState = getCueElementState(frame, fps, duration, scene2Cues.dictCard || { enterSec: 0.8 }, { distance: 18, scaleFrom: 0.94, exitFrames: 11 });
  const featureStates = getGroupCueStates(frame, fps, duration, scene2Cues.featureCards || [], { distance: 16, scaleFrom: 0.94, exitFrames: 11 });
  const summaryState = getCueElementState(frame, fps, duration, scene2Cues.summaryCallout || { enterSec: 14.5 }, { distance: 18, scaleFrom: 0.94, exitFrames: 11 });

  const lookupRows = [
    { k: '"ali"', v: '"010-991"', rawVal: "010-991", bucket: "#42", desc: "قفزة فورية للمفتاح الأول" },
    { k: '"sara"', v: '"012-440"', rawVal: "012-440", bucket: "#17", desc: "عنوان تجزئة مستقل" },
    { k: '"omar"', v: '"015-802"', rawVal: "015-802", bucket: "#88", desc: "ثابت حتى لمليون سجل" },
  ];
  const activeKvIndex = frame < Math.round(11.4 * fps) ? 0 : frame < Math.round(14.5 * fps) ? 1 : 2;
  const activeLookup = lookupRows[activeKvIndex];
  const stepStartSec = activeKvIndex === 0 ? 5.5 : activeKvIndex === 1 ? 11.4 : 14.5;

  return (
    <V3SceneShell
      mood="aha_surprised"
      lessonLabel={LESSON_LABEL}
      sectionTitle="2 · القاموس (Dictionary)"
      footerLabel={`سلسلة بايثون العملي · ${totalSec} ثانية`}
      sceneNum={2}
      totalScenes={TOTAL_SCENES}
      from={from}
      duration={duration}
      totalFrames={totalFrames}
      fps={fps}
      audioFile="audio/scene2.wav"
    >
      <CueMotionBox state={headerState}>
        <HeroHeader
          badge="PYTHON DICT { : }"
          title="الوصول المباشر عبر المفتاح"
          subtitle="جدول التجزئة يحول المفتاح إلى عنوان مباشر فوراً"
          mood="aha_surprised"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      <CueMotionBox state={dictCardState}>
        <JsonKeyValueExplorer
          header='users = {"ali": "010-991", ...}'
          statusBadge="Hash Table"
          rows={lookupRows}
          activeIndex={activeKvIndex}
          extractedExpr={`users[${activeLookup.k}]  # => ${activeLookup.v}`}
          accent={palette.accent}
        />
      </CueMotionBox>

      <SurfaceCard dir="rtl" borderAccent={palette.accent} padding="10px 14px" style={{ direction: "rtl" }}>
        <HashSvg
          frame={frame}
          fps={fps}
          duration={duration}
          cue={scene2Cues.dictCard || { enterSec: 0.8 }}
          activeRow={activeLookup}
          stepStartSec={stepStartSec}
        />
      </SurfaceCard>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, width: "100%" }}>
        {featureStates.map((s) => {
          const isHash = s.id === "hashLookup";
          return (
            <CueMotionBox
              key={s.id}
              state={s}
              style={{
                padding: 10,
                borderRadius: 12,
                border: `1.5px solid ${palette.accent}`,
                background: palette.bgTint,
                direction: "rtl",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                <AnimatedSticker
                  name={isHash ? "zap" : "rocket"}
                  size={22}
                  exitFrame={Math.max(12, duration - 11)}
                  loop={false}
                />
                <div style={{ fontFamily: FONT_AR, fontSize: 12.5, fontWeight: 800, color: LIGHT_THEME.textPrimary }}>
                  {isHash ? "جدول التجزئة" : "مليون سجل"}
                </div>
              </div>
              <div style={{ fontFamily: FONT_AR, fontSize: 11.5, color: LIGHT_THEME.textSecondary, lineHeight: 1.45 }}>
                {isHash ? "وصول مباشر بلا فحص تتابعي" : "نفس السرعة في خطوة واحدة"}
              </div>
            </CueMotionBox>
          );
        })}
      </div>

      <CueCalloutBanner
        state={summaryState}
        icon="⚡"
        title={<>وصول مباشر بزمن ثابت <Ltr>O(1)</Ltr></>}
        pill="أقصى سرعة"
        accent="#059669"
        bg="#D1FAE5"
      />
    </V3SceneShell>
  );
}

function Scene3({ from, duration }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cfg = getLessonCfg();
  const totalFrames = cfg.totalFrames || DEFAULT_TIMINGS.totalFrames;
  const totalSec = Math.round(cfg.totalDurationSec || DEFAULT_TIMINGS.totalDurationSec);
  const palette = getMoodPalette("hook_excited");
  const headerState = getCueElementState(frame, fps, duration, scene3Cues.header || { enterSec: 0.0 }, { distance: 18, scaleFrom: 0.94, exitFrames: 11 });
  const codeCardState = getCueElementState(frame, fps, duration, scene3Cues.codeCard || { enterSec: 0.8 }, { distance: 18, scaleFrom: 0.94, exitFrames: 11 });
  const choiceStates = getGroupCueStates(frame, fps, duration, scene3Cues.choiceCards || [], { distance: 16, scaleFrom: 0.94, exitFrames: 11 });
  const summaryState = getCueElementState(frame, fps, duration, scene3Cues.summaryCallout || { enterSec: 13.4 }, { distance: 18, scaleFrom: 0.94, exitFrames: 11 });

  const codeLines = [
    [
      { t: "tasks = ", c: S.plain },
      { t: '["build", "test", "deploy"]', c: S.string },
      { t: "  # ترتيب المهام", c: S.comment },
    ],
    [
      { t: "users = ", c: S.plain },
      { t: '{"ali": "010-991"}', c: S.string },
      { t: "  # بحث بالاسم", c: S.comment },
    ],
    [
      { t: "phone = ", c: S.plain },
      { t: 'users["ali"]', c: S.func, b: true },
      { t: "  # O(1) سطر واحد", c: S.comment },
    ],
  ];

  const codeStartF = Math.round(0.8 * fps);
  const charsPerFrame = 2.6;
  const typedChars = Math.max(0, (frame - codeStartF) * charsPerFrame);
  const rawActiveLine = frame < Math.round(7.5 * fps) ? 0 : frame < Math.round(13.4 * fps) ? 1 : 2;
  const activeLine =
    rawActiveLine === 2 && typedChars < 143
      ? 1
      : rawActiveLine === 1 && typedChars < 103
        ? 0
        : rawActiveLine;

  return (
    <V3SceneShell
      mood="hook_excited"
      lessonLabel={LESSON_LABEL}
      sectionTitle="3 · التطبيق العملي"
      footerLabel={`سلسلة بايثون العملي · ${totalSec} ثانية`}
      sceneNum={3}
      totalScenes={TOTAL_SCENES}
      from={from}
      duration={duration}
      totalFrames={totalFrames}
      fps={fps}
      audioFile="audio/scene3.wav"
    >
      <CueMotionBox state={headerState}>
        <HeroHeader
          badge="REAL PYTHON CODE"
          title="متى تختار كل بنية؟"
          subtitle="القائمة للترتيب والتكرار، والقاموس للبحث الفوري بالمعرّف"
          mood="hook_excited"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      <CueMotionBox state={codeCardState}>
        <LiveCodePanel
          filename="lookup.py"
          languageBadge="PYTHON 3"
          lines={codeLines}
          charsPerFrame={charsPerFrame}
          startFrame={codeStartF}
          accent={palette.accent}
          activeLine={activeLine}
          fontSize={12}
        />
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, width: "100%" }}>
        {choiceStates.map((s) => {
          const isList = s.id === "useList";
          return (
            <CueMotionBox
              key={s.id}
              state={s}
              style={{
                padding: 10,
                borderRadius: 12,
                border: `1.5px solid ${palette.accent}`,
                background: palette.bgTint,
                direction: "rtl",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                <AnimatedSticker
                  name={isList ? "books" : "locked"}
                  size={22}
                  exitFrame={Math.max(12, duration - 11)}
                  loop={false}
                />
                <div style={{ fontFamily: FONT_AR, fontSize: 12.5, fontWeight: 800, color: LIGHT_THEME.textPrimary }}>
                  {isList ? (
                    <>
                      القائمة <Ltr>List</Ltr>
                    </>
                  ) : (
                    <>
                      القاموس <Ltr>Dict</Ltr>
                    </>
                  )}
                </div>
              </div>
              <div style={{ fontFamily: FONT_AR, fontSize: 11.5, color: LIGHT_THEME.textSecondary, lineHeight: 1.45 }}>
                {isList ? "الترتيب والتكرار مثل قائمة المهام" : "بحث فوري بالمعرّف والاسم"}
              </div>
            </CueMotionBox>
          );
        })}
      </div>

      <SurfaceCard dir="rtl" borderAccent={palette.accent} padding="10px 14px" style={{ direction: "rtl" }}>
        <SpeedSvg frame={frame} fps={fps} duration={duration} cue={scene3Cues.speedBar} />
      </SurfaceCard>

      <CueCalloutBanner
        state={summaryState}
        icon="✨"
        title="سطر واحد = أقصى سرعة وأنظف كود"
        pill="نصيحة عملية"
        accent="#4F46E5"
        bg="#EEF2FF"
      />
    </V3SceneShell>
  );
}

function Scene04QuizBank({ cfg }) {
  const lesson = getLessonCfg();
  const totalFrames = lesson.totalFrames || DEFAULT_TIMINGS.totalFrames;
  const fps = lesson.fps || DEFAULT_TIMINGS.fps;
  const totalSec = Math.round(lesson.totalDurationSec || DEFAULT_TIMINGS.totalDurationSec);
  const quizFrom = cfg.from || DEFAULT_TIMINGS.scenes.quiz.from;
  const introFrames = cfg.introFrames || DEFAULT_TIMINGS.scenes.quiz.introFrames;
  const cdFrames = cfg.cdFrames || DEFAULT_TIMINGS.scenes.quiz.cdFrames;
  const q1Frames = cfg.q1Frames || DEFAULT_TIMINGS.scenes.quiz.q1Frames;
  const a1Frames = cfg.a1Frames || DEFAULT_TIMINGS.scenes.quiz.a1Frames;
  const qDur = q1Frames + cdFrames + a1Frames;
  const footerLabel = `سلسلة بايثون العملي · ${totalSec} ثانية`;

  return (
    <AbsoluteFill style={{ backgroundColor: LIGHT_THEME.baseBg, direction: "rtl" }}>
      <Sequence from={0} durationInFrames={introFrames}>
        <V3QuizIntroWrapper
          introFrames={introFrames}
          quizFrom={quizFrom}
          totalFrames={totalFrames}
          fps={fps}
          lessonLabel={LESSON_LABEL}
          footerLabel={footerLabel}
          totalScenes={TOTAL_SCENES}
          sceneNum={4}
          sectionTitle="4 · اختبار الفهم السريع"
          badge="اختبار سريع · 4 ثوانٍ"
          title="القائمة أم القاموس؟"
          subtitle="اختر البنية الأسرع للبحث بالمفتاح في بايثون"
          badgeLabel="🎯 سؤال واحد سريع لتثبيت الفكرة"
          timerLabel="4 ثوانٍ لاختيار الإجابة الصحيحة قبل الكشف"
          readyLabel="🚀 استعد... لنبدأ السؤال الآن!"
          cues={quizIntroCues}
          categories={QUIZ_CATEGORIES}
        />
        <Audio src={staticFile("audio/quiz_intro.wav")} />
      </Sequence>
      <Sequence from={introFrames} durationInFrames={qDur}>
        <V3QuizQuestionWrapper
          item={QUIZ_ITEM}
          qFrames={q1Frames}
          cdFrames={cdFrames}
          dur={qDur}
          globalStart={quizFrom + introFrames}
          totalFrames={totalFrames}
          fps={fps}
          totalQuestions={1}
          lessonLabel={LESSON_LABEL}
          footerLabel={footerLabel}
          totalScenes={TOTAL_SCENES}
          sceneNum={4}
          countdownSec={4}
        />
        <Sequence from={0} durationInFrames={q1Frames}>
          <Audio src={staticFile("audio/quiz_q1.wav")} />
        </Sequence>
        <Sequence from={q1Frames} durationInFrames={cdFrames}>
          <Audio src={staticFile("audio/countdown_4s.mp3")} />
        </Sequence>
        <Sequence from={q1Frames + cdFrames} durationInFrames={a1Frames}>
          <Audio src={staticFile("audio/chime.mp3")} volume={0.55} />
          <Audio src={staticFile("audio/quiz_a1.wav")} />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
}

export const PyDictVsList1MinLight = () => {
  const lesson = getLessonCfg();
  const sc = lesson.scenes || DEFAULT_TIMINGS.scenes;
  const totalFrames = lesson.totalFrames || DEFAULT_TIMINGS.totalFrames;
  const totalSec = lesson.totalDurationSec || DEFAULT_TIMINGS.totalDurationSec;
  const transitionFrames = lesson.transitionFrames || T;

  const s1 = getScene(sc, "scene1", 0, 564);
  const s2 = getScene(sc, "scene2", 564, 545);
  const s3 = getScene(sc, "scene3", 1109, 523);
  const qz = sc.quiz || DEFAULT_TIMINGS.scenes.quiz;

  PyDictVsList1MinLight.getDuration = () => totalSec;

  return (
    <AbsoluteFill style={{ backgroundColor: LIGHT_THEME.baseBg, direction: "rtl" }}>
      <ExplainerMusicLoop
        name="bg_explainer_calm"
        volume={0.075}
        fadeInFrames={30}
        fadeOutFrames={45}
        totalFrames={totalFrames}
        duckRanges={[{ from: qz.from, to: qz.from + qz.duration }]}
        duckFactor={0.65}
      />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={s1.duration + transitionFrames}>
          <Scene1 from={s1.from} duration={s1.duration + transitionFrames} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s2.duration + transitionFrames}>
          <Scene2 from={s2.from} duration={s2.duration + transitionFrames} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s3.duration + transitionFrames}>
          <Scene3 from={s3.from} duration={s3.duration + transitionFrames} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <Scene04QuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

PyDictVsList1MinLight.getDuration = () => getLessonCfg().totalDurationSec || DEFAULT_TIMINGS.totalDurationSec;
PyDictVsList1MinLight.width = W;
PyDictVsList1MinLight.height = H;
PyDictVsList1MinLight.fps = DEFAULT_TIMINGS.fps;

export default PyDictVsList1MinLight;
