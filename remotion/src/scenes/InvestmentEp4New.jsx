import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, staticFile, Audio } from "remotion";
import {
  T, Slide, SceneTitle, AdIntro,
  W, H, FPS, AR, MONO
} from "../lib/InvestmentStyleBaseFull";

const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 4";
const TOTAL_SCENES = 6;
const TOTAL_DURATION_SEC = 120;
const TOTAL_FRAMES = 3600;
const INTRO_DURATION = 120;

const CHAPTERS = [
  { id: "intro", label: "المدخل: مصدران للعائد", themeKey: "night" },
  { id: "sources", label: "تثبيت المصدران بالذهن", themeKey: "paper" },
  { id: "portfolio_basic", label: "عائد محفظة بدون تجزئة", themeKey: "teal" },
  { id: "portfolio_prob2", label: "مسائل إضافية بدون تجزئة", themeKey: "coral" },
  { id: "split_concept", label: "فكرة التجزئة والقاعدة الذهبية", themeKey: "midnight" },
  { id: "split_problems", label: "ثلاث مسائل تجزئة كاملة", themeKey: "plum" },
  { id: "preferred_return", label: "عائد السهم الممتاز والعلاقة العكسية", themeKey: "night" },
  { id: "preferred_rule", label: "القاعدة العكسية في الامتحان", themeKey: "paper" },
  { id: "common_one_period", label: "عائد العادي لفترة واحدة", themeKey: "teal" },
  { id: "common_examples", label: "أمثلة صعود وهبوط وثبات", themeKey: "coral" },
  { id: "common_infinite", label: "العادي لما لا نهاية + نمو", themeKey: "midnight" },
  { id: "infinite_examples", label: "مسائل نمو لا نهائي", themeKey: "plum" },
  { id: "gordon_model", label: "نموذج جوردون للتقييم", themeKey: "night" },
  { id: "gordon_trick", label: "أخطر تريكة: هذا العام vs القادم", themeKey: "paper" },
  { id: "egypt_assignment", label: "تكليف البورصة المصرية", themeKey: "teal" },
  { id: "outro", label: "الخلاصة", themeKey: "coral" },
];

const getTheme = (key) => T[key] || T.night;

const AdIntroWrapper = ({ theme }) => (
  <Sequence from={0} durationInFrames={INTRO_DURATION}>
    <AdIntro
      f={useCurrentFrame()}
      t={theme}
      dur={INTRO_DURATION}
      audio={staticFile("audio/ep4_intro_music.mp3")}
      sfx={staticFile("audio/whoosh_soft.mp3")}
      seed={3}
    />
  </Sequence>
);

export const InvestmentEp4New = () => {
  const cfg = useVideoConfig();
  const fps = cfg.fps || 30;
  const frame = useCurrentFrame();
  const introTheme = getTheme("night");

  const slides = CHAPTERS.map((ch, idx) => {
    const theme = getTheme(ch.themeKey);
    const scene = {
      from: idx * 220,
      dur: 220,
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

InvestmentEp4New.width = W;
InvestmentEp4New.height = H;
InvestmentEp4New.fps = FPS;
InvestmentEp4New.durationInFrames = TOTAL_FRAMES;
InvestmentEp4New.getDuration = () => TOTAL_DURATION_SEC;

export default InvestmentEp4New;