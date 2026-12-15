import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import timings from "../timings.json";
import fullCues from "../cues/investment_ep6_full_cues.json";
import {
  ExplainerMusicLoop,
  LIGHT_THEME,
  Ltr,
  V3QuizIntroWrapper,
  V3QuizQuestionWrapper,
  getExplainerTransition,
  getScene,
} from "../lib";
import { Scene01RiskTaxonomy, Scene02MgmtVsMarketRisk } from "./InvestmentEp6Part1";
import { Scene03InflationAndFisher, Scene04InflationWorked } from "./InvestmentEp6Part2";
import { Scene05InterestRateRisk, Scene06InterestRateWorked, Scene07FinalExamRecipe } from "./InvestmentEp6Part3";

const T = 10;
const W = 720;
const H = 900;
const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 6";
const TOTAL_SCENES = 8;

const DEFAULT_TIMINGS = {
  fps: 30,
  width: 720,
  height: 900,
  totalFrames: 21561,
  totalDurationSec: 718.7,
  transitionFrames: 10,
  scenes: {
    scene1: { from: 0, duration: 2175 },
    scene2: { from: 2175, duration: 2459 },
    scene3: { from: 4634, duration: 2587 },
    scene4: { from: 7221, duration: 2963 },
    scene5: { from: 10184, duration: 2364 },
    scene6: { from: 12548, duration: 3657 },
    scene7: { from: 16205, duration: 1962 },
    quiz: {
      from: 18167,
      introFrames: 264,
      cdFrames: 120,
      questionCount: 5,
      q1Frames: 168,
      a1Frames: 265,
      q2Frames: 284,
      a2Frames: 163,
      q3Frames: 322,
      a3Frames: 230,
      q4Frames: 204,
      a4Frames: 276,
      q5Frames: 253,
      a5Frames: 365,
      duration: 3394,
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
  { key: "catTaxonomy", icon: "locked", title: "أنواع المخاطر", sub: "إدارة وسوق", col: "#0284C7", bg: "#E0F2FE" },
  { key: "catInflation", icon: "money_wings", title: "فيشر والتضخم", sub: "دقيق وتقريبي", col: "#4F46E5", bg: "#E0E7FF" },
  { key: "catRates", icon: "crown", title: "الفائدة والروشتة", sub: "خصم وتفسير", col: "#059669", bg: "#ECFDF5" },
];

const QUIZ_ITEMS = [
  {
    id: 1,
    q: "السؤال الأول، ما هو النوع الوحيد من مخاطر الاستثمار الذي يمكن السيطرة عليه؟",
    opts: [
      { k: "أ", t: "مخاطر السوق" },
      { k: "ب", t: "مخاطر الإدارة (بالتنويع)" },
      { k: "ج", t: "مخاطر سعر الفائدة" },
    ],
    correct: 1,
    takeaway: "الإجابة، مخاطر الإدارة لأنها مخاطر غير منتظمة تخص شركة واحدة ويمكن علاجها بالتنويع.",
  },
  {
    id: 2,
    q: "السؤال الثاني، الاعتماد على مورد واحد ضخم أو تقادم المنتجات يُصنّفان ضمن أي نوع من المخاطر؟",
    opts: [
      { k: "أ", t: "مخاطر الإدارة غير المنتظمة" },
      { k: "ب", t: "مخاطر التضخم" },
      { k: "ج", t: "مخاطر السوق العامة" },
    ],
    correct: 0,
    takeaway: "الإجابة، ضمن مخاطر الإدارة غير المنتظمة والخاصة بالشركة.",
  },
  {
    id: 3,
    q: "السؤال الثالث، إذا كان العائد الظاهري خمسة عشر في المئة ومعدل التضخم خمسة في المئة، كم العائد الحقيقي الدقيق بمعادلة فيشر؟",
    opts: [
      { k: "أ", t: (<><Ltr>9.52%</Ltr> دقيق مقابل <Ltr>10%</Ltr> تقريبي</>) },
      { k: "ب", t: (<><Ltr>20%</Ltr></>) },
      { k: "ج", t: (<><Ltr>15%</Ltr></>) },
    ],
    correct: 0,
    takeaway: "الإجابة، تسعة فاصل اثنان وخمسون في المئة، بينما العائد التقريبي يساوي عشرة في المئة.",
  },
  {
    id: 4,
    q: "السؤال الرابع، ما هي الورقة المالية الأكثر تضرراً من ارتفاع أسعار الفائدة في السوق؟",
    opts: [
      { k: "أ", t: "الأسهم فقط" },
      { k: "ب", t: "السندات ذات العائد الثابت" },
      { k: "ج", t: "أذون الخزانة اليومية" },
    ],
    correct: 1,
    takeaway: "الإجابة، السندات ذات العائد الثابت لأن كوبونها لا يتغير فينخفض سعرها السوقي عند صعود الفائدة.",
  },
  {
    id: 5,
    q: "السؤال الخامس، ما هي الخطوة الرابعة الأخيرة التي يجب ألا تنساها بعد استخراج الرقم النهائي في الامتحان؟",
    opts: [
      { k: "أ", t: "إغلاق الورقة فوراً" },
      { k: "ب", t: "كتابة التفسير اللفظي لمعنى الرقم" },
      { k: "ج", t: "مسح القوانين" },
    ],
    correct: 1,
    takeaway: "الإجابة، كتابة التفسير اللفظي لمعنى النتيجة. ألف مبروك إتمام السلسلة الكاملة لمادة مبادئ الاستثمار، وبالتوفيق والتفوق في الامتحان!",
  },
];

const quizIntroCues = fullCues.scenes?.quizIntro?.elements || {};

function Scene08QuizBank({ cfg }) {
  const lesson = getLessonCfg();
  const totalFrames = lesson.totalFrames || DEFAULT_TIMINGS.totalFrames;
  const fps = lesson.fps || DEFAULT_TIMINGS.fps;
  const totalSec = Math.round(lesson.totalDurationSec || DEFAULT_TIMINGS.totalDurationSec);
  const quizFrom = cfg.from || DEFAULT_TIMINGS.scenes.quiz.from;
  const introFrames = cfg.introFrames || DEFAULT_TIMINGS.scenes.quiz.introFrames;
  const cdFrames = cfg.cdFrames || DEFAULT_TIMINGS.scenes.quiz.cdFrames;
  const footerLabel = `مبادئ الاستثمار · الحلقة 6 · ${totalSec} ثانية`;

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
          sectionTitle="8 · اختبر نفسك — الفصل السادس"
          badge="الاختبار الختامي · 5 أسئلة"
          title="اختبر فهمك في الفصل السادس والأخير"
          subtitle="مع عداد أربع ثوانٍ لكل سؤال"
          badgeLabel="المخاطر والتضخم والفائدة"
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
            sectionTitle="8 · اختبر نفسك — الفصل السادس"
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

export const InvestmentEp6Light = () => {
  const lesson = getLessonCfg();
  const sc = lesson.scenes || DEFAULT_TIMINGS.scenes;
  const totalFrames = lesson.totalFrames || DEFAULT_TIMINGS.totalFrames;
  const totalSec = Math.round(lesson.totalDurationSec || DEFAULT_TIMINGS.totalDurationSec);
  const fps = lesson.fps || DEFAULT_TIMINGS.fps;
  const transitionFrames = lesson.transitionFrames || T;
  const footerLabel = `مبادئ الاستثمار · الحلقة 6 · ${totalSec} ثانية`;

  const s1 = getScene(sc, "scene1", 0, 2175);
  const s2 = getScene(sc, "scene2", 2175, 2459);
  const s3 = getScene(sc, "scene3", 4634, 2587);
  const s4 = getScene(sc, "scene4", 7221, 2963);
  const s5 = getScene(sc, "scene5", 10184, 2364);
  const s6 = getScene(sc, "scene6", 12548, 3657);
  const s7 = getScene(sc, "scene7", 16205, 1962);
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
          <Scene01RiskTaxonomy from={s1.from} duration={s1.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s2.duration + transitionFrames}>
          <Scene02MgmtVsMarketRisk from={s2.from} duration={s2.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s3.duration + transitionFrames}>
          <Scene03InflationAndFisher from={s3.from} duration={s3.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s4.duration + transitionFrames}>
          <Scene04InflationWorked from={s4.from} duration={s4.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(3, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s5.duration + transitionFrames}>
          <Scene05InterestRateRisk from={s5.from} duration={s5.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(4, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s6.duration + transitionFrames}>
          <Scene06InterestRateWorked from={s6.from} duration={s6.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(5, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s7.duration + transitionFrames}>
          <Scene07FinalExamRecipe from={s7.from} duration={s7.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(6, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <Scene08QuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

InvestmentEp6Light.getDuration = () => DEFAULT_TIMINGS.totalFrames / DEFAULT_TIMINGS.fps;
InvestmentEp6Light.width = W;
InvestmentEp6Light.height = H;
InvestmentEp6Light.fps = DEFAULT_TIMINGS.fps;

export default InvestmentEp6Light;
