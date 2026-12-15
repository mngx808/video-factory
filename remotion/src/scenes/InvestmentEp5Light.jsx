import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import timings from "../timings.json";
import fullCues from "../cues/investment_ep5_full_cues.json";
import {
  ExplainerMusicLoop,
  LIGHT_THEME,
  Ltr,
  V3QuizIntroWrapper,
  V3QuizQuestionWrapper,
  getExplainerTransition,
  getScene,
} from "../lib";
import { Scene01BondFoundations, Scene02CurrentYield } from "./InvestmentEp5Part1";
import { Scene03YtmLogicAndSigns, Scene04YtmOppositeCases } from "./InvestmentEp5Part2";
import { Scene05YtmDoubleTrap, Scene06YtmSectionNov29, Scene07BondGoldenRules } from "./InvestmentEp5Part3";

const T = 10;
const W = 720;
const H = 900;
const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 5";
const TOTAL_SCENES = 8;

const DEFAULT_TIMINGS = {
  fps: 30,
  width: 720,
  height: 900,
  totalFrames: 23674,
  totalDurationSec: 789.13,
  transitionFrames: 10,
  scenes: {
    scene1: { from: 0, duration: 2495 },
    scene2: { from: 2495, duration: 3120 },
    scene3: { from: 5615, duration: 2728 },
    scene4: { from: 8343, duration: 3093 },
    scene5: { from: 11436, duration: 3523 },
    scene6: { from: 14959, duration: 3077 },
    scene7: { from: 18036, duration: 2100 },
    quiz: {
      from: 20136,
      introFrames: 251,
      cdFrames: 120,
      questionCount: 5,
      q1Frames: 307,
      a1Frames: 302,
      q2Frames: 256,
      a2Frames: 203,
      q3Frames: 290,
      a3Frames: 255,
      q4Frames: 329,
      a4Frames: 227,
      q5Frames: 194,
      a5Frames: 324,
      duration: 3538,
    },
  },
};

const getLessonCfg = () => {
  const raw =
    timings.fps === 30 &&
    timings.scenes?.quiz &&
    timings.scenes?.scene7 &&
    !timings.scenes?.scene8
      ? timings
      : DEFAULT_TIMINGS;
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
  { key: "catYield", icon: "chart_down", title: "العائد الجاري", sub: "اسمية وسوقية", col: "#0284C7", bg: "#E0F2FE" },
  { key: "catYtm", icon: "balance_scale", title: "العائد للاستحقاق", sub: "خصم وعلاوة", col: "#4F46E5", bg: "#E0E7FF" },
  { key: "catTraps", icon: "fire", title: "تريكات الفخين", sub: "زمن ووحدة", col: "#059669", bg: "#ECFDF5" },
];

