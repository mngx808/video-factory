import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import timings from "../timings.json";
import {
  T, Slide, AdIntro, SlideInner,
  W, H, FPS, AR
} from "../lib/InvestmentStyleBaseFull";
import {
  EP1_SCENE_COMPONENTS, EP1_SLIDE_META, EP1_STICKERS, Ep1QuizDeck, Ep1QuizOutro
} from "./InvestmentEp1Content";
import { SyncProvider } from "../lib/wordSync";
import { StickerLayer } from "../lib/StickerSync";
import ep1Clips from "../../../lessons/investment_ep1.json";

const CLIP_TEXT = Object.fromEntries(
  (Array.isArray(ep1Clips) ? ep1Clips : []).map((c) => [c.id, c.text])
);
const SPEECH_PAD_FRAMES = 16;

const INTRO_DURATION = 120;
const EP1_QUIZ_LEN = 5;
const BRAND = "مبادئ الاستثمار · الحلقة 1";
const SUB = "الشرح الكامل والمعمّق";

const DEFAULT_PRE_DURATION = 630;
const DEFAULT_QUIZ = {
  from: EP1_SLIDE_META.length * DEFAULT_PRE_DURATION,
  introFrames: 150,
  cdFrames: 120,
  questionCount: 5,
  q1Frames: 150, a1Frames: 240,
  q2Frames: 160, a2Frames: 220,
  q3Frames: 140, a3Frames: 180,
  q4Frames: 150, a4Frames: 150,
  q5Frames: 150, a5Frames: 240,
  duration: 2400,
};

const isNewTimings = (t) => {
  if (!t || !t.scenes) return false;
  return EP1_SLIDE_META.every((m) => t.scenes[m.id] && typeof t.scenes[m.id].from === "number");
};

const getCfg = () => {
  const raw = timings.investment_ep1 || (isNewTimings(timings) ? timings : null);
  if (!raw) {
    const scenes = {};
    let cursor = 0;
    EP1_SLIDE_META.forEach((m) => {
      scenes[m.id] = { from: cursor, duration: DEFAULT_PRE_DURATION };
      cursor += DEFAULT_PRE_DURATION;
    });
    scenes.quiz = { ...DEFAULT_QUIZ, from: cursor };
    return {
      fps: FPS,
      width: W,
      height: H,
      scenes,
      totalFrames: cursor + DEFAULT_QUIZ.duration,
      totalDurationSec: Math.round((cursor + DEFAULT_QUIZ.duration) / FPS),
    };
  }
  return {
    fps: raw.fps || FPS,
    width: raw.width || W,
    height: raw.height || H,
    scenes: raw.scenes,
    totalFrames: raw.totalFrames || DEFAULT_QUIZ.from + DEFAULT_QUIZ.duration,
    totalDurationSec: raw.totalDurationSec || Math.round((raw.totalFrames || 0) / (raw.fps || FPS)),
  };
};

const getTheme = (key) => T[key] || T.night;

const AdIntroOverlay = ({ theme }) => {
  const frame = useCurrentFrame();
  return (
    <Sequence from={0} durationInFrames={INTRO_DURATION}>
      <AdIntro
        f={frame}
        t={theme}
        dur={INTRO_DURATION}
        audio={staticFile("music/fintech_dark_pulse.mp3")}
        audioVolume={0.22}
        sfx={staticFile("sfx/whoosh_soft.mp3")}
        sfxVolume={0.5}
        seed={0}
      />
    </Sequence>
  );
};

