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
  AnimatedFlowDiagram,
  AnimatedSticker,
  CalmBadge,
  ConfettiBurst,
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
  getMoodPalette,
  getScene,
  secToFrame,
} from "../lib";
import { HighlighterSwipe } from "../lib/stickers";
import { HeroStage } from "../components/motion";
import timings from "../timings.json";
import fullCues from "../cues/sd_video1_full_cues.json";
import {
  Scene01HumanToMachineBridgeBeat,
  Scene01ProgramStepsBeat,
  Scene01StrictOrderBeat,
  Scene01SyntaxSideBeat,
  Scene01SyntaxVsSemanticsDemoBeat,
  Scene01WelcomeBeat,
  Scene02AxisSpotlightBeat,
  Scene02IntroBeat,
  Scene03LevelDemoBeat,
  Scene03LevelSpectrumBeat,
  Scene04CompilerSideBeat,
  Scene04ExecutionVisualBeat,
  Scene04IntroBeat,
  Scene05CompiledRuntimeSideBeat,
  Scene05HybridIntroBeat,
  Scene05HybridLangsBeat,
  Scene05JitPipelineBeat,
  Scene05RuntimeDefinitionBeat,
  Scene05RuntimeTimelineBeat,
  Scene06BottomComparisonBeat,
  Scene06FunctionalSideBeat,
  Scene06ParadigmIntroBeat,
  Scene06RecursionVisualBeat,
  Scene07EncapsulationBeat,
  Scene07InheritanceSideBeat,
  Scene07OopLanguagesBeat,
  Scene07OopVisualDemoBeat,
  Scene08Axes45IntroBeat,
  Scene08DslDomainsBeat,
  Scene08GeneralSideBeat,
  Scene08HardwareDomainsBeat,
  Scene08VisualBlocksBeat,
  Scene09PlanningIntroBeat,
  Scene09StageExampleBeat,
  Scene10StageVisualBeat,
  Scene11ErrorDangerBeat,
  Scene11ErrorsIntroBeat,
  Scene11SyntaxFixBeat,
  Scene11SyntaxRuleBeat,
  Scene11SyntaxSideBeat,
  Scene12LectureDetailBeat,
  Scene12SourcesSyncBeat,
  Scene13BankBreakdownBeat,
  Scene13TrapVerdictBeat,
  Scene14CelebrationBeat,
  Scene14ChecklistFooterBeat,
  Scene14NextVideoAndQuizBeat,
  Scene14RecapSideBeat,
  Scene15QuizIntroBottomBeat,
  Scene15QuizQuestionBottomBeat,
} from "./SdVideo01StoryBeats";

const S = LIGHT_THEME.syntax;
const TOTAL_SCENES = 15;
const LESSON_LABEL = "تصميم البرامج · فيديو ١";
const FOOTER_LABEL = "BIS Level 3 · Software Design Video 01 · Ch1 Principles (v5_semantic_sync 4:5)";

const SceneShell = ({
  mood,
  sectionTitle,
  sceneNum,
  from,
  duration = 240,
  children,
  audioFile,
  enterSfx = "whoosh_soft",
}) => (
  <V3SceneShell
    mood={mood}
    lessonLabel={LESSON_LABEL}
    sectionTitle={sectionTitle}
    footerLabel={FOOTER_LABEL}
    sceneNum={sceneNum}
    totalScenes={TOTAL_SCENES}
    from={from}
    duration={duration}
    totalFrames={timings.totalFrames || 36288}
    fps={timings.fps || 30}
    audioFile={audioFile}
    enterSfx={enterSfx}
  >
    {children}
  </V3SceneShell>
);

