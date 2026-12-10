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
import fullCues from "../cues/sd_video5_full_cues.json";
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
  Scene15QuizIntroBottomBeat,
  Scene15QuizQuestionBottomBeat,
} from "./SdVideo05StoryBeats";

const S = LIGHT_THEME.syntax;
const TOTAL_SCENES = 15;
const LESSON_LABEL = "تصميم البرامج · فيديو ٥";
const FOOTER_LABEL =
  "BIS Level 3 · Software Design Video 05 · Conditionals, Loops, Functions & Tkinter (v5_semantic_sync 4:5)";

const getLessonCfg = () => timings.sd_video5 || timings;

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
      totalFrames={lesson.totalFrames || 28931}
      fps={lesson.fps || 30}
      audioFile={audioFile}
      enterSfx={enterSfx}
    >
      {children}
    </V3SceneShell>
  );
};

// =========================================================================
// SCENE 01: CONTROL FLOW & PRACTICAL ROADMAP
// =========================================================================
const Scene01ControlRoadmap = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene1.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const pipeState = getCueElementState(frame, fps, duration, cues.pipeCard, { distance: 14, exitFrames: 11 });
  const nodeStates = getGroupCueStates(frame, fps, duration, cues.nodes, {
    dimOpacity: 0.48,
    activeScale: 1.04,
    distance: 10,
    exitFrames: 11,
  });
  const warnState = getCueElementState(frame, fps, duration, cues.warningBanner, { distance: 12, exitFrames: 10 });

  const nodes = [
    { icon: "🔀", title: "الشروط", sub: "if / elif / else", color: "#4F46E5" },
    { icon: "🔁", title: "الحلقات", sub: "for / while", color: "#0284C7" },
    { icon: "🧩", title: "الدوال", sub: "def / return", color: "#059669" },
    { icon: "🖥️", title: "المشاريع", sub: "Tkinter GUI", color: "#D97706" },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="التطبيق العملي ومنهجنا"
      sceneNum={1}
      from={from}
      duration={duration}
      audioFile="audio/scene1.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerRocket.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.pipeCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="warning" at={secToFrame(cues.warningBanner.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="الفيديو الخامس والأخير · السكاشن 3–5 ومشاريع Tkinter"
              title="من هياكل البيانات إلى منطق التحكم والتطبيقات العملية"
              subtitle="الجزء الأهم في الامتحان: تتبع الأكواد حرفياً واكتشاف أخطاء الصياغة."
            />
          </div>
          <AnimatedSticker
            name="rocket"
            size={46}
            delay={secToFrame(cues.stickerRocket.enterSec, fps)}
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
          <CueMotionBox state={pipeState}>
            <HeroStage accent="#4F46E5" bgTint="#FFFFFF" padding="6px 8px" breatheAmplitude={0}>
              <PipelineNodesDiagram nodes={nodes} nodeStates={nodeStates} accent="#4F46E5" />
            </HeroStage>
          </CueMotionBox>
        )}

        <CueCalloutBanner
          state={warnState}
          icon="⚠️"
          title="تنبيه د. هيثم: أصغر خطأ في (:) أو (==) أو المسافة البادئة يغيّر المخرج أو يوقف الكود!"
          accent="#DC2626"
          bg="#FEF2F2"
        />

        <div style={{ position: "relative", flex: 1, minHeight: 195 }}>
          <Scene01Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 02: IF / ELIF / ELSE & 3 STRICT SYNTAX RULES
