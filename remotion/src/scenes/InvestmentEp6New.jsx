import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, staticFile, Audio } from "remotion";
import {
  T, Slide, SceneTitle, AdIntro,
  W, H, FPS, AR, MONO
} from "../lib/InvestmentStyleBaseFull";

const LESSON_LABEL = "مبادئ الاستثمار · الحلقة 6";
const TOTAL_SCENES = 6;
const TOTAL_DURATION_SEC = 120;
const TOTAL_FRAMES = 3600;
const INTRO_DURATION = 120;

const CHAPTERS = [
  { id: "intro", label: "المدخل: خريطة المخاطر الكاملة", themeKey: "night" },
  { id: "risk_map", label: "تقسيم: منتظمة vs غير منتظمة", themeKey: "paper" },
  { id: "unsystematic_market", label: "إدارة vs سوق: أمثلة حية", themeKey: "teal" },
  { id: "risk_examples", label: "تصنيف امتحاني لكل حالة", themeKey: "coral" },
  { id: "inflation_risk", label: "مخاطر التضخم: بطاطس وراتب", themeKey: "midnight" },
  { id: "inflation_problems", label: "مسألتا فيشر: دقيق وتقريبي", themeKey: "plum" },
  { id: "interest_rate_risk", label: "مخاطر سعر الفائدة: سند 10%", themeKey: "night" },
  { id: "interest_problems", label: "خصم التدفقات: 3 و 6 سنوات", themeKey: "paper" },
  { id: "golden_prescription", label: "روشتة الإجابة النموذجية", themeKey: "teal" },
  { id: "prescription_example", label: "تطبيق الروشتة على مثال", themeKey: "coral" },
  { id: "outro", label: "الخلاصة: مبروك إتمام السلسلة", themeKey: "midnight" },
];

const getTheme = (key) => T[key] || T.night;

const AdIntroWrapper = ({ theme }) => (
  <Sequence from={0} durationInFrames={INTRO_DURATION}>
    <AdIntro
      f={useCurrentFrame()}
      t={theme}
      dur={INTRO_DURATION}
      audio={staticFile("audio/ep6_intro_music.mp3")}
      sfx={staticFile("audio/whoosh_soft.mp3")}
      seed={5}
    />
  </Sequence>
);

export const InvestmentEp6New = () => {
  const cfg = useVideoConfig();
  const fps = cfg.fps || 30;
  const frame = useCurrentFrame();
  const introTheme = getTheme("night");

  const slides = CHAPTERS.map((ch, idx) => {
    const theme = getTheme(ch.themeKey);
    const scene = {
      from: idx * 320,
      dur: 320,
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

InvestmentEp6New.width = W;
InvestmentEp6New.height = H;
InvestmentEp6New.fps = FPS;
InvestmentEp6New.durationInFrames = TOTAL_FRAMES;
InvestmentEp6New.getDuration = () => TOTAL_DURATION_SEC;

export default InvestmentEp6New;