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
  ConfettiBurst,
  CueCalloutBanner,
  CueMotionBox,
  ExplainerMusicLoop,
  FONT_AR,
  FONT_MONO,
  HeroHeader,
  LIGHT_THEME,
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
import { HighlighterSwipe } from "../lib/stickers";
import timings from "../timings.json";
import fullCues from "../cues/sd_video2_full_cues.json";
import {
  Scene01CompilerPipelineBeat,
  Scene01HumanDetailBeat,
  Scene01HumanSideBeat,
  Scene01TwoStagesBridgeBeat,
  Scene01WelcomeBeat,
  Scene02AlkhwarizmiBeat,
  Scene02InputProcessOutputBeat,
  Scene02TempTraceBeat,
  Scene03FlowchartIntroBeat,
  Scene03SymbolSpotlightBeat,
  Scene03SymbolsSummaryStrip,
  Scene04BenefitDemoBeat,
  Scene04WhyFlowchartBeat,
  Scene05FourPatternsFooterBeat,
  Scene05ProgramBridgeBeat,
  Scene05SystemExamplesSideBeat,
  Scene05SystemRealWorldBeat,
  Scene05TwoTypesIntroBeat,
  Scene06ArrowTrapDemoBeat,
  Scene06DirectionRulesBeat,
  Scene06GridSideFillerBeat,
  Scene06NineRulesBottomBeat,
  Scene07ConsSpotlightBeat,
  Scene07ProsSideBeat,
  Scene07ProsVisualBeat,
  Scene07PseudoSideBeat,
  Scene07TermsDemoBeat,
  Scene08PartyCalcBeat,
  Scene08ProblemSetupBeat,
  Scene08TrapAndOrderBeat,
  Scene09BranchDemoBeat,
  Scene09IntroBeat,
  Scene10LoopIntroBeat,
  Scene10LoopTraceStripBeat,
  Scene11DryRunBeat,
  Scene11MaxIntroBeat,
  Scene12DailyIntroBeat,
  Scene12LampStepsBeat,
  Scene13BankIntroBeat,
  Scene13TrapSpotlightBeat,
  Scene14CelebrationBeat,
  Scene14PythonPreviewBeat,
  Scene14QuizReadyBeat,
  Scene14ReviewHandBeat,
  Scene15QuizIntroBottomBeat,
  Scene15QuizQuestionBottomBeat,
} from "./SdVideo02StoryBeats";

const TOTAL_SCENES = 15;
const LESSON_LABEL = "تصميم البرامج · فيديو ٢";
const FOOTER_LABEL = "BIS Level 3 · Software Design Video 02 · Ch2 Algorithms & Flowcharts (v5_semantic_sync 4:5)";

const getLessonCfg = () => timings.sd_video2 || timings;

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
      totalFrames={lesson.totalFrames || 32825}
      fps={lesson.fps || 30}
      audioFile={audioFile}
      enterSfx={enterSfx}
    >
      {children}
    </V3SceneShell>
  );
};

