import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import timings from "../timings.json";
import { T, Slide, AdIntro, SlideInner, W, H, FPS } from "../lib/InvestmentStyleBaseFull";
import { SyncProvider } from "../lib/wordSync";
import { WordStickers } from "../lib/keywordStickers";
import { AutoScene, AutoQuizDeck } from "./InvestmentAutoContent";

const SPEECH_PAD_FRAMES = 16;
const INTRO_DURATION = 120;

/**
 * Builds a full "New" episode component (same look as Ep1) from a generated deck
 * (bullets + quiz) and the lesson clip scripts. Bullets and keyword stickers are
 * synced to the narration words.
 */
export const makeInvestmentEpisode = ({ lessonId, deck, clips, seed = 0 }) => {
  const CLIP_TEXT = Object.fromEntries(
    (Array.isArray(clips) ? clips : []).map((c) => [c.id, c.text])
  );
  const META = deck.slides || [];
  const QUIZ_ITEMS = (deck.quiz && deck.quiz.items) || [];
  const QUIZ_LEN = QUIZ_ITEMS.length || 5;
  const BRAND = deck.brand;
  const SUB = deck.sub || "الشرح الكامل والمعمّق";

  const makeDefaultQuiz = () => {
    const q = { from: META.length * 600, introFrames: 150, cdFrames: 120, questionCount: QUIZ_LEN, duration: 150 };
    for (let i = 1; i <= QUIZ_LEN; i++) {
      q[`q${i}Frames`] = 150;
      q[`a${i}Frames`] = 220;
      q.duration += 150 + 120 + 220;
    }
    return q;
  };

  const isNewTimings = (t) => {
    if (!t || !t.scenes) return false;
    return META.every((m) => t.scenes[m.id] && typeof t.scenes[m.id].from === "number");
  };

  const getCfg = () => {
    const raw = timings[lessonId] || (isNewTimings(timings) ? timings : null);
    if (!raw) {
      const scenes = {};
      let cursor = 0;
      META.forEach((m) => {
        scenes[m.id] = { from: cursor, duration: 600 };
        cursor += 600;
      });
      const quiz = makeDefaultQuiz();
      quiz.from = cursor;
      scenes.quiz = quiz;
      return {
        fps: FPS,
        width: W,
        height: H,
        scenes,
        totalFrames: cursor + quiz.duration,
        totalDurationSec: Math.round((cursor + quiz.duration) / FPS),
      };
    }
    return {
      fps: raw.fps || FPS,
      width: raw.width || W,
      height: raw.height || H,
      scenes: raw.scenes,
      totalFrames: raw.totalFrames || META.length * 600 + 2400,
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
          seed={seed}
        />
      </Sequence>
    );
  };

  const Episode = () => {
    const cfg = getCfg();
    const { fps, totalFrames } = cfg;
    const frame = useCurrentFrame();
    const sc = cfg.scenes;
    const steps = [...META.map((m) => ({ id: m.id })), { id: "quiz" }];
    const total = steps.length;

    const slides = META.map((meta, idx) => {
      const timing = sc[meta.id] || { from: idx * 600, duration: 600 };
      const theme = getTheme(meta.themeKey);
      const scene = { from: timing.from, dur: timing.duration, chapter: idx, label: meta.label };
      const text = CLIP_TEXT[meta.id] || "";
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
          <SyncProvider text={text} dur={scene.dur} padFrames={SPEECH_PAD_FRAMES} fps={fps}>
            <AutoScene scene={meta} f={frame - scene.from} theme={theme} />
            <WordStickers text={text} dur={scene.dur} theme={theme} seed={seed * 11 + idx} />
          </SyncProvider>
        </Slide>
      );
    });

    const quiz = sc.quiz || makeDefaultQuiz();
    const quizTheme = getTheme("plum");
    const quizScene = {
      from: quiz.from,
      dur: quiz.duration || 2400,
      chapter: META.length,
      label: "اختبر فهمك",
    };
    const cdFrames = quiz.cdFrames || 120;
    const count = quiz.questionCount || QUIZ_LEN;

    let quizCursor = quiz.introFrames || 150;
    const quizClips = [];
    for (let i = 0; i < count; i++) {
      const qF = quiz[`q${i + 1}Frames`] || 150;
      const aF = quiz[`a${i + 1}Frames`] || 220;
      quizClips.push({ idx: i + 1, qStart: quizCursor, qF, cdFrames, aStart: quizCursor + qF + cdFrames, aF });
      quizCursor += qF + cdFrames + aF;
    }

    const quizSlide = (
      <Sequence key="quiz" from={quizScene.from} durationInFrames={quizScene.dur}>
        <SlideInner
          scene={quizScene}
          index={META.length}
          theme={quizTheme}
          title={""}
          total={total}
          steps={steps}
          TOTAL={totalFrames}
          brand={BRAND}
          sub={SUB}
        >
          <Sequence from={0} durationInFrames={quiz.introFrames || 150}>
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
          <AutoQuizDeck f={frame - quizScene.from} theme={quizTheme} quiz={quiz} items={QUIZ_ITEMS} />
        </SlideInner>
      </Sequence>
    );

    return (
      <AbsoluteFill style={{ backgroundColor: T.night.bg, direction: "rtl" }}>
        <Audio src={staticFile("music/minimal_explainer_calm.mp3")} volume={0.07} loop />
        {slides}
        {quizSlide}
        <AdIntroOverlay theme={getTheme("night")} />
      </AbsoluteFill>
    );
  };

  Episode.width = W;
  Episode.height = H;
  Episode.fps = FPS;
  Episode.durationInFrames = getCfg().totalFrames;
  Episode.getDuration = () => getCfg().totalFrames / FPS;
  return Episode;
};
