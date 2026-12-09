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
  LIGHT_THEME,
  Ltr,
  ProceduralSfxCue,
  SurfaceCard,
  V3QuizIntroWrapper,
  V3QuizQuestionWrapper,
  V3SceneShell,
  AnimatedFlowDiagram,
  HeroHeader,
  LiveCodePanel,
  LiveOutputPanel,
  getCueElementState,
  getExplainerTransition,
  getGroupCueStates,
  getHighlightStrength,
  getMoodPalette,
  getScene,
  secToFrame,
} from "../lib";
import { HighlighterSwipe } from "../lib/stickers";
import { ConnectorArc } from "../components/motion";
import timings from "../timings.json";
import fullCues from "../cues/db_video3_full_cues.json";
import {
  Scene01WelcomeDdlBeat,
  Scene01PkExamCueBeat,
  Scene01StepStartBeat,
  Scene02BlueprintGoalsBeat,
  Scene02TopDownPyramidBeat,
  Scene02EditorDemoBeat,
  Scene03NamingIntroBeat,
  Scene03RuleSpotlightBeat,
  Scene03ArabicPitfallBeat,
  Scene04InferIntroBeat,
  Scene04TypeSpotlightBeat,
  Scene05ArabicUnicodeBeat,
  Scene05BusSeatsBeat,
  Scene05TrapsSummaryBeat,
  Scene06DdlStartBeat,
  Scene06DbCommandVisualBeat,
  Scene07TableIntroBeat,
  Scene07SyntaxFormulaBeat,
  Scene07NotNullPersonsBeat,
  Scene08CompareHookBeat,
  Scene08TableImpactBeat,
  Scene09AlterIntroBeat,
  Scene09SchemaMutationBeat,
  Scene10ConstraintsPlacementBeat,
  Scene10ValidationVisualBeat,
  Scene11PkFormulaBeat,
  Scene11Method2SideBeat,
  Scene11StudentLeaderBeat,
  Scene11CompositeFooterBeat,
  Scene12FkIntroBeat,
  Scene12ChildSideBeat,
  Scene12ReferentialGuardBeat,
  Scene13CheckIntroBeat,
  Scene13CheckGateBeat,
  Scene13DefaultFormBeat,
  Scene13DefaultOpsBeat,
  Scene14IndexSpeedupBeat,
  Scene14IndexColumnsBeat,
  Scene14UniqueDropIndexBeat,
  Scene15ExamBlueprintBeat,
  Scene15ProductsMapperBeat,
  Scene15QuizNextBridgeBeat,
} from "./DbVideo03StoryBeats";

const S = LIGHT_THEME.syntax;
const TOTAL_SCENES = 16;
const LESSON_LABEL = "قواعد البيانات · فيديو ٣";
const FOOTER_LABEL = "BIS Level 3 · Database Video 03 · SQL DDL (v5_semantic_sync 4:5)";

const LessonSceneShell = ({
  mood,
  sectionTitle,
  sceneNum,
  from,
  duration,
  audioFile,
  enterSfx = "whoosh_soft",
  children,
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
    totalFrames={timings.totalFrames || 34361}
    fps={timings.fps || 30}
    audioFile={audioFile}
    enterSfx={enterSfx}
  >
    {children}
  </V3SceneShell>
);

// =========================================================================
// SCENE 01: FINAL EXAM QUESTION STRUCTURE (4 TABLES + HYPER1)
// =========================================================================
const Scene01FinalExamIntro = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene1.elements;
  const sceneEndSec = Math.max(10, duration / fps - 0.35);

  const headerState = getCueElementState(frame, fps, duration, cues.header, {
    distance: 18,
    scaleFrom: 0.96,
    staggerExit: 3,
  });
  const tableStates = getGroupCueStates(frame, fps, duration, cues.examTables, {
    dimOpacity: 0.42,
    activeScale: 1.03,
    distance: 18,
    scaleFrom: 0.92,
  });
  const taskStates = getGroupCueStates(frame, fps, duration, cues.tasks, {
    dimOpacity: 0.42,
    activeScale: 1.02,
    distance: 16,
    scaleFrom: 0.94,
  });
  const stepCalloutState = getCueElementState(frame, fps, duration, cues.stepStartCallout, {
    distance: 16,
    scaleFrom: 0.95,
    staggerExit: 0,
  });
  const pkAllHighlight = getHighlightStrength(frame, fps, cues.pkHighlightWindows) >= 0.4;

  const tables = [
    { name: "Employees", pk: "Emp_ID", cols: "Emp_Name, Dept, Salary", col: "#4F46E5", bg: "#EEF2FF" },
    { name: "Products", pk: "Prod_ID", cols: "Prod_Name, Price, Stock", col: "#0284C7", bg: "#E0F2FE" },
    { name: "Customers", pk: "Cust_ID", cols: "FullName, Phone, City", col: "#059669", bg: "#D1FAE5" },
    { name: "Sales", pk: "Sale_ID", cols: "Cust_ID (FK), Sale_Date", col: "#D97706", bg: "#FEF3C7" },
  ];

  const tasks = [
    { label: <>1. إنشاء قاعدة البيانات مثل <Ltr accent="#4F46E5">CREATE DATABASE Hyper1;</Ltr></>, col: "#4F46E5", bg: "#EEF2FF" },
    { label: <>2. حذفها (<Ltr accent="#DC2626">DROP</Ltr>) أو أخذ نسخة احتياطية (<Ltr accent="#059669">BACKUP</Ltr>)</>, col: "#059669", bg: "#D1FAE5" },
    { label: "3. إنشاء جدول مع استنتاج نوع البيانات والمفاتيح PK", col: "#0284C7", bg: "#E0F2FE" },
    { label: <>4. تعديل جدول قائم بأوامر <Ltr accent="#7C3AED">ALTER TABLE</Ltr></>, col: "#7C3AED", bg: "#EDE9FE" },
  ];

  const tablesVisible = frame >= secToFrame(cues.examTables[0].enterSec, fps);
  const tasksVisible = frame >= secToFrame(cues.tasks[0].enterSec, fps);

  return (
    <LessonSceneShell
      mood="hook_excited"
      sectionTitle="شكل سؤال الفاينال العملي (DDL)"
      sceneNum={1}
      from={from}
      duration={duration}
      audioFile="audio/scene1.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.examTables[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.tasks[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.stepStartCallout.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="الفصل الثالث · لغة تعريف البيانات SQL DDL"
              title={
                <>
                  <HighlighterSwipe
                    color="#FEF08A"
                    delay={secToFrame(cues.highlighter.enterSec, fps)}
                    duration={14}
                    rtl
                  >
                    سؤال الفاينال المضمون
                  </HighlighterSwipe>{" "}
                  وتطبيقات المحاضرة
                </>
              }
              subtitle="4 جداول متصلة، عمود تحته خط (PK)، واستنتاج Data Types عملياً."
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        <Scene01WelcomeDdlBeat frame={frame} fps={fps} endSec={cues.beatWelcome.endSec} />

        {tablesVisible && (
          <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontFamily: FONT_MONO }}>
            {tables.map((tb, idx) => {
              const st = tableStates[idx];
              const active = st.isActive || pkAllHighlight;
              return (
                <div
                  key={tb.name}
                  style={{
                    opacity: st.isEntered ? st.opacity : 0.25,
                    transform: st.isEntered
                      ? `translateY(${st.translateY.toFixed(2)}px) scale(${st.scale.toFixed(4)})`
                      : "scale(0.95)",
                  }}
                >
                  <SurfaceCard
                    padding="8px 10px"
                    borderAccent={active ? tb.col : `${tb.col}55`}
                    bg={active ? tb.bg : "#FFFFFF"}
                    style={{
                      boxShadow: active ? `0 10px 20px -6px ${tb.col}3A, 0 0 0 2px ${tb.col}24` : undefined,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                      <span style={{ fontSize: 13, fontWeight: 900, color: tb.col }}>{tb.name}</span>
                      <span style={{ fontSize: 10, fontWeight: 900, background: tb.col, color: "#FFF", borderRadius: 6, padding: "1px 6px" }}>PK</span>
                    </div>
                    <div style={{ fontSize: 11.5, fontWeight: 900, color: "#0F172A", textDecoration: "underline" }}>
                      {tb.pk} (PK)
                    </div>
                    <div style={{ fontSize: 10.5, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{tb.cols}</div>
                  </SurfaceCard>
                </div>
              );
            })}
          </div>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 165, display: "flex", flexDirection: "column", gap: 9 }}>
          <Scene01PkExamCueBeat
            frame={frame}
            fps={fps}
            startSec={cues.beatPkExamCue.startSec}
            endSec={cues.beatPkExamCue.endSec}
          />

          {tasksVisible && (
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontFamily: FONT_AR }}>
              {tasks.map((task, idx) => {
                const st = taskStates[idx];
                return (
                  <div
                    key={idx}
                    style={{
                      opacity: st.isEntered ? st.opacity : 0.25,
                      transform: st.isEntered
                        ? `translateY(${st.translateY.toFixed(2)}px) scale(${st.scale.toFixed(4)})`
                        : "scale(0.95)",
                    }}
                  >
                    <SurfaceCard
                      padding="8px 10px"
                      borderAccent={st.isActive ? task.col : `${task.col}55`}
                      bg={st.isActive ? task.bg : "#FFFFFF"}
                      style={{
                        direction: "rtl",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        fontSize: 12.2,
                        fontWeight: 800,
                        color: LIGHT_THEME.textPrimary,
                        lineHeight: 1.4,
                        boxShadow: st.isActive ? `0 8px 18px -6px ${task.col}38` : undefined,
                      }}
                    >
                      <span>{task.label}</span>
                    </SurfaceCard>
                  </div>
                );
              })}
            </div>
          )}

          <CueCalloutBanner
            state={stepCalloutState}
            icon="🚀"
            title="هيا نبدأ من الصفر خطوة بخطوة حتى نضمن درجة الفاينال كاملة!"
            accent="#4F46E5"
            bg="#EEF2FF"
            pill={<CalmBadge label="ابدأ الآن ↓" accent="#4F46E5" bg="#E0E7FF" />}
          />

          <div style={{ position: "relative", flex: 1, minHeight: 115 }}>
            <Scene01StepStartBeat
              frame={frame}
              fps={fps}
              startSec={cues.stepStartCallout.enterSec}
              endSec={sceneEndSec}
            />
          </div>
        </div>
      </div>
    </LessonSceneShell>
  );
};

