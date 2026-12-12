import React from "react";
import { AbsoluteFill, Sequence, staticFile, Audio, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import {
  AnimatedSticker,
  CalmBadge,
  CueCalloutBanner,
  CueMotionBox,
  ExplainerMusicLoop,
  FONT_AR,
  FONT_MONO,
  HeroHeader,
  LIGHT_THEME,
  LiveCodePanel,
  Ltr,
  MOOD_PALETTES,
  RichCompareDemoBeat,
  RichMiniTableBeat,
  RichStoryGridBeat,
  SurfaceCard,
  V3QuizIntroWrapper,
  V3QuizQuestionWrapper,
  V3SceneShell,
  getCueElementState,
  getExplainerTransition,
  getGroupCueStates,
  getScene,
} from "../lib";
import timings from "../timings.json";
import fullCues from "../cues/sql_keys_1min_full_cues.json";

const S = LIGHT_THEME.syntax;
const TOTAL_SCENES = 4;
const LESSON_LABEL = "قواعد البيانات · المفتاح الأساسي والأجنبي";
const FOOTER_LABEL = "Video Factory · V3 Gold Standard · SQL Keys in 60s (4:5)";

const getLessonCfg = () => timings.sql_keys_1min || timings;

const SceneShell = ({
  mood,
  sectionTitle,
  sceneNum,
  from,
  duration = 240,
  children,
  audioFile,
  enterSfx = "whoosh_soft",
}) => {
  const lesson = getLessonCfg();
  return (
    <V3SceneShell
      mood={mood}
      lessonLabel={LESSON_LABEL}
      sectionTitle={sectionTitle}
      footerLabel={FOOTER_LABEL}
      sceneNum={sceneNum}
      totalScenes={TOTAL_SCENES}
      from={from}
      duration={duration}
      totalFrames={lesson.totalFrames || 1890}
      fps={lesson.fps || 30}
      audioFile={audioFile}
      enterSfx={enterSfx}
    >
      {children}
    </V3SceneShell>
  );
};

// =========================================================================
// SCENE 01: PRIMARY KEY
// =========================================================================
const Scene01PrimaryKey = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene1.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, {
    distance: 16,
    exitFrames: 11,
  });
  const ruleStates = getGroupCueStates(frame, fps, duration, cues.ruleCards, {
    distance: 18,
    scaleFrom: 0.92,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout, {
    distance: 14,
    exitFrames: 11,
  });

  const palette = MOOD_PALETTES.hook_excited;
  const beat1End = 2.4;
  const beat2End = cues.ruleCards[0].enterSec - 0.25;

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle={<>المفتاح الأساسي <Ltr>PRIMARY KEY</Ltr></>}
      sceneNum={1}
      from={from}
      duration={duration}
      audioFile="audio/scene1.wav"
    >
      <CueMotionBox state={headerState}>
        <HeroHeader
          badge={<Ltr accent={palette.accent}>PRIMARY KEY</Ltr>}
          title="المفتاح الأساسي يضمن هوية فريدة لكل سجل"
          subtitle={
            <>
              يضمن <Ltr>PRIMARY KEY</Ltr> هوية فريدة في جدول <Ltr>users</Ltr> ولا يقبل قيمًا مكررة أو فارغة.
            </>
          }
          mood="hook_excited"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      {!ruleStates[0].isEntered && frame < 2.5 * fps && (
        <RichStoryGridBeat
          frame={frame}
          fps={fps}
          startSec={0.15}
          endSec={beat1End}
          headerSticker="lightbulb"
          headerTitle="لماذا نستخدم المفتاح الأساسي؟"
          headerSub="تحديد فريد لكل سجل في الجدول"
          accent={palette.accent}
          bg={palette.badgeBg}
          tiles={[
            {
              sticker: "locked",
              title: "معرف فريد",
              sub: "لا يتكرر بين السجلات",
              col: "#4F46E5",
              bg: "#FFFFFF",
              enterSec: 0.2,
            },
            {
              sticker: "zap",
              title: "سرعة البحث",
              sub: "فهرسة تلقائية للأداء",
              col: "#059669",
              bg: "#FFFFFF",
              enterSec: 1.1,
            },
          ]}
          footerIcon="check_mark"
          footerText="كل جدول يحتاج مفتاح أساسي واحد على الأقل"
          inline={true}
        />
      )}

      {!ruleStates[0].isEntered && frame >= 2.5 * fps && (
        <RichMiniTableBeat
          frame={frame}
          fps={fps}
          startSec={2.55}
          endSec={beat2End}
          title={<>جدول <Ltr>users</Ltr></>}
          badge={<Ltr accent={palette.accent}>id = PRIMARY KEY</Ltr>}
          accent={palette.accent}
          sticker="locked"
          headers={["#", "الاسم", "البريد الإلكتروني"]}
          rows={[
            [<Ltr>1</Ltr>, "أحمد", <Ltr>ahmed@example.com</Ltr>],
            [<Ltr>2</Ltr>, "سارة", <Ltr>sara@example.com</Ltr>],
            [<Ltr>3</Ltr>, "محمد", <Ltr>mohammed@example.com</Ltr>],
          ]}
          activeColIdx={0}
          activeRowIdx={-1}
          note={<>المعرف <Ltr>id</Ltr> فريد لكل مستخدم ولا يتكرر</>}
          dir="rtl"
          inline={true}
        />
      )}

      {ruleStates.map((state, i) => (
        <CueMotionBox
          key={i}
          state={state}
          style={{
            marginTop: 10,
            padding: 14,
            borderRadius: 12,
            border: `1.5px solid ${palette.accent}`,
            backgroundColor: palette.badgeBg,
            direction: "rtl",
          }}
        >
          <SurfaceCard
            borderAccent={palette.accent}
            bg="#FFFFFF"
            padding={12}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              direction: "rtl",
            }}
          >
            {i === 0 ? (
              <>
                <AnimatedSticker name="locked" size={30} />
                <span style={{ fontFamily: FONT_AR, fontSize: 13, color: "#0F172A" }}>
                  فريد لا يتكرر
                </span>
              </>
            ) : (
              <>
                <AnimatedSticker name="warning" size={30} />
                <span style={{ fontFamily: FONT_AR, fontSize: 13, color: "#0F172A" }}>
                  لا يقبل <Ltr>NULL</Ltr>
                </span>
              </>
            )}
          </SurfaceCard>
        </CueMotionBox>
      ))}

      <CueCalloutBanner
        state={calloutState}
        accent={palette.accent}
        bg={palette.badgeBg}
        title={
          <>
            المفتاح الأساسي هو "بصمة" كل سجل في الجدول.
          </>
        }
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 02: FOREIGN KEY
// =========================================================================
const Scene02ForeignKey = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene2.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, {
    distance: 16,
    exitFrames: 11,
  });
  const ruleStates = getGroupCueStates(frame, fps, duration, cues.ruleCards, {
    distance: 18,
    scaleFrom: 0.92,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout, {
    distance: 14,
    exitFrames: 11,
  });

  const palette = MOOD_PALETTES.concept_thinking;
  const compareEndSec = cues.ruleCards[0].enterSec - 0.25;

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle={<>المفتاح الأجنبي <Ltr>FOREIGN KEY</Ltr></>}
      sceneNum={2}
      from={from}
      duration={duration}
      audioFile="audio/scene2.wav"
    >
      <CueMotionBox state={headerState}>
        <HeroHeader
          badge={<Ltr accent={palette.accent}>FOREIGN KEY</Ltr>}
          title="المفتاح الأجنبي يربط الجداول معًا"
          subtitle={
            <>
              يربط <Ltr>FOREIGN KEY</Ltr> جدول <Ltr>orders</Ltr> بجدول الأب <Ltr>users</Ltr> عبر عمود <Ltr>user_id</Ltr>.
            </>
          }
          mood="concept_thinking"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      {!ruleStates[0].isEntered && frame < compareEndSec * fps && (
        <RichCompareDemoBeat
          frame={frame}
          fps={fps}
          startSec={0.15}
          endSec={compareEndSec}
          left={{
            sticker: "laptop",
            title: "جدول المستخدمين",
            body: <>المعرف الأساسي <Ltr>id</Ltr></>,
            accent: palette.accent,
            bg: palette.badgeBg,
          }}
          right={{
            sticker: "shopping_cart",
            title: "جدول الطلبات",
            body: <>المرجع <Ltr>user_id</Ltr></>,
            accent: palette.accent,
            bg: palette.badgeBg,
          }}
          bottomNote="كل طلب يعود لمستخدم واحد عبر المفتاح الأجنبي"
          bottomAccent={palette.accent}
          bottomSticker="linked_paperclips"
          inline={true}
        />
      )}

      {ruleStates.map((state, i) => (
        <CueMotionBox
          key={i}
          state={state}
          style={{
            marginTop: 10,
            padding: 14,
            borderRadius: 12,
            border: `1.5px solid ${palette.accent}`,
            backgroundColor: palette.badgeBg,
            direction: "rtl",
          }}
        >
          <SurfaceCard
            borderAccent={palette.accent}
            bg="#FFFFFF"
            padding={12}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              direction: "rtl",
            }}
          >
            {i === 0 ? (
              <>
                <AnimatedSticker name="chains" size={30} />
                <span style={{ fontFamily: FONT_AR, fontSize: 13, color: "#0F172A" }}>
                  مرجع مباشر للجدول الأب
                </span>
              </>
            ) : (
              <>
                <AnimatedSticker name="check_mark" size={30} />
                <span style={{ fontFamily: FONT_AR, fontSize: 13, color: "#0F172A" }}>
                  منع السجلات اليتيمة
                </span>
              </>
            )}
          </SurfaceCard>
        </CueMotionBox>
      ))}

      <CueCalloutBanner
        state={calloutState}
        accent={palette.accent}
        bg={palette.badgeBg}
        title={
          <>
            المفتاح الأجنبي يحمي سلامة البيانات بين الجداول المرتبطة.
          </>
        }
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 03: SQL CODE
// =========================================================================
const Scene03SqlCode = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene3.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, {
    distance: 16,
    exitFrames: 11,
  });
  const codeState = getCueElementState(frame, fps, duration, cues.codeCard, {
    distance: 18,
    scaleFrom: 0.94,
    exitFrames: 11,
  });
  const ruleStates = getGroupCueStates(frame, fps, duration, cues.ruleCards, {
    distance: 18,
    scaleFrom: 0.92,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout, {
    distance: 14,
    exitFrames: 11,
  });

  const palette = MOOD_PALETTES.aha_surprised;

  const codeLines = [
    [
      { t: "CREATE TABLE ", c: S.keyword },
      { t: "users", c: S.func },
      { t: " (", c: S.param },
    ],
    [
      { t: "  id ", c: S.param },
      { t: "INT PRIMARY KEY", c: S.keyword },
      { t: ",", c: S.param },
    ],
    [
      { t: "  name ", c: S.param },
      { t: "VARCHAR(100) ", c: S.string },
      { t: "NOT NULL", c: S.keyword },
    ],
    [
      { t: ");", c: S.param },
    ],
    [
      { t: "CREATE TABLE ", c: S.keyword },
      { t: "orders", c: S.func },
      { t: " (", c: S.param },
    ],
    [
      { t: "  order_id ", c: S.param },
      { t: "INT PRIMARY KEY", c: S.keyword },
      { t: ",", c: S.param },
    ],
    [
      { t: "  user_id ", c: S.param },
      { t: "INT", c: S.keyword },
      { t: ",", c: S.param },
    ],
    [
      { t: "  FOREIGN KEY ", c: S.keyword },
      { t: "(user_id) ", c: S.param },
      { t: "REFERENCES ", c: S.keyword },
      { t: "users(id)", c: S.func },
    ],
    [
      { t: ");", c: S.param },
    ],
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle={<>كتابة المفاتيح في <Ltr>SQL</Ltr></>}
      sceneNum={3}
      from={from}
      duration={duration}
      audioFile="audio/scene3.wav"
    >
      <CueMotionBox state={headerState}>
        <HeroHeader
          badge={<><Ltr accent={palette.accent}>SQL SCHEMA</Ltr></>}
          title={<>إنشاء الجداول والمفاتيح بـ <Ltr>SQL</Ltr></>}
          subtitle={
            <>
              يحدد <Ltr>PRIMARY KEY</Ltr> هوية الجدول، ويربط <Ltr>FOREIGN KEY</Ltr> الجداول معًا.
            </>
          }
          mood="aha_surprised"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      {codeState.isEntered && (
        <LiveCodePanel
          filename="schema.sql"
          languageBadge="SQL"
          lines={codeLines}
          charsPerFrame={2.2}
          startFrame={Math.round(cues.codeCard.enterSec * fps)}
          accent={palette.accent}
          activeLine={codeState.isEntered ? 7 : -1}
          fontSize={13}
        />
      )}

      {ruleStates.map((state, i) => (
        <CueMotionBox
          key={i}
          state={state}
          style={{
            marginTop: 10,
            padding: 14,
            borderRadius: 12,
            border: `1.5px solid ${palette.accent}`,
            backgroundColor: palette.badgeBg,
            direction: "rtl",
          }}
        >
          <SurfaceCard
            borderAccent={palette.accent}
            bg="#FFFFFF"
            padding={12}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              direction: "rtl",
            }}
          >
            {i === 0 ? (
              <>
                <AnimatedSticker name="sparkles" size={30} />
                <span style={{ fontFamily: FONT_AR, fontSize: 13, color: "#0F172A" }}>
                  هوية فريدة لكل سجل
                </span>
              </>
            ) : (
              <>
                <AnimatedSticker name="balance_scale" size={30} />
                <span style={{ fontFamily: FONT_AR, fontSize: 13, color: "#0F172A" }}>
                  ربط آمن بين الجداول
                </span>
              </>
            )}
          </SurfaceCard>
        </CueMotionBox>
      ))}

      <CueCalloutBanner
        state={calloutState}
        accent={palette.accent}
        bg={palette.badgeBg}
        title={
          <>
            <Ltr>SQL</Ltr> يجعل العلاقة بين الجداول واضحة وآمنة عبر المفاتيح.
          </>
        }
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 04: QUIZ BANK
// =========================================================================
const QUIZ_ITEM = {
  id: 1,
  q: (
    <>
      أي مفتاح نضعه في جدول <Ltr accent="#7C3AED">orders</Ltr> ليربط كل طلب بجدول{" "}
      <Ltr accent="#7C3AED">users</Ltr> ويمنع السجلات اليتيمة؟
    </>
  ),
  opts: [
    { k: "أ", t: <Ltr accent="#4F46E5">PRIMARY KEY</Ltr> },
    { k: "ب", t: <Ltr accent="#0284C7">FOREIGN KEY</Ltr> },
    { k: "ج", t: <Ltr accent="#059669">UNIQUE</Ltr> },
    { k: "د", t: <Ltr accent="#64748B">INDEX</Ltr> },
  ],
  correct: 1,
  takeaway: (
    <>
      المفتاح الأجنبي <Ltr accent="#065F46" bg="#FFFFFF">FOREIGN KEY</Ltr> يشير إلى{" "}
      <Ltr accent="#065F46" bg="#FFFFFF">PRIMARY KEY</Ltr> في جدول{" "}
      <Ltr accent="#065F46" bg="#FFFFFF">users</Ltr> ويحمي التكامل المرجعي.
    </>
  ),
};