export const InvestmentEp1New = () => {
  const cfg = getCfg();
  const { fps, totalFrames } = cfg;
  const frame = useCurrentFrame();
  const sc = cfg.scenes;
  const steps = [...EP1_SLIDE_META.map((m) => ({ id: m.id })), { id: "quiz" }];
  const total = steps.length;

  const slides = EP1_SLIDE_META.map((meta, idx) => {
    const timing = sc[meta.id] || { from: idx * DEFAULT_PRE_DURATION, duration: DEFAULT_PRE_DURATION };
    const theme = getTheme(meta.themeKey);
    const Component = EP1_SCENE_COMPONENTS[meta.id];
    const scene = {
      from: timing.from,
      dur: timing.duration,
      chapter: idx,
      label: meta.label,
    };
    return (
      <Slide
        key={meta.id}
        scene={scene}
        index={idx}
        theme={theme}
        title={""}
        total={total}
        steps={steps}
        TOTAL={totalFrames}
        brand={BRAND}
        sub={SUB}
      >
        <Audio src={staticFile(`audio/${meta.id}.wav`)} />
        <SyncProvider
          text={CLIP_TEXT[meta.id] || ""}
          dur={scene.dur}
          padFrames={SPEECH_PAD_FRAMES}
          fps={fps}
        >
          {Component && <Component f={frame - scene.from} theme={theme} />}
          <StickerLayer items={EP1_STICKERS[meta.id] || []} />
        </SyncProvider>
      </Slide>
    );
  });

  const quiz = sc.quiz || DEFAULT_QUIZ;
  const quizTheme = getTheme("plum");
  const quizScene = {
    from: quiz.from,
    dur: quiz.duration || DEFAULT_QUIZ.duration,
    chapter: EP1_SLIDE_META.length,
    label: "اختبر فهمك",
  };
  const cdFrames = quiz.cdFrames || DEFAULT_QUIZ.cdFrames;
  const count = quiz.questionCount || EP1_QUIZ_LEN;

  let quizCursor = quiz.introFrames || DEFAULT_QUIZ.introFrames;
  const quizClips = [];
  for (let i = 0; i < count; i++) {
    const qF = quiz[`q${i + 1}Frames`] || DEFAULT_QUIZ[`q${i + 1}Frames`] || 150;
    const aF = quiz[`a${i + 1}Frames`] || DEFAULT_QUIZ[`a${i + 1}Frames`] || 200;
    quizClips.push({ idx: i + 1, qStart: quizCursor, qF, cdFrames, aStart: quizCursor + qF + cdFrames, aF });
    quizCursor += qF + cdFrames + aF;
  }

  const quizSlide = (
    <Sequence key="quiz" from={quizScene.from} durationInFrames={quizScene.dur}>
      <SlideInner
        scene={quizScene}
        index={EP1_SLIDE_META.length}
        theme={quizTheme}
        title={""}
        total={total}
        steps={steps}
        TOTAL={totalFrames}
        brand={BRAND}
        sub={SUB}
      >
        <Sequence from={0} durationInFrames={quiz.introFrames || DEFAULT_QUIZ.introFrames}>
          <Audio src={staticFile("audio/quiz_intro.wav")} />
        </Sequence>
        {quizClips.map((qc) => (
          <React.Fragment key={qc.idx}>
            <Sequence from={qc.qStart} durationInFrames={qc.qF}>
              <Audio src={staticFile(`audio/quiz_q${qc.idx}.wav`)} />
            </Sequence>
            <Sequence from={qc.qStart + qc.qF} durationInFrames={qc.cdFrames}>
              <Audio src={staticFile("sfx/countdown_beep.mp3")} volume={0.16} />
            </Sequence>
            <Sequence from={qc.aStart} durationInFrames={qc.aF}>
              <Audio src={staticFile(`audio/quiz_a${qc.idx}.wav`)} />
            </Sequence>
          </React.Fragment>
        ))}
        <Ep1QuizDeck f={frame - quizScene.from} theme={quizTheme} quiz={quiz} />
      </SlideInner>
    </Sequence>
  );

  return (
    <AbsoluteFill style={{ backgroundColor: T.night.bg, direction: "rtl" }}>
      <Audio
        src={staticFile("music/minimal_explainer_calm.mp3")}
        volume={0.07}
        loop
      />
      {slides}
      {quizSlide}
      <AdIntroOverlay theme={getTheme("night")} />
    </AbsoluteFill>
  );
};

InvestmentEp1New.width = W;
InvestmentEp1New.height = H;
InvestmentEp1New.fps = FPS;
InvestmentEp1New.durationInFrames = getCfg().totalFrames;
InvestmentEp1New.getDuration = () => getCfg().totalFrames / FPS;

export default InvestmentEp1New;