// =========================================================================
// SCENE 02: WHAT IS DDL? TOP-DOWN PHILOSOPHY & SQL EDITOR
// =========================================================================
const Scene02DdlTopDown = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene2.elements;
  const sceneEndSec = Math.max(10, duration / fps - 0.35);

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 18, scaleFrom: 0.96, staggerExit: 3 });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards, {
    dimOpacity: 0.42,
    activeScale: 1.025,
    distance: 18,
    scaleFrom: 0.94,
  });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 16, scaleFrom: 0.95 });
  const calloutState = getCueElementState(frame, fps, duration, cues.editorCallout, { distance: 16, scaleFrom: 0.95, staggerExit: 0 });

  const editorLines = [
    [{ t: "-- SQL keywords turn BLUE & are case-insensitive", c: S.comment }],
    [
      { t: "CREATE ", c: S.keyword, b: true },
      { t: "DATABASE ", c: S.keyword, b: true },
      { t: "Hyper1;", c: S.func },
    ],
    [
      { t: "create ", c: S.keyword, b: true },
      { t: "table ", c: S.keyword, b: true },
      { t: "Employees (", c: S.func },
      { t: "EmpID ", c: S.plain },
      { t: "INT", c: S.param },
      { t: ");  ", c: S.plain },
      { t: "-- Auto-saved on Tab!", c: S.comment },
    ],
  ];

  const compareCols = [
    {
      badge: "أسلوب تقليدي",
      title: "برنامج Word (Bottom-Up)",
      accent: "#DC2626",
      bg: "#FFE4E6",
      items: ["1. تكتب المحتوى والنصوص أولاً.", "2. تضغط Save As في النهاية لحفظ الملف."],
    },
    {
      badge: "قواعد البيانات",
      title: "SQL Top-Down (من أعلى لأسفل)",
      accent: "#059669",
      bg: "#D1FAE5",
      items: [
        "1. CREATE DATABASE ← ثم الجداول ← الأعمدة.",
        <>2. الصفوف تُحفظ تلقائياً عند الضغط على <Ltr accent="#059669">Tab</Ltr>.</>,
      ],
    },
  ];

  return (
    <LessonSceneShell
      mood="concept_thinking"
      sectionTitle="فلسفة Top-Down ومحرر SQL"
      sceneNum={2}
      from={from}
      duration={duration}
      audioFile="audio/scene2.wav"
      enterSfx="swoosh_in"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.compareCards[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="بناء وتعديل وحذف هيكل القاعدة"
              title="مخطط المبنى وفلسفة العمل من أعلى إلى أسفل"
              subtitle="3 أهداف لـ DDL: إنشاء الهيكل، ضمان السلامة بالقيود، وإدارة الكائنات."
            />
          </div>
          <AnimatedSticker
            name="gear"
            size={46}
            delay={secToFrame(cues.stickerGear.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        <Scene02BlueprintGoalsBeat frame={frame} fps={fps} endSec={cues.beatBlueprintGoals.endSec} />

        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {compareCols.map((col, idx) => {
            const st = compareStates[idx];
            return (
              <CueMotionBox key={col.title} state={st}>
                <SurfaceCard
                  borderAccent={st.isActive ? col.accent : `${col.accent}55`}
                  bg={col.bg}
                  padding="10px 12px"
                  style={{
                    direction: "rtl",
                    height: "100%",
                    boxShadow: st.isActive ? `0 10px 22px -6px ${col.accent}3A, 0 0 0 2px ${col.accent}24` : undefined,
                  }}
                >
                  <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ marginBottom: 5, fontSize: 11.5 }} />
                  <div style={{ fontFamily: FONT_AR, fontSize: 14.5, fontWeight: 900, color: LIGHT_THEME.textPrimary, marginBottom: 6 }}>
                    {col.title}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    {col.items.map((it, i) => (
                      <div key={i} style={{ fontFamily: FONT_AR, fontSize: 12.2, fontWeight: 700, color: LIGHT_THEME.textSecondary, background: "#FFFFFF", borderRadius: 8, padding: "5px 8px" }}>
                        {it}
                      </div>
                    ))}
                  </div>
                </SurfaceCard>
              </CueMotionBox>
            );
          })}
        </div>

        <div style={{ position: "relative", flex: 1, minHeight: 180, display: "flex", flexDirection: "column", gap: 9 }}>
          <Scene02TopDownPyramidBeat
            frame={frame}
            fps={fps}
            startSec={cues.beatTopDownPyramid.startSec}
            endSec={cues.beatTopDownPyramid.endSec}
            dbSec={cues.beatTopDownPyramid.dbSec}
            tablesSec={cues.beatTopDownPyramid.tablesSec}
            tabSec={cues.beatTopDownPyramid.tabSec}
          />

          {codeState.isEntered && (
            <CueMotionBox state={codeState}>
              <LiveCodePanel
                filename="sql_editor_features.sql"
                languageBadge="CASE-INSENSITIVE"
                lines={editorLines}
                charsPerFrame={2.8}
                startFrame={secToFrame(cues.codePanel.enterSec, fps)}
                accent="#0284C7"
                fontSize={12.4}
              />
            </CueMotionBox>
          )}

          <CueCalloutBanner
            state={calloutState}
            icon="💙"
            title="ميزة المحرر: الأوامر الصحيحة تتلون بالأزرق تلقائياً، واللغة غير حساسة لحالة الأحرف."
            accent="#0284C7"
            bg="#E0F2FE"
          />

          <div style={{ position: "relative", flex: 1, minHeight: 120 }}>
            <Scene02EditorDemoBeat
              frame={frame}
              fps={fps}
              startSec={cues.codePanel.enterSec}
              endSec={sceneEndSec}
            />
          </div>
        </div>
      </div>
    </LessonSceneShell>
  );
};

// =========================================================================
// SCENE 03: 4 NAMING RULES
// =========================================================================
const Scene03NamingRules = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene3.elements;
  const sceneEndSec = Math.max(10, duration / fps - 0.35);

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 18, scaleFrom: 0.96, staggerExit: 3 });
  const ruleStates = getGroupCueStates(frame, fps, duration, cues.rules, {
    dimOpacity: 0.42,
    activeScale: 1.03,
    distance: 16,
    scaleFrom: 0.94,
  });
  const tipCalloutState = getCueElementState(frame, fps, duration, cues.englishTipCallout, { distance: 16, scaleFrom: 0.95, staggerExit: 0 });

  const rules = [
    { num: "1", title: "لا يبدأ برقم أبداً", bad: "5x", good: "Hyper1 / x5", col: "#DC2626", bg: "#FFE4E6" },
    { num: "2", title: "ممنوع الكلمات المحجوزة", bad: "CREATE / INT", good: "Employees", col: "#D97706", bg: "#FEF3C7" },
    { num: "3", title: "ممنوع المسافات الفارغة", bad: "Person ID", good: "Person_ID", col: "#4F46E5", bg: "#EEF2FF" },
    { num: "4", title: "الحد الأقصى للطول", bad: "> 255 chars", good: "<= 255 حرفاً", col: "#059669", bg: "#D1FAE5" },
  ];

  const rulesGridVisible = frame >= secToFrame(cues.rules[0].enterSec, fps);

  return (
    <LessonSceneShell
      mood="warning_pitfall"
      sectionTitle="القواعد الأربع لتسمية الكائنات"
      sceneNum={3}
      from={from}
      duration={duration}
      audioFile="audio/scene3.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="tick" at={secToFrame(cues.rules[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.rules[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.rules[2].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.rules[3].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.englishTipCallout.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="قواعد التسمية الإلزامية"
              title="كيف نسمي قاعدة البيانات والجدول والعمود؟"
              subtitle="التزم بهذه القواعد الأربع حتى لا يرفض SQL Server تنفيذ الكود."
            />
          </div>
          <AnimatedSticker
            name="warning"
            size={46}
            delay={secToFrame(cues.stickerWarning.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        <Scene03NamingIntroBeat frame={frame} fps={fps} endSec={cues.beatNamingIntro.endSec} />

        {rulesGridVisible && (
          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, fontFamily: FONT_AR }}>
            {rules.map((r, idx) => {
              const st = ruleStates[idx];
              return (
                <div
                  key={r.num}
                  style={{
                    opacity: st.isEntered ? st.opacity : 0.25,
                    transform: st.isEntered
                      ? `translateY(${st.translateY.toFixed(2)}px) scale(${st.scale.toFixed(4)})`
                      : "scale(0.95)",
                  }}
                >
                  <SurfaceCard
                    padding="9px 11px"
                    borderAccent={st.isActive ? r.col : `${r.col}55`}
                    bg={st.isActive ? r.bg : "#FFFFFF"}
                    style={{
                      direction: "rtl",
                      display: "flex",
                      flexDirection: "column",
                      gap: 7,
                      boxShadow: st.isActive ? `0 10px 20px -6px ${r.col}38, 0 0 0 2px ${r.col}24` : undefined,
                    }}
                  >
                    <div style={{ fontSize: 14, fontWeight: 900, color: r.col }}>
                      {r.num}. {r.title}
                    </div>
                    <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 800 }}>
                      <span style={{ color: "#DC2626", background: "#FFE4E6", padding: "3px 7px", borderRadius: 7 }}>✗ {r.bad}</span>
                      <span style={{ color: "#059669", background: "#D1FAE5", padding: "3px 7px", borderRadius: 7 }}>✓ {r.good}</span>
                    </div>
                  </SurfaceCard>
                </div>
              );
            })}
          </div>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 165, display: "flex", flexDirection: "column", gap: 9 }}>
          <Scene03RuleSpotlightBeat frame={frame} fps={fps} stage="digit" startSec={cues.beatRuleDigit.startSec} endSec={cues.beatRuleDigit.endSec} />
          <Scene03RuleSpotlightBeat frame={frame} fps={fps} stage="reserved" startSec={cues.beatRuleReserved.startSec} endSec={cues.beatRuleReserved.endSec} />
          <Scene03RuleSpotlightBeat frame={frame} fps={fps} stage="space" startSec={cues.beatRuleSpace.startSec} endSec={cues.beatRuleSpace.endSec} />
          <Scene03RuleSpotlightBeat frame={frame} fps={fps} stage="length" startSec={cues.beatRuleLen.startSec} endSec={cues.beatRuleLen.endSec} />

          <CueCalloutBanner
            state={tipCalloutState}
            icon="🌐"
            title="نصيحة ذهبية: سمِّ دائماً بالإنجليزية لتجنب أخطاء التاء المربوطة والهاء (هـ/ة) والهمزات!"
            accent="#059669"
            bg="#D1FAE5"
          />

          <div style={{ position: "relative", flex: 1, minHeight: 120 }}>
            <Scene03ArabicPitfallBeat
              frame={frame}
              fps={fps}
              startSec={cues.englishTipCallout.enterSec}
              endSec={sceneEndSec}
            />
          </div>
        </div>
      </div>
    </LessonSceneShell>
  );
};

