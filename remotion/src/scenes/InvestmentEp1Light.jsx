import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import timings from "../timings.json";
import fullCues from "../cues/investment_ep1_full_cues.json";
import {
  ExplainerMusicLoop,
  LIGHT_THEME,
  Ltr,
  V3QuizIntroWrapper,
  V3QuizQuestionWrapper,
  getExplainerTransition,
  getScene,
} from "../lib";
import { Scene01CourseIntro, Scene02IncomeSurplus } from "./InvestmentEp1Part1";
import { Scene03SavingVsInvesting, Scene04DecisionRule } from "./InvestmentEp1Part2";
import { Scene05FinancialVsPhysical } from "./InvestmentEp1Part3";

const T = 10;
const W = 720;
const H = 900;
const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 1";
const TOTAL_SCENES = 6;

const DEFAULT_TIMINGS = {
  fps: 30,
  width: 720,
  height: 900,
  totalFrames: 17019,
  totalDurationSec: 567.3,
  transitionFrames: 10,
  scenes: {
    scene1: { from: 0, duration: 2343 },
    scene2: { from: 2343, duration: 3443 },
    scene3: { from: 5786, duration: 3132 },
    scene4: { from: 8918, duration: 2300 },
    scene5: { from: 11218, duration: 2819 },
    quiz: {
      from: 14037,
      introFrames: 266,
      cdFrames: 120,
      questionCount: 5,
      q1Frames: 170,
      a1Frames: 341,
      q2Frames: 194,
      a2Frames: 292,
      q3Frames: 148,
      a3Frames: 175,
      q4Frames: 187,
      a4Frames: 116,
      q5Frames: 164,
      a5Frames: 329,
      duration: 2982,
    },
  },
  chunks: {
    part1: [0, 5672],
    part2: [5673, 11345],
    part3: [11346, 17018],
  },
};

const getLessonCfg = () => {
  const raw =
    timings.investment_ep1 ||
    (timings.fps === 30 &&
    timings.scenes?.quiz &&
    timings.scenes?.scene5 &&
    !timings.scenes?.scene6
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
    key: "catIncome",
    icon: "coin",
    title: "الدخل والاستهلاك",
    sub: "فائض ومعادلات",
    col: "#0284C7",
    bg: "#E0F2FE",
  },
  {
    key: "catSaveInv",
    icon: "chart_up",
    title: "الادخار والاستثمار",
    sub: "المدة والمخاطر",
    col: "#4F46E5",
    bg: "#E0E7FF",
  },
  {
    key: "catAssets",
    icon: "scissors",
    title: "الأصول المالية",
    sub: "المزايا الأربع",
    col: "#059669",
    bg: "#ECFDF5",
  },
];

const QUIZ_ITEMS = [
  {
    id: 1,
    q: "السؤال الأول، هل يزداد الاستهلاك دائماً بنفس سرعة زيادة الدخل؟",
    opts: [
      { k: "أ", t: "صح دائماً" },
      { k: "ب", t: "خطأ، يهدأ عند الدخل المرتفع" },
      { k: "ج", t: "يبقى ثابتاً تماماً" },
    ],
    correct: 1,
    takeaway:
      "الإجابة خطأ، العلاقة طردية لكن الاستهلاك لا يزيد بنفس سرعة زيادة الدخل، وعند الدخل المرتفع يقل معدل الاستهلاك ويزيد الادخار.",
  },
  {
    id: 2,
    q: "السؤال الثاني، ما هي المدة الزمنية المعتادة للادخار مقارنة بالاستثمار؟",
    opts: [
      { k: "أ", t: <>الادخار أقل من <Ltr>3</Ltr> سنوات والاستثمار أكثر</> },
      { k: "ب", t: <>الادخار أكثر من <Ltr>10</Ltr> سنوات</> },
      { k: "ج", t: "كلاهما قصير الأجل" },
    ],
    correct: 0,
    takeaway:
      "الإجابة، الادخار قصير الأجل من ثلاث شهور إلى ثلاث سنوات، أما الاستثمار فغالباً أكثر من ثلاث سنوات.",
  },
  {
    id: 3,
    q: "السؤال الثالث، ما هي المعادلة الصحيحة لحساب فائض الدخل؟",
    opts: [
      { k: "أ", t: "الدخل + النفقات" },
      { k: "ب", t: "الدخل − إجمالي النفقات والالتزامات" },
      { k: "ج", t: "النفقات ÷ الدخل" },
    ],
    correct: 1,
    takeaway:
      "الإجابة، فائض الدخل يساوي الدخل ناقص إجمالي النفقات والالتزامات.",
  },
  {
    id: 4,
    q: "السؤال الرابع، أيهما أعلى في السيولة وأقل في المخاطر، الادخار أم الاستثمار؟",
    opts: [
      { k: "أ", t: "الاستثمار" },
      { k: "ب", t: "الادخار أعلى سيولة وأقل مخاطرة" },
      { k: "ج", t: "متساويان تماماً" },
    ],
    correct: 1,
    takeaway: "الإجابة، الادخار أعلى سيولة وأقل مخاطرة.",
  },
  {
    id: 5,
    q: "السؤال الخامس، اذكر ميزتين للأصول المالية مقارنة بالأصول المادية.",
    opts: [
      { k: "أ", t: "بطء البيع وصعوبة التجزئة" },
      { k: "ب", t: "سهولة التجزئة وسرعة السيولة في البيع" },
      { k: "ج", t: "عدم توفر المعلومات" },
    ],
    correct: 1,
    takeaway:
      "الإجابة، سهولة التجزئة وسرعة السيولة في البيع، بالإضافة لقصر فترة الاحتفاظ ووفرة المعلومات. نلتقي في الحلقة الثانية عن الأسواق المالية وكفاءتها!",
  },
];

