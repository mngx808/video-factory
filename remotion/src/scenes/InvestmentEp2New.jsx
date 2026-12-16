import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, staticFile, Audio } from "remotion";
import {
  T, Slide, SceneTitle, AdIntro,
  W, H, FPS, AR, MONO
} from "../lib/InvestmentStyleBaseFull";

const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 2";
const TOTAL_SCENES = 6;
const TOTAL_DURATION_SEC = 120;
const TOTAL_FRAMES = 3600;
const INTRO_DURATION = 120;

const CHAPTERS = [
  { id: "intro", label: "المدخل: وظائف الأسواق", themeKey: "night" },
  { id: "functions", label: "الأربع وظائف بالتفصيل", themeKey: "paper" },
  { id: "money_vs_capital", label: "أسواق النقد vs رأس المال", themeKey: "teal" },
  { id: "instruments", label: "أدوات كل سوق", themeKey: "coral" },
  { id: "spot_markets", label: "الأسواق الحاضرة: 5 مفاهيم", themeKey: "midnight" },
  { id: "market_examples", label: "أمثلة تصنيف الأسواق", themeKey: "plum" },
  { id: "futures_vs_options", label: "مستقبلية vs خيارات", themeKey: "night" },
  { id: "derivatives_examples", label: "أمثلة المشتقات", themeKey: "paper" },
  { id: "efficiency", label: "كفاءة السوق: 5 شروط", themeKey: "teal" },
  { id: "efficiency_forms", label: "الأشكال الثلاثة", themeKey: "coral" },
  { id: "price_movements", label: "مستويات المعلومات الأربعة", themeKey: "midnight" },
  { id: "price_examples", label: "تصنيف الأخبار امتحانياً", themeKey: "plum" },
  { id: "outro", label: "الخلاصة", themeKey: "night" },
];

const getTheme = (key) => T[key] || T.night;

const AdIntroWrapper = ({ theme }) => (
  <Sequence from={0} durationInFrames={INTRO_DURATION}>
    <AdIntro
      f={useCurrentFrame()}
      t={theme}
      dur={INTRO_DURATION}
      audio={staticFile("audio/ep2_intro_music.mp3")}
      sfx={staticFile("audio/whoosh_soft.mp3")}
      seed={1}
    />
  </Sequence>
);

export const InvestmentEp2New = () => {
  const cfg = useVideoConfig();
  const fps = cfg.fps || 30;
  const frame = useCurrentFrame();
  const introTheme = getTheme("night");

  const slides = CHAPTERS.map((ch, idx) => {
    const theme = getTheme(ch.themeKey);
    const scene = {
      from: idx * 280,
      dur: 280,
      chapter: idx,
      label: ch.label,
    };
    return <Slide key={ch.id} scene={scene} index={idx} theme={theme} title={ch.label} />;
  });

  return (
    <AbsoluteFill style={{ backgroundColor: introTheme.bg, direction: "rtl" }}>
      <AdIntroWrapper theme={introTheme} />
      {slides}
    </AbsoluteFill>
  );
};

InvestmentEp2New.width = W;
InvestmentEp2New.height = H;
InvestmentEp2New.fps = FPS;
InvestmentEp2New.durationInFrames = TOTAL_FRAMES;
InvestmentEp2New.getDuration = () => TOTAL_DURATION_SEC;

export default InvestmentEp2New;