// =========================================================================
// SCENE 04: SQL SERVER NUMERIC & DATE DATA TYPES
// =========================================================================
const Scene04NumericDateTypes = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene4.elements;
  const sceneEndSec = Math.max(10, duration / fps - 0.35);

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 18, scaleFrom: 0.96, staggerExit: 3 });
  const rowStates = getGroupCueStates(frame, fps, duration, cues.dataTypes, {
    dimOpacity: 0.42,
    activeScale: 1.02,
    distance: 15,
    scaleFrom: 0.94,
  });

  const rows = [
    { type: "BIT", ex: "0 / 1 (1 bit)", use: "الحالة (أعزب/متزوج) — حذارِ هدر BIGINT (8B)!", col: "#DC2626", bg: "#FFE4E6" },
    { type: "INT", ex: "240001", use: "القياسي لأكواد الطلاب والموظفين والعمر", col: "#4F46E5", bg: "#EEF2FF" },
    { type: "BIGINT", ex: "30101011234567", use: "الرقم القومي (14 رقماً) والباركود الضخم", col: "#0284C7", bg: "#E0F2FE" },
    { type: "DECIMAL / MONEY", ex: "91.50 / 3.14", use: "المعدل، الأسعار، الرواتب (INT يرفض 91.5!)", col: "#059669", bg: "#D1FAE5" },
    { type: "DATE / DATETIME2", ex: "2026-12-01", use: "التاريخ DATE، الوقت TIME، والأدق DATETIME2", col: "#7C3AED", bg: "#EDE9FE" },
  ];

  return (
    <LessonSceneShell
      mood="concept_thinking"
      sectionTitle="أنواع البيانات الرقمية والتاريخ"
      sceneNum={4}
      from={from}
      duration={duration}
      audioFile="audio/scene4.wav"
      enterSfx="swoosh_in"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.dataTypes[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.dataTypes[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.dataTypes[2].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.dataTypes[3].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.dataTypes[4].enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="استنتاج Data Types في الفاينال"
              title="أنواع الأرقام الصحيحة والعشرية والتواريخ"
              subtitle="في الامتحان لا تُكتب الأنواع — استنتجها من قيم الجدول بدقة."
            />
          </div>
          <AnimatedSticker
            name="bar_chart"
            size={46}
            delay={secToFrame(cues.stickerBarChart.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        <Scene04InferIntroBeat frame={frame} fps={fps} endSec={cues.beatInferIntro.endSec} />

        {rows.map((row, idx) => {
          const st = rowStates[idx];
          if (!st.isEntered) return null;
          return (
            <CueMotionBox key={row.type} state={st}>
              <SurfaceCard
                padding="7px 11px"
                borderAccent={st.isActive ? row.col : `${row.col}55`}
                bg={st.isActive ? row.bg : "#FFFFFF"}
                style={{
                  direction: "rtl",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 8,
                  boxShadow: st.isActive ? `0 8px 18px -6px ${row.col}38, 0 0 0 2px ${row.col}22` : undefined,
                }}
              >
                <div style={{ fontFamily: FONT_AR, flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 1 }}>
                    <Ltr accent={row.col}>{row.type}</Ltr>
                    <span dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11, color: LIGHT_THEME.textSecondary }}>{row.ex}</span>
                  </div>
                  <div style={{ fontSize: 12.2, fontWeight: 700, color: LIGHT_THEME.textPrimary }}>{row.use}</div>
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}

        <div style={{ position: "relative", flex: 1, minHeight: 150 }}>
          <Scene04TypeSpotlightBeat frame={frame} fps={fps} stage="bit" startSec={cues.beatBitWaste.startSec} endSec={cues.beatBitWaste.endSec} />
          <Scene04TypeSpotlightBeat frame={frame} fps={fps} stage="int_bigint" startSec={cues.beatIntBigint.startSec} endSec={cues.beatIntBigint.endSec} />
          <Scene04TypeSpotlightBeat frame={frame} fps={fps} stage="decimal" startSec={cues.beatDecimalReject.startSec} endSec={cues.beatDecimalReject.endSec} />
          <Scene04TypeSpotlightBeat frame={frame} fps={fps} stage="datetime" startSec={cues.dataTypes[4].enterSec - 0.08} endSec={sceneEndSec} />
        </div>
      </div>
    </LessonSceneShell>
  );
};

// =========================================================================
// SCENE 05: ARABIC NVARCHAR + BUS ANALOGY + 4 EXAM TRAPS
// =========================================================================
const Scene05ArabicBusTraps = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene5.elements;
  const sceneEndSec = Math.max(10, duration / fps - 0.35);

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 18, scaleFrom: 0.96, staggerExit: 3 });
  const busState = getCueElementState(frame, fps, duration, cues.busCard, { distance: 18, scaleFrom: 0.94 });
  const trapStates = getGroupCueStates(frame, fps, duration, cues.traps, {
    dimOpacity: 0.42,
    activeScale: 1.02,
    distance: 15,
    scaleFrom: 0.94,
  });

  const charActive = getHighlightStrength(frame, fps, cues.busCard.charHighlights) >= 0.4;
  const varcharActive = getHighlightStrength(frame, fps, cues.busCard.varcharHighlights) >= 0.4;

  const traps = [
    { badge: "NVARCHAR", desc: "يحمي الأسماء العربية من التحول إلى ????", col: "#4F46E5", bg: "#EEF2FF" },
    { badge: "BirthDate → DATE", desc: "نختار DATE لا VARCHAR لنحسب العمر حسابياً", col: "#0284C7", bg: "#E0F2FE" },
    { badge: "Salary + Student_ID", desc: "Salary للجمع، و ID كـ INT للزيادة التلقائية +1", col: "#059669", bg: "#D1FAE5" },
  ];

  return (
    <LessonSceneShell
      mood="aha_surprised"
      sectionTitle="تريكات الفاينال وأتوبيس النصوص"
      sceneNum={5}
      from={from}
      duration={duration}
      audioFile="audio/scene5.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.busCard.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.traps[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.traps[2].enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="تريكات الفاينال الأربع"
              title="CHAR(50) مقابل VARCHAR(50) ودعم العربية NVARCHAR"
              subtitle="تشبيه أتوبيس الكمسري: حجز ثابت 50 مقعداً مقابل حجز مرن على قدر الحروف."
            />
          </div>
          <AnimatedSticker
            name="lightbulb"
            size={46}
            delay={secToFrame(cues.stickerLightbulb.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        <Scene05ArabicUnicodeBeat
          frame={frame}
          fps={fps}
          endSec={cues.beatArabicUnicode.endSec}
          unicodeSec={cues.beatArabicUnicode.unicodeSec}
          qmarkSec={cues.beatArabicUnicode.qmarkSec}
        />

        {busState.isEntered && (
          <CueMotionBox state={busState}>
            <SurfaceCard borderAccent="#0284C755" bg="#FFFFFF" padding="10px 12px">
              <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 8, fontFamily: FONT_AR }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                    padding: "4px 6px",
                    borderRadius: 10,
                    background: charActive ? "#FFE4E6" : "transparent",
                  }}
                >
                  <Ltr accent="#DC2626">CHAR(50) — ثابت</Ltr>
                  <svg viewBox="0 0 280 34" style={{ width: 290, height: 34 }}>
                    <rect x="2" y="4" width="276" height="26" rx="7" fill="#FFE4E6" stroke="#DC2626" strokeWidth={charActive ? "2.6" : "2"} />
                    <rect x="6" y="8" width="44" height="18" rx="4" fill="#DC2626" />
                    <rect x="54" y="8" width="220" height="18" rx="4" fill="#FCA5A5" opacity="0.65" />
                    <text x="160" y="21" textAnchor="middle" fontSize="10" fontWeight="900" fill="#7F1D1D">4 أحرف + 46 مقعداً محجوزاً مهدراً</text>
                  </svg>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                    padding: "4px 6px",
                    borderRadius: 10,
                    background: varcharActive ? "#D1FAE5" : "transparent",
                  }}
                >
                  <Ltr accent="#059669">VARCHAR(50) — مرن</Ltr>
                  <svg viewBox="0 0 280 34" style={{ width: 290, height: 34 }}>
                    <rect x="2" y="4" width="276" height="26" rx="7" fill="#D1FAE5" stroke="#059669" strokeWidth={varcharActive ? "2.6" : "2"} />
                    <rect x="6" y="8" width="52" height="18" rx="4" fill="#059669" />
                    <text x="32" y="20" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#FFF">4 فقط</text>
                    <text x="165" y="21" textAnchor="middle" fontSize="10" fontWeight="900" fill="#065F46">يحجز قدر الحروف ويوفر المساحة ✓</text>
                  </svg>
                </div>
              </div>
            </SurfaceCard>
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 165, display: "flex", flexDirection: "column", gap: 7 }}>
          <Scene05BusSeatsBeat frame={frame} fps={fps} startSec={cues.beatBusSeats.startSec} endSec={cues.beatBusSeats.endSec} />

          {traps.map((t, idx) => {
            const st = trapStates[idx];
            if (!st.isEntered) return null;
            return (
              <CueMotionBox key={t.badge} state={st}>
                <SurfaceCard
                  padding="8px 12px"
                  borderAccent={st.isActive ? t.col : `${t.col}55`}
                  bg={st.isActive ? t.bg : "#FFFFFF"}
                  style={{
                    direction: "rtl",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 8,
                    boxShadow: st.isActive ? `0 8px 18px -6px ${t.col}38` : undefined,
                  }}
                >
                  <Ltr accent={t.col}>{t.badge}</Ltr>
                  <span style={{ fontFamily: FONT_AR, fontSize: 12.6, fontWeight: 800, color: LIGHT_THEME.textPrimary }}>{t.desc}</span>
                </SurfaceCard>
              </CueMotionBox>
            );
          })}

          <div style={{ position: "relative", flex: 1, minHeight: 130 }}>
            <Scene05TrapsSummaryBeat
              frame={frame}
              fps={fps}
              startSec={cues.traps[2].enterSec}
              endSec={sceneEndSec}
            />
          </div>
        </div>
      </div>
    </LessonSceneShell>
  );
};

// =========================================================================
// SCENE 06: CREATE / DROP / BACKUP DATABASE (Ex1–Ex3)
// =========================================================================
const Scene06DbCommandsLive = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene6.elements;
  const sceneEndSec = Math.max(10, duration / fps - 0.35);

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 18, scaleFrom: 0.96, staggerExit: 3 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 16, scaleFrom: 0.95 });
  const outputState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 14, scaleFrom: 0.96 });

  const createHi = getHighlightStrength(frame, fps, cues.codePanel.createHighlights) >= 0.4;
  const dropHi = getHighlightStrength(frame, fps, cues.codePanel.dropHighlights) >= 0.4;
  const fullHi = getHighlightStrength(frame, fps, cues.codePanel.backupFullHighlights) >= 0.4;
  const diffHi = getHighlightStrength(frame, fps, cues.codePanel.backupDiffHighlights) >= 0.4;
  const activeLine = diffHi ? 6 : fullHi ? 5 : dropHi ? 3 : createHi ? 1 : -1;

  const codeLines = [
    [{ t: "-- Ex1: Create Database (Final Exam: Hyper1)", c: S.comment }],
    [{ t: "CREATE DATABASE ", c: S.keyword, b: true }, { t: "Hyper1;", c: S.func }],
    [{ t: "-- Ex2: Drop Database permanently", c: S.comment }],
    [{ t: "DROP DATABASE ", c: S.danger, b: true }, { t: "Hyper1;", c: S.func }],
    [{ t: "-- Ex3: Full & Differential Backup", c: S.comment }],
    [{ t: "BACKUP DATABASE ", c: S.keyword, b: true }, { t: "testDB ", c: S.func }, { t: "TO DISK ", c: S.keyword }, { t: "= ", c: S.plain }, { t: "'D:\\backups\\testDB.bak';", c: S.string }],
    [{ t: "BACKUP DATABASE ", c: S.keyword, b: true }, { t: "testDB ", c: S.func }, { t: "TO DISK ", c: S.keyword }, { t: "= ", c: S.plain }, { t: "'D:\\...\\testDB.bak' ", c: S.string }, { t: "WITH DIFFERENTIAL;", c: S.param, b: true }],
  ];

  const allOutputRows = [
    { t: "> CREATE DATABASE Hyper1 -> Command(s) completed successfully.", c: "#34D399", b: true, enterSec: cues.outputPanel.row1Sec },
    { t: "> DROP DATABASE Hyper1 -> Database deleted from server.", c: "#FB7185", enterSec: cues.outputPanel.row2Sec },
    { t: "> BACKUP WITH DIFFERENTIAL -> Changed extents saved only!", c: "#38BDF8", b: true, enterSec: cues.outputPanel.row3Sec },
  ];
  const visibleOutputRows = allOutputRows.filter((r) => frame >= secToFrame(r.enterSec, fps));

  return (
    <LessonSceneShell
      mood="aha_surprised"
      sectionTitle="إنشاء وحذف ونسخ قواعد البيانات"
      sceneNum={6}
      from={from}
      duration={duration}
      audioFile="audio/scene6.wav"
      enterSfx="swoosh_in"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.outputPanel.row1Sec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.outputPanel.row3Sec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="الأمثلة العملية Ex1 – Ex3"
              title="أوامر CREATE و DROP و BACKUP DATABASE"
              subtitle="النسخ الكامل مقابل التفاضلي (WITH DIFFERENTIAL) لتسريع الحفظ."
            />
          </div>
          <AnimatedSticker
            name="optical_disk"
            size={46}
            delay={secToFrame(cues.stickerDisk.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        <Scene06DdlStartBeat frame={frame} fps={fps} endSec={cues.beatDdlStart.endSec} />

        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="database_commands.sql"
              languageBadge="SQL SERVER · DDL"
              lines={codeLines}
              charsPerFrame={2.8}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#4F46E5"
              fontSize={11.8}
            />
          </CueMotionBox>
        )}

        {outputState.isEntered && (
          <CueMotionBox state={outputState}>
            <LiveOutputPanel
              title="SSMS MESSAGES"
              badge="Ex1–Ex3"
              accent="#059669"
              rows={visibleOutputRows}
              fontSize={11.8}
            />
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 145 }}>
          <Scene06DbCommandVisualBeat frame={frame} fps={fps} stage="create" startSec={cues.beatCreateDb.startSec} endSec={cues.beatCreateDb.endSec} />
          <Scene06DbCommandVisualBeat frame={frame} fps={fps} stage="drop" startSec={cues.beatDropDb.startSec} endSec={cues.beatDropDb.endSec} />
          <Scene06DbCommandVisualBeat frame={frame} fps={fps} stage="backup" startSec={24.14} endSec={sceneEndSec} />
        </div>
      </div>
    </LessonSceneShell>
  );
};

