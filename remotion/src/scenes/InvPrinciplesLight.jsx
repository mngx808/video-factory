import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import timings from "../timings.json";
import fullCues from "../cues/investment_principles_full_cues.json";
import {
  ExplainerMusicLoop,
  LIGHT_THEME,
  Ltr,
  V3QuizIntroWrapper,
  V3QuizQuestionWrapper,
  getExplainerTransition,
  getScene,
} from "../lib";
import { Scene01Roadmap, Scene02IncomeFlow, Scene03AssetsCompare } from "./InvPrinciplesPart1";
import { Scene04MarketsTree, Scene05TreasuryBills, Scene06SecuritiesGauge } from "./InvPrinciplesPart2";
import { Scene07OptionsDecision, Scene08StocksGordon } from "./InvPrinciplesPart3";
import { Scene09BondsYtm, Scene10InvestmentRisks } from "./InvPrinciplesPart4";

const T = 10;
const W = 720;
const H = 900;
const LESSON_LABEL = "مبادئ الاستثمار";
const TOTAL_SCENES = 11;

const DEFAULT_TIMINGS = {
  fps: 30,
  width: 720,
  height: 900,
  totalFrames: 17827,
  totalDurationSec: 594.23,
  transitionFrames: 10,
  scenes: {
    scene1: { from: 0, duration: 734 },
    scene2: { from: 734, duration: 1365 },
    scene3: { from: 2099, duration: 549 },
    scene4: { from: 2648, duration: 1800 },
    scene5: { from: 4448, duration: 1619 },
    scene6: { from: 6067, duration: 1639 },
    scene7: { from: 7706, duration: 1478 },
    scene8: { from: 9184, duration: 1998 },
    scene9: { from: 11182, duration: 1557 },
    scene10: { from: 12739, duration: 2004 },
    quiz: {
      from: 14743,
      introFrames: 286,
      cdFrames: 120,
      questionCount: 5,
      q1Frames: 108,
      a1Frames: 204,
      q2Frames: 240,
      a2Frames: 220,
      q3Frames: 227,
      a3Frames: 178,
      q4Frames: 263,
      a4Frames: 170,
      q5Frames: 344,
      a5Frames: 244,
      duration: 3084,
    },
  },
};

const getLessonCfg = () => {
  const raw = timings.investment_principles || timings || DEFAULT_TIMINGS;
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
    key: "catTbill",
    icon: "coin",
    title: "أذون والسندات",
    sub: "خصم وعوائد",
    col: "#059669",
    bg: "#ECFDF5",
  },
  {
    key: "catSplit",
    icon: "scissors",
    title: "الأسهم والتجزئة",
    sub: "مضاعفة وتقييم",
    col: "#4F46E5",
    bg: "#E0E7FF",
  },
  {
    key: "catBonds",
    icon: "balance_scale",
    title: "عقود الخيارات",
    sub: "قرارات عملية",
    col: "#7C3AED",
    bg: "#F5F3FF",
  },
];

const QUIZ_ITEMS = [
  {
    id: 1,
    q: "كيف تُباع أذون الخزانة؟",
    opts: [
      { k: "أ", t: "بفائدة دورية ثابتة" },
      { k: "ب", t: "بخصم من قيمتها الاسمية" },
      { k: "ج", t: "بعلاوة إصدار" },
    ],
    correct: 1,
    takeaway: "تُباع بخصم من قيمتها الاسمية ولا تدفع فائدة دورية.",
  },
  {
    id: 2,
    q: (
      <>
        عند تجزئة الأسهم بنسبة <Ltr>3</Ltr> مقابل <Ltr>1</Ltr>، ماذا يحدث لعدد الأسهم وسعر السهم؟
      </>
    ),
    opts: [
      {
        k: "أ",
        t: (
          <>
            يتضاعف العدد <Ltr>3</Ltr> مرات وينخفض السعر
          </>
        ),
      },
      { k: "ب", t: "يقل العدد للثلث ويرتفع السعر" },
      { k: "ج", t: "يبقى العدد والسعر ثابتين" },
    ],
    correct: 0,
    takeaway: "يتضاعف عدد الأسهم ثلاث مرات وينخفض السعر السوقي للسهم.",
  },
  {
    id: 3,
    q: "إذا كان سعر الممارسة في حق البيع أقل من سعر السوق، هل تنصح بالممارسة؟",
    opts: [
      { k: "أ", t: "ننصح بالممارسة فوراً" },
      { k: "ب", t: "لا ننصح بالممارسة لتجنب الخسارة الإضافية" },
      { k: "ج", t: "نشتري أسهماً إضافية" },
    ],
    correct: 1,
    takeaway: "لا ننصح بالممارسة لتجنب الخسارة الإضافية.",
  },
  {
    id: 4,
    q: "عند ثبات الفائدة السنوية للسند وارتفاع سعره في السوق ماذا يحدث للعائد الجاري؟",
    opts: [
      { k: "أ", t: "يرتفع العائد الجاري" },
      { k: "ب", t: "يبقى ثابتاً" },
      { k: "ج", t: "ينخفض العائد الجاري" },
    ],
    correct: 2,
    takeaway: "ينخفض العائد الجاري بسبب العلاقة العكسية.",
  },
  {
    id: 5,
    q: "إذا كانت القيمة الاسمية للسند أقل من قيمته السوقية عند حساب العائد حتى الاستحقاق هل نجمع أم نطرح الفرق؟",
    opts: [
      { k: "أ", t: "نجمعه كربح رأسمالي" },
      { k: "ب", t: "نطرحه لأنه يمثل خسارة رأسمالية" },
      { k: "ج", t: "نتجاهله تماماً" },
    ],
    correct: 1,
    takeaway: "نطرحه لأنه يمثل خسارة رأسمالية، أحسنت وبالتوفيق في الامتحان!",
  },
];

