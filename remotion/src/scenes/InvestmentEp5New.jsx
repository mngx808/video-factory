import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, staticFile, Audio } from "remotion";
import {
  T, Slide, SceneTitle, AdIntro,
  W, H, FPS, AR, MONO
} from "../lib/InvestmentStyleBaseFull";

const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 5";
const TOTAL_SCENES = 6;
const TOTAL_DURATION_SEC = 120;
const TOTAL_FRAMES = 3600;
const INTRO_DURATION = 120;

const CHAPTERS = [
  { id: "intro", label: "المدخل: اسمية vs سوقية", themeKey: "night" },
  { id: "key_distinction", label: "التمييز مفتاح كل المسائل", themeKey: "paper" },
  { id: "current_yield", label: "العائد الجاري: قانون وخطوتين", themeKey: "teal" },
  { id: "current_examples", label: "القاعدة العكسية والتريكة", themeKey: "coral" },
  { id: "ytm_concept", label: "الاستحقاق: عقل قبل قانون", themeKey: "midnight" },
  { id: "ytm_sign", label: "ترسيخ قاعدة الإشارة", themeKey: "plum" },
  { id: "sheet_trap", label: "فخ الشيت المزدوج", themeKey: "night" },
  { id: "traps_summary", label: "ملخص الفخاخ للامتحان", themeKey: "paper" },
  { id: "last_problem", label: "مسألة السكشن الأخيرة 60 ألف", themeKey: "teal" },
  { id: "additional_ytm", label: "مسائل إضافية للتمكن", themeKey: "coral" },
  { id: "golden_rules", label: "ثلاث قواعد ذهبية", themeKey: "midnight" },
  { id: "exam_checklist", label: "قائمة مراجعة قبل التسليم", themeKey: "plum" },
  { id: "outro", label: "الخلاصة", themeKey: "night" },
];

const getTheme = (key) => T[key] || T.night;

const AdIntroWrapper = ({ theme }) => (
  <Sequence from={0} durationInFrames={INTRO_DURATION}>
    <AdIntro
      f={useCurrentFrame()}
      t={theme}
      dur={INTRO_DURATION}
      audio={staticFile("audio/ep5_intro_music.mp3")}
      sfx={staticFile("audio/whoosh_soft.mp3")}
      seed={4}
    />
  </Sequence>
);

export const InvestmentEp5New = () => {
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

InvestmentEp5New.width = W;
InvestmentEp5New.height = H;
InvestmentEp5New.fps = FPS;
InvestmentEp5New.durationInFrames = TOTAL_FRAMES;
InvestmentEp5New.getDuration = () => TOTAL_DURATION_SEC;

export default InvestmentEp5New;