// =========================================================================
// SCENE 01: HUMAN ROLE VS COMPUTER ROLE (FIG 2-1, P. 13)
// =========================================================================
const Scene01HumanVsComputer = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene1.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const humanCardSt = getCueElementState(frame, fps, duration, cues.humanCard, { distance: 18, exitFrames: 11 });
  const computerCardSt = getCueElementState(frame, fps, duration, cues.computerCard, { distance: 18, exitFrames: 11 });
  const humanStepStates = getGroupCueStates(frame, fps, duration, cues.humanSteps, {
    dimOpacity: 0.52,
    activeScale: 1.02,
    distance: 10,
    exitFrames: 11,
  });
  const computerStepStates = getGroupCueStates(frame, fps, duration, cues.computerSteps, {
    dimOpacity: 0.52,
    activeScale: 1.02,
    distance: 10,
    exitFrames: 11,
  });
  const ruleState = getCueElementState(frame, fps, duration, cues.ruleCallout, { distance: 14, exitFrames: 10 });

  const humanSteps = [
    { num: 1, label: "تحديد المشكلة وفهم المطلوب" },
    { num: 2, label: "تحليل عناصر المشكلة (مدخلات / مخرجات)" },
    { num: 3, label: "وضع الخوارزمية وخريطة التدفق" },
    { num: 4, label: "كتابة البرنامج المصدري وإدخاله للحاسب" },
  ];
  const computerSteps = [
    {
      num: 5,
      label: (
        <>
          الترجمة إلى لغة الآلة (<Ltr accent="#059669">Compiler / Interpreter</Ltr>)
        </>
      ),
    },
    { num: 6, label: "إنتاج البرنامج الهدف أو قائمة الأخطاء" },
    { num: 7, label: "فحص المعطيات والتأكد من سلامتها" },
    { num: 8, label: "التنفيذ الفعلي وإصدار النتائج النهائية" },
  ];

  const renderPhaseCard = (title, badge, accent, bg, cardSt, steps, stepStates) => (
    <CueMotionBox state={cardSt} style={{ height: "100%" }}>
      <SurfaceCard
        borderAccent={cardSt.isActive ? accent : `${accent}66`}
        bg={bg}
        padding="10px 11px"
        style={{
          direction: "rtl",
          height: "100%",
          boxSizing: "border-box",
          boxShadow: cardSt.isActive ? `0 10px 22px -6px ${accent}38` : undefined,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 14.2, fontWeight: 900, color: accent }}>{title}</span>
          <CalmBadge label={badge} accent={accent} bg="#FFFFFF" style={{ fontSize: 11, padding: "2px 8px" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 5, fontFamily: FONT_AR }}>
          {steps.map((s, idx) => {
            const st = stepStates[idx];
            const hi = st && st.isActive;
            return (
              <CueMotionBox key={s.num} state={st}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    background: hi ? "#FFFFFF" : "rgba(255,255,255,0.82)",
                    border: `1.5px solid ${hi ? accent : `${accent}38`}`,
                    borderRadius: 9,
                    padding: "5px 8px",
                  }}
                >
                  <span
                    dir="ltr"
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 7,
                      background: hi ? accent : `${accent}22`,
                      color: hi ? "#FFFFFF" : accent,
                      fontFamily: FONT_MONO,
                      fontWeight: 900,
                      fontSize: 12,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {s.num}
                  </span>
                  <span style={{ fontSize: 12.2, fontWeight: hi ? 900 : 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.35 }}>
                    {s.label}
                  </span>
                </div>
              </CueMotionBox>
            );
          })}
        </div>
      </SurfaceCard>
    </CueMotionBox>
  );

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="دور الإنسان ودور الحاسب"
      sceneNum={1}
      from={from}
      duration={duration}
      audioFile="audio/scene1.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerLightbulb.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.humanCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.computerCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.ruleCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="الفيديو الثاني · شكل (1-2) ص 13"
              title={
                <>
                  من يفعل ماذا في حل المشكلة؟ (
                  <HighlighterSwipe color="#FEF08A" delay={secToFrame(cues.highlighter.enterSec, fps)} duration={14} rtl>
                    مرحلتان
                  </HighlighterSwipe>
                  )
                </>
              }
              subtitle="مرحلتان متكاملتان: التخطيط والتصميم بيد الإنسان، والترجمة والتنفيذ بيد الحاسب."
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
        {frame < secToFrame(cues.bridgeStartSec, fps) && (
          <Scene01WelcomeBeat frame={frame} fps={fps} endSec={cues.welcomeEndSec + 0.12} />
        )}

        {frame >= secToFrame(cues.bridgeStartSec, fps) && !humanCardSt.isEntered && (
          <Scene01TwoStagesBridgeBeat
            frame={frame}
            fps={fps}
            startSec={cues.bridgeStartSec}
            endSec={cues.humanCard.enterSec + 0.12}
          />
        )}

        {humanCardSt.isEntered && (
          <>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div style={{ minHeight: 245 }}>
                {renderPhaseCard("المرحلة الأولى: دور الإنسان", "1 – 4", "#4F46E5", "#EEF2FF", humanCardSt, humanSteps, humanStepStates)}
              </div>
              <div style={{ position: "relative", minHeight: 245 }}>
                {!computerCardSt.isEntered && (
                  <Scene01HumanSideBeat
                    frame={frame}
                    fps={fps}
                    startSec={cues.humanCard.enterSec + 0.06}
                    endSec={cues.computerCard.enterSec + 0.06}
                  />
                )}
                {computerCardSt.isEntered &&
                  renderPhaseCard("المرحلة الثانية: دور الحاسب", "5 – 8", "#059669", "#D1FAE5", computerCardSt, computerSteps, computerStepStates)}
              </div>
            </div>

            {!computerCardSt.isEntered && (
              <div style={{ position: "relative", flex: 1, minHeight: 165 }}>
                <Scene01HumanDetailBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.humanCard.enterSec - 0.18}
                  endSec={cues.computerCard.enterSec + 0.12}
                />
              </div>
            )}

            <CueCalloutBanner
              state={ruleState}
              icon="⚡"
              title="الإنسان يخطط والحاسب ينفّذ — الخوارزمية وخريطة التدفق هما أساس الحل السليم!"
              accent="#4F46E5"
              bg="#E0E7FF"
              pill={<CalmBadge label="ص 13" accent="#4F46E5" bg="#FFFFFF" />}
            />

            {computerCardSt.isEntered && (
              <div style={{ position: "relative", flex: 1, minHeight: 155 }}>
                <Scene01CompilerPipelineBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.computerCard.enterSec - 0.18}
                  endSec={duration / fps - 0.15}
                />
              </div>
            )}
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 02: ALGORITHMS & AVERAGE TEMPERATURE EXAMPLE
// =========================================================================
const Scene02AlgorithmsIntro = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene2.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const planState = getCueElementState(frame, fps, duration, cues.planCallout, { distance: 14, exitFrames: 10 });
  const exCardState = getCueElementState(frame, fps, duration, cues.exampleCard, { distance: 16, exitFrames: 11 });
  const stepStates = getGroupCueStates(frame, fps, duration, cues.steps, {
    dimOpacity: 0.5,
    activeScale: 1.02,
    distance: 10,
    exitFrames: 11,
  });

  const steps = [
    { num: 1, label: <>ابدأ (<Ltr accent="#4F46E5">Start</Ltr>)</> },
    { num: 2, label: <>اقرأ درجات الحرارة الثلاث <Ltr accent="#0284C7">T1, T2, T3</Ltr></> },
    { num: 3, label: <>احسب المتوسط <Ltr accent="#4F46E5">{"AV = (T1 + T2 + T3) / 3"}</Ltr></> },
    { num: 4, label: <>اطبع النتيجة <Ltr accent="#059669">Print AV</Ltr></> },
    { num: 5, label: <>توقف (<Ltr accent="#DC2626">Stop</Ltr>)</> },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="مفهوم الخوارزميات والمثال"
      sceneNum={2}
      from={from}
      duration={duration}
      audioFile="audio/scene2.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.stickerBooks.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.planCallout.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.exampleCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.steps[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.steps[3].enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="نسبةً إلى العالم محمد بن موسى الخوارزمي"
              title={
                <>
                  ما هي الخوارزمية (<Ltr accent="#0284C7">Algorithm</Ltr>)؟
                </>
              }
              subtitle="مجموعة خطوات مرتبة لتنفيذ عمليات حسابية أو منطقية بشكل تتابعي متسلسل ومنظم."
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        {!planState.isEntered && (
          <Scene02AlkhwarizmiBeat frame={frame} fps={fps} endSec={cues.planCallout.enterSec + 0.12} />
        )}

        <CueCalloutBanner
          state={planState}
          icon="🧭"
          title="الخوارزمية خطة شاملة (إدخال + حساب + إخراج) وليست مجرد معادلة رياضية."
          pill={<Ltr accent="#0284C7">Algorithm</Ltr>}
          accent="#0284C7"
          bg="#E0F2FE"
        />

        {planState.isEntered && !exCardState.isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 210 }}>
            <Scene02InputProcessOutputBeat
              frame={frame}
              fps={fps}
              startSec={cues.planCallout.enterSec - 0.18}
              endSec={cues.exampleCard.enterSec + 0.12}
            />
          </div>
        )}

        {exCardState.isEntered && (
          <>
            <CueMotionBox state={exCardState}>
              <SurfaceCard borderAccent="#4F46E588" bg="#EEF2FF" padding="10px 13px" style={{ direction: "rtl", fontFamily: FONT_AR }}>
                <div style={{ fontSize: 14.5, fontWeight: 900, color: "#312E81", marginBottom: 6 }}>
                  مثال تطبيقي: حساب متوسط 3 درجات حرارة
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                  {steps.map((step, idx) => {
                    const st = stepStates[idx];
                    const isNow = st && st.isActive;
                    return (
                      <CueMotionBox key={step.num} state={st}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            background: isNow ? "#D1FAE5" : "#FFFFFF",
                            border: `1.5px solid ${isNow ? "#059669" : "#4F46E544"}`,
                            borderRadius: 10,
                            padding: "6px 10px",
                          }}
                        >
                          <span
                            dir="ltr"
                            style={{
                              width: 24,
                              height: 24,
                              borderRadius: 8,
                              background: isNow ? "#059669" : "#4F46E5",
                              color: "#FFFFFF",
                              fontFamily: FONT_MONO,
                              fontWeight: 900,
                              fontSize: 12.5,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            {step.num}
                          </span>
                          <span style={{ fontSize: 13.5, fontWeight: isNow ? 900 : 700, color: LIGHT_THEME.textPrimary }}>
                            {step.label}
                          </span>
                        </div>
                      </CueMotionBox>
                    );
                  })}
                </div>
              </SurfaceCard>
            </CueMotionBox>

            <div style={{ position: "relative", flex: 1, minHeight: 130 }}>
              <Scene02TempTraceBeat
                frame={frame}
                fps={fps}
                startSec={cues.exampleCard.enterSec - 0.18}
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
// SCENE 03: 9 STANDARD FLOWCHART SYMBOLS (SVG GRID)
// =========================================================================
const FlowchartShapeIcon = ({ shape, color }) => {
  if (shape === "oval") {
    return (
      <svg width="64" height="28" viewBox="0 0 64 30">
        <rect x="4" y="4" width="56" height="22" rx="11" fill="#FFFFFF" stroke={color} strokeWidth="2.4" />
      </svg>
    );
  }
  if (shape === "parallelogram") {
    return (
      <svg width="64" height="28" viewBox="0 0 64 30">
        <polygon points="14,4 58,4 50,26 6,26" fill="#FFFFFF" stroke={color} strokeWidth="2.4" />
      </svg>
    );
  }
  if (shape === "rect") {
    return (
      <svg width="64" height="28" viewBox="0 0 64 30">
        <rect x="6" y="4" width="52" height="22" rx="3" fill="#FFFFFF" stroke={color} strokeWidth="2.4" />
      </svg>
    );
  }
  if (shape === "diamond") {
    return (
      <svg width="64" height="28" viewBox="0 0 64 30">
        <polygon points="32,2 58,15 32,28 6,15" fill="#FFFFFF" stroke={color} strokeWidth="2.4" />
      </svg>
    );
  }
  if (shape === "hexagon") {
    return (
      <svg width="64" height="28" viewBox="0 0 64 30">
        <polygon points="16,4 48,4 58,15 48,26 16,26 6,15" fill="#FFFFFF" stroke={color} strokeWidth="2.4" />
      </svg>
    );
  }
  if (shape === "subroutine") {
    return (
      <svg width="64" height="28" viewBox="0 0 64 30">
        <rect x="6" y="4" width="52" height="22" fill="#FFFFFF" stroke={color} strokeWidth="2.4" />
        <line x1="14" y1="4" x2="14" y2="26" stroke={color} strokeWidth="2.2" />
        <line x1="50" y1="4" x2="50" y2="26" stroke={color} strokeWidth="2.2" />
      </svg>
    );
  }
  if (shape === "arrow") {
    return (
      <svg width="64" height="28" viewBox="0 0 64 30">
        <line x1="8" y1="15" x2="48" y2="15" stroke={color} strokeWidth="2.8" />
        <polygon points="46,9 58,15 46,21" fill={color} />
      </svg>
    );
  }
  if (shape === "connector") {
    return (
      <svg width="64" height="28" viewBox="0 0 64 30">
        <circle cx="32" cy="15" r="10" fill="#FFFFFF" stroke={color} strokeWidth="2.4" />
      </svg>
    );
  }
  return (
    <svg width="64" height="28" viewBox="0 0 64 30">
      <line x1="10" y1="15" x2="26" y2="15" stroke={color} strokeWidth="2" strokeDasharray="3 3" />
      <path d="M 38 4 L 28 4 L 28 26 L 38 26" fill="none" stroke={color} strokeWidth="2.4" />
    </svg>
  );
};

const Scene03NineSymbols = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene3.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const shapeStates = getGroupCueStates(frame, fps, duration, cues.shapes, {
    dimOpacity: 0.56,
    activeScale: 1.03,
    distance: 12,
    exitFrames: 11,
  });

  const shapes = [
    { shape: "oval", ar: "البيضوي (الطرفي)", en: "Terminal", use: "البداية والنهاية", col: "#4F46E5", bg: "#E0E7FF" },
    { shape: "parallelogram", ar: "متوازي الأضلاع", en: "Input/Output", use: "الإدخال والإخراج", col: "#0284C7", bg: "#E0F2FE" },
    { shape: "rect", ar: "المستطيل", en: "Process", use: "العمليات والتخزين", col: "#059669", bg: "#D1FAE5" },
    { shape: "diamond", ar: "المعين", en: "Decision", use: "اتخاذ القرار والاختيار", col: "#D97706", bg: "#FEF3C7" },
    { shape: "hexagon", ar: "السداسي", en: "Loop / Prep", use: "التكرار والدوران", col: "#7C3AED", bg: "#EDE9FE" },
    { shape: "subroutine", ar: "مستطيل بخطين", en: "Subroutine", use: "استدعاء برنامج فرعي", col: "#0D9488", bg: "#CCFBF1" },
    { shape: "arrow", ar: "السهم", en: "Flow Line", use: "اتجاه سير البرنامج", col: "#2563EB", bg: "#E0E7FF" },
    { shape: "connector", ar: "الدائرة الصغيرة", en: "Connector", use: "نقطة توصيل وربط", col: "#DC2626", bg: "#FFE4E6" },
    { shape: "comment", ar: "قوس متقطع", en: "Annotation", use: "كتابة التعليقات", col: "#4F46E5", bg: "#EDE9FE" },
  ];

  const row1Entered = shapeStates[0].isEntered;
  const row3Entered = shapeStates[6].isEntered;

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="الرموز التسعة القياسية"
      sceneNum={3}
      from={from}
      duration={duration}
      audioFile="audio/scene3.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.stickerTarget.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.shapes[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.shapes[3].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.shapes[6].enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="جدول الرموز القياسية ص 14"
              title="9 أشكال هندسية يتفق عليها جميع المبرمجين"
              subtitle="لكل شكل دلالة محددة تماماً في الإدخال، المعالجة، القرار، الربط، أو التعليق."
            />
          </div>
          <AnimatedSticker
            name="target"
            size={48}
            delay={secToFrame(cues.stickerTarget.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {!row1Entered && (
          <Scene03FlowchartIntroBeat frame={frame} fps={fps} endSec={cues.shapes[0].enterSec + 0.12} />
        )}

        {row1Entered && (
          <>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 7 }}>
              {shapes.map((s, idx) => {
                const st = shapeStates[idx];
                if (!st.isEntered) return null;
                return (
                  <CueMotionBox key={s.en} state={st}>
                    <SurfaceCard
                      padding="6px 6px"
                      borderAccent={st.isActive ? s.col : `${s.col}66`}
                      bg={s.bg}
                      style={{
                        textAlign: "center",
                        fontFamily: FONT_AR,
                        boxShadow: st.isActive ? `0 8px 18px -5px ${s.col}44, 0 0 0 2px ${s.col}33` : undefined,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "center", marginBottom: 3 }}>
                        <FlowchartShapeIcon shape={s.shape} color={s.col} />
                      </div>
                      <div style={{ fontSize: 12.2, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{s.ar}</div>
                      <div style={{ margin: "2px 0" }}>
                        <Ltr accent={s.col}>{s.en}</Ltr>
                      </div>
                      <div style={{ fontSize: 10.8, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{s.use}</div>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>

            <div style={{ position: "relative", flex: 1, minHeight: 155 }}>
              {!row3Entered && (
                <Scene03SymbolSpotlightBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.shapes[0].enterSec - 0.18}
                  endSec={cues.shapes[6].enterSec + 0.12}
                />
              )}
              {row3Entered && (
                <Scene03SymbolsSummaryStrip
                  frame={frame}
                  fps={fps}
                  startSec={cues.shapes[6].enterSec - 0.18}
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
// SCENE 04: 5 BENEFITS OF FLOWCHARTS
// =========================================================================
const Scene04FiveBenefits = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene4.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const benefitStates = getGroupCueStates(frame, fps, duration, cues.benefits, {
    dimOpacity: 0.48,
    activeScale: 1.018,
    distance: 12,
    exitFrames: 11,
  });

  const benefits = [
    { num: 1, title: "صورة متكاملة للحل", desc: "رؤية شاملة لخطوات البرنامج من البداية حتى النهاية.", col: "#4F46E5", bg: "#E0E7FF" },
    { num: 2, title: "تشخيص الأخطاء المنطقية", desc: "سهولة كشف الخلل المنطقي قبل كتابة الكود الفعلي.", col: "#059669", bg: "#D1FAE5" },
    { num: 3, title: "سهولة إدخال التعديلات", desc: "تحديث أي جزء بسرعة دون إعادة دراسة المشكلة كاملة.", col: "#0284C7", bg: "#E0F2FE" },
    { num: 4, title: "ضرورية مع كثرة التفرعات", desc: "تنظيم الاحتمالات المتعددة التي يصعب تتبعها ذهنياً.", col: "#D97706", bg: "#FEF3C7" },
    { num: 5, title: "مرجع مستقبلي جاهز", desc: "توثيق يساعد في حل مشكلات مشابهة مستقبلاً.", col: "#7C3AED", bg: "#EDE9FE" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="أهمية خرائط التدفق"
      sceneNum={4}
      from={from}
      duration={duration}
      audioFile="audio/scene4.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerLightbulb.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.benefits[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.benefits[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.benefits[2].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.benefits[3].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.benefits[4].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="فوائد الخرائط الخمس (ص 14–15)"
              title="لماذا نرسم خريطة التدفق قبل كتابة الكود؟"
              subtitle="خمس فوائد تجعل المخطط الانسيابي أداة المبرمج الأساسية قبل التنفيذ."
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {!benefitStates[0].isEntered && (
          <Scene04WhyFlowchartBeat frame={frame} fps={fps} endSec={cues.benefits[0].enterSec + 0.12} />
        )}

        {benefitStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: FONT_AR }}>
              {benefits.map((b, idx) => {
                const st = benefitStates[idx];
                if (!st.isEntered) return null;
                return (
                  <CueMotionBox key={b.num} state={st}>
                    <SurfaceCard
                      padding="6px 11px"
                      borderAccent={st.isActive ? b.col : `${b.col}55`}
                      bg={st.isActive ? b.bg : "#FFFFFF"}
                      style={{
                        direction: "rtl",
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        boxShadow: st.isActive ? `0 8px 18px -6px ${b.col}38` : undefined,
                      }}
                    >
                      <div
                        dir="ltr"
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: 9,
                          background: b.col,
                          color: "#FFFFFF",
                          fontFamily: FONT_MONO,
                          fontWeight: 900,
                          fontSize: 13.5,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {b.num}
                      </div>
                      <div style={{ lineHeight: 1.25 }}>
                        <div style={{ fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{b.title}</div>
                        <div style={{ fontSize: 11.8, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{b.desc}</div>
                      </div>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>

            <div style={{ position: "relative", flex: 1, minHeight: 165 }}>
              <Scene04BenefitDemoBeat
                frame={frame}
                fps={fps}
                startSec={cues.benefits[0].enterSec - 0.18}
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
// SCENE 05: SYSTEM FLOWCHART VS PROGRAM FLOWCHART
// =========================================================================
const Scene05SystemVsProgram = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene5.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards, {
    dimOpacity: 0.48,
    activeScale: 1.018,
    distance: 16,
    exitFrames: 11,
  });
  const pipeCardState = getCueElementState(frame, fps, duration, cues.pipelineCard, { distance: 14, exitFrames: 11 });
  const typeStates = getGroupCueStates(frame, fps, duration, cues.programTypes, {
    dimOpacity: 0.56,
    activeScale: 1.04,
    distance: 10,
    exitFrames: 10,
  });

  const compareCols = [
    {
      badge: "خرائط تدفق النظم",
      title: <Ltr accent="#D97706">System Flowchart</Ltr>,
      accent: "#D97706",
      bg: "#FEF3C7",
      items: [
        "تصميم الأجهزة الهندسية وأنظمة التحكم الذاتي بالمصانع.",
        "أمثلة: إشارات المرور، عوامة الخزانات، أبراج تقطير البترول، والغسالات.",
        "توضح موقع كل مرحلة وربط النظام بالأنظمة الأخرى وصيانته.",
      ],
    },
    {
      badge: "خرائط تدفق البرامج",
      title: <Ltr accent="#4F46E5">Program Flowchart</Ltr>,
      accent: "#4F46E5",
      bg: "#E0E7FF",
      items: [
        "توضح العلاقات المنطقية لخطوات حل مسألة برمجية محددة.",
        <>
          تمثّل الخوارزمية قبل تحويلها لكود <Ltr accent="#4F46E5">Python</Ltr> أو غيره.
        </>,
        "تنقسم إلى 4 أنواع رئيسية موضحة أدناه.",
      ],
    },
  ];

  const programTypes = [
    { icon: "➡️", title: "تتابع بسيط", sub: "Simple Sequential", color: "#4F46E5" },
    { icon: "🔀", title: "شكل متفرع", sub: "Branched", color: "#0284C7" },
    { icon: "🔁", title: "دوران واحد", sub: "Simple-Loop", color: "#059669" },
    { icon: "🔄", title: "دورانات متعددة", sub: "Multi-Loop", color: "#7C3AED" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="أنواع خرائط التدفق"
      sceneNum={5}
      from={from}
      duration={duration}
      audioFile="audio/scene5.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.compareCards[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.compareCards[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.pipelineCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.programTypes[0].enterSec, fps)} leadFrames={2} volume={0.14} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="التمييز الأهم في الامتحانات (ص 15)"
              title={
                <>
                  خرائط تدفق النظم <Ltr accent="#D97706">vs</Ltr> خرائط تدفق البرامج
                </>
              }
              subtitle="الفرق بين أنظمة التحكم الهندسية بالمصانع وتسلسل المنطق البرمجي."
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        {!compareStates[0].isEntered && (
          <Scene05TwoTypesIntroBeat frame={frame} fps={fps} endSec={cues.compareCards[0].enterSec + 0.12} />
        )}

        {compareStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {compareCols.map((col, idx) => {
                const st = compareStates[idx];
                return (
                  <div key={col.badge} style={{ position: "relative", minHeight: 215 }}>
                    {idx === 1 && !st.isEntered && (
                      <Scene05SystemExamplesSideBeat
                        frame={frame}
                        fps={fps}
                        startSec={cues.compareCards[0].enterSec + 0.05}
                        endSec={cues.compareCards[1].enterSec + 0.08}
                      />
                    )}
                    {st.isEntered && (
                      <CueMotionBox state={st} style={{ height: "100%" }}>
                        <SurfaceCard
                          padding="10px 11px"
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
                            <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 11.2, padding: "2px 9px" }} />
                          </div>
                          <div style={{ fontFamily: FONT_AR, fontSize: 14.5, fontWeight: 900, marginBottom: 6 }}>{col.title}</div>
                          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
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
                                  padding: "5px 8px",
                                  lineHeight: 1.38,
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

            {pipeCardState.isEntered && (
              <CueMotionBox state={pipeCardState}>
                <PipelineNodesDiagram
                  nodes={programTypes}
                  nodeStates={typeStates}
                  accent="#4F46E5"
                  animateArrows={false}
                />
              </CueMotionBox>
            )}

            <div style={{ position: "relative", flex: 1, minHeight: 140 }}>
              {!compareStates[1].isEntered && (
                <Scene05SystemRealWorldBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.compareCards[0].enterSec - 0.18}
                  endSec={cues.compareCards[1].enterSec + 0.12}
                />
              )}
              {compareStates[1].isEntered && !pipeCardState.isEntered && (
                <Scene05ProgramBridgeBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.compareCards[1].enterSec - 0.18}
                  endSec={cues.pipelineCard.enterSec + 0.12}
                />
              )}
              {pipeCardState.isEntered && (
                <Scene05FourPatternsFooterBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.pipelineCard.enterSec - 0.18}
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
// SCENE 06: 9 DRAWING GUIDELINES & ARROW RULES (EXAM TRAPS)
// =========================================================================
const Scene06ArrowRules = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene6.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const arrowStates = getGroupCueStates(frame, fps, duration, cues.arrowCards, {
    dimOpacity: 0.48,
    activeScale: 1.024,
    distance: 14,
    exitFrames: 11,
  });
  const trapState = getCueElementState(frame, fps, duration, cues.trapCallout, { distance: 14, exitFrames: 10 });

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="قواعد الأسهم والإرشادات"
      sceneNum={6}
      from={from}
      duration={duration}
      audioFile="audio/scene6.wav"
      enterSfx="whoosh_fast"
    >
      <ProceduralSfxCue name="alert" at={secToFrame(cues.stickerPolice.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.arrowCards[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="alert" at={secToFrame(cues.arrowCards[1].enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.arrowCards[2].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.trapCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="قواعد الأسهم الحرجة في الصح والخطأ (ص 16)"
              title="كم سهماً يدخل ويخرج من كل رمز؟"
              subtitle="الاتجاه الطبيعي: من اليسار لليمين ومن أعلى لأسفل، وبداية واحدة تؤدي للنهاية."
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        {!arrowStates[0].isEntered && (
          <Scene06DirectionRulesBeat frame={frame} fps={fps} endSec={cues.arrowCards[0].enterSec + 0.12} />
        )}

        {arrowStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 9 }}>
              <CueMotionBox state={arrowStates[0]}>
                <SurfaceCard
                  borderAccent={arrowStates[0].isActive ? "#059669" : "#05966966"}
                  bg="#D1FAE5"
                  padding="10px 9px"
                  style={{
                    textAlign: "center",
                    fontFamily: FONT_AR,
                    boxShadow: arrowStates[0].isActive ? "0 10px 22px -6px #05966944" : undefined,
                  }}
                >
                  <svg width="100" height="68" viewBox="0 0 100 72">
                    <line x1="50" y1="2" x2="50" y2="18" stroke="#059669" strokeWidth="2.4" />
                    <polygon points="46,16 54,16 50,22" fill="#059669" />
                    <rect x="20" y="23" width="60" height="24" rx="4" fill="#FFFFFF" stroke="#059669" strokeWidth="2.4" />
                    <line x1="50" y1="47" x2="50" y2="64" stroke="#059669" strokeWidth="2.4" />
                    <polygon points="46,62 54,62 50,69" fill="#059669" />
                  </svg>
                  <div style={{ fontSize: 13.8, fontWeight: 900, color: "#065F46" }}>
                    رمز المعالجة (<Ltr accent="#059669">Process</Ltr>)
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>يخرج منه خط واحد فقط</div>
                </SurfaceCard>
              </CueMotionBox>

              <div style={{ position: "relative", minHeight: 145 }}>
                {!arrowStates[1].isEntered && (
                  <Scene06GridSideFillerBeat
                    frame={frame}
                    fps={fps}
                    variant="decision"
                    startSec={cues.arrowCards[0].enterSec + 0.05}
                    endSec={cues.arrowCards[1].enterSec + 0.08}
                  />
                )}
                {arrowStates[1].isEntered && (
                  <CueMotionBox state={arrowStates[1]}>
                    <SurfaceCard
                      borderAccent={arrowStates[1].isActive ? "#DC2626" : "#DC262666"}
                      bg="#FFE4E6"
                      padding="10px 9px"
                      style={{
                        textAlign: "center",
                        fontFamily: FONT_AR,
                        boxShadow: arrowStates[1].isActive ? "0 10px 22px -6px #DC262644" : undefined,
                      }}
                    >
                      <svg width="100" height="68" viewBox="0 0 100 72">
                        <line x1="50" y1="2" x2="50" y2="15" stroke="#059669" strokeWidth="2.4" />
                        <polygon points="46,13 54,13 50,19" fill="#059669" />
                        <polygon points="50,20 76,36 50,52 24,36" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.4" />
                        <line x1="24" y1="36" x2="8" y2="36" stroke="#DC2626" strokeWidth="2.2" />
                        <line x1="76" y1="36" x2="92" y2="36" stroke="#DC2626" strokeWidth="2.2" />
                        <line x1="50" y1="52" x2="50" y2="67" stroke="#DC2626" strokeWidth="2.2" />
                      </svg>
                      <div style={{ fontSize: 13.8, fontWeight: 900, color: "#991B1B" }}>
                        رمز القرار (<Ltr accent="#DC2626">Decision</Ltr>)
                      </div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>يدخل 1 فقط، ويخرج 2+</div>
                    </SurfaceCard>
                  </CueMotionBox>
                )}
              </div>

              <div style={{ position: "relative", minHeight: 145 }}>
                {!arrowStates[2].isEntered && (
                  <Scene06GridSideFillerBeat
                    frame={frame}
                    fps={fps}
                    variant="terminal"
                    startSec={cues.arrowCards[0].enterSec + 0.05}
                    endSec={cues.arrowCards[2].enterSec + 0.08}
                  />
                )}
                {arrowStates[2].isEntered && (
                  <CueMotionBox state={arrowStates[2]}>
                    <SurfaceCard
                      borderAccent={arrowStates[2].isActive ? "#4F46E5" : "#4F46E566"}
                      bg="#E0E7FF"
                      padding="10px 9px"
                      style={{
                        textAlign: "center",
                        fontFamily: FONT_AR,
                        boxShadow: arrowStates[2].isActive ? "0 10px 22px -6px #4F46E544" : undefined,
                      }}
                    >
                      <svg width="100" height="68" viewBox="0 0 100 72">
                        <rect x="22" y="10" width="56" height="22" rx="11" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2.4" />
                        <text x="50" y="25" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="700" fill="#4F46E5">Start</text>
                        <line x1="50" y1="32" x2="50" y2="56" stroke="#4F46E5" strokeWidth="2.4" />
                        <polygon points="46,54 54,54 50,62" fill="#4F46E5" />
                      </svg>
                      <div style={{ fontSize: 13.8, fontWeight: 900, color: "#312E81" }}>
                        الرمز الطرفي (<Ltr accent="#4F46E5">Terminator</Ltr>)
                      </div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>خط 1 فقط (داخل أو خارج)</div>
                    </SurfaceCard>
                  </CueMotionBox>
                )}
              </div>
            </div>

            <CueCalloutBanner
              state={trapState}
              icon="⚠️"
              title="فخ متكرر: رمز القرار يدخل إليه خط واحد فقط (وليس خطين!) وتُختبر الخريطة بمدخلات معروفة مسبقاً."
              accent="#DC2626"
              bg="#FFE4E6"
              pill={<CalmBadge label="القرار: 1 داخل، 2+ خارج" accent="#DC2626" bg="#FFFFFF" />}
            />

            <div style={{ position: "relative", flex: 1, minHeight: 165 }}>
              {!trapState.isEntered && (
                <Scene06ArrowTrapDemoBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.arrowCards[0].enterSec - 0.18}
                  endSec={cues.trapCallout.enterSec + 0.12}
                />
              )}
              {trapState.isEntered && (
                <Scene06NineRulesBottomBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.trapCallout.enterSec - 0.18}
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
// SCENE 07: PROS & CONS + PSEUDO-CODE & DESK TRACING
// =========================================================================
const Scene07ProsConsAndTerms = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene7.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards, {
    dimOpacity: 0.48,
    activeScale: 1.018,
    distance: 14,
    exitFrames: 11,
  });
  const termStates = getGroupCueStates(frame, fps, duration, cues.termCards, {
    dimOpacity: 0.48,
    activeScale: 1.02,
    distance: 14,
    exitFrames: 11,
  });

  const pros = {
    badge: "المميزات الست ✓",
    title: "نقاط القوة",
    accent: "#059669",
    bg: "#D1FAE5",
    items: [
      "1. الاتصال الجيد · 2. التحليل الفعال",
      "3. التوثيق الصحيح · 4. التكويد الكفء",
      "5. تصحيح الأخطاء · 6. كفاءة الصيانة",
    ],
  };

  const cons = {
    badge: "العيوب الأربعة !",
    title: "عند تعقد المشكلة",
    accent: "#D97706",
    bg: "#FEF3C7",
    items: [
      "1. الأسلوب المعقد عند كبر المشروع",
      "2. صعوبة التعديلات وإعادة الرسم",
      "3. مشقة النسخ · 4. كثرة التفاصيل",
    ],
  };

  const renderBox = (col, st) => (
    <CueMotionBox state={st} style={{ height: "100%" }}>
      <SurfaceCard
        padding="9px 11px"
        borderAccent={st.isActive ? col.accent : `${col.accent}55`}
        bg={col.bg}
        style={{
          direction: "rtl",
          height: "100%",
          boxSizing: "border-box",
          boxShadow: st.isActive ? `0 9px 20px -6px ${col.accent}38` : undefined,
        }}
      >
        <div style={{ marginBottom: 4 }}>
          <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 11, padding: "2px 8px" }} />
        </div>
        <div style={{ fontFamily: FONT_AR, fontSize: 14, fontWeight: 900, color: LIGHT_THEME.textPrimary, marginBottom: 5 }}>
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
                padding: "4px 8px",
                lineHeight: 1.35,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </SurfaceCard>
    </CueMotionBox>
  );

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="مميزات وعيوب ومصطلحات"
      sceneNum={7}
      from={from}
      duration={duration}
      audioFile="audio/scene7.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.compareCards[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="alert" at={secToFrame(cues.compareCards[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.termCards[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.termCards[1].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="الكتاب ص 16–17 + ملف أسئلة الفصل الثاني"
              title="6 مميزات و 4 عيوب لخرائط التدفق"
              subtitle={
                <>
                  مع أهم مصطلحين في أسئلة الفصل: <Ltr accent="#4F46E5">Pseudo-code</Ltr> و{" "}
                  <Ltr accent="#7C3AED">Desk Tracing</Ltr>.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="balance_scale"
            size={48}
            delay={secToFrame(cues.stickerBalance.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div style={{ minHeight: 195 }}>{renderBox(pros, compareStates[0])}</div>
          <div style={{ position: "relative", minHeight: 195 }}>
            {!compareStates[1].isEntered && (
              <Scene07ProsSideBeat
                frame={frame}
                fps={fps}
                startSec={cues.compareCards[0].enterSec}
                endSec={cues.compareCards[1].enterSec + 0.08}
              />
            )}
            {compareStates[1].isEntered && renderBox(cons, compareStates[1])}
          </div>
        </div>

        {termStates[0].isEntered && (
          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div style={{ minHeight: 105 }}>
              {renderBox(
                {
                  badge: "وصف شبه مكتوب",
                  title: <Ltr accent="#4F46E5">Pseudo-code</Ltr>,
                  accent: "#4F46E5",
                  bg: "#E0E7FF",
                  items: ["تمثيل الخوارزمية بصياغة قريبة من لغات البرمجة دون التزام حرفي بقواعدها."],
                },
                termStates[0]
              )}
            </div>
            <div style={{ position: "relative", minHeight: 105 }}>
              {!termStates[1].isEntered && (
                <Scene07PseudoSideBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.termCards[0].enterSec}
                  endSec={cues.termCards[1].enterSec + 0.08}
                />
              )}
              {termStates[1].isEntered &&
                renderBox(
                  {
                    badge: "اختبار يدوي",
                    title: <Ltr accent="#7C3AED">Desk Tracing</Ltr>,
                    accent: "#7C3AED",
                    bg: "#EDE9FE",
                    items: ["تتبع الخوارزمية يدوياً ببيانات تجريبية على الورق قبل كتابة الكود."],
                  },
                  termStates[1]
                )}
            </div>
          </div>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 145 }}>
          {!compareStates[1].isEntered && (
            <Scene07ProsVisualBeat
              frame={frame}
              fps={fps}
              startSec={0.2}
              endSec={cues.compareCards[1].enterSec + 0.12}
            />
          )}
          {compareStates[1].isEntered && !termStates[0].isEntered && (
            <Scene07ConsSpotlightBeat
              frame={frame}
              fps={fps}
              startSec={cues.compareCards[1].enterSec - 0.18}
              endSec={cues.termCards[0].enterSec + 0.12}
            />
          )}
          {termStates[0].isEntered && (
            <Scene07TermsDemoBeat
              frame={frame}
              fps={fps}
              startSec={cues.termCards[0].enterSec - 0.18}
              endSec={duration / fps - 0.15}
            />
          )}
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 08: EXAMPLE 1 — GIZA INSTITUTE PARTY (1000 STUDENTS, 48% TRAP)
// =========================================================================
const Scene08PartyExample = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene8.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const trapState = getCueElementState(frame, fps, duration, cues.trapBanner, { distance: 14, exitFrames: 10 });
  const orderState = getCueElementState(frame, fps, duration, cues.orderBanner, { distance: 14, exitFrames: 10 });
  const stepStates = getGroupCueStates(frame, fps, duration, cues.steps, {
    dimOpacity: 0.48,
    activeScale: 1.02,
    distance: 12,
    exitFrames: 11,
  });

  const steps = [
    { num: "x", label: <>إجمالي الحضور: <Ltr accent="#4F46E5">{"x = 1000 * 0.70 = 700"}</Ltr> طالب وطالبة</>, col: "#4F46E5", bg: "#E0E7FF" },
    { num: "y", label: <>عدد الأولاد الحاضرين: <Ltr accent="#0284C7">{"y = 700 * 0.60 = 420"}</Ltr> ولداً</>, col: "#0284C7", bg: "#E0F2FE" },
    { num: "z", label: <>عدد البنات الحاضرات: <Ltr accent="#059669">{"z = 700 - 420 = 280"}</Ltr> بنتاً ✓</>, col: "#059669", bg: "#D1FAE5" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="مثال 1: مسألة حفل الجيزة"
      sceneNum={8}
      from={from}
      duration={duration}
      audioFile="audio/scene8.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="alert" at={secToFrame(cues.trapBanner.enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.orderBanner.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.steps[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.steps[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="success" at={secToFrame(cues.steps[2].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="مثال الكتاب ص 17 · معهد الجيزة العالي (1000 طالب)"
              title="كم عدد البنات اللاتي حضرن الحفل؟"
              subtitle="حضر 70% من الإجمالي، وكان 60% من الحضور أولاداً؛ انتبه للبيان المشتت!"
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
        {!trapState.isEntered && (
          <Scene08ProblemSetupBeat frame={frame} fps={fps} endSec={cues.trapBanner.enterSec + 0.12} />
        )}

        <CueCalloutBanner
          state={trapState}
          icon="🚫"
          title="بيان غير مؤثر يُهمل تماماً: نسبة البنات بالمعهد 48% لا تدخل في الحساب!"
          pill={<Ltr accent="#DC2626">{"48% X"}</Ltr>}
          accent="#DC2626"
          bg="#FFE4E6"
        />

        {stepStates[0].isEntered && (
          <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: FONT_AR }}>
            {steps.map((s, idx) => {
              const st = stepStates[idx];
              if (!st.isEntered) return null;
              return (
                <CueMotionBox key={s.num} state={st}>
                  <SurfaceCard
                    padding="8px 12px"
                    borderAccent={st.isActive ? s.col : `${s.col}66`}
                    bg={st.isActive ? s.bg : "#FFFFFF"}
                    style={{
                      direction: "rtl",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      boxShadow: st.isActive ? `0 8px 18px -6px ${s.col}38` : undefined,
                    }}
                  >
                    <span
                      dir="ltr"
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 9,
                        background: s.col,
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
                      {s.num}
                    </span>
                    <span style={{ fontSize: 14, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{s.label}</span>
                  </SurfaceCard>
                </CueMotionBox>
              );
            })}
          </div>
        )}

        <CueCalloutBanner
          state={orderState}
          icon="⚠️"
          title={
            <>
              الترتيب المنطقي إلزامي: لا يُحسب <Ltr accent="#0284C7">y</Ltr> قبل <Ltr accent="#4F46E5">x</Ltr>، ولا يُحسب{" "}
              <Ltr accent="#059669">z</Ltr> قبل <Ltr accent="#4F46E5">x</Ltr> و <Ltr accent="#0284C7">y</Ltr>.
            </>
          }
          accent="#4F46E5"
          bg="#E0E7FF"
        />

        {trapState.isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 150 }}>
            {!stepStates[0].isEntered && (
              <Scene08TrapAndOrderBeat
                frame={frame}
                fps={fps}
                startSec={cues.trapBanner.enterSec - 0.18}
                endSec={cues.steps[0].enterSec + 0.12}
              />
            )}
            {stepStates[0].isEntered && (
              <Scene08PartyCalcBeat
                frame={frame}
                fps={fps}
                startSec={cues.steps[0].enterSec - 0.18}
                endSec={duration / fps - 0.15}
              />
            )}
          </div>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 09: EXAMPLE 2 — DIVISION OF TWO NUMBERS & ZERO CHECK (FIG 2-2)
// =========================================================================
const Scene09DivisionFlowchart = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene9.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const chartState = getCueElementState(frame, fps, duration, cues.flowchartCard, { distance: 16, exitFrames: 11 });
  const calloutState = getCueElementState(frame, fps, duration, cues.twoEndsCallout, { distance: 14, exitFrames: 10 });

  const fc = cues.flowchartCard;
  const startHi = getHighlightStrength(frame, fps, fc.startHighlights) > 0.25;
  const readHi = getHighlightStrength(frame, fps, fc.readHighlights) > 0.25;
  const decHi = getHighlightStrength(frame, fps, fc.decisionHighlights) > 0.25;
  const yesHi = getHighlightStrength(frame, fps, fc.yesHighlights) > 0.25;
  const noHi = getHighlightStrength(frame, fps, fc.noHighlights) > 0.25;

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="مثال 2: القسمة على صفر"
      sceneNum={9}
      from={from}
      duration={duration}
      audioFile="audio/scene9.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(fc.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="alert" at={secToFrame(fc.decisionHighlights[0].startSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.twoEndsCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="شكل (2-2) ص 18 + صورة العرض التقديمي"
              title="خريطة قسمة رقمين مع فحص المقام"
              subtitle="نقرأ الرقمين أولاً ثم نفحص هل المقام يساوي صفراً؛ لاحظ: بداية واحدة ونهايتان."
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {!chartState.isEntered && (
          <Scene09IntroBeat frame={frame} fps={fps} endSec={fc.enterSec + 0.12} />
        )}

        {chartState.isEntered && (
          <>
            <CueMotionBox state={chartState}>
              <SurfaceCard borderAccent="#0284C766" bg="#FFFFFF" padding="8px 10px">
                <svg viewBox="0 0 600 315" style={{ width: "100%", height: 272, display: "block" }}>
                  <rect
                    x="235"
                    y="6"
                    width="130"
                    height="34"
                    rx="17"
                    fill={startHi ? "#C7D2FE" : "#E0E7FF"}
                    stroke="#4F46E5"
                    strokeWidth={startHi ? "3.2" : "2.4"}
                  />
                  <text x="300" y="28" textAnchor="middle" fontFamily={FONT_MONO} fontSize="14" fontWeight="700" fill="#312E81">Start</text>
                  <line x1="300" y1="40" x2="300" y2="56" stroke="#4F46E5" strokeWidth="2.2" />
                  <polygon points="295,54 305,54 300,62" fill="#4F46E5" />

                  <polygon
                    points="210,64 410,64 390,98 190,98"
                    fill={readHi ? "#BAE6FD" : "#E0F2FE"}
                    stroke="#0284C7"
                    strokeWidth={readHi ? "3.2" : "2.4"}
                  />
                  <text x="300" y="86" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="700" fill="#0369A1">
                    Read number1, number2
                  </text>
                  <line x1="300" y1="98" x2="300" y2="116" stroke="#0284C7" strokeWidth="2.2" />
                  <polygon points="295,114 305,114 300,122" fill="#0284C7" />

                  <polygon
                    points="300,124 410,164 300,204 190,164"
                    fill={decHi ? "#FDE68A" : "#FEF3C7"}
                    stroke="#D97706"
                    strokeWidth={decHi ? "3.4" : "2.6"}
                  />
                  <text x="300" y="168" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13.5" fontWeight="700" fill="#92400E">
                    {"Is number2 = 0?"}
                  </text>

                  <line x1="190" y1="164" x2="105" y2="164" stroke="#DC2626" strokeWidth={yesHi ? "3.2" : "2.4"} />
                  <line x1="105" y1="164" x2="105" y2="200" stroke="#DC2626" strokeWidth={yesHi ? "3.2" : "2.4"} />
                  <polygon points="100,198 110,198 105,206" fill="#DC2626" />
                  <text x="148" y="156" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill="#DC2626">Yes</text>

                  <polygon
                    points="25,208 195,208 180,246 10,246"
                    fill={yesHi ? "#FECDD3" : "#FFE4E6"}
                    stroke="#DC2626"
                    strokeWidth={yesHi ? "3.2" : "2.2"}
                  />
                  <text x="103" y="232" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.2" fontWeight="700" fill="#991B1B">
                    {"Print \"Impossible\""}
                  </text>
                  <line x1="103" y1="246" x2="103" y2="268" stroke="#DC2626" strokeWidth="2.2" />
                  <polygon points="98,266 108,266 103,274" fill="#DC2626" />
                  <rect x="48" y="275" width="110" height="30" rx="15" fill={yesHi ? "#FECDD3" : "#FFE4E6"} stroke="#DC2626" strokeWidth="2.2" />
                  <text x="103" y="295" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="700" fill="#991B1B">End (1)</text>

                  <line x1="410" y1="164" x2="495" y2="164" stroke="#059669" strokeWidth={noHi ? "3.2" : "2.4"} />
                  <line x1="495" y1="164" x2="495" y2="188" stroke="#059669" strokeWidth={noHi ? "3.2" : "2.4"} />
                  <polygon points="490,186 500,186 495,194" fill="#059669" />
                  <text x="452" y="156" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill="#059669">No</text>

                  <rect
                    x="398"
                    y="195"
                    width="194"
                    height="32"
                    rx="4"
                    fill={noHi ? "#A7F3D0" : "#D1FAE5"}
                    stroke="#059669"
                    strokeWidth={noHi ? "3.2" : "2.2"}
                  />
                  <text x="495" y="216" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="700" fill="#065F46">
                    {"Result = num1 / num2"}
                  </text>
                  <line x1="495" y1="227" x2="495" y2="242" stroke="#059669" strokeWidth="2.2" />
                  <polygon points="490,240 500,240 495,248" fill="#059669" />

                  <polygon points="415,249 585,249 570,275 400,275" fill={noHi ? "#A7F3D0" : "#D1FAE5"} stroke="#059669" strokeWidth="2.2" />
                  <text x="493" y="266" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="700" fill="#065F46">Output Result</text>
                  <line x1="493" y1="275" x2="493" y2="282" stroke="#059669" strokeWidth="2.2" />

                  <rect x="438" y="282" width="110" height="28" rx="14" fill={noHi ? "#A7F3D0" : "#D1FAE5"} stroke="#059669" strokeWidth="2.2" />
                  <text x="493" y="301" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="700" fill="#065F46">End (2)</text>
                </svg>
              </SurfaceCard>
            </CueMotionBox>

            <CueCalloutBanner
              state={calloutState}
              icon="✓"
              title="بداية واحدة ونهايتان عند التفرع — لاحظ Start واحدة و End (1) مع End (2)"
              accent="#0284C7"
              bg="#E0F2FE"
              pill={<Ltr accent="#0284C7">1 Start → 2 Ends</Ltr>}
            />

            <div style={{ position: "relative", flex: 1, minHeight: 155 }}>
              <Scene09BranchDemoBeat
                frame={frame}
                fps={fps}
                startSec={fc.enterSec - 0.18}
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
// SCENE 10: EXAMPLE 3 — SUM 1..100 SINGLE LOOP (FIG 2-3)
// =========================================================================
const Scene10SumLoopFlowchart = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene10.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const chartState = getCueElementState(frame, fps, duration, cues.flowchartCard, { distance: 16, exitFrames: 11 });
  const traceState = getCueElementState(frame, fps, duration, cues.traceCard, { distance: 16, exitFrames: 11 });

  const fc = cues.flowchartCard;
  const initHi = getHighlightStrength(frame, fps, fc.initHighlights) > 0.25;
  const incHi = getHighlightStrength(frame, fps, fc.incHighlights) > 0.25;
  const decHi = getHighlightStrength(frame, fps, fc.decisionHighlights) > 0.25;
  const loopHi = getHighlightStrength(frame, fps, fc.loopHighlights) > 0.25;
  const exitHi = getHighlightStrength(frame, fps, fc.exitHighlights) > 0.25;

  const traceRows = [
    { iter: "قبل الحلقة", n: "0", sum: "0", cond: "—", active: initHi },
    { iter: "الدورة 1", n: "1", sum: "1", cond: "N = 100? No", active: incHi },
    { iter: "الدورة 2", n: "2", sum: "3", cond: "N = 100? No", active: decHi },
    { iter: "الدورة 3", n: "3", sum: "6", cond: "N = 100? No", active: loopHi },
    { iter: "الدورة 100", n: "100", sum: "5050", cond: "N = 100? Yes ✓", active: exitHi },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="مثال 3: مجموع 1 إلى 100"
      sceneNum={10}
      from={from}
      duration={duration}
      audioFile="audio/scene10.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(fc.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(fc.incHighlights[0].startSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(fc.exitHighlights[0].startSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="خريطة الدوران الواحد · شكل (3-2) ص 19"
              title="جمع الأعداد الطبيعية من 1 إلى 100"
              subtitle={
                <>
                  تهيئة <Ltr accent="#0284C7">Sum = 0</Ltr> و <Ltr accent="#0284C7">N = 0</Ltr>، ثم تكرار الزيادة والجمع حتى يصل{" "}
                  <Ltr accent="#059669">N</Ltr> إلى <Ltr accent="#059669">100</Ltr>.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="chart_up"
            size={48}
            delay={secToFrame(cues.stickerChart.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {!chartState.isEntered && (
          <Scene10LoopIntroBeat frame={frame} fps={fps} endSec={fc.enterSec + 0.12} />
        )}

        {chartState.isEntered && (
          <>
            <div dir="rtl" style={{ display: "flex", gap: 10, alignItems: "stretch" }}>
              <CueMotionBox state={chartState} style={{ flex: 1.05 }}>
                <SurfaceCard borderAccent="#0284C766" bg="#FFFFFF" padding="7px 9px" style={{ height: "100%", boxSizing: "border-box" }}>
                  <svg viewBox="0 0 280 280" style={{ width: "100%", height: 248, display: "block" }}>
                    <rect x="85" y="4" width="110" height="28" rx="14" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="2.2" />
                    <text x="140" y="22" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="700" fill="#312E81">Start</text>
                    <line x1="140" y1="32" x2="140" y2="46" stroke="#4F46E5" strokeWidth="2" />

                    <rect
                      x="65"
                      y="47"
                      width="150"
                      height="30"
                      rx="4"
                      fill={initHi ? "#BAE6FD" : "#E0F2FE"}
                      stroke="#0284C7"
                      strokeWidth={initHi ? "3" : "2.2"}
                    />
                    <text x="140" y="66" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="700" fill="#0369A1">Sum = 0, N = 0</text>
                    <line x1="140" y1="77" x2="140" y2="92" stroke="#0284C7" strokeWidth="2" />

                    <circle cx="140" cy="92" r="3.5" fill="#0284C7" />

                    <rect
                      x="75"
                      y="99"
                      width="130"
                      height="28"
                      rx="4"
                      fill={incHi ? "#A7F3D0" : "#D1FAE5"}
                      stroke="#059669"
                      strokeWidth={incHi ? "3" : "2.2"}
                    />
                    <text x="140" y="117" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="700" fill="#065F46">N = N + 1</text>
                    <line x1="140" y1="127" x2="140" y2="140" stroke="#059669" strokeWidth="2" />

                    <rect
                      x="65"
                      y="141"
                      width="150"
                      height="28"
                      rx="4"
                      fill={incHi ? "#A7F3D0" : "#D1FAE5"}
                      stroke="#059669"
                      strokeWidth={incHi ? "3" : "2.2"}
                    />
                    <text x="140" y="159" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="700" fill="#065F46">Sum = Sum + N</text>
                    <line x1="140" y1="169" x2="140" y2="181" stroke="#059669" strokeWidth="2" />

                    <polygon
                      points="140,182 208,207 140,232 72,207"
                      fill={decHi ? "#FDE68A" : "#FEF3C7"}
                      stroke="#D97706"
                      strokeWidth={decHi ? "3.2" : "2.4"}
                    />
                    <text x="140" y="211" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="700" fill="#92400E">{"N = 100?"}</text>

                    <path
                      d="M 72 207 L 24 207 L 24 92 L 136 92"
                      fill="none"
                      stroke="#0284C7"
                      strokeWidth={loopHi ? "3.4" : "2.4"}
                      strokeDasharray="5 3"
                    />
                    <polygon points="132,88 139,92 132,96" fill="#0284C7" />
                    <text x="44" y="198" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="900" fill="#0284C7">No</text>

                    <line x1="140" y1="232" x2="140" y2="246" stroke="#059669" strokeWidth={exitHi ? "3" : "2.2"} />
                    <text x="158" y="243" fontFamily={FONT_MONO} fontSize="11" fontWeight="900" fill="#059669">Yes</text>

                    <polygon
                      points="78,247 212,247 202,272 68,272"
                      fill={exitHi ? "#A7F3D0" : "#D1FAE5"}
                      stroke="#059669"
                      strokeWidth={exitHi ? "3" : "2.2"}
                    />
                    <text x="140" y="264" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="700" fill="#065F46">Print Sum (5050)</text>
                  </svg>
                </SurfaceCard>
              </CueMotionBox>

              <CueMotionBox state={traceState} style={{ flex: 1 }}>
                <SurfaceCard borderAccent="#4F46E566" bg="#EEF2FF" padding="9px 10px" style={{ height: "100%", boxSizing: "border-box", fontFamily: FONT_AR }}>
                  <div style={{ fontSize: 13.5, fontWeight: 900, color: "#312E81", marginBottom: 6 }}>
                    جدول التتبع اليدوي (<Ltr accent="#4F46E5">Desk Tracing</Ltr>)
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    {traceRows.map((r, idx) => (
                      <div
                        key={r.iter}
                        style={{
                          background: idx === 4 ? "#D1FAE5" : r.active ? "#E0E7FF" : "#FFFFFF",
                          border: `1.5px solid ${idx === 4 ? "#059669" : r.active ? "#4F46E5" : "#CBD5E1"}`,
                          borderRadius: 9,
                          padding: "5px 8px",
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
                          <span>{r.iter}</span>
                          <Ltr accent={idx === 4 ? "#059669" : "#4F46E5"}>{`N=${r.n}, Sum=${r.sum}`}</Ltr>
                        </div>
                        <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 10.5, fontWeight: 700, color: idx === 4 ? "#047857" : LIGHT_THEME.textMuted, marginTop: 1 }}>
                          {r.cond}
                        </div>
                      </div>
                    ))}
                  </div>
                </SurfaceCard>
              </CueMotionBox>
            </div>

            <div style={{ position: "relative", flex: 1, minHeight: 165 }}>
              <Scene10LoopTraceStripBeat
                frame={frame}
                fps={fps}
                startSec={fc.enterSec - 0.18}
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
// SCENE 11: EXAMPLE 4 — MAX OF THREE NUMBERS A, B, C (FIG 2-4)
// =========================================================================
const Scene11MaxThreeNumbers = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene11.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const chartState = getCueElementState(frame, fps, duration, cues.flowchartCard, { distance: 16, exitFrames: 11 });
  const calloutState = getCueElementState(frame, fps, duration, cues.testCallout, { distance: 14, exitFrames: 10 });

  const fc = cues.flowchartCard;
  const readHi = getHighlightStrength(frame, fps, fc.readHighlights) > 0.25;
  const dec1Hi = getHighlightStrength(frame, fps, fc.dec1Highlights) > 0.25;
  const dec2Hi = getHighlightStrength(frame, fps, fc.dec2Highlights) > 0.25;
  const dec3Hi = getHighlightStrength(frame, fps, fc.dec3Highlights) > 0.25;
  const mergeHi = getHighlightStrength(frame, fps, fc.mergeHighlights) > 0.25;

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="مثال 4: أكبر 3 أرقام"
      sceneNum={11}
      from={from}
      duration={duration}
      audioFile="audio/scene11.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(fc.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(fc.dec2Highlights[0].startSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.testCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="خريطة متفرعة · شكل (4-2) ص 20"
              title={
                <>
                  إيجاد الرقم الأكبر بين <Ltr accent="#4F46E5">A</Ltr> و <Ltr accent="#0284C7">B</Ltr> و{" "}
                  <Ltr accent="#059669">C</Ltr>
                </>
              }
              subtitle={
                <>
                  ثلاثة قرارات متداخلة تقارن رقمين في كل خطوة حتى تلتقي جميع المسارات عند <Ltr accent="#4F46E5">End</Ltr>.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="target"
            size={48}
            delay={secToFrame(cues.stickerTarget.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {!chartState.isEntered && (
          <Scene11MaxIntroBeat frame={frame} fps={fps} endSec={fc.enterSec + 0.12} />
        )}

        {chartState.isEntered && (
          <>
            <CueMotionBox state={chartState}>
              <SurfaceCard borderAccent="#4F46E566" bg="#FFFFFF" padding="8px 10px">
                <svg viewBox="0 0 600 265" style={{ width: "100%", height: 238, display: "block" }}>
                  <rect x="240" y="4" width="120" height="28" rx="14" fill={readHi ? "#C7D2FE" : "#E0E7FF"} stroke="#4F46E5" strokeWidth={readHi ? "3" : "2.2"} />
                  <text x="300" y="22" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="700" fill="#312E81">Read A, B, C</text>
                  <line x1="300" y1="32" x2="300" y2="48" stroke="#4F46E5" strokeWidth="2" />

                  <polygon points="300,50 375,78 300,106 225,78" fill={dec1Hi ? "#FDE68A" : "#FEF3C7"} stroke="#D97706" strokeWidth={dec1Hi ? "3.2" : "2.4"} />
                  <text x="300" y="83" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="700" fill="#92400E">{"Is A > B?"}</text>

                  <line x1="225" y1="78" x2="145" y2="78" stroke="#059669" strokeWidth="2.2" />
                  <line x1="145" y1="78" x2="145" y2="108" stroke="#059669" strokeWidth="2.2" />
                  <text x="184" y="71" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="900" fill="#059669">Yes</text>

                  <polygon points="145,110 218,136 145,162 72,136" fill={dec2Hi ? "#BAE6FD" : "#E0F2FE"} stroke="#0284C7" strokeWidth={dec2Hi ? "3.2" : "2.2"} />
                  <text x="145" y="140" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="700" fill="#0369A1">{"Is A > C?"}</text>

                  <line x1="72" y1="136" x2="48" y2="136" stroke="#059669" strokeWidth="2" />
                  <line x1="48" y1="136" x2="48" y2="178" stroke="#059669" strokeWidth="2" />
                  <rect x="14" y="180" width="76" height="28" rx="4" fill={dec2Hi ? "#A7F3D0" : "#D1FAE5"} stroke="#059669" strokeWidth="2" />
                  <text x="52" y="198" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="700" fill="#065F46">Print A</text>

                  <line x1="218" y1="136" x2="240" y2="136" stroke="#DC2626" strokeWidth="2" />
                  <line x1="240" y1="136" x2="240" y2="178" stroke="#DC2626" strokeWidth="2" />
                  <rect x="200" y="180" width="80" height="28" rx="4" fill={dec2Hi ? "#A7F3D0" : "#D1FAE5"} stroke="#059669" strokeWidth="2" />
                  <text x="240" y="198" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="700" fill="#065F46">Print C</text>

                  <line x1="375" y1="78" x2="455" y2="78" stroke="#DC2626" strokeWidth="2.2" />
                  <line x1="455" y1="78" x2="455" y2="108" stroke="#DC2626" strokeWidth="2.2" />
                  <text x="415" y="71" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="900" fill="#DC2626">No</text>

                  <polygon points="455,110 528,136 455,162 382,136" fill={dec3Hi ? "#DDD6FE" : "#EDE9FE"} stroke="#7C3AED" strokeWidth={dec3Hi ? "3.2" : "2.4"} />
                  <text x="455" y="140" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="700" fill="#5B21B6">{"Is B > C?"}</text>

                  <line x1="382" y1="136" x2="360" y2="136" stroke="#059669" strokeWidth="2" />
                  <line x1="360" y1="136" x2="360" y2="178" stroke="#059669" strokeWidth="2" />
                  <rect x="320" y="180" width="80" height="28" rx="4" fill={dec3Hi ? "#A7F3D0" : "#D1FAE5"} stroke="#059669" strokeWidth={dec3Hi ? "3" : "2.2"} />
                  <text x="360" y="198" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="700" fill="#065F46">Print B</text>

                  <line x1="528" y1="136" x2="552" y2="136" stroke="#DC2626" strokeWidth="2" />
                  <line x1="552" y1="136" x2="552" y2="178" stroke="#DC2626" strokeWidth="2" />
                  <rect x="512" y="180" width="80" height="28" rx="4" fill={dec3Hi ? "#A7F3D0" : "#D1FAE5"} stroke="#059669" strokeWidth="2" />
                  <text x="552" y="198" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="700" fill="#065F46">Print C</text>

                  <line x1="52" y1="208" x2="52" y2="232" stroke="#64748B" strokeWidth="1.8" />
                  <line x1="240" y1="208" x2="240" y2="232" stroke="#64748B" strokeWidth="1.8" />
                  <line x1="360" y1="208" x2="360" y2="232" stroke="#64748B" strokeWidth="1.8" />
                  <line x1="552" y1="208" x2="552" y2="232" stroke="#64748B" strokeWidth="1.8" />
                  <line x1="52" y1="232" x2="552" y2="232" stroke={mergeHi ? "#4F46E5" : "#64748B"} strokeWidth={mergeHi ? "2.8" : "1.8"} />
                  <rect x="250" y="236" width="100" height="26" rx="13" fill={mergeHi ? "#C7D2FE" : "#E0E7FF"} stroke="#4F46E5" strokeWidth={mergeHi ? "3" : "2.2"} />
                  <text x="300" y="253" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="700" fill="#312E81">End</text>
                </svg>
              </SurfaceCard>
            </CueMotionBox>

            <CueCalloutBanner
              state={calloutState}
              icon="🔢"
              title={
                <>
                  تجربة سريعة: <Ltr accent="#4F46E5">A=10, B=25, C=18</Ltr> ← هل 10 أكبر من 25؟ (لا) ← هل 25 أكبر من 18؟ (نعم) ←{" "}
                  <Ltr accent="#059669">Print B</Ltr>
                </>
              }
              accent="#7C3AED"
              bg="#EDE9FE"
            />

            <div style={{ position: "relative", flex: 1, minHeight: 155 }}>
              <Scene11DryRunBeat
                frame={frame}
                fps={fps}
                startSec={fc.enterSec - 0.18}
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
// SCENE 12: EXAMPLE 5 — LAMP TROUBLESHOOTING (FIG 2-5)
// =========================================================================
const Scene12LampFlowchart = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene12.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const chartState = getCueElementState(frame, fps, duration, cues.flowchartCard, { distance: 16, exitFrames: 11 });
  const calloutState = getCueElementState(frame, fps, duration, cues.conclusionCallout, { distance: 14, exitFrames: 10 });

  const fc = cues.flowchartCard;
  const startHi = getHighlightStrength(frame, fps, fc.startHighlights) > 0.25;
  const dec1Hi = getHighlightStrength(frame, fps, fc.dec1Highlights) > 0.25;
  const plugHi = getHighlightStrength(frame, fps, fc.plugInHighlights) > 0.25;
  const dec2Hi = getHighlightStrength(frame, fps, fc.dec2Highlights) > 0.25;
  const repHi = getHighlightStrength(frame, fps, fc.replaceHighlights) > 0.25;
  const elecHi = getHighlightStrength(frame, fps, fc.electricianHighlights) > 0.25;

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="مثال 5: إصلاح اللمبة"
      sceneNum={12}
      from={from}
      duration={duration}
      audioFile="audio/scene12.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(fc.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(fc.dec2Highlights[0].startSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.conclusionCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="خرائط الحياة اليومية · شكل (5-2) ص 21"
              title="خريطة تدفق إصلاح لمبة لا تعمل"
              subtitle="تُثبت أن خرائط التدفق تنظم أي تسلسل منطقي للقرارات خارج الحسابات الرياضية."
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {!chartState.isEntered && (
          <Scene12DailyIntroBeat frame={frame} fps={fps} endSec={fc.enterSec + 0.12} />
        )}

        {chartState.isEntered && (
          <>
            <CueMotionBox state={chartState}>
              <SurfaceCard borderAccent="#D9770666" bg="#FFFFFF" padding="8px 10px">
                <svg viewBox="0 0 600 275" style={{ width: "100%", height: 245, display: "block" }}>
                  <rect x="210" y="6" width="180" height="32" rx="16" fill={startHi ? "#FECDD3" : "#FFE4E6"} stroke="#DC2626" strokeWidth={startHi ? "3.2" : "2.4"} />
                  <text x="300" y="27" textAnchor="middle" fontFamily={FONT_AR} fontSize="14" fontWeight="900" fill="#991B1B">اللمبة لا تعمل</text>
                  <line x1="300" y1="38" x2="300" y2="56" stroke="#DC2626" strokeWidth="2.2" />

                  <polygon points="300,58 410,92 300,126 190,92" fill={dec1Hi ? "#FDE68A" : "#FEF3C7"} stroke="#D97706" strokeWidth={dec1Hi ? "3.2" : "2.4"} />
                  <text x="300" y="96" textAnchor="middle" fontFamily={FONT_AR} fontSize="13.5" fontWeight="900" fill="#92400E">هل اللمبة موصلة بالفيشة؟</text>

                  <line x1="190" y1="92" x2="95" y2="92" stroke="#DC2626" strokeWidth="2.2" />
                  <line x1="95" y1="92" x2="95" y2="128" stroke="#DC2626" strokeWidth="2.2" />
                  <text x="145" y="84" textAnchor="middle" fontFamily={FONT_AR} fontSize="13" fontWeight="900" fill="#DC2626">لا</text>
                  <rect x="18" y="130" width="154" height="36" rx="8" fill={plugHi ? "#A7F3D0" : "#D1FAE5"} stroke="#059669" strokeWidth={plugHi ? "3" : "2.2"} />
                  <text x="95" y="153" textAnchor="middle" fontFamily={FONT_AR} fontSize="13.5" fontWeight="900" fill="#065F46">وصّل اللمبة بالفيشة</text>

                  <line x1="410" y1="92" x2="465" y2="92" stroke="#059669" strokeWidth="2.2" />
                  <line x1="465" y1="92" x2="465" y2="128" stroke="#059669" strokeWidth="2.2" />
                  <text x="438" y="84" textAnchor="middle" fontFamily={FONT_AR} fontSize="13" fontWeight="900" fill="#059669">نعم</text>

                  <polygon points="465,130 572,164 465,198 358,164" fill={dec2Hi ? "#BAE6FD" : "#E0F2FE"} stroke="#0284C7" strokeWidth={dec2Hi ? "3.2" : "2.4"} />
                  <text x="465" y="168" textAnchor="middle" fontFamily={FONT_AR} fontSize="13.5" fontWeight="900" fill="#0369A1">هل اللمبة محترقة؟</text>

                  <line x1="358" y1="164" x2="295" y2="164" stroke="#059669" strokeWidth="2.2" />
                  <line x1="295" y1="164" x2="295" y2="215" stroke="#059669" strokeWidth="2.2" />
                  <text x="328" y="156" textAnchor="middle" fontFamily={FONT_AR} fontSize="13" fontWeight="900" fill="#059669">نعم</text>
                  <rect x="215" y="216" width="160" height="38" rx="8" fill={repHi ? "#C7D2FE" : "#E0E7FF"} stroke="#4F46E5" strokeWidth={repHi ? "3" : "2.2"} />
                  <text x="295" y="240" textAnchor="middle" fontFamily={FONT_AR} fontSize="13.5" fontWeight="900" fill="#312E81">استبدل اللمبة بأخرى</text>

                  <line x1="465" y1="198" x2="465" y2="215" stroke="#DC2626" strokeWidth="2.2" />
                  <text x="485" y="210" textAnchor="middle" fontFamily={FONT_AR} fontSize="13" fontWeight="900" fill="#DC2626">لا</text>
                  <rect x="392" y="216" width="186" height="38" rx="8" fill={elecHi ? "#FDE68A" : "#FEF3C7"} stroke="#D97706" strokeWidth={elecHi ? "3" : "2.2"} />
                  <text x="485" y="240" textAnchor="middle" fontFamily={FONT_AR} fontSize="13" fontWeight="900" fill="#92400E">استدعِ فنياً كهربائياً</text>
                </svg>
              </SurfaceCard>
            </CueMotionBox>

            <CueCalloutBanner
              state={calloutState}
              icon="✓"
              title="3 قرارات عملية تنهي العطل — خرائط التدفق تنظم أي تسلسل منطقي للقرارات!"
              accent="#059669"
              bg="#D1FAE5"
              pill={<CalmBadge label="ص 21" accent="#059669" bg="#FFFFFF" />}
            />

            <div style={{ position: "relative", flex: 1, minHeight: 155 }}>
              <Scene12LampStepsBeat
                frame={frame}
                fps={fps}
                startSec={fc.enterSec - 0.18}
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
// SCENE 13: EXAM TRAPS FROM CH2 QUESTION BANKS (185 QUESTIONS)
// =========================================================================
const Scene13ExamTraps = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene13.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const trapStates = getGroupCueStates(frame, fps, duration, cues.traps, {
    dimOpacity: 0.48,
    activeScale: 1.018,
    distance: 10,
    exitFrames: 11,
  });

  const traps = [
    {
      trap: <>إشارات المرور مثال على <Ltr accent="#991B1B">Program Flowchart</Ltr></>,
      fix: <>الصواب: مثال على <Ltr accent="#059669">SYSTEM FLOW CHART</Ltr></>,
      col: "#DC2626",
      bg: "#FFE4E6",
    },
    {
      trap: "ترتيب المعادلات في الخوارزمية اختياري",
      fix: <>الصواب: الترتيب إلزامي (<Ltr accent="#0284C7">x</Ltr> ثم <Ltr accent="#0284C7">y</Ltr> ثم <Ltr accent="#0284C7">z</Ltr>)</>,
      col: "#0284C7",
      bg: "#E0F2FE",
    },
    {
      trap: "استخدام 48% في مسألة حفل معهد الجيزة",
      fix: "الصواب: بيان غير مؤثر يُهمل (الناتج 280)",
      col: "#059669",
      bg: "#D1FAE5",
    },
    {
      trap: "المستطيل للإدخال والإخراج ومتوازي الأضلاع للعمليات",
      fix: "الصواب: العكس تماماً (المستطيل للمعالجة)",
      col: "#D97706",
      bg: "#FEF3C7",
    },
    {
      trap: "رمز القرار يدخل إليه خطان فأكثر",
      fix: "الصواب: يدخل 1 فقط ويخرج 2 فأكثر",
      col: "#4F46E5",
      bg: "#E0E7FF",
    },
    {
      trap: "رسم الخريطة الصحيحة يمنع الأخطاء النحوية",
      fix: <>الصواب: يكشف المنطقية فقط ولا يمنع <Ltr accent="#7C3AED">Syntax Errors</Ltr></>,
      col: "#7C3AED",
      bg: "#EDE9FE",
    },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="أخطر 6 فخاخ امتحانية"
      sceneNum={13}
      from={from}
      duration={duration}
      audioFile="audio/scene13.wav"
      enterSfx="whoosh_fast"
    >
      <ProceduralSfxCue name="alert" at={secToFrame(cues.stickerPolice.enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.traps[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.traps[3].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.traps[5].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="ملف الأسئلة (35) + بنك الفصل الثاني (150)"
              title="أخطر 6 فخاخ امتحانية في الفصل الثاني"
              subtitle="احفظ التصويب الدقيق لكل فخ قبل الدخول إلى بنك الأسئلة التفاعلي."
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
          <Scene13BankIntroBeat frame={frame} fps={fps} endSec={cues.traps[0].enterSec + 0.12} />
        )}

        {trapStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 5, fontFamily: FONT_AR }}>
              {traps.map((t, idx) => {
                const st = trapStates[idx];
                if (!st.isEntered) return null;
                return (
                  <CueMotionBox key={idx} state={st}>
                    <SurfaceCard
                      padding="5px 10px"
                      borderAccent={st.isActive ? t.col : `${t.col}55`}
                      bg={st.isActive ? t.bg : "#FFFFFF"}
                      style={{
                        direction: "rtl",
                        boxShadow: st.isActive ? `0 8px 16px -5px ${t.col}36` : undefined,
                      }}
                    >
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#991B1B" }}>{"✗ الفخ: "}{t.trap}</div>
                      <div style={{ fontSize: 12.6, fontWeight: 900, color: "#065F46", marginTop: 1 }}>{"✓ "}{t.fix}</div>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>

            <div style={{ position: "relative", flex: 1, minHeight: 155 }}>
              <Scene13TrapSpotlightBeat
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
// SCENE 14: OUTRO & TRANSITION TO VIDEO 3 (PYTHON)
// =========================================================================
const Scene14Outro = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene14.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const milestoneStates = getGroupCueStates(frame, fps, duration, cues.milestones, {
    dimOpacity: 0.55,
    activeScale: 1.018,
    distance: 10,
    exitFrames: 11,
  });
  const quizCalloutState = getCueElementState(frame, fps, duration, cues.quizCallout, { distance: 14, exitFrames: 10 });
  const trophyFrame = secToFrame(cues.trophyBurst.enterSec, fps);

  const milestones = [
    { num: 1, label: <>دور الإنسان <Ltr accent="#4F46E5">vs</Ltr> دور الحاسب وتعريف الخوارزمية ومثال الحرارة</> },
    { num: 2, label: "الرموز التسعة القياسية وقواعد الأسهم الخارجة والداخلة" },
    {
      num: 3,
      label: (
        <>
          الفرق بين <Ltr accent="#D97706">System Flowchart</Ltr> و <Ltr accent="#4F46E5">Program Flowchart</Ltr> +{" "}
          <Ltr accent="#7C3AED">Pseudo-code</Ltr>
        </>
      ),
    },
    { num: 4, label: "الأمثلة الخمسة التطبيقية (الحفل، القسمة، 1..100، أكبر 3، اللمبة)" },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="خاتمة الفصل الثاني"
      sceneNum={14}
      from={from}
      duration={duration}
      audioFile="audio/scene14.wav"
      enterSfx="swoosh_in"
    >
      <ProceduralSfxCue name="success" at={trophyFrame} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.milestones[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.pythonPreviewSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.quizCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="تمت تغطية الفصل الثاني كاملاً 100%"
              title="أنت الآن جاهز لتطبيق الخرائط وحل الأسئلة!"
              subtitle={
                <>
                  الفيديو القادم: رحلة <Ltr accent="#4F46E5">Python</Ltr> وتاريخها ومكتباتها وقواعد كتابة الكود (الفصلان 3 و 4).
                </>
              }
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
              <ConfettiBurst triggerFrame={trophyFrame} durationFrames={34} spread={105} />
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
        {!milestoneStates[0].isEntered && (
          <Scene14CelebrationBeat frame={frame} fps={fps} endSec={cues.milestones[0].enterSec + 0.12} />
        )}

        {milestoneStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: FONT_AR }}>
              {milestones.map((m, idx) => {
                const st = milestoneStates[idx];
                if (!st.isEntered) return null;
                return (
                  <CueMotionBox key={m.num} state={st}>
                    <SurfaceCard
                      padding="7px 11px"
                      borderAccent={st.isActive ? "#4F46E5" : "#4F46E555"}
                      bg={st.isActive ? "#E0E7FF" : "#FFFFFF"}
                      style={{
                        direction: "rtl",
                        display: "flex",
                        alignItems: "center",
                        gap: 9,
                        boxShadow: st.isActive ? "0 8px 16px -6px #4F46E533" : undefined,
                      }}
                    >
                      <span
                        dir="ltr"
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 8,
                          background: "#4F46E5",
                          color: "#FFFFFF",
                          fontFamily: FONT_MONO,
                          fontWeight: 900,
                          fontSize: 12.5,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {m.num}
                      </span>
                      <span style={{ fontSize: 12.8, fontWeight: 800, color: LIGHT_THEME.textPrimary }}>{m.label}</span>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>

            <CueCalloutBanner
              state={quizCalloutState}
              icon="🎯"
              title="استعد الآن لبنك الأسئلة التفاعلي (14 سؤالاً · مؤقت 4 ثوانٍ)"
              pill={<Ltr accent="#7C3AED">Quiz Time</Ltr>}
              accent="#7C3AED"
              bg="#EDE9FE"
            />

            <div style={{ position: "relative", flex: 1, minHeight: 160 }}>
              {frame < secToFrame(cues.pythonPreviewSec, fps) && (
                <Scene14ReviewHandBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.milestones[0].enterSec - 0.18}
                  endSec={cues.pythonPreviewSec + 0.12}
                />
              )}
              {frame >= secToFrame(cues.pythonPreviewSec - 0.18, fps) && !quizCalloutState.isEntered && (
                <Scene14PythonPreviewBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.pythonPreviewSec - 0.18}
                  endSec={cues.quizCallout.enterSec + 0.12}
                />
              )}
              {quizCalloutState.isEntered && (
                <Scene14QuizReadyBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.quizCallout.enterSec - 0.18}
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
// QUIZ BANK (14 INTERACTIVE QUESTIONS)
// =========================================================================
const QUIZ_ITEMS = [
  {
    id: 1,
    q: (
      <>
        صح أم خطأ: اشتُق مصطلح الخوارزمية <Ltr accent="#4F46E5">Algorithm</Ltr> من اسم عالم الرياضيات العربي محمد بن موسى الخوارزمي.
      </>
    ),
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 0,
    takeaway: "الخوارزمية خطوات مرتبة لتنفيذ عمليات حسابية أو منطقية بشكل تتابعي منظم.",
  },
  {
    id: 2,
    q: "صح أم خطأ: يُستخدم رمز المستطيل في خرائط التدفق لعمليات الإدخال والإخراج مثل قراءة البيانات وطباعة النتائج.",
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: (
      <>
        المستطيل للمعالجة <Ltr accent="#059669">Process</Ltr>، بينما الإدخال والإخراج يُرمَز لهما بمتوازي الأضلاع.
      </>
    ),
  },
  {
    id: 3,
    q: (
      <>
        صح أم خطأ: رمز القرار <Ltr accent="#D97706">Decision</Ltr> يجب أن يدخل إليه خط اتجاه واحد فقط، ويخرج منه خطان على الأقل أو أكثر.
      </>
    ),
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 0,
    takeaway: "قاعدة أساسية ص 16: القرار يدخله 1 ويخرج 2+، أما المعالجة فيخرج منها خط 1 فقط.",
  },
  {
    id: 4,
    q: (
      <>
        صح أم خطأ: يُعد نظام التحكم في إشارات المرور مثالاً على خرائط تدفق البرامج{" "}
        <Ltr accent="#4F46E5">Program Flowchart</Ltr>.
      </>
    ),
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: (
      <>
        إشارات المرور وعوامة الخزانات وأبراج التقطير أمثلة على <Ltr accent="#059669">System Flowchart</Ltr>.
      </>
    ),
  },
  {
    id: 5,
    q: "صح أم خطأ: في مثال حفل معهد الجيزة العالي، يمكن حساب عدد البنات الحاضرات مباشرة باستخدام نسبة 48% دون بيانات الحضور.",
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: "نسبة 48% بيان غير مؤثر؛ الحضور 700 والأولاد 420 والبنات الحاضرات 280.",
  },
  {
    id: 6,
    q: "صح أم خطأ: ترتيب المعادلات في الخوارزمية يمكن أن يكون عشوائياً ما دامت المعادلات نفسها صحيحة رياضياً.",
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: (
      <>
        الترتيب المنطقي إلزامي؛ فلا يمكن حساب <Ltr accent="#0284C7">y</Ltr> قبل <Ltr accent="#4F46E5">x</Ltr> ولا حساب{" "}
        <Ltr accent="#059669">z</Ltr> قبل <Ltr accent="#4F46E5">x</Ltr> و <Ltr accent="#0284C7">y</Ltr>.
      </>
    ),
  },
  {
    id: 7,
    q: "ما الرمز المستخدم عند تقسيم خريطة تدفق كبيرة إلى أجزاء أصغر وربطها معاً؟",
    opts: [
      { k: "أ", t: "المستطيل" },
      { k: "ب", t: "المعين" },
      { k: "ج", t: <>دائرة الربط (<Ltr accent="#7C3AED">Connector</Ltr>)</> },
      { k: "د", t: "الشكل البيضوي" },
    ],
    correct: 2,
    takeaway: "الدائرة الصغيرة تربط أجزاء الخريطة المتفرعة لمنع تداخل الخطوط وتشابكها.",
  },
  {
    id: 8,
    q: (
      <>
        أي مما يلي ليس من الأنواع الأربعة لخرائط تدفق البرامج <Ltr accent="#4F46E5">Program Flowchart</Ltr>:
      </>
    ),
    opts: [
      { k: "أ", t: <>التتابع البسيط (<Ltr accent="#4F46E5">Simple Sequential</Ltr>)</> },
      { k: "ب", t: <>الخرائط المتفرعة (<Ltr accent="#0284C7">Branched</Ltr>)</> },
      { k: "ج", t: <>الدوران البسيط (<Ltr accent="#059669">Simple-Loop</Ltr>)</> },
      { k: "د", t: <>التكرار العشوائي (<Ltr accent="#DC2626">Random-Loop</Ltr>)</> },
    ],
    correct: 3,
    takeaway: "الأنواع الأربعة: التتابع البسيط، المتفرع، الدوران الواحد، والدورانات المتعددة.",
  },
  {
    id: 9,
    q: "في خريطة تدفق قسمة رقمين، ما الترتيب الصحيح للخطوات قبل التفرع؟",
    opts: [
      { k: "أ", t: "إجراء القسمة ثم قراءة الرقمين ثم عرض الناتج" },
      { k: "ب", t: "قراءة الرقمين ثم فحص هل المقام يساوي صفراً" },
      { k: "ج", t: "طباعة الناتج ثم فحص الصفر" },
      { k: "د", t: "قسمة الرقم الأول على صفر مباشرة" },
    ],
    correct: 1,
    takeaway: (
      <>
        يجب فحص <Ltr accent="#D97706">number2 = 0</Ltr> أولاً لتجنب القسمة على الصفر غير المعرفة.
      </>
    ),
  },
  {
    id: 10,
    q: "ما المصطلح الذي يُطلق على لغة الوصف شبه المكتوب القريبة من لغات البرمجة لتمثيل الخوارزميات؟",
    opts: [
      { k: "أ", t: <Ltr accent="#64748B">Bytecode</Ltr> },
      { k: "ب", t: <Ltr accent="#059669">Pseudo-code</Ltr> },
      { k: "ج", t: <Ltr accent="#64748B">Connector</Ltr> },
      { k: "د", t: <Ltr accent="#64748B">Flow Line</Ltr> },
    ],
    correct: 1,
    takeaway: (
      <>
        <Ltr accent="#059669">Pseudo-code</Ltr> أسلوب لكتابة الخوارزميات بصياغة قريبة من لغات البرمجة.
      </>
    ),
  },
  {
    id: 11,
    q: "أي من الخيارات التالية يُعد من عيوب خرائط التدفق حسب الكتاب ص 17؟",
    opts: [
      { k: "أ", t: "التوثيق الصحيح" },
      { k: "ب", t: "التكويد الكفء" },
      { k: "ج", t: "صعوبة إجراء التعديلات وإعادة الرسم" },
      { k: "د", t: "الاتصال الجيد" },
    ],
    correct: 2,
    takeaway: "العيوب الأربعة: الأسلوب المعقد، صعوبة التعديلات، مشقة النسخ، وكثرة التفاصيل.",
  },
  {
    id: 12,
    q: "في خريطة مجموع أول 100 رقم طبيعي، متى يخرج البرنامج من حلقة التكرار؟",
    opts: [
      { k: "أ", t: <>عندما يكون <Ltr accent="#64748B">N = 0</Ltr></> },
      { k: "ب", t: <>عندما يصبح <Ltr accent="#059669">N = 100</Ltr></> },
      { k: "ج", t: <>عندما يكون <Ltr accent="#64748B">Sum = 0</Ltr></> },
      { k: "د", t: "بعد الدورة الأولى مباشرة" },
    ],
    correct: 1,
    takeaway: (
      <>
        يبدأ <Ltr accent="#0284C7">N</Ltr> من 0 ويزداد بـ 1 حتى 100 فتتحقق حالة <Ltr accent="#059669">Yes</Ltr> ويُطبع 5050.
      </>
    ),
  },
  {
    id: 13,
    q: (
      <>
        سؤال تحليلي: لماذا يُنصح باختبار الخريطة بمدخلات معروفة مخرجاً مسبقاً أو عبر{" "}
        <Ltr accent="#7C3AED">Desk Tracing</Ltr>؟
      </>
    ),
    opts: [
      { k: "أ", t: "للتأكد من صحة التسلسل المنطقي وخلوها من الأخطاء المنطقية قبل البرمجة" },
      { k: "ب", t: <>لأن اختبار الخريطة يحولها تلقائياً إلى ملف تنفيذي <Ltr accent="#64748B">exe</Ltr></> },
    ],
    correct: 0,
    takeaway: "مقارنة المخرج الفعلي بالمتوقع تكشف أي خطأ في الشروط أو المعادلات مبكراً.",
  },
  {
    id: 14,
    q: (
      <>
        سؤال تطبيقي: في خريطة أكبر 3 أرقام لـ <Ltr accent="#4F46E5">A=12, B=30, C=25</Ltr>، ما مسار القرارات والمخرج النهائي؟
      </>
    ),
    opts: [
      {
        k: "أ",
        t: (
          <>
            <Ltr accent="#059669">{"A > B (NO)"}</Ltr> ← <Ltr accent="#059669">{"B > C (Yes)"}</Ltr> ← يطبع{" "}
            <Ltr accent="#059669">B</Ltr> ثم <Ltr accent="#059669">End</Ltr>
          </>
        ),
      },
      {
        k: "ب",
        t: (
          <>
            <Ltr accent="#64748B">{"A > B (Yes)"}</Ltr> ← <Ltr accent="#64748B">{"A > C (Yes)"}</Ltr> ← يطبع{" "}
            <Ltr accent="#64748B">A</Ltr> ثم <Ltr accent="#64748B">End</Ltr>
          </>
        ),
      },
    ],
    correct: 0,
    takeaway: (
      <>
        <Ltr accent="#DC2626">{"12 > 30"}</Ltr> خطأ (<Ltr accent="#DC2626">NO</Ltr>)، فينتقل لاختبار{" "}
        <Ltr accent="#059669">{"30 > 25 (Yes)"}</Ltr> ويطبع <Ltr accent="#059669">B</Ltr>.
      </>
    ),
  },
];

const QuizIntroSceneWithBottom = ({ introFrames, quizFrom, totalFrames, fps }) => {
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
        sceneNum={TOTAL_SCENES}
        sectionTitle="بنك الأسئلة (14 سؤالاً)"
        badge="بنك الأسئلة التفاعلي · الفصل الثاني"
        title="14 سؤالاً متدرجاً في الخوارزميات وخرائط التدفق"
        subtitle={
          <>
            الرموز التسعة، قواعد الأسهم، <Ltr accent="#7C3AED">System vs Program</Ltr>، والأمثلة التطبيقية الخمسة.
          </>
        }
        cues={fullCues.scenes.quizIntro.elements}
        categories={[
          { key: "catTrueFalse", icon: "check_mark", title: "صح أم خطأ", sub: "6 أسئلة سريعة", col: "#059669", bg: "#D1FAE5" },
          { key: "catMcq", icon: "target", title: "اختيار من متعدد", sub: "6 أسئلة في الرموز", col: "#7C3AED", bg: "#EDE9FE" },
          { key: "catPractical", icon: "pencil", title: "تطبيق عملي", sub: "الأمثلة الخمسة", col: "#0284C7", bg: "#E0F2FE" },
        ]}
        badgeLabel="🎯 14 سؤالاً متدرجاً لتثبيت الفصل الثاني"
        timerLabel="مع كل سؤال عدّاد 4 ثوانٍ لتختار إجابتك قبل كشف الحل"
        readyLabel="🚀 استعد... لنبدأ بالسؤال الأول الآن!"
      />
      <Scene15QuizIntroBottomBeat frame={frame} fps={fps} introFrames={introFrames} />
    </AbsoluteFill>
  );
};

const QuizQuestionWithBottom = ({ item, qFrames, cdFrames, dur, globalStart, totalFrames, fps }) => {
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
        sceneNum={TOTAL_SCENES}
        countdownSec={4}
      />
      <Scene15QuizQuestionBottomBeat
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

const SceneQuizBank = ({ cfg, totalFrames, fps }) => {
  const introFrames = cfg.introFrames || 618;
  const cd = cfg.cdFrames || 120;
  const quizFrom = cfg.from || 0;

  let cursor = introFrames;
  const blocks = QUIZ_ITEMS.map((item) => {
    const qF = cfg[`q${item.id}Frames`] || 273;
    const aF = cfg[`a${item.id}Frames`] || 410;
    const start = cursor;
    const dur = qF + cd + aF;
    cursor += dur;
    return { item, qF, aF, start, dur };
  });

  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={introFrames}>
        <QuizIntroSceneWithBottom
          introFrames={introFrames}
          quizFrom={quizFrom}
          totalFrames={totalFrames}
          fps={fps}
        />
        <Audio src={staticFile("audio/quiz_intro.wav")} />
      </Sequence>

      {blocks.map((b) => (
        <Sequence key={b.item.id} from={b.start} durationInFrames={b.dur}>
          <QuizQuestionWithBottom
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
export const SdVideo02Light = () => {
  const lesson = getLessonCfg();
  const sc = lesson.scenes || {};
  const totalFrames = lesson.totalFrames || 32825;
  const fps = lesson.fps || 30;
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
        totalFrames={totalFrames}
        duckRanges={[{ from: qz.from, to: qz.from + qz.duration }]}
        duckFactor={0.65}
      />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={s1.duration + T}>
          <Scene01HumanVsComputer from={s1.from} duration={s1.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, T)} />

        <TransitionSeries.Sequence durationInFrames={s2.duration + T}>
          <Scene02AlgorithmsIntro from={s2.from} duration={s2.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, T)} />

        <TransitionSeries.Sequence durationInFrames={s3.duration + T}>
          <Scene03NineSymbols from={s3.from} duration={s3.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, T)} />

        <TransitionSeries.Sequence durationInFrames={s4.duration + T}>
          <Scene04FiveBenefits from={s4.from} duration={s4.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(3, T)} />

        <TransitionSeries.Sequence durationInFrames={s5.duration + T}>
          <Scene05SystemVsProgram from={s5.from} duration={s5.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(4, T)} />

        <TransitionSeries.Sequence durationInFrames={s6.duration + T}>
          <Scene06ArrowRules from={s6.from} duration={s6.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(5, T)} />

        <TransitionSeries.Sequence durationInFrames={s7.duration + T}>
          <Scene07ProsConsAndTerms from={s7.from} duration={s7.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(6, T)} />

        <TransitionSeries.Sequence durationInFrames={s8.duration + T}>
          <Scene08PartyExample from={s8.from} duration={s8.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(7, T)} />

        <TransitionSeries.Sequence durationInFrames={s9.duration + T}>
          <Scene09DivisionFlowchart from={s9.from} duration={s9.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(8, T)} />

        <TransitionSeries.Sequence durationInFrames={s10.duration + T}>
          <Scene10SumLoopFlowchart from={s10.from} duration={s10.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(9, T)} />

        <TransitionSeries.Sequence durationInFrames={s11.duration + T}>
          <Scene11MaxThreeNumbers from={s11.from} duration={s11.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(10, T)} />

        <TransitionSeries.Sequence durationInFrames={s12.duration + T}>
          <Scene12LampFlowchart from={s12.from} duration={s12.duration + T} />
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
          <SceneQuizBank cfg={qz} totalFrames={totalFrames} fps={fps} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
