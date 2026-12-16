import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, staticFile, Audio } from "remotion";
import {
  T, Slide, SceneTitle, AdIntro,
  W, H, FPS, AR, MONO
} from "../lib/InvestmentStyleBaseFull";

const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 3";
const TOTAL_SCENES = 6;
const TOTAL_DURATION_SEC = 120;
const TOTAL_FRAMES = 3600;
const INTRO_DURATION = 120;

const CHAPTERS = [
  { id: "intro", label: "المدخل: عائلتان من الأوراق", themeKey: "night" },
  { id: "debt_vs_equity", label: "فرق جوهري: دين vs ملكية", themeKey: "paper" },
  { id: "tbills_intro", label: "أذون الخزانة: الخصم والعائد", themeKey: "teal" },
  { id: "tbills_prob1", label: "مسألة أذون: 91 و 182 يوم", themeKey: "coral" },
  { id: "tbills_prob2", label: "مسائل إضافية: 273 و 364 يوم", themeKey: "midnight" },
  { id: "bonds_types", label: "السندات: مضمونة vs غير مضمونة", themeKey: "plum" },
  { id: "bonds_table", label: "جدول المقارنة للامتحان", themeKey: "night" },
  { id: "equity_types", label: "عادية vs ممتازة (مختلطة)", themeKey: "paper" },
  { id: "equity_examples", label: "تصنيف امتحاني للأسهم", themeKey: "teal" },
  { id: "money_instruments", label: "أدوات النقد الثلاث الحديثة", themeKey: "coral" },
  { id: "instruments_compare", label: "مقارنة سريعة للفخاخ", themeKey: "midnight" },
  { id: "options_intro", label: "عقود الخيارات: حق شراء", themeKey: "plum" },
  { id: "call_problems", label: "حل مسألتين حق شراء", themeKey: "night" },
  { id: "put_options", label: "حق البيع: الآلية العكسية", themeKey: "paper" },
  { id: "put_rules", label: "قواعد حق البيع للامتحان", themeKey: "teal" },
  { id: "outro", label: "الخلاصة", themeKey: "coral" },
];

const getTheme = (key) => T[key] || T.night;

const AdIntroWrapper = ({ theme }) => (
  <Sequence from={0} durationInFrames={INTRO_DURATION}>
    <AdIntro
      f={useCurrentFrame()}
      t={theme}
      dur={INTRO_DURATION}
      audio={staticFile("audio/ep3_intro_music.mp3")}
      sfx={staticFile("audio/whoosh_soft.mp3")}
      seed={2}
    />
  </Sequence>
);

export const InvestmentEp3New = () => {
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

InvestmentEp3New.width = W;
InvestmentEp3New.height = H;
InvestmentEp3New.fps = FPS;
InvestmentEp3New.durationInFrames = TOTAL_FRAMES;
InvestmentEp3New.getDuration = () => TOTAL_DURATION_SEC;

export default InvestmentEp3New;