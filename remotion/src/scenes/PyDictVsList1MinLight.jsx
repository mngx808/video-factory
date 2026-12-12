import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import timings from "../timings.json";
import fullCues from "../cues/py_dict_vs_list_1min_full_cues.json";
import {
  AnimatedSticker,
  CalmBadge,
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
const LESSON_LABEL = "بايثون: القائمة ضد القاموس · درس سريع";
const FOOTER_LABEL = "Video Factory · V3 Gold Standard · Python Dict vs List (4:5)";
const getLessonCfg = () => timings.py_dict_vs_list_1min || timings;

const SceneShell = ({ mood, sectionTitle, sceneNum, from, duration = 440, children, audioFile, enterSfx = "whoosh_soft" }) => {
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
      totalFrames={lesson.totalFrames || 1860}
      fps={lesson.fps || 30}
      audioFile={audioFile}
      enterSfx={enterSfx}
    >
      {children}
    </V3SceneShell>
  );
};

const Scene01ListOverview = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = getMoodPalette("hook_excited");
  const cues = fullCues.scenes.scene1.elements;
  const headerState = getCueElementState(frame, fps, duration, cues.header, {
    distance: 16,
    exitFrames: 11,
  });
  const featureStates = getGroupCueStates(frame, fps, duration, cues.featureCards, {
    distance: 18,
    scaleFrom: 0.92,
    exitFrames: 11,
  });
  const summaryState = getCueElementState(frame, fps, duration, cues.summaryCallout, {
    distance: 14,
    exitFrames: 11,
  });

  return (
    <SceneShell mood="hook_excited" sectionTitle="القائمة في بايثون" sceneNum={1} from={from} duration={duration} audioFile="audio/scene1.wav">
      <CueMotionBox state={headerState}>
        <HeroHeader
          badge={<Ltr>PYTHON LIST [0, 1, 2]</Ltr>}
          title={<>القائمة في بايثون <Ltr>List</Ltr></>}
          subtitle={<>عناصر مرتبة يمكن الوصول إليها بالفهرس، لكن البحث بالاسم يستغرق وقتاً أطول.</>}
          mood="hook_excited"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      {!featureStates[0].isEntered && frame >= 1.35 * fps && (
        <RichMiniTableBeat
          frame={frame}
          fps={fps}
          startSec={1.4}
          endSec={4.25}
          title={<>قائمة الأسماء <Ltr>names</Ltr></>}
          badge="ترتيب متسلسل"
          accent={palette.accent}
          sticker="books"
          headers={["الفهرس", "القيمة", "البحث"]}
          rows={[
            { cells: [<Ltr>[0]</Ltr>, "أحمد", "خطوة 1"], enterSec: 1.5 },
            { cells: [<Ltr>[1]</Ltr>, "سارة", "خطوة 2"], enterSec: 2.1 },
            { cells: [<Ltr>[2]</Ltr>, "عمر", "خطوة 3"], enterSec: 2.7 },
          ]}
          activeColIdx={0}
          note={<>البحث بالاسم يفحص العناصر واحداً تلو الآخر</>}
          dir="rtl"
          inline={true}
        />
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, width: "100%", marginTop: 12 }}>
        {featureStates.map((state, i) => (
          <CueMotionBox key={i} state={state}>
            <SurfaceCard dir="rtl" borderAccent={palette.accent} style={{ padding: 14, display: "flex", flexDirection: "column", gap: 8, direction: "rtl" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <AnimatedSticker name={i === 0 ? "target" : "magnifying_glass"} size={30} loop={false} />
                <div style={{ fontSize: 13.5, fontWeight: 700, color: LIGHT_THEME.textPrimary, fontFamily: FONT_AR }}>
                  {i === 0 ? <>وصول سريع بالفهرس</> : <>بحث خطي <Ltr>O(n)</Ltr></>}
                </div>
              </div>
              <div style={{ fontSize: 12.2, color: LIGHT_THEME.textSecondary, lineHeight: 1.5, fontFamily: FONT_AR }}>
                {i === 0 ? (
                  <>يقرأ <Ltr>names[0]</Ltr> فوراً ويحافظ على ترتيب الإدخال.</>
                ) : (
                  <>يفحص آلاف الأسماء واحداً تلو الآخر حتى يجد المطلوب.</>
                )}
              </div>
            </SurfaceCard>
          </CueMotionBox>
        ))}
      </div>

      <CueMotionBox state={summaryState}>
        <CueCalloutBanner
          icon="📌"
          title="القائمة مثالية للترتيب، لكنها بطيئة عند البحث بالاسم."
          pill={<Ltr>O(n)</Ltr>}
          accent={palette.accent}
          bg={palette.badgeBg}
        />
      </CueMotionBox>
    </SceneShell>
  );
};

const Scene02DictHashTable = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes.scene2.elements;
  const headerState = getCueElementState(frame, fps, duration, cues.header, {
    distance: 16,
    exitFrames: 11,
  });
  const dictState = getCueElementState(frame, fps, duration, cues.dictCard, {
    distance: 18,
    scaleFrom: 0.94,
    exitFrames: 11,
  });
  const featureStates = getGroupCueStates(frame, fps, duration, cues.featureCards, {
    distance: 18,
    scaleFrom: 0.92,
    exitFrames: 11,
  });
  const summaryState = getCueElementState(frame, fps, duration, cues.summaryCallout, {
    distance: 14,
    exitFrames: 11,
  });

  return (
    <SceneShell mood="concept_thinking" sectionTitle="القاموس في بايثون" sceneNum={2} from={from} duration={duration} audioFile="audio/scene2.wav">
      <CueMotionBox state={headerState}>
        <HeroHeader
          badge={<Ltr>{"PYTHON DICT {k: v}"}</Ltr>}
          title={<>القاموس في بايثون <Ltr>Dictionary</Ltr></>}
          subtitle={<>أزواج مفتاح وقيمة تتيح الوصول المباشر عبر <Ltr>Hash Table</Ltr>.</>}
          mood="concept_thinking"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      <CueMotionBox state={dictState}>
        <JsonKeyValueExplorer
          header={<Ltr>PYTHON DICT (HASH TABLE)</Ltr>}
          statusBadge={<Ltr>O(1) LOOKUP</Ltr>}
          rows={[
            { k: '"أحمد"', v: '"0501112233"', desc: "وصول مباشر" },
            { k: '"سارة"', v: '"0554448899"', desc: "جدول تجزئة" },
            { k: '"عمر"', v: '"0597771122"', desc: "مفتاح فريد" },
          ]}
          activeIndex={dictState.isHighlighted ? 1 : 0}
          extractedExpr={<Ltr>{'phones["سارة"]  # -> "0554448899"'}</Ltr>}
          accent={palette.accent}
        />
      </CueMotionBox>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, width: "100%", marginTop: 12 }}>
        {featureStates.map((state, i) => (
          <CueMotionBox key={i} state={state}>
            <SurfaceCard dir="rtl" borderAccent={palette.accent} style={{ padding: 14, display: "flex", flexDirection: "column", gap: 8, direction: "rtl" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <AnimatedSticker name={i === 0 ? "gear" : "zap"} size={30} loop={false} />
                <div style={{ fontSize: 13.5, fontWeight: 700, color: LIGHT_THEME.textPrimary, fontFamily: FONT_AR }}>
                  {i === 0 ? "أزواج مفتاح وقيمة" : <>سرعة ثابتة <Ltr>O(1)</Ltr></>}
                </div>
              </div>
              <div style={{ fontSize: 12.2, color: LIGHT_THEME.textSecondary, lineHeight: 1.5, fontFamily: FONT_AR }}>
                {i === 0 ? (
                  <>يستخدم <Ltr>{"{key: value}"}</Ltr> دون تخمين الفهرس الرقمي.</>
                ) : (
                  <>يصل مباشرة عبر <Ltr>Hash Table</Ltr> حتى مع مليون سجل.</>
                )}
              </div>
            </SurfaceCard>
          </CueMotionBox>
        ))}
      </div>

      <CueMotionBox state={summaryState}>
        <CueCalloutBanner
          icon="⚡"
          title="مفتاح واحد يوصلك للقيمة فوراً بزمن ثابت."
          pill={<Ltr>O(1)</Ltr>}
          accent={palette.accent}
          bg={palette.badgeBg}
        />
      </CueMotionBox>
    </SceneShell>
  );
};