const quizIntroCues = fullCues.scenes?.quizIntro?.elements || {};

function Scene11QuizBank({ cfg }) {
  const lesson = getLessonCfg();
  const totalFrames = lesson.totalFrames || DEFAULT_TIMINGS.totalFrames;
  const fps = lesson.fps || DEFAULT_TIMINGS.fps;
  const totalSec = Math.round(lesson.totalDurationSec || DEFAULT_TIMINGS.totalDurationSec);
  const quizFrom = cfg.from || DEFAULT_TIMINGS.scenes.quiz.from;
  const introFrames = cfg.introFrames || DEFAULT_TIMINGS.scenes.quiz.introFrames;
  const cdFrames = cfg.cdFrames || DEFAULT_TIMINGS.scenes.quiz.cdFrames;
  const footerLabel = `مبادئ الاستثمار · ${totalSec} ثانية`;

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
          sceneNum={11}
          sectionTitle="11 · اختبر نفسك"
          badge="اختبار سريع · 5 أسئلة"
          title="اختبر نفسك في خمسة أسئلة"
          subtitle="مع عدّاد أربع ثوانٍ لكل سؤال"
          badgeLabel="🎯 مراجعة تفاعلية لأهم نقاط المادة"
          timerLabel="مع كل سؤال عدّاد 4 ثوانٍ لتختار إجابتك"
          readyLabel="🚀 استعد... لنبدأ بالسؤال الأول!"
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
            sceneNum={11}
            sectionTitle="11 · اختبر نفسك"
            countdownSec={4}
          />
          <Sequence from={0} durationInFrames={b.qF}>
            <Audio src={staticFile(`audio/quiz_q${b.item.id}.wav`)} />
          </Sequence>
          <Sequence from={b.qF} durationInFrames={cdFrames}>
            <Audio src={staticFile("audio/countdown_4s.mp3")} />
          </Sequence>
          <Sequence from={b.qF + cdFrames} durationInFrames={b.aF}>
            <Audio src={staticFile("audio/chime.mp3")} volume={0.55} />
            <Audio src={staticFile(`audio/quiz_a${b.item.id}.wav`)} />
          </Sequence>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}

export const InvPrinciplesLight = () => {
  const lesson = getLessonCfg();
  const sc = lesson.scenes || DEFAULT_TIMINGS.scenes;
  const totalFrames = lesson.totalFrames || DEFAULT_TIMINGS.totalFrames;
  const totalSec = Math.round(lesson.totalDurationSec || DEFAULT_TIMINGS.totalDurationSec);
  const fps = lesson.fps || DEFAULT_TIMINGS.fps;
  const transitionFrames = lesson.transitionFrames || T;
  const footerLabel = `مبادئ الاستثمار · ${totalSec} ثانية`;

  const s1 = getScene(sc, "scene1", 0, 734);
  const s2 = getScene(sc, "scene2", 734, 1365);
  const s3 = getScene(sc, "scene3", 2099, 549);
  const s4 = getScene(sc, "scene4", 2648, 1800);
  const s5 = getScene(sc, "scene5", 4448, 1619);
  const s6 = getScene(sc, "scene6", 6067, 1639);
  const s7 = getScene(sc, "scene7", 7706, 1478);
  const s8 = getScene(sc, "scene8", 9184, 1998);
  const s9 = getScene(sc, "scene9", 11182, 1557);
  const s10 = getScene(sc, "scene10", 12739, 2004);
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
          <Scene01Roadmap from={s1.from} duration={s1.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s2.duration + transitionFrames}>
          <Scene02IncomeFlow from={s2.from} duration={s2.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s3.duration + transitionFrames}>
          <Scene03AssetsCompare from={s3.from} duration={s3.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s4.duration + transitionFrames}>
          <Scene04MarketsTree from={s4.from} duration={s4.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(3, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s5.duration + transitionFrames}>
          <Scene05TreasuryBills from={s5.from} duration={s5.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(4, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s6.duration + transitionFrames}>
          <Scene06SecuritiesGauge from={s6.from} duration={s6.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(5, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s7.duration + transitionFrames}>
          <Scene07OptionsDecision from={s7.from} duration={s7.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(6, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s8.duration + transitionFrames}>
          <Scene08StocksGordon from={s8.from} duration={s8.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(7, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s9.duration + transitionFrames}>
          <Scene09BondsYtm from={s9.from} duration={s9.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(8, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s10.duration + transitionFrames}>
          <Scene10InvestmentRisks from={s10.from} duration={s10.duration + transitionFrames} totalFrames={totalFrames} fps={fps} footerLabel={footerLabel} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(9, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <Scene11QuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

InvPrinciplesLight.getDuration = () => getLessonCfg().totalDurationSec || DEFAULT_TIMINGS.totalDurationSec;
InvPrinciplesLight.width = W;
InvPrinciplesLight.height = H;
InvPrinciplesLight.fps = DEFAULT_TIMINGS.fps;

export default InvPrinciplesLight;