// =========================================================================
const Scene02IfElifElse = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene2.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const rightState = getCueElementState(frame, fps, duration, cues.rightCard, { distance: 14, exitFrames: 11 });
  const wrongState = getCueElementState(frame, fps, duration, cues.wrongCard, { distance: 14, exitFrames: 11 });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const fixedCode = [
    [{ t: "score", c: S.param }, { t: " = ", c: S.plain }, { t: "75", c: S.string }],
    [{ t: "if ", c: S.keyword, b: true }, { t: "score >= 90:", c: S.plain }, { t: "   print(\"Grade : A\")", c: S.string }],
    [{ t: "elif ", c: S.keyword, b: true }, { t: "score >= 80:", c: S.plain }, { t: " print(\"Grade : B\")", c: S.string }],
    [{ t: "elif ", c: S.keyword, b: true }, { t: "score >= 70:", c: S.plain }, { t: " print(\"Grade : C\")", c: S.string }, { t: "  # Match!", c: S.comment }],
    [{ t: "else:", c: S.keyword, b: true }, { t: "             print(\"Grade : D\")", c: S.string }],
  ];

  const compareCols = [
    {
      st: rightState,
      badge: "القواعد الثلاث ✓",
      title: "التزم بها دائماً",
      accent: "#059669",
      bg: "#ECFDF5",
      items: [
        "نقطتان (:) في نهاية if و elif و else.",
        "علامة (==) للمقارنة و 4 مسافات بادئة.",
      ],
    },
    {
      st: wrongState,
      badge: "أخطاء الورقة ✗",
      title: <Ltr accent="#DC2626">SyntaxError</Ltr>,
      accent: "#DC2626",
      bg: "#FEF2F2",
      items: [
        <>نسيان النقطتين (:) مثل <Ltr accent="#DC2626">if b &gt; a</Ltr></>,
        <>استخدام (=) بدل (==) مثل <Ltr accent="#DC2626">elif b = a:</Ltr></>,
      ],
    },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="الجمل الشرطية if / elif"
      sceneNum={2}
      from={from}
      duration={duration}
      audioFile="audio/scene2.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerWarning.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="warning" at={secToFrame(cues.wrongCard.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="3 قواعد صارمة لا تقبل التهاون في بايثون"
              title="صياغة الشروط: النقطتان (:) و == و 4 مسافات"
              subtitle="يتحقق أول شرط صحيح ثم يخرج البرنامج من السلسلة دون اختبار الباقي."
            />
          </div>
          <AnimatedSticker
            name="warning"
            size={46}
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
        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="grades_if.py"
              languageBadge="OUTPUT: Grade : C"
              lines={fixedCode}
              charsPerFrame={1.7}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#059669"
              fontSize={11.6}
            />
          </CueMotionBox>
        )}

        {rightState.isEntered && (
          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 8 }}>
            {compareCols.map((col, idx) => (
              <div key={idx} style={{ minWidth: 0 }}>
                {col.st.isEntered && (
                  <CueMotionBox state={col.st} style={{ height: "100%" }}>
                    <SurfaceCard padding="6px 9px" borderAccent={col.st.isActive ? col.accent : `${col.accent}55`} bg={col.bg} style={{ direction: "rtl", height: "100%", boxSizing: "border-box" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                        <span style={{ fontFamily: FONT_AR, fontSize: 12.6, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{col.title}</span>
                        <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 10, padding: "2px 6px" }} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        {col.items.map((item, j) => (
                          <div key={j} style={{ fontFamily: FONT_AR, fontSize: 10.8, fontWeight: 700, color: LIGHT_THEME.textSecondary, background: "#FFFFFF", border: `1px solid ${col.accent}33`, borderRadius: 7, padding: "3px 6px", lineHeight: 1.28 }}>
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

        <div style={{ position: "relative", flex: 1, minHeight: 165 }}>
          <Scene02Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 03: NESTED IF TRACE (DR. MOHAMED ABO EL-HAMAD)
// =========================================================================
const Scene03NestedIf = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene3.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const pipeState = getCueElementState(frame, fps, duration, cues.pipeCard, { distance: 14, exitFrames: 11 });
  const nodeStates = getGroupCueStates(frame, fps, duration, cues.nodes, {
    dimOpacity: 0.45,
    activeScale: 1.04,
    distance: 10,
    exitFrames: 11,
  });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const traceCode = [
    [{ t: "x", c: S.param }, { t: " = 5;  ", c: S.plain }, { t: "y", c: S.param }, { t: " = 10", c: S.plain }],
    [{ t: "if ", c: S.keyword, b: true }, { t: "x < 10:", c: S.plain }, { t: "              # 5 < 10 -> True!", c: S.comment }],
    [{ t: "    ", c: S.plain }, { t: "if ", c: S.keyword, b: true }, { t: "y > 5:", c: S.plain }, { t: "           # 10 > 5 -> True!", c: S.comment }],
    [{ t: "        print", c: S.func, b: true }, { t: "(\"Yes\")", c: S.string }, { t: "    # Printed!", c: S.comment }],
    [{ t: "    else: print(\"No\")", c: S.plain }],
    [{ t: "else: print(\"Maybe\")", c: S.plain }],
  ];
  const traceNodes = [
    { icon: "1️⃣", title: "x=5, y=10", sub: "Input", color: "#4F46E5" },
    { icon: "✅", title: "5 < 10", sub: "Outer True", color: "#0284C7" },
    { icon: "✅", title: "10 > 5", sub: "Inner True", color: "#059669" },
    { icon: "🖥️", title: "Yes", sub: "Choice A", color: "#D97706" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="الشروط المتداخلة Nested"
      sceneNum={3}
      from={from}
      duration={duration}
      audioFile="audio/scene3.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerTarget.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.nodes[3].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="سؤال د. محمد أبو الحمد (2026-10-22)"
              title="تتبع الشروط المتداخلة خطوة بخطوة"
              subtitle="عند تحقق الشرط الخارجي ندخل البلوك الداخلي ونتجاهل فرع else الخارجي تماماً."
            />
          </div>
          <AnimatedSticker
            name="target"
            size={46}
            delay={secToFrame(cues.stickerTarget.enterSec, fps)}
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
              filename="nested_if.py"
              languageBadge="TRACE"
              lines={traceCode}
              charsPerFrame={1.7}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#4F46E5"
              fontSize={11.4}
            />
          </CueMotionBox>
        )}

        {pipeState.isEntered && (
          <CueMotionBox state={pipeState}>
            <HeroStage accent="#059669" bgTint="#FFFFFF" padding="5px 7px" breatheAmplitude={0}>
              <PipelineNodesDiagram nodes={traceNodes} nodeStates={nodeStates} accent="#059669" />
            </HeroStage>
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 165 }}>
          <Scene03Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 04: ENG. MARIAM TOUSSON SHEET (PARTS 1 & 2)
// =========================================================================
const Scene04SheetParts12 = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene4.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const outState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 14, exitFrames: 11 });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const sheetCode = [
    [{ t: "# Part 1: Parallel lists & len()", c: S.comment }],
    [{ t: "students", c: S.param }, { t: " = [", c: S.plain }, { t: "\"Ali\", \"Mona\", \"Omar\", \"Sara\", \"Ziad\", \"Nour\"", c: S.string }, { t: "]", c: S.plain }],
    [{ t: "grades", c: S.param }, { t: "   = [88, 72, 95, 64, 53, 40]", c: S.plain }],
    [{ t: "print", c: S.func, b: true }, { t: "(\"Count:\", len(students))", c: S.plain }],
    [{ t: "# Part 2: str -> int casting", c: S.comment }],
    [{ t: "s", c: S.param }, { t: " = ", c: S.plain }, { t: "\"100\"", c: S.string }, { t: ";  ", c: S.plain }, { t: "n", c: S.param }, { t: " = ", c: S.plain }, { t: "int", c: S.func }, { t: "(s);  print(type(s), type(n), n + 20)", c: S.plain }],
  ];
  const sheetOut = [
    { t: "Count: 6", c: "#34D399", b: true },
    { t: "<class 'str'>  <class 'int'>  120", c: "#38BDF8", b: true },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="شيت الدرجات (جزء 1 و 2)"
      sceneNum={4}
      from={from}
      duration={duration}
      audioFile="audio/scene4.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerLaptop.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.outputPanel.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="شيت سكشن 4 (م. مريم طوسون) على VS Code"
              title="قوائم الطلاب الـ 6 وتحويل النص للعدد الصحيح"
              subtitle="استخدام len() لحساب العدد و int() لتحويل النص '100' قبل الجمع مع 20."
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
        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="students_sheet_p1_p2.py"
              languageBadge="VS CODE"
              lines={sheetCode}
              charsPerFrame={1.7}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#0284C7"
              fontSize={11.3}
            />
          </CueMotionBox>
        )}

        {outState.isEntered && (
          <CueMotionBox state={outState}>
            <LiveOutputPanel
              title="VS CODE TERMINAL"
              badge="OUTPUT"
              accent="#059669"
              rows={sheetOut}
              startFrame={secToFrame(cues.outputPanel.enterSec, fps)}
              revealIntervalFrames={16}
            />
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 165 }}>
          <Scene04Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 05: SHEET PART 3 GRADING LADDER & TOP STUDENT BONUS
// =========================================================================
const Scene05SheetPart3Bonus = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene5.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const outState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 14, exitFrames: 11 });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const bonusCode = [
    [{ t: "top_grade", c: S.param }, { t: " = grades[0];  ", c: S.plain }, { t: "top_name", c: S.param }, { t: " = students[0]", c: S.plain }],
    [{ t: "for ", c: S.keyword, b: true }, { t: "i in range(len(grades)):", c: S.plain }],
    [{ t: "    ", c: S.plain }, { t: "if ", c: S.keyword, b: true }, { t: "grades[i] > top_grade:", c: S.plain }],
    [{ t: "        top_grade = grades[i];  top_name = students[i]", c: S.plain }],
    [{ t: "print", c: S.func, b: true }, { t: "(\"Top student:\", top_name, \"with grade:\", top_grade)", c: S.plain }],
  ];
  const bonusOut = [
    { t: "Omar: 95 -> Excellent | Ali: 88 -> Excellent | Mona: 72 -> Good", c: "#94A3B8" },
    { t: "Top student: Omar with grade: 95", c: "#34D399", b: true },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="التقديرات وسؤال Bonus"
      sceneNum={5}
      from={from}
      duration={duration}
      audioFile="audio/scene5.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerTrophy.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.outputPanel.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="شيت م. مريم طوسون · الجزء الثالث"
              title={
                <>
                  سلم التقديرات المتدرج واستخراج أعلى طالب
                </>
              }
              subtitle={
                <>
                  التقديرات: <Ltr accent="#059669">&gt;=85</Ltr> ممتاز، <Ltr accent="#0284C7">&gt;=75</Ltr> جيد جداً، <Ltr accent="#4F46E5">&gt;=65</Ltr> جيد، <Ltr accent="#D97706">&gt;=50</Ltr> مقبول، <Ltr accent="#DC2626">&lt;50</Ltr> راسب.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="trophy"
            size={46}
            delay={secToFrame(cues.stickerTrophy.enterSec, fps)}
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
              filename="top_student_bonus.py"
              languageBadge="BONUS"
              lines={bonusCode}
              charsPerFrame={1.7}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#4F46E5"
              fontSize={11.5}
            />
          </CueMotionBox>
        )}

        {outState.isEntered && (
          <CueMotionBox state={outState}>
            <LiveOutputPanel
              title="TERMINAL OUTPUT"
              badge="95 MAX"
              accent="#059669"
              rows={bonusOut}
              startFrame={secToFrame(cues.outputPanel.enterSec, fps)}
              revealIntervalFrames={16}
            />
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 165 }}>
          <Scene05Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 06: FOR LOOP WITH RANGE(), LISTS & STRINGS (SEC 4)
// =========================================================================
const Scene06ForLoop = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene6.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const outState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 14, exitFrames: 11 });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const forCode = [
    [{ t: "for ", c: S.keyword, b: true }, { t: "i in range(5):       print(i)", c: S.plain }, { t: "  # 0, 1, 2, 3, 4", c: S.comment }],
    [{ t: "for ", c: S.keyword, b: true }, { t: "j in range(1, 9):    print(j)", c: S.plain }, { t: "  # 1..8 (9 excluded!)", c: S.comment }],
    [{ t: "for ", c: S.keyword, b: true }, { t: "h in [\"Reading\", \"Coding\"]: print(h)", c: S.plain }],
    [{ t: "for ", c: S.keyword, b: true }, { t: "ch in \"Computer\":    print(ch)", c: S.plain }, { t: " # C o m p u t e r", c: S.comment }],
  ];
  const forOut = [
    { t: "range(5) -> 0 1 2 3 4   |   range(1, 9) -> 1 2 3 4 5 6 7 8", c: "#34D399", b: true },
    { t: "\"Computer\" -> prints each letter on its own line", c: "#38BDF8" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="حلقة for ودالة range()"
      sceneNum={6}
      from={from}
      duration={duration}
      audioFile="audio/scene6.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerGear.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.outputPanel.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="سكشن 4 · الحلقات التكرارية (for)"
              title="التكرار بالأرقام عبر range() أو على القوائم والنصوص"
              subtitle="في range(start, stop) البداية مشمولة والنهاية (stop) غير مشمولة دائماً."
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
        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="for_loops_sec4.py"
              languageBadge="SEC 4"
              lines={forCode}
              charsPerFrame={1.7}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#0284C7"
              fontSize={11.5}
            />
          </CueMotionBox>
        )}

        {outState.isEntered && (
          <CueMotionBox state={outState}>
            <LiveOutputPanel
              title="OUTPUT"
              badge="FOR"
              accent="#059669"
              rows={forOut}
              startFrame={secToFrame(cues.outputPanel.enterSec, fps)}
              revealIntervalFrames={16}
            />
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 165 }}>
          <Scene06Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 07: WHILE LOOP & THE INFINITE LOOP INDENTATION TRAP
// =========================================================================
const Scene07WhileTrap = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene7.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const rightState = getCueElementState(frame, fps, duration, cues.rightCard, { distance: 14, exitFrames: 11 });
  const leftState = getCueElementState(frame, fps, duration, cues.leftCard, { distance: 14, exitFrames: 11 });

  const compareCols = [
    {
      st: rightState,
      badge: "الكود المصحح ✓",
      title: "يطبع 1 2 3 4 5",
      accent: "#059669",
      bg: "#ECFDF5",
      items: [
        <Ltr accent="#059669">i = 1;  while i &lt; 6:</Ltr>,
        <Ltr accent="#059669">    print(i);  i += 1  # داخل جسم while</Ltr>,
      ],
    },
    {
      st: leftState,
      badge: "كود الورقة الخاطئ ✗",
      title: <Ltr accent="#DC2626">Infinite Loop!</Ltr>,
      accent: "#DC2626",
      bg: "#FEF2F2",
      items: [
        <Ltr accent="#DC2626">while i &lt; 6: print(i)</Ltr>,
        <><Ltr accent="#DC2626">i += 1</Ltr> خارج while! يطبع 1 للأبد</>,
      ],
    },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="حلقة while وفخ التكرار"
      sceneNum={7}
      from={from}
      duration={duration}
      audioFile="audio/scene7.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerAlarm.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.rightCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="warning" at={secToFrame(cues.leftCard.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="تحذير حرج من ورقة سكشن 4 المصورة"
              title="أين تضع سطر زيادة العداد i += 1؟"
              subtitle="إخراج i += 1 عن المسافة البادئة يثبت i عند 1 ويسبب حلقة لا نهائية (Infinite Loop)."
            />
          </div>
          <AnimatedSticker
            name="alarm_clock"
            size={46}
            delay={secToFrame(cues.stickerAlarm.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {rightState.isEntered && (
          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 9 }}>
            {compareCols.map((col, idx) => (
              <div key={idx} style={{ minWidth: 0 }}>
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
                        boxShadow: col.st.isActive ? `0 8px 18px -6px ${col.accent}35` : undefined,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                        <span style={{ fontFamily: FONT_AR, fontSize: 12.8, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{col.title}</span>
                        <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 10.2, padding: "2px 7px" }} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 3.5 }}>
                        {col.items.map((item, j) => (
                          <div key={j} style={{ fontFamily: FONT_AR, fontSize: 11.2, fontWeight: 700, color: LIGHT_THEME.textSecondary, background: "#FFFFFF", border: `1px solid ${col.accent}33`, borderRadius: 7, padding: "4px 7px", lineHeight: 1.32 }}>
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
          <Scene07Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 08: SECTION 5 ASSIGNMENT SOLUTIONS (4 QUESTIONS)
// =========================================================================
const Scene08Sec5Assignment = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene8.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const outState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 14, exitFrames: 11 });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const assignCode = [
    [{ t: "# Q1: Print 1..5", c: S.comment }, { t: "   for i in range(1, 6): print(i)", c: S.plain }],
    [{ t: "# Q2: 3 subjects", c: S.comment }, { t: " subjects = [\"IS\", \"CS\", \"Math\"]; for x in subjects: print(x)", c: S.plain }],
    [{ t: "# Q3: Letters", c: S.comment }, { t: "    for ch in \"Python\": print(ch)", c: S.plain }],
    [{ t: "# Q4: while 1..8", c: S.comment }, { t: " i = 1;  while i <= 8: print(i); i += 1", c: S.plain }],
  ];
  const assignOut = [
    { t: "Q1: 1..5  |  Q2: IS, CS, Math  |  Q3: P y t h o n  |  Q4: 1..8", c: "#34D399", b: true },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="حلول أسايمنت سكشن 5"
      sceneNum={8}
      from={from}
      duration={duration}
      audioFile="audio/scene8.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerCheck.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.outputPanel.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="أسايمنت سكشن 5 (2026-11-15) · 4 أسئلة"
              title="التطبيق الفوري على for و while معاً"
              subtitle="استخدام range(1, 6) لطباعة 1..5 و while i <= 8 لطباعة 1..8."
            />
          </div>
          <AnimatedSticker
            name="check_mark"
            size={46}
            delay={secToFrame(cues.stickerCheck.enterSec, fps)}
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
              filename="assignment_sec5.py"
              languageBadge="ALL 4 SOLVED"
              lines={assignCode}
              charsPerFrame={1.7}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#4F46E5"
              fontSize={11.3}
            />
          </CueMotionBox>
        )}

        {outState.isEntered && (
          <CueMotionBox state={outState}>
            <LiveOutputPanel
              title="VERIFIED TERMINAL OUTPUT"
              badge="4/4 PASS"
              accent="#059669"
              rows={assignOut}
              startFrame={secToFrame(cues.outputPanel.enterSec, fps)}
              revealIntervalFrames={14}
            />
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 175 }}>
          <Scene08Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 09: FUNCTIONS (DEF & CALLING) + SELF-CALL ERRATA
// =========================================================================
const Scene09FunctionsDef = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene9.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const rightState = getCueElementState(frame, fps, duration, cues.rightCard, { distance: 14, exitFrames: 11 });
  const wrongState = getCueElementState(frame, fps, duration, cues.wrongCard, { distance: 14, exitFrames: 11 });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const fnCode = [
    [{ t: "def ", c: S.keyword, b: true }, { t: "say_hello", c: S.func }, { t: "():", c: S.plain }],
    [{ t: "    print", c: S.func }, { t: "(\"hello\")", c: S.string }],
    [{ t: "say_hello", c: S.func, b: true }, { t: "()", c: S.plain }, { t: "            # Must call OUTSIDE def!", c: S.comment }],
    [{ t: "def ", c: S.keyword, b: true }, { t: "greet", c: S.func }, { t: "(name): print", c: S.plain }, { t: "(\"hello\", name)", c: S.plain }, { t: "  # hello Ahmed", c: S.comment }],
  ];

  const compareCols = [
    {
      st: rightState,
      badge: "الحل السليم ✓",
      title: "الصيغة الصحيحة",
      accent: "#059669",
      bg: "#ECFDF5",
      items: [
        "استدعِ الدالة في السطر الخارجي دون إزاحة.",
        <><Ltr accent="#059669">print("hello", name)</Ltr> تترك مسافة.</>,
      ],
    },
    {
      st: wrongState,
      badge: "أخطاء ورقة السكشن ✗",
      title: "انتبه لها",
      accent: "#DC2626",
      bg: "#FEF2F2",
      items: [
        "استدعاء الدالة داخل نفسها يمنع تشغيلها.",
        <><Ltr accent="#DC2626">"hello" + name</Ltr> تطبع helloAhmed.</>,
      ],
    },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="الدوال: def والاستدعاء"
      sceneNum={9}
      from={from}
      duration={duration}
      audioFile="audio/scene9.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerWand.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="warning" at={secToFrame(cues.wrongCard.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="سكشن 5 · الكلمة المحجوزة def"
              title="تعريف الدالة بـ def واستدعاؤها بالاسم والأقواس"
              subtitle="الدالة لا تعمل عند تعريفها، ولا بد من استدعائها من خارج جسم الدالة."
            />
          </div>
          <AnimatedSticker
            name="magic_wand"
            size={46}
            delay={secToFrame(cues.stickerWand.enterSec, fps)}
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
              filename="functions_intro.py"
              languageBadge="SEC 5"
              lines={fnCode}
              charsPerFrame={1.7}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#0284C7"
              fontSize={11.5}
            />
          </CueMotionBox>
        )}

        {rightState.isEntered && (
          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 8 }}>
            {compareCols.map((col, idx) => (
              <div key={idx} style={{ minWidth: 0 }}>
                {col.st.isEntered && (
                  <CueMotionBox state={col.st} style={{ height: "100%" }}>
                    <SurfaceCard padding="6px 9px" borderAccent={col.st.isActive ? col.accent : `${col.accent}55`} bg={col.bg} style={{ direction: "rtl", height: "100%", boxSizing: "border-box" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                        <span style={{ fontFamily: FONT_AR, fontSize: 12.6, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{col.title}</span>
                        <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 10, padding: "2px 6px" }} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        {col.items.map((item, j) => (
                          <div key={j} style={{ fontFamily: FONT_AR, fontSize: 10.8, fontWeight: 700, color: LIGHT_THEME.textSecondary, background: "#FFFFFF", border: `1px solid ${col.accent}33`, borderRadius: 7, padding: "3px 6px", lineHeight: 1.28 }}>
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

        <div style={{ position: "relative", flex: 1, minHeight: 175 }}>
          <Scene09Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 10: RETURN & SECTION 5 ERRATA TABLE (CALCULATE_PRICE)
// =========================================================================
const Scene10ReturnAndErrata = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene10.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const errataState = getCueElementState(frame, fps, duration, cues.errataCard, { distance: 14, exitFrames: 11 });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const retCode = [
    [{ t: "def ", c: S.keyword, b: true }, { t: "add", c: S.func }, { t: "(a, b): ", c: S.plain }, { t: "return ", c: S.keyword, b: true }, { t: "a + b", c: S.plain }],
    [{ t: "x", c: S.param }, { t: " = add(5, 3);  print(x * 2)", c: S.plain }, { t: "   # x=8 -> prints 16", c: S.comment }],
    [{ t: "def ", c: S.keyword, b: true }, { t: "calculate_price", c: S.func }, { t: "(price, tax):", c: S.plain }],
    [{ t: "    ", c: S.plain }, { t: "return ", c: S.keyword, b: true }, { t: "price + tax", c: S.plain }, { t: "       # (100, 14) -> 114", c: S.comment }],
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="return وأخطاء سكشن 5"
      sceneNum={10}
      from={from}
      duration={duration}
      audioFile="audio/scene10.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerPolice.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="warning" at={secToFrame(cues.errataCard.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="تصويبات قاتلة من ورق سكشن 5"
              title="الكلمة return وحساسية الأحرف في الدوال"
              subtitle="أي اختلاف في حرف واحد بين التعريف والاستدعاء أو المعامل يطلق NameError."
            />
          </div>
          <AnimatedSticker
            name="police_light"
            size={46}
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
        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="return_fixed.py"
              languageBadge="FIXED"
              lines={retCode}
              charsPerFrame={1.7}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#059669"
              fontSize={11.5}
            />
          </CueMotionBox>
        )}

        {errataState.isEntered && (
          <CueMotionBox state={errataState}>
            <SurfaceCard borderAccent="#DC262655" bg="#FEF2F2" padding="7px 10px" style={{ fontFamily: FONT_AR }}>
              <div style={{ fontSize: 12.2, fontWeight: 900, color: "#991B1B", marginBottom: 3 }}>
                أخطاء الورق المصححة (سكشن 5):
              </div>
              <div style={{ fontSize: 11.2, fontWeight: 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.45 }}>
                1) نقص (:) أو <Ltr accent="#DC2626">Return</Ltr> كبير ← <Ltr accent="#DC2626">SyntaxError</Ltr> · 2) <Ltr accent="#DC2626">Calculate_Price</Ltr> ثم <Ltr accent="#DC2626">calculate_Price</Ltr> و <Ltr accent="#DC2626">Tax/Tex</Ltr> ← <Ltr accent="#DC2626">NameError</Ltr>
              </div>
            </SurfaceCard>
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 175 }}>
          <Scene10Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 11: PROJECT 1 - DIGITALCLOCK (TKINTER)
// =========================================================================
const Scene11DigitalClock = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene11.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const pipeState = getCueElementState(frame, fps, duration, cues.pipeCard, { distance: 14, exitFrames: 11 });
  const nodeStates = getGroupCueStates(frame, fps, duration, cues.nodes, {
    dimOpacity: 0.48,
    activeScale: 1.04,
    distance: 10,
    exitFrames: 11,
  });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });

  const archNodes = [
    { icon: "🗓️", title: "DAYS dict", sub: "ترجمة الأيام", color: "#4F46E5" },
    { icon: "🎨", title: "COLORS list", sub: "تغيير اللون", color: "#0284C7" },
    { icon: "🕒", title: "strftime()", sub: "12h / 24h", color: "#059669" },
    { icon: "⏱️", title: "after(1000)", sub: "تحديث كل ثانية", color: "#D97706" },
  ];
  const clockCode = [
    [{ t: "time_str", c: S.param }, { t: " = time.", c: S.plain }, { t: "strftime", c: S.func }, { t: "(\"%I:%M:%S %p\")", c: S.string }],
    [{ t: "self.root.", c: S.plain }, { t: "after", c: S.func, b: true }, { t: "(1000, self.update_clock)", c: S.plain }, { t: " # Non-blocking 1s loop", c: S.comment }],
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="مشروع DigitalClock"
      sceneNum={11}
      from={from}
      duration={duration}
      audioFile="audio/scene11.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerClock.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.pipeCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="مشاريع م. هند شحوت · DigitalClock"
              title="بناء ساعة رقمية تفاعلية بمكتبة Tkinter"
              subtitle="أهم سطر برمجي: after(1000, ...) يحدّث الساعة كل ثانية دون تجميد الأزرار والواجهة."
            />
          </div>
          <AnimatedSticker
            name="alarm_clock"
            size={46}
            delay={secToFrame(cues.stickerClock.enterSec, fps)}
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
          <CueMotionBox state={pipeState}>
            <HeroStage accent="#4F46E5" bgTint="#FFFFFF" padding="6px 8px" breatheAmplitude={0}>
              <PipelineNodesDiagram nodes={archNodes} nodeStates={nodeStates} accent="#4F46E5" />
            </HeroStage>
          </CueMotionBox>
        )}

        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="digital_clock.py"
              languageBadge="TKINTER"
              lines={clockCode}
              charsPerFrame={1.6}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={1}
              accent="#059669"
              fontSize={11.8}
            />
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 175 }}>
          <Scene11Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 12: PROJECT 2 - PAINTAPP (TK.CANVAS) & 50 PROJECTS
// =========================================================================
const Scene12PaintApp = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene12.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const pipeState = getCueElementState(frame, fps, duration, cues.pipeCard, { distance: 14, exitFrames: 11 });
  const nodeStates = getGroupCueStates(frame, fps, duration, cues.nodes, {
    dimOpacity: 0.45,
    activeScale: 1.04,
    distance: 10,
    exitFrames: 11,
  });
  const leftState = getCueElementState(frame, fps, duration, cues.leftCard, { distance: 14, exitFrames: 11 });
  const rightState = getCueElementState(frame, fps, duration, cues.rightCard, { distance: 14, exitFrames: 11 });

  const mouseNodes = [
    { icon: "🖱️", title: "الضغط", sub: "<ButtonPress-1>", color: "#4F46E5" },
    { icon: "✏️", title: "السحب", sub: "<B1-Motion>", color: "#0284C7" },
    { icon: "💾", title: "الرفع", sub: "<ButtonRelease-1>", color: "#059669" },
    { icon: "↩️", title: "Undo", sub: "strokes.pop()", color: "#D97706" },
  ];

  const compareCols = [
    {
      st: leftState,
      badge: "مكونات اللوحة",
      title: <>أدوات <Ltr accent="#4F46E5">PaintApp</Ltr></>,
      accent: "#4F46E5",
      bg: "#EEF2FF",
      items: [
        "create_line + تغيير اللون + الممحاة + حفظ (.ps).",
        <>Undo عبر <Ltr accent="#4F46E5">self.strokes.pop()</Ltr>.</>,
      ],
    },
    {
      st: rightState,
      badge: "أفكار متدرجة",
      title: "قائمة الـ 50 مشروعاً",
      accent: "#059669",
      bg: "#ECFDF5",
      items: [
        "الحاسبة + محول العملات + مؤشر BMI.",
        "اختبار الأسئلة + لعبة XO + ساعة الإيقاف.",
      ],
    },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="مشروع PaintApp و 50 فكرة"
      sceneNum={12}
      from={from}
      duration={duration}
      audioFile="audio/scene12.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerBrush.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.leftCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.rightCard.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="مشاريع م. هند شحوت · tk.Canvas"
              title={
                <>
                  ربط أحداث الماوس بـ <Ltr accent="#0284C7">Canvas</Ltr> وتنفيذ <Ltr accent="#4F46E5">Undo</Ltr> عبر <Ltr accent="#D97706">pop()</Ltr>
                </>
              }
              subtitle="كل خط مرسوم يُحفظ في قائمة self.strokes لتسهيل التراجع بالترتيب العكسي."
            />
          </div>
          <AnimatedSticker
            name="writing_hand"
            size={46}
            delay={secToFrame(cues.stickerBrush.enterSec, fps)}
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
          <CueMotionBox state={pipeState}>
            <HeroStage accent="#0284C7" bgTint="#FFFFFF" padding="6px 8px" breatheAmplitude={0}>
              <PipelineNodesDiagram nodes={mouseNodes} nodeStates={nodeStates} accent="#0284C7" />
            </HeroStage>
          </CueMotionBox>
        )}

        {leftState.isEntered && (
          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 8 }}>
            {compareCols.map((col, idx) => (
              <div key={idx} style={{ minWidth: 0 }}>
                {col.st.isEntered && (
                  <CueMotionBox state={col.st} style={{ height: "100%" }}>
                    <SurfaceCard padding="6px 9px" borderAccent={col.st.isActive ? col.accent : `${col.accent}55`} bg={col.bg} style={{ direction: "rtl", height: "100%", boxSizing: "border-box" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                        <span style={{ fontFamily: FONT_AR, fontSize: 12.6, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{col.title}</span>
                        <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 10, padding: "2px 6px" }} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        {col.items.map((item, j) => (
                          <div key={j} style={{ fontFamily: FONT_AR, fontSize: 10.8, fontWeight: 700, color: LIGHT_THEME.textSecondary, background: "#FFFFFF", border: `1px solid ${col.accent}33`, borderRadius: 7, padding: "3px 6px", lineHeight: 1.28 }}>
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

        <div style={{ position: "relative", flex: 1, minHeight: 175 }}>
          <Scene12Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 13: 5 GOLDEN FINAL EXAM TIPS (CH 1-5)
// =========================================================================
const Scene13GoldenTips = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene13.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const listState = getCueElementState(frame, fps, duration, cues.listCard, { distance: 14, exitFrames: 11 });
  const tipStates = getGroupCueStates(frame, fps, duration, cues.tips, {
    dimOpacity: 0.48,
    activeScale: 1.02,
    distance: 10,
    exitFrames: 11,
  });

  const tips = [
    { num: 1, col: "#4F46E5", label: "تأكد من حالة الأحرف الصغيرة (Lowercase) في الدوال والكلمات المحجوزة." },
    { num: 2, col: "#0284C7", label: "راجع النقطتين (:) والمسافات البادئة الـ 4 في كل if و for و while و def." },
    { num: 3, col: "#059669", label: "في Slicing و range() و randrange() البداية مشمولة والنهاية غير مشمولة." },
    { num: 4, col: "#DC2626", label: "ممنوع تحويل complex إلى int/float، وممنوع وضع list داخل set." },
    { num: 5, col: "#7C3AED", label: "في النظري: محاور اللغات الـ 5، الرموز الـ 9 للخرائط، ومسار .py -> .pyc -> VM." },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="الوصايا الذهبية الخمس"
      sceneNum={13}
      from={from}
      duration={duration}
      audioFile="audio/scene13.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerMedal.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.tips[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.tips[4].enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="المراجعة النهائية الشاملة · الفصول 1–5 والسكاشن"
              title="5 قواعد ذهبية تضمن لك الدرجة النهائية"
              subtitle="مرّ عليها قبل تسليم ورقة الامتحان لتتجنب كل الفخاخ الشائعة."
            />
          </div>
          <AnimatedSticker
            name="gold_medal"
            size={46}
            delay={secToFrame(cues.stickerMedal.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {listState.isEntered && (
          <div style={{ display: "flex", flexDirection: "column", gap: 4.5 }}>
            {tips.map((t, idx) => {
              const st = tipStates[idx];
              const hi = st && st.isActive;
              return (
                <CueMotionBox key={t.num} state={st}>
                  <SurfaceCard
                    padding="5px 9px"
                    borderAccent={hi ? t.col : `${t.col}44`}
                    bg={hi ? `${t.col}14` : "#FFFFFF"}
                    style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: FONT_AR }}
                  >
                    <span
                      dir="ltr"
                      style={{
                        width: 21,
                        height: 21,
                        borderRadius: 7,
                        background: hi ? t.col : `${t.col}22`,
                        color: hi ? "#FFFFFF" : t.col,
                        fontFamily: FONT_MONO,
                        fontWeight: 900,
                        fontSize: 11,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {t.num}
                    </span>
                    <span style={{ flex: 1, minWidth: 0, fontSize: 11.4, fontWeight: hi ? 900 : 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.28 }}>
                      {t.label}
                    </span>
                  </SurfaceCard>
                </CueMotionBox>
              );
            })}
          </div>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 175 }}>
          <Scene13Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 14: SERIES COMPLETION CARD & QUIZ BANK TRANSITION
// =========================================================================
const Scene14SeriesComplete = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene14.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const seriesState = getCueElementState(frame, fps, duration, cues.seriesCard, { distance: 14, exitFrames: 11 });
  const nodeStates = getGroupCueStates(frame, fps, duration, cues.nodes, {
    dimOpacity: 0.48,
    activeScale: 1.04,
    distance: 10,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.quizCallout, { distance: 12, exitFrames: 10 });

  const series = [
    { icon: "✅", title: "فيديو 1", sub: "الأساسيات واللغات", color: "#059669" },
    { icon: "✅", title: "فيديو 2", sub: "الخوارزميات والخرائط", color: "#059669" },
    { icon: "✅", title: "فيديو 3", sub: "مقدمة بايثون", color: "#059669" },
    { icon: "✅", title: "فيديو 4", sub: "هياكل البيانات", color: "#059669" },
    { icon: "🏆", title: "فيديو 5", sub: "التطبيق والمشاريع", color: "#4F46E5" },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="ختام السلسلة (100%)"
      sceneNum={14}
      from={from}
      duration={duration}
      audioFile="audio/scene14.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerParty.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.seriesCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.quizCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="تمت تغطية 58/58 ملفاً بنسبة 100%"
              title="مبروك! أتممت سلسلة تصميم برامج الحاسب الآلي كاملة"
              subtitle="الآن اختبر جاهزيتك الكاملة في تتبع الأكواد داخل بنك الأسئلة الخامس والأخير."
            />
          </div>
          <AnimatedSticker
            name="party_popper"
            size={46}
            delay={secToFrame(cues.stickerParty.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {seriesState.isEntered && (
          <CueMotionBox state={seriesState}>
            <HeroStage accent="#059669" bgTint="#FFFFFF" padding="6px 8px" breatheAmplitude={0}>
              <PipelineNodesDiagram nodes={series} nodeStates={nodeStates} accent="#059669" />
            </HeroStage>
          </CueMotionBox>
        )}

        <CueCalloutBanner
          state={calloutState}
          icon="🎯"
          title="استعد الآن لبنك الأسئلة التفاعلي الخامس (14 سؤالاً · مؤقت 4 ثوانٍ)"
          pill={<Ltr accent="#7C3AED">Final Quiz</Ltr>}
          accent="#7C3AED"
          bg="#F5F3FF"
        />

        <div style={{ position: "relative", flex: 1, minHeight: 185 }}>
          <Scene14Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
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
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"x=5; y=10"}</Ltr> ثم <Ltr accent="#0284C7">{"if x < 10: if y > 5: print(\"Yes\") else: print(\"No\")"}</Ltr>، ما المخرج؟</>,
    opts: [
      { k: "أ", t: <Ltr accent="#059669">Yes</Ltr> },
      { k: "ب", t: <Ltr accent="#4F46E5">No</Ltr> },
      { k: "ج", t: <Ltr accent="#4F46E5">Maybe</Ltr> },
    ],
    correct: 0,
    takeaway: <>الشرط الخارجي <Ltr accent="#059669">5 &lt; 10</Ltr> صحيح والشرط الداخلي <Ltr accent="#059669">10 &gt; 5</Ltr> صحيح فينفذ <Ltr accent="#4F46E5">print("Yes")</Ltr>.</>,
  },
  {
    id: 2,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"score=75"}</Ltr> في سلسلة <Ltr accent="#0284C7">{"if >=90:\"A\" elif >=80:\"B\" elif >=70:\"C\" else:\"D\""}</Ltr>:</>,
    opts: [
      { k: "أ", t: "A" },
      { k: "ب", t: "B" },
      { k: "ج", t: "C" },
      { k: "د", t: "D" },
    ],
    correct: 2,
    takeaway: "يتحقق أول شرط صحيح وهو score >= 70 فيطبع \"C\" ويخرج من السلسلة.",
  },
  {
    id: 3,
    q: <>ما نوع الخطأ عند تنفيذ <Ltr accent="#DC2626">{"if b > a: print(\"greater\") elif b = a: print(\"equal\")"}</Ltr>؟</>,
    opts: [
      { k: "أ", t: "SyntaxError بسبب استخدام = بدل == في elif" },
      { k: "ب", t: <Ltr accent="#4F46E5">NameError</Ltr> },
      { k: "ج", t: "يطبع equal بدون خطأ" },
    ],
    correct: 0,
    takeaway: "الصيغة الصحيحة للمقارنة هي elif b == a: وليس = المخصصة للتعيين.",
  },
  {
    id: 4,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"for j in range(1, 5): print(j)"}</Ltr>، ما الأرقام المطبوعة؟</>,
    opts: [
      { k: "أ", t: <Ltr accent="#4F46E5">1, 2, 3, 4, 5</Ltr> },
      { k: "ب", t: <Ltr accent="#059669">1, 2, 3, 4</Ltr> },
      { k: "ج", t: <Ltr accent="#4F46E5">0, 1, 2, 3, 4</Ltr> },
    ],
    correct: 1,
    takeaway: "range(1, 5) تبدأ من 1 وتقف قبل 5؛ النهاية 5 غير مشمولة.",
  },
  {
    id: 5,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"for i in range(5): print(\"hello\")"}</Ltr>، كم مرة تُطبع كلمة hello؟</>,
    opts: [
      { k: "أ", t: "4 مرات" },
      { k: "ب", t: "5 مرات (لقيم 0..4)" },
      { k: "ج", t: "6 مرات" },
    ],
    correct: 1,
    takeaway: "range(5) تولد 5 أرقام هي 0, 1, 2, 3, 4.",
  },
  {
    id: 6,
    q: <>ماذا يحدث عند تشغيل <Ltr accent="#DC2626">{"i=1; while i < 6: print(i)"}</Ltr> مع وضع <Ltr accent="#DC2626">{"i += 1"}</Ltr> خارج المسافة البادئة؟</>,
    opts: [
      { k: "أ", t: "يطبع 1 إلى 5 ويتوقف" },
      { k: "ب", t: "حلقة لا نهائية (Infinite Loop) تطبع 1 باستمرار" },
      { k: "ج", t: "IndentationError قبل التشغيل" },
    ],
    correct: 1,
    takeaway: "لأن i += 1 خارج جسم while فلا تتغير قيمة i أبداً أثناء التكرار.",
  },
  {
    id: 7,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"for ch in \"BIS\": print(ch)"}</Ltr>، ما المخرج؟</>,
    opts: [
      { k: "أ", t: "BIS في سطر واحد" },
      { k: "ب", t: "B ثم I ثم S (كل حرف في سطر)" },
      { k: "ج", t: "0 ثم 1 ثم 2" },
    ],
    correct: 1,
    takeaway: "حلقة for تمر على أحرف السلسلة النصية حرفاً حرفاً بالترتيب.",
  },
  {
    id: 8,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"def add(a,b): return a+b"}</Ltr> ثم <Ltr accent="#059669">{"x = add(5, 3); print(x * 2)"}</Ltr>:</>,
    opts: [
      { k: "أ", t: "8" },
      { k: "ب", t: "16" },
      { k: "ج", t: <Ltr accent="#4F46E5">None</Ltr> },
    ],
    correct: 1,
    takeaway: "تعيد add(5, 3) القيمة 8 إلى x، ثم يطبع 8 * 2 = 16.",
  },
  {
    id: 9,
    q: <>في <Ltr accent="#DC2626">{"def Calculate_Price(Price, Tax): return Price + Tex"}</Ltr> ثم <Ltr accent="#DC2626">{"calculate_Price(100, 14)"}</Ltr>، ما الخطآن؟</>,
    opts: [
      { k: "أ", t: "خطأ NameError عند الاستدعاء (c صغيرة) و NameError داخل الدالة (Tex بدل Tax)" },
      { k: "ب", t: "لا يوجد خطأ والمخرج 114" },
    ],
    correct: 0,
    takeaway: "بايثون حساسة لحالة الأحرف وتتطلب تطابق أسماء الدوال والمعاملات تماماً.",
  },
  {
    id: 10,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"def greet(name): print(\"hello\" + name)"}</Ltr> ثم <Ltr accent="#0284C7">{"greet(\"Ahmed\")"}</Ltr>:</>,
    opts: [
      { k: "أ", t: <Ltr accent="#4F46E5">hello Ahmed</Ltr> },
      { k: "ب", t: "helloAhmed (ملتصقتان بدون مسافة)" },
      { k: "ج", t: <Ltr accent="#DC2626">SyntaxError</Ltr> },
    ],
    correct: 1,
    takeaway: "جمع النصوص بـ + يدمجها حرفياً؛ لترك مسافة نكتب print(\"hello\", name).",
  },
  {
    id: 11,
    q: <>تتبع كود الشيت: <Ltr accent="#4F46E5">{"grades=[88,72,95,64]; top=grades[0]"}</Ltr> ثم مقارنة <Ltr accent="#059669">{"if g > top: top = g"}</Ltr>:</>,
    opts: [
      { k: "أ", t: "88" },
      { k: "ب", t: "95" },
      { k: "ج", t: "64" },
    ],
    correct: 1,
    takeaway: "يبدأ top بـ 88 ثم يتحدث إلى 95 عند المقارنة الثالثة ويبقى 95.",
  },
  {
    id: 12,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"n = [2, 5, 3]"}</Ltr> ثم <Ltr accent="#059669">{"print(sum(n), max(n), min(n), len(n))"}</Ltr>:</>,
    opts: [
      { k: "أ", t: <Ltr accent="#059669">10 5 2 3</Ltr> },
      { k: "ب", t: <Ltr accent="#4F46E5">10 3 2 5</Ltr> },
      { k: "ج", t: <Ltr accent="#4F46E5">3 5 2 10</Ltr> },
    ],
    correct: 0,
    takeaway: "المجموع 10، والأكبر 5، والأصغر 2، وعدد العناصر 3.",
  },
  {
    id: 13,
    q: <>في مشروع <Ltr accent="#4F46E5">DigitalClock</Ltr>، ما الدالة المستخدمة لتحديث الوقت كل ثانية دون تجميد الواجهة؟</>,
    opts: [
      { k: "أ", t: <Ltr accent="#4F46E5">time.sleep(1)</Ltr> },
      { k: "ب", t: <Ltr accent="#059669">self.root.after(1000, self.update_clock)</Ltr> },
      { k: "ج", t: <Ltr accent="#4F46E5">while True:</Ltr> },
      { k: "د", t: <Ltr accent="#4F46E5">canvas.pop()</Ltr> },
    ],
    correct: 1,
    takeaway: "after() تجدول تنفيذ الدالة دورياً داخل حلقة أحداث Tkinter دون تعطيل الواجهة.",
  },
  {
    id: 14,
    q: <>في مشروع لوحة الرسم <Ltr accent="#0284C7">PaintApp</Ltr>، كيف يعمل زر التراجع (<Ltr accent="#D97706">Undo</Ltr>)؟</>,
    opts: [
      { k: "أ", t: "يمسح الشاشة كلها بأمر delete(\"all\")" },
      { k: "ب", t: "يخرج آخر خط من self.strokes عبر pop() ويحذف عناصره من Canvas" },
      { k: "ج", t: "يغير لون الخلفية إلى الأسود" },
      { k: "د", t: "يحفظ الملف بصيغة .ps" },
    ],
    correct: 1,
    takeaway: "كل خط مرسوم يُخزن كقائمة معرفات داخل self.strokes للتراجع بالترتيب العكسي.",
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
        badge="بنك الأسئلة التفاعلي الخامس · الأخير"
        title="14 سؤالاً في تتبع الأكواد والتطبيق العملي"
        subtitle="الشروط المتداخلة، الحلقات for و while، الدوال def و return، ومشاريع Tkinter."
        cues={fullCues.scenes.quizIntro.elements}
        categories={[
          { key: "catTrueFalse", icon: "check_mark", title: "شروط وحلقات", sub: "7 أسئلة تتبع", col: "#059669", bg: "#D1FAE5" },
          { key: "catMcq", icon: "target", title: "الدوال و return", sub: "5 أسئلة عملية", col: "#7C3AED", bg: "#EDE9FE" },
          { key: "catPractical", icon: "laptop", title: "مشاريع Tkinter", sub: "Clock & PaintApp", col: "#0284C7", bg: "#E0F2FE" },
        ]}
        badgeLabel="🎯 14 سؤالاً لتثبيت التطبيق العملي"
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
        lessonLabel={LESSON_LABEL}
        footerLabel={FOOTER_LABEL}
        totalScenes={TOTAL_SCENES}
        sceneNum={15}
        totalQuestions={QUIZ_ITEMS.length}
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

const SceneQuizBank = ({ cfg }) => {
  const introFrames = cfg.introFrames || 585;
  const cd = cfg.cdFrames || 120;
  const quizFrom = cfg.from || 16362;
  const lesson = getLessonCfg();
  const totalFrames = lesson.totalFrames || 28931;
  const fps = lesson.fps || 30;

  let cursor = introFrames;
  const blocks = QUIZ_ITEMS.map((item) => {
    const qF = cfg[`q${item.id}Frames`] || 340;
    const aF = cfg[`a${item.id}Frames`] || 340;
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
// ROOT COMPOSITION (14 SCENES + 14-QUESTION QUIZ BANK)
// =========================================================================
export const SdVideo05Light = () => {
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
  const qz = sc.quiz || { from: 16362, duration: 12569, introFrames: 585, cdFrames: 120 };

  return (
    <AbsoluteFill style={{ backgroundColor: LIGHT_THEME.baseBg }}>
      <ExplainerMusicLoop
        name="bg_explainer_calm"
        volume={0.075}
        fadeInFrames={30}
        fadeOutFrames={45}
        totalFrames={lesson.totalFrames || 28931}
        duckRanges={[{ from: qz.from, to: qz.from + qz.duration }]}
        duckFactor={0.65}
      />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={s1.duration + T}>
          <Scene01ControlRoadmap from={s1.from} duration={s1.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, T)} />

        <TransitionSeries.Sequence durationInFrames={s2.duration + T}>
          <Scene02IfElifElse from={s2.from} duration={s2.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, T)} />

        <TransitionSeries.Sequence durationInFrames={s3.duration + T}>
          <Scene03NestedIf from={s3.from} duration={s3.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, T)} />

        <TransitionSeries.Sequence durationInFrames={s4.duration + T}>
          <Scene04SheetParts12 from={s4.from} duration={s4.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(3, T)} />

        <TransitionSeries.Sequence durationInFrames={s5.duration + T}>
          <Scene05SheetPart3Bonus from={s5.from} duration={s5.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(4, T)} />

        <TransitionSeries.Sequence durationInFrames={s6.duration + T}>
          <Scene06ForLoop from={s6.from} duration={s6.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(5, T)} />

        <TransitionSeries.Sequence durationInFrames={s7.duration + T}>
          <Scene07WhileTrap from={s7.from} duration={s7.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(6, T)} />

        <TransitionSeries.Sequence durationInFrames={s8.duration + T}>
          <Scene08Sec5Assignment from={s8.from} duration={s8.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(7, T)} />

        <TransitionSeries.Sequence durationInFrames={s9.duration + T}>
          <Scene09FunctionsDef from={s9.from} duration={s9.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(8, T)} />

        <TransitionSeries.Sequence durationInFrames={s10.duration + T}>
          <Scene10ReturnAndErrata from={s10.from} duration={s10.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(9, T)} />

        <TransitionSeries.Sequence durationInFrames={s11.duration + T}>
          <Scene11DigitalClock from={s11.from} duration={s11.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(10, T)} />

        <TransitionSeries.Sequence durationInFrames={s12.duration + T}>
          <Scene12PaintApp from={s12.from} duration={s12.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(11, T)} />

        <TransitionSeries.Sequence durationInFrames={s13.duration + T}>
          <Scene13GoldenTips from={s13.from} duration={s13.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(12, T)} />

        <TransitionSeries.Sequence durationInFrames={s14.duration + T}>
          <Scene14SeriesComplete from={s14.from} duration={s14.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(13, T)} />

        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <SceneQuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