// =========================================================================
// SCENE 07: CREATE TABLE & COPY WITH AS SELECT (Ex4–Ex6)
// =========================================================================
const Scene07CreateCopyTable = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene7.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 18, scaleFrom: 0.96, staggerExit: 3 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 16, scaleFrom: 0.95 });
  const flowState = getCueElementState(frame, fps, duration, cues.flowDiagram, { distance: 16, scaleFrom: 0.95, staggerExit: 0 });

  const headerHi = getHighlightStrength(frame, fps, cues.codePanel.headerWindows) >= 0.4;
  const notNullHi = getHighlightStrength(frame, fps, cues.codePanel.notNullWindows) >= 0.4;
  const ageHi = getHighlightStrength(frame, fps, cues.codePanel.ageWindows) >= 0.4;
  const copyHi = getHighlightStrength(frame, fps, cues.codePanel.copyWindows) >= 0.4;
  const activeLine = copyHi ? 8 : ageHi ? 5 : notNullHi ? 2 : headerHi ? 1 : -1;
  const forwardFlowActive = getHighlightStrength(frame, fps, cues.flowDiagram.forwardFlowWindows) >= 0.4;

  const createCode = [
    [{ t: "-- Ex4 & Ex5: CREATE TABLE with NOT NULL", c: S.comment }],
    [{ t: "CREATE TABLE ", c: S.keyword, b: true }, { t: "Persons (", c: S.func }],
    [{ t: "  PersonID ", c: S.plain }, { t: "int ", c: S.param }, { t: "NOT NULL,", c: S.danger, b: true }],
    [{ t: "  LastName ", c: S.plain }, { t: "varchar(255) ", c: S.param }, { t: "NOT NULL,", c: S.danger, b: true }],
    [{ t: "  FirstName ", c: S.plain }, { t: "varchar(255) ", c: S.param }, { t: "NOT NULL,", c: S.danger, b: true }],
    [{ t: "  Age ", c: S.plain }, { t: "int", c: S.param }, { t: "  -- Optional", c: S.comment }],
    [{ t: ");", c: S.plain }],
    [{ t: "-- Ex6: Copy columns & data into a new table", c: S.comment }],
    [{ t: "CREATE TABLE ", c: S.keyword, b: true }, { t: "TestTable ", c: S.func }, { t: "AS", c: S.keyword, b: true }],
    [{ t: "SELECT ", c: S.keyword }, { t: "customername, contactname ", c: S.plain }, { t: "FROM ", c: S.keyword }, { t: "customers;", c: S.func }],
  ];

  return (
    <LessonSceneShell
      mood="concept_thinking"
      sectionTitle="إنشاء الجداول ونسخها AS SELECT"
      sceneNum={7}
      from={from}
      duration={duration}
      audioFile="audio/scene7.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.flowDiagram.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="الأمثلة العملية Ex4 – Ex6"
              title="بناء جدول Persons ونسخ جدول جديد بـ AS SELECT"
              subtitle="الترتيب الثابت: اسم العمود → نوع البيانات → القيد، مع فاصلة بين الأعمدة."
            />
          </div>
          <AnimatedSticker
            name="writing_hand"
            size={46}
            delay={secToFrame(cues.stickerWriting.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        <Scene07TableIntroBeat frame={frame} fps={fps} endSec={cues.beatTableIntro.endSec} />

        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="create_and_copy_table.sql"
              languageBadge="Ex4 – Ex6"
              lines={createCode}
              charsPerFrame={3.0}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#0284C7"
              fontSize={11.8}
            />
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 195 }}>
          <Scene07SyntaxFormulaBeat
            frame={frame}
            fps={fps}
            startSec={cues.beatSyntaxFormula.startSec}
            endSec={cues.beatSyntaxFormula.endSec}
            nameSec={cues.beatSyntaxFormula.nameSec}
            typeSec={cues.beatSyntaxFormula.typeSec}
            constraintSec={cues.beatSyntaxFormula.constraintSec}
            commaSec={cues.beatSyntaxFormula.commaSec}
            semiSec={cues.beatSyntaxFormula.semiSec}
          />
          <Scene07NotNullPersonsBeat
            frame={frame}
            fps={fps}
            startSec={cues.beatNotNullPersons.startSec}
            endSec={cues.beatNotNullPersons.endSec}
            notNullSec={cues.beatNotNullPersons.notNullSec}
          />

          {flowState.isEntered && (
            <CueMotionBox state={flowState}>
              <AnimatedFlowDiagram
                leftNode={{ icon: "📋", title: "customers", subtitle: "الجدول الأصلي", color: "#4F46E5" }}
                rightNode={{ icon: "🆕", title: "TestTable", subtitle: "الأعمدة + الصفوف", color: "#059669" }}
                forwardLabel="CREATE TABLE ... AS SELECT"
                returnLabel="COPIED SCHEMA + ROWS"
                activeStage={forwardFlowActive ? 2 : 1}
                activeFlow={forwardFlowActive ? "forward" : "both"}
                forwardColor="#4F46E5"
                returnColor="#059669"
              />
            </CueMotionBox>
          )}
        </div>
      </div>
    </LessonSceneShell>
  );
};

