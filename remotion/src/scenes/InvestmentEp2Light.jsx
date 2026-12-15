import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import timings from "../timings.json";
import fullCues from "../cues/investment_ep2_full_cues.json";
import {
  ExplainerMusicLoop,
  LIGHT_THEME,
  Ltr,
  V3QuizIntroWrapper,
  V3QuizQuestionWrapper,
  getExplainerTransition,
  getScene,
} from "../lib";
import { Scene01MarketsOverview, Scene02MoneyVsCapital } from "./InvestmentEp2Part1";
import { Scene03SpotMarkets, Scene04FuturesVsOptions } from "./InvestmentEp2Part2";
import { Scene05MarketEfficiency, Scene06FourInfoLevels } from "./InvestmentEp2Part3";

const T = 10;
const W = 720;
const H = 900;
const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 2";
const TOTAL_SCENES = 7;

const DEFAULT_TIMINGS = {
  fps: 30,
  width: 720,
  height: 900,
  totalFrames: 19213,
  totalDurationSec: 640.43,
  scenes: {
    scene1: { from: 0, duration: 2558 },
    scene2: { from: 2558, duration: 2703 },
    scene3: { from: 5261, duration: 2906 },
    scene4: { from: 8167, duration: 2642 },
    scene5: { from: 10809, duration: 2724 },
    scene6: { from: 13533, duration: 2512 },
    quiz: {
      from: 16045,
      introFrames: 247,
      cdFrames: 120,
      questionCount: 5,
      q1Frames: 224,
      a1Frames: 219,
      q2Frames: 156,
      a2Frames: 319,
      q3Frames: 160,
      a3Frames: 250,
      q4Frames: 225,
      a4Frames: 245,
      q5Frames: 212,
      a5Frames: 311,
      duration: 3168,
    },
  },
  chunks: {
    part1: [0, 6403],
    part2: [6404, 12807],
    part3: [12808, 19212],
  },
  transitionFrames: 10,
};

const getLessonCfg = () => {
  const raw =
    timings.investment_ep2 ||
    (timings.fps === 30 &&
    timings.scenes?.quiz &&
    timings.scenes?.scene6 &&
    !timings.scenes?.scene7
      ? timings
      : DEFAULT_TIMINGS);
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
    key: "catTypes",
    icon: "hourglass",
    title: "الأسواق المالية",
    sub: "نقد ورأس مال",
    col: "#0284C7",
    bg: "#E0F2FE",
  },
  {
    key: "catContracts",
    icon: "balance_scale",
    title: "المستقبلية والخيارات",
    sub: "إلزام وحق",
    col: "#4F46E5",
    bg: "#E0E7FF",
  },
  {
    key: "catEfficiency",
    icon: "magnifying_glass",
    title: "كفاءة السوق",
    sub: "شروط وفاما",
    col: "#059669",
    bg: "#ECFDF5",
  },
];