const quizIntroCues = fullCues.scenes?.quizIntro?.elements || {};

function Scene06QuizBank({ cfg }) {
  const lesson = getLessonCfg();
  const totalFrames = lesson.totalFrames || DEFAULT_TIMINGS.totalFrames;
  const fps = lesson.fps || DEFAULT_TIMINGS.fps;
  const totalSec = Math.round(
    lesson.totalDurationSec || DEFAULT_TIMINGS.totalDurationSec,
  );
  const quizFrom = cfg.from || DEFAULT_TIMINGS.scenes.quiz.from;
  const introFrames = cfg.introFrames || DEFAULT_TIMINGS.scenes.quiz.introFrames;
  const cdFrames = cfg.cdFrames || DEFAULT_TIMINGS.scenes.quiz.cdFrames;
  const footerLabel = `مبادئ الاستثمار · الحلقة 1 · ${totalSec} ثانية`;

  const blocks = [];
  let cursor = introFrames;
  QUIZ_ITEMS.forEach((item) => {
    const qF =
      cfg[`q${item.id}Frames`] || DEFAULT_TIMINGS.scenes.quiz[`q${item.id}Frames`];
    const aF =
      cfg[`a${item.id}Frames`] || DEFAULT_TIMINGS.scenes.quiz[`a${item.id}Frames`];
    const dur = qF + cdFrames + aF;
    blocks.push({ item, start: cursor, dur, qF, aF });
    cursor += dur;
  });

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
          sceneNum={6}
          sectionTitle="6 · اختبر نفسك — الفصل الأول"
          badge="اختبار سريع · 5 أسئلة"
          title="اختبر فهمك في الفصل الأول"
          subtitle="مع عداد أربع ثوانٍ لكل سؤال"
          badgeLabel="مراجعة تفاعلية للحلقة الأولى"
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
            sceneNum={6}
            sectionTitle="6 · اختبر نفسك — الفصل الأول"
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

export const InvestmentEp1Light = () => {
  const lesson = getLessonCfg();
  const sc = lesson.scenes || DEFAULT_TIMINGS.scenes;
  const totalFrames = lesson.totalFrames || DEFAULT_TIMINGS.totalFrames;
  const totalSec = Math.round(
    lesson.totalDurationSec || DEFAULT_TIMINGS.totalDurationSec,
  );
  const fps = lesson.fps || DEFAULT_TIMINGS.fps;
  const transitionFrames = lesson.transitionFrames || T;
  const footerLabel = `مبادئ الاستثمار · الحلقة 1 · ${totalSec} ثانية`;

  const s1 = getScene(sc, "scene1", 0, 2343);
  const s2 = getScene(sc, "scene2", 2343, 3443);
  const s3 = getScene(sc, "scene3", 5786, 3132);
  const s4 = getScene(sc, "scene4", 8918, 2300);
  const s5 = getScene(sc, "scene5", 11218, 2819);
  const qz = sc.quiz || DEFAULT_TIMINGS.scenes.quiz;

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
          <Scene01CourseIntro
            from={s1.from}
            duration={s1.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s2.duration + transitionFrames}>
          <Scene02IncomeSurplus
            from={s2.from}
            duration={s2.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s3.duration + transitionFrames}>
          <Scene03SavingVsInvesting
            from={s3.from}
            duration={s3.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s4.duration + transitionFrames}>
          <Scene04DecisionRule
            from={s4.from}
            duration={s4.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(3, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s5.duration + transitionFrames}>
          <Scene05FinancialVsPhysical
            from={s5.from}
            duration={s5.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(4, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <Scene06QuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

InvestmentEp1Light.getDuration = () => DEFAULT_TIMINGS.totalFrames / DEFAULT_TIMINGS.fps;
InvestmentEp1Light.width = W;
InvestmentEp1Light.height = H;
InvestmentEp1Light.fps = DEFAULT_TIMINGS.fps;

export default InvestmentEp1Light;