// =========================================================================
// SCENE 08: DROP vs TRUNCATE vs DELETE (ERRATUM FIX)
// =========================================================================
const Scene08DropTruncateDelete = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene8.elements;
  const sceneEndSec = Math.max(10, duration / fps - 0.35);

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 18, scaleFrom: 0.96, staggerExit: 3 });
  const opStates = getGroupCueStates(frame, fps, duration, cues.ops, {
    dimOpacity: 0.42,
    activeScale: 1.025,
    distance: 16,
    scaleFrom: 0.94,
  });
  const erratumState = getCueElementState(frame, fps, duration, cues.erratumCallout, { distance: 16, scaleFrom: 0.95, staggerExit: 0 });

  const ops = [
    { cmd: "DROP TABLE Shippers;", kind: "DDL · هدم كامل", desc: "يحذف الهيكل والأعمدة والبيانات نهائياً من القاعدة.", col: "#DC2626", bg: "#FFE4E6" },
    { cmd: "TRUNCATE TABLE Shippers;", kind: "DDL · تصفير سريع", desc: "يمسح الصفوف دفعة واحدة بدون تسجيل كل صف، ويُبقي الهيكل.", col: "#D97706", bg: "#FEF3C7" },
    { cmd: "DELETE FROM Customers WHERE ...;", kind: "DML · حذف انتقائي", desc: "يحذف صفوفاً محددة فقط بشرط WHERE دون هدم الجدول.", col: "#059669", bg: "#D1FAE5" },
  ];

  return (
    <LessonSceneShell
      mood="warning_pitfall"
      sectionTitle="DROP vs TRUNCATE vs DELETE"
      sceneNum={8}
      from={from}
      duration={duration}
      audioFile="audio/scene8.wav"
      enterSfx="swoosh_in"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.ops[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.ops[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="alert" at={secToFrame(cues.erratumCallout.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.ops[2].enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="أهم مقارنة + تصحيح خطأ كراسة الطالب"
              title="الفرق بين DROP و TRUNCATE و DELETE"
              subtitle="ميز بدقة بين أوامر DDL التي تمس الهيكل وأمر DML المخصص للصفوف."
            />
          </div>
          <AnimatedSticker
            name="exclamation"
            size={46}
            delay={secToFrame(cues.stickerExclamation.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <Scene08CompareHookBeat frame={frame} fps={fps} endSec={cues.beatCompareHook.endSec} />

        {ops.map((op, idx) => {
          const st = opStates[idx];
          if (!st.isEntered) return null;
          return (
            <CueMotionBox key={op.cmd} state={st}>
              <SurfaceCard
                padding="9px 12px"
                borderAccent={st.isActive ? op.col : `${op.col}55`}
                bg={st.isActive ? op.bg : "#FFFFFF"}
                style={{
                  direction: "rtl",
                  fontFamily: FONT_AR,
                  boxShadow: st.isActive ? `0 8px 18px -6px ${op.col}38, 0 0 0 2px ${op.col}22` : undefined,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                  <Ltr accent={op.col}>{op.cmd}</Ltr>
                  <span style={{ fontSize: 11.8, fontWeight: 900, color: op.col }}>{op.kind}</span>
                </div>
                <div style={{ fontSize: 12.8, fontWeight: 700, color: LIGHT_THEME.textPrimary }}>{op.desc}</div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}

        <CueCalloutBanner
          state={erratumState}
          icon="🚨"
          title="تصحيح خطأ شائع في الكراسة: أمر TRUNCATE لا يقبل جملة WHERE نهائياً — WHERE تخص DELETE فقط!"
          accent="#DC2626"
          bg="#FFE4E6"
        />

        <div style={{ position: "relative", flex: 1, minHeight: 150 }}>
          <Scene08TableImpactBeat frame={frame} fps={fps} stage="drop" startSec={cues.beatImpactDrop.startSec} endSec={cues.beatImpactDrop.endSec} />
          <Scene08TableImpactBeat frame={frame} fps={fps} stage="truncate" startSec={cues.beatImpactTruncate.startSec} endSec={cues.beatImpactTruncate.endSec} />
          <Scene08TableImpactBeat frame={frame} fps={fps} stage="erratum" startSec={cues.beatImpactErratum.startSec} endSec={cues.beatImpactErratum.endSec} />
          <Scene08TableImpactBeat frame={frame} fps={fps} stage="delete" startSec={cues.ops[2].enterSec - 0.06} endSec={sceneEndSec} />
        </div>
      </div>
    </LessonSceneShell>
  );
};

// =========================================================================
// SCENE 09: ALTER TABLE (4 OPERATIONS + DIALECTS)
// =========================================================================
const Scene09AlterTableOps = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene9.elements;
  const sceneEndSec = Math.max(10, duration / fps - 0.35);

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 18, scaleFrom: 0.96, staggerExit: 3 });
  const opStates = getGroupCueStates(frame, fps, duration, cues.alterOps, {
    dimOpacity: 0.42,
    activeScale: 1.02,
    distance: 15,
    scaleFrom: 0.94,
  });

  const ops = [
    { t: "1. إضافة عمود (Ex8)", code: "ALTER TABLE Customers ADD Email varchar(255);", col: "#059669", bg: "#D1FAE5" },
    { t: "2. حذف عمود (Ex9 — بدون نوع!)", code: "ALTER TABLE Customers DROP COLUMN Email;", col: "#DC2626", bg: "#FFE4E6" },
    { t: "3. إعادة تسمية عمود", code: "ALTER TABLE t RENAME COLUMN old_name TO new_name;", col: "#4F46E5", bg: "#EEF2FF" },
    { t: "4. تعديل نوع عمود (SQL Server vs MySQL)", code: "SQL Server: ALTER COLUMN col type | MySQL/Oracle: MODIFY COLUMN", col: "#0284C7", bg: "#E0F2FE" },
  ];

  return (
    <LessonSceneShell
      mood="concept_thinking"
      sectionTitle="تعديل هيكل الجدول ALTER TABLE"
      sceneNum={9}
      from={from}
      duration={duration}
      audioFile="audio/scene9.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="tick" at={secToFrame(cues.alterOps[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.alterOps[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.alterOps[2].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.alterOps[3].enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="العمليات الأربع على الجداول القائمة"
              title="أمر ALTER TABLE وإضافة وحذف وتعديل الأعمدة"
              subtitle="انتبه لعدم كتابة نوع البيانات عند الحذف، ولفارق ALTER COLUMN في SQL Server."
            />
          </div>
          <AnimatedSticker
            name="pencil"
            size={46}
            delay={secToFrame(cues.stickerPencil.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <Scene09AlterIntroBeat frame={frame} fps={fps} endSec={cues.beatAlterIntro.endSec} />

        {ops.map((op, idx) => {
          const st = opStates[idx];
          if (!st.isEntered) return null;
          return (
            <CueMotionBox key={op.t} state={st}>
              <SurfaceCard
                padding="8px 11px"
                borderAccent={st.isActive ? op.col : `${op.col}55`}
                bg={st.isActive ? op.bg : "#FFFFFF"}
                style={{
                  direction: "rtl",
                  fontFamily: FONT_AR,
                  boxShadow: st.isActive ? `0 8px 18px -6px ${op.col}38, 0 0 0 2px ${op.col}22` : undefined,
                }}
              >
                <div style={{ fontSize: 13.5, fontWeight: 900, color: op.col, marginBottom: 4 }}>{op.t}</div>
                <div
                  dir="ltr"
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 11.2,
                    fontWeight: 700,
                    color: "#0F172A",
                    background: "#F8FAFC",
                    border: `1px solid ${op.col}33`,
                    borderRadius: 8,
                    padding: "4px 8px",
                  }}
                >
                  {op.code}
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}

        <div style={{ position: "relative", flex: 1, minHeight: 150 }}>
          <Scene09SchemaMutationBeat frame={frame} fps={fps} stage="add" startSec={cues.beatAlterAdd.startSec} endSec={cues.beatAlterAdd.endSec} />
          <Scene09SchemaMutationBeat frame={frame} fps={fps} stage="drop" startSec={cues.beatAlterDrop.startSec} endSec={cues.beatAlterDrop.endSec} />
          <Scene09SchemaMutationBeat frame={frame} fps={fps} stage="rename" startSec={cues.beatAlterRename.startSec} endSec={cues.beatAlterRename.endSec} />
          <Scene09SchemaMutationBeat frame={frame} fps={fps} stage="modify" startSec={cues.alterOps[3].enterSec - 0.06} endSec={sceneEndSec} />
        </div>
      </div>
    </LessonSceneShell>
  );
};

// =========================================================================
// SCENE 10: CONSTRAINTS INTRO + NOT NULL & UNIQUE (Ex10–Ex14)
// =========================================================================
const Scene10NotNullUnique = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene10.elements;
  const sceneEndSec = Math.max(10, duration / fps - 0.35);

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 18, scaleFrom: 0.96, staggerExit: 3 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 16, scaleFrom: 0.95 });
  const outputState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 14, scaleFrom: 0.96 });

  const nnHi = getHighlightStrength(frame, fps, cues.codePanel.notNullWindows) >= 0.4;
  const altHi = getHighlightStrength(frame, fps, cues.codePanel.alterWindows) >= 0.4;
  const uqHi = getHighlightStrength(frame, fps, cues.codePanel.uniqueWindows) >= 0.4;
  const dropHi = getHighlightStrength(frame, fps, cues.codePanel.dropIndexWindows) >= 0.4;
  const activeLine = dropHi ? 5 : uqHi ? 4 : altHi ? 2 : nnHi ? 1 : -1;

  const codeLines = [
    [{ t: "-- Ex10 & Ex11: NOT NULL (Create & Alter)", c: S.comment }],
    [{ t: "ID ", c: S.plain }, { t: "int ", c: S.param }, { t: "NOT NULL", c: S.danger, b: true }, { t: ";", c: S.plain }],
    [{ t: "ALTER TABLE ", c: S.keyword }, { t: "Persons ", c: S.func }, { t: "ALTER COLUMN ", c: S.keyword }, { t: "Age int ", c: S.param }, { t: "NOT NULL;", c: S.danger, b: true }],
    [{ t: "-- Ex12–Ex14: UNIQUE & DROP INDEX", c: S.comment }],
    [{ t: "CONSTRAINT ", c: S.keyword }, { t: "UC_Person ", c: S.func }, { t: "UNIQUE ", c: S.param, b: true }, { t: "(ID, LastName);", c: S.plain }],
    [{ t: "ALTER TABLE ", c: S.keyword }, { t: "Persons ", c: S.func }, { t: "DROP INDEX ", c: S.danger, b: true }, { t: "UC_Person;", c: S.plain }],
  ];

  const allOutputRows = [
    { t: "> INSERT NULL into NOT NULL column -> ERROR: Cannot insert NULL!", c: "#FB7185", b: true, enterSec: cues.outputPanel.row1Sec },
    { t: "> INSERT duplicate Phone -> ERROR: Violation of UNIQUE KEY!", c: "#FBBF24", b: true, enterSec: cues.outputPanel.row2Sec },
    { t: "> Note: Multiple UNIQUE allowed, only ONE Primary Key!", c: "#34D399", enterSec: cues.outputPanel.row3Sec },
  ];
  const visibleOutputRows = allOutputRows.filter((r) => frame >= secToFrame(r.enterSec, fps));

  return (
    <LessonSceneShell
      mood="aha_surprised"
      sectionTitle="القيود: NOT NULL و UNIQUE"
      sceneNum={10}
      from={from}
      duration={duration}
      audioFile="audio/scene10.wav"
      enterSfx="swoosh_in"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="alert" at={secToFrame(cues.outputPanel.row1Sec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.outputPanel.row3Sec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="قيود سلامة البيانات (Ex10 – Ex14)"
              title="قيد الإلزام NOT NULL وقيد التفرد UNIQUE"
              subtitle="القيود تُكتب ثالثاً بعد الاسم والنوع — عدة UNIQUE مسموحة في الجدول الواحد."
            />
          </div>
          <AnimatedSticker
            name="locked"
            size={46}
            delay={secToFrame(cues.stickerLocked.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        <Scene10ConstraintsPlacementBeat
          frame={frame}
          fps={fps}
          endSec={cues.beatConstraintPlacement.endSec}
          orderSec={cues.beatConstraintPlacement.orderSec}
          alterSec={cues.beatConstraintPlacement.alterSec}
          levelSec={cues.beatConstraintPlacement.levelSec}
        />

        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="not_null_unique.sql"
              languageBadge="Ex10 – Ex14"
              lines={codeLines}
              charsPerFrame={2.8}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#4F46E5"
              fontSize={12}
            />
          </CueMotionBox>
        )}

        {outputState.isEntered && (
          <CueMotionBox state={outputState}>
            <LiveOutputPanel
              title="CONSTRAINT ENFORCEMENT"
              badge="VALIDATION"
              accent="#DC2626"
              rows={visibleOutputRows}
              fontSize={11.8}
            />
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 145 }}>
          <Scene10ValidationVisualBeat frame={frame} fps={fps} stage="not_null" startSec={cues.beatNotNullForm.startSec} endSec={cues.beatNotNullForm.endSec} />
          <Scene10ValidationVisualBeat frame={frame} fps={fps} stage="unique" startSec={27.06} endSec={sceneEndSec} />
        </div>
      </div>
    </LessonSceneShell>
  );
};

// =========================================================================
// SCENE 11: PRIMARY KEY — INLINE, TABLE-LEVEL & COMPOSITE (Ex15–Ex19)
// =========================================================================
const Scene11PrimaryKeyComposite = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene11.elements;
  const sceneEndSec = Math.max(10, duration / fps - 0.35);

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 18, scaleFrom: 0.96, staggerExit: 3 });
  const methodStates = getGroupCueStates(frame, fps, duration, cues.methods, {
    dimOpacity: 0.42,
    activeScale: 1.025,
    distance: 16,
    scaleFrom: 0.94,
  });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 16, scaleFrom: 0.95 });

  const compHi = getHighlightStrength(frame, fps, cues.codePanel.compositeWindows) >= 0.4;
  const altHi = getHighlightStrength(frame, fps, cues.codePanel.alterWindows) >= 0.4;
  const activeLine = altHi ? 6 : compHi ? 3 : -1;

  const compositeCode = [
    [{ t: "-- Ex16: Composite Primary Key (2 columns)", c: S.comment }],
    [{ t: "CREATE TABLE ", c: S.keyword, b: true }, { t: "Persons (", c: S.func }],
    [{ t: "  ID ", c: S.plain }, { t: "int NOT NULL,", c: S.param }, { t: " LastName ", c: S.plain }, { t: "varchar(255) NOT NULL,", c: S.param }],
    [{ t: "  CONSTRAINT ", c: S.keyword, b: true }, { t: "PK_Person ", c: S.func }, { t: "PRIMARY KEY ", c: S.param, b: true }, { t: "(ID, LastName)", c: S.plain }],
    [{ t: ");", c: S.plain }],
    [{ t: "-- Ex17–Ex19: Add / Drop PK via ALTER TABLE", c: S.comment }],
    [{ t: "ALTER TABLE ", c: S.keyword }, { t: "Persons ", c: S.func }, { t: "DROP CONSTRAINT ", c: S.danger, b: true }, { t: "PK_Person;", c: S.plain }],
  ];

  const methods = [
    {
      badge: "Method 1 · Inline",
      title: "على نفس سطر العمود",
      accent: "#0284C7",
      bg: "#E0F2FE",
      items: [<Ltr accent="#0284C7">ID int PRIMARY KEY</Ltr>, "لا يحتاج تكرار NOT NULL."],
    },
    {
      badge: "Method 2 · Ex15",
      title: "في سطر مستقل بالأسفل",
      accent: "#059669",
      bg: "#D1FAE5",
      items: ["1. ID int NOT NULL (أولاً)", <Ltr accent="#059669">2. PRIMARY KEY (ID)</Ltr>],
    },
  ];

  return (
    <LessonSceneShell
      mood="concept_thinking"
      sectionTitle="المفتاح الأساسي PRIMARY KEY"
      sceneNum={11}
      from={from}
      duration={duration}
      audioFile="audio/scene11.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.methods[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.methods[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="Ex15 – Ex19 · UNIQUE + NOT NULL تلقائياً"
              title="طريقتا كتابة PRIMARY KEY والمفتاح المركب"
              subtitle="في الطريقة الثانية يجب تعريف العمود أولاً ثم تعيينه مفتاحاً أساسياً بالأسفل."
            />
          </div>
          <AnimatedSticker
            name="gold_medal"
            size={46}
            delay={secToFrame(cues.stickerMedal.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        <Scene11PkFormulaBeat
          frame={frame}
          fps={fps}
          endSec={cues.beatPkFormula.endSec}
          noRepeatSec={cues.beatPkFormula.noRepeatSec}
          methodsPreviewSec={cues.beatPkFormula.methodsPreviewSec}
        />

        <div dir="rtl" style={{ display: "flex", gap: 10, alignItems: "stretch" }}>
          {methods.map((m, idx) => {
            const st = methodStates[idx];
            return (
              <div key={m.badge} style={{ position: "relative", flex: 1, display: "flex" }}>
                {idx === 1 && (
                  <Scene11Method2SideBeat
                    frame={frame}
                    fps={fps}
                    startSec={cues.beatMethod2Side.startSec}
                    endSec={cues.beatMethod2Side.endSec}
                  />
                )}
                <CueMotionBox state={st} style={{ flex: 1 }}>
                  <SurfaceCard
                    borderAccent={st.isActive ? m.accent : `${m.accent}55`}
                    bg={m.bg}
                    padding="9px 11px"
                    style={{
                      direction: "rtl",
                      height: "100%",
                      boxShadow: st.isActive ? `0 8px 18px -6px ${m.accent}3A, 0 0 0 2px ${m.accent}22` : undefined,
                    }}
                  >
                    <CalmBadge label={m.badge} accent={m.accent} bg="#FFFFFF" style={{ marginBottom: 4, fontSize: 11.2 }} />
                    <div style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: LIGHT_THEME.textPrimary, marginBottom: 5 }}>
                      {m.title}
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                      {m.items.map((it, i) => (
                        <div key={i} style={{ fontFamily: FONT_AR, fontSize: 12, fontWeight: 700, color: LIGHT_THEME.textSecondary, background: "#FFFFFF", borderRadius: 8, padding: "4px 7px" }}>
                          {it}
                        </div>
                      ))}
                    </div>
                  </SurfaceCard>
                </CueMotionBox>
              </div>
            );
          })}
        </div>

        <div style={{ position: "relative", flex: 1, minHeight: 200, display: "flex", flexDirection: "column", gap: 8 }}>
          <Scene11StudentLeaderBeat
            frame={frame}
            fps={fps}
            startSec={cues.beatStudentLeader.startSec}
            endSec={cues.beatStudentLeader.endSec}
          />

          {codeState.isEntered && (
            <CueMotionBox state={codeState}>
              <LiveCodePanel
                filename="primary_key_composite.sql"
                languageBadge="Ex16 – Ex19"
                lines={compositeCode}
                charsPerFrame={2.8}
                startFrame={secToFrame(cues.codePanel.enterSec, fps)}
                activeLine={activeLine}
                accent="#4F46E5"
                fontSize={11.8}
              />
            </CueMotionBox>
          )}

          <div style={{ position: "relative", flex: 1, minHeight: 130 }}>
            <Scene11CompositeFooterBeat
              frame={frame}
              fps={fps}
              startSec={cues.codePanel.enterSec}
              endSec={sceneEndSec}
            />
          </div>
        </div>
      </div>
    </LessonSceneShell>
  );
};

// =========================================================================
// SCENE 12: FOREIGN KEY (PERSONS -> ORDERS, Ex20–Ex22)
// =========================================================================
const Scene12ForeignKey = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene12.elements;
  const sceneEndSec = Math.max(10, duration / fps - 0.35);

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 18, scaleFrom: 0.96, staggerExit: 3 });
  const schemaState = getCueElementState(frame, fps, duration, cues.schemaCard, { distance: 16, scaleFrom: 0.95 });
  const [parentState, childState] = getGroupCueStates(
    frame,
    fps,
    duration,
    [
      { enterSec: cues.schemaCard.enterSec, highlights: cues.schemaCard.parentHighlights },
      { enterSec: 16.14, highlights: cues.schemaCard.childHighlights },
    ],
    { dimOpacity: 0.48, activeScale: 1.02, distance: 14, scaleFrom: 0.94 }
  );
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 16, scaleFrom: 0.95 });

  const arcVisible = frame >= secToFrame(cues.schemaCard.arcEnterSec, fps);
  const fkHi = getHighlightStrength(frame, fps, cues.codePanel.createFkWindows) >= 0.4;
  const altHi = getHighlightStrength(frame, fps, cues.codePanel.alterFkWindows) >= 0.4;
  const activeLine = altHi ? 6 : fkHi ? 3 : -1;

  const fkCode = [
    [{ t: "-- Ex20: FOREIGN KEY inside Orders (Child Table)", c: S.comment }],
    [{ t: "CREATE TABLE ", c: S.keyword, b: true }, { t: "Orders (", c: S.func }],
    [{ t: "  OrderID ", c: S.plain }, { t: "int PRIMARY KEY, ", c: S.param }, { t: "OrderNumber ", c: S.plain }, { t: "int NOT NULL,", c: S.param }],
    [{ t: "  PersonID ", c: S.plain }, { t: "int ", c: S.param }, { t: "FOREIGN KEY REFERENCES ", c: S.keyword, b: true }, { t: "Persons(PersonID)", c: S.func }],
    [{ t: ");", c: S.plain }],
    [{ t: "-- Ex21 & Ex22: Add / Drop FK via ALTER TABLE", c: S.comment }],
    [{ t: "ALTER TABLE ", c: S.keyword }, { t: "Orders ", c: S.func }, { t: "ADD CONSTRAINT ", c: S.keyword }, { t: "FK_PersonOrder", c: S.plain }],
    [{ t: "  FOREIGN KEY ", c: S.param, b: true }, { t: "(PersonID) REFERENCES Persons(PersonID);", c: S.plain }],
  ];

  return (
    <LessonSceneShell
      mood="aha_surprised"
      sectionTitle="المفتاح الأجنبي FOREIGN KEY"
      sceneNum={12}
      from={from}
      duration={duration}
      audioFile="audio/scene12.wav"
      enterSfx="swoosh_in"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.schemaCard.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(16.14, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="الربط ومنع تحطيم العلاقات (Ex20 – Ex22)"
              title="الجدول المرجعي (Parent) والجدول الفرعي (Child)"
              subtitle="يرفض النظام تسجيل طلب لشخص غير موجود في جدول Persons."
            />
          </div>
          <AnimatedSticker
            name="linked_paperclips"
            size={46}
            delay={secToFrame(cues.stickerPaperclips.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        <Scene12FkIntroBeat frame={frame} fps={fps} endSec={cues.beatFkIntro.endSec} />

        <CueMotionBox state={schemaState}>
          <SurfaceCard borderAccent="#0284C755" padding="8px 11px">
            <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", gap: 10, fontFamily: FONT_MONO, fontSize: 11.4 }}>
              <CueMotionBox state={parentState} style={{ flex: 1 }}>
                <div style={{ border: `2px solid #4F46E5`, borderRadius: 10, padding: "6px 9px", background: parentState.isActive ? "#E0E7FF" : "#EEF2FF" }}>
                  <div style={{ fontWeight: 900, color: "#312E81" }}>Persons (Parent / المرجعي)</div>
                  <div style={{ fontWeight: 800, color: "#0F172A" }}><span style={{ color: "#4F46E5" }}>PK</span> PersonID | LastName</div>
                </div>
              </CueMotionBox>
              <div style={{ position: "relative", flex: 1, display: "flex" }}>
                <Scene12ChildSideBeat frame={frame} fps={fps} startSec={cues.beatChildSide.startSec} endSec={cues.beatChildSide.endSec} />
                <CueMotionBox state={childState} style={{ flex: 1 }}>
                  <div style={{ border: "2px solid #059669", borderRadius: 10, padding: "6px 9px", background: childState.isActive ? "#D1FAE5" : "#ECFDF5" }}>
                    <div style={{ fontWeight: 900, color: "#065F46" }}>Orders (Child / الفرعي)</div>
                    <div style={{ fontWeight: 800, color: "#0F172A" }}>PK OrderID | <span style={{ color: "#0284C7" }}>FK</span> PersonID</div>
                  </div>
                </CueMotionBox>
              </div>
            </div>
            {arcVisible && (
              <ConnectorArc
                x1={480}
                y1={14}
                x2={140}
                y2={14}
                curveOffset={18}
                height={38}
                color="#0284C7"
                label="REFERENCES Persons(PersonID)"
                delay={secToFrame(cues.schemaCard.arcEnterSec, fps)}
              />
            )}
          </SurfaceCard>
        </CueMotionBox>

        <div style={{ position: "relative", flex: 1, minHeight: 185, display: "flex", flexDirection: "column", gap: 8 }}>
          <Scene12ReferentialGuardBeat
            frame={frame}
            fps={fps}
            stage="roles"
            startSec={cues.beatFkRolesVisual.startSec}
            endSec={cues.beatFkRolesVisual.endSec}
          />

          {codeState.isEntered && (
            <CueMotionBox state={codeState}>
              <LiveCodePanel
                filename="foreign_key_orders.sql"
                languageBadge="Ex20 – Ex22"
                lines={fkCode}
                charsPerFrame={3.0}
                startFrame={secToFrame(cues.codePanel.enterSec, fps)}
                activeLine={activeLine}
                accent="#059669"
                fontSize={11.5}
              />
            </CueMotionBox>
          )}

          <div style={{ position: "relative", flex: 1, minHeight: 135 }}>
            <Scene12ReferentialGuardBeat
              frame={frame}
              fps={fps}
              stage="reject"
              startSec={22.5}
              endSec={sceneEndSec}
            />
          </div>
        </div>
      </div>
    </LessonSceneShell>
  );
};

// =========================================================================
// SCENE 13: CHECK & DEFAULT CONSTRAINTS (Ex23–Ex24)
// =========================================================================
const Scene13CheckDefault = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene13.elements;
  const sceneEndSec = Math.max(10, duration / fps - 0.35);

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 18, scaleFrom: 0.96, staggerExit: 3 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 16, scaleFrom: 0.95 });
  const calloutState = getCueElementState(frame, fps, duration, cues.nationalityCallout, { distance: 16, scaleFrom: 0.95, staggerExit: 0 });

  const chkAgeHi = getHighlightStrength(frame, fps, cues.codePanel.checkAgeWindows) >= 0.4;
  const chkNamHi = getHighlightStrength(frame, fps, cues.codePanel.checkNamedWindows) >= 0.4;
  const defHi = getHighlightStrength(frame, fps, cues.codePanel.defaultWindows) >= 0.4;
  const dropDefHi = getHighlightStrength(frame, fps, cues.codePanel.dropDefaultWindows) >= 0.4;
  const activeLine = dropDefHi ? 6 : defHi ? 4 : chkNamHi ? 2 : chkAgeHi ? 1 : -1;

  const codeLines = [
    [{ t: "-- Ex23: CHECK constraint (Single & Named Composite)", c: S.comment }],
    [{ t: "Age ", c: S.plain }, { t: "int ", c: S.param }, { t: "CHECK (Age >= 18),", c: S.keyword, b: true }],
    [{ t: "CONSTRAINT ", c: S.keyword }, { t: "CHK_Person ", c: S.func }, { t: "CHECK ", c: S.param, b: true }, { t: "(Age >= 18 AND City = 'Sandnes')", c: S.string }],
    [{ t: "-- Ex24: DEFAULT value (Create, Alter & Drop)", c: S.comment }],
    [{ t: "City ", c: S.plain }, { t: "varchar(255) ", c: S.param }, { t: "DEFAULT ", c: S.keyword, b: true }, { t: "'Cairo',", c: S.string }],
    [{ t: "Nationality ", c: S.plain }, { t: "nvarchar(30) ", c: S.param }, { t: "DEFAULT ", c: S.keyword, b: true }, { t: "N'مصري'", c: S.string }],
    [{ t: "ALTER TABLE ", c: S.keyword }, { t: "Persons ", c: S.func }, { t: "ALTER ", c: S.keyword }, { t: "City ", c: S.plain }, { t: "DROP DEFAULT;", c: S.danger, b: true }],
  ];

  return (
    <LessonSceneShell
      mood="concept_thinking"
      sectionTitle="قيود CHECK و DEFAULT"
      sceneNum={13}
      from={from}
      duration={duration}
      audioFile="audio/scene13.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.nationalityCallout.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="Ex23 & Ex24 · فحص الشرط والقيمة التلقائية"
              title="قيد التحقق (CHECK) والقيد الافتراضي (DEFAULT)"
              subtitle="فحص شروط الإدخال مثل العمر >= 18 وتعيين قيم تلقائية مثل 'Cairo' أو 'مصري'."
            />
          </div>
          <AnimatedSticker
            name="check_mark"
            size={46}
            delay={secToFrame(cues.stickerCheck.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        <Scene13CheckIntroBeat frame={frame} fps={fps} endSec={cues.beatCheckIntro.endSec} />

        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="check_and_default.sql"
              languageBadge="Ex23 – Ex24"
              lines={codeLines}
              charsPerFrame={3.0}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#7C3AED"
              fontSize={11.8}
            />
          </CueMotionBox>
        )}

        <CueCalloutBanner
          state={calloutState}
          icon="🇪🇬"
          title="مثال المحاضرة: وضع DEFAULT N'مصري' لعمود الجنسية يملأ الحقل تلقائياً ولا نعدله إلا للوافد."
          accent="#059669"
          bg="#D1FAE5"
        />

        <div style={{ position: "relative", flex: 1, minHeight: 145 }}>
          <Scene13CheckGateBeat frame={frame} fps={fps} startSec={cues.beatCheckGate.startSec} endSec={cues.beatCheckGate.endSec} />
          <Scene13DefaultFormBeat frame={frame} fps={fps} startSec={cues.beatDefaultForm.startSec} endSec={cues.beatDefaultForm.endSec} />
          <Scene13DefaultOpsBeat frame={frame} fps={fps} startSec={31.8} endSec={sceneEndSec} />
        </div>
      </div>
    </LessonSceneShell>
  );
};

