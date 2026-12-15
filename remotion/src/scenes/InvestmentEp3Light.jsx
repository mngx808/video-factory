import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import timings from "../timings.json";
import fullCues from "../cues/investment_ep3_full_cues.json";
import {
  ExplainerMusicLoop,
  LIGHT_THEME,
  Ltr,
  V3QuizIntroWrapper,
  V3QuizQuestionWrapper,
  getExplainerTransition,
  getScene,
} from "../lib";
import { Scene01SecuritiesTree, Scene02TreasuryBills } from "./InvestmentEp3Part1";
import { Scene03CorporateBonds, Scene04CommonVsPreferred } from "./InvestmentEp3Part2";
import { Scene05ModernMoneyTools, Scene06OptionsMechanics } from "./InvestmentEp3Part3";
import { Scene07CallOptionWorked, Scene08PutOptionWorked } from "./InvestmentEp3Part4";

const T = 10;
const W = 720;
const H = 900;
const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 3";
const TOTAL_SCENES = 9;

const DEFAULT_TIMINGS = {
  fps: 30,
  width: 720,
  height: 900,
  totalFrames: 24448,
  totalDurationSec: 814.93,
  transitionFrames: 10,
  scenes: {
    scene1: { from: 0, duration: 2537 },
    scene2: { from: 2537, duration: 3308 },
    scene3: { from: 5845, duration: 2470 },
    scene4: { from: 8315, duration: 2632 },
    scene5: { from: 10947, duration: 2626 },
    scene6: { from: 13573, duration: 2408 },
    scene7: { from: 15981, duration: 2942 },
    scene8: { from: 18923, duration: 2703 },
    quiz: {
      from: 21626,
      introFrames: 237,
      cdFrames: 120,
      questionCount: 5,
      q1Frames: 201,
      a1Frames: 219,
      q2Frames: 150,
      a2Frames: 187,
      q3Frames: 167,
      a3Frames: 161,
      q4Frames: 177,
      a4Frames: 201,
      q5Frames: 161,
      a5Frames: 361,
      duration: 2822,
    },
  },
  chunks: {
    part1: [0, 8148],
    part2: [8149, 16297],
    part3: [16298, 24447],
  },
};

const getLessonCfg = () => {
  const raw =
    timings.investment_ep3 ||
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
  {
    key: "catDebt",
    icon: "coin",
    title: "صكوك المديونية",
    sub: "أذون وسندات",
    col: "#0284C7",
    bg: "#E0F2FE",
  },
  {
    key: "catEquity",
    icon: "crown",
    title: "الأسهم والمختلطة",
    sub: "نظم ومقارنات",
    col: "#4F46E5",
    bg: "#E0E7FF",
  },
  {
    key: "catOptions",
    icon: "target",
    title: "عقود الخيارات",
    sub: "شراء وبيع",
    col: "#059669",
    bg: "#ECFDF5",
  },
];