const Scene03PythonCodeCompare = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = getMoodPalette("aha_surprised");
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
  const choiceStates = getGroupCueStates(frame, fps, duration, cues.choiceCards, {
    distance: 18,
    scaleFrom: 0.92,
    exitFrames: 11,
  });
  const summaryState = getCueElementState(frame, fps, duration, cues.summaryCallout, {
    distance: 14,
    exitFrames: 11,
  });

  const codeLines = [
    [{ t: "# القائمة للترتيب والتكرار", c: S.comment }],
    [
      { t: "tasks = ", c: S.plain },
      { t: '["كود", "اختبار", "نشر"]', c: S.string },
    ],
    [{ t: "# القاموس للبحث السريع بالمفتاح", c: S.comment }],
    [
      { t: "phone = ", c: S.plain },
      { t: "users", c: S.func },
      { t: "[", c: S.plain },
      { t: '"سارة"', c: S.string },
      { t: "]  # O(1)", c: S.comment },
    ],
  ];

  return (
    <SceneShell mood="aha_surprised" sectionTitle="متى تختار كل بنية؟" sceneNum={3} from={from} duration={duration} audioFile="audio/scene3.wav">
      <CueMotionBox state={headerState}>
        <HeroHeader
          badge={<Ltr>REAL PYTHON CODE</Ltr>}
          title={<>متى تختار كل بنية؟</>}
          subtitle={<>المهام المرتبة مقابل البحث السريع بالمستخدم.</>}
          mood="aha_surprised"
          accent={palette.accent}
          badgeBg={palette.badgeBg}
        />
      </CueMotionBox>

      <CueMotionBox state={codeState}>
        <LiveCodePanel
          filename="dict_vs_list.py"
          languageBadge="PYTHON 3"
          lines={codeLines}
          charsPerFrame={2.2}
          startFrame={Math.round(cues.codeCard.enterSec * fps)}
          accent={palette.accent}
          activeLine={codeState.isHighlighted ? 3 : 1}
        />
      </CueMotionBox>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, width: "100%", marginTop: 12 }}>
        {choiceStates.map((state, i) => (
          <CueMotionBox key={i} state={state}>
            <SurfaceCard dir="rtl" borderAccent={palette.accent} style={{ padding: 14, display: "flex", flexDirection: "column", gap: 8, direction: "rtl" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <AnimatedSticker name={i === 0 ? "books" : "rocket"} size={30} loop={false} />
                <div style={{ fontSize: 13.5, fontWeight: 700, color: LIGHT_THEME.textPrimary, fontFamily: FONT_AR }}>
                  {i === 0 ? <>متى نختار <Ltr>List</Ltr>؟</> : <>متى نختار <Ltr>Dict</Ltr>؟</>}
                </div>
              </div>
              <div style={{ fontSize: 12.2, color: LIGHT_THEME.textSecondary, lineHeight: 1.5, fontFamily: FONT_AR }}>
                {i === 0 ? (
                  <>
                    الترتيب مهم · السماح بالتكرار · المرور على كل العناصر.
                  </>
                ) : (
                  <>
                    البحث بالاسم أو <Ltr>ID</Ltr> · سرعة <Ltr>O(1)</Ltr> فورية · مفاتيح فريدة.
                  </>
                )}
              </div>
            </SurfaceCard>
          </CueMotionBox>
        ))}
      </div>

      <CueMotionBox state={summaryState}>
        <CueCalloutBanner
          icon="✅"
          title={<>الترتيب = <Ltr>List</Ltr> · البحث السريع = <Ltr>Dictionary</Ltr>.</>}
          pill={<Ltr>Python 3</Ltr>}
          accent={palette.accent}
          bg={palette.badgeBg}
        />
      </CueMotionBox>
    </SceneShell>
  );
};