// =========================================================================
// SCENE 14: CREATE & DROP INDEX (Ex25–Ex26)
// =========================================================================
const Scene14Indexes = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene14.elements;
  const sceneEndSec = Math.max(10, duration / fps - 0.35);

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 18, scaleFrom: 0.96, staggerExit: 3 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 16, scaleFrom: 0.95 });
  const calloutState = getCueElementState(frame, fps, duration, cues.uniqueCallout, { distance: 16, scaleFrom: 0.95, staggerExit: 0 });

  const stdHi = getHighlightStrength(frame, fps, cues.codePanel.stdIndexWindows) >= 0.4;
  const uniqHi = getHighlightStrength(frame, fps, cues.codePanel.uniqueIndexWindows) >= 0.4;
  const dropHi = getHighlightStrength(frame, fps, cues.codePanel.dropIndexWindows) >= 0.4;
  const activeLine = dropHi ? 6 : uniqHi ? 4 : stdHi ? 1 : -1;

  const idxCode = [
    [{ t: "-- Ex25: Standard Index (Allows duplicates)", c: S.comment }],
    [{ t: "CREATE INDEX ", c: S.keyword, b: true }, { t: "idx_lastname ", c: S.func }, { t: "ON ", c: S.keyword }, { t: "Persons (LastName);", c: S.plain }],
    [{ t: "-- Ex26: Multi-column Index & Unique Index", c: S.comment }],
    [{ t: "CREATE INDEX ", c: S.keyword, b: true }, { t: "idx_pname ", c: S.func }, { t: "ON ", c: S.keyword }, { t: "Persons (LastName, FirstName);", c: S.plain }],
    [{ t: "CREATE UNIQUE INDEX ", c: S.param, b: true }, { t: "idx_uid ", c: S.func }, { t: "ON ", c: S.keyword }, { t: "Persons (PersonID);", c: S.plain }],
    [{ t: "-- Drop Index (SQL Server vs MySQL syntax)", c: S.comment }],
    [{ t: "DROP INDEX ", c: S.danger, b: true }, { t: "Persons.idx_lastname;  ", c: S.plain }, { t: "-- SQL Server", c: S.comment }],
    [{ t: "ALTER TABLE ", c: S.keyword }, { t: "Persons ", c: S.func }, { t: "DROP INDEX ", c: S.danger, b: true }, { t: "idx_lastname;  ", c: S.plain }, { t: "-- MySQL", c: S.comment }],
  ];

  return (
    <LessonSceneShell
      mood="concept_thinking"
      sectionTitle="إنشاء وحذف الفهارس INDEX"
      sceneNum={14}
      from={from}
      duration={duration}
      audioFile="audio/scene14.wav"
      enterSfx="swoosh_in"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.uniqueCallout.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="Ex25 & Ex26 · تسريع استرداد البيانات"
              title="إنشاء وحذف الفهارس (CREATE / DROP INDEX)"
              subtitle="فهرس غير مرئي للمستخدمين يسرّع البحث على عمود أو عدة أعمدة."
            />
          </div>
          <AnimatedSticker
            name="magnifying_glass"
            size={46}
            delay={secToFrame(cues.stickerSearch.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        <Scene14IndexSpeedupBeat frame={frame} fps={fps} endSec={cues.beatIndexSpeedup.endSec} />

        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="create_drop_index.sql"
              languageBadge="Ex25 – Ex26"
              lines={idxCode}
              charsPerFrame={3.0}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#0284C7"
              fontSize={11.6}
            />
          </CueMotionBox>
        )}

        <CueCalloutBanner
          state={calloutState}
          icon="⚡"
          title="ميزة ذكية: CREATE UNIQUE INDEX يسرّع البحث ويمنع القيم المكررة في نفس الوقت!"
          accent="#0284C7"
          bg="#E0F2FE"
        />

        <div style={{ position: "relative", flex: 1, minHeight: 145 }}>
          <Scene14IndexColumnsBeat frame={frame} fps={fps} startSec={cues.beatIndexColumns.startSec} endSec={cues.beatIndexColumns.endSec} />
          <Scene14UniqueDropIndexBeat frame={frame} fps={fps} startSec={24.6} endSec={sceneEndSec} />
        </div>
      </div>
    </LessonSceneShell>
  );
};