const QUIZ_ITEMS = [
  {
    id: 1,
    q: "السؤال الأول، أذون الخزانة والأوراق التجارية تُتداول في أسواق النقد أم أسواق رأس المال؟",
    opts: [
      { k: "أ", t: "أسواق النقد (أقل من سنة)" },
      { k: "ب", t: "أسواق رأس المال" },
      { k: "ج", t: "أسواق الاحتكار" },
    ],
    correct: 0,
    takeaway:
      "الإجابة، تتداول في أسواق النقد لأن مدتها قصيرة الأجل وأقل من سنة واحدة.",
  },
  {
    id: 2,
    q: "السؤال الثاني، ما الفرق الجوهري بين السوق الأولي والسوق الثانوي؟",
    opts: [
      { k: "أ", t: "لا فرق بينهما" },
      { k: "ب", t: "الأولي لطرح جديد، والثانوي لتداول قائم" },
      { k: "ج", t: "الثانوي يمول الشركة" },
    ],
    correct: 1,
    takeaway:
      "الإجابة، السوق الأولي لطرح الأوراق الجديدة لأول مرة عند التأسيس أو التوسع، أما السوق الثانوي فلتداول الأوراق التي سبق إصدارها بين المستثمرين.",
  },
  {
    id: 3,
    q: "السؤال الثالث، ما الفرق الحاسم بين العقود المستقبلية وعقود الخيارات؟",
    opts: [
      { k: "أ", t: "كلاهما إلزامي" },
      { k: "ب", t: "المستقبلية إلزامية، والخيارات حق بلا إلزام" },
      { k: "ج", t: "الخيارات إلزامية" },
    ],
    correct: 1,
    takeaway:
      "الإجابة، العقود المستقبلية إلزامية للطرفين، أما عقود الخيارات فتمنح صاحبها الحق وليس الإلزام.",
  },
  {
    id: 4,
    q: "السؤال الرابع، هل يمكن لسوق يتحكم فيه مشترٍ واحد في الأسعار أن يكون سوقاً كفؤاً؟",
    opts: [
      { k: "أ", t: "صح، يكفي مشترٍ واحد" },
      { k: "ب", t: "خطأ، يشترط عدم تحكم أي طرف بالأسعار" },
      { k: "ج", t: "حسب القطاع" },
    ],
    correct: 1,
    takeaway:
      "الإجابة خطأ، لأن من شروط السوق الكفء عدم قدرة بائع واحد أو مشترٍ واحد على التحكم في الأسعار.",
  },
  {
    id: 5,
    q: "السؤال الخامس، خبر استقالة رئيس مجلس إدارة شركة يُصنف ضمن أي مستوى من المعلومات المؤثرة في السعر؟",
    opts: [
      { k: "أ", t: "معلومات الشركة المصدرة" },
      { k: "ب", t: "معلومات الاقتصاد الكلي" },
      { k: "ج", t: "الورقة المالية" },
    ],
    correct: 0,
    takeaway:
      "الإجابة، يصنف ضمن معلومات الشركة المصدرة. نلتقي في الحلقة الثالثة مع الأوراق المالية ومسائل أذون الخزانة وعقود الخيارات!",
  },
];

const quizIntroCues = fullCues.scenes?.quizIntro?.elements || {};