const Scene04QuizBank = ({ cfg }) => {
  const lesson = getLessonCfg();
  const totalFrames = lesson.totalFrames || 1890;
  const fps = lesson.fps || 30;
  const introFrames = cfg.introFrames || 165;
  const cd = cfg.cdFrames || 120;
  const quizFrom = cfg.from || 1350;
  const q1F = cfg.q1Frames || 125;
  const a1F = cfg.a1Frames || 130;
  const qDur = q1F + cd + a1F;

  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={introFrames}>
        <V3QuizIntroWrapper
          introFrames={introFrames}
          quizFrom={quizFrom}
          totalFrames={totalFrames}
          fps={fps}
          lessonLabel={LESSON_LABEL}
          footerLabel={FOOTER_LABEL}
          totalScenes={TOTAL_SCENES}
          sceneNum={4}
          sectionTitle="اختبار سريع (4 ثوانٍ)"
          badge="اختبار الفهم السريع · 4 ثوانٍ"
          title="تحدّي الـ 60 ثانية: اختبر فهمك الآن"
          subtitle="سؤال عملي واحد لتثبيت فكرة المفاتيح الأساسية والأجنبية."
          cues={fullCues.scenes.quizIntro.elements}
          categories={[
            { key: "catPk", icon: "locked", title: "المفتاح الأساسي", sub: <Ltr>PRIMARY KEY</Ltr>, col: "#4F46E5", bg: "#EEF2FF" },
            { key: "catFk", icon: "chains", title: "المفتاح الأجنبي", sub: <Ltr>FOREIGN KEY</Ltr>, col: "#0284C7", bg: "#E0F2FE" },
            { key: "catSql", icon: "bar_chart", title: "إنشاء الجداول", sub: <Ltr>CREATE TABLE & REFERENCES</Ltr>, col: "#059669", bg: "#ECFDF5" },
          ]}
          badgeLabel="🎯 سؤال واحد سريع لتثبيت الفكرة"
          timerLabel="لديك عدّاد 4 ثوانٍ لاختيار الإجابة الصحيحة قبل الكشف"
          readyLabel="🚀 استعد... لنبدأ السؤال الآن!"
        />
        <Audio src={staticFile("audio/quiz_intro.wav")} />
      </Sequence>

      <Sequence from={introFrames} durationInFrames={qDur}>
        <V3QuizQuestionWrapper
          item={QUIZ_ITEM}
          qFrames={q1F}
          cdFrames={cd}
          dur={qDur}
          globalStart={quizFrom + introFrames}
          totalFrames={totalFrames}
          fps={fps}
          totalQuestions={1}
          lessonLabel={LESSON_LABEL}
          footerLabel={FOOTER_LABEL}
          totalScenes={TOTAL_SCENES}
          sceneNum={4}
          countdownSec={4}
        />
        <Sequence from={0} durationInFrames={q1F}>
          <Audio src={staticFile("audio/quiz_q1.wav")} />
        </Sequence>
        <Sequence from={q1F} durationInFrames={cd}>
          <Audio src={staticFile("audio/countdown_4s.mp3")} />
        </Sequence>
        <Sequence from={q1F + cd} durationInFrames={a1F}>
          <Audio src={staticFile("audio/chime.mp3")} volume={0.55} />
          <Audio src={staticFile("audio/quiz_a1.wav")} />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

// =========================================================================
// ROOT COMPOSITION (3 CONTENT SCENES + 1 QUIZ)
// =========================================================================
export const SqlKeys1MinLight = () => {
  const lesson = getLessonCfg();
  const sc = lesson.scenes || {};
  const T = 10;
  const s1 = getScene(sc, "scene1", 0, 450);
  const s2 = getScene(sc, "scene2", 450, 450);
  const s3 = getScene(sc, "scene3", 900, 450);
  const qz = sc.quiz || { from: 1350, duration: 540, introFrames: 165, cdFrames: 120, q1Frames: 125, a1Frames: 130 };

  return (
    <AbsoluteFill style={{ backgroundColor: LIGHT_THEME.baseBg }}>
      <ExplainerMusicLoop
        name="bg_explainer_calm"
        volume={0.075}
        fadeInFrames={30}
        fadeOutFrames={45}
        totalFrames={lesson.totalFrames || 1890}
        duckRanges={[{ from: qz.from, to: qz.from + qz.duration }]}
        duckFactor={0.65}
      />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={s1.duration + T}>
          <Scene01PrimaryKey from={s1.from} duration={s1.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, T)} />

        <TransitionSeries.Sequence durationInFrames={s2.duration + T}>
          <Scene02ForeignKey from={s2.from} duration={s2.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, T)} />

        <TransitionSeries.Sequence durationInFrames={s3.duration + T}>
          <Scene03SqlCode from={s3.from} duration={s3.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, T)} />

        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <Scene04QuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