// =========================================================================
// SCENE 15: CHAPTER 3 Q3 PRACTICAL SOLUTION (PRODUCTS TABLE)
// =========================================================================
const Scene15ProductsFinalSolution = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene15.elements;
  const sceneEndSec = Math.max(10, duration / fps - 0.35);

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 18, scaleFrom: 0.96, staggerExit: 3 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 16, scaleFrom: 0.95 });
  const outputState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 14, scaleFrom: 0.96 });
  const calloutState = getCueElementState(frame, fps, duration, cues.quizCallout, { distance: 16, scaleFrom: 0.95, staggerExit: 0 });

  const activeLine =
    frame >= secToFrame(cues.codePanel.col5Sec, fps) && frame < secToFrame(27.64, fps)
      ? 6
      : frame >= secToFrame(cues.codePanel.col4Sec, fps)
        ? 5
        : frame >= secToFrame(cues.codePanel.col3Sec, fps)
          ? 4
          : frame >= secToFrame(cues.codePanel.col2Sec, fps)
            ? 3
            : frame >= secToFrame(cues.codePanel.col1Sec, fps)
              ? 2
              : -1;

  const productsCode = [
    [{ t: "-- Chapter 3 Q3: Complete Final-Exam Pattern", c: S.comment }],
    [{ t: "CREATE TABLE ", c: S.keyword, b: true }, { t: "Products (", c: S.func }],
    [{ t: "  ProductID   ", c: S.plain }, { t: "INT ", c: S.param }, { t: "PRIMARY KEY NOT NULL,", c: S.keyword, b: true }],
    [{ t: "  ProductName ", c: S.plain }, { t: "NVARCHAR(100) ", c: S.param }, { t: "NOT NULL,", c: S.danger, b: true }],
    [{ t: "  SupplierID  ", c: S.plain }, { t: "INT,", c: S.param }],
    [{ t: "  Price       ", c: S.plain }, { t: "DECIMAL(10,2) ", c: S.param }, { t: "CHECK (Price > 0),", c: S.keyword, b: true }],
    [{ t: "  DateAdded   ", c: S.plain }, { t: "DATE ", c: S.param }, { t: "DEFAULT GETDATE()", c: S.string, b: true }],
    [{ t: ");", c: S.plain }],
  ];

  const allOutputRows = [
    { t: "> SSMS Execution: Table 'Products' created successfully!", c: "#34D399", b: true, enterSec: cues.outputPanel.row1Sec },
    { t: "> Video 4 Preview: SQL DML (SELECT, INSERT, UPDATE, DELETE)", c: "#38BDF8", enterSec: cues.outputPanel.row2Sec },
  ];
  const visibleOutputRows = allOutputRows.filter((r) => frame >= secToFrame(r.enterSec, fps));

  return (
    <LessonSceneShell
      mood="hook_excited"
      sectionTitle="تطبيق الفاينال: جدول Products"
      sceneNum={15}
      from={from}
      duration={duration}
      audioFile="audio/scene15.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="success" at={secToFrame(cues.outputPanel.row1Sec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.quizCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="السؤال الثالث من الفصل الثالث (نموذج الفاينال)"
              title="إنشاء جدول Products بكل أنواع البيانات والقيود"
              subtitle="دمج PRIMARY KEY و NVARCHAR و DECIMAL و CHECK و DEFAULT GETDATE()."
            />
          </div>
          <AnimatedSticker
            name="trophy"
            size={46}
            delay={secToFrame(cues.stickerTrophy.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <Scene15ExamBlueprintBeat frame={frame} fps={fps} endSec={cues.beatExamProblem.endSec} />

        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="final_exam_products.sql"
              languageBadge="SSMS · READY"
              lines={productsCode}
              charsPerFrame={2.8}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#059669"
              fontSize={11.8}
            />
          </CueMotionBox>
        )}

        {outputState.isEntered && (
          <CueMotionBox state={outputState}>
            <LiveOutputPanel
              title="SQL SERVER MANAGEMENT STUDIO"
              badge="SUCCESS"
              accent="#059669"
              rows={visibleOutputRows}
              fontSize={11.8}
            />
          </CueMotionBox>
        )}

        <CueCalloutBanner
          state={calloutState}
          icon="🎯"
          title="استعد الآن لبنك الأسئلة التفاعلي (14 سؤالاً) — ثم الفيديو الرابع للغة DML!"
          accent="#7C3AED"
          bg="#EDE9FE"
          pill={<CalmBadge label="إلى الاختبار ↓" accent="#7C3AED" bg="#FFFFFF" />}
        />

        <div style={{ position: "relative", flex: 1, minHeight: 135 }}>
          <Scene15ProductsMapperBeat
            frame={frame}
            fps={fps}
            startSec={cues.beatProductsMapper.startSec}
            endSec={cues.beatProductsMapper.endSec}
            col1Sec={cues.codePanel.col1Sec}
            col2Sec={cues.codePanel.col2Sec}
            col3Sec={cues.codePanel.col3Sec}
            col4Sec={cues.codePanel.col4Sec}
            col5Sec={cues.codePanel.col5Sec}
          />
          <Scene15QuizNextBridgeBeat
            frame={frame}
            fps={fps}
            startSec={27.64}
            endSec={sceneEndSec}
          />
        </div>
      </div>
    </LessonSceneShell>
  );
};

