import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import {
  AnimatedSticker,
  CalmBadge,
  CueCalloutBanner,
  CueMotionBox,
  ExplainerMusicLoop,
  FONT_AR,
  FONT_MONO,
  HeroHeader,
  LIGHT_THEME,
  LiveCodePanel,
  LiveOutputPanel,
  Ltr,
  PipelineNodesDiagram,
  ProceduralSfxCue,
  SurfaceCard,
  V3QuizIntroWrapper,
  V3QuizQuestionWrapper,
  V3SceneShell,
  getCueElementState,
  getExplainerTransition,
  getGroupCueStates,
  getHighlightStrength,
  getScene,
  secToFrame,
} from "../lib";
import { HeroStage } from "../components/motion";
import timings from "../timings.json";
import fullCues from "../cues/sd_video3_full_cues.json";
import {
  Scene01Beats,
  Scene02Beats,
  Scene03Beats,
  Scene04Beats,
  Scene05Beats,
  Scene06Beats,
  Scene07Beats,
  Scene08Beats,
  Scene09Beats,
  Scene10Beats,
  Scene11Beats,
  Scene12Beats,
  Scene13Beats,
  Scene14Beats,
  Scene15Beats,
  Scene16QuizIntroBottomBeat,
  Scene16QuizQuestionBottomBeat,
} from "./SdVideo03StoryBeats";

const S = LIGHT_THEME.syntax;
const TOTAL_SCENES = 16;
const LESSON_LABEL = "تصميم البرامج · فيديو ٣";
const FOOTER_LABEL =
  "BIS Level 3 · Software Design Video 03 · Ch3 & Ch4 Python Intro (v5_semantic_sync 4:5)";

const getLessonCfg = () => timings.sd_video3 || timings;

const SceneShell = ({
  mood,
  sectionTitle,
  sceneNum,
  from,
  duration = 240,
  children,
  audioFile,
  enterSfx = "whoosh_soft",
}) => {
  const lesson = getLessonCfg();
  return (
    <V3SceneShell
      mood={mood}
      lessonLabel={LESSON_LABEL}
      sectionTitle={sectionTitle}
      footerLabel={FOOTER_LABEL}
      sceneNum={sceneNum}
      totalScenes={TOTAL_SCENES}
      from={from}
      duration={duration}
      totalFrames={lesson.totalFrames || 35489}
      fps={lesson.fps || 30}
      audioFile={audioFile}
      enterSfx={enterSfx}
    >
      {children}
    </V3SceneShell>
  );
};

