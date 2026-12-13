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
import fullCues from "../cues/py_set_vs_list_1min_full_cues.json";
import {
  AnimatedSticker,
  CueCalloutBanner,
  CueMotionBox,
  ExplainerMusicLoop,
  FONT_AR,
  FONT_MONO,
  HeroHeader,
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
const LESSON_LABEL = "بايثون: List vs Set";
const TOTAL_SCENES = 4;

const DEFAULT_TIMINGS = {
  fps: 30,
  width: 720,
  height: 900,
  totalFrames: 1953,
  totalDurationSec: 65.1,
  transitionFrames: 10,
  scenes: {
    scene1: { from: 0, duration: 358 },
    scene2: { from: 358, duration: 450 },
    scene3: { from: 808, duration: 349 },
    quiz: {
      from: 1157,
      introFrames: 195,
      cdFrames: 120,
      questionCount: 1,
      q1Frames: 160,
      a1Frames: 321,
      duration: 796,
    },
  },
};

const getLessonCfg = () => {
  const raw = timings.py_set_vs_list_1min || timings || DEFAULT_TIMINGS;
  const scenes = raw.scenes || DEFAULT_TIMINGS.scenes;
  return {
    ...DEFAULT_TIMINGS,
    ...raw,
    scenes,
    totalDurationSec: raw.totalDurationSec ?? DEFAULT_TIMINGS.totalDurationSec,
    totalFrames: raw.totalFrames ?? DEFAULT_TIMINGS.totalFrames,
    transitionFrames: raw.transitionFrames ?? DEFAULT_TIMINGS.transitionFrames,
  };
};

const QUIZ_CATEGORIES = [
  {
    key: "catList",
    icon: "books",
    title: (
      <>
        القائمة <Ltr>List</Ltr>
      </>
    ),
    sub: (
      <>
        ترتيب وتكرار <Ltr>[1, 2, 2]</Ltr>
      </>
    ),
    col: "#2563EB",
    bg: "#EFF6FF",
  },
  {
    key: "catSet",
    icon: "sparkles",
    title: (
      <>
        المجموعة <Ltr>Set</Ltr>
      </>
    ),
    sub: (
      <>
        بلا تكرار <Ltr>{"{1, 2}"}</Ltr>
      </>
    ),
    col: "#059669",
    bg: "#ECFDF5",
  },
  {
    key: "catSpeed",
    icon: "zap",
    title: "فحص فوري",
    sub: (
      <>
        زمن ثابت <Ltr>O(1)</Ltr>
      </>
    ),
    col: "#7C3AED",
    bg: "#F5F3FF",
  },
];

const QUIZ_ITEM = {
  id: 1,
  q: "أي بنية بيانات نختارها لحذف الإيميلات المكررة تلقائياً في بايثون؟",
  opts: [
    {
      k: "أ",
      t: (
        <>
          القائمة <Ltr>List [ ]</Ltr>
        </>
      ),
    },
    {
      k: "ب",
      t: (
        <>
          المجموعة <Ltr>Set {"{ }"}</Ltr>
        </>
      ),
    },
    {
      k: "ج",
      t: (
        <>
          الصف الثابت <Ltr>Tuple ( )</Ltr>
        </>
      ),
    },
  ],
  correct: 1,
  takeaway: (
    <>
      المجموعة (<Ltr>Set</Ltr>) تحذف أي تكرار تلقائياً وتفحص العناصر بزمن ثابت <Ltr>O(1)</Ltr>.
    </>
  ),
};

const scene1Cues = fullCues.scenes?.scene1?.elements || {};
const scene2Cues = fullCues.scenes?.scene2?.elements || {};
const scene3Cues = fullCues.scenes?.scene3?.elements || {};
const quizIntroCues = fullCues.scenes?.quizIntro?.elements || {};

const CODE_LINES = [
  [
    { t: "orders", c: S.param },
    { t: " = ", c: S.plain },
    { t: "[1, 2, 2]", c: S.string },
    { t: "  # سجل الطلبات المرتّب", c: S.comment },
  ],
  [
    { t: "emails", c: S.param },
    { t: " = ", c: S.plain },
    { t: "set(raw_emails)", c: S.func },
    { t: "  # تنظيف الإيميلات المكررة", c: S.comment },
  ],
  [
    { t: "has_user", c: S.param },
    { t: " = ", c: S.plain },
    { t: '"a@b.com"', c: S.string },
    { t: " in ", c: S.keyword },
    { t: "emails", c: S.param },
    { t: "  # O(1)", c: S.comment },
  ],
];

function ListDupSvg({ frame, fps, accent, badgeBg }) {
  const values = ["1", "2", "2"];
  const boxCenters = [175, 310, 445];
  const scanStart = Math.round(4.5 * fps);
  const scanEnd = Math.round(8.5 * fps);
  const pointerX = interpolate(frame, [scanStart, scanEnd], [175, 445], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pointerOpacity = interpolate(frame, [scanStart - 6, scanStart], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const activeIdx =
    frame < scanStart
      ? -1
      : Math.min(
          2,
          Math.floor(
            interpolate(frame, [scanStart, scanEnd], [0, 2.99], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          )
        );

  return (
    <svg viewBox="0 0 600 140" width="100%" height={134} style={{ display: "block" }}>
      <rect x={1} y={1} width={598} height={138} rx={12} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <polygon
        points={`${pointerX},24 ${pointerX - 8},12 ${pointerX + 8},12`}
        fill={accent}
        opacity={pointerOpacity}
      />
      {values.map((val, idx) => {
        const cx = boxCenters[idx];
        const isActive = idx === activeIdx;
        const isDup = idx >= 1 && frame >= scanStart + 25;
        return (
          <g key={idx}>
            <rect
              x={cx - 55}
              y={32}
              width={110}
              height={56}
              rx={11}
              fill={isActive ? badgeBg : isDup ? "#FEF3C7" : "#FFFFFF"}
              stroke={isActive ? accent : isDup ? "#D97706" : "#CBD5E1"}
              strokeWidth={isActive ? 2.5 : 1.5}
            />
            <text
              x={cx}
              y={67}
              fontFamily={FONT_MONO}
              fontSize={22}
              fontWeight={700}
              fill={isActive ? accent : "#0F172A"}
              textAnchor="middle"
            >
              {val}
            </text>
            <text
              x={cx}
              y={114}
              fontFamily={FONT_MONO}
              fontSize={13}
              fontWeight={700}
              fill="#64748B"
              textAnchor="middle"
            >
              [{idx}]
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function SetDedupeSvg({ frame, fps, accent, badgeBg }) {
  const p1 = interpolate(frame, [Math.round(2.5 * fps), Math.round(5.5 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const p2 = interpolate(frame, [Math.round(5.5 * fps), Math.round(9.5 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dropOpacity = interpolate(frame, [Math.round(6.0 * fps), Math.round(10.5 * fps)], [1, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const o1Opacity = interpolate(frame, [Math.round(11.5 * fps), Math.round(12.5 * fps)], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg viewBox="0 0 600 150" width="100%" height={144} style={{ display: "block" }}>
      <rect x={1} y={1} width={598} height={148} rx={12} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <rect x={36} y={30} width={146} height={52} rx={10} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.8} />
      <text x={109} y={62} fontFamily={FONT_MONO} fontSize={17} fontWeight={700} fill="#0F172A" textAnchor="middle">
        [1, 2, 2]
      </text>

      <line x1={186} y1={56} x2={186 + 40 * p1} y2={56} stroke={accent} strokeWidth={3} strokeLinecap="round" opacity={p1 > 0.05 ? 1 : 0.2} />
      <polygon points="228,50 238,56 228,62" fill={accent} opacity={p1 > 0.85 ? 1 : 0.2} />

      <rect x={242} y={30} width={116} height={52} rx={10} fill="#FEF3C7" stroke="#D97706" strokeWidth={1.8} />
      <text x={300} y={62} fontFamily={FONT_MONO} fontSize={17} fontWeight={700} fill="#92400E" textAnchor="middle">
        set()
      </text>

      <line x1={362} y1={56} x2={362 + 36 * p2} y2={56} stroke={accent} strokeWidth={3} strokeLinecap="round" opacity={p2 > 0.05 ? 1 : 0.2} />
      <polygon points="400,50 410,56 400,62" fill={accent} opacity={p2 > 0.85 ? 1 : 0.2} />

      <rect x={414} y={30} width={150} height={52} rx={10} fill={badgeBg} stroke={accent} strokeWidth={2.2} />
      <text x={489} y={62} fontFamily={FONT_MONO} fontSize={18} fontWeight={700} fill="#065F46" textAnchor="middle">
        {"{1, 2}"}
      </text>

      <rect x={36} y={102} width={220} height={32} rx={8} fill="#FEE2E2" stroke="#DC2626" strokeWidth={1.5} opacity={dropOpacity} />
      <text x={146} y={122} fontFamily={FONT_MONO} fontSize={12.5} fontWeight={700} fill="#B91C1C" textAnchor="middle" opacity={dropOpacity}>
        dropped duplicate: 2
      </text>

      <rect x={402} y={102} width={162} height={32} rx={8} fill={badgeBg} stroke={accent} strokeWidth={1.5} opacity={o1Opacity} />
      <text x={483} y={122} fontFamily={FONT_MONO} fontSize={13} fontWeight={700} fill="#065F46" textAnchor="middle" opacity={o1Opacity}>
        {"2 in s → O(1)"}
      </text>
    </svg>
  );
}

function SpeedSvg({ frame, fps }) {
  const startF = Math.round(5.0 * fps);
  const endF = Math.round(8.5 * fps);
  const listW = interpolate(frame, [startF, endF], [14, 260], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const setW = interpolate(frame, [startF, Math.round(6.6 * fps)], [14, 46], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg viewBox="0 0 600 92" width="100%" height={88} style={{ display: "block" }}>
      <rect x={1} y={1} width={598} height={90} rx={12} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
      <text x={24} y={34} fontFamily={FONT_MONO} fontSize={13.5} fontWeight={700} fill="#B45309">
        List
      </text>
      <rect x={120} y={20} width={listW} height={18} rx={5} fill="#F59E0B" />
      <text x={120 + listW + 12} y={34} fontFamily={FONT_MONO} fontSize={12.5} fontWeight={700} fill="#B45309">
        O(n)
      </text>

      <text x={24} y={70} fontFamily={FONT_MONO} fontSize={13.5} fontWeight={700} fill="#047857">
        Set
      </text>
      <rect x={120} y={56} width={setW} height={18} rx={5} fill="#059669" />
      <text x={120 + setW + 12} y={70} fontFamily={FONT_MONO} fontSize={12.5} fontWeight={700} fill="#047857">
        O(1)
      </text>
    </svg>
  );
}

function Scene1({ from, duration }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cfg = getLessonCfg();
  const totalFrames = cfg.totalFrames;
  const totalSec = Math.round(cfg.totalDurationSec);
  const palette = getMoodPalette("concept_thinking");

  const headerState = getCueElementState(frame, fps, duration, scene1Cues.header || { enterSec: 0.0 }, {
    distance: 16,
    scaleFrom: 0.95,
    exitFrames: 11,
  });
  const listCardState = getCueElementState(frame, fps, duration, scene1Cues.listCard || { enterSec: 0.6 }, {
    distance: 18,
    scaleFrom: 0.94,
    exitFrames: 11,
  });
  const featureStates = getGroupCueStates(frame, fps, duration, scene1Cues.featureCards || [], {
    distance: 16,
    scaleFrom: 0.94,
    exitFrames: 11,
  });
  const summaryState = getCueElementState(frame, fps, duration, scene1Cues.summaryCallout || { enterSec: 8.5 }, {
    distance: 16,
    scaleFrom: 0.95,
    exitFrames: 11,
  });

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
              title="تحفظ العناصر بالترتيب وتسمح بالتكرار"
              subtitle={
                <>
                  الأرقام <Ltr>[1, 2, 2]</Ltr> تبقى الثلاثة كما هي بنفس الترتيب
                </>
              }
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
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <CueMotionBox state={listCardState} style={{ width: "100%" }}>
        <SurfaceCard dir="rtl" borderAccent={palette.accent} padding="12px 14px" style={{ direction: "rtl" }}>
          <div
            dir="rtl"
            style={{
              fontFamily: FONT_AR,
              fontSize: 13.5,
              fontWeight: 800,
              color: LIGHT_THEME.textSecondary,
              marginBottom: 8,
            }}
          >
            القائمة <Ltr>[1, 2, 2]</Ltr> — تحفظ العناصر بالترتيب
          </div>
          <ListDupSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, width: "100%" }}>
        {featureStates.map((st) => {
          const isOrdered = st.id === "ordered";
          return (
            <CueMotionBox key={st.id} state={st}>
              <SurfaceCard
                dir="rtl"
                padding="12px 13px"
                borderAccent={palette.accent}
                bg={palette.bgTint}
                style={{ direction: "rtl", height: "100%", boxSizing: "border-box" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <AnimatedSticker
                    name={isOrdered ? "target" : "linked_paperclips"}
                    size={24}
                    exitFrame={Math.max(12, duration - 11)}
                    loop={false}
                    style={{ flexShrink: 0 }}
                  />
                  <div style={{ fontFamily: FONT_AR, fontSize: 13, fontWeight: 800, color: LIGHT_THEME.textPrimary }}>
                    {isOrdered ? "تحفظ بالترتيب" : "تسمح بالتكرار"}
                  </div>
                </div>
                <div style={{ fontFamily: FONT_AR, fontSize: 12, color: LIGHT_THEME.textSecondary, lineHeight: 1.5 }}>
                  {isOrdered ? (
                    <>
                      فهرس <Ltr>[0]</Ltr> ثم <Ltr>[1]</Ltr> ثم <Ltr>[2]</Ltr>
                    </>
                  ) : (
                    <>
                      القيمة <Ltr>2</Ltr> تتكرر مرتين بلا حذف
                    </>
                  )}
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}
      </div>

      <CueCalloutBanner
        state={summaryState}
        icon="📌"
        title={
          <>
            تبقى الثلاثة كما هي: <Ltr>[1, 2, 2]</Ltr>
          </>
        }
        pill="ترتيب ثابت"
        accent={palette.accent}
        bg={palette.badgeBg}
      />
    </V3SceneShell>
  );
}

function Scene2({ from, duration }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cfg = getLessonCfg();
  const totalFrames = cfg.totalFrames;
  const totalSec = Math.round(cfg.totalDurationSec);
  const palette = getMoodPalette("aha_surprised");

  const headerState = getCueElementState(frame, fps, duration, scene2Cues.header || { enterSec: 0.0 }, {
    distance: 16,
    scaleFrom: 0.95,
    exitFrames: 11,
  });
  const setCardState = getCueElementState(frame, fps, duration, scene2Cues.setCard || { enterSec: 0.6 }, {
    distance: 18,
    scaleFrom: 0.94,
    exitFrames: 11,
  });
  const featureStates = getGroupCueStates(frame, fps, duration, scene2Cues.featureCards || [], {
    distance: 16,
    scaleFrom: 0.94,
    exitFrames: 11,
  });
  const summaryState = getCueElementState(frame, fps, duration, scene2Cues.summaryCallout || { enterSec: 12.5 }, {
    distance: 16,
    scaleFrom: 0.95,
    exitFrames: 11,
  });

  return (
    <V3SceneShell
      mood="aha_surprised"
      lessonLabel={LESSON_LABEL}
      sectionTitle="2 · المجموعة (Set)"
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
        <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 12, width: "100%" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <HeroHeader
              badge="PYTHON SET { }"
              title="تحذف أي تكرار تلقائياً"
              subtitle={
                <>
                  الأرقام <Ltr>[1, 2, 2]</Ltr> تصبح <Ltr>{"{1, 2}"}</Ltr> فقط بزمن ثابت <Ltr>O(1)</Ltr>
                </>
              }
              mood="aha_surprised"
              accent={palette.accent}
              badgeBg={palette.badgeBg}
            />
          </div>
          <AnimatedSticker
            name="sparkles"
            size={44}
            delay={4}
            exitFrame={Math.max(12, duration - 11)}
            loop={false}
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <CueMotionBox state={setCardState} style={{ width: "100%" }}>
        <SurfaceCard dir="rtl" borderAccent={palette.accent} padding="12px 14px" style={{ direction: "rtl" }}>
          <div
            dir="rtl"
            style={{
              fontFamily: FONT_AR,
              fontSize: 13.5,
              fontWeight: 800,
              color: LIGHT_THEME.textSecondary,
              marginBottom: 8,
            }}
          >
            المجموعة <Ltr>Set</Ltr> — حذف التكرار تلقائياً
          </div>
          <SetDedupeSvg frame={frame} fps={fps} accent={palette.accent} badgeBg={palette.badgeBg} />
        </SurfaceCard>
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, width: "100%" }}>
        {featureStates.map((st) => {
          const isDedupe = st.id === "dedupe";
          return (
            <CueMotionBox key={st.id} state={st}>
              <SurfaceCard
                dir="rtl"
                padding="12px 13px"
                borderAccent={palette.accent}
                bg={palette.bgTint}
                style={{ direction: "rtl", height: "100%", boxSizing: "border-box" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <AnimatedSticker
                    name={isDedupe ? "sparkles" : "zap"}
                    size={24}
                    exitFrame={Math.max(12, duration - 11)}
                    loop={false}
                    style={{ flexShrink: 0 }}
                  />
                  <div style={{ fontFamily: FONT_AR, fontSize: 13, fontWeight: 800, color: LIGHT_THEME.textPrimary }}>
                    {isDedupe ? "حذف التكرار تلقائياً" : "فحص وجود العنصر فوراً"}
                  </div>
                </div>
                <div style={{ fontFamily: FONT_AR, fontSize: 12, color: LIGHT_THEME.textSecondary, lineHeight: 1.5 }}>
                  {isDedupe ? (
                    <>
                      <Ltr>[1, 2, 2]</Ltr> تصبح <Ltr>{"{1, 2}"}</Ltr> فقط
                    </>
                  ) : (
                    <>
                      وصول مباشر بزمن ثابت <Ltr>O(1)</Ltr>
                    </>
                  )}
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}
      </div>

      <CueCalloutBanner
        state={summaryState}
        icon="⚡"
        title={
          <>
            حذف التكرار + فحص فوري: <Ltr>O(1)</Ltr>
          </>
        }
        pill="زمن ثابت"
        accent={palette.accent}
        bg={palette.badgeBg}
      />
    </V3SceneShell>
  );
}

function Scene3({ from, duration }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cfg = getLessonCfg();
  const totalFrames = cfg.totalFrames;
  const totalSec = Math.round(cfg.totalDurationSec);
  const palette = getMoodPalette("hook_excited");

  const headerState = getCueElementState(frame, fps, duration, scene3Cues.header || { enterSec: 0.0 }, {
    distance: 16,
    scaleFrom: 0.95,
    exitFrames: 11,
  });
  const codeCardState = getCueElementState(frame, fps, duration, scene3Cues.codeCard || { enterSec: 0.6 }, {
    distance: 18,
    scaleFrom: 0.94,
    exitFrames: 11,
  });
  const choiceStates = getGroupCueStates(frame, fps, duration, scene3Cues.choiceCards || [], {
    distance: 16,
    scaleFrom: 0.94,
    exitFrames: 11,
  });
  const speedBarState = getCueElementState(frame, fps, duration, scene3Cues.speedBar || { enterSec: 5.0 }, {
    distance: 16,
    scaleFrom: 0.95,
    exitFrames: 11,
  });
  const summaryState = getCueElementState(frame, fps, duration, scene3Cues.summaryCallout || { enterSec: 8.5 }, {
    distance: 16,
    scaleFrom: 0.95,
    exitFrames: 11,
  });

  const codeStartF = Math.round(0.6 * fps);
  const charsPerFrame = 2.5;
  const typedChars = Math.max(0, (frame - codeStartF) * charsPerFrame);
  const rawActiveLine = frame < Math.round(5.0 * fps) ? 0 : frame < Math.round(8.5 * fps) ? 1 : 2;
  const activeLine =
    rawActiveLine === 2 && typedChars < 135
      ? 1
      : rawActiveLine === 1 && typedChars < 95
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
        <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 12, width: "100%" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <HeroHeader
              badge="REAL PYTHON CODE"
              title="في الكود العملي: القائمة والمجموعة"
              subtitle="القائمة لسجل الطلبات المرتّب، والمجموعة لتنظيف الإيميلات المكررة"
              mood="hook_excited"
              accent={palette.accent}
              badgeBg={palette.badgeBg}
            />
          </div>
          <AnimatedSticker
            name="rocket"
            size={42}
            delay={4}
            exitFrame={Math.max(12, duration - 11)}
            loop={false}
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <CueMotionBox state={codeCardState} style={{ width: "100%" }}>
        <LiveCodePanel
          filename="clean.py"
          languageBadge="PYTHON 3"
          lines={CODE_LINES}
          charsPerFrame={charsPerFrame}
          startFrame={codeStartF}
          accent={palette.accent}
          activeLine={activeLine}
          fontSize={12}
        />
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, width: "100%" }}>
        {choiceStates.map((st) => {
          const isList = st.id === "useList";
          return (
            <CueMotionBox key={st.id} state={st}>
              <SurfaceCard
                dir="rtl"
                padding="10px 12px"
                borderAccent={palette.accent}
                bg={palette.bgTint}
                style={{ direction: "rtl", height: "100%", boxSizing: "border-box" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                  <AnimatedSticker
                    name={isList ? "books" : "check_mark"}
                    size={22}
                    exitFrame={Math.max(12, duration - 11)}
                    loop={false}
                    style={{ flexShrink: 0 }}
                  />
                  <div style={{ fontFamily: FONT_AR, fontSize: 12.5, fontWeight: 800, color: LIGHT_THEME.textPrimary }}>
                    {isList ? (
                      <>
                        القائمة <Ltr>List</Ltr>
                      </>
                    ) : (
                      <>
                        المجموعة <Ltr>Set</Ltr>
                      </>
                    )}
                  </div>
                </div>
                <div style={{ fontFamily: FONT_AR, fontSize: 11.8, color: LIGHT_THEME.textSecondary, lineHeight: 1.45 }}>
                  {isList ? "لسجل الطلبات المرتّب" : "لتنظيف الإيميلات المكررة"}
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}
      </div>

      <CueMotionBox state={speedBarState} style={{ width: "100%" }}>
        <SurfaceCard dir="rtl" borderAccent={palette.accent} padding="10px 14px" style={{ direction: "rtl" }}>
          <div
            dir="rtl"
            style={{
              fontFamily: FONT_AR,
              fontSize: 13,
              fontWeight: 800,
              color: LIGHT_THEME.textSecondary,
              marginBottom: 6,
            }}
          >
            سرعة فحص العنصر: <Ltr>List</Ltr> مقابل <Ltr>Set</Ltr>
          </div>
          <SpeedSvg frame={frame} fps={fps} />
        </SurfaceCard>
      </CueMotionBox>

      <CueCalloutBanner
        state={summaryState}
        icon="✨"
        title="بسطر واحد واضح وسريع"
        pill="كود نظيف"
        accent={palette.accent}
        bg={palette.badgeBg}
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
          title="اختبار سريع في أربع ثوانٍ"
          subtitle="لتثبيت الفرق بين القائمة والمجموعة!"
          badgeLabel="🎯 سؤال واحد لتثبيت الفرق"
          timerLabel="لديك عدّاد 4 ثوانٍ لاختيار الإجابة الصحيحة"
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

export const PySetVsList1MinLight = () => {
  const lesson = getLessonCfg();
  const sc = lesson.scenes || DEFAULT_TIMINGS.scenes;
  const totalFrames = lesson.totalFrames || DEFAULT_TIMINGS.totalFrames;
  const totalSec = lesson.totalDurationSec || DEFAULT_TIMINGS.totalDurationSec;
  const transitionFrames = lesson.transitionFrames || T;

  const s1 = getScene(sc, "scene1", 0, 358);
  const s2 = getScene(sc, "scene2", 358, 450);
  const s3 = getScene(sc, "scene3", 808, 349);
  const qz = sc.quiz || DEFAULT_TIMINGS.scenes.quiz;

  PySetVsList1MinLight.getDuration = () => totalSec;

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

PySetVsList1MinLight.getDuration = () => getLessonCfg().totalDurationSec || DEFAULT_TIMINGS.totalDurationSec;
PySetVsList1MinLight.width = W;
PySetVsList1MinLight.height = H;
PySetVsList1MinLight.fps = DEFAULT_TIMINGS.fps;

export default PySetVsList1MinLight;