const QUIZ_ITEM = {
  id: 1,
  q: <>أي بنية بيانات في بايثون نختارها للبحث الفوري عن رقم هاتف عميل باسمه وسط <Ltr accent="#7C3AED">1,000,000</Ltr> سجل؟</>,
  opts: [
    { k: "أ", t: <Ltr accent="#0284C7">List (list)</Ltr> },
    { k: "ب", t: <Ltr accent="#059669">Dictionary (dict)</Ltr> },
    { k: "ج", t: <Ltr accent="#DC2626">Tuple (tuple)</Ltr> },
    { k: "د", t: <Ltr accent="#64748B">Linear Loop O(n)</Ltr> },
  ],
  correct: 1,
  takeaway: <>القاموس <Ltr accent="#065F46" bg="#FFFFFF">Dictionary</Ltr> يستخدم <Ltr accent="#065F46" bg="#FFFFFF">Hash Table</Ltr> للوصول الفوري بزمن ثابت <Ltr accent="#065F46" bg="#FFFFFF">O(1)</Ltr>.</>,
};

const Scene04QuizBank = ({ cfg }) => {
  const lesson = getLessonCfg();
  const totalFrames = lesson.totalFrames || 1860;
  const fps = lesson.fps || 30;
  const quizFrom = cfg.from || 1320;
  const introFrames = cfg.introFrames || 175;
  const cdFrames = cfg.cdFrames || 120;
  const q1F = cfg.q1Frames || 120;
  const a1F = cfg.a1Frames || 125;
  const qDur = q1F + cdFrames + a1F;
  const cues = fullCues.scenes.quizIntro.elements;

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
          subtitle="سؤال عملي واحد لتثبيت الفرق بين القائمة والقاموس."
          badgeLabel="🎯 سؤال واحد سريع لتثبيت الفكرة"
          timerLabel="لديك عدّاد 4 ثوانٍ لاختيار الإجابة الصحيحة قبل الكشف"
          readyLabel="🚀 استعد... لنبدأ السؤال الآن!"
          cues={cues}
          categories={[
            { key: "catList", icon: "books", title: <>القائمة <Ltr>List</Ltr></>, sub: <>ترتيب وفهرسة <Ltr>O(n)</Ltr></>, col: "#4F46E5", bg: "#EEF2FF" },
            { key: "catDict", icon: "gear", title: <>القاموس <Ltr>Dict</Ltr></>, sub: <>مفتاح وقيمة <Ltr>O(1)</Ltr></>, col: "#0284C7", bg: "#E0F2FE" },
            { key: "catSpeed", icon: "zap", title: "اختيار البنية", sub: "أداء الكود العملي", col: "#059669", bg: "#ECFDF5" },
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

export const PyDictVsList1MinLight = () => {
  const lesson = getLessonCfg();
  const sc = lesson.scenes || {};
  const T = 10;
  const s1 = getScene(sc, "scene1", 0, 440);
  const s2 = getScene(sc, "scene2", 440, 440);
  const s3 = getScene(sc, "scene3", 880, 440);
  const qz = sc.quiz || { from: 1320, duration: 540, introFrames: 175, cdFrames: 120, q1Frames: 120, a1Frames: 125 };
  const totalFrames = lesson.totalFrames || 1860;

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
          <Scene01ListOverview from={s1.from} duration={s1.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, T)} />
        <TransitionSeries.Sequence durationInFrames={s2.duration + T}>
          <Scene02DictHashTable from={s2.from} duration={s2.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, T)} />
        <TransitionSeries.Sequence durationInFrames={s3.duration + T}>
          <Scene03PythonCodeCompare from={s3.from} duration={s3.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, T)} />
        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <Scene04QuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