// =========================================================================
// SCENE 01: INTRO — WHAT IS A PROGRAM & PROGRAMMING LANGUAGE?
// =========================================================================
const Scene01IntroProgram = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = getMoodPalette("hook_excited");
  const cues = fullCues.scenes.scene1.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const pipelineState = getCueElementState(frame, fps, duration, cues.pipeline, { distance: 18, exitFrames: 11 });
  const nodeStates = getGroupCueStates(frame, fps, duration, cues.pipeline.nodes, {
    dimOpacity: 0.48,
    activeScale: 1.04,
    distance: 14,
    exitFrames: 10,
  });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards, {
    dimOpacity: 0.44,
    activeScale: 1.02,
    distance: 18,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.bridgeCallout, { distance: 14, exitFrames: 10 });

  const nodes = [
    { icon: "👨‍💻", title: "المبرمج", sub: "Human Logic", color: "#4F46E5" },
    { icon: "📝", title: "لغة البرمجة", sub: "Syntax + Semantics", color: "#0284C7" },
    { icon: "💻", title: "الحاسب الآلي", sub: "Execute Step-by-Step", color: "#7C3AED" },
    { icon: "✅", title: "النتائج", sub: "Solution Output", color: "#059669" },
  ];

  const compareCols = [
    {
      badge: "القواعد النحوية",
      title: <Ltr accent="#4F46E5">Syntax</Ltr>,
      accent: "#4F46E5",
      bg: "#E0E7FF",
      items: [
        "الشكل الصحيح لكتابة الأمر وعلامات الترقيم والأقواس.",
        "أول ما يكتشفه المترجم أو المفسّر عند التشغيل.",
      ],
    },
    {
      badge: "القواعد الدلالية",
      title: <Ltr accent="#059669">Semantics</Ltr>,
      accent: "#059669",
      bg: "#D1FAE5",
      items: [
        "المعنى والمنطق الفعلي الذي ينفذه الحاسب من التعليمة.",
        "تربط مفردات اللغة بسلوك حقيقي يحقق الهدف المطلوب.",
      ],
    },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="مبادئ كتابة برامج الحاسب"
      sceneNum={1}
      from={from}
      duration={duration}
      audioFile="audio/scene1.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerLightbulb.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="whoosh_soft" at={secToFrame(cues.pipeline.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.compareCards[0].enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.compareCards[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.bridgeCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="الفيديو الأول · الفصل الأول (ص 2–12)"
              title={
                <>
                  ما هو{" "}
                  <HighlighterSwipe color="#FEF08A" delay={secToFrame(cues.highlighter.enterSec, fps)} duration={14} rtl>
                    البرنامج
                  </HighlighterSwipe>{" "}
                  وما هي لغة البرمجة؟
                </>
              }
              subtitle={
                <>
                  البرنامج تسلسل دقيق من التعليمات لحل مشكلة، واللغة جسر التخاطب (<Ltr accent={p.accent}>Syntax + Semantics</Ltr>) بين البشر والآلة.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="lightbulb"
            size={48}
            delay={secToFrame(cues.stickerLightbulb.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        {!pipelineState.isEntered && (
          <Scene01WelcomeBeat frame={frame} fps={fps} endSec={cues.pipeline.enterSec + 0.12} />
        )}

        {pipelineState.isEntered && (
          <>
            <CueMotionBox state={pipelineState}>
              <HeroStage accent={p.accent} bgTint="#FFFFFF" padding="8px 10px" breatheAmplitude={0}>
                <PipelineNodesDiagram nodes={nodes} nodeStates={nodeStates} accent="#4F46E5" />
              </HeroStage>
            </CueMotionBox>

            {!compareStates[0].isEntered && (
              <div style={{ position: "relative", flex: 1, minHeight: 195 }}>
                <Scene01ProgramStepsBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.pipeline.enterSec - 0.18}
                  endSec={22.44}
                />
                <Scene01StrictOrderBeat
                  frame={frame}
                  fps={fps}
                  startSec={22.14}
                  endSec={cues.compareCards[0].enterSec + 0.12}
                />
              </div>
            )}

            {compareStates[0].isEntered && (
              <>
                <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {compareCols.map((col, idx) => {
                    const st = compareStates[idx];
                    return (
                      <div key={col.badge} style={{ position: "relative", minHeight: 138 }}>
                        {idx === 1 && !st.isEntered && (
                          <Scene01SyntaxSideBeat
                            frame={frame}
                            fps={fps}
                            startSec={cues.compareCards[0].enterSec + 0.02}
                            endSec={cues.compareCards[1].enterSec + 0.12}
                          />
                        )}
                        {st.isEntered && (
                          <CueMotionBox state={st} style={{ height: "100%" }}>
                            <SurfaceCard
                              padding="9px 11px"
                              borderAccent={st.isActive ? col.accent : `${col.accent}55`}
                              bg={col.bg}
                              style={{
                                direction: "rtl",
                                height: "100%",
                                boxSizing: "border-box",
                                boxShadow: st.isActive ? `0 10px 22px -6px ${col.accent}38, 0 0 0 2px ${col.accent}24` : undefined,
                              }}
                            >
                              <div style={{ marginBottom: 4 }}>
                                <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 11.2, padding: "2px 9px" }} />
                              </div>
                              <div style={{ fontFamily: FONT_AR, fontSize: 14.5, fontWeight: 900, color: LIGHT_THEME.textPrimary, marginBottom: 4 }}>
                                {col.title}
                              </div>
                              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                                {col.items.map((item, j) => (
                                  <div
                                    key={j}
                                    style={{
                                      fontFamily: FONT_AR,
                                      fontSize: 12,
                                      fontWeight: 700,
                                      color: LIGHT_THEME.textSecondary,
                                      background: "#FFFFFF",
                                      border: `1px solid ${col.accent}33`,
                                      borderRadius: 8,
                                      padding: "4px 7px",
                                      lineHeight: 1.35,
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
                    );
                  })}
                </div>

                <CueCalloutBanner
                  state={calloutState}
                  icon="⚡"
                  title="البرنامج = تعليمات متسلسلة تحل مشكلة — يفهمها الإنسان ويترجمها الحاسب ويعطينا النتائج المطلوبة"
                  accent="#059669"
                  bg="#D1FAE5"
                  pill={<CalmBadge label="Syntax + Semantics" accent="#059669" bg="#FFFFFF" />}
                />

                <div style={{ position: "relative", flex: 1, minHeight: 130 }}>
                  {!calloutState.isEntered && (
                    <Scene01SyntaxVsSemanticsDemoBeat
                      frame={frame}
                      fps={fps}
                      startSec={cues.compareCards[0].enterSec - 0.18}
                      endSec={cues.bridgeCallout.enterSec + 0.12}
                    />
                  )}
                  {calloutState.isEntered && (
                    <Scene01HumanToMachineBridgeBeat
                      frame={frame}
                      fps={fps}
                      startSec={cues.bridgeCallout.enterSec - 0.18}
                      endSec={duration / fps - 0.15}
                    />
                  )}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 02: 5 AXES OF PROGRAMMING LANGUAGES CLASSIFICATION (FIG 1-1)
// =========================================================================
const Scene02FiveAxes = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene2.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const axisStates = getGroupCueStates(frame, fps, duration, cues.axes, {
    dimOpacity: 0.48,
    activeScale: 1.018,
    distance: 14,
    exitFrames: 11,
  });

  const axes = [
    {
      num: 1,
      ar: "مستوى الترميز",
      en: "Coding Level",
      desc: <>منخفضة (الآلة والتجميع) · متوسطة (<Ltr accent="#4F46E5">C</Ltr>) · عالية (<Ltr accent="#4F46E5">Python / Java</Ltr>)</>,
      col: "#4F46E5",
      bg: "#EEF2FF",
    },
    {
      num: 2,
      ar: "طريقة معالجة التعليمات",
      en: "Execution Model",
      desc: <>مترجمة (<Ltr accent="#0284C7">Compiled</Ltr>) · مفسّرة (<Ltr accent="#0284C7">Interpreted</Ltr>) · هجينة (<Ltr accent="#0284C7">Hybrid / JIT</Ltr>)</>,
      col: "#0284C7",
      bg: "#E0F2FE",
    },
    {
      num: 3,
      ar: "أسلوب هيكلة الكود",
      en: "Paradigm",
      desc: <>وظيفية (<Ltr accent="#059669">Functional</Ltr>) · إجرائية (<Ltr accent="#059669">Procedural</Ltr>) · كائنية التوجه (<Ltr accent="#059669">OOP</Ltr>)</>,
      col: "#059669",
      bg: "#D1FAE5",
    },
    {
      num: 4,
      ar: "مجالات الاستخدام",
      en: "Domain Scope",
      desc: <>عامة الغرض (<Ltr accent="#D97706">General Purpose</Ltr>) · خاصة الغرض (<Ltr accent="#D97706">DSL</Ltr>)</>,
      col: "#D97706",
      bg: "#FEF3C7",
    },
    {
      num: 5,
      ar: "طريقة كتابة الأكواد",
      en: "Representation",
      desc: <>نصية (<Ltr accent="#7C3AED">Text-based</Ltr>) · رسومية مرئية (<Ltr accent="#7C3AED">Scratch / Blockly / PLC</Ltr>)</>,
      col: "#7C3AED",
      bg: "#EDE9FE",
    },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="تصنيف لغات البرمجة (1-1)"
      sceneNum={2}
      from={from}
      duration={duration}
      audioFile="audio/scene2.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.stickerBooks.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.axes[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.axes[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.axes[2].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.axes[3].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.axes[4].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="كتاب تصميم البرامج ص 3 + محاضرة د. إيهاب صبري"
              title="خريطة المحاور الخمسة لتصنيف لغات البرمجة"
              subtitle="كل لغة برمجة تُحدد هويتها ومكانتها عبر هذه المحاور الخمسة المعتمدة في المنهج."
            />
          </div>
          <AnimatedSticker
            name="books"
            size={48}
            delay={secToFrame(cues.stickerBooks.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {!axisStates[0].isEntered && (
          <Scene02IntroBeat frame={frame} fps={fps} endSec={cues.axes[0].enterSec + 0.12} />
        )}

        {axisStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 5.5, fontFamily: FONT_AR }}>
              {axes.map((ax, idx) => {
                const st = axisStates[idx];
                if (!st.isEntered) return null;
                return (
                  <CueMotionBox key={ax.num} state={st}>
                    <SurfaceCard
                      padding="6.5px 12px"
                      borderAccent={st.isActive ? ax.col : `${ax.col}55`}
                      bg={st.isActive ? ax.bg : "#FFFFFF"}
                      style={{
                        direction: "rtl",
                        boxShadow: st.isActive ? `0 8px 18px -6px ${ax.col}38` : undefined,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                        <span style={{ fontSize: 14.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
                          {ax.num}. {ax.ar}
                        </span>
                        <Ltr accent={ax.col}>{ax.en}</Ltr>
                      </div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{ax.desc}</div>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>

            <div style={{ position: "relative", flex: 1, minHeight: 135 }}>
              <Scene02AxisSpotlightBeat
                frame={frame}
                fps={fps}
                startSec={cues.axes[0].enterSec - 0.18}
                endSec={duration / fps - 0.15}
              />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 03: AXIS 1 — LOW, MID, HIGH LEVEL (25 + 123 EXAMPLE, P.4-5)
// =========================================================================
const Scene03CodingLevels = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene3.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const levelStates = getGroupCueStates(frame, fps, duration, cues.levels, {
    dimOpacity: 0.46,
    activeScale: 1.018,
    distance: 15,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.midLevelCallout, { distance: 14, exitFrames: 10 });

  const levels = [
    {
      title: <>1. منخفضة: لغة الآلة (<Ltr accent="#DC2626">Machine Language</Ltr>)</>,
      code: "B82301  |  052500",
      desc: "اللغة الأصيلة الوحيدة التي يفهمها المعالج مباشرة بالنظام الثنائي (0 و 1).",
      col: "#DC2626",
      bg: "#FFE4E6",
    },
    {
      title: <>2. منخفضة: لغة التجميع (<Ltr accent="#D97706">Assembly</Ltr>)</>,
      code: "MOV AX, 123  |  ADD AX, 25",
      desc: <>رموز مختصرة بدون حلقات أو شروط جاهزة وتحتاج برنامج المجمّع <Ltr accent="#D97706">Assembler</Ltr>.</>,
      col: "#D97706",
      bg: "#FEF3C7",
    },
    {
      title: <>3. عالية المستوى (<Ltr accent="#059669">Python / Java / C++</Ltr>)</>,
      code: "int num = 25 + 123;",
      desc: "قريبة من الإنجليزية، توفر الحلقات والشروط والإجرائيات وإدارة الذاكرة.",
      col: "#059669",
      bg: "#D1FAE5",
    },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="المحور 1: مستوى الترميز"
      sceneNum={3}
      from={from}
      duration={duration}
      audioFile="audio/scene3.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.levels[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.levels[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.levels[2].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.midLevelCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="مقارنة مثال جمع 25 + 123 (ص 4–5)"
              title="من لغة الآلة إلى اللغات عالية المستوى"
              subtitle="كلما ارتفع المستوى ابتعدنا عن تفاصيل العتاد واقتربنا من صياغة البشر."
            />
          </div>
          <AnimatedSticker
            name="gear"
            size={48}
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
        {!levelStates[0].isEntered && (
          <Scene03LevelSpectrumBeat frame={frame} fps={fps} endSec={cues.levels[0].enterSec + 0.12} />
        )}

        {levelStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: FONT_AR }}>
              {levels.map((lv, idx) => {
                const st = levelStates[idx];
                if (!st.isEntered) return null;
                return (
                  <CueMotionBox key={idx} state={st}>
                    <SurfaceCard
                      borderAccent={st.isActive ? lv.col : `${lv.col}55`}
                      bg={st.isActive ? lv.bg : "#FFFFFF"}
                      padding="7px 12px"
                      style={{
                        fontFamily: FONT_AR,
                        boxShadow: st.isActive ? `0 8px 18px -6px ${lv.col}36` : undefined,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                        <span style={{ fontSize: 14.2, fontWeight: 900, color: lv.col }}>{lv.title}</span>
                      </div>
                      <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 12.8, fontWeight: 700, background: "#0F172A", color: "#38BDF8", padding: "4px 9px", borderRadius: 7, marginBottom: 3 }}>
                        {lv.code}
                      </div>
                      <div style={{ fontSize: 12.2, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{lv.desc}</div>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>

            <CueCalloutBanner
              state={calloutState}
              icon="⚖️"
              title={<>لغة <Ltr accent="#4F46E5">C</Ltr> متوسطة المستوى: تجمع سهولة الهياكل العالية مع إدارة الذاكرة والمؤشرات.</>}
              pill={<Ltr accent="#4F46E5">Mid-Level C</Ltr>}
              accent="#4F46E5"
              bg="#E0E7FF"
            />

            <div style={{ position: "relative", flex: 1, minHeight: 140 }}>
              <Scene03LevelDemoBeat
                frame={frame}
                fps={fps}
                stage="machine"
                startSec={cues.levels[0].enterSec - 0.18}
                endSec={cues.levels[1].enterSec + 0.12}
              />
              <Scene03LevelDemoBeat
                frame={frame}
                fps={fps}
                stage="assembly"
                startSec={cues.levels[1].enterSec - 0.18}
                endSec={cues.levels[2].enterSec + 0.12}
              />
              <Scene03LevelDemoBeat
                frame={frame}
                fps={fps}
                stage="high"
                startSec={cues.levels[2].enterSec - 0.18}
                endSec={cues.midLevelCallout.enterSec + 0.12}
              />
              <Scene03LevelDemoBeat
                frame={frame}
                fps={fps}
                stage="mid_c"
                startSec={cues.midLevelCallout.enterSec - 0.18}
                endSec={duration / fps - 0.15}
              />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 04: AXIS 2 — COMPILED VS INTERPRETED (FIG 1-2 & 1-3)
// =========================================================================
const Scene04CompiledVsInterpreted = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene4.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const flowState = getCueElementState(frame, fps, duration, cues.flowDiagram, { distance: 18, exitFrames: 11 });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards, {
    dimOpacity: 0.44,
    activeScale: 1.02,
    distance: 18,
    exitFrames: 11,
  });

  const qStrength = getHighlightStrength(frame, fps, cues.flowDiagram.queryHighlights);
  const dStrength = getHighlightStrength(frame, fps, cues.flowDiagram.dbmsHighlights);
  const fStrength = getHighlightStrength(frame, fps, cues.flowDiagram.forwardFlowWindows);
  const rStrength = getHighlightStrength(frame, fps, cues.flowDiagram.returnFlowWindows);
  const activeStage = qStrength >= 0.4 ? 0 : dStrength >= 0.4 ? 2 : -1;
  const activeFlow = fStrength >= 0.4 ? "forward" : rStrength >= 0.4 ? "return" : "none";

  const compareCols = [
    {
      badge: <>اللغات المترجمة <Ltr accent="#4F46E5">Compiled</Ltr></>,
      title: <Ltr accent="#4F46E5">C / C++ / Go / Swift / Fortran / COBOL</Ltr>,
      accent: "#4F46E5",
      bg: "#E0E7FF",
      items: [
        "يمسح الكود كاملاً ويحسّنه وينتج ملفاً تنفيذياً بلغة الآلة.",
        "سرعة تنفيذ فائقة ويلتقط أخطاء الصياغة قبل التشغيل.",
        "لا يشتغل البرنامج إطلاقاً إذا بقي خطأ نحو واحد.",
      ],
    },
    {
      badge: <>اللغات المفسّرة <Ltr accent="#0284C7">Interpreted</Ltr></>,
      title: <Ltr accent="#0284C7">Python / JS / Perl / MATLAB / Basic</Ltr>,
      accent: "#0284C7",
      bg: "#E0F2FE",
      items: [
        "يقرأ وينفذ سطراً بسطر مثل المترجم الشفهي الفوري.",
        "يبدأ التشغيل أسرع وتسهل تعديل الكود أثناء التطوير.",
        "أبطأ في التنفيذ ويتوقف فوراً عند مصادفة أول خطأ.",
      ],
    },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="المترجم vs المفسّر"
      sceneNum={4}
      from={from}
      duration={duration}
      audioFile="audio/scene4.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.flowDiagram.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerZap.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.compareCards[1].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="شكلا (2-1) و (3-1) في الكتاب ص 5–6"
              title={
                <>
                  المترجم (<Ltr accent="#059669">Compiler</Ltr>) مقابل المفسّر (<Ltr accent="#0284C7">Interpreter</Ltr>)
                </>
              }
              subtitle="الفرق الجوهري بين ترجمة الملف كاملاً قبل التشغيل والتنفيذ سطراً بسطر."
            />
          </div>
          <AnimatedSticker
            name="zap"
            size={48}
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
        {!flowState.isEntered && (
          <Scene04IntroBeat frame={frame} fps={fps} endSec={cues.flowDiagram.enterSec + 0.12} />
        )}

        {flowState.isEntered && (
          <>
            <CueMotionBox state={flowState}>
              <HeroStage accent="#059669" bgTint="#FFFFFF" padding="6px 8px" breatheAmplitude={0}>
                <AnimatedFlowDiagram
                  leftNode={{ icon: "📄", title: "hello.c", subtitle: "كود المصدر", color: "#4F46E5" }}
                  rightNode={{ icon: "⚙️", title: "hello.exe", subtitle: "تنفيذ فائق", color: "#059669" }}
                  forwardLabel="Compiler (All Code + Opt)"
                  returnLabel="Catch Syntax Errors Before Run"
                  activeStage={activeStage}
                  activeFlow={activeFlow}
                  forwardColor="#4F46E5"
                  returnColor="#059669"
                />
              </HeroStage>
            </CueMotionBox>

            <div
              dir="rtl"
              style={{
                display: (frame / fps >= cues.flowDiagram.compilerStageSec - 0.18 && frame / fps < cues.compareCards[1].enterSec + 0.12) ? "none" : "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 9,
              }}
            >
              {compareCols.map((col, idx) => {
                const st = compareStates[idx];
                return (
                  <div key={idx} style={{ position: "relative", minHeight: 155 }}>
                    {idx === 1 && !st.isEntered && (
                      <Scene04CompilerSideBeat
                        frame={frame}
                        fps={fps}
                        startSec={cues.compareCards[0].enterSec + 0.02}
                        endSec={cues.compareCards[1].enterSec + 0.12}
                      />
                    )}
                    {st.isEntered && (
                      <CueMotionBox state={st} style={{ height: "100%" }}>
                        <SurfaceCard
                          padding="8px 10px"
                          borderAccent={st.isActive ? col.accent : `${col.accent}55`}
                          bg={col.bg}
                          style={{
                            direction: "rtl",
                            height: "100%",
                            boxSizing: "border-box",
                            boxShadow: st.isActive ? `0 10px 22px -6px ${col.accent}36` : undefined,
                          }}
                        >
                          <div style={{ marginBottom: 4 }}>
                            <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 10.8, padding: "2px 8px" }} />
                          </div>
                          <div style={{ fontFamily: FONT_AR, fontSize: 12.6, fontWeight: 900, color: LIGHT_THEME.textPrimary, marginBottom: 4 }}>
                            {col.title}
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
                );
              })}
            </div>

            <div style={{ position: "relative", flex: 1, minHeight: 125 }}>
              <Scene04ExecutionVisualBeat
                frame={frame}
                fps={fps}
                stage="compiled_langs"
                startSec={cues.flowDiagram.enterSec - 0.18}
                endSec={cues.flowDiagram.compilerStageSec + 0.12}
              />
              <Scene04ExecutionVisualBeat
                frame={frame}
                fps={fps}
                stage="compiler_pipe"
                startSec={cues.flowDiagram.compilerStageSec - 0.18}
                endSec={cues.compareCards[1].enterSec + 0.12}
              />
              <Scene04ExecutionVisualBeat
                frame={frame}
                fps={fps}
                stage="interpreter_live"
                startSec={cues.compareCards[1].enterSec - 0.18}
                endSec={duration / fps - 0.15}
              />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 05: HYBRID LANGUAGES (JIT) & RUNTIME CONCEPT
// =========================================================================
const Scene05HybridRuntime = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene5.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const pipelineState = getCueElementState(frame, fps, duration, cues.pipeline, { distance: 16, exitFrames: 11 });
  const nodeStates = getGroupCueStates(frame, fps, duration, cues.pipeline.nodes, {
    dimOpacity: 0.48,
    activeScale: 1.04,
    distance: 14,
    exitFrames: 10,
  });
  const runtimeState = getCueElementState(frame, fps, duration, cues.runtimeCard, { distance: 16, exitFrames: 11 });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards, {
    dimOpacity: 0.46,
    activeScale: 1.02,
    distance: 16,
    exitFrames: 11,
  });

  const stages = [
    { icon: "☕", title: "كود المصدر", sub: "Java / C# / F#", color: "#4F46E5" },
    { icon: "📦", title: "لغة وسيطة", sub: "Bytecode", color: "#0284C7" },
    { icon: "⚡", title: "المفسّر الفوري", sub: "JIT Compiler", color: "#D97706" },
    { icon: "🖥️", title: "المعالج CPU", sub: "Fast Runtime", color: "#059669" },
  ];

  const compareCols = [
    {
      badge: <>في المترجمة <Ltr accent="#059669">Compiled</Ltr></>,
      title: "أخطاء تشغيل أقل",
      accent: "#059669",
      bg: "#D1FAE5",
      items: [
        <>لا يبدأ <Ltr accent="#059669">Runtime</Ltr> إلا بعد انتهاء المترجم من تنقيح الكود وتحويله للآلة.</>,
      ],
    },
    {
      badge: <>في المفسّرة <Ltr accent="#D97706">Interpreted</Ltr></>,
      title: "زمن التنفيذ = القراءة",
      accent: "#D97706",
      bg: "#FEF3C7",
      items: [
        "زمن التنفيذ هو نفسه زمن قراءة وتفسير الكود سطراً بسطر.",
      ],
    },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="اللغات الهجينة و Runtime"
      sceneNum={5}
      from={from}
      duration={duration}
      audioFile="audio/scene5.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.pipeline.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.pipeline.nodes[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="zap" at={secToFrame(cues.pipeline.nodes[2].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.runtimeCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.compareCards[0].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge={<>أمثلة الهجينة: <Ltr accent="#0284C7">Java · C# · F# · VB · Erlang</Ltr></>}
              title="كيف تجمع اللغات الهجينة بين السرعة والمرونة؟"
              subtitle={
                <>
                  مرحلة وسيطة إلى <Ltr accent="#0284C7">Bytecode</Ltr> ثم تحسين فوري بالمعالج عبر <Ltr accent="#D97706">JIT Compiler</Ltr>.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="laptop"
            size={48}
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
        {!pipelineState.isEntered && (
          <Scene05HybridIntroBeat frame={frame} fps={fps} endSec={cues.pipeline.enterSec + 0.12} />
        )}

        {pipelineState.isEntered && (
          <>
            <CueMotionBox state={pipelineState}>
              <HeroStage accent="#0284C7" bgTint="#FFFFFF" padding="8px 10px" breatheAmplitude={0}>
                <PipelineNodesDiagram nodes={stages} nodeStates={nodeStates} accent="#0284C7" />
              </HeroStage>
            </CueMotionBox>

            {!runtimeState.isEntered && (
              <div style={{ position: "relative", flex: 1, minHeight: 195 }}>
                <Scene05HybridLangsBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.pipeline.enterSec - 0.18}
                  endSec={cues.pipeline.nodes[1].enterSec + 0.12}
                />
                <Scene05JitPipelineBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.pipeline.nodes[1].enterSec - 0.18}
                  endSec={cues.runtimeCard.enterSec + 0.12}
                />
              </div>
            )}

            {runtimeState.isEntered && (
              <>
                <CueMotionBox state={runtimeState}>
                  <SurfaceCard
                    borderAccent={runtimeState.isActive ? "#4F46E5" : "#4F46E566"}
                    bg="#E0E7FF"
                    padding="9px 13px"
                    style={{
                      fontFamily: FONT_AR,
                      boxShadow: runtimeState.isActive ? "0 10px 22px -6px #4F46E538" : undefined,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                      <span style={{ fontSize: 15.5, fontWeight: 900, color: "#312E81" }}>مصطلح امتحاني مهم: زمن التنفيذ</span>
                      <Ltr accent="#4F46E5">Runtime</Ltr>
                    </div>
                    <div style={{ fontSize: 13.2, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.45 }}>
                      هو الزمن الحقيقي لتنفيذ التعليمات البرمجية فعلياً على الحاسب الآلي:
                    </div>
                  </SurfaceCard>
                </CueMotionBox>

                {!compareStates[0].isEntered && (
                  <div style={{ position: "relative", flex: 1, minHeight: 170 }}>
                    <Scene05RuntimeDefinitionBeat
                      frame={frame}
                      fps={fps}
                      startSec={cues.runtimeCard.enterSec - 0.18}
                      endSec={cues.compareCards[0].enterSec + 0.12}
                    />
                  </div>
                )}

                {compareStates[0].isEntered && (
                  <>
                    <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                      {compareCols.map((col, idx) => {
                        const st = compareStates[idx];
                        return (
                          <div key={col.title} style={{ position: "relative", minHeight: 105 }}>
                            {idx === 1 && !st.isEntered && (
                              <Scene05CompiledRuntimeSideBeat
                                frame={frame}
                                fps={fps}
                                startSec={cues.compareCards[0].enterSec + 0.02}
                                endSec={cues.compareCards[1].enterSec + 0.12}
                              />
                            )}
                            {st.isEntered && (
                              <CueMotionBox state={st} style={{ height: "100%" }}>
                                <SurfaceCard
                                  padding="8px 11px"
                                  borderAccent={st.isActive ? col.accent : `${col.accent}55`}
                                  bg={col.bg}
                                  style={{ direction: "rtl", height: "100%", boxSizing: "border-box" }}
                                >
                                  <div style={{ marginBottom: 4 }}>
                                    <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 11, padding: "2px 8px" }} />
                                  </div>
                                  <div style={{ fontFamily: FONT_AR, fontSize: 14, fontWeight: 900, color: LIGHT_THEME.textPrimary, marginBottom: 4 }}>
                                    {col.title}
                                  </div>
                                  {col.items.map((item, j) => (
                                    <div
                                      key={j}
                                      style={{
                                        fontFamily: FONT_AR,
                                        fontSize: 12.2,
                                        fontWeight: 700,
                                        color: LIGHT_THEME.textSecondary,
                                        background: "#FFFFFF",
                                        border: `1px solid ${col.accent}33`,
                                        borderRadius: 8,
                                        padding: "5px 8px",
                                        lineHeight: 1.38,
                                      }}
                                    >
                                      {item}
                                    </div>
                                  ))}
                                </SurfaceCard>
                              </CueMotionBox>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div style={{ position: "relative", flex: 1, minHeight: 135 }}>
                      {!compareStates[1].isEntered && (
                        <Scene05RuntimeTimelineBeat
                          frame={frame}
                          fps={fps}
                          stage="compiled"
                          startSec={cues.compareCards[0].enterSec - 0.18}
                          endSec={cues.compareCards[1].enterSec + 0.12}
                        />
                      )}
                      {compareStates[1].isEntered && (
                        <Scene05RuntimeTimelineBeat
                          frame={frame}
                          fps={fps}
                          stage="interpreted"
                          startSec={cues.compareCards[1].enterSec - 0.18}
                          endSec={duration / fps - 0.15}
                        />
                      )}
                    </div>
                  </>
                )}
              </>
            )}
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 06: AXIS 3 — FUNCTIONAL VS PROCEDURAL PROGRAMMING
// =========================================================================
const Scene06FunctionalVsProcedural = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene6.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards, {
    dimOpacity: 0.45,
    activeScale: 1.02,
    distance: 16,
    exitFrames: 11,
  });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 16, exitFrames: 11 });

  const fsharpHi = getHighlightStrength(frame, fps, cues.codePanel.fsharpHighlights) > 0.25;
  const cHi = getHighlightStrength(frame, fps, cues.codePanel.cHighlights) > 0.25;
  const activeLine = cHi ? 4 : fsharpHi ? 1 : -1;

  const fsharpCode = [
    [{ t: "// Functional F# (No traditional loops)", c: S.comment }],
    [{ t: "printfn ", c: S.keyword, b: true }, { t: "\"Hello, world!\"", c: S.string }],
  ];
  const cCode = [
    [{ t: "/* Procedural C (p. 8) */", c: S.comment }],
    [{ t: "#include ", c: S.keyword }, { t: "<stdio.h>", c: S.string }],
    [{ t: "int ", c: S.keyword, b: true }, { t: "main", c: S.func }, { t: "() { ", c: S.plain }, { t: "printf", c: S.func }, { t: "(\"Hello\"); }", c: S.string }],
  ];

  const compareCols = [
    {
      badge: <>الوظيفية <Ltr accent="#7C3AED">Functional</Ltr></>,
      title: <Ltr accent="#7C3AED">F# · Haskell · Erlang · Elixir · Common Lisp</Ltr>,
      accent: "#7C3AED",
      bg: "#EDE9FE",
      items: [
        "تجمع التعليمات في دوال تقبل وسطاء وتعيد قيماً.",
        <>لا تستخدم حلقات أو شروطاً تقليدية بل الدوال التعاودية <Ltr accent="#7C3AED">Recursion</Ltr>.</>,
        "تكاد تخلو من الثغرات وتتفوق في البرمجة المتوازية.",
      ],
    },
    {
      badge: <>الإجرائية <Ltr accent="#0284C7">Procedural</Ltr></>,
      title: <Ltr accent="#0284C7">C · Pascal · Fortran · BASIC</Ltr>,
      accent: "#0284C7",
      bg: "#E0F2FE",
      items: [
        "تُجمع التعليمات في إجرائيات تُستدعى في أي موضع.",
        "تسمح بالكامل بالتسلسل والحلقات والعبارات الشرطية.",
        "أسلوب كلاسيكي منظم لتقسيم المهام الكبيرة إلى إجراءات.",
      ],
    },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="الوظيفية vs الإجرائية"
      sceneNum={6}
      from={from}
      duration={duration}
      audioFile="audio/scene6.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.compareCards[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.compareCards[1].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="أسلوب هيكلة الكود (ص 7–8)"
              title="البرمجة الوظيفية مقابل البرمجة الإجرائية"
              subtitle="دوال تعاودية خالية من الثغرات مقابل إجرائيات تعتمد التسلسل والحلقات."
            />
          </div>
          <AnimatedSticker
            name="sparkles"
            size={48}
            delay={secToFrame(cues.stickerSparkles.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {!compareStates[0].isEntered && (
          <Scene06ParadigmIntroBeat frame={frame} fps={fps} endSec={cues.compareCards[0].enterSec + 0.12} />
        )}

        {compareStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
              {compareCols.map((col, idx) => {
                const st = compareStates[idx];
                return (
                  <div key={idx} style={{ position: "relative", minHeight: 165 }}>
                    {idx === 1 && !st.isEntered && (
                      <Scene06FunctionalSideBeat
                        frame={frame}
                        fps={fps}
                        startSec={cues.compareCards[0].enterSec + 0.02}
                        endSec={cues.compareCards[1].enterSec + 0.12}
                      />
                    )}
                    {st.isEntered && (
                      <CueMotionBox state={st} style={{ height: "100%" }}>
                        <SurfaceCard
                          padding="8px 10px"
                          borderAccent={st.isActive ? col.accent : `${col.accent}55`}
                          bg={col.bg}
                          style={{
                            direction: "rtl",
                            height: "100%",
                            boxSizing: "border-box",
                            boxShadow: st.isActive ? `0 10px 22px -6px ${col.accent}36` : undefined,
                          }}
                        >
                          <div style={{ marginBottom: 4 }}>
                            <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 10.8, padding: "2px 8px" }} />
                          </div>
                          <div style={{ fontFamily: FONT_AR, fontSize: 12.2, fontWeight: 900, color: LIGHT_THEME.textPrimary, marginBottom: 4 }}>
                            {col.title}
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
                );
              })}
            </div>

            {!codeState.isEntered && (
              <div style={{ position: "relative", flex: 1, minHeight: 170 }}>
                <Scene06RecursionVisualBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.compareCards[0].enterSec - 0.18}
                  endSec={cues.codePanel.enterSec + 0.12}
                />
              </div>
            )}

            {codeState.isEntered && (
              <>
                <CueMotionBox state={codeState}>
                  <LiveCodePanel
                    filename="fsharp_vs_c.txt"
                    languageBadge="F# & C"
                    lines={[...fsharpCode, ...cCode]}
                    charsPerFrame={1.8}
                    startFrame={secToFrame(cues.codePanel.enterSec, fps)}
                    activeLine={activeLine}
                    accent="#059669"
                    fontSize={12.4}
                  />
                </CueMotionBox>

                <div style={{ position: "relative", flex: 1, minHeight: 120 }}>
                  {!compareStates[1].isEntered && (
                    <Scene06BottomComparisonBeat
                      frame={frame}
                      fps={fps}
                      stage="functional"
                      startSec={cues.codePanel.enterSec - 0.18}
                      endSec={cues.compareCards[1].enterSec + 0.12}
                    />
                  )}
                  {compareStates[1].isEntered && (
                    <Scene06BottomComparisonBeat
                      frame={frame}
                      fps={fps}
                      stage="procedural"
                      startSec={cues.compareCards[1].enterSec - 0.18}
                      endSec={duration / fps - 0.15}
                    />
                  )}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 07: AXIS 3 CONT. — OOP (ENCAPSULATION, INHERITANCE, POLYMORPHISM)
// =========================================================================
const Scene07OopPillars = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene7.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 16, exitFrames: 11 });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards, {
    dimOpacity: 0.45,
    activeScale: 1.02,
    distance: 16,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.callout, { distance: 14, exitFrames: 10 });

  const csharpLines = [
    [{ t: "// C# OOP Example (p. 9)", c: S.comment }],
    [{ t: "class ", c: S.keyword, b: true }, { t: "Program ", c: S.func }, { t: "{ ", c: S.plain }, { t: "static void ", c: S.keyword }, { t: "Main", c: S.func }, { t: "() {", c: S.plain }],
    [{ t: "  Console.WriteLine(", c: S.func }, { t: "\"Hello, World!\"", c: S.string }, { t: "); } }", c: S.plain }],
  ];

  const compareCols = [
    {
      badge: <>1. الوراثة <Ltr accent="#4F46E5">Inheritance</Ltr></>,
      title: "أب: مركبات ← سيارة وزورق",
      accent: "#4F46E5",
      bg: "#E0E7FF",
      items: [
        "يرث الابن الصفات المشتركة كالمحرك والهيكل من الكائن الأب.",
        "يحتفظ كل كائن بصفاته ووظائفه الخاصة به.",
      ],
    },
    {
      badge: <>2. تعدد الأشكال <Ltr accent="#059669">Polymorphism</Ltr></>,
      title: "نفس الدالة: التحرك()",
      accent: "#059669",
      bg: "#D1FAE5",
      items: [
        "نفس اسم الإجرائية لوظيفة مشتركة بين كائنات مختلفة.",
        "القط (يمشي على اليابسة) والسمكة (تسبح في الماء).",
      ],
    },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="البرمجة كائنية التوجه OOP"
      sceneNum={7}
      from={from}
      duration={duration}
      audioFile="audio/scene7.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.callout.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.compareCards[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.compareCards[1].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge={<Ltr accent="#4F46E5">Python · Java · C++ · C# · Ruby · Swift</Ltr>}
              title="تغليف الكائنات والوراثة وتعدد الأشكال"
              subtitle="كل كائن يغلف المتغيرات والعمليات في وحدة مستقلة قابلة لإعادة الاستخدام."
            />
          </div>
          <AnimatedSticker
            name="package_box"
            size={48}
            delay={secToFrame(cues.stickerPackage.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {!codeState.isEntered && (
          <Scene07OopLanguagesBeat frame={frame} fps={fps} endSec={cues.codePanel.enterSec + 0.12} />
        )}

        {codeState.isEntered && (
          <>
            {compareStates[0].isEntered && (
              <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
                {compareCols.map((col, idx) => {
                  const st = compareStates[idx];
                  return (
                    <div key={idx} style={{ position: "relative", minHeight: 136 }}>
                      {idx === 1 && !st.isEntered && (
                        <Scene07InheritanceSideBeat
                          frame={frame}
                          fps={fps}
                          startSec={cues.compareCards[0].enterSec + 0.02}
                          endSec={cues.compareCards[1].enterSec + 0.12}
                        />
                      )}
                      {st.isEntered && (
                        <CueMotionBox state={st} style={{ height: "100%" }}>
                          <SurfaceCard
                            padding="8px 10px"
                            borderAccent={st.isActive ? col.accent : `${col.accent}55`}
                            bg={col.bg}
                            style={{
                              direction: "rtl",
                              height: "100%",
                              boxSizing: "border-box",
                              boxShadow: st.isActive ? `0 10px 22px -6px ${col.accent}38` : undefined,
                            }}
                          >
                            <div style={{ marginBottom: 3 }}>
                              <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 10.8, padding: "2px 8px" }} />
                            </div>
                            <div style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary, marginBottom: 4 }}>
                              {col.title}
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
                  );
                })}
              </div>
            )}

            <CueMotionBox state={codeState}>
              <LiveCodePanel
                filename="Program.cs"
                languageBadge="C# OOP"
                lines={csharpLines}
                charsPerFrame={2.0}
                startFrame={secToFrame(cues.codePanel.enterSec, fps)}
                activeLine={codeState.isActive ? 1 : -1}
                accent="#4F46E5"
                fontSize={12.4}
              />
            </CueMotionBox>

            <CueCalloutBanner
              state={calloutState}
              icon="✓"
              title="الكائن يجمع الصفات والوظائف معاً في وحدة قابلة لإعادة الاستخدام"
              accent="#4F46E5"
              bg="#E0E7FF"
              pill={<Ltr accent="#4F46E5">Encapsulation</Ltr>}
            />

            <div style={{ position: "relative", flex: 1, minHeight: 125 }}>
              {!compareStates[0].isEntered && (
                <Scene07EncapsulationBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.codePanel.enterSec - 0.18}
                  endSec={cues.compareCards[0].enterSec + 0.12}
                />
              )}
              {compareStates[0].isEntered && !compareStates[1].isEntered && (
                <Scene07OopVisualDemoBeat
                  frame={frame}
                  fps={fps}
                  stage="inheritance"
                  startSec={cues.compareCards[0].enterSec - 0.18}
                  endSec={cues.compareCards[1].enterSec + 0.12}
                />
              )}
              {compareStates[1].isEntered && (
                <Scene07OopVisualDemoBeat
                  frame={frame}
                  fps={fps}
                  stage="polymorphism"
                  startSec={cues.compareCards[1].enterSec - 0.18}
                  endSec={duration / fps - 0.15}
                />
              )}
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 08: AXES 4 & 5 — SCOPE (GENERAL/DSL) & WRITING STYLE (TEXT/VISUAL)
// =========================================================================
const Scene08ScopeAndVisual = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene8.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards, {
    dimOpacity: 0.45,
    activeScale: 1.02,
    distance: 16,
    exitFrames: 11,
  });
  const axis5State = getCueElementState(frame, fps, duration, cues.axis5Card, { distance: 16, exitFrames: 11 });
  const textHi = getHighlightStrength(frame, fps, cues.axis5Card.textHighlights) > 0.25;
  const visualHi = getHighlightStrength(frame, fps, cues.axis5Card.visualHighlights) > 0.25;

  const compareCols = [
    {
      badge: <>محور 4: عامة الغرض <Ltr accent="#059669">General</Ltr></>,
      title: <Ltr accent="#059669">Python · Java · C · C++ · Ruby</Ltr>,
      accent: "#059669",
      bg: "#D1FAE5",
      items: [
        "الويب والذكاء الاصطناعي والروبوتات واللوحات الإلكترونية.",
        <><Ltr accent="#0284C7">Arduino</Ltr>: لغات <Ltr accent="#0284C7">C / C++ / Java</Ltr>.</>,
        <><Ltr accent="#059669">Raspberry Pi</Ltr>: لغة <Ltr accent="#059669">Python</Ltr> (و <Ltr accent="#7C3AED">Scratch</Ltr>).</>,
      ],
    },
    {
      badge: <>محور 4: خاصة الغرض <Ltr accent="#D97706">DSL</Ltr></>,
      title: "مهام وأنظمة محددة بكفاءة",
      accent: "#D97706",
      bg: "#FEF3C7",
      items: [
        <><Ltr accent="#059669">Kotlin</Ltr> (أندرويد) · <Ltr accent="#0284C7">Swift / Objective-C</Ltr> (آبل).</>,
        <><Ltr accent="#4F46E5">PHP / ASP.Net</Ltr> (خادم الويب).</>,
        <><Ltr accent="#D97706">SQL</Ltr> (قواعد البيانات) · <Ltr accent="#D97706">Verilog</Ltr> (العتاد).</>,
      ],
    },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="مجالات اللغات وكتابتها"
      sceneNum={8}
      from={from}
      duration={duration}
      audioFile="audio/scene8.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.compareCards[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.compareCards[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.axis5Card.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="المحوران الرابع والخامس (ص 9–10)"
              title="لغات عامة مقابل خاصة، ونصية مقابل رسومية"
              subtitle="من برمجة الأردوينو وراسبيري باي إلى المكعبات الرسومية والمتحكمات المنطقية."
            />
          </div>
          <AnimatedSticker
            name="rocket"
            size={48}
            delay={secToFrame(cues.stickerRocket.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {!compareStates[0].isEntered && (
          <Scene08Axes45IntroBeat frame={frame} fps={fps} endSec={cues.compareCards[0].enterSec + 0.12} />
        )}

        {compareStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
              {compareCols.map((col, idx) => {
                const st = compareStates[idx];
                return (
                  <div key={idx} style={{ position: "relative", minHeight: 162 }}>
                    {idx === 1 && !st.isEntered && (
                      <Scene08GeneralSideBeat
                        frame={frame}
                        fps={fps}
                        startSec={cues.compareCards[0].enterSec + 0.02}
                        endSec={cues.compareCards[1].enterSec + 0.12}
                      />
                    )}
                    {st.isEntered && (
                      <CueMotionBox state={st} style={{ height: "100%" }}>
                        <SurfaceCard
                          padding="8px 10px"
                          borderAccent={st.isActive ? col.accent : `${col.accent}55`}
                          bg={col.bg}
                          style={{
                            direction: "rtl",
                            height: "100%",
                            boxSizing: "border-box",
                            boxShadow: st.isActive ? `0 10px 22px -6px ${col.accent}36` : undefined,
                          }}
                        >
                          <div style={{ marginBottom: 4 }}>
                            <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 10.8, padding: "2px 8px" }} />
                          </div>
                          <div style={{ fontFamily: FONT_AR, fontSize: 12.6, fontWeight: 900, color: LIGHT_THEME.textPrimary, marginBottom: 4 }}>
                            {col.title}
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
                );
              })}
            </div>

            {!axis5State.isEntered && (
              <div style={{ position: "relative", flex: 1, minHeight: 185 }}>
                <Scene08HardwareDomainsBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.compareCards[0].enterSec - 0.18}
                  endSec={cues.compareCards[1].enterSec + 0.12}
                />
                <Scene08DslDomainsBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.compareCards[1].enterSec - 0.18}
                  endSec={cues.axis5Card.enterSec + 0.12}
                />
              </div>
            )}

            {axis5State.isEntered && (
              <>
                <CueMotionBox state={axis5State}>
                  <SurfaceCard borderAccent="#7C3AED" bg="#EDE9FE" padding="9px 13px" style={{ fontFamily: FONT_AR, direction: "rtl" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                      <span style={{ fontSize: 14.5, fontWeight: 900, color: "#5B21B6" }}>محور 5: طريقة كتابة الأكواد</span>
                      <Ltr accent="#7C3AED">Text vs Visual</Ltr>
                    </div>
                    <div style={{ display: "flex", gap: 9 }}>
                      <div
                        style={{
                          flex: 1,
                          background: textHi ? "#E0E7FF" : "#FFFFFF",
                          padding: "7px 9px",
                          borderRadius: 10,
                          border: `2px solid ${textHi ? "#4F46E5" : "#C4B5FD"}`,
                          fontSize: 12,
                          fontWeight: 700,
                          color: LIGHT_THEME.textSecondary,
                        }}
                      >
                        ⌨️ <b style={{ color: "#0F172A" }}>نصية (<Ltr accent="#4F46E5">Text</Ltr>):</b> تُكتب كأوامر ونصوص برمجية مثل <Ltr accent="#4F46E5">Python</Ltr> و <Ltr accent="#4F46E5">C</Ltr>.
                      </div>
                      <div
                        style={{
                          flex: 1,
                          background: visualHi ? "#D1FAE5" : "#FFFFFF",
                          padding: "7px 9px",
                          borderRadius: 10,
                          border: `2px solid ${visualHi ? "#059669" : "#C4B5FD"}`,
                          fontSize: 12,
                          fontWeight: 700,
                          color: LIGHT_THEME.textSecondary,
                        }}
                      >
                        🧩 <b style={{ color: "#0F172A" }}>رسومية (<Ltr accent="#7C3AED">Visual</Ltr>):</b> سحب وربط الكتل كـ <Ltr accent="#7C3AED">Scratch / Blockly / Alice</Ltr> أو <Ltr accent="#0284C7">Ladder / FBD</Ltr> لبرمجة <Ltr accent="#0284C7">PLC</Ltr>.
                      </div>
                    </div>
                  </SurfaceCard>
                </CueMotionBox>

                <div style={{ position: "relative", flex: 1, minHeight: 130 }}>
                  <Scene08VisualBlocksBeat
                    frame={frame}
                    fps={fps}
                    startSec={cues.axis5Card.enterSec - 0.18}
                    endSec={duration / fps - 0.15}
                  />
                </div>
              </>
            )}
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 09: 6 STAGES OF PROGRAM PLANNING (STAGES 1-3)
// =========================================================================
const Scene09Stages1To3 = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene9.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const stepStates = getGroupCueStates(frame, fps, duration, cues.steps, {
    dimOpacity: 0.48,
    activeScale: 1.018,
    distance: 15,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.algorithmCallout, { distance: 14, exitFrames: 10 });

  const steps = [
    {
      num: 1,
      col: "#4F46E5",
      bg: "#E0E7FF",
      label: "فهم وتحديد وتحليل المشكلة: معرفة المعطيات والنتيجة المطلوبة (مثال السيارة: 700 ألف - 300 ألف = عجز 400 ألف جنيه).",
    },
    {
      num: 2,
      col: "#059669",
      bg: "#D1FAE5",
      label: "إعداد خطة الحل (الخوارزمية): خطوات منطقية كاملة ومفصلة ومحدودة نسبةً للخوارزمي (مثال صب كوب اللبن وفحص فراغ الكرتونة).",
    },
    {
      num: 3,
      col: "#0284C7",
      bg: "#E0F2FE",
      label: <>تصميم مخطط الانسياب (<Ltr accent="#0284C7">Flowchart</Ltr>): تمثيل منطق الحل بصرياً بأشكال قياسية قبل كتابة الكود.</>,
    },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="تخطيط البرنامج (1 إلى 3)"
      sceneNum={9}
      from={from}
      duration={duration}
      audioFile="audio/scene9.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.steps[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.steps[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.algorithmCallout.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.steps[2].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="مراحل حل المشكلة الست · النصف الأول (ص 10–11)"
              title="التفكير المنطقي يسبق كتابة الكود دائماً"
              subtitle="ثلاث مراحل ذهنية وتصميمية تضمن سلامة منطق الحل قبل لمس لوحة المفاتيح."
            />
          </div>
          <AnimatedSticker
            name="brain"
            size={48}
            delay={secToFrame(cues.stickerBrain.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {!stepStates[0].isEntered && (
          <Scene09PlanningIntroBeat frame={frame} fps={fps} endSec={cues.steps[0].enterSec + 0.12} />
        )}

        {stepStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 7, fontFamily: FONT_AR }}>
              {steps.map((step, idx) => {
                const st = stepStates[idx];
                if (!st.isEntered) return null;
                return (
                  <CueMotionBox key={step.num} state={st}>
                    <SurfaceCard
                      padding="8px 12px"
                      borderAccent={st.isActive ? step.col : `${step.col}55`}
                      bg={st.isActive ? step.bg : "#FFFFFF"}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        boxShadow: st.isActive ? `0 8px 18px -6px ${step.col}36` : undefined,
                      }}
                    >
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 9,
                          background: step.col,
                          color: "#FFFFFF",
                          fontFamily: FONT_MONO,
                          fontWeight: 900,
                          fontSize: 14,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {step.num}
                      </div>
                      <div style={{ fontSize: 13.4, fontWeight: 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.4 }}>
                        {step.label}
                      </div>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>

            <CueCalloutBanner
              state={calloutState}
              icon="🥛"
              title="قاعدة الخوارزمية: خطوات محدودة ومرتبة تعالج الاحتمالات الاستثنائية كفراغ الكرتونة."
              pill={<Ltr accent="#059669">Algorithm</Ltr>}
              accent="#059669"
              bg="#D1FAE5"
            />

            <div style={{ position: "relative", flex: 1, minHeight: 145 }}>
              <Scene09StageExampleBeat
                frame={frame}
                fps={fps}
                stage="car"
                startSec={cues.steps[0].enterSec - 0.18}
                endSec={cues.steps[1].enterSec + 0.12}
              />
              <Scene09StageExampleBeat
                frame={frame}
                fps={fps}
                stage="milk"
                startSec={cues.steps[1].enterSec - 0.18}
                endSec={cues.steps[2].enterSec + 0.12}
              />
              <Scene09StageExampleBeat
                frame={frame}
                fps={fps}
                stage="flowchart"
                startSec={cues.steps[2].enterSec - 0.18}
                endSec={duration / fps - 0.15}
              />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 10: 6 STAGES OF PROGRAM PLANNING (STAGES 4-6 + INFOGRAPHIC ERRATUM)
// =========================================================================
const Scene10Stages4To6 = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene10.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const stepStates = getGroupCueStates(frame, fps, duration, cues.steps, {
    dimOpacity: 0.48,
    activeScale: 1.018,
    distance: 15,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.erratumCallout, { distance: 14, exitFrames: 10 });

  const steps = [
    {
      num: 4,
      col: "#4F46E5",
      bg: "#E0E7FF",
      label: <>كتابة البرنامج الفعلي: تحويل التصميم إلى كود بلغة مناسبة مثل <Ltr accent="#4F46E5">Python</Ltr> ثم ترجمته أو تفسيره.</>,
    },
    {
      num: 5,
      col: "#0284C7",
      bg: "#E0F2FE",
      label: <>اختبار وتصحيح الأخطاء: الأخطاء تسمى عللاً (<Ltr accent="#DC2626">Bugs</Ltr>) وعملية اكتشافها وإصلاحها تسمى (<Ltr accent="#059669">Debugging</Ltr>).</>,
    },
    {
      num: 6,
      col: "#059669",
      bg: "#D1FAE5",
      label: <>توثيق البرنامج (<Ltr accent="#059669">Documentation</Ltr>): كتابة ملفات المساعدة والتعليقات الداخلية لصيانته مستقبلاً.</>,
    },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="التنفيذ والتوثيق (4–6)"
      sceneNum={10}
      from={from}
      duration={duration}
      audioFile="audio/scene10.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.steps[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.steps[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.steps[2].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="alert" at={secToFrame(cues.erratumCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="مراحل حل المشكلة الست · النصف الثاني (ص 11)"
              title={<>من كتابة الكود إلى <Ltr accent="#DC2626">Debugging</Ltr> والتوثيق</>}
              subtitle="التوثيق يحفظ جهد الصيانة والتطوير رغم أن كثيراً من المبرمجين يغفلون عنه."
            />
          </div>
          <AnimatedSticker
            name="warning"
            size={48}
            delay={secToFrame(cues.stickerWarning.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 7, fontFamily: FONT_AR }}>
          {steps.map((step, idx) => {
            const st = stepStates[idx];
            if (!st.isEntered) return null;
            return (
              <CueMotionBox key={step.num} state={st}>
                <SurfaceCard
                  padding="8px 12px"
                  borderAccent={st.isActive ? step.col : `${step.col}55`}
                  bg={st.isActive ? step.bg : "#FFFFFF"}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    boxShadow: st.isActive ? `0 8px 18px -6px ${step.col}36` : undefined,
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 9,
                      background: step.col,
                      color: "#FFFFFF",
                      fontFamily: FONT_MONO,
                      fontWeight: 900,
                      fontSize: 14,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {step.num}
                  </div>
                  <div style={{ fontSize: 13.4, fontWeight: 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.4 }}>
                    {step.label}
                  </div>
                </SurfaceCard>
              </CueMotionBox>
            );
          })}
        </div>

        <CueCalloutBanner
          state={calloutState}
          icon="⚠️"
          title="تنبيه الإنفوجرافيك: المربع 6 كرر سهواً (تحليل المشكلة)، لكن الصحيح في الكتاب هو (التوثيق)."
          pill={<Ltr accent="#DC2626">Erratum Fix</Ltr>}
          accent="#DC2626"
          bg="#FFE4E6"
        />

        <div style={{ position: "relative", flex: 1, minHeight: 155 }}>
          <Scene10StageVisualBeat
            frame={frame}
            fps={fps}
            stage="coding"
            startSec={0.2}
            endSec={cues.steps[1].enterSec + 0.12}
          />
          <Scene10StageVisualBeat
            frame={frame}
            fps={fps}
            stage="debugging"
            startSec={cues.steps[1].enterSec - 0.18}
            endSec={cues.steps[2].enterSec + 0.12}
          />
          <Scene10StageVisualBeat
            frame={frame}
            fps={fps}
            stage="docs"
            startSec={cues.steps[2].enterSec - 0.18}
            endSec={cues.erratumCallout.enterSec + 0.12}
          />
          <Scene10StageVisualBeat
            frame={frame}
            fps={fps}
            stage="erratum"
            startSec={cues.erratumCallout.enterSec - 0.18}
            endSec={duration / fps - 0.15}
          />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 11: PROGRAMMING ERRORS — SYNTAX VS RUNTIME VS LOGICAL
// =========================================================================
const Scene11ErrorTypes = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene11.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 16, exitFrames: 11 });
  const outputState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 16, exitFrames: 11 });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards, {
    dimOpacity: 0.45,
    activeScale: 1.02,
    distance: 16,
    exitFrames: 11,
  });

  const wrongActive = frame >= secToFrame(cues.codePanel.wrongLineSec, fps) && frame < secToFrame(cues.codePanel.rightLineSec, fps);
  const rightActive = frame >= secToFrame(cues.codePanel.rightLineSec, fps) && frame < secToFrame(cues.compareCards[1].enterSec, fps);
  const activeLine = wrongActive ? 1 : rightActive ? 3 : -1;

  const errLines = [
    [{ t: "# Wrong Syntax (Upper case, missing parens/quotes)", c: S.comment }],
    [{ t: "PRINT HELLO", c: S.danger, b: true }],
    [{ t: "# Correct Python 3:", c: S.comment }],
    [{ t: "print", c: S.func, b: true }, { t: "(", c: S.plain }, { t: "\"Hello\"", c: S.string }, { t: ")", c: S.plain }],
  ];
  const outRows = [
    { t: "Traceback -> NameError: name 'PRINT' is not defined", c: "#FB7185", b: true },
    { t: "After Fix -> Hello", c: "#34D399", b: true },
  ];

  const showRow1 = frame >= secToFrame(cues.outputPanel.row1Sec, fps);
  const showRow2 = frame >= secToFrame(cues.outputPanel.row2Sec, fps);
  const visibleOutRows = [
    ...(showRow1 ? [outRows[0]] : []),
    ...(showRow2 ? [outRows[1]] : []),
  ];

  const compareCols = [
    {
      badge: <>نحوية <Ltr accent="#D97706">Syntax</Ltr> & تشغيل <Ltr accent="#D97706">Runtime</Ltr></>,
      title: "يكتشفها النظام ويوقف التشغيل",
      accent: "#D97706",
      bg: "#FEF3C7",
      items: [
        <><Ltr accent="#D97706">Syntax</Ltr>: مخالفة قواعد اللغة مثل <Ltr accent="#DC2626">PRINT HELLO</Ltr>.</>,
        <><Ltr accent="#7C3AED">Runtime</Ltr>: يظهر أثناء التنفيذ كالقسمة على 0 أو فتح ملف مفقود.</>,
      ],
    },
    {
      badge: <>منطقية <Ltr accent="#DC2626">Logical</Ltr> (الأخطر!)</>,
      title: "نتائج خاطئة دون رسالة خطأ",
      accent: "#DC2626",
      bg: "#FFE4E6",
      items: [
        "خلل في التصميم مثل الطرح (-) بدلاً من الجمع (+).",
        "يُكتشف فقط بالاختبار المتكرر ببيانات واقعية.",
      ],
    },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="الأخطاء البرمجية الثلاثة"
      sceneNum={11}
      from={from}
      duration={duration}
      audioFile="audio/scene11.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="error_soft" at={secToFrame(cues.outputPanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="alert" at={secToFrame(cues.compareCards[1].enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.compareCards[0].runtimeSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="ص 11–12 + الإنفوجرافيك + بنك الأسئلة"
              title={
                <>
                  النحوية (<Ltr accent="#D97706">Syntax</Ltr>) والتشغيلية (<Ltr accent="#7C3AED">Runtime</Ltr>) والمنطقية
                </>
              }
              subtitle="الخطأ المنطقي أخطر الأنواع لأنه لا يوقف البرنامج وقد يعطي نتائج خاطئة بصمت."
            />
          </div>
          <AnimatedSticker
            name="warning"
            size={48}
            delay={secToFrame(cues.stickerWarning.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {!codeState.isEntered && (
          <Scene11ErrorsIntroBeat frame={frame} fps={fps} endSec={cues.codePanel.enterSec + 0.12} />
        )}

        {codeState.isEntered && (
          <>
            <CueMotionBox state={codeState}>
              <LiveCodePanel
                filename="error_demo.py"
                languageBadge="p. 12 Example"
                lines={errLines}
                charsPerFrame={1.8}
                startFrame={secToFrame(cues.codePanel.enterSec, fps)}
                activeLine={activeLine}
                accent="#DC2626"
                fontSize={12.4}
              />
            </CueMotionBox>

            {!outputState.isEntered && (
              <div style={{ position: "relative", flex: 1, minHeight: 165 }}>
                <Scene11SyntaxRuleBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.codePanel.enterSec - 0.18}
                  endSec={cues.outputPanel.enterSec + 0.12}
                />
              </div>
            )}

            {outputState.isEntered && (
              <CueMotionBox state={outputState}>
                <LiveOutputPanel
                  title="PYTHON CONSOLE"
                  badge="Compare"
                  accent="#DC2626"
                  rows={visibleOutRows}
                  startFrame={secToFrame(cues.outputPanel.enterSec, fps)}
                  revealIntervalFrames={0}
                  fontSize={12.0}
                />
              </CueMotionBox>
            )}

            {outputState.isEntered && !compareStates[0].isEntered && (
              <div style={{ position: "relative", flex: 1, minHeight: 145 }}>
                <Scene11SyntaxFixBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.outputPanel.enterSec - 0.18}
                  endSec={cues.compareCards[0].enterSec + 0.12}
                />
              </div>
            )}

            {compareStates[0].isEntered && (
              <>
                <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
                  {compareCols.map((col, idx) => {
                    const st = compareStates[idx];
                    return (
                      <div key={idx} style={{ position: "relative", minHeight: 138 }}>
                        {idx === 1 && !st.isEntered && (
                          <Scene11SyntaxSideBeat
                            frame={frame}
                            fps={fps}
                            startSec={cues.compareCards[0].enterSec + 0.02}
                            endSec={cues.compareCards[1].enterSec + 0.12}
                          />
                        )}
                        {st.isEntered && (
                          <CueMotionBox state={st} style={{ height: "100%" }}>
                            <SurfaceCard
                              padding="8px 10px"
                              borderAccent={st.isActive ? col.accent : `${col.accent}55`}
                              bg={col.bg}
                              style={{
                                direction: "rtl",
                                height: "100%",
                                boxSizing: "border-box",
                                boxShadow: st.isActive ? `0 10px 22px -6px ${col.accent}36` : undefined,
                              }}
                            >
                              <div style={{ marginBottom: 3 }}>
                                <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 10.8, padding: "2px 8px" }} />
                              </div>
                              <div style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary, marginBottom: 4 }}>
                                {col.title}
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
                    );
                  })}
                </div>

                <div style={{ position: "relative", flex: 1, minHeight: 115 }}>
                  <Scene11ErrorDangerBeat
                    frame={frame}
                    fps={fps}
                    stage="syntax_stop"
                    startSec={cues.compareCards[0].enterSec - 0.18}
                    endSec={cues.compareCards[1].enterSec + 0.12}
                  />
                  <Scene11ErrorDangerBeat
                    frame={frame}
                    fps={fps}
                    stage="logical_trap"
                    startSec={cues.compareCards[1].enterSec - 0.18}
                    endSec={cues.compareCards[0].runtimeSec + 0.12}
                  />
                  <Scene11ErrorDangerBeat
                    frame={frame}
                    fps={fps}
                    stage="runtime_err"
                    startSec={cues.compareCards[0].runtimeSec - 0.18}
                    endSec={duration / fps - 0.15}
                  />
                </div>
              </>
            )}
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 12: CONNECTING LECTURE 1 + 13-PAGE SUMMARY + ERRATA
// =========================================================================
const Scene12LectureAndSummary = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene12.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards, {
    dimOpacity: 0.46,
    activeScale: 1.018,
    distance: 15,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.callout, { distance: 14, exitFrames: 10 });

  const items = [
    {
      icon: "✅",
      title: <>لغة الآلة والـ <Ltr accent="#059669">Assembler</Ltr> والـ <Ltr accent="#059669">JIT</Ltr></>,
      desc: <>الآلة مباشرة بلا مترجم، التجميع عبر <Ltr accent="#059669">Assembler</Ltr>، والهجينة عبر <Ltr accent="#059669">Bytecode + JIT</Ltr>، والمفسّرة تتوقف عند أول خطأ.</>,
      col: "#059669",
      bg: "#D1FAE5",
    },
    {
      icon: "🌐",
      title: <>أمثلة إضافية للغات خاصة الغرض (<Ltr accent="#0284C7">DSL</Ltr>)</>,
      desc: <><Ltr accent="#0284C7">SQL</Ltr> لقواعد البيانات، <Ltr accent="#0284C7">HTML</Ltr> و <Ltr accent="#0284C7">CSS</Ltr> للويب، و <Ltr accent="#0284C7">Verilog</Ltr> لتصميم العتاد.</>,
      col: "#0284C7",
      bg: "#E0F2FE",
    },
    {
      icon: "🔧",
      title: <>تصحيح شريحة الملخص المصور حول <Ltr accent="#DC2626">C++</Ltr></>,
      desc: <>وردت <Ltr accent="#DC2626">C++</Ltr> في العمودين سهواً؛ التصنيف الأدق أنها عالية المستوى مع تحكم متوسط بالذاكرة.</>,
      col: "#DC2626",
      bg: "#FFE4E6",
    },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="المحاضرة ١ والملخص المصور"
      sceneNum={12}
      from={from}
      duration={duration}
      audioFile="audio/scene12.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.cards[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.cards[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="alert" at={secToFrame(cues.cards[2].enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.callout.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="تكامل المصادر: المحاضرة (14 شريحة) + الملخص (13 صفحة)"
              title="نقاط التطابق والإضافات المعتمدة للامتحان"
              subtitle="دمج كامل لشرائح د. إيهاب صبري مع تصحيح الهفوات المطبعية في الملخص."
            />
          </div>
          <AnimatedSticker
            name="check_mark"
            size={48}
            delay={secToFrame(cues.stickerCheck.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {!cardStates[0].isEntered && (
          <Scene12SourcesSyncBeat frame={frame} fps={fps} endSec={cues.cards[0].enterSec + 0.12} />
        )}

        {cardStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 7, fontFamily: FONT_AR }}>
              {items.map((it, idx) => {
                const st = cardStates[idx];
                if (!st.isEntered) return null;
                return (
                  <CueMotionBox key={idx} state={st}>
                    <SurfaceCard
                      borderAccent={st.isActive ? it.col : `${it.col}55`}
                      bg={st.isActive ? it.bg : "#FFFFFF"}
                      padding="9px 13px"
                      style={{
                        fontFamily: FONT_AR,
                        boxShadow: st.isActive ? `0 8px 18px -6px ${it.col}36` : undefined,
                      }}
                    >
                      <div style={{ fontSize: 14.5, fontWeight: 900, color: it.col, marginBottom: 3 }}>
                        {it.icon} {it.title}
                      </div>
                      <div style={{ fontSize: 12.8, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.45 }}>
                        {it.desc}
                      </div>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>

            <CueCalloutBanner
              state={calloutState}
              icon="✓"
              title="دقة التصنيف العلمي تمنع اللبس في أسئلة المقارنات!"
              accent="#059669"
              bg="#D1FAE5"
              pill={<CalmBadge label="تطابق 100%" accent="#059669" bg="#FFFFFF" />}
            />

            <div style={{ position: "relative", flex: 1, minHeight: 145 }}>
              <Scene12LectureDetailBeat
                frame={frame}
                fps={fps}
                stage="exec_recap"
                startSec={cues.cards[0].enterSec - 0.18}
                endSec={cues.cards[1].enterSec + 0.12}
              />
              <Scene12LectureDetailBeat
                frame={frame}
                fps={fps}
                stage="dsl_extra"
                startSec={cues.cards[1].enterSec - 0.18}
                endSec={cues.cards[2].enterSec + 0.12}
              />
              <Scene12LectureDetailBeat
                frame={frame}
                fps={fps}
                stage="cpp_erratum"
                startSec={cues.cards[2].enterSec - 0.18}
                endSec={duration / fps - 0.15}
              />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 13: CH1 QUESTION BANK (150 QUESTIONS) TOP EXAM TRAPS
// =========================================================================
const Scene13ExamTraps = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene13.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const trapStates = getGroupCueStates(frame, fps, duration, cues.traps, {
    dimOpacity: 0.46,
    activeScale: 1.016,
    distance: 14,
    exitFrames: 11,
  });

  const traps = [
    { num: 1, label: "البرمجة لا تقتصر على الألعاب فقط، بل تشمل الويب والذكاء الاصطناعي والروبوتات وقواعد البيانات." },
    { num: 2, label: "لغة التجميع منخفضة المستوى، وليست أقرب للغة الإنسان من بايثون وجافا." },
    { num: 3, label: "المفسّر يقرأ الكود سطراً بسطر، بينما المترجم يحول الكود كاملاً قبل التنفيذ." },
    { num: 4, label: "تحليل المشكلة يسبق الخوارزمية، واختيار لغة البرمجة يأتي بعد التصميم ويتأثر بطبيعة المشكلة." },
    { num: 5, label: "الأخطاء المنطقية أخطر من النحوية لأن الحاسب لا يكتشفها تلقائياً." },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="تريكات بنك الأسئلة (150)"
      sceneNum={13}
      from={from}
      duration={duration}
      audioFile="audio/scene13.wav"
      enterSfx="whoosh_fast"
    >
      <ProceduralSfxCue name="alert" at={secToFrame(cues.stickerPolice.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.traps[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.traps[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.traps[2].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.traps[3].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.traps[4].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="100 صح/خطأ · 40 اختيار من متعدد · 10 مقالي"
              title="أعلى 5 أفكار وفخاخ متكررة في بنك الفصل الأول"
              subtitle="راجع هذه النقاط بدقة لأنها تُمثل جوهر أسئلة الامتحانات السابقة."
            />
          </div>
          <AnimatedSticker
            name="police_light"
            size={48}
            delay={secToFrame(cues.stickerPolice.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {!trapStates[0].isEntered && (
          <Scene13BankBreakdownBeat frame={frame} fps={fps} endSec={cues.traps[0].enterSec + 0.12} />
        )}

        {trapStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 5.5, fontFamily: FONT_AR }}>
              {traps.map((tr, idx) => {
                const st = trapStates[idx];
                if (!st.isEntered) return null;
                return (
                  <CueMotionBox key={tr.num} state={st}>
                    <SurfaceCard
                      padding="6.5px 11px"
                      borderAccent={st.isActive ? "#DC2626" : "#DC262644"}
                      bg={st.isActive ? "#FFE4E6" : "#FFFFFF"}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 9,
                        boxShadow: st.isActive ? "0 8px 18px -6px #DC262636" : undefined,
                      }}
                    >
                      <div
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: 8,
                          background: "#DC2626",
                          color: "#FFFFFF",
                          fontFamily: FONT_MONO,
                          fontWeight: 900,
                          fontSize: 13,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {tr.num}
                      </div>
                      <div style={{ fontSize: 12.6, fontWeight: 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.38 }}>
                        {tr.label}
                      </div>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>

            <div style={{ position: "relative", flex: 1, minHeight: 125 }}>
              <Scene13TrapVerdictBeat
                frame={frame}
                fps={fps}
                startSec={cues.traps[0].enterSec - 0.18}
                endSec={duration / fps - 0.15}
              />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 14: OUTRO & ROADMAP TO VIDEO 02
// =========================================================================
const Scene14Outro = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene14.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards, {
    dimOpacity: 0.45,
    activeScale: 1.02,
    distance: 16,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.quizCallout, { distance: 14, exitFrames: 10 });
  const trophyFrame = secToFrame(cues.trophyBurst.enterSec, fps);

  const compareCols = [
    {
      badge: "ما أنجزناه اليوم ✓",
      title: "أساسيات البرمجة وحل المشكلات",
      accent: "#059669",
      bg: "#D1FAE5",
      items: [
        <>تعريف البرنامج و <Ltr accent="#059669">Syntax / Semantics</Ltr>.</>,
        "المحاور الخمسة لتصنيف اللغات.",
        "المراحل الست للحل وأنواع الأخطاء.",
      ],
    },
    {
      badge: "الفيديو القادم (فيديو ٢)",
      title: "الخوارزميات وخرائط التدفق",
      accent: "#4F46E5",
      bg: "#E0E7FF",
      items: [
        <>الرموز التسعة القياسية لـ <Ltr accent="#4F46E5">Flowcharts</Ltr>.</>,
        <>إرشادات الرسم و <Ltr accent="#4F46E5">Pseudo-code</Ltr> و <Ltr accent="#4F46E5">Desk Tracing</Ltr>.</>,
        "المسائل التطبيقية الخمس كاملة.",
      ],
    },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="ختام الفصل ١ وخطة التالي"
      sceneNum={14}
      from={from}
      duration={duration}
      audioFile="audio/scene14.wav"
      enterSfx="swoosh_in"
    >
      <ProceduralSfxCue name="success" at={trophyFrame} leadFrames={2} volume={0.17} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.compareCards[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.compareCards[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.quizCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="اكتمل الفصل الأول 100%"
              title="ملخص رحلتك في الفيديو الأول وخطة التالي"
              subtitle="جاهز الآن لاختبار مستواك في 14 سؤالاً ثم الانطلاق إلى الخوارزميات وخرائط التدفق."
            />
          </div>
          <div
            style={{
              position: "relative",
              width: 52,
              height: 52,
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", pointerEvents: "none" }}>
              <ConfettiBurst triggerFrame={trophyFrame} durationFrames={36} spread={110} />
            </div>
            <AnimatedSticker
              name="trophy"
              size={50}
              delay={trophyFrame}
              exitFrame={Math.max(20, duration - 13)}
              exitDuration={10}
              loop={false}
              entrance="pop"
            />
          </div>
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {!compareStates[0].isEntered && (
          <Scene14CelebrationBeat frame={frame} fps={fps} endSec={cues.compareCards[0].enterSec + 0.12} />
        )}

        {compareStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {compareCols.map((col, idx) => {
                const st = compareStates[idx];
                return (
                  <div key={idx} style={{ position: "relative", minHeight: 162 }}>
                    {idx === 1 && !st.isEntered && (
                      <Scene14RecapSideBeat
                        frame={frame}
                        fps={fps}
                        startSec={cues.compareCards[0].enterSec + 0.02}
                        endSec={cues.compareCards[1].enterSec + 0.12}
                      />
                    )}
                    {st.isEntered && (
                      <CueMotionBox state={st} style={{ height: "100%" }}>
                        <SurfaceCard
                          padding="9px 11px"
                          borderAccent={st.isActive ? col.accent : `${col.accent}55`}
                          bg={col.bg}
                          style={{
                            direction: "rtl",
                            height: "100%",
                            boxSizing: "border-box",
                            boxShadow: st.isActive ? `0 10px 22px -6px ${col.accent}36` : undefined,
                          }}
                        >
                          <div style={{ marginBottom: 4 }}>
                            <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 11, padding: "2px 8px" }} />
                          </div>
                          <div style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: LIGHT_THEME.textPrimary, marginBottom: 5 }}>
                            {col.title}
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                            {col.items.map((item, j) => (
                              <div
                                key={j}
                                style={{
                                  fontFamily: FONT_AR,
                                  fontSize: 11.8,
                                  fontWeight: 700,
                                  color: LIGHT_THEME.textSecondary,
                                  background: "#FFFFFF",
                                  border: `1px solid ${col.accent}33`,
                                  borderRadius: 8,
                                  padding: "4px 7px",
                                  lineHeight: 1.35,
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
                );
              })}
            </div>

            <CueCalloutBanner
              state={calloutState}
              icon="🎯"
              title="الآن اختبر إتقانك في بنك الأسئلة التفاعلي (14 سؤالاً + عداد 4 ثوانٍ)."
              pill={<CalmBadge label="ابدأ التحدي" accent="#7C3AED" bg="#FFFFFF" />}
              accent="#7C3AED"
              bg="#EDE9FE"
            />

            <div style={{ position: "relative", flex: 1, minHeight: 135 }}>
              {!compareStates[1].isEntered && (
                <Scene14ChecklistFooterBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.compareCards[0].enterSec - 0.18}
                  endSec={cues.compareCards[1].enterSec + 0.12}
                />
              )}
              {compareStates[1].isEntered && (
                <Scene14NextVideoAndQuizBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.compareCards[1].enterSec - 0.18}
                  endSec={duration / fps - 0.15}
                />
              )}
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// QUIZ BANK (14 GRADED QUESTIONS)
// =========================================================================
const QUIZ_ITEMS = [
  {
    id: 1,
    q: <>صح أم خطأ: اللغة الوحيدة التي يفهمها الحاسب الآلي مباشرة دون مترجم أو مفسّر هي <Ltr accent="#4F46E5">Machine Language</Ltr>.</>,
    opts: [{ k: "أ", t: "صح" }, { k: "ب", t: "خطأ" }],
    correct: 0,
    takeaway: "لغة الآلة بالنظام الثنائي (0 و 1) يفهمها المعالج مباشرة، وباقي اللغات تحتاج ترجمة.",
  },
  {
    id: 2,
    q: <>صح أم خطأ: لغة التجميع <Ltr accent="#D97706">Assembly</Ltr> تُصنف من اللغات عالية المستوى لأنها أقرب للإنسان من بايثون وجافا.</>,
    opts: [{ k: "أ", t: "صح" }, { k: "ب", t: "خطأ" }],
    correct: 1,
    takeaway: <>لغة التجميع منخفضة المستوى (<Ltr accent="#D97706">MOV / ADD</Ltr>)، بينما <Ltr accent="#059669">Python</Ltr> و <Ltr accent="#059669">Java</Ltr> عاليتا المستوى.</>,
  },
  {
    id: 3,
    q: "صح أم خطأ: يبدأ المبرمج بكتابة الكود البرمجي قبل تحديد المشكلة ووضع الخوارزمية لتوفير الوقت.",
    opts: [{ k: "أ", t: "صح" }, { k: "ب", t: "خطأ" }],
    correct: 1,
    takeaway: "الترتيب الصحيح: تحديد المشكلة ← الخوارزمية ← مخطط الانسياب ← كتابة الكود.",
  },
  {
    id: 4,
    q: <>صح أم خطأ: يتوقف البرنامج المكتوب بلغة مفسّرة <Ltr accent="#0284C7">Interpreted</Ltr> فور مصادفة أول خطأ.</>,
    opts: [{ k: "أ", t: "صح" }, { k: "ب", t: "خطأ" }],
    correct: 0,
    takeaway: "المفسّر يقرأ الكود وينفذه سطراً بسطر، لذلك يتوقف عند أول خطأ يواجهه.",
  },
  {
    id: 5,
    q: <>صح أم خطأ: تعتمد لغات البرمجة الوظيفية مثل <Ltr accent="#7C3AED">F# / Haskell</Ltr> على حلقات التكرار التقليدية بكثرة.</>,
    opts: [{ k: "أ", t: "صح" }, { k: "ب", t: "خطأ" }],
    correct: 1,
    takeaway: <>اللغات الوظيفية تعتمد على الدوال التعاودية <Ltr accent="#7C3AED">Recursion</Ltr> بدلاً من الحلقات والشروط التقليدية.</>,
  },
  {
    id: 6,
    q: <>أي من اللغات التالية يُعد لغة هجينة تترجم إلى <Ltr accent="#0284C7">Bytecode</Ltr> ثم يستخدم مفسّر <Ltr accent="#D97706">JIT</Ltr>:</>,
    opts: [
      { k: "أ", t: "C" },
      { k: "ب", t: "Java" },
      { k: "ج", t: "Assembly" },
      { k: "د", t: "Pascal" },
    ],
    correct: 1,
    takeaway: <><Ltr accent="#059669">Java</Ltr> (وكذلك <Ltr accent="#059669">C#</Ltr> و <Ltr accent="#059669">F#</Ltr>) تترجم إلى <Ltr accent="#0284C7">Bytecode</Ltr> ثم يُحسّنها <Ltr accent="#D97706">JIT</Ltr> أثناء التشغيل.</>,
  },
  {
    id: 7,
    q: <>أي مما يلي يعبر بدقة عن مفهوم تعدد الأشكال <Ltr accent="#059669">Polymorphism</Ltr> في <Ltr accent="#4F46E5">OOP</Ltr>:</>,
    opts: [
      { k: "أ", t: "كتابة البرنامج بأرقام ثنائية فقط" },
      { k: "ب", t: "نفس اسم الإجرائية لوظيفة مشتركة بين كائنات مختلفة رغم اختلاف التنفيذ" },
      { k: "ج", t: "ترجمة الكود كاملاً قبل التشغيل" },
      { k: "د", t: "ربط كتل رسومية بدلاً من الكتابة" },
    ],
    correct: 1,
    takeaway: "مثل دالة التحرك: القط يمشي والسمكة تسبح تحت نفس اسم الوظيفة.",
  },
  {
    id: 8,
    q: <>أي من اللغات التالية لغة خاصة الغرض <Ltr accent="#D97706">DSL</Ltr> لتطوير تطبيقات نظام <Ltr accent="#059669">Android</Ltr>:</>,
    opts: [
      { k: "أ", t: "Kotlin" },
      { k: "ب", t: "Fortran" },
      { k: "ج", t: "MATLAB" },
      { k: "د", t: "Scratch" },
    ],
    correct: 0,
    takeaway: <><Ltr accent="#059669">Kotlin</Ltr> لنظام <Ltr accent="#059669">Android</Ltr>، و <Ltr accent="#0284C7">Swift</Ltr> لـ <Ltr accent="#0284C7">iOS</Ltr>، و <Ltr accent="#4F46E5">PHP/ASP.Net</Ltr> لخادم الويب.</>,
  },
  {
    id: 9,
    q: <>تُصنف لغتا <Ltr accent="#7C3AED">Scratch / Blockly</Ltr> وفق محور طريقة كتابة الأكواد ضمن:</>,
    opts: [
      { k: "أ", t: "اللغات منخفضة المستوى" },
      { k: "ب", t: <>اللغات الرسومية / المرئية (<Ltr accent="#7C3AED">Visual</Ltr>)</> },
      { k: "ج", t: "لغات الآلة" },
      { k: "د", t: "اللغات الإجرائية فقط" },
    ],
    correct: 1,
    takeaway: "تعتمد على السحب والإفلات وربط الكتل كالمكعبات دون أخطاء إملائية.",
  },
  {
    id: 10,
    q: <>في اللغات المترجمة <Ltr accent="#4F46E5">Compiled</Ltr> متى يبدأ زمن التنفيذ <Ltr accent="#0284C7">Runtime</Ltr>:</>,
    opts: [
      { k: "أ", t: "أثناء كتابة السطر الأول" },
      { k: "ب", t: "قبل تحليل الصياغة النحوية" },
      { k: "ج", t: "بعد انتهاء المترجم من تنقيح الكود وتحويله للآلة" },
      { k: "د", t: "أثناء التوثيق فقط" },
    ],
    correct: 2,
    takeaway: "لذلك تقل أخطاء وقت التنفيذ مقارنة باللغات المفسّرة.",
  },
  {
    id: 11,
    q: "ما هو أخطر أنواع الأخطاء البرمجية ولماذا:",
    opts: [
      { k: "أ", t: "الخطأ النحوي لأنه يوقف المترجم فوراً" },
      { k: "ب", t: "الخطأ المنطقي لأنه ينهي البرنامج دون رسالة خطأ ويعطي نتائج خاطئة" },
      { k: "ج", t: "خطأ التوثيق لأنه يمنع الحفظ" },
      { k: "د", t: "خطأ التعليقات لأنه يبطئ المعالج" },
    ],
    correct: 1,
    takeaway: "لا يكتشفه الحاسب تلقائياً كالطرح بدل الجمع ويحتاج لاختبار متكرر.",
  },
  {
    id: 12,
    q: <>عند كتابة <Ltr accent="#DC2626">PRINT HELLO</Ltr> في بايثون، أي خطأ يقع وما رسالته في الكتاب:</>,
    opts: [
      { k: "أ", t: <>خطأ منطقي برسالة <Ltr accent="#DC2626">ZeroDivisionError</Ltr></> },
      { k: "ب", t: <>خطأ نحوي (<Ltr accent="#D97706">Syntax</Ltr>) برسالة <Ltr accent="#DC2626">NameError</Ltr> لمخالفة <Ltr accent="#059669">print("Hello")</Ltr></> },
      { k: "ج", t: "خطأ توثيق فقط" },
      { k: "د", t: "لا يحدث أي خطأ" },
    ],
    correct: 1,
    takeaway: <>بايثون حساسة للأحرف وتتطلب <Ltr accent="#059669">print</Ltr> صغيرة مع أقواس وعلامات تنصيص.</>,
  },
  {
    id: 13,
    q: <>سؤال تحليلي: لماذا تُعد لغة <Ltr accent="#4F46E5">C</Ltr> متوسطة المستوى رغم تصنيفها أساساً كلغة عالية المستوى؟</>,
    opts: [
      { k: "أ", t: "لأنها تجمع الهياكل العالية مع إدارة الذاكرة والمؤشرات والتعامل المباشر مع العتاد" },
      { k: "ب", t: "لأنها تُكتب بكتل رسومية فقط ولا تدعم الحلقات" },
    ],
    correct: 0,
    takeaway: "الكتاب ص 5: تجمع سهولة اللغات العالية والقدرة على التعامل المباشر مع الذاكرة والعتاد.",
  },
  {
    id: 14,
    q: <>سؤال تطبيقي: ما اللغات المناسبة للوحة <Ltr accent="#059669">Raspberry Pi</Ltr> مقابل لوحة <Ltr accent="#0284C7">Arduino</Ltr> حسب الكتاب؟</>,
    opts: [
      { k: "أ", t: <><Ltr accent="#059669">Raspberry Pi</Ltr> بـ <Ltr accent="#059669">Python</Ltr> (أو <Ltr accent="#7C3AED">Scratch</Ltr>)، و <Ltr accent="#0284C7">Arduino</Ltr> بـ <Ltr accent="#0284C7">C / C++ / Java</Ltr></> },
      { k: "ب", t: <>كلاهما يُبرمج بلغة <Ltr accent="#DC2626">SQL</Ltr> فقط</> },
    ],
    correct: 0,
    takeaway: <>الكتاب ص 9–10: <Ltr accent="#059669">Python</Ltr> و <Ltr accent="#7C3AED">Scratch</Ltr> لراسبيري باي، و <Ltr accent="#0284C7">C / C++ / Java</Ltr> للأردوينو.</>,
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
        sceneNum={15}
        sectionTitle="بنك الأسئلة التفاعلي (14)"
        badge="بنك الأسئلة التفاعلي · الفصل الأول"
        title="14 سؤالاً متدرجاً في مبادئ البرمجة وحل المشكلات"
        subtitle="تصنيف اللغات، Compiler vs Interpreter، مراحل الحل الست، وأنواع الأخطاء."
        cues={fullCues.scenes.quizIntro.elements}
        categories={[
          { key: "catTrueFalse", icon: "check_mark", title: "صح أم خطأ", sub: "5 أسئلة سريعة", col: "#059669", bg: "#D1FAE5" },
          { key: "catMcq", icon: "target", title: "اختيار من متعدد", sub: "7 أسئلة مفاهيمية", col: "#7C3AED", bg: "#EDE9FE" },
          { key: "catPractical", icon: "pencil", title: "تحليل وتطبيق", sub: "C و Arduino و Python", col: "#0284C7", bg: "#E0F2FE" },
        ]}
        badgeLabel="🎯 14 سؤالاً متدرجاً لتثبيت الفصل الأول"
        timerLabel="مع كل سؤال عدّاد 4 ثوانٍ لتختار إجابتك قبل كشف الحل"
        readyLabel="🚀 استعد... لنبدأ بالسؤال الأول الآن!"
      />
      <Scene15QuizIntroBottomBeat frame={frame} fps={fps} introFrames={introFrames} />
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
        totalQuestions={QUIZ_ITEMS.length}
        lessonLabel={LESSON_LABEL}
        footerLabel={FOOTER_LABEL}
        totalScenes={TOTAL_SCENES}
        sceneNum={15}
        countdownSec={4}
      />
      <Scene15QuizQuestionBottomBeat
        frame={frame}
        item={item}
        qFrames={qFrames}
        cdFrames={cdFrames}
        dur={dur}
      />
    </AbsoluteFill>
  );
};

const SceneQuizBank = ({ cfg }) => {
  const introFrames = cfg.introFrames || 643;
  const cd = cfg.cdFrames || 120;
  const quizFrom = cfg.from || 0;
  const totalFrames = timings.totalFrames || 36288;
  const fps = timings.fps || 30;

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
        <QuizIntroWithBeat
          introFrames={introFrames}
          quizFrom={quizFrom}
          totalFrames={totalFrames}
          fps={fps}
        />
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
// ROOT COMPOSITION (14 SCENES + 14-QUESTION QUIZ BANK)
// =========================================================================
export const SdVideo01Light = () => {
  const sc = timings.scenes || {};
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
  const qz = sc.quiz || { from: 3360, duration: 1200, introFrames: 120, cdFrames: 96 };

  return (
    <AbsoluteFill style={{ backgroundColor: LIGHT_THEME.baseBg }}>
      <ExplainerMusicLoop
        name="bg_explainer_calm"
        volume={0.075}
        fadeInFrames={30}
        fadeOutFrames={45}
        totalFrames={timings.totalFrames || 36288}
        duckRanges={[{ from: qz.from, to: qz.from + qz.duration }]}
        duckFactor={0.65}
      />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={s1.duration + T}>
          <Scene01IntroProgram from={s1.from} duration={s1.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, T)} />

        <TransitionSeries.Sequence durationInFrames={s2.duration + T}>
          <Scene02FiveAxes from={s2.from} duration={s2.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, T)} />

        <TransitionSeries.Sequence durationInFrames={s3.duration + T}>
          <Scene03CodingLevels from={s3.from} duration={s3.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, T)} />

        <TransitionSeries.Sequence durationInFrames={s4.duration + T}>
          <Scene04CompiledVsInterpreted from={s4.from} duration={s4.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(3, T)} />

        <TransitionSeries.Sequence durationInFrames={s5.duration + T}>
          <Scene05HybridRuntime from={s5.from} duration={s5.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(4, T)} />

        <TransitionSeries.Sequence durationInFrames={s6.duration + T}>
          <Scene06FunctionalVsProcedural from={s6.from} duration={s6.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(5, T)} />

        <TransitionSeries.Sequence durationInFrames={s7.duration + T}>
          <Scene07OopPillars from={s7.from} duration={s7.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(6, T)} />

        <TransitionSeries.Sequence durationInFrames={s8.duration + T}>
          <Scene08ScopeAndVisual from={s8.from} duration={s8.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(7, T)} />

        <TransitionSeries.Sequence durationInFrames={s9.duration + T}>
          <Scene09Stages1To3 from={s9.from} duration={s9.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(8, T)} />

        <TransitionSeries.Sequence durationInFrames={s10.duration + T}>
          <Scene10Stages4To6 from={s10.from} duration={s10.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(9, T)} />

        <TransitionSeries.Sequence durationInFrames={s11.duration + T}>
          <Scene11ErrorTypes from={s11.from} duration={s11.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(10, T)} />

        <TransitionSeries.Sequence durationInFrames={s12.duration + T}>
          <Scene12LectureAndSummary from={s12.from} duration={s12.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(11, T)} />

        <TransitionSeries.Sequence durationInFrames={s13.duration + T}>
          <Scene13ExamTraps from={s13.from} duration={s13.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(12, T)} />

        <TransitionSeries.Sequence durationInFrames={s14.duration + T}>
          <Scene14Outro from={s14.from} duration={s14.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(13, T)} />

        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <SceneQuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