// =========================================================================
// SCENE 16: INTERACTIVE QUIZ BANK (14 PROGRESSIVE QUESTIONS)
// =========================================================================
const QUIZ_ITEMS = [
  {
    id: 1,
    q: <>صح أم خطأ: يمكن إضافة عمود جديد لجدول قائم باستخدام العبارة <Ltr accent="#4F46E5">ALTER TABLE ... ADD</Ltr>:</>,
    opts: [{ k: "أ", t: "صح ✓" }, { k: "ب", t: "خطأ ✗" }],
    correct: 0,
    takeaway: "يستخدم ALTER TABLE table_name ADD column_name datatype لإضافة عمود جديد.",
  },
  {
    id: 2,
    q: <>صح أم خطأ: لتغيير نوع البيانات لعمود في جدول نستخدم أمر DML مثل <Ltr accent="#DC2626">UPDATE</Ltr>:</>,
    opts: [{ k: "أ", t: "صح ✓" }, { k: "ب", t: "خطأ ✗" }],
    correct: 1,
    takeaway: "تعديل الهيكل ونوع العمود يتم بأمر DDL هو ALTER TABLE ... ALTER/MODIFY COLUMN.",
  },
  {
    id: 3,
    q: <>صح أم خطأ: أمر <Ltr accent="#DC2626">DROP TABLE</Ltr> يحذف البيانات فقط ويترك هيكل الجدول فارغاً:</>,
    opts: [{ k: "أ", t: "صح ✓" }, { k: "ب", t: "خطأ ✗" }],
    correct: 1,
    takeaway: "DROP TABLE يحذف الهيكل والبيانات نهائياً؛ الذي يبقي الهيكل هو TRUNCATE TABLE.",
  },
  {
    id: 4,
    q: "صح أم خطأ: لا يمكن أبداً إنشاء جدول جديد ونسخ البيانات إليه من جدول آخر في خطوة DDL واحدة:",
    opts: [{ k: "أ", t: "صح ✓" }, { k: "ب", t: "خطأ ✗" }],
    correct: 1,
    takeaway: "يمكن ذلك في خطوة واحدة عبر CREATE TABLE new_table AS SELECT ... FROM existing_table;",
  },
  {
    id: 5,
    q: <>صح أم خطأ: قيد <Ltr accent="#059669">UNIQUE</Ltr> يمكن تكراره على أكثر من عمود بالجدول بخلاف <Ltr accent="#4F46E5">PRIMARY KEY</Ltr> الواحد:</>,
    opts: [{ k: "أ", t: "صح ✓" }, { k: "ب", t: "خطأ ✗" }],
    correct: 0,
    takeaway: "يسمح بعدة قيود UNIQUE في الجدول، ولا يسمح بأكثر من PRIMARY KEY واحد.",
  },
  {
    id: 6,
    q: <>صح أم خطأ: يمكن استخدام الأمر <Ltr accent="#D97706">TRUNCATE TABLE</Ltr> مع جملة <Ltr accent="#DC2626">WHERE</Ltr> لحذف صفوف محددة:</>,
    opts: [{ k: "أ", t: "صح ✓" }, { k: "ب", t: "خطأ ✗" }],
    correct: 1,
    takeaway: "تصحيح الكراسة: TRUNCATE يفرغ الجدول بلا شرط؛ الحذف بشرط WHERE يخص DELETE فقط.",
  },
  {
    id: 7,
    q: <>أي من الأوامر التالية ينتمي إلى فئة لغة تعريف البيانات (<Ltr accent="#7C3AED">DDL</Ltr>):</>,
    opts: [
      { k: "أ", t: "SELECT" },
      { k: "ب", t: "INSERT" },
      { k: "ج", t: "DROP" },
      { k: "د", t: "UPDATE" },
    ],
    correct: 2,
    takeaway: "أوامر DDL هي CREATE, ALTER, DROP, TRUNCATE بينما البقية من DML.",
  },
  {
    id: 8,
    q: <>القيد الذي يجمع بين خصائص <Ltr accent="#4F46E5">NOT NULL</Ltr> و <Ltr accent="#059669">UNIQUE</Ltr> في عمود واحد تلقائياً هو:</>,
    opts: [
      { k: "أ", t: "FOREIGN KEY" },
      { k: "ب", t: "PRIMARY KEY" },
      { k: "ج", t: "CHECK" },
      { k: "د", t: "DEFAULT" },
    ],
    correct: 1,
    takeaway: "المفتاح الأساسي يضمن تلقائياً عدم التكرار وعدم ترك القيمة فارغة.",
  },
  {
    id: 9,
    q: "نوع بيانات SQL لتخزين النصوص متغيرة الطول مع حد أقصى لتوفير مساحة الذاكرة هو:",
    opts: [
      { k: "أ", t: "CHAR" },
      { k: "ب", t: "VARCHAR (وللعربي NVARCHAR)" },
      { k: "ج", t: "INT" },
      { k: "د", t: "BIT" },
    ],
    correct: 1,
    takeaway: "VARCHAR يحجز على قدر الحروف المدخلة فعلياً، بعكس CHAR ذي الحجز الثابت.",
  },
  {
    id: 10,
    q: "لمنع إدخال قيم للسن أقل من 18 في جدول الأشخاص، نستخدم القيد:",
    opts: [
      { k: "أ", t: "DEFAULT (Age>=18)" },
      { k: "ب", t: "CHECK (Age>=18)" },
      { k: "ج", t: "UNIQUE (Age>=18)" },
      { k: "د", t: "CONSTRAINT Age>=18" },
    ],
    correct: 1,
    takeaway: "قيد CHECK يتحقق من تحقق الشرط المنطقي قبل قبول القيمة المدخلة.",
  },
  {
    id: 11,
    q: <>لتحديد القيمة الافتراضية لعمود المدينة <Ltr accent="#0284C7">'Cairo'</Ltr> داخل <Ltr accent="#4F46E5">CREATE TABLE</Ltr> نكتب:</>,
    opts: [
      { k: "أ", t: "City varchar(255) SET 'Cairo'" },
      { k: "ب", t: "City varchar(255) DEFAULT 'Cairo'" },
      { k: "ج", t: "City varchar(255) CHECK 'Cairo'" },
      { k: "د", t: "City varchar(255) FIX 'Cairo'" },
    ],
    correct: 1,
    takeaway: "قيد DEFAULT يحدد القيمة التلقائية للعمود عند عدم إدخال قيمة.",
  },
  {
    id: 12,
    q: <>تعريف مفتاح أساسي مركب من عمودين (<Ltr accent="#7C3AED">ID, LastName</Ltr>) داخل جدول يتم بكتابة:</>,
    opts: [
      { k: "أ", t: "PRIMARY KEY (ID), PRIMARY KEY (LastName)" },
      { k: "ب", t: "CONSTRAINT PK_Person PRIMARY KEY (ID, LastName)" },
      { k: "ج", t: "SET PRIMARY KEY ID AND LastName" },
      { k: "د", t: "UNIQUE (ID, LastName) PRIMARY" },
    ],
    correct: 1,
    takeaway: "لا يجوز تكرار PRIMARY KEY مرتين في الجدول؛ بل نجمع العمودين بقيد واحد.",
  },
  {
    id: 13,
    q: <>عملي SQL: إنشاء قاعدة <Ltr accent="#4F46E5">Hyper1</Ltr> وجدول <Ltr accent="#059669">Customers</Ltr> (CustomerID PK + FullName عربي حتى 50 لا يقبل NULL):</>,
    opts: [
      { k: "أ", t: "CREATE DATABASE Hyper1; CREATE TABLE Customers (CustomerID INT PRIMARY KEY, FullName NVARCHAR(50) NOT NULL);" },
      { k: "ب", t: "NEW DB Hyper1; CREATE TABLE Customers (CustomerID VARCHAR, FullName CHAR(50));" },
    ],
    correct: 0,
    takeaway: "استخدمنا NVARCHAR(50) لدعم العربية دون تحولها إلى ???? مع PRIMARY KEY و NOT NULL.",
  },
  {
    id: 14,
    q: <>عملي SQL: إضافة قيد المفتاح الأجنبي على جدول <Ltr accent="#0284C7">Orders</Ltr> لربط <Ltr accent="#4F46E5">CustomerID</Ltr> بجدول <Ltr accent="#059669">Customers</Ltr>:</>,
    opts: [
      { k: "أ", t: "ALTER TABLE Orders ADD FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID);" },
      { k: "ب", t: "ALTER TABLE Customers LINK Orders(CustomerID);" },
    ],
    correct: 0,
    takeaway: "يشير المفتاح الأجنبي في الجدول الفرعي Orders إلى المفتاح الأساسي في المرجعي Customers.",
  },
];

const Scene16QuizBank = ({ cfg }) => {
  const introFrames = cfg.introFrames || 120;
  const cd = cfg.cdFrames || 96;
  const quizFrom = cfg.from || 0;
  const totalFrames = timings.totalFrames || 34361;
  const fps = timings.fps || 30;
  const quizCues = fullCues.scenes.quizIntro.elements;

  let cursor = introFrames;
  const blocks = QUIZ_ITEMS.map((item) => {
    const qF = cfg[`q${item.id}Frames`] || 144;
    const aF = cfg[`a${item.id}Frames`] || 144;
    const start = cursor;
    const dur = qF + cd + aF;
    cursor += dur;
    return { item, qF, aF, start, dur };
  });

  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={introFrames}>
        <V3QuizIntroWrapper
          introFrames={introFrames}
          quizFrom={quizFrom}
          totalFrames={totalFrames}
          fps={fps}
          lessonLabel={LESSON_LABEL}
          footerLabel={FOOTER_LABEL}
          totalScenes={TOTAL_SCENES}
          sceneNum={TOTAL_SCENES}
          sectionTitle="بنك الأسئلة التفاعلي (14 سؤالاً)"
          badge="بنك الأسئلة التفاعلي · الفصل الثالث"
          title="14 سؤالاً متدرجاً في لغة DDL وأسئلة الفاينال"
          subtitle="أنواع البيانات، أتوبيس CHAR/VARCHAR، TRUNCATE، ALTER، والقيود الستة."
          cues={quizCues}
          categories={[
            { key: "catTrueFalse", icon: "check_mark", title: "صح أم خطأ", sub: "6 أسئلة سريعة", col: "#059669", bg: "#D1FAE5" },
            { key: "catMcq", icon: "target", title: "اختيار من متعدد", sub: "6 أسئلة مفاهيمية", col: "#7C3AED", bg: "#EDE9FE" },
            { key: "catPractical", icon: "pencil", title: "تطبيق عملي SQL", sub: "سؤالان على الفاينال", col: "#0284C7", bg: "#E0F2FE" },
          ]}
          badgeLabel="🎯 14 سؤالاً لاختبار إتقانك للفصل الثالث"
          timerLabel="مع كل سؤال عدّاد 4 ثوانٍ لتختار إجابتك قبل كشف الحل"
          readyLabel="🚀 استعد... لنبدأ بالسؤال الأول الآن!"
        />
        <Audio src={staticFile("audio/quiz_intro.wav")} />
      </Sequence>

      {blocks.map((b) => (
        <Sequence key={b.item.id} from={b.start} durationInFrames={b.dur}>
          <V3QuizQuestionWrapper
            item={b.item}
            qFrames={b.qF}
            cdFrames={cd}
            dur={b.dur}
            globalStart={quizFrom + b.start}
            totalFrames={totalFrames}
            fps={fps}
            totalQuestions={QUIZ_ITEMS.length}
            lessonLabel={LESSON_LABEL}
            footerLabel={FOOTER_LABEL}
            totalScenes={TOTAL_SCENES}
            sceneNum={TOTAL_SCENES}
            countdownSec={4}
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
export const DbVideo03Light = () => {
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
  const s15 = getScene(sc, "scene15", 3360, 240);
  const qz = sc.quiz || { from: 3600, duration: 1200, introFrames: 120, cdFrames: 96 };

  return (
    <AbsoluteFill style={{ backgroundColor: LIGHT_THEME.baseBg }}>
      <ExplainerMusicLoop
        name="bg_explainer_calm"
        volume={0.075}
        fadeInFrames={30}
        fadeOutFrames={45}
        totalFrames={timings.totalFrames || 34361}
        duckRanges={[{ from: qz.from, to: qz.from + qz.duration }]}
        duckFactor={0.65}
      />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={s1.duration + T}>
          <Scene01FinalExamIntro from={s1.from} duration={s1.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, T)} />

        <TransitionSeries.Sequence durationInFrames={s2.duration + T}>
          <Scene02DdlTopDown from={s2.from} duration={s2.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, T)} />

        <TransitionSeries.Sequence durationInFrames={s3.duration + T}>
          <Scene03NamingRules from={s3.from} duration={s3.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, T)} />

        <TransitionSeries.Sequence durationInFrames={s4.duration + T}>
          <Scene04NumericDateTypes from={s4.from} duration={s4.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(3, T)} />

        <TransitionSeries.Sequence durationInFrames={s5.duration + T}>
          <Scene05ArabicBusTraps from={s5.from} duration={s5.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(4, T)} />

        <TransitionSeries.Sequence durationInFrames={s6.duration + T}>
          <Scene06DbCommandsLive from={s6.from} duration={s6.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(5, T)} />

        <TransitionSeries.Sequence durationInFrames={s7.duration + T}>
          <Scene07CreateCopyTable from={s7.from} duration={s7.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(6, T)} />

        <TransitionSeries.Sequence durationInFrames={s8.duration + T}>
          <Scene08DropTruncateDelete from={s8.from} duration={s8.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(7, T)} />

        <TransitionSeries.Sequence durationInFrames={s9.duration + T}>
          <Scene09AlterTableOps from={s9.from} duration={s9.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(8, T)} />

        <TransitionSeries.Sequence durationInFrames={s10.duration + T}>
          <Scene10NotNullUnique from={s10.from} duration={s10.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(9, T)} />

        <TransitionSeries.Sequence durationInFrames={s11.duration + T}>
          <Scene11PrimaryKeyComposite from={s11.from} duration={s11.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(10, T)} />

        <TransitionSeries.Sequence durationInFrames={s12.duration + T}>
          <Scene12ForeignKey from={s12.from} duration={s12.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(11, T)} />

        <TransitionSeries.Sequence durationInFrames={s13.duration + T}>
          <Scene13CheckDefault from={s13.from} duration={s13.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(12, T)} />

        <TransitionSeries.Sequence durationInFrames={s14.duration + T}>
          <Scene14Indexes from={s14.from} duration={s14.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(13, T)} />

        <TransitionSeries.Sequence durationInFrames={s15.duration + T}>
          <Scene15ProductsFinalSolution from={s15.from} duration={s15.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(14, T)} />

        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <Scene16QuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
