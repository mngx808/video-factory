import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import timings from "../timings.json";
import fullCues from "../cues/investment_ep4_full_cues.json";
import {
  ExplainerMusicLoop,
  LIGHT_THEME,
  Ltr,
  V3QuizIntroWrapper,
  V3QuizQuestionWrapper,
  getExplainerTransition,
  getScene,
} from "../lib";
import { Scene01StockReturnSources, Scene02PortfolioNoSplit } from "./InvestmentEp4Part1";
import { Scene03StockSplit, Scene04PreferredReturn } from "./InvestmentEp4Part2";
import { Scene05CommonSinglePeriod, Scene06CommonPerpetual } from "./InvestmentEp4Part3";
import { Scene07GordonModel, Scene08GordonTrapAndEgx } from "./InvestmentEp4Part4";

const T = 10;
const W = 720;
const H = 900;
const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 4";
const TOTAL_SCENES = 9;

const DEFAULT_TIMINGS = {
  fps: 30,
  width: 720,
  height: 900,
  totalFrames: 25129,
  totalDurationSec: 837.63,
  transitionFrames: 10,
  scenes: {
    scene1: { from: 0, duration: 2311 },
    scene2: { from: 2311, duration: 2756 },
    scene3: { from: 5067, duration: 3068 },
    scene4: { from: 8135, duration: 2883 },
    scene5: { from: 11018, duration: 2987 },
    scene6: { from: 14005, duration: 2434 },
    scene7: { from: 16439, duration: 2947 },
    scene8: { from: 19386, duration: 2450 },
    quiz: {
      from: 21836,
      introFrames: 244,
      cdFrames: 120,
      questionCount: 5,
      q1Frames: 242,
      a1Frames: 239,
      q2Frames: 244,
      a2Frames: 191,
      q3Frames: 297,
      a3Frames: 247,
      q4Frames: 173,
      a4Frames: 191,
      q5Frames: 251,
      a5Frames: 374,
      duration: 3293,
    },
  },
};

