import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import timings from "../timings.json";
import fullCues from "../cues/py_list_vs_tuple_1min_full_cues.json";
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
  RichMiniTableBeat,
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

const S = LIGHT_THEME.syntax;
const TOTAL_SCENES = 4;
const LESSON_LABEL = "بايثون: القائمة ضد الصف الثابت · درس سريع";
const FOOTER_LABEL = "Video Factory · V3 Gold Standard · Python List vs Tuple (4:5)";
const getLessonCfg = () => timings.py_list_vs_tuple_1min || timings;

const SceneShell = ({ mood, sectionTitle, sceneNum, from, duration, children, audioFile, enterSfx = "whoosh_soft" }) => {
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
      totalFrames={lesson.totalFrames || 1865}
      fps={lesson.fps || 30}
      audioFile={audioFile}
      enterSfx={enterSfx}
    >
      {children}
    </V3SceneShell>
  );
};

const Scene01ListMutable = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sceneCues = fullCues.scenes?.scene1?.elements || {};
  const palette = getMoodPalette("hook_excited");

  const headerState = getCueElementState(frame, fps, duration, sceneCues.header || { enterSec: 0.0 }, { distance: 16, exitFrames: 11 });
  const featureStates = getGroupCueStates(frame, fps, duration, sceneCues.featureCards || [], { distance: 18, scaleFrom: 0.92, exitFrames: 11 });
  const summaryState = getCueElementState(frame, fps, duration, sceneCues.summaryCallout || { enterSec: 10.71 }, { distance: 14, exitFrames: 11 });

  return (
    <SceneShell mood="hook_excited" sectionTitle={<>القائمة القابلة للتعديل <Ltr>List</Ltr></>} sceneNum={1} from={from} duration={duration} audioFile="audio/scene1.wav">
      <CueMotionBox state={headerState}>
        <HeroHeader
          badge={<Ltr>PYTHON LIST [ ]</Ltr>}
          title={<>القائمة القابلة للتعديل <Ltr>List</Ltr></>}
          subtitle="تُكتب بأقواس مربعة وتقبل الإضافة والحذف والتعديل بحرية"
          mood="hook_excited"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      {!featureStates[0]?.isEntered && frame >= 1.15 * fps && (
        <RichMiniTableBeat
          frame={frame}
          fps={fps}
          startSec={1.22}
          endSec={3.94}
          title={<>عمليات القائمة <Ltr>List</Ltr></>}
          badge="قابلة للتعديل"
          accent={palette.accent}
          sticker="books"
          headers={["العملية", "الكود", "النتيجة"]}
          rows={[
            { cells: ["إضافة", <Ltr>items.append(x)</Ltr>, "عنصر جديد"], enterSec: 1.3 },
            { cells: ["حذف", <Ltr>items.remove(x)</Ltr>, "إزالة عنصر"], enterSec: 2.0 },
            { cells: ["تعديل", <Ltr>items[0] = y</Ltr>, "تغيير القيمة"], enterSec: 2.7 },
          ]}
          note="تقبل كل التغييرات أثناء تشغيل البرنامج"
          dir="rtl"
          inline
        />
      )}

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, width: "100%" }}>
        <CueMotionBox state={featureStates[0]}>
          <SurfaceCard dir="rtl" borderAccent={palette.accent} style={{ direction: "rtl", padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <AnimatedSticker name="books" size={30} delay={0} exitFrame={Math.max(12, duration - 11)} loop={false} />
              <span style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
                أقواس مربعة <Ltr>[ ]</Ltr>
              </span>
            </div>
            <div style={{ fontFamily: FONT_AR, fontSize: 12.4, color: LIGHT_THEME.textSecondary, lineHeight: 1.5 }}>
              تُكتب بأقواس مربعة وتحفظ العناصر بترتيب قابل للتغيير.
            </div>
          </SurfaceCard>
        </CueMotionBox>
        <CueMotionBox state={featureStates[1]}>
          <SurfaceCard dir="rtl" borderAccent={palette.accent} style={{ direction: "rtl", padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <AnimatedSticker name="gear" size={30} delay={0} exitFrame={Math.max(12, duration - 11)} loop={false} />
              <span style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
                تعديل حر أثناء التشغيل
              </span>
            </div>
            <div style={{ fontFamily: FONT_AR, fontSize: 12.4, color: LIGHT_THEME.textSecondary, lineHeight: 1.5 }}>
              تدعم الإضافة والحذف وتعديل أي عنصر في أي وقت.
            </div>
          </SurfaceCard>
        </CueMotionBox>
      </div>

      <CueCalloutBanner
        state={summaryState}
        icon="🛠️"
        title="القائمة مرنة وقابلة للتعديل طوال تشغيل البرنامج."
        pill={<Ltr>Mutable [ ]</Ltr>}
        accent={palette.accent}
        bg={palette.badgeBg}
      />
    </SceneShell>
  );
};

const Scene02TupleImmutable = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sceneCues = fullCues.scenes?.scene2?.elements || {};
  const palette = getMoodPalette("concept_thinking");

  const headerState = getCueElementState(frame, fps, duration, sceneCues.header || { enterSec: 0.0 }, { distance: 16, exitFrames: 11 });
  const tupleCardState = getCueElementState(frame, fps, duration, sceneCues.tupleCard || { enterSec: 1.22 }, { distance: 18, scaleFrom: 0.94, exitFrames: 11 });
  const featureStates = getGroupCueStates(frame, fps, duration, sceneCues.featureCards || [], { distance: 18, scaleFrom: 0.92, exitFrames: 11 });
  const summaryState = getCueElementState(frame, fps, duration, sceneCues.summaryCallout || { enterSec: 10.74 }, { distance: 14, exitFrames: 11 });

  return (
    <SceneShell mood="concept_thinking" sectionTitle={<>الصف الثابت <Ltr>Tuple</Ltr></>} sceneNum={2} from={from} duration={duration} audioFile="audio/scene2.wav">
      <CueMotionBox state={headerState}>
        <HeroHeader
          badge={<Ltr>PYTHON TUPLE ( )</Ltr>}
          title={<>الصف الثابت <Ltr>Tuple</Ltr></>}
          subtitle="يُكتب بأقواس دائرية ولا يقبل التعديل لحماية بياناتك الحساسة"
          mood="concept_thinking"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      <CueMotionBox state={tupleCardState}>
        <JsonKeyValueExplorer
          header="PYTHON TUPLE (IMMUTABLE)"
          statusBadge="READ-ONLY"
          rows={[
            { k: '"brackets"', v: '"( )"', desc: "أقواس دائرية" },
            { k: '"mutable"', v: '"False"', desc: "لا يقبل التعديل أبداً" },
            { k: '"memory"', v: '"أقل وأسرع"', desc: "حماية وأداء أعلى" },
          ]}
          activeIndex={tupleCardState.isHighlighted ? 1 : 0}
          extractedExpr="point = (30.04, 31.23)  # محمي من التغيير"
          accent={palette.accent}
        />
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, width: "100%" }}>
        <CueMotionBox state={featureStates[0]}>
          <SurfaceCard dir="rtl" borderAccent={palette.accent} style={{ direction: "rtl", padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <AnimatedSticker name="locked" size={30} delay={0} exitFrame={Math.max(12, duration - 11)} loop={false} />
              <span style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
                حماية ضد التعديل
              </span>
            </div>
            <div style={{ fontFamily: FONT_AR, fontSize: 12.4, color: LIGHT_THEME.textSecondary, lineHeight: 1.5 }}>
              لا يقبل التعديل أبداً فيحمي البيانات الحساسة من التغيير.
            </div>
          </SurfaceCard>
        </CueMotionBox>
        <CueMotionBox state={featureStates[1]}>
          <SurfaceCard dir="rtl" borderAccent={palette.accent} style={{ direction: "rtl", padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <AnimatedSticker name="zap" size={30} delay={0} exitFrame={Math.max(12, duration - 11)} loop={false} />
              <span style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
                ذاكرة أقل وقراءة أسرع
              </span>
            </div>
            <div style={{ fontFamily: FONT_AR, fontSize: 12.4, color: LIGHT_THEME.textSecondary, lineHeight: 1.5 }}>
              يشغل مساحة ذاكرة أقل ويقرأ بسرعة أعلى من القائمة.
            </div>
          </SurfaceCard>
        </CueMotionBox>
      </div>

      <CueCalloutBanner
        state={summaryState}
        icon="🔒"
        title="الصف الثابت يحمي بياناتك بذاكرة أقل وسرعة أعلى."
        pill={<Ltr>Immutable ( )</Ltr>}
        accent={palette.accent}
        bg={palette.badgeBg}
      />
    </SceneShell>
  );
};

const Scene03PracticalChoice = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sceneCues = fullCues.scenes?.scene3?.elements || {};
  const palette = getMoodPalette("aha_surprised");

  const headerState = getCueElementState(frame, fps, duration, sceneCues.header || { enterSec: 0.0 }, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, sceneCues.codeCard || { enterSec: 1.1 }, { distance: 18, scaleFrom: 0.94, exitFrames: 11 });
  const choiceStates = getGroupCueStates(frame, fps, duration, sceneCues.choiceCards || [], { distance: 18, scaleFrom: 0.92, exitFrames: 11 });
  const summaryState = getCueElementState(frame, fps, duration, sceneCues.summaryCallout || { enterSec: 9.72 }, { distance: 14, exitFrames: 11 });

  const codeLines = [
    [{ t: "# بيانات متغيرة: سلة المشتريات", c: S.comment }],
    [{ t: "cart = ", c: S.plain }, { t: '["كتاب", "قلم"]', c: S.string }, { t: "  # List", c: S.comment }],
    [{ t: "# قيم ثابتة: إحداثيات الخريطة وأيام الأسبوع", c: S.comment }],
    [{ t: "coords = ", c: S.plain }, { t: "(30.04, 31.23)", c: S.func }, { t: "  # Tuple", c: S.comment }],
  ];

  return (
    <SceneShell mood="aha_surprised" sectionTitle={<>متى تختار <Ltr>List</Ltr> أو <Ltr>Tuple</Ltr>؟</>} sceneNum={3} from={from} duration={duration} audioFile="audio/scene3.wav">
      <CueMotionBox state={headerState}>
        <HeroHeader
          badge={<Ltr>REAL PYTHON CODE</Ltr>}
          title={<>متى تختار <Ltr>List</Ltr> أو <Ltr>Tuple</Ltr>؟</>}
          subtitle="بيانات متغيرة في سلة المشتريات مقابل قيم ثابتة كإحداثيات الخريطة"
          mood="aha_surprised"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      <CueMotionBox state={codeState}>
        <LiveCodePanel
          filename="list_vs_tuple.py"
          languageBadge="PYTHON 3"
          lines={codeLines}
          charsPerFrame={2.2}
          startFrame={Math.round((sceneCues.codeCard?.enterSec || 1.1) * fps)}
          accent={palette.accent}
          activeLine={codeState.isHighlighted ? 3 : 1}
        />
      </CueMotionBox>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, width: "100%" }}>
        <CueMotionBox state={choiceStates[0]}>
          <SurfaceCard dir="rtl" borderAccent={palette.accent} style={{ direction: "rtl", padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <AnimatedSticker name="rocket" size={30} delay={0} exitFrame={Math.max(12, duration - 11)} loop={false} />
              <span style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
                اختر <Ltr>List</Ltr> للمتغير
              </span>
            </div>
            <div style={{ fontFamily: FONT_AR, fontSize: 12.4, color: LIGHT_THEME.textSecondary, lineHeight: 1.5 }}>
              مناسب لسلة المشتريات وأي قائمة تتغير عناصرها.
            </div>
          </SurfaceCard>
        </CueMotionBox>
        <CueMotionBox state={choiceStates[1]}>
          <SurfaceCard dir="rtl" borderAccent={palette.accent} style={{ direction: "rtl", padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <AnimatedSticker name="target" size={30} delay={0} exitFrame={Math.max(12, duration - 11)} loop={false} />
              <span style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
                اختر <Ltr>Tuple</Ltr> للثابت
              </span>
            </div>
            <div style={{ fontFamily: FONT_AR, fontSize: 12.4, color: LIGHT_THEME.textSecondary, lineHeight: 1.5 }}>
              مثالي لإحداثيات الخريطة وأيام الأسبوع بأمان تام.
            </div>
          </SurfaceCard>
        </CueMotionBox>
      </div>

      <CueCalloutBanner
        state={summaryState}
        icon="✅"
        title={<>متغيرة = <Ltr>List</Ltr> · ثابتة وآمنة = <Ltr>Tuple</Ltr>.</>}
        pill={<Ltr>Python 3</Ltr>}
        accent={palette.accent}
        bg={palette.badgeBg}
      />
    </SceneShell>
  );
};

const QUIZ_ITEM = {
  id: 1,
  q: <>أي بنية بيانات نختار لحفظ إحداثيات موقع جغرافي ثابت لا نريد تعديله بالخطأ؟</>,
  opts: [
    { k: "أ", t: <Ltr accent="#0284C7">List [ ]</Ltr> },
    { k: "ب", t: <Ltr accent="#059669">Tuple ( )</Ltr> },
    { k: "ج", t: <Ltr accent="#DC2626">Mutable Array</Ltr> },
    { k: "د", t: <Ltr accent="#64748B">Append List</Ltr> },
  ],
  correct: 1,
  takeaway: <>الصف الثابت <Ltr accent="#065F46" bg="#FFFFFF">Tuple</Ltr> غير قابل للتعديل وأخف على الذاكرة من <Ltr accent="#065F46" bg="#FFFFFF">List</Ltr>.</>,
};

const Scene04QuizBank = ({ cfg }) => {
  const lesson = getLessonCfg();
  const totalFrames = lesson.totalFrames || 1865;
  const fps = lesson.fps || 30;
  const quizFrom = cfg.from || 1113;
  const introFrames = cfg.introFrames || 189;
  const cdFrames = cfg.cdFrames || 120;
  const q1F = cfg.q1Frames || 215;
  const a1F = cfg.a1Frames || 228;
  const qDur = q1F + cdFrames + a1F;
  const quizIntroCues = fullCues.scenes?.quizIntro || {};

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
          title="اختبر معرفتك بـ List و Tuple"
          subtitle="اختر الإجابة الصحيحة في أربع ثوانٍ"
          badgeLabel="🎯 سؤال واحد سريع لتثبيت الفكرة"
          timerLabel="لديك عدّاد 4 ثوانٍ لاختيار الإجابة الصحيحة قبل الكشف"
          readyLabel="🚀 استعد... لنبدأ السؤال الآن!"
          cues={quizIntroCues.elements || {}}
          categories={[
            { key: "catList", icon: "books", title: <>القائمة <Ltr>List</Ltr></>, sub: "أقواس مربعة وتعديل حر", col: "#4F46E5", bg: "#EEF2FF" },
            { key: "catTuple", icon: "locked", title: <>الصف الثابت <Ltr>Tuple</Ltr></>, sub: "أقواس دائرية وحماية", col: "#0284C7", bg: "#E0F2FE" },
            { key: "catChoice", icon: "target", title: "الاختيار العملي", sub: "سلة مشتريات أم إحداثيات", col: "#059669", bg: "#ECFDF5" },
          ]}
        />
        <Audio src={staticFile("audio/quiz_intro.wav")} />
      </Sequence>

      <Sequence from={introFrames} durationInFrames={qDur}>
        <V3QuizQuestionWrapper
          item={QUIZ_ITEM}
          qFrames={q1F}
          cdFrames={cdFrames}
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
        <Sequence from={q1F} durationInFrames={cdFrames}>
          <Audio src={staticFile("audio/countdown_4s.mp3")} />
        </Sequence>
        <Sequence from={q1F + cdFrames} durationInFrames={a1F}>
          <Audio src={staticFile("audio/chime.mp3")} volume={0.55} />
          <Audio src={staticFile("audio/quiz_a1.wav")} />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

export const PyListVsTuple1MinLight = () => {
  const lesson = getLessonCfg();
  const sc = lesson.scenes || {};
  const totalFrames = lesson.totalFrames || 1865;
  const T = 10;

  const s1 = getScene(sc, "scene1", 0, 382);
  const s2 = getScene(sc, "scene2", 382, 383);
  const s3 = getScene(sc, "scene3", 765, 348);
  const qz = sc.quiz || { from: 1113, duration: 752, introFrames: 189, cdFrames: 120, q1Frames: 215, a1Frames: 228 };

  return (
    <AbsoluteFill style={{ backgroundColor: LIGHT_THEME.baseBg }}>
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
        <TransitionSeries.Sequence durationInFrames={s1.duration + T}>
          <Scene01ListMutable from={s1.from} duration={s1.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, T)} />
        <TransitionSeries.Sequence durationInFrames={s2.duration + T}>
          <Scene02TupleImmutable from={s2.from} duration={s2.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, T)} />
        <TransitionSeries.Sequence durationInFrames={s3.duration + T}>
          <Scene03PracticalChoice from={s3.from} duration={s3.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, T)} />
        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <Scene04QuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