const QUIZ_ITEMS = [
  {
    id: 1,
    q: "السؤال الأول، لماذا تكون فائدة السندات غير المضمونة أعلى من السندات المضمونة؟",
    opts: [
      { k: "أ", t: "لأنها مضمونة بأصول" },
      { k: "ب", t: "لتعويض المخاطر لعدم وجود أصول ضمان" },
      { k: "ج", t: "لتسهيل التصويت" },
    ],
    correct: 1,
    takeaway:
      "الإجابة، لتعويض المستثمر عن ارتفاع المخاطر لعدم وجود أصول مخصصة كضمان.",
  },
  {
    id: 2,
    q: "السؤال الثاني، ما هو الحد الأدنى لشهادات الإيداع الاسمية ولحاملها؟",
    opts: [
      {
        k: "أ",
        t: (
          <>
            <Ltr>25</Ltr> ألف للاسمية و<Ltr>100</Ltr> ألف لحاملها
          </>
        ),
      },
      {
        k: "ب",
        t: (
          <>
            <Ltr>5</Ltr> آلاف لكليهما
          </>
        ),
      },
      { k: "ج", t: "مليون للاسمية" },
    ],
    correct: 0,
    takeaway:
      "الإجابة، خمسة وعشرون ألف دولار للاسمية، ومئة ألف دولار لحاملها.",
  },
  {
    id: 3,
    q: "السؤال الثالث، هل يمكن استرداد قيمة الورقة التجارية قبل تاريخ استحقاقها؟",
    opts: [
      { k: "أ", t: "صح دائماً" },
      { k: "ب", t: "خطأ، لا يمكن ردها قبل الاستحقاق" },
      { k: "ج", t: "في البنوك فقط" },
    ],
    correct: 1,
    takeaway:
      "الإجابة خطأ، لا يمكن رد قيمة الورقة التجارية قبل الاستحقاق.",
  },
  {
    id: 4,
    q: "السؤال الرابع، أي ورقة مالية تُعرف بالورقة المختلطة ويهتم بها تخصص نظم؟",
    opts: [
      { k: "أ", t: "أذون الخزانة" },
      { k: "ب", t: "السهم الممتاز (ملكية ودين)" },
      { k: "ج", t: "الأوراق التجارية" },
    ],
    correct: 1,
    takeaway:
      "الإجابة، السهم الممتاز لأنه يجمع بين خصائص الملكية والدين معاً.",
  },
  {
    id: 5,
    q: "السؤال الخامس، في عقد حق البيع، متى ننصح المستثمر بالممارسة؟",
    opts: [
      { k: "أ", t: "سعر الممارسة أعلى من السوق ويغطي الحق والعمولة" },
      { k: "ب", t: "سعر السوق أعلى من الممارسة" },
      { k: "ج", t: "دائماً" },
    ],
    correct: 0,
    takeaway:
      "الإجابة، عندما يكون سعر الممارسة أعلى من سعر السوق ويغطي ثمن الحق والعمولة. نلتقي في الحلقة الرابعة عن عوائد الأسهم وتجزئتها ونموذج جوردون!",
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
  const footerLabel = `مبادئ الاستثمار · الحلقة 3 · ${totalSec} ثانية`;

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
          sceneNum={9}
          sectionTitle="9 · اختبر نفسك — الفصل الثالث"
          badge="اختبار سريع · 5 أسئلة"
          title="اختبر فهمك في الفصل الثالث"
          subtitle="مع عداد أربع ثوانٍ لكل سؤال"
          badgeLabel="الأوراق المالية وعقود الخيارات"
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
            sectionTitle="9 · اختبر نفسك — الفصل الثالث"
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

export const InvestmentEp3Light = () => {
  const lesson = getLessonCfg();
  const sc = lesson.scenes || DEFAULT_TIMINGS.scenes;
  const totalFrames = lesson.totalFrames || DEFAULT_TIMINGS.totalFrames;
  const totalSec = Math.round(
    lesson.totalDurationSec || DEFAULT_TIMINGS.totalDurationSec,
  );
  const fps = lesson.fps || DEFAULT_TIMINGS.fps;
  const transitionFrames = lesson.transitionFrames || T;
  const footerLabel = `مبادئ الاستثمار · الحلقة 3 · ${totalSec} ثانية`;

  const s1 = getScene(sc, "scene1", 0, 2537);
  const s2 = getScene(sc, "scene2", 2537, 3308);
  const s3 = getScene(sc, "scene3", 5845, 2470);
  const s4 = getScene(sc, "scene4", 8315, 2632);
  const s5 = getScene(sc, "scene5", 10947, 2626);
  const s6 = getScene(sc, "scene6", 13573, 2408);
  const s7 = getScene(sc, "scene7", 15981, 2942);
  const s8 = getScene(sc, "scene8", 18923, 2703);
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
          <Scene01SecuritiesTree
            from={s1.from}
            duration={s1.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s2.duration + transitionFrames}>
          <Scene02TreasuryBills
            from={s2.from}
            duration={s2.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s3.duration + transitionFrames}>
          <Scene03CorporateBonds
            from={s3.from}
            duration={s3.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s4.duration + transitionFrames}>
          <Scene04CommonVsPreferred
            from={s4.from}
            duration={s4.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(3, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s5.duration + transitionFrames}>
          <Scene05ModernMoneyTools
            from={s5.from}
            duration={s5.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(4, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s6.duration + transitionFrames}>
          <Scene06OptionsMechanics
            from={s6.from}
            duration={s6.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(5, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s7.duration + transitionFrames}>
          <Scene07CallOptionWorked
            from={s7.from}
            duration={s7.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(6, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={s8.duration + transitionFrames}>
          <Scene08PutOptionWorked
            from={s8.from}
            duration={s8.duration + transitionFrames}
            totalFrames={totalFrames}
            fps={fps}
            footerLabel={footerLabel}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(7, transitionFrames)} />
        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <SceneQuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

InvestmentEp3Light.getDuration = () =>
  DEFAULT_TIMINGS.totalFrames / DEFAULT_TIMINGS.fps;
InvestmentEp3Light.width = W;
InvestmentEp3Light.height = H;
InvestmentEp3Light.fps = DEFAULT_TIMINGS.fps;

export default InvestmentEp3Light;