const QUIZ_ITEMS = [
  {
    id: 1,
    q: "السؤال الأول، سند قيمته الاسمية ألف جنيه وفائدته عشرة في المئة وسعره السوقي ثمانمئة جنيه، كم قيمة الفائدة السنوية بالجنيه؟",
    opts: [
      { k: "أ", t: <><Ltr>100</Ltr> جنيه (من القيمة الاسمية)</> },
      { k: "ب", t: <><Ltr>80</Ltr> جنيهاً (من السوق)</> },
      { k: "ج", t: <><Ltr>180</Ltr> جنيهاً</> },
    ],
    correct: 0,
    takeaway: "الإجابة، مئة جنيه لأن الفائدة السنوية تُحسب دائماً من القيمة الاسمية ألف جنيه وليس من السعر السوقي.",
  },
  {
    id: 2,
    q: "السؤال الثاني، إذا ارتفع سعر السند في السوق مع ثبات فائدته السنوية، ماذا يحدث للعائد الجاري؟",
    opts: [
      { k: "أ", t: "يرتفع العائد الجاري" },
      { k: "ب", t: "ينخفض العائد الجاري (علاقة عكسية)" },
      { k: "ج", t: "لا يتأثر" },
    ],
    correct: 1,
    takeaway: "الإجابة، ينخفض العائد الجاري بسبب العلاقة العكسية بين السعر السوقي والعائد الجاري.",
  },
  {
    id: 3,
    q: "السؤال الثالث، سند عمره الكلي اثنتا عشرة سنة ومضى منه أربع سنوات، كم عدد السنوات المتبقية في قانون العائد حتى الاستحقاق؟",
    opts: [
      { k: "أ", t: <><Ltr>12</Ltr> سنة</> },
      { k: "ب", t: <><Ltr>8</Ltr> سنوات (<Ltr>12 − 4</Ltr>)</> },
      { k: "ج", t: <><Ltr>4</Ltr> سنوات</> },
    ],
    correct: 1,
    takeaway: "الإجابة، ثماني سنوات لأننا نطرح السنوات المنقضية أربعاً من العمر الكلي اثنتي عشرة سنة.",
  },
  {
    id: 4,
    q: "السؤال الرابع، إذا اشترى المستثمر السند بسعر مئتين وثلاثين جنيهاً وقيمته الاسمية مئتا جنيه، هل نجمع أم نطرح متوسط الفرق؟",
    opts: [
      { k: "أ", t: "نطرحه (خسارة رأسمالية: الاسمية أصغر من السوقية)" },
      { k: "ب", t: "نجمعه" },
      { k: "ج", t: "نهمله" },
    ],
    correct: 0,
    takeaway: "الإجابة، نطرحه لأنه يمثل خسارة رأسمالية حيث القيمة الاسمية أقل من القيمة السوقية.",
  },
  {
    id: 5,
    q: "السؤال الخامس، كيف نحسب متوسط الاستثمار في مقام قانون العائد حتى الاستحقاق؟",
    opts: [
      { k: "أ", t: "الاسمية − السوقية" },
      { k: "ب", t: <>(الاسمية + السوقية) ÷ <Ltr>2</Ltr></> },
      { k: "ج", t: <>الاسمية × <Ltr>2</Ltr></> },
    ],
    correct: 1,
    takeaway: "الإجابة، نجمع القيمة الاسمية زائد القيمة السوقية ثم نقسم الناتج على اثنين. نلتقي في الحلقة السادسة والأخيرة عن مخاطر الاستثمار!",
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
  const footerLabel = `مبادئ الاستثمار · الحلقة 5 · ${totalSec} ثانية`;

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
          sceneNum={8}
          sectionTitle="8 · اختبر نفسك — الفصل الخامس"
          badge="اختبار سريع · 5 أسئلة"
          title="اختبر فهمك في تقييم السندات"
          subtitle="مع عداد أربع ثوانٍ لكل سؤال"
          badgeLabel="الجاري والاستحقاق والفخين"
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
            sceneNum={8}
            sectionTitle="8 · اختبر نفسك — الفصل الخامس"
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

export const InvestmentEp5Light = () => {
  const lesson = getLessonCfg();
  const sc = lesson.scenes || DEFAULT_TIMINGS.scenes;
  const totalFrames = lesson.totalFrames || DEFAULT_TIMINGS.totalFrames;
  const totalSec = Math.round(lesson.totalDurationSec || DEFAULT_TIMINGS.totalDurationSec);
  const fps = lesson.fps || DEFAULT_TIMINGS.fps;
  const transitionFrames = lesson.transitionFrames || T;
  const footerLabel = `مبادئ الاستثمار · الحلقة 5 · ${totalSec} ثانية`;

  const s1 = getScene(sc, "scene1", 0, 2495);
  const s2 = getScene(sc, "scene2", 2495, 3120);
  const s3 = getScene(sc, "scene3", 5615, 2728);
  const s4 = getScene(sc, "scene4", 8343, 3093);
  const s5 = getScene(sc, "scene5", 11436, 3523);
  const s6 = getScene(sc, "scene6", 14959, 3077);
  const s7 = getScene(sc, "scene7", 18036, 2100);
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
          <Scene01BondFoundations from={s1.from} duration={s1.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s2.duration + transitionFrames}>
          <Scene02CurrentYield from={s2.from} duration={s2.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s3.duration + transitionFrames}>
          <Scene03YtmLogicAndSigns from={s3.from} duration={s3.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s4.duration + transitionFrames}>
          <Scene04YtmOppositeCases from={s4.from} duration={s4.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(3, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s5.duration + transitionFrames}>
          <Scene05YtmDoubleTrap from={s5.from} duration={s5.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(4, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s6.duration + transitionFrames}>
          <Scene06YtmSectionNov29 from={s6.from} duration={s6.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(5, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s7.duration + transitionFrames}>
          <Scene07BondGoldenRules from={s7.from} duration={s7.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(6, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <SceneQuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

InvestmentEp5Light.getDuration = () => DEFAULT_TIMINGS.totalFrames / DEFAULT_TIMINGS.fps;
InvestmentEp5Light.width = W;
InvestmentEp5Light.height = H;
InvestmentEp5Light.fps = DEFAULT_TIMINGS.fps;

export default InvestmentEp5Light;