// =========================================================================
// SCENE 01: PYTHON INTRO & 6 KEY BENEFITS + 4 PLATFORMS
// =========================================================================
const Scene01PythonBenefits = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene1.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const cardState = getCueElementState(frame, fps, duration, cues.benefitsCard, { distance: 16, exitFrames: 11 });
  const benefitStates = getGroupCueStates(frame, fps, duration, cues.benefits, {
    dimOpacity: 0.48,
    activeScale: 1.02,
    distance: 10,
    exitFrames: 11,
  });

  const benefits = [
    { num: 1, label: "بناء بسيط قريب من الإنجليزية يسهل قراءته" },
    {
      num: 2,
      label: (
        <>
          إنتاجية عالية بأسطر كود أقل مقارنة بـ <Ltr accent="#4F46E5">C++ / Java</Ltr>
        </>
      ),
    },
    { num: 3, label: "مكتبة قياسية ضخمة قابلة لإعادة الاستخدام" },
    {
      num: 4,
      label: (
        <>
          سهولة الدمج مع لغات <Ltr accent="#4F46E5">C</Ltr> و <Ltr accent="#4F46E5">C++</Ltr> و <Ltr accent="#4F46E5">Java</Ltr>
        </>
      ),
    },
    { num: 5, label: "مجتمع داعم بالملايين وموارد تعليمية وفيرة" },
    {
      num: 6,
      label: (
        <>
          قابلة للنقل عبر <Ltr accent="#059669">Windows / macOS / Linux / Unix</Ltr>
        </>
      ),
    },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="الفصلان 3 و 4: مقدمة بايثون"
      sceneNum={1}
      from={from}
      duration={duration}
      audioFile="audio/scene1.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerLaptop.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.benefitsCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.beats[3].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="الفيديو الثالث · الفصل الثالث (ص 21–30)"
              title={
                <>
                  لماذا يختار المبرمجون لغة بايثون (<Ltr accent="#4F46E5">Python</Ltr>)؟
                </>
              }
              subtitle="لغة عالية المستوى، مفسّرة، مفتوحة المصدر، متعددة الاستخدامات والمنصات."
            />
          </div>
          <AnimatedSticker
            name="laptop"
            size={46}
            delay={secToFrame(cues.stickerLaptop.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {cardState.isEntered && (
          <CueMotionBox state={cardState}>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 6, fontFamily: FONT_AR }}>
              {benefits.map((b, idx) => {
                const st = benefitStates[idx];
                const hi = st && st.isActive;
                return (
                  <CueMotionBox key={b.num} state={st} style={{ minWidth: 0 }}>
                    <SurfaceCard
                      padding="6px 8px"
                      borderAccent={hi ? "#4F46E5" : "#4F46E544"}
                      bg={hi ? "#E0E7FF" : "#EEF2FF"}
                      style={{
                        direction: "rtl",
                        display: "flex",
                        alignItems: "center",
                        gap: 7,
                        boxShadow: hi ? "0 8px 18px -6px rgba(79,70,229,0.34)" : undefined,
                      }}
                    >
                      <span
                        dir="ltr"
                        style={{
                          width: 21,
                          height: 21,
                          borderRadius: 7,
                          background: hi ? "#4F46E5" : "#4F46E524",
                          color: hi ? "#FFFFFF" : "#4F46E5",
                          fontFamily: FONT_MONO,
                          fontWeight: 900,
                          fontSize: 11.5,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {b.num}
                      </span>
                      <span style={{ flex: 1, minWidth: 0, fontSize: 11.4, fontWeight: hi ? 900 : 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.28 }}>
                        {b.label}
                      </span>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 205 }}>
          <Scene01Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 02: WEB, AUTOMATION (8 TASKS), DATA SCIENCE VS ML
// =========================================================================
const Scene02PythonDomains1 = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene2.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const cardState = getCueElementState(frame, fps, duration, cues.domainsCard, { distance: 16, exitFrames: 11 });
  const domainStates = getGroupCueStates(frame, fps, duration, cues.domains, {
    dimOpacity: 0.5,
    activeScale: 1.02,
    distance: 10,
    exitFrames: 11,
  });

  const compareCols = [
    {
      badge: "استخراج المعرفة",
      title: <Ltr accent="#4F46E5">Data Science</Ltr>,
      accent: "#4F46E5",
      bg: "#EEF2FF",
      items: [
        <>تنظيف البيانات (<Ltr accent="#4F46E5">Data Cleaning</Ltr>) وإصلاح الناقص.</>,
        <>استخراج الميزات وعنونتها (<Ltr accent="#4F46E5">Data Labeling</Ltr>).</>,
        <>التصور بالمخططات (<Ltr accent="#4F46E5">Visualization</Ltr>) لفهم الأنماط.</>,
      ],
    },
    {
      badge: "التدريب والتنبؤ",
      title: <Ltr accent="#059669">Machine Learning</Ltr>,
      accent: "#059669",
      bg: "#ECFDF5",
      items: [
        "تدريب الحاسوب على البيانات التاريخية.",
        <>بناء مصنّفات ذكية (<Ltr accent="#059669">ML Classifiers</Ltr>).</>,
        "إنتاج تنبؤات وتصنيفات دقيقة تلقائياً.",
      ],
    },
  ];

  const showSplit = frame >= secToFrame(cues.domains[2].enterSec, fps);

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="مجالات بايثون (1–3)"
      sceneNum={2}
      from={from}
      duration={duration}
      audioFile="audio/scene2.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerGear.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.domains[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.domains[2].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="أتمتة المهام + علم البيانات مقابل تعلم الآلة"
              title="الويب والأتمتة وعلم البيانات وتعلم الآلة"
              subtitle={
                <>
                  فهم دقيق لـ 8 مهام أتمتة يومية والفرق الامتحاني بين <Ltr accent="#0284C7">Data Science</Ltr> و <Ltr accent="#059669">ML</Ltr>.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="gear"
            size={46}
            delay={secToFrame(cues.stickerGear.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {cardState.isEntered && !showSplit && (
          <CueMotionBox state={cardState}>
            <SurfaceCard
              borderAccent={domainStates[0]?.isActive || domainStates[1]?.isActive ? "#0284C7" : "#0284C755"}
              bg="#E0F2FE"
              padding="9px 13px"
              style={{ direction: "rtl", fontFamily: FONT_AR }}
            >
              <div style={{ fontSize: 13.8, fontWeight: 900, color: "#0369A1", marginBottom: 4 }}>
                1. تطوير الويب (<Ltr accent="#0284C7">Server-Side</Ltr>) + 2. أتمتة المهام النصية (<Ltr accent="#059669">Scripting</Ltr>)
              </div>
              <div style={{ fontSize: 12.2, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.45 }}>
                إعادة تسمية ملفات دفعة واحدة · تحويل نوع ملف · إزالة الكلمات المكررة · إرسال البريد · تحليل السجلات · البحث عن الأخطاء.
              </div>
            </SurfaceCard>
          </CueMotionBox>
        )}

        {showSplit && (
          <CueMotionBox state={domainStates[2]}>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 9 }}>
              {compareCols.map((col) => (
                <SurfaceCard
                  key={col.badge}
                  padding="8px 10px"
                  borderAccent={col.accent}
                  bg={col.bg}
                  style={{ direction: "rtl", boxSizing: "border-box" }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                    <span style={{ fontFamily: FONT_AR, fontSize: 13, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{col.title}</span>
                    <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 10.6, padding: "2px 8px" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 3.5 }}>
                    {col.items.map((item, j) => (
                      <div
                        key={j}
                        style={{
                          fontFamily: FONT_AR,
                          fontSize: 11.4,
                          fontWeight: 700,
                          color: LIGHT_THEME.textSecondary,
                          background: "#FFFFFF",
                          border: `1px solid ${col.accent}33`,
                          borderRadius: 7,
                          padding: "3.5px 7px",
                          lineHeight: 1.32,
                        }}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </SurfaceCard>
              ))}
            </div>
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 205 }}>
          <Scene02Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 03: SOFTWARE DEV & TESTING / CI-CD
// =========================================================================
const Scene03DevTestingCiCd = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene3.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const devState = getCueElementState(frame, fps, duration, cues.devCard, { distance: 14, exitFrames: 11 });
  const testState = getCueElementState(frame, fps, duration, cues.testCard, { distance: 14, exitFrames: 11 });

  const compareCols = [
    {
      st: devState,
      badge: "المجال الرابع",
      title: "تطوير البرامج",
      accent: "#4F46E5",
      bg: "#EEF2FF",
      items: [
        "تتبع الأخطاء وإنشاء البرامج تلقائياً.",
        "إدارة المشروعات وتطوير النماذج الأولية.",
        <>واجهات سطح المكتب <Ltr accent="#4F46E5">GUI</Ltr> وتطوير الألعاب.</>,
      ],
    },
    {
      st: testState,
      badge: "المجال الخامس",
      title: "نظم اختبار البرامج",
      accent: "#059669",
      bg: "#D1FAE5",
      items: [
        <>أطر الاختبار: <Ltr accent="#059669">Unittest</Ltr> و <Ltr accent="#059669">Robot</Ltr> و <Ltr accent="#059669">PyUnit</Ltr>.</>,
        <>أدوات <Ltr accent="#059669">CI/CD</Ltr>: <Ltr accent="#059669">Travis CI</Ltr> و <Ltr accent="#059669">Jenkins</Ltr>.</>,
        "تؤتمت الاختبارات (لا تمنعها!) فور كل تعديل.",
      ],
    },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="تطوير البرامج والاختبار"
      sceneNum={3}
      from={from}
      duration={duration}
      audioFile="audio/scene3.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.devCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="zap" at={secToFrame(cues.stickerZap.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.beats[2].enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="المجالان الرابع والخامس (ص 23–24)"
              title={
                <>
                  من بناء التطبيقات إلى الاختبار التلقائي <Ltr accent="#0284C7">CI/CD</Ltr>
                </>
              }
              subtitle="التحقق من تطابق النتائج الواقعية مع المتوقعة تلقائياً عند كل تعديل بالكود."
            />
          </div>
          <AnimatedSticker
            name="zap"
            size={46}
            delay={secToFrame(cues.stickerZap.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {devState.isEntered && (
          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 9 }}>
            {compareCols.map((col) => (
              <div key={col.badge} style={{ minHeight: 145 }}>
                {col.st.isEntered && (
                  <CueMotionBox state={col.st} style={{ height: "100%" }}>
                    <SurfaceCard
                      padding="8px 10px"
                      borderAccent={col.st.isActive ? col.accent : `${col.accent}55`}
                      bg={col.bg}
                      style={{
                        direction: "rtl",
                        height: "100%",
                        boxSizing: "border-box",
                        boxShadow: col.st.isActive ? `0 10px 22px -6px ${col.accent}36` : undefined,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                        <span style={{ fontFamily: FONT_AR, fontSize: 13.2, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{col.title}</span>
                        <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 10.6, padding: "2px 8px" }} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 3.5 }}>
                        {col.items.map((item, j) => (
                          <div
                            key={j}
                            style={{
                              fontFamily: FONT_AR,
                              fontSize: 11.4,
                              fontWeight: 700,
                              color: LIGHT_THEME.textSecondary,
                              background: "#FFFFFF",
                              border: `1px solid ${col.accent}33`,
                              borderRadius: 7,
                              padding: "3.5px 7px",
                              lineHeight: 1.32,
                            }}
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    </SurfaceCard>
                  </CueMotionBox>
                )}
              </div>
            ))}
          </div>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 205 }}>
          <Scene03Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 04: PYTHON HISTORY (1989 -> 3.13) & 5 FEATURES
// =========================================================================
const Scene04HistoryFeatures = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene4.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const tlCardState = getCueElementState(frame, fps, duration, cues.timelineCard, { distance: 16, exitFrames: 11 });
  const tlNodeStates = getGroupCueStates(frame, fps, duration, cues.timeline, {
    dimOpacity: 0.48,
    activeScale: 1.04,
    distance: 10,
    exitFrames: 11,
  });

  const timeline = [
    { icon: "🇳🇱", title: "1989 · CWI", sub: "Guido van Rossum", color: "#4F46E5" },
    { icon: "🚀", title: "1991 · v0.9.0", sub: "1994 v1.0 map/filter", color: "#0284C7" },
    { icon: "🌐", title: "2000 · v2.0", sub: "Unicode (end 2.7.18)", color: "#D97706" },
    { icon: "🐍", title: "2008 · v3.0", sub: "Latest in Book: 3.13", color: "#059669" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="تاريخ بايثون وميزاتها"
      sceneNum={4}
      from={from}
      duration={duration}
      audioFile="audio/scene4.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerBooks.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.timeline[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.beats[3].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge={
                <>
                  <Ltr accent="#0284C7">Guido van Rossum · CWI</Ltr> هولندا 1989
                </>
              }
              title={
                <>
                  رحلة بايثون من 1989 حتى <Ltr accent="#059669">Python 3.13</Ltr>
                </>
              }
              subtitle={
                <>
                  استوحى اسمها من برنامج كوميدي للـ <Ltr accent="#4F46E5">BBC</Ltr>، وتطورت لتصبح أشهر لغة برمجة حديثة.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="books"
            size={46}
            delay={secToFrame(cues.stickerBooks.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {tlCardState.isEntered && (
          <CueMotionBox state={tlCardState}>
            <HeroStage accent="#4F46E5" bgTint="#FFFFFF" padding="7px 9px" breatheAmplitude={0}>
              <PipelineNodesDiagram nodes={timeline} nodeStates={tlNodeStates} accent="#4F46E5" />
            </HeroStage>
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 235 }}>
          <Scene04Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 05: 6 FAMOUS PYTHON LIBRARIES (LECTURE 3 & P. 25)
// =========================================================================
const Scene05SixLibraries = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene5.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const cardState = getCueElementState(frame, fps, duration, cues.libsCard, { distance: 16, exitFrames: 11 });
  const libStates = getGroupCueStates(frame, fps, duration, cues.libs, {
    dimOpacity: 0.45,
    activeScale: 1.02,
    distance: 10,
    exitFrames: 11,
  });

  const libs = [
    { name: "Matplotlib", desc: "رسم بيانات ومخططات (2D) و (3D)", col: "#4F46E5", bg: "#EEF2FF" },
    { name: "Pandas", desc: "جداول بيانات مرنة وتسلسل زمني", col: "#0284C7", bg: "#E0F2FE" },
    { name: "NumPy", desc: "مصفوفات وجبر خطي وتكامل مع C", col: "#059669", bg: "#D1FAE5" },
    { name: "Requests", desc: "إرسال طلبات الويب HTTP والروابط", col: "#D97706", bg: "#FEF3C7" },
    { name: "OpenCV-Python", desc: "معالجة الصور والفيديو والرؤية", col: "#7C3AED", bg: "#EDE9FE" },
    { name: "Keras", desc: "الشبكات العصبونية العميقة المرنة", col: "#DC2626", bg: "#FFE4E6" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="أشهر 6 مكتبات في بايثون"
      sceneNum={5}
      from={from}
      duration={duration}
      audioFile="audio/scene5.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerBooks.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.libsCard.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="محاضرة 3 (3 صور) + الكتاب ص 25 (+137,000 مكتبة)"
              title="المكتبات الست الأساسية ووظيفة كل منها"
              subtitle="تُحفظ هذه الوظائف بدقة لأنها موضع أسئلة مباشر في الامتحانات."
            />
          </div>
          <AnimatedSticker
            name="books"
            size={46}
            delay={secToFrame(cues.stickerBooks.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {cardState.isEntered && (
          <CueMotionBox state={cardState}>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 6, fontFamily: FONT_AR }}>
              {libs.map((lb, idx) => {
                const st = libStates[idx];
                const hi = st && st.isActive;
                return (
                  <CueMotionBox key={lb.name} state={st} style={{ minWidth: 0 }}>
                    <SurfaceCard
                      padding="6px 9px"
                      borderAccent={hi ? lb.col : `${lb.col}44`}
                      bg={hi ? lb.bg : "#FFFFFF"}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 6,
                        boxShadow: hi ? `0 8px 16px -6px ${lb.col}38` : undefined,
                      }}
                    >
                      <span style={{ flex: 1, minWidth: 0, fontSize: 11.4, fontWeight: hi ? 900 : 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.25 }}>
                        {lb.desc}
                      </span>
                      <Ltr accent={lb.col}>{lb.name}</Ltr>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 225 }}>
          <Scene05Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 06: WEB & DEEP LEARNING FRAMEWORKS
// =========================================================================
const Scene06Frameworks = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene6.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const calloutState = getCueElementState(frame, fps, duration, cues.gradeCallout, { distance: 12, exitFrames: 10 });
  const webState = getCueElementState(frame, fps, duration, cues.webCard, { distance: 14, exitFrames: 11 });
  const dlState = getCueElementState(frame, fps, duration, cues.dlCard, { distance: 14, exitFrames: 11 });

  const cols = [
    {
      st: webState,
      badge: "أطر الويب",
      title: <Ltr accent="#4F46E5">Web Frameworks</Ltr>,
      accent: "#4F46E5",
      bg: "#EEF2FF",
      items: [
        <><Ltr accent="#4F46E5">Django</Ltr>: إطار شامل <Ltr accent="#4F46E5">Full-Stack</Ltr> للتطبيقات الكبيرة.</>,
        <><Ltr accent="#D97706">TurboGears</Ltr>: سريع بمحركات قواعد بيانات وواجهة.</>,
        <><Ltr accent="#059669">Flask</Ltr>: إطار صغير ومرن بملحقات اختيارية.</>,
      ],
    },
    {
      st: dlState,
      badge: "التعلم العميق",
      title: <Ltr accent="#059669">Deep Learning</Ltr>,
      accent: "#059669",
      bg: "#D1FAE5",
      items: [
        <><Ltr accent="#7C3AED">Apache MXNet</Ltr>: يدعم عدة لغات ومعالجة <Ltr accent="#7C3AED">NLP</Ltr>.</>,
        <><Ltr accent="#E11D48">PyTorch</Ltr>: مبني على <Ltr accent="#E11D48">Torch</Ltr> على <Ltr accent="#E11D48">CPU/GPU</Ltr>.</>,
      ],
    },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="أطر العمل Frameworks"
      sceneNum={6}
      from={from}
      duration={duration}
      audioFile="audio/scene6.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerGear.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.webCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.dlCard.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge={
                <>
                  الوحدة (<Ltr accent="#4F46E5">Module</Ltr>) ← الحزمة (<Ltr accent="#0284C7">Package</Ltr>) ← الإطار (<Ltr accent="#059669">Framework</Ltr>)
                </>
              }
              title="أطر عمل الويب والتعلم العميق في بايثون"
              subtitle={
                <>
                  الفرق بين الإطار الشامل (<Ltr accent="#4F46E5">Full-Stack</Ltr>) والإطار الصغير (<Ltr accent="#059669">Micro-Framework</Ltr>).
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="gear"
            size={46}
            delay={secToFrame(cues.stickerGear.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {!webState.isEntered && (
          <CueCalloutBanner
            state={calloutState}
            icon="📦"
            title={
              <>
                تذكّر التدرج: <Ltr accent="#4F46E5">Module</Ltr> (رموز مرتبطة) ← <Ltr accent="#0284C7">Package</Ltr> (مجموعة وحدات) ← <Ltr accent="#059669">Framework</Ltr>.
              </>
            }
            accent="#0284C7"
            bg="#E0F2FE"
          />
        )}

        {webState.isEntered && (
          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 9 }}>
            {cols.map((col) => (
              <div key={col.badge} style={{ minHeight: 148 }}>
                {col.st.isEntered && (
                  <CueMotionBox state={col.st} style={{ height: "100%" }}>
                    <SurfaceCard
                      padding="8px 10px"
                      borderAccent={col.st.isActive ? col.accent : `${col.accent}55`}
                      bg={col.bg}
                      style={{
                        direction: "rtl",
                        height: "100%",
                        boxSizing: "border-box",
                        boxShadow: col.st.isActive ? `0 10px 22px -6px ${col.accent}36` : undefined,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                        <span style={{ fontFamily: FONT_AR, fontSize: 13, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{col.title}</span>
                        <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 10.6, padding: "2px 8px" }} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 3.5 }}>
                        {col.items.map((item, j) => (
                          <div
                            key={j}
                            style={{
                              fontFamily: FONT_AR,
                              fontSize: 11.2,
                              fontWeight: 700,
                              color: LIGHT_THEME.textSecondary,
                              background: "#FFFFFF",
                              border: `1px solid ${col.accent}33`,
                              borderRadius: 7,
                              padding: "3.5px 7px",
                              lineHeight: 1.3,
                            }}
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    </SurfaceCard>
                  </CueMotionBox>
                )}
              </div>
            ))}
          </div>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 205 }}>
          <Scene06Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 07: 5 IDEs & SDKs & BOTO3
// =========================================================================
const Scene07IdesAndSdks = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene7.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const cardState = getCueElementState(frame, fps, duration, cues.idesCard, { distance: 16, exitFrames: 11 });
  const ideStates = getGroupCueStates(frame, fps, duration, cues.ides, {
    dimOpacity: 0.45,
    activeScale: 1.02,
    distance: 10,
    exitFrames: 11,
  });
  const botoState = getCueElementState(frame, fps, duration, cues.botoCallout, { distance: 12, exitFrames: 10 });

  const ides = [
    { name: "PyCharm", desc: "من JetBrains: مجانية واحترافية", col: "#059669", bg: "#D1FAE5" },
    { name: "IDLE", desc: "مثبتة افتراضياً بواجهة Tkinter", col: "#4F46E5", bg: "#E0E7FF" },
    { name: "Spyder", desc: "للعلماء: محرر + Console ومساعدة", col: "#DC2626", bg: "#FFE4E6" },
    { name: "Atom", desc: "محرر نصوص مفتوح من GitHub", col: "#0284C7", bg: "#E0F2FE" },
    { name: "Anaconda", desc: "منصة علمية تضم Jupyter و Spyder و VS Code", col: "#D97706", bg: "#FEF3C7", span2: true },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="بيئات التطوير و Boto3"
      sceneNum={7}
      from={from}
      duration={duration}
      audioFile="audio/scene7.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerLaptop.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.idesCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.botoCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="الفصل الثالث ص 27–28"
              title={
                <>
                  أشهر 5 بيئات تطوير + حزمة <Ltr accent="#7C3AED">AWS Boto3</Ltr>
                </>
              }
              subtitle={
                <>
                  بيئة <Ltr accent="#4F46E5">IDE</Ltr> تجمع كتابة الكود وتحريره واختباره وتصحيحه في مكان واحد.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="laptop"
            size={46}
            delay={secToFrame(cues.stickerLaptop.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {cardState.isEntered && !botoState.isEntered && (
          <CueMotionBox state={cardState}>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 6, fontFamily: FONT_AR }}>
              {ides.map((ide, idx) => {
                const st = ideStates[idx];
                const hi = st && st.isActive;
                return (
                  <CueMotionBox key={ide.name} state={st} style={ide.span2 ? { gridColumn: "1 / -1", minWidth: 0 } : { minWidth: 0 }}>
                    <SurfaceCard
                      padding="5.5px 9px"
                      borderAccent={hi ? ide.col : `${ide.col}44`}
                      bg={hi ? ide.bg : "#FFFFFF"}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 6,
                        boxShadow: hi ? `0 8px 16px -6px ${ide.col}38` : undefined,
                      }}
                    >
                      <span style={{ flex: 1, minWidth: 0, fontSize: 11.4, fontWeight: hi ? 900 : 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.25 }}>
                        {ide.desc}
                      </span>
                      <Ltr accent={ide.col}>{ide.name}</Ltr>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>
          </CueMotionBox>
        )}

        <CueCalloutBanner
          state={botoState}
          icon="☁️"
          title={
            <>
              <Ltr accent="#7C3AED">Boto3</Ltr> هي <Ltr accent="#7C3AED">AWS SDK</Ltr> لبايثون بواجهتي برمجة: منخفضة المستوى (<Ltr accent="#7C3AED">Client</Ltr>) وموارد (<Ltr accent="#0D9488">Resource</Ltr>).
            </>
          }
          pill={<Ltr accent="#7C3AED">AWS Boto3</Ltr>}
          accent="#7C3AED"
          bg="#EDE9FE"
        />

        <div style={{ position: "relative", flex: 1, minHeight: 200 }}>
          <Scene07Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 08: INSTALL, PATH & PYTHON SHELL FIRST PROGRAM
// =========================================================================
const Scene08InstallAndShell = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene8.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const outState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 14, exitFrames: 11 });

  const activeLine = cues.codeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const shellCode = [
    [{ t: "# Windows CMD verification", c: S.comment }],
    [{ t: "C:\\> ", c: S.comment }, { t: "python --version", c: S.func, b: true }],
    [{ t: "# Python 3.8.2 Interactive Shell", c: S.comment }],
    [{ t: ">>> ", c: S.keyword, b: true }, { t: "print", c: S.func }, { t: "(", c: S.plain }, { t: '"hello world"', c: S.string }, { t: ")", c: S.plain }],
  ];
  const shellOut = [
    { t: "Python 3.13.x", c: "#38BDF8" },
    { t: "hello world", c: "#34D399", b: true },
  ];

  const showOutput = outState.isEntered && frame < secToFrame(cues.beats[2].enterSec, fps);

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="التثبيت و PATH و Shell"
      sceneNum={8}
      from={from}
      duration={duration}
      audioFile="audio/scene8.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerGear.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.beats[2].enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="ص 29–30 · التحقق والتشغيل التفاعلي"
              title={
                <>
                  إضافة <Ltr accent="#4F46E5">PATH</Ltr> وتشغيل أول أمر في <Ltr accent="#0284C7">Shell</Ltr>
                </>
              }
              subtitle={
                <>
                  لا تنسَ تفعيل <Ltr accent="#059669">Add Python to PATH</Ltr> أثناء التثبيت (أو عبر <Ltr accent="#0284C7">sysdm.cpl</Ltr> يدوياً).
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="gear"
            size={46}
            delay={secToFrame(cues.stickerGear.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="Python 3.8.2 Shell"
              languageBadge="INTERACTIVE"
              lines={shellCode}
              charsPerFrame={1.6}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#4F46E5"
              fontSize={12.2}
            />
          </CueMotionBox>
        )}

        {showOutput && (
          <CueMotionBox state={outState}>
            <LiveOutputPanel
              title="CMD & SHELL OUTPUT"
              badge=">>>"
              accent="#059669"
              rows={shellOut}
              startFrame={secToFrame(cues.outputPanel.enterSec, fps)}
              revealIntervalFrames={18}
            />
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 195 }}>
          <Scene08Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 09: RUNNING .PY AND .PYW FILES VIA IDLE & POWERSHELL
// =========================================================================
const Scene09RunPyFiles = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene9.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const outState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 14, exitFrames: 11 });

  const fileCode = [
    [{ t: "# File -> New File (Ctrl+N) | Save as hello.py / .pyw", c: S.comment }],
    [{ t: "print", c: S.func, b: true }, { t: "(", c: S.plain }, { t: '"hello world"', c: S.string }, { t: ")", c: S.plain }],
  ];
  const psOut = [
    { t: "===== RESTART: C:/Users/Student/hello world.py =====", c: "#94A3B8" },
    { t: "hello world", c: "#34D399", b: true },
    { t: "PS C:\\Python> python print.pyw", c: "#38BDF8" },
    { t: "hello world", c: "#34D399", b: true },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="تشغيل ملفات .py و .pyw"
      sceneNum={9}
      from={from}
      duration={duration}
      audioFile="audio/scene9.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerWriting.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.outputPanel.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge={
                <>
                  الفصل الرابع ص 31 · <Ltr accent="#0284C7">IDLE & PowerShell</Ltr>
                </>
              }
              title={
                <>
                  حفظ الملف بامتداد <Ltr accent="#4F46E5">.py</Ltr> أو <Ltr accent="#7C3AED">.pyw</Ltr> وتشغيله بـ <Ltr accent="#059669">F5</Ltr>
                </>
              }
              subtitle={
                <>
                  تكتب <Ltr accent="#4F46E5">print</Ltr> مباشرة دون دالة <Ltr accent="#4F46E5">main()</Ltr> أو أقواس معقدة كما في <Ltr accent="#E11D48">C</Ltr> و <Ltr accent="#E11D48">Java</Ltr>.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="writing_hand"
            size={46}
            delay={secToFrame(cues.stickerWriting.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="hello world.py"
              languageBadge="IDLE EDITOR"
              lines={fileCode}
              charsPerFrame={1.6}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={1}
              accent="#0284C7"
              fontSize={12.2}
            />
          </CueMotionBox>
        )}

        {outState.isEntered && (
          <CueMotionBox state={outState}>
            <LiveOutputPanel
              title="IDLE RESTART (F5) & WINDOWS POWERSHELL"
              badge=".py / .pyw"
              accent="#059669"
              rows={psOut}
              startFrame={secToFrame(cues.outputPanel.enterSec, fps)}
              revealIntervalFrames={16}
            />
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 195 }}>
          <Scene09Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 10: PYTHON INTERPRETER ARCHITECTURE (FIG 4-1)
// =========================================================================
const Scene10InterpreterArchitecture = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene10.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const pipeState = getCueElementState(frame, fps, duration, cues.pipelineCard, { distance: 16, exitFrames: 11 });
  const nodeStates = getGroupCueStates(frame, fps, duration, cues.nodes, {
    dimOpacity: 0.45,
    activeScale: 1.04,
    distance: 10,
    exitFrames: 11,
  });
  const stepStates = getGroupCueStates(frame, fps, duration, cues.steps, {
    dimOpacity: 0.45,
    activeScale: 1.02,
    distance: 10,
    exitFrames: 11,
  });

  const stages = [
    { icon: "📝", title: "1. كود المصدر", sub: "Test.py (Source)", color: "#4F46E5" },
    { icon: "⚙️", title: "2. المترجم الداخلي", sub: "Compiler", color: "#0284C7" },
    { icon: "📦", title: "3. الكود الوسيط", sub: "Test.pyc (Bytecode)", color: "#D97706" },
    { icon: "🖥️", title: "4. الآلة الافتراضية", sub: "VM -> OS", color: "#059669" },
  ];
  const stepsList = [
    { num: 1, col: "#4F46E5", label: <>كود المصدر <Ltr accent="#4F46E5">Source Code</Ltr>: ملف <Ltr accent="#4F46E5">.py</Ltr>.</> },
    { num: 2, col: "#0284C7", label: <>مترجم المفسّر <Ltr accent="#0284C7">Compiler</Ltr>: يحوّل لصيغة وسيطة.</> },
    { num: 3, col: "#D97706", label: <>الكود الوسيط <Ltr accent="#D97706">Byte Code (.pyc)</Ltr>: صيغة ثنائية.</> },
    { num: 4, col: "#059669", label: <>الآلة الافتراضية <Ltr accent="#059669">VM</Ltr>: تشغّل على النظام.</> },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="آلية عمل مفسّر بايثون"
      sceneNum={10}
      from={from}
      duration={duration}
      audioFile="audio/scene10.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerGear.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.pipelineCard.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="شكل (1-4) ص 32 + ملخص محاضرة 5"
              title={
                <>
                  كيف يُترجم ملف <Ltr accent="#4F46E5">.py</Ltr> ويُنفّذ على نظام التشغيل؟
                </>
              }
              subtitle={
                <>
                  أربعة مصطلحات متسلسلة داخل <Ltr accent="#0284C7">Python Interpreter</Ltr> تحفظ بالترتيب الدقيق.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="gear"
            size={46}
            delay={secToFrame(cues.stickerGear.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {pipeState.isEntered && (
          <>
            <CueMotionBox state={pipeState}>
              <HeroStage accent="#4F46E5" bgTint="#FFFFFF" padding="6px 8px" breatheAmplitude={0}>
                <PipelineNodesDiagram nodes={stages} nodeStates={nodeStates} accent="#4F46E5" />
              </HeroStage>
            </CueMotionBox>

            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 5, fontFamily: FONT_AR }}>
              {stepsList.map((s, idx) => {
                const st = stepStates[idx];
                const hi = st && st.isActive;
                return (
                  <CueMotionBox key={s.num} state={st} style={{ minWidth: 0 }}>
                    <SurfaceCard
                      padding="5px 8px"
                      borderAccent={hi ? s.col : `${s.col}44`}
                      bg={hi ? "#EEF2FF" : "#FFFFFF"}
                      style={{ display: "flex", alignItems: "center", gap: 6 }}
                    >
                      <span
                        dir="ltr"
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: 6,
                          background: hi ? s.col : `${s.col}24`,
                          color: hi ? "#FFFFFF" : s.col,
                          fontFamily: FONT_MONO,
                          fontWeight: 900,
                          fontSize: 11,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {s.num}
                      </span>
                      <span style={{ flex: 1, minWidth: 0, fontSize: 11, fontWeight: hi ? 900 : 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.25 }}>
                        {s.label}
                      </span>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>
          </>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 205 }}>
          <Scene10Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 11: CODING PRINCIPLES (CASE SENSITIVITY, COMMENTS, SEMICOLON)
// =========================================================================
const Scene11CodingPrinciples = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene11.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const code = [
    [{ t: "# 1. Case Sensitive: note != Note", c: S.comment }],
    [{ t: "note", c: S.param }, { t: " = ", c: S.plain }, { t: "14", c: S.string }, { t: "   ", c: S.plain }, { t: "# 2. snake_case:", c: S.comment }],
    [{ t: "total_score", c: S.param }, { t: " = ", c: S.plain }, { t: "20", c: S.string }],
    [{ t: "class ", c: S.keyword, b: true }, { t: "FirstPythonClass", c: S.func }, { t: ": pass", c: S.plain }],
    [{ t: "# 5. Multiple statements with ;", c: S.comment }],
    [{ t: "x", c: S.param }, { t: " = 1; ", c: S.plain }, { t: "y", c: S.param }, { t: " = 2; ", c: S.plain }, { t: "z", c: S.param }, { t: " = 3", c: S.plain }],
  ];

  const namingCards = [
    { badge: "المتغيرات", title: <Ltr accent="#059669">total_score</Ltr>, desc: "حروف صغيرة + شرطة سفلية (_) بين الكلمات.", accent: "#059669", bg: "#D1FAE5" },
    { badge: "الكلاسات", title: <Ltr accent="#4F46E5">FirstPythonClass</Ltr>, desc: <>يبدأ كل مقطع بحرف كبير (<Ltr accent="#4F46E5">PascalCase</Ltr>).</>, accent: "#4F46E5", bg: "#EEF2FF" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="مبادئ كتابة الكود الستة"
      sceneNum={11}
      from={from}
      duration={duration}
      audioFile="audio/scene11.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerPencil.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.beats[2].enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="ص 32–33 · القواعد الأساسية لكتابة الكود"
              title="حساسية الأحرف، التسمية، التعليقات، و ;"
              subtitle={
                <>
                  بايثون تفرق بين <Ltr accent="#4F46E5">note</Ltr> و <Ltr accent="#DC2626">Note</Ltr>، والتعليقات تبدأ بـ <Ltr accent="#D97706">#</Ltr>، والفاصلة المنقوطة <Ltr accent="#7C3AED">;</Ltr> تجمع عدة أوامر.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="pencil"
            size={46}
            delay={secToFrame(cues.stickerPencil.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {codeState.isEntered && (
          <>
            <CueMotionBox state={codeState}>
              <LiveCodePanel
                filename="coding_principles.py"
                languageBadge="PYTHON 3"
                lines={code}
                charsPerFrame={1.7}
                startFrame={secToFrame(cues.codePanel.enterSec, fps)}
                activeLine={activeLine}
                accent="#4F46E5"
                fontSize={12}
              />
            </CueMotionBox>

            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 8 }}>
              {namingCards.map((c) => (
                <SurfaceCard key={c.badge} padding="6px 9px" borderAccent={`${c.accent}55`} bg={c.bg} style={{ direction: "rtl" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                    <span style={{ fontSize: 12.2, fontWeight: 900 }}>{c.title}</span>
                    <CalmBadge label={c.badge} accent={c.accent} bg="#FFFFFF" style={{ fontSize: 10.2, padding: "1.5px 7px" }} />
                  </div>
                  <div style={{ fontFamily: FONT_AR, fontSize: 11, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{c.desc}</div>
                </SurfaceCard>
              ))}
            </div>
          </>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 185 }}>
          <Scene11Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 12: LINE CONTINUATION (\) VS BRACKETS
// =========================================================================
const Scene12LineContinuation = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene12.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const outState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 14, exitFrames: 11 });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? Math.min(5, idx + 1) : acc;
  }, 0);

  const backslashCode = [
    [{ t: "item_1", c: S.param }, { t: " = 10; ", c: S.plain }, { t: "item_2", c: S.param }, { t: " = 20; ", c: S.plain }, { t: "item_3", c: S.param }, { t: " = 30", c: S.plain }],
    [{ t: "total", c: S.param }, { t: " = item_1 + \\", c: S.plain }],
    [{ t: "        item_2 + \\", c: S.plain }],
    [{ t: "        item_3", c: S.plain }],
    [{ t: "seasons", c: S.param }, { t: " = [", c: S.plain }, { t: "'Autumn'", c: S.string }, { t: ", ", c: S.plain }, { t: "'Winter'", c: S.string }, { t: ",", c: S.plain }],
    [{ t: "           ", c: S.plain }, { t: "'Spring'", c: S.string }, { t: ", ", c: S.plain }, { t: "'Summer'", c: S.string }, { t: "]", c: S.plain }],
  ];
  const outRows = [
    { t: "total contains: 60", c: "#34D399", b: true },
    { t: "['Autumn', 'Winter', 'Spring', 'Summer']", c: "#38BDF8" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="تقسيم الأمر الطويل (\\)"
      sceneNum={12}
      from={from}
      duration={duration}
      audioFile="audio/scene12.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerPencil.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.outputPanel.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="أمثلة ص 34 المحققة عملياً"
              title="متى نستخدم \ ومتى نستغني عنها؟"
              subtitle={
                <>
                  العمليات الحسابية تتطلب <Ltr accent="#D97706">\</Ltr> في نهاية السطر، بينما البيانات داخل <Ltr accent="#059669">(), [], {"{}"}</Ltr> لا تحتاجها.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="pencil"
            size={46}
            delay={secToFrame(cues.stickerPencil.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="line_split.py"
              languageBadge="VERIFIED"
              lines={backslashCode}
              charsPerFrame={1.7}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#059669"
              fontSize={11.8}
            />
          </CueMotionBox>
        )}

        {outState.isEntered && (
          <CueMotionBox state={outState}>
            <LiveOutputPanel
              title="OUTPUT"
              badge="OK"
              accent="#0284C7"
              rows={outRows}
              startFrame={secToFrame(cues.outputPanel.enterSec, fps)}
              revealIntervalFrames={14}
            />
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 175 }}>
          <Scene12Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 13: IDENTIFIERS RULES & 34 KEYWORDS IN BOOK
// =========================================================================
const Scene13IdentifiersKeywords = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene13.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const validState = getCueElementState(frame, fps, duration, cues.validCard, { distance: 14, exitFrames: 11 });
  const invalidState = getCueElementState(frame, fps, duration, cues.invalidCard, { distance: 14, exitFrames: 11 });
  const kwState = getCueElementState(frame, fps, duration, cues.kwCard, { distance: 14, exitFrames: 11 });

  const cols = [
    {
      st: validState,
      badge: "معرّفات صحيحة ✓",
      title: "مقبولة في بايثون",
      accent: "#059669",
      bg: "#D1FAE5",
      items: [
        <Ltr accent="#059669">name · _number · total_score</Ltr>,
        <Ltr accent="#059669">FirstPythonClass · item_1</Ltr>,
      ],
    },
    {
      st: invalidState,
      badge: "معرّفات مرفوضة ✗",
      title: <>تسبب <Ltr accent="#DC2626">SyntaxError</Ltr></>,
      accent: "#DC2626",
      bg: "#FFE4E6",
      items: [
        <><Ltr accent="#DC2626">1st</Ltr> (يبدأ برقم) · <Ltr accent="#DC2626">-cash · @user</Ltr></>,
        <Ltr accent="#DC2626">True · False · None · class · if</Ltr>,
      ],
    },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="قواعد المعرّفات والكلمات"
      sceneNum={13}
      from={from}
      duration={duration}
      audioFile="audio/scene13.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerMagnifier.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.validCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="warning" at={secToFrame(cues.invalidCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.kwCard.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="ص 34–35 · جدول الـ 34 كلمة محجوزة"
              title={
                <>
                  قواعد <Ltr accent="#4F46E5">Identifiers</Ltr> والتنبيه العلمي حول <Ltr accent="#D97706">print</Ltr> و <Ltr accent="#D97706">exec</Ltr>
                </>
              }
              subtitle="يبدأ المعرّف بحرف أو (_) فقط، ويُمنع البدء برقم أو رمز خاص أو كلمة محجوزة."
            />
          </div>
          <AnimatedSticker
            name="magnifying_glass"
            size={46}
            delay={secToFrame(cues.stickerMagnifier.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {validState.isEntered && (
          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 9 }}>
            {cols.map((col) => (
              <div key={col.badge} style={{ minHeight: 114 }}>
                {col.st.isEntered && (
                  <CueMotionBox state={col.st} style={{ height: "100%" }}>
                    <SurfaceCard
                      padding="7px 9px"
                      borderAccent={col.st.isActive ? col.accent : `${col.accent}55`}
                      bg={col.bg}
                      style={{
                        direction: "rtl",
                        height: "100%",
                        boxSizing: "border-box",
                        boxShadow: col.st.isActive ? `0 8px 18px -6px ${col.accent}36` : undefined,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                        <span style={{ fontFamily: FONT_AR, fontSize: 12.6, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{col.title}</span>
                        <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 10.2, padding: "2px 7px" }} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        {col.items.map((item, j) => (
                          <div
                            key={j}
                            style={{
                              fontFamily: FONT_AR,
                              fontSize: 11.2,
                              fontWeight: 700,
                              color: LIGHT_THEME.textSecondary,
                              background: "#FFFFFF",
                              border: `1px solid ${col.accent}33`,
                              borderRadius: 7,
                              padding: "3px 6px",
                              lineHeight: 1.3,
                            }}
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    </SurfaceCard>
                  </CueMotionBox>
                )}
              </div>
            ))}
          </div>
        )}

        {kwState.isEntered && (
          <CueMotionBox state={kwState}>
            <SurfaceCard borderAccent="#4F46E555" bg="#EEF2FF" padding="7px 11px" style={{ fontFamily: FONT_MONO }}>
              <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 12.2, fontWeight: 900, color: "#312E81", marginBottom: 3 }}>
                كلمات جدول الكتاب ص 35 (34 كلمة):
              </div>
              <div dir="ltr" style={{ fontSize: 10.6, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.4 }}>
                and · as · assert · break · class · continue · def · del · elif · else · except · exec* · finally · for · from · global · if · import · in · is · lambda · not · or · pass · print* · raise · return · try · while · with · yield · True · False · None
              </div>
            </SurfaceCard>
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 185 }}>
          <Scene13Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 14: 8 FORMATTING RULES, 4 SPACES & MAX 79 CHARS
// =========================================================================
const Scene14FormattingRules = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene14.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const rulesCardSt = getCueElementState(frame, fps, duration, cues.rulesCard, { distance: 14, exitFrames: 11 });
  const ruleStates = getGroupCueStates(frame, fps, duration, cues.rules, {
    dimOpacity: 0.45,
    activeScale: 1.02,
    distance: 10,
    exitFrames: 11,
  });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const formattedCode = [
    [{ t: "class ", c: S.keyword, b: true }, { t: "Test", c: S.func }, { t: ":", c: S.plain }],
    [{ t: "    note = 14", c: S.param }, { t: "   # 4 spaces (NEVER TAB)", c: S.comment }],
    [{ t: "    ", c: S.plain }, { t: "if", c: S.keyword, b: true }, { t: " note >= 10:", c: S.plain }],
    [{ t: "        print", c: S.func }, { t: '("Passed!")', c: S.string }, { t: "  # 8 spaces (max 79 chars)", c: S.comment }],
  ];
  const rulesList = [
    { num: 1, col: "#4F46E5", label: <>4 مسافات لكل مستوى تداخل (تجنب <Ltr accent="#4F46E5">TAB</Ltr>).</> },
    { num: 2, col: "#0284C7", label: "سطر فارغ بين الكلاس ودواله وبين البلوكات." },
    { num: 3, col: "#059669", label: <>مسافة حول العوامل و <Ltr accent="#059669">#</Ltr> لكل سطر تعليق.</> },
    { num: 4, col: "#D97706", label: "الحد الأقصى لطول السطر الواحد: 79 حرفاً." },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="قواعد تنسيق الكود الثمان"
      sceneNum={14}
      from={from}
      duration={duration}
      audioFile="audio/scene14.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerWriting.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.beats[2].enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge={
                <>
                  البلوك (<Ltr accent="#4F46E5">Block</Ltr>) + المسافات البادئة (<Ltr accent="#059669">Indentation</Ltr>)
                </>
              }
              title={
                <>
                  4 مسافات بدل <Ltr accent="#E11D48">TAB</Ltr> وحد 79 حرفاً للسطر
                </>
              }
              subtitle={
                <>
                  في <Ltr accent="#4F46E5">PyCharm</Ltr> نضبط التحويل عبر <Ltr accent="#0284C7">Convert Indents to Spaces</Ltr> لتفادي <Ltr accent="#DC2626">IndentationError</Ltr>.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="writing_hand"
            size={46}
            delay={secToFrame(cues.stickerWriting.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="indent_rules.py"
              languageBadge="PEP 8 / P.37"
              lines={formattedCode}
              charsPerFrame={1.6}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#4F46E5"
              fontSize={12}
            />
          </CueMotionBox>
        )}

        {rulesCardSt.isEntered && (
          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 5, fontFamily: FONT_AR }}>
            {rulesList.map((r, idx) => {
              const st = ruleStates[idx];
              const hi = st && st.isActive;
              return (
                <CueMotionBox key={r.num} state={st} style={{ minWidth: 0 }}>
                  <SurfaceCard
                    padding="5px 8px"
                    borderAccent={hi ? r.col : `${r.col}44`}
                    bg={hi ? "#EEF2FF" : "#FFFFFF"}
                    style={{ display: "flex", alignItems: "center", gap: 6 }}
                  >
                    <span
                      dir="ltr"
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: 6,
                        background: hi ? r.col : `${r.col}24`,
                        color: hi ? "#FFFFFF" : r.col,
                        fontFamily: FONT_MONO,
                        fontWeight: 900,
                        fontSize: 11,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {r.num}
                    </span>
                    <span style={{ flex: 1, minWidth: 0, fontSize: 11, fontWeight: hi ? 900 : 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.25 }}>
                      {r.label}
                    </span>
                  </SurfaceCard>
                </CueMotionBox>
              );
            })}
          </div>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 175 }}>
          <Scene14Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 15: CH3 QUESTION BANK RECAP & TRANSITION TO VIDEO 4
// =========================================================================
const Scene15RecapAndNext = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene15.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const cardState = getCueElementState(frame, fps, duration, cues.recapCard, { distance: 16, exitFrames: 11 });
  const recapStates = getGroupCueStates(frame, fps, duration, cues.recap, {
    dimOpacity: 0.48,
    activeScale: 1.02,
    distance: 10,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.quizCallout, { distance: 12, exitFrames: 10 });

  const bullets = [
    {
      num: 1,
      col: "#4F46E5",
      label: (
        <>
          بايثون ديناميكية الكتابة وتعتمد المسافة البادئة بدل <Ltr accent="#4F46E5">{"{}"}</Ltr>.
        </>
      ),
    },
    {
      num: 2,
      col: "#0284C7",
      label: (
        <>
          <Ltr accent="#0284C7">Matplotlib</Ltr> للرسوم، <Ltr accent="#D97706">Requests</Ltr> لـ HTTP، و <Ltr accent="#059669">Pandas</Ltr> للجداول.
        </>
      ),
    },
    {
      num: 3,
      col: "#059669",
      label: (
        <>
          أدوات <Ltr accent="#059669">CI/CD</Ltr> تؤتمت الاختبارات لا تمنعها، و <Ltr accent="#4F46E5">IDLE</Ltr> افتراضية.
        </>
      ),
    },
    { num: 4, col: "#7C3AED", label: "الفيديو القادم: المتغيرات وهياكل البيانات (الفصل الخامس)." },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="خلاصة بنك الفصل الثالث"
      sceneNum={15}
      from={from}
      duration={duration}
      audioFile="audio/scene15.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerCap.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.recapCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.quizCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="بنك أسئلة الفصل الثالث (30 سؤالاً) + الفصل الرابع"
              title="مراجعة سريعة قبل الاختبار التفاعلي"
              subtitle="ثبّت هذه الحقائق الأربع ثم اختبر نفسك في 14 سؤالاً متدرجاً."
            />
          </div>
          <AnimatedSticker
            name="graduation_cap"
            size={46}
            delay={secToFrame(cues.stickerCap.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {cardState.isEntered && (
          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 5, fontFamily: FONT_AR }}>
            {bullets.map((b, idx) => {
              const st = recapStates[idx];
              const hi = st && st.isActive;
              return (
                <CueMotionBox key={b.num} state={st} style={{ minWidth: 0 }}>
                  <SurfaceCard
                    padding="6px 8px"
                    borderAccent={hi ? b.col : `${b.col}44`}
                    bg={hi ? "#EEF2FF" : "#FFFFFF"}
                    style={{ display: "flex", alignItems: "center", gap: 6 }}
                  >
                    <span
                      dir="ltr"
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: 6,
                        background: hi ? b.col : `${b.col}24`,
                        color: hi ? "#FFFFFF" : b.col,
                        fontFamily: FONT_MONO,
                        fontWeight: 900,
                        fontSize: 11,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {b.num}
                    </span>
                    <span style={{ flex: 1, minWidth: 0, fontSize: 11.2, fontWeight: hi ? 900 : 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.25 }}>
                      {b.label}
                    </span>
                  </SurfaceCard>
                </CueMotionBox>
              );
            })}
          </div>
        )}

        <CueCalloutBanner
          state={calloutState}
          icon="🎯"
          title="استعد الآن لبنك الأسئلة التفاعلي (14 سؤالاً · مؤقت 4 ثوانٍ)"
          pill={<Ltr accent="#7C3AED">Quiz Time</Ltr>}
          accent="#7C3AED"
          bg="#EDE9FE"
        />

        <div style={{ position: "relative", flex: 1, minHeight: 200 }}>
          <Scene15Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// QUIZ BANK (14 INTERACTIVE QUESTIONS)
// =========================================================================
const QUIZ_ITEMS = [
  {
    id: 1,
    q: <>صح أم خطأ: يجب في بايثون إعلان نوع كل متغير صراحة قبل إسناد قيمة له مثل <Ltr accent="#4F46E5">C++</Ltr>.</>,
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: <>بايثون مكتوبة ديناميكياً (<Ltr accent="#059669">Dynamically Typed</Ltr>) وتحدد نوع المتغير وقت التشغيل.</>,
  },
  {
    id: 2,
    q: <>صح أم خطأ: تستخدم بايثون المسافة البادئة <Ltr accent="#0284C7">Indentation</Ltr> بدلاً من الأقواس <Ltr accent="#4F46E5">{"{}"}</Ltr> لتنظيم الكتل.</>,
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 0,
    takeaway: <>القاعدة القياسية في الكتاب هي 4 مسافات فارغة لكل مستوى تداخل وتجنب <Ltr accent="#DC2626">TAB</Ltr>.</>,
  },
  {
    id: 3,
    q: <>صح أم خطأ: كُتبت مكتبة <Ltr accent="#4F46E5">Matplotlib</Ltr> أساساً لإرسال طلبات <Ltr accent="#0284C7">HTTP</Ltr> لصفحات الويب.</>,
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: <><Ltr accent="#4F46E5">Matplotlib</Ltr> للرسوم البيانية ثنائية وثلاثية الأبعاد، بينما <Ltr accent="#0284C7">Requests</Ltr> لطلبات HTTP.</>,
  },
  {
    id: 4,
    q: <>صح أم خطأ: يتكون مفسّر بايثون من مترجم يحول الكود إلى <Ltr accent="#D97706">.pyc</Ltr> ومشغل كود <Ltr accent="#059669">Virtual Machine</Ltr>.</>,
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 0,
    takeaway: <>شكل (1-4) ص 32: <Ltr accent="#4F46E5">Source (.py) -&gt; Compiler -&gt; Byte Code (.pyc) -&gt; VM -&gt; OS</Ltr>.</>,
  },
  {
    id: 5,
    q: <>صح أم خطأ: المتغيران <Ltr accent="#4F46E5">note</Ltr> و <Ltr accent="#DC2626">Note</Ltr> يشيران إلى نفس المكان في الذاكرة داخل بايثون.</>,
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: <>بايثون تطبق حساسية الأحرف (<Ltr accent="#DC2626">Case Sensitivity</Ltr>)، فهما اسمان مختلفان تماماً.</>,
  },
  {
    id: 6,
    q: "من الذي أنشأ لغة بايثون وبدأ العمل عليها عام 1989؟",
    opts: [
      { k: "أ", t: "جيمس جوسلينج" },
      { k: "ب", t: <>جيدو فان روسم (<Ltr accent="#4F46E5">Guido van Rossum</Ltr>)</> },
      { k: "ج", t: "دينيس ريتشي" },
      { k: "د", t: "بيارن ستروستروب" },
    ],
    correct: 1,
    takeaway: <>بدأها في معهد <Ltr accent="#4F46E5">CWI</Ltr> بهولندا عام 1989 ونشر الإصدار 0.9.0 عام 1991.</>,
  },
  {
    id: 7,
    q: <>أي مكتبة في بايثون تُستخدم لمعالجة الصور وتطبيقات الرؤية الحاسوبية <Ltr accent="#7C3AED">Computer Vision</Ltr>:</>,
    opts: [
      { k: "أ", t: <Ltr accent="#0284C7">Pandas</Ltr> },
      { k: "ب", t: <Ltr accent="#D97706">Requests</Ltr> },
      { k: "ج", t: <Ltr accent="#7C3AED">OpenCV-Python</Ltr> },
      { k: "د", t: <Ltr accent="#4F46E5">Boto3</Ltr> },
    ],
    correct: 2,
    takeaway: <><Ltr accent="#7C3AED">OpenCV-Python</Ltr> متخصصة في قراءة الصور وتحليل الفيديو والرؤية الحاسوبية.</>,
  },
  {
    id: 8,
    q: <>أي مما يلي يصف بدقة الفرق بين <Ltr accent="#4F46E5">Django</Ltr> و <Ltr accent="#0284C7">Flask</Ltr>:</>,
    opts: [
      { k: "أ", t: <><Ltr accent="#4F46E5">Django</Ltr> إطار صغير و <Ltr accent="#0284C7">Flask</Ltr> إطار شامل</> },
      { k: "ب", t: <><Ltr accent="#4F46E5">Django</Ltr> إطار ويب شامل لتطبيقات كبيرة و <Ltr accent="#0284C7">Flask</Ltr> إطار صغير مع ملحقات</> },
      { k: "ج", t: "كلاهما مكتبة رسوم بيانية" },
      { k: "د", t: "كلاهما للتحكم بالعتاد فقط" },
    ],
    correct: 1,
    takeaway: <><Ltr accent="#4F46E5">Django</Ltr> هو Full-Stack للتطبيقات الكبيرة، بينما <Ltr accent="#0284C7">Flask</Ltr> هو Micro-Framework مرن.</>,
  },
  {
    id: 9,
    q: <>ما بيئة التطوير الافتراضية المثبتة مع بايثون والمطوّرة بواجهة <Ltr accent="#4F46E5">Tkinter</Ltr>:</>,
    opts: [
      { k: "أ", t: <Ltr accent="#059669">PyCharm</Ltr> },
      { k: "ب", t: <Ltr accent="#4F46E5">IDLE</Ltr> },
      { k: "ج", t: <Ltr accent="#0284C7">Atom</Ltr> },
      { k: "د", t: <Ltr accent="#D97706">Jenkins</Ltr> },
    ],
    correct: 1,
    takeaway: <><Ltr accent="#4F46E5">IDLE</Ltr> مثبتة افتراضياً وتضم Shell ومحرراً متعدد النوافذ ومصحح أخطاء.</>,
  },
  {
    id: 10,
    q: <>أي من أسماء المتغيرات <Ltr accent="#059669">Identifiers</Ltr> التالية مقبول ولا يسبب خطأ نحوياً:</>,
    opts: [
      { k: "أ", t: <Ltr accent="#DC2626">1st_grade</Ltr> },
      { k: "ب", t: <Ltr accent="#DC2626">-cash</Ltr> },
      { k: "ج", t: <Ltr accent="#059669">_number</Ltr> },
      { k: "د", t: <Ltr accent="#DC2626">@user</Ltr> },
    ],
    correct: 2,
    takeaway: "يجب أن يبدأ المعرّف بحرف أو شرطة سفلية (_) فقط ويُمنع البدء برقم أو رمز.",
  },
  {
    id: 11,
    q: "ما الحد الأقصى الموصى به لعدد الأحرف في السطر الواحد حسب قواعد تنسيق الكود ص 36؟",
    opts: [
      { k: "أ", t: "40 حرفاً" },
      { k: "ب", t: "79 حرفاً" },
      { k: "ج", t: "120 حرفاً" },
      { k: "د", t: "255 حرفاً" },
    ],
    correct: 1,
    takeaway: "الحد الأقصى 79 حرفاً في السطر الواحد (القاعدة الثامنة ص 36).",
  },
  {
    id: 12,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"x=1; y=2; z=3"}</Ltr> ثم <Ltr accent="#059669">{"total = x + \\ y + \\ z"}</Ltr>، ما مخرج <Ltr accent="#0284C7">{"print(\"total:\", total)"}</Ltr>؟</>,
    opts: [
      { k: "أ", t: <Ltr accent="#059669">total: 6</Ltr> },
      { k: "ب", t: <><Ltr accent="#DC2626">SyntaxError</Ltr> بسبب ; و \</> },
      { k: "ج", t: <Ltr accent="#D97706">total: 123</Ltr> },
    ],
    correct: 0,
    takeaway: "; تفصل أوامر في سطر واحد، و \\ تقسم الأمر على عدة أسطر والنتيجة 6.",
  },
  {
    id: 13,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"note = 14"}</Ltr> ثم <Ltr accent="#059669">{"if note >= 10: print(\"Passed!\") else: print(\"Failed!\")"}</Ltr>:</>,
    opts: [
      { k: "أ", t: <Ltr accent="#059669">Congratulations.. you passed the test!</Ltr> },
      { k: "ب", t: <Ltr accent="#DC2626">Sorry.. you failed the test!</Ltr> },
    ],
    correct: 0,
    takeaway: <>الشرط <Ltr accent="#059669">14 &gt;= 10</Ltr> صحيح (True) فينفذ بلوك if ويتجاهل else.</>,
  },
  {
    id: 14,
    q: <>ما التنبيه العلمي الصحيح حول إدراج <Ltr accent="#D97706">print</Ltr> و <Ltr accent="#D97706">exec</Ltr> في جدول الـ 34 كلمة ص 35؟</>,
    opts: [
      { k: "أ", t: <>في <Ltr accent="#059669">Python 3</Ltr> هما دالتان مدمجتان وليستا كلمات محجوزة، لكن تجنب تسمية المتغيرات بهما</> },
      { k: "ب", t: "هما الكلمتان الوحيدتان المسموح باستخدامهما كأسماء كلاسات" },
    ],
    correct: 0,
    takeaway: <>إدراجهما بالكتاب جاء من قوائم قديمة؛ في <Ltr accent="#059669">Python 3</Ltr> هما Built-in Functions.</>,
  },
];

const QuizIntroWithBeat = ({ introFrames, quizFrom, totalFrames, fps }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <V3QuizIntroWrapper
        introFrames={introFrames}
        quizFrom={quizFrom}
        totalFrames={totalFrames}
        fps={fps}
        lessonLabel={LESSON_LABEL}
        footerLabel={FOOTER_LABEL}
        totalScenes={TOTAL_SCENES}
        sceneNum={16}
        sectionTitle="بنك الأسئلة التفاعلي (14)"
        badge="بنك الأسئلة التفاعلي · الفصلان 3 و 4"
        title="14 سؤالاً متدرجاً في بايثون وقواعد كتابة الكود"
        subtitle={
          <>
            التاريخ، المكتبات الست، آلية المفسّر (<Ltr accent="#4F46E5">.pyc / VM</Ltr>)، المعرّفات، وتنسيق الكود.
          </>
        }
        cues={fullCues.scenes.quizIntro.elements}
        categories={[
          { key: "catTrueFalse", icon: "check_mark", title: "صح أم خطأ", sub: "5 أسئلة سريعة", col: "#059669", bg: "#D1FAE5" },
          { key: "catMcq", icon: "target", title: "اختيار من متعدد", sub: "6 أسئلة مفاهيمية", col: "#7C3AED", bg: "#EDE9FE" },
          { key: "catPractical", icon: "pencil", title: "تحليل وتطبيق", sub: "تتبع أكواد بايثون", col: "#0284C7", bg: "#E0F2FE" },
        ]}
        badgeLabel="🎯 14 سؤالاً متدرجاً لتثبيت الفصلين 3 و 4"
        timerLabel="مع كل سؤال عدّاد 4 ثوانٍ لتختار إجابتك قبل كشف الحل"
        readyLabel="🚀 استعد... لنبدأ بالسؤال الأول الآن!"
      />
      <Scene16QuizIntroBottomBeat frame={frame} fps={fps} introFrames={introFrames} />
    </AbsoluteFill>
  );
};

const QuizQuestionWithBeat = ({ item, qFrames, cdFrames, dur, globalStart, totalFrames, fps }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <V3QuizQuestionWrapper
        item={item}
        qFrames={qFrames}
        cdFrames={cdFrames}
        dur={dur}
        globalStart={globalStart}
        totalFrames={totalFrames}
        fps={fps}
        lessonLabel={LESSON_LABEL}
        footerLabel={FOOTER_LABEL}
        totalScenes={TOTAL_SCENES}
        sceneNum={16}
        totalQuestions={QUIZ_ITEMS.length}
        countdownSec={4}
      />
      <Scene16QuizQuestionBottomBeat
        frame={frame}
        fps={fps}
        qFrames={qFrames}
        cdFrames={cdFrames}
        dur={dur}
        optionCount={item.opts.length}
        questionId={item.id}
      />
    </AbsoluteFill>
  );
};

const SceneQuizBank = ({ cfg }) => {
  const introFrames = cfg.introFrames || 775;
  const cd = cfg.cdFrames || 120;
  const quizFrom = cfg.from || 21894;
  const lesson = getLessonCfg();
  const totalFrames = lesson.totalFrames || 35489;
  const fps = lesson.fps || 30;

  let cursor = introFrames;
  const blocks = QUIZ_ITEMS.map((item) => {
    const qF = cfg[`q${item.id}Frames`] || 340;
    const aF = cfg[`a${item.id}Frames`] || 396;
    const start = cursor;
    const dur = qF + cd + aF;
    cursor += dur;
    return { item, qF, aF, start, dur };
  });

  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={introFrames}>
        <QuizIntroWithBeat introFrames={introFrames} quizFrom={quizFrom} totalFrames={totalFrames} fps={fps} />
        <Audio src={staticFile("audio/quiz_intro.wav")} />
      </Sequence>

      {blocks.map((b) => (
        <Sequence key={b.item.id} from={b.start} durationInFrames={b.dur}>
          <QuizQuestionWithBeat
            item={b.item}
            qFrames={b.qF}
            cdFrames={cd}
            dur={b.dur}
            globalStart={quizFrom + b.start}
            totalFrames={totalFrames}
            fps={fps}
          />
          <Sequence from={0} durationInFrames={b.qF}>
            <Audio src={staticFile(`audio/quiz_q${b.item.id}.wav`)} />
          </Sequence>
          <Sequence from={b.qF} durationInFrames={cd}>
            <Audio src={staticFile("audio/countdown_4s.mp3")} />
          </Sequence>
          <Sequence from={b.qF + cd} durationInFrames={b.aF}>
            <Audio src={staticFile("audio/chime.mp3")} volume={0.55} />
            <Audio src={staticFile(`audio/quiz_a${b.item.id}.wav`)} />
          </Sequence>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

// =========================================================================
// ROOT COMPOSITION (15 SCENES + 14-QUESTION QUIZ BANK)
// =========================================================================
export const SdVideo03Light = () => {
  const lesson = getLessonCfg();
  const sc = lesson.scenes || {};
  const T = 10;
  const s1 = getScene(sc, "scene1", 0, 240);
  const s2 = getScene(sc, "scene2", 240, 240);
  const s3 = getScene(sc, "scene3", 480, 240);
  const s4 = getScene(sc, "scene4", 720, 240);
  const s5 = getScene(sc, "scene5", 960, 240);
  const s6 = getScene(sc, "scene6", 1200, 240);
  const s7 = getScene(sc, "scene7", 1440, 240);
  const s8 = getScene(sc, "scene8", 1680, 240);
  const s9 = getScene(sc, "scene9", 1920, 240);
  const s10 = getScene(sc, "scene10", 2160, 240);
  const s11 = getScene(sc, "scene11", 2400, 240);
  const s12 = getScene(sc, "scene12", 2640, 240);
  const s13 = getScene(sc, "scene13", 2880, 240);
  const s14 = getScene(sc, "scene14", 3120, 240);
  const s15 = getScene(sc, "scene15", 3360, 240);
  const qz = sc.quiz || { from: 21894, duration: 13595, introFrames: 775, cdFrames: 120 };

  return (
    <AbsoluteFill style={{ backgroundColor: LIGHT_THEME.baseBg }}>
      <ExplainerMusicLoop
        name="bg_explainer_calm"
        volume={0.075}
        fadeInFrames={30}
        fadeOutFrames={45}
        totalFrames={lesson.totalFrames || 35489}
        duckRanges={[{ from: qz.from, to: qz.from + qz.duration }]}
        duckFactor={0.65}
      />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={s1.duration + T}>
          <Scene01PythonBenefits from={s1.from} duration={s1.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, T)} />

        <TransitionSeries.Sequence durationInFrames={s2.duration + T}>
          <Scene02PythonDomains1 from={s2.from} duration={s2.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, T)} />

        <TransitionSeries.Sequence durationInFrames={s3.duration + T}>
          <Scene03DevTestingCiCd from={s3.from} duration={s3.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, T)} />

        <TransitionSeries.Sequence durationInFrames={s4.duration + T}>
          <Scene04HistoryFeatures from={s4.from} duration={s4.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(3, T)} />

        <TransitionSeries.Sequence durationInFrames={s5.duration + T}>
          <Scene05SixLibraries from={s5.from} duration={s5.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(4, T)} />

        <TransitionSeries.Sequence durationInFrames={s6.duration + T}>
          <Scene06Frameworks from={s6.from} duration={s6.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(5, T)} />

        <TransitionSeries.Sequence durationInFrames={s7.duration + T}>
          <Scene07IdesAndSdks from={s7.from} duration={s7.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(6, T)} />

        <TransitionSeries.Sequence durationInFrames={s8.duration + T}>
          <Scene08InstallAndShell from={s8.from} duration={s8.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(7, T)} />

        <TransitionSeries.Sequence durationInFrames={s9.duration + T}>
          <Scene09RunPyFiles from={s9.from} duration={s9.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(8, T)} />

        <TransitionSeries.Sequence durationInFrames={s10.duration + T}>
          <Scene10InterpreterArchitecture from={s10.from} duration={s10.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(9, T)} />

        <TransitionSeries.Sequence durationInFrames={s11.duration + T}>
          <Scene11CodingPrinciples from={s11.from} duration={s11.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(10, T)} />

        <TransitionSeries.Sequence durationInFrames={s12.duration + T}>
          <Scene12LineContinuation from={s12.from} duration={s12.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(11, T)} />

        <TransitionSeries.Sequence durationInFrames={s13.duration + T}>
          <Scene13IdentifiersKeywords from={s13.from} duration={s13.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(12, T)} />

        <TransitionSeries.Sequence durationInFrames={s14.duration + T}>
          <Scene14FormattingRules from={s14.from} duration={s14.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(13, T)} />

        <TransitionSeries.Sequence durationInFrames={s15.duration + T}>
          <Scene15RecapAndNext from={s15.from} duration={s15.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(14, T)} />

        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <SceneQuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