function SceneQuizBank({ cfg }) {
  const lesson = getLessonCfg();
  const totalFrames = lesson.totalFrames || DEFAULT_TIMINGS.totalFrames;
  const fps = lesson.fps || DEFAULT_TIMINGS.fps;
  const totalSec = Math.round(
    lesson.totalDurationSec || DEFAULT_TIMINGS.totalDurationSec,
  );
  const quizFrom = cfg.from || DEFAULT_TIMINGS.scenes.quiz.from;
  const introFrames = cfg.introFrames || DEFAULT_TIMINGS.scenes.quiz.introFrames;
  const cdFrames = cfg.cdFrames || DEFAULT_TIMINGS.scenes.quiz.cdFrames;
  const footerLabel = `مبادئ الاستثمار · الحلقة 2 · ${totalSec} ثانية`;

  const blocks = [];
  let cursor = introFrames;
  QUIZ_ITEMS.forEach((item) => {
    const qF =
      cfg[`q${item.id}Frames`] ||
      DEFAULT_TIMINGS.scenes.quiz[`q${item.id}Frames`];
    const aF =
      cfg[`a${item.id}Frames`] ||
      DEFAULT_TIMINGS.scenes.quiz[`a${item.id}Frames`];
    const dur = qF + cdFrames + aF;
    blocks.push({ item, start: cursor, dur, qF, aF });
    cursor += dur;
  });

  return (
    <AbsoluteFill
      style={{ backgroundColor: LIGHT_THEME.baseBg, direction: "rtl" }}
    >
      <Sequence from={0} durationInFrames={introFrames}>
        <V3QuizIntroWrapper
          introFrames={introFrames}
          quizFrom={quizFrom}
          totalFrames={totalFrames}
          fps={fps}
          lessonLabel={LESSON_LABEL}
          footerLabel={footerLabel}
          totalScenes={TOTAL_SCENES}
          sceneNum={7}
          sectionTitle="7 · اختبر نفسك — الفصل الثاني"
          badge="اختبار سريع · 5 أسئلة"
          title="اختبر فهمك في الفصل الثاني"
          subtitle="مع عداد أربع ثوانٍ لكل سؤال"
          badgeLabel="مراجعة الأسواق وكفاءة السوق"
          timerLabel="مع كل سؤال عداد 4 ثوانٍ لتختار إجابتك"
          readyLabel="استعد... لنبدأ بالسؤال الأول!"
          categories={QUIZ_CATEGORIES}
          cues={quizIntroCues}
        />
        <Audio src={staticFile("audio/quiz_intro.wav")} />
      </Sequence>

      {blocks.map((b) => (
        <Sequence key={b.item.id} from={b.start} durationInFrames={b.dur}>
          <V3QuizQuestionWrapper
            item={b.item}
            qFrames={b.qF}
            cdFrames={cdFrames}
            dur={b.dur}
            globalStart={quizFrom + b.start}
            totalFrames={totalFrames}
            fps={fps}
            totalQuestions={5}
            lessonLabel={LESSON_LABEL}
            footerLabel={footerLabel}
            totalScenes={TOTAL_SCENES}
            sceneNum={7}
            sectionTitle="7 · اختبر نفسك — الفصل الثاني"
            countdownSec={4}
          />
          <Sequence from={0} durationInFrames={b.qF}>
            <Audio src={staticFile(`audio/quiz_q${b.item.id}.wav`)} />
          </Sequence>
          <Sequence from={b.qF} durationInFrames={cdFrames}>
            <Audio src={staticFile("audio/countdown_4s.mp3")} volume={0.14} />
          </Sequence>
          <Sequence from={b.qF + cdFrames} durationInFrames={b.aF}>
            <Audio src={staticFile("audio/chime.mp3")} volume={0.18} />
            <Audio src={staticFile(`audio/quiz_a${b.item.id}.wav`)} />
          </Sequence>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}

export const InvestmentEp2Light = () => {
  const lesson = getLessonCfg();
  const sc = lesson.scenes || DEFAULT_TIMINGS.scenes;
  const totalFrames = lesson.totalFrames || DEFAULT_TIMINGS.totalFrames;
  const totalSec = Math.round(
    lesson.totalDurationSec || DEFAULT_TIMINGS.totalDurationSec,
  );
  const fps = lesson.fps || DEFAULT_TIMINGS.fps;
  const transitionFrames = lesson.transitionFrames || T;
  const footerLabel = `مبادئ الاستثمار · الحلقة 2 · ${totalSec} ثانية`;

  const s1 = getScene(sc, "scene1", 0, 2558);
  const s2 = getScene(sc, "scene2", 2558, 2703);
  const s3 = getScene(sc, "scene3", 5261, 2906);
  const s4 = getScene(sc, "scene4", 8167, 2642);
  const s5 = getScene(sc, "scene5", 10809, 2724);
  const s6 = getScene(sc, "scene6", 13533, 2512);
  const qz = sc.quiz || DEFAULT_TIMINGS.scenes.quiz;

  return (
    <AbsoluteFill
      style={{ backgroundColor: LIGHT_THEME.baseBg, direction: "rtl" }}
    >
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
          <Scene01MarketsOverview
            from={s1.from}
            duration={s1.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s2.duration + transitionFrames}>
          <Scene02MoneyVsCapital
            from={s2.from}
            duration={s2.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s3.duration + transitionFrames}>
          <Scene03SpotMarkets
            from={s3.from}
            duration={s3.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s4.duration + transitionFrames}>
          <Scene04FuturesVsOptions
            from={s4.from}
            duration={s4.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(3, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s5.duration + transitionFrames}>
          <Scene05MarketEfficiency
            from={s5.from}
            duration={s5.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(4, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s6.duration + transitionFrames}>
          <Scene06FourInfoLevels
            from={s6.from}
            duration={s6.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(5, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <SceneQuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

InvestmentEp2Light.getDuration = () =>
  DEFAULT_TIMINGS.totalFrames / DEFAULT_TIMINGS.fps;
InvestmentEp2Light.width = W;
InvestmentEp2Light.height = H;
InvestmentEp2Light.fps = DEFAULT_TIMINGS.fps;

export default InvestmentEp2Light;