const getLessonCfg = () => {
  const raw =
    timings.investment_ep4 ||
    (timings.fps === 30 &&
    timings.scenes?.quiz &&
    timings.scenes?.scene8 &&
    !timings.scenes?.scene9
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
  { key: "catPortfolio", icon: "scissors", title: "المحفظة والتجزئة", sub: "ضرب الأسهم", col: "#0284C7", bg: "#E0F2FE" },
  { key: "catPreferred", icon: "balance_scale", title: "الممتاز والعادي", sub: "عائد ومخاطر", col: "#4F46E5", bg: "#E0E7FF" },
  { key: "catGordon", icon: "gold_medal", title: "نموذج جوردون", sub: "ك أكبر من ج والتريكة", col: "#059669", bg: "#ECFDF5" },
];

const QUIZ_ITEMS = [
  {
    id: 1,
    q: "السؤال الأول، إذا كنت تملك ألف سهم وأعلنت الشركة تجزئة أربعة مقابل واحد، كم يصبح عدد أسهمك؟",
    opts: [
      { k: "أ", t: <><Ltr>250</Ltr> سهماً</> },
      { k: "ب", t: <><Ltr>4,000</Ltr> سهم <Ltr>(1,000 × 4)</Ltr></> },
      { k: "ج", t: <><Ltr>1,004</Ltr> سهم</> },
    ],
    correct: 1,
    takeaway: "الإجابة، يصبح عدد الأسهم أربعة آلاف سهم لأننا نضرب الألف سهم في معامل التجزئة أربعة.",
  },
  {
    id: 2,
    q: "السؤال الثاني، عند ثبات التوزيع السنوي للسهم الممتاز وانخفاض سعره السوقي، ماذا يحدث لمعدل عائده؟",
    opts: [
      { k: "أ", t: <>يرتفع معدل العائد (علاقة عكسية)</> },
      { k: "ب", t: "ينخفض معدل العائد" },
      { k: "ج", t: "يبقى ثابتاً" },
    ],
    correct: 0,
    takeaway: "الإجابة، يرتفع معدل العائد بسبب العلاقة العكسية بين السعر السوقي والعائد.",
  },
  {
    id: 3,
    q: "السؤال الثالث، إذا اشتريت سهماً بمئة جنيه ووزع خمسة جنيهات وهبط سعره لاثنين وتسعين جنيهاً، كم يكون العائد؟",
    opts: [
      { k: "أ", t: <><Ltr>-3%</Ltr> توزيع <Ltr>5</Ltr> وخسارة <Ltr>8</Ltr></> },
      { k: "ب", t: <Ltr>+13%</Ltr> },
      { k: "ج", t: <Ltr>+5%</Ltr> },
    ],
    correct: 0,
    takeaway: "الإجابة، سالب ثلاثة في المئة لأن الخسارة الرأسمالية ثمانية جنيهات تفوق التوزيعات البالغة خمسة جنيهات.",
  },
  {
    id: 4,
    q: "السؤال الرابع، ما الشرط الرياضي الأساسي لتطبيق نموذج جوردون للنمو الثابت؟",
    opts: [
      { k: "أ", t: "معدل النمو أكبر من العائد" },
      { k: "ب", t: "العائد المطلوب أكبر من معدل النمو" },
      { k: "ج", t: "توزيعات صفرية" },
    ],
    correct: 1,
    takeaway: "الإجابة، أن يكون معدل العائد المطلوب أكبر من معدل النمو الثابت.",
  },
  {
    id: 5,
    q: "السؤال الخامس، إذا أعطاك في مسألة جوردون توزيعات هذا العام وليس العام القادم، ماذا تفعل؟",
    opts: [
      { k: "أ", t: <>نقسم <Ltr>D0</Ltr> مباشرة</> },
      { k: "ب", t: <>نضربه في (<Ltr>1 + g</Ltr>) أولاً للحصول على <Ltr>D1</Ltr></> },
      { k: "ج", t: "نطرح النمو" },
    ],
    correct: 1,
    takeaway: "الإجابة، نضرب توزيعات هذا العام في واحد زائد معدل النمو أولاً لنحصل على الربح المتوقع للعام القادم. نلتقي في الحلقة الخامسة عن تقييم السندات!",
  },
];

const quizIntroCues = fullCues.scenes?.quizIntro?.elements || {};

function SceneQuizBank({ cfg }) {
  const lesson = getLessonCfg();
  const totalFrames = lesson.totalFrames || DEFAULT_TIMINGS.totalFrames;
  const fps = lesson.fps || DEFAULT_TIMINGS.fps;
  const totalSec = Math.round(lesson.totalDurationSec || DEFAULT_TIMINGS.totalDurationSec);
  const quizFrom = cfg.from || DEFAULT_TIMINGS.scenes.quiz.from;
  const introFrames = cfg.introFrames || DEFAULT_TIMINGS.scenes.quiz.introFrames;
  const cdFrames = cfg.cdFrames || DEFAULT_TIMINGS.scenes.quiz.cdFrames;
  const footerLabel = `مبادئ الاستثمار · الحلقة 4 · ${totalSec} ثانية`;

  const blocks = [];
  let cursor = introFrames;
  QUIZ_ITEMS.forEach((item) => {
    const qF = cfg[`q${item.id}Frames`] || DEFAULT_TIMINGS.scenes.quiz[`q${item.id}Frames`];
    const aF = cfg[`a${item.id}Frames`] || DEFAULT_TIMINGS.scenes.quiz[`a${item.id}Frames`];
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
          sceneNum={9}
          sectionTitle="9 · اختبر نفسك — الفصل الرابع"
          badge="اختبار سريع · 5 أسئلة"
          title="اختبر فهمك في الفصل الرابع"
          subtitle="مع عداد أربع ثوانٍ لكل سؤال"
          badgeLabel="عوائد الأسهم وتجزئتها وجوردون"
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
            sceneNum={9}
            sectionTitle="9 · اختبر نفسك — الفصل الرابع"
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

export const InvestmentEp4Light = () => {
  const lesson = getLessonCfg();
  const sc = lesson.scenes || DEFAULT_TIMINGS.scenes;
  const totalFrames = lesson.totalFrames || DEFAULT_TIMINGS.totalFrames;
  const totalSec = Math.round(lesson.totalDurationSec || DEFAULT_TIMINGS.totalDurationSec);
  const fps = lesson.fps || DEFAULT_TIMINGS.fps;
  const transitionFrames = lesson.transitionFrames || T;
  const footerLabel = `مبادئ الاستثمار · الحلقة 4 · ${totalSec} ثانية`;

  const s1 = getScene(sc, "scene1", 0, 2311);
  const s2 = getScene(sc, "scene2", 2311, 2756);
  const s3 = getScene(sc, "scene3", 5067, 3068);
  const s4 = getScene(sc, "scene4", 8135, 2883);
  const s5 = getScene(sc, "scene5", 11018, 2987);
  const s6 = getScene(sc, "scene6", 14005, 2434);
  const s7 = getScene(sc, "scene7", 16439, 2947);
  const s8 = getScene(sc, "scene8", 19386, 2450);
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
          <Scene01StockReturnSources from={s1.from} duration={s1.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s2.duration + transitionFrames}>
          <Scene02PortfolioNoSplit from={s2.from} duration={s2.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s3.duration + transitionFrames}>
          <Scene03StockSplit from={s3.from} duration={s3.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s4.duration + transitionFrames}>
          <Scene04PreferredReturn from={s4.from} duration={s4.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(3, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s5.duration + transitionFrames}>
          <Scene05CommonSinglePeriod from={s5.from} duration={s5.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(4, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s6.duration + transitionFrames}>
          <Scene06CommonPerpetual from={s6.from} duration={s6.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(5, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s7.duration + transitionFrames}>
          <Scene07GordonModel from={s7.from} duration={s7.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(6, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s8.duration + transitionFrames}>
          <Scene08GordonTrapAndEgx from={s8.from} duration={s8.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(7, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <SceneQuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

InvestmentEp4Light.getDuration = () => DEFAULT_TIMINGS.totalFrames / DEFAULT_TIMINGS.fps;
InvestmentEp4Light.width = W;
InvestmentEp4Light.height = H;
InvestmentEp4Light.fps = DEFAULT_TIMINGS.fps;

export default InvestmentEp4Light;
