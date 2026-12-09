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
  ConfettiBurst,
  ExplainerMusicLoop,
  ExplainerSceneShell,
  LIGHT_THEME,
  FONT_AR,
  FONT_MONO,
  OrbitalDepthBackdrop,
  ProceduralSfxCue,
  StudioFinishOverlay,
  getExplainerTransition,
  getMoodPalette,
  LightCanvas,
  SceneStage,
  UniversalChrome,
  HeroHeader,
  SurfaceCard,
  AnimatedFlowDiagram,
  PipelineNodesDiagram,
  InteractiveQuizCard,
  Ltr,
  getCueElementState,
  getGroupCueStates,
  getHighlightStrength,
  getExitMotion,
} from "../lib";
import {
  HighlighterSwipe,
  StickyNoteSticker,
} from "../lib/stickers";
import { HeroStage, ConnectorArc, SmartCaption } from "../components/motion";
import timings from "../timings.json";
import fullCues from "../cues/db_video1_full_cues.json";
import {
  Scene01WelcomeBeat,
  Scene01AppsBeat,
  Scene01RawDataSideBeat,
  Scene01DecisionBottomBeat,
  Scene02HierarchyStoryBeat,
  Scene02AccessSpotlightBeat,
  Scene03IntroBeat,
  Scene03ExternalMockBeat,
  Scene03ConceptualBlueprintBeat,
  Scene03PhysicalStripBeat,
  Scene04BlueprintIntroBeat,
  Scene04EntityLiveBeat,
  Scene04AttrIntroBeat,
  Scene05IntroBeat,
  Scene05PkSideBeat,
  Scene05PkBottomDemoBeat,
  Scene05IntegrityBottomBeat,
  Scene06DegreesVisualBeat,
  Scene06OneToOneSideBeat,
  Scene06CommonBottomBeat,
  Scene06BreakMMBottomBeat,
  Scene06MmSideBeat,
  Scene07IntroBeat,
  Scene07StageDemoBeat,
} from "./DbVideo01StoryBeats";
import {
  Scene08PillarsStoryBeat,
  Scene08DbaSpotlightBeat,
  Scene08DesignerSpotlightBeat,
  Scene08ProgrammerStripBeat,
  Scene08EndUserStripBeat,
  Scene09QuestionBeat,
  Scene09ProsSideBeat,
  Scene09ProsBottomBeat,
  Scene09ConsBottomBeat,
  Scene10IntroBeat,
  Scene10EntitiesBottomBeat,
  Scene10TypesBottomBeat,
  Scene11ExamAlertBeat,
  Scene11BuildStepBeat,
  Scene12IntroBeat,
  Scene12Q1VisualBeat,
  Scene12Q2VisualBeat,
  Scene12Q3VisualBeat,
  Scene13IntroBeat,
  Scene13Comp1VisualBeat,
  Scene13Comp2VisualBeat,
  Scene13Comp3VisualBeat,
  Scene14CelebrationBeat,
  Scene14PillarsProgressBeat,
  Scene14SqlPreviewBeat,
  Scene15QuizIntroBeat,
} from "./DbVideo01StoryBeats2";

const TOTAL_SCENES = 15;
const LESSON_LABEL = "قواعد البيانات · فيديو ١";
const FOOTER_LABEL = "BIS Level 3 · Database Video 01 · Concepts & ERD (v5_semantic_sync 4:5)";

const secToFrame = (sec, fps = 30) => Math.max(0, Math.round((sec || 0) * fps));

/**
 * Calm static badge (zero idle Math.sin pulse) for semantically synced scenes.
 */
const CalmBadge = ({ label, accent = "#4F46E5", bg = "#EEF2FF", style = {} }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      background: bg,
      color: accent,
      border: `1.5px solid ${accent}44`,
      borderRadius: 999,
      padding: "4px 12px",
      fontFamily: FONT_AR,
      fontSize: 13,
      fontWeight: 700,
      whiteSpace: "nowrap",
      flexShrink: 0,
      ...style,
    }}
  >
    {label}
  </span>
);

/**
 * Canva-style progressive motion wrapper driven strictly by a semantic cue state
 * (hidden until enterSec, spring slide-in + fade + scale 0.92->1.0, smooth scene exit).
 */
const CueMotionBox = ({ state, style = {}, children }) => {
  const op = state ? state.opacity : 1;
  const ty = state ? state.translateY : 0;
  const sc = state ? state.scale : 1;
  return (
    <div
      style={{
        opacity: op,
        transform: `translateY(${ty.toFixed(2)}px) scale(${sc.toFixed(4)})`,
        transformOrigin: "center center",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Semantically synced CalloutBanner with true opacity fade-in at enterSec,
 * spoken highlight glow, calm resting state, and smooth exit animation.
 */
const CueCalloutBanner = ({
  state,
  icon = "💡",
  title,
  pill = null,
  accent = "#059669",
  bg = "#ECFDF5",
  style = {},
}) => {
  const isActive = Boolean(state && state.isActive);
  return (
    <CueMotionBox state={state} style={style}>
      <SurfaceCard
        borderAccent={isActive ? accent : `${accent}66`}
        bg={bg}
        padding="10px 14px"
        style={{
          direction: "rtl",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 10,
          boxShadow: isActive
            ? `0 12px 24px -6px ${accent}38, 0 0 0 2px ${accent}24`
            : undefined,
        }}
      >
        <div
          dir="rtl"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontFamily: FONT_AR,
            fontSize: 14.5,
            fontWeight: 900,
            color: LIGHT_THEME.textPrimary,
          }}
        >
          {icon && <span>{icon}</span>}
          <span>{title}</span>
        </div>
        {pill && <div>{pill}</div>}
      </SurfaceCard>
    </CueMotionBox>
  );
};

const getScene = (scenes, key, fallbackFrom = 0, fallbackDuration = 240) => {
  const cfg = scenes && scenes[key];
  if (cfg && typeof cfg.from === "number" && typeof cfg.duration === "number") {
    return cfg;
  }
  return { from: fallbackFrom, duration: fallbackDuration };
};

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
  <ExplainerSceneShell
    mood={mood}
    lessonLabel={LESSON_LABEL}
    sectionTitle={sectionTitle}
    footerLabel={FOOTER_LABEL}
    sceneNum={sceneNum}
    totalScenes={TOTAL_SCENES}
    from={from}
    duration={duration}
    totalFrames={timings.totalFrames || 240}
    fps={timings.fps || 30}
    audioFile={audioFile}
    enterSfx={enterSfx}
    cameraSeed={sceneNum}
  >
    {children}
  </ExplainerSceneShell>
);

// =========================================================================
// SCENE 01: INTRO — DATA VS INFORMATION & DATABASE (100% SEMANTIC CUE SYNC)
// =========================================================================
const Scene01Intro = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = getMoodPalette("hook_excited");
  const cues = fullCues.scenes.scene1.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, {
    distance: 18,
    scaleFrom: 0.96,
    staggerExit: 3,
  });
  const flowState = getCueElementState(frame, fps, duration, cues.flowDiagram, {
    distance: 22,
    scaleFrom: 0.94,
    staggerExit: 2,
  });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards, {
    dimOpacity: 0.36,
    activeScale: 1.02,
    distance: 22,
    scaleFrom: 0.92,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.databaseCallout, {
    distance: 20,
    scaleFrom: 0.94,
    activeScale: 1.015,
    staggerExit: 0,
  });

  const rawStrength = getHighlightStrength(frame, fps, cues.flowDiagram.rawDataHighlights);
  const infoStrength = getHighlightStrength(frame, fps, cues.flowDiagram.infoHighlights);
  const procStrength = getHighlightStrength(frame, fps, cues.flowDiagram.processingFlowWindows);
  const decStrength = getHighlightStrength(frame, fps, cues.flowDiagram.decisionFlowWindows);

  const activeStage = rawStrength >= 0.4 ? 0 : infoStrength >= 0.4 ? 2 : -1;
  const activeFlow = procStrength >= 0.4 ? "forward" : decStrength >= 0.4 ? "return" : "none";

  const compareCols = [
    {
      badge: "المادة الأولية",
      title: "البيانات (Data)",
      accent: "#4F46E5",
      bg: "#EEF2FF",
      items: [
        "حقائق أولية وأرقام وكلمات خام قبل المعالجة.",
        <>مثال: درجة <Ltr accent="#4F46E5">92</Ltr> أو اسم <Ltr accent="#4F46E5">Ahmed</Ltr> منفردة.</>,
      ],
    },
    {
      badge: "الناتج المفيد",
      title: "المعلومات (Information)",
      accent: "#059669",
      bg: "#ECFDF5",
      items: [
        "بيانات تمت معالجتها وترتيبها لتصبح ذات معنى.",
        "أساس التخطيط واتخاذ القرار الإداري السليم.",
      ],
    },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="البيانات والمعلومات وقاعدة البيانات"
      sceneNum={1}
      from={from}
      duration={duration}
      audioFile="audio/scene1.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="whoosh_soft" at={secToFrame(cues.flowDiagram.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.compareCards[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.compareCards[1].enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.databaseCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="الفصل الأول · مفاهيم قواعد البيانات ونموذج ERD"
              title={
                <>
                  من البيانات الخام إلى{" "}
                  <HighlighterSwipe
                    color="#FEF08A"
                    delay={secToFrame(cues.highlighter.enterSec, fps)}
                    duration={14}
                    rtl
                  >
                    القرار الذكي
                  </HighlighterSwipe>
                </>
              }
              subtitle={
                <>
                  البنوك والجامعات والتطبيقات تعتمد على تنظيم البيانات داخل{" "}
                  <Ltr accent={p.accent}>Database</Ltr> لمنع التكرار وتسريع الاسترجاع.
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
        <Scene01WelcomeBeat frame={frame} fps={fps} />

        <CueMotionBox state={flowState}>
          <HeroStage accent={p.accent} bgTint="#FFFFFF" padding="10px 12px" breatheAmplitude={0}>
            <AnimatedFlowDiagram
              leftNode={{ icon: "🧱", title: "Raw Data", subtitle: "البيانات الخام", color: "#4F46E5" }}
              rightNode={{ icon: "💡", title: "Information", subtitle: "المعلومات", color: "#059669" }}
              forwardLabel="PROCESSING · معالجة ذكية"
              returnLabel="DECISION · دعم القرار"
              activeStage={activeStage}
              activeFlow={activeFlow}
              forwardColor="#4F46E5"
              returnColor="#059669"
            />
          </HeroStage>
        </CueMotionBox>

        <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
          <Scene01AppsBeat frame={frame} fps={fps} />

          <div dir="rtl" style={{ display: "flex", gap: 12, alignItems: "stretch" }}>
            {compareCols.map((col, idx) => {
              const st = compareStates[idx];
              return (
                <div key={col.title} style={{ position: "relative", flex: 1, display: "flex" }}>
                  {idx === 1 && <Scene01RawDataSideBeat frame={frame} fps={fps} />}
                  <CueMotionBox state={st} style={{ flex: 1 }}>
                    <SurfaceCard
                      borderAccent={st.isActive ? col.accent : `${col.accent}55`}
                      bg={col.bg}
                      padding="13px 14px"
                      style={{
                        height: "100%",
                        boxSizing: "border-box",
                        boxShadow: st.isActive
                          ? `0 12px 26px -6px ${col.accent}3C, 0 0 0 2px ${col.accent}2A`
                          : undefined,
                      }}
                    >
                      <div
                        style={{
                          display: "inline-block",
                          background: `${col.accent}18`,
                          color: col.accent,
                          border: `1px solid ${col.accent}44`,
                          borderRadius: 999,
                          padding: "3px 10px",
                          fontFamily: FONT_AR,
                          fontSize: 12,
                          fontWeight: 900,
                          marginBottom: 6,
                        }}
                      >
                        {col.badge}
                      </div>
                      <div
                        style={{
                          fontFamily: FONT_AR,
                          fontSize: 16,
                          fontWeight: 900,
                          color: LIGHT_THEME.textPrimary,
                          marginBottom: 8,
                        }}
                      >
                        {col.title}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        {col.items.map((item, itemIdx) => (
                          <div
                            key={itemIdx}
                            style={{
                              fontFamily: FONT_AR,
                              fontSize: 13.5,
                              fontWeight: 700,
                              color: LIGHT_THEME.textSecondary,
                              background: "#FFFFFF",
                              border: `1px solid ${col.accent}28`,
                              borderRadius: 10,
                              padding: "6px 9px",
                              lineHeight: 1.45,
                            }}
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    </SurfaceCard>
                  </CueMotionBox>
                </div>
              );
            })}
          </div>

          <div style={{ position: "relative" }}>
            <Scene01DecisionBottomBeat frame={frame} fps={fps} />
            <CueCalloutBanner
              state={calloutState}
              icon="🗄️"
              title="قاعدة البيانات: تجميع رقمي منظم لبيانات مترابطة يمنع التكرار ويسهّل الاسترجاع."
              accent="#0284C7"
              bg="#F0F9FF"
              pill={<CalmBadge label="100% تغطية" accent="#0284C7" bg="#E0F2FE" />}
            />
          </div>
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 02: DB ANATOMY, 5 ACCESS OBJECTS & DB VS DBMS (100% SEMANTIC CUE SYNC)
// =========================================================================
const Scene02AnatomyDBMS = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = getMoodPalette("concept_thinking");
  const cues = fullCues.scenes.scene2.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, {
    distance: 18,
    scaleFrom: 0.96,
    staggerExit: 3,
  });
  const pipelineContainerState = getCueElementState(frame, fps, duration, cues.pipelineContainer, {
    distance: 18,
    scaleFrom: 0.96,
    staggerExit: 3,
  });
  const pipelineNodeStates = getGroupCueStates(frame, fps, duration, cues.pipelineNodes, {
    dimOpacity: 0.4,
    activeScale: 1.03,
    distance: 16,
    scaleFrom: 0.92,
  });
  const arrowActive = getHighlightStrength(frame, fps, cues.pipelineArrowWindows) >= 0.4;

  const accessStates = getGroupCueStates(frame, fps, duration, cues.accessObjects, {
    dimOpacity: 0.36,
    activeScale: 1.03,
    distance: 18,
    scaleFrom: 0.92,
  });

  const examCalloutState = getCueElementState(frame, fps, duration, cues.examCallout, {
    distance: 18,
    scaleFrom: 0.94,
    activeScale: 1.015,
    staggerExit: 1,
  });

  const dbmsCardState = getCueElementState(frame, fps, duration, cues.dbmsCard, {
    distance: 20,
    scaleFrom: 0.94,
    staggerExit: 0,
  });
  const [boxUsers, boxDbms, boxDb] = getGroupCueStates(frame, fps, duration, cues.dbmsBoxes, {
    dimOpacity: 0.36,
    activeScale: 1.02,
    distance: 10,
    scaleFrom: 0.95,
  });

  const accessObjects = [
    { name: "الجداول", en: "Tables", desc: "تخزين البيانات" },
    { name: "الاستعلامات", en: "Queries", desc: "بحث وتصفية" },
    { name: "النماذج", en: "Forms", desc: "واجهات إدخال" },
    { name: "التقارير", en: "Reports", desc: "للطباعة" },
    { name: "العلاقات", en: "Relations", desc: "ربط الجداول" },
  ];

  const usersToDbmsArrowOp = Math.min(boxUsers.opacity, boxDbms.opacity);
  const dbmsToDbArrowOp = Math.min(boxDbms.opacity, boxDb.opacity);

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="تشريح القاعدة والفرق عن DBMS"
      sceneNum={2}
      from={from}
      duration={duration}
      audioFile="audio/scene2.wav"
      enterSfx="swoosh_in"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.pipelineNodes[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.pipelineNodes[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.pipelineNodes[2].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.accessObjects[0].enterSec, fps)} leadFrames={1} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.accessObjects[1].enterSec, fps)} leadFrames={1} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.accessObjects[2].enterSec, fps)} leadFrames={1} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.accessObjects[3].enterSec, fps)} leadFrames={1} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.accessObjects[4].enterSec, fps)} leadFrames={1} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.examCallout.enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="whoosh_soft" at={secToFrame(cues.dbmsCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.dbmsBoxes[1].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="البنية الهرمية + شكل (1-1)"
              title="مكونات قاعدة البيانات ودور الـ DBMS"
              subtitle={
                <>
                  تسلسل من <Ltr accent="#0284C7">Field</Ltr> إلى <Ltr accent="#0284C7">Record</Ltr> إلى{" "}
                  <Ltr accent="#0284C7">Table</Ltr>، ووسيط الإدارة <Ltr accent="#4F46E5">DBMS</Ltr>.
                </>
              }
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

      <CueMotionBox state={pipelineContainerState}>
        <PipelineNodesDiagram
          accent="#0284C7"
          animateArrows={arrowActive}
          nodeStates={pipelineNodeStates}
          nodes={[
            { icon: "🔤", title: "حقل / عمود", sub: "Field (صفة)", color: "#0284C7" },
            { icon: "📄", title: "سجل / صف", sub: "Record (طالب)", color: "#4F46E5" },
            { icon: "📊", title: "ملف / جدول", sub: "Table / File", color: "#059669" },
            { icon: "🗄️", title: "قاعدة بيانات", sub: "Database", color: "#7C3AED" },
          ]}
        />
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
        <Scene02HierarchyStoryBeat frame={frame} fps={fps} />

        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 7, fontFamily: FONT_AR }}>
          {accessObjects.map((obj, idx) => {
            const st = accessStates[idx];
            return (
              <CueMotionBox key={obj.en} state={st}>
                <SurfaceCard
                  padding="8px 6px"
                  borderAccent={st.isActive ? p.accent : LIGHT_THEME.cardBorder}
                  bg={st.isActive ? "#F0F9FF" : "#FFFFFF"}
                  style={{
                    textAlign: "center",
                    boxShadow: st.isActive ? `0 8px 18px -6px ${p.accent}44, 0 0 0 2px ${p.accent}22` : undefined,
                  }}
                >
                  <div style={{ fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{obj.name}</div>
                  <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 10.5, fontWeight: 700, color: "#0284C7", margin: "2px 0" }}>
                    {obj.en}
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: LIGHT_THEME.textMuted }}>{obj.desc}</div>
                </SurfaceCard>
              </CueMotionBox>
            );
          })}
        </div>

        <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
          <Scene02AccessSpotlightBeat frame={frame} fps={fps} />

          <CueCalloutBanner
            state={examCalloutState}
            icon="⚠️"
            title="سؤال امتحان: القاعدة هي الملفات والبيانات، أما الـ DBMS فهو البرنامج الذي يديرها."
            accent="#DC2626"
            bg="#FEF2F2"
          />

          <CueMotionBox state={dbmsCardState}>
            <SurfaceCard borderAccent="#0284C744" padding="10px 14px">
              <div
                dir="rtl"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                  marginBottom: 6,
                  fontFamily: FONT_AR,
                }}
              >
                <span style={{ fontSize: 13.5, fontWeight: 900, color: "#0284C7" }}>
                  مخطط شكل (1-1): نظام إدارة قواعد البيانات <Ltr accent="#0284C7">DBMS</Ltr> كوسيط إداري
                </span>
                <span
                  style={{
                    background: boxDbms.isActive ? "#0284C7" : "#E0F2FE",
                    color: boxDbms.isActive ? "#FFFFFF" : "#0369A1",
                    border: "1.5px solid #0284C755",
                    borderRadius: 999,
                    padding: "2px 10px",
                    fontSize: 11.5,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}
                >
                  الوسيط الإداري
                </span>
              </div>
              <svg viewBox="0 0 620 112" style={{ width: "100%", height: 108, display: "block" }}>
                <g opacity={boxUsers.opacity}>
                  <rect
                    x="8"
                    y="18"
                    width="142"
                    height="74"
                    rx="14"
                    fill={boxUsers.isActive ? "#E0E7FF" : "#EEF2FF"}
                    stroke="#4F46E5"
                    strokeWidth={boxUsers.isActive ? "3.4" : "2"}
                  />
                  <text x="79" y="50" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="14" fontWeight="900" fill="#1E1B4B">المستخدمون</text>
                  <text x="79" y="72" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="12" fontWeight="700" fill="#4F46E5">والتطبيقات</text>
                </g>

                <path d="M 154 55 L 222 55" stroke="#0284C7" strokeWidth="3.5" strokeDasharray="6 5" opacity={usersToDbmsArrowOp} />
                <polygon points="220,48 234,55 220,62" fill="#0284C7" opacity={usersToDbmsArrowOp} />

                <g opacity={boxDbms.opacity}>
                  <rect
                    x="236"
                    y="10"
                    width="150"
                    height="90"
                    rx="16"
                    fill={boxDbms.isActive ? "#BAE6FD" : "#E0F2FE"}
                    stroke="#0284C7"
                    strokeWidth={boxDbms.isActive ? "3.8" : "2.5"}
                  />
                  <text x="311" y="47" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="20" fontWeight="900" fill="#0369A1">DBMS</text>
                  <text x="311" y="72" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="12.5" fontWeight="700" fill="#0F172A">البرنامج الوسيط</text>
                </g>

                <path d="M 390 55 L 458 55" stroke="#059669" strokeWidth="3.5" strokeDasharray="6 5" opacity={dbmsToDbArrowOp} />
                <polygon points="456,48 470,55 456,62" fill="#059669" opacity={dbmsToDbArrowOp} />

                <g opacity={boxDb.opacity}>
                  <rect
                    x="472"
                    y="18"
                    width="140"
                    height="74"
                    rx="14"
                    fill={boxDb.isActive ? "#D1FAE5" : "#ECFDF5"}
                    stroke="#059669"
                    strokeWidth={boxDb.isActive ? "3.4" : "2"}
                  />
                  <text x="542" y="50" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="14" fontWeight="900" fill="#064E3B">قاعدة البيانات</text>
                  <text x="542" y="72" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="12" fontWeight="700" fill="#059669">Data &amp; Files</text>
                </g>
              </svg>
            </SurfaceCard>
          </CueMotionBox>
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 03: 3-LEVEL DBMS ARCHITECTURE (100% SEMANTIC CUE SYNC + STORY BEATS)
// =========================================================================
const Scene03Architecture = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene3.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, {
    distance: 18,
    scaleFrom: 0.96,
    staggerExit: 3,
  });
  const layerStates = getGroupCueStates(frame, fps, duration, cues.layers, {
    dimOpacity: 0.36,
    activeScale: 1.02,
    distance: 22,
    scaleFrom: 0.92,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.independenceCallout, {
    distance: 20,
    scaleFrom: 0.94,
    activeScale: 1.015,
    staggerExit: 0,
  });

  const layers = [
    {
      num: "01",
      title: "المستوى الخارجي",
      en: "External / View Level",
      accent: "#4F46E5",
      bg: "#EEF2FF",
      desc: "الأقرب للمستخدم النهائي والتطبيقات والمبرمجين — شاشات العرض والواجهات.",
    },
    {
      num: "02",
      title: "المستوى المفاهيمي (المنطقي)",
      en: "Conceptual Level",
      accent: "#0284C7",
      bg: "#F0F9FF",
      desc: "يصممه مصمم القاعدة — يصف الكينونات والصفات والعلاقات وقوانين السلامة والسرية.",
    },
    {
      num: "03",
      title: "المستوى الداخلي (المادي)",
      en: "Internal / Physical Level",
      accent: "#059669",
      bg: "#ECFDF5",
      desc: "الأقرب لنظام التشغيل والأقراص — أماكن التخزين الفعلية والفهارس والبنى الفيزيائية.",
    },
  ];

  const renderLayerCard = (layer, idx) => {
    const st = layerStates[idx];
    if (!st.isEntered) return null;
    return (
      <CueMotionBox key={layer.num} state={st}>
        <SurfaceCard
          borderAccent={st.isActive ? layer.accent : `${layer.accent}55`}
          bg={st.isActive ? layer.bg : "#FFFFFF"}
          padding="13px 16px"
          style={{
            boxShadow: st.isActive
              ? `0 12px 24px -6px ${layer.accent}38, 0 0 0 2px ${layer.accent}24`
              : undefined,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              <span
                dir="ltr"
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                  fontWeight: 900,
                  background: layer.accent,
                  color: "#FFFFFF",
                  borderRadius: 8,
                  padding: "3px 9px",
                }}
              >
                {layer.num}
              </span>
              <span style={{ fontSize: 17.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
                {layer.title}
              </span>
            </div>
            <Ltr accent={layer.accent}>{layer.en}</Ltr>
          </div>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.5 }}>
            {layer.desc}
          </div>
        </SurfaceCard>
      </CueMotionBox>
    );
  };

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="المعمارية ثلاثية المستويات"
      sceneNum={3}
      from={from}
      duration={duration}
      audioFile="audio/scene3.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.layers[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.layers[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.layers[2].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.independenceCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="شكل (1-2) · ANSI-SPARC Architecture"
              title="ثلاثة مستويات لفصل التصميم عن التخزين"
              subtitle={
                <>
                  الهدف الذهبي هو تحقيق{" "}
                  <Ltr accent="#059669">Data Independence</Ltr> حتى تتطور الأقراص دون انهيار التطبيقات.
                </>
              }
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

      <div dir="rtl" style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 11, fontFamily: FONT_AR }}>
        <Scene03IntroBeat frame={frame} fps={fps} />

        {renderLayerCard(layers[0], 0)}

        <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 11 }}>
          <Scene03ExternalMockBeat frame={frame} fps={fps} />

          {renderLayerCard(layers[1], 1)}

          <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 11 }}>
            <Scene03ConceptualBlueprintBeat frame={frame} fps={fps} />

            {renderLayerCard(layers[2], 2)}

            <div style={{ position: "relative" }}>
              <Scene03PhysicalStripBeat frame={frame} fps={fps} />
              <CueCalloutBanner
                state={calloutState}
                icon="🛡️"
                title="الهدف الذهبي: فصل المستوى المنطقي عن المادي يحقق استقلالية البيانات Data Independence."
                accent="#059669"
                bg="#ECFDF5"
                pill={<CalmBadge label="سؤال أساسي" accent="#059669" bg="#D1FAE5" />}
              />
            </div>
          </div>
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 04: 9 OFFICIAL ERD SYMBOLS (SVG GRID · 100% SEMANTIC CUE SYNC + BEATS)
// =========================================================================
const ErdSymbolSvg = ({ kind, stroke = "#0F172A" }) => {
  if (kind === "strong_entity") {
    return (
      <svg viewBox="0 0 110 46" style={{ width: 96, height: 40 }}>
        <rect x="10" y="7" width="90" height="32" rx="4" fill="#EEF2FF" stroke={stroke} strokeWidth="2.5" />
      </svg>
    );
  }
  if (kind === "weak_entity") {
    return (
      <svg viewBox="0 0 110 46" style={{ width: 96, height: 40 }}>
        <rect x="7" y="5" width="96" height="36" rx="4" fill="#FEF2F2" stroke={stroke} strokeWidth="2" />
        <rect x="13" y="10" width="84" height="26" rx="2" fill="#FFFFFF" stroke={stroke} strokeWidth="2" />
      </svg>
    );
  }
  if (kind === "strong_rel") {
    return (
      <svg viewBox="0 0 110 46" style={{ width: 96, height: 40 }}>
        <polygon points="55,4 102,23 55,42 8,23" fill="#E0F2FE" stroke={stroke} strokeWidth="2.3" />
      </svg>
    );
  }
  if (kind === "weak_rel") {
    return (
      <svg viewBox="0 0 110 46" style={{ width: 96, height: 40 }}>
        <polygon points="55,3 104,23 55,43 6,23" fill="#FEF3C7" stroke={stroke} strokeWidth="2" />
        <polygon points="55,9 94,23 55,37 16,23" fill="#FFFFFF" stroke={stroke} strokeWidth="1.8" />
      </svg>
    );
  }
  if (kind === "simple_attr") {
    return (
      <svg viewBox="0 0 110 46" style={{ width: 96, height: 40 }}>
        <ellipse cx="55" cy="23" rx="42" ry="16" fill="#ECFDF5" stroke={stroke} strokeWidth="2.3" />
      </svg>
    );
  }
  if (kind === "key_attr") {
    return (
      <svg viewBox="0 0 110 46" style={{ width: 96, height: 40 }}>
        <ellipse cx="55" cy="23" rx="42" ry="16" fill="#FEF3C7" stroke={stroke} strokeWidth="2.3" />
        <text x="55" y="26" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="11" fontWeight="900" fill={stroke} textDecoration="underline">
          PK_ID
        </text>
      </svg>
    );
  }
  if (kind === "multi_attr") {
    return (
      <svg viewBox="0 0 110 46" style={{ width: 96, height: 40 }}>
        <ellipse cx="55" cy="23" rx="45" ry="18" fill="#F5F3FF" stroke={stroke} strokeWidth="2" />
        <ellipse cx="55" cy="23" rx="37" ry="12.5" fill="#FFFFFF" stroke={stroke} strokeWidth="1.8" />
      </svg>
    );
  }
  if (kind === "comp_attr") {
    return (
      <svg viewBox="0 0 110 46" style={{ width: 96, height: 40 }}>
        <line x1="34" y1="23" x2="18" y2="12" stroke={stroke} strokeWidth="1.8" />
        <line x1="76" y1="23" x2="92" y2="34" stroke={stroke} strokeWidth="1.8" />
        <ellipse cx="55" cy="23" rx="26" ry="12" fill="#E0F2FE" stroke={stroke} strokeWidth="2" />
        <ellipse cx="16" cy="11" rx="12" ry="7" fill="#FFFFFF" stroke={stroke} strokeWidth="1.6" />
        <ellipse cx="94" cy="35" rx="12" ry="7" fill="#FFFFFF" stroke={stroke} strokeWidth="1.6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 110 46" style={{ width: 96, height: 40 }}>
      <ellipse cx="55" cy="23" rx="42" ry="16" fill="#ECFDF5" stroke={stroke} strokeWidth="2.3" strokeDasharray="5 4" />
    </svg>
  );
};

const Scene04ErdSymbols = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene4.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, {
    distance: 18,
    scaleFrom: 0.96,
    staggerExit: 3,
  });
  const symbolStates = getGroupCueStates(frame, fps, duration, cues.symbols, {
    dimOpacity: 0.36,
    activeScale: 1.03,
    distance: 18,
    scaleFrom: 0.92,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.goldenRuleCallout, {
    distance: 18,
    scaleFrom: 0.94,
    activeScale: 1.015,
    staggerExit: 0,
  });

  const symbols = [
    { kind: "strong_entity", title: "كينونة قوية", ex: "مستطيل مفرد · الطالب", color: "#4F46E5" },
    { kind: "weak_entity", title: "كينونة ضعيفة", ex: "مستطيل مزدوج · الأبناء", color: "#DC2626" },
    { kind: "strong_rel", title: "علاقة قوية", ex: "معين مفرد · يدرس", color: "#0284C7" },
    { kind: "weak_rel", title: "علاقة ضعيفة", ex: "معين مزدوج · يعول", color: "#D97706" },
    { kind: "simple_attr", title: "صفة بسيطة", ex: "بيضوي · العمر", color: "#059669" },
    { kind: "key_attr", title: "صفة مفتاحية", ex: "تحتها خط · الرقم القومي", color: "#B45309" },
    { kind: "multi_attr", title: "متعددة القيم", ex: "بيضوي مزدوج · الهواتف", color: "#7C3AED" },
    { kind: "comp_attr", title: "صفة مركبة", ex: "متفرعة · الاسم/العنوان", color: "#0284C7" },
    { kind: "derived_attr", title: "صفة مشتقة", ex: "بيضوي متقطع · العمر", color: "#059669" },
  ];

  const renderSymbolRow = (slice, offset) => (
    <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 9, fontFamily: FONT_AR }}>
      {slice.map((sym, idx) => {
        const st = symbolStates[offset + idx];
        return (
          <CueMotionBox key={sym.kind} state={st}>
            <SurfaceCard
              padding="9px 8px"
              borderAccent={st.isActive ? sym.color : LIGHT_THEME.cardBorder}
              bg={st.isActive ? `${sym.color}12` : "#FFFFFF"}
              style={{
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
                boxShadow: st.isActive ? `0 8px 18px -6px ${sym.color}42, 0 0 0 2px ${sym.color}24` : undefined,
              }}
            >
              <ErdSymbolSvg kind={sym.kind} stroke={sym.color} />
              <div style={{ fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{sym.title}</div>
              <div style={{ fontSize: 11.2, fontWeight: 700, color: sym.color }}>{sym.ex}</div>
            </SurfaceCard>
          </CueMotionBox>
        );
      })}
    </div>
  );

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="الرموز التسعة لنموذج ERD"
      sceneNum={4}
      from={from}
      duration={duration}
      audioFile="audio/scene4.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.symbols[2].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.symbols[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.symbols[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.goldenRuleCallout.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.symbols[4].enterSec, fps)} leadFrames={1} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.symbols[5].enterSec, fps)} leadFrames={1} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.symbols[6].enterSec, fps)} leadFrames={1} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.symbols[7].enterSec, fps)} leadFrames={1} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.symbols[8].enterSec, fps)} leadFrames={1} volume={0.14} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="خريطة النظام قبل كتابة الكود"
              title="الرموز التسعة الرسمية في نموذج ERD"
              subtitle="احفظ شكل كل رمز ومثاله العملي: كينونة، علاقة، وخمسة أنواع من الصفات."
            />
          </div>
          <AnimatedSticker
            name="pencil"
            size={48}
            delay={secToFrame(cues.stickerPencil.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        <Scene04BlueprintIntroBeat frame={frame} fps={fps} />

        {renderSymbolRow(symbols.slice(0, 3), 0)}

        <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
          <Scene04EntityLiveBeat frame={frame} fps={fps} />

          {renderSymbolRow(symbols.slice(3, 6), 3)}

          <div style={{ position: "relative" }}>
            <Scene04AttrIntroBeat frame={frame} fps={fps} />
            {renderSymbolRow(symbols.slice(6, 9), 6)}
          </div>

          <CueCalloutBanner
            state={calloutState}
            icon="✨"
            title="القاعدة الذهبية: المزدوج يعني اعتماد/تعدد، والخط السفلي للمفتاح، والمتقطع للمحسوب!"
            accent="#059669"
            bg="#ECFDF5"
            pill={<CalmBadge label="9 رموز" accent="#7C3AED" bg="#EDE9FE" />}
          />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 05: PRIMARY KEY (PK) VS FOREIGN KEY (FK)
// =========================================================================
const Scene05KeysCompare = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene5.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const schemaState = getCueElementState(frame, fps, duration, cues.schemaCard, { distance: 20, exitFrames: 11 });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards, {
    dimOpacity: 0.42,
    dimScale: 0.99,
    activeScale: 1.022,
    distance: 22,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.examRuleCallout, { distance: 16, exitFrames: 10 });

  const pkSchemaStrength = getHighlightStrength(frame, fps, cues.schemaCard.pkHighlights);
  const fkSchemaStrength = getHighlightStrength(frame, fps, cues.schemaCard.fkHighlights);
  const pkBoxActive = pkSchemaStrength > 0.25;
  const fkBoxActive = fkSchemaStrength > 0.25;

  const compareData = [
    {
      badge: "فريد ولا يُترك فارغاً",
      title: "المفتاح الأساسي (PK)",
      accent: "#D97706",
      bg: "#FFFBEB",
      items: [
        "يميز كل صف بشكل مطلق (نزاهة كيانية).",
        "التكرار: ممنوع نهائياً.",
        <>القيمة الفارغة <Ltr accent="#DC2626">NULL</Ltr>: ممنوعة نهائياً.</>,
        "العدد: مفتاح أساسي واحد فقط بالجدول.",
      ],
    },
    {
      badge: "يربط الجداول معاً",
      title: "المفتاح الأجنبي (FK)",
      accent: "#0284C7",
      bg: "#F0F9FF",
      items: [
        "يربط الجدول الفرعي بـ PK جدول آخر (نزاهة إشارية).",
        "التكرار: مسموح (عدة طلاب بنفس القسم).",
        <>القيمة الفارغة <Ltr accent="#059669">NULL</Ltr>: مسموحة أحياناً.</>,
        "العدد: يمكن وجود أكثر من FK في الجدول.",
      ],
    },
  ];

  const isCalloutVisible = calloutState.isEntered;

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="المفتاح الأساسي PK مقابل الأجنبي FK"
      sceneNum={5}
      from={from}
      duration={duration}
      audioFile="audio/scene5.wav"
      enterSfx="whoosh_fast"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.schemaCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.compareCards[0].enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="whoosh_soft" at={secToFrame(cues.compareCards[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="click" at={secToFrame(cues.schemaCard.arcEnterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="alert" at={secToFrame(cues.examRuleCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="مقارنة امتحان ثابتة"
              title="المفتاح الأساسي (PK) مقابل الأجنبي (FK)"
              subtitle={
                <>
                  فرادة الكيان <Ltr accent="#D97706">PK</Ltr> مقابل النزاهة الإشارية{" "}
                  <Ltr accent="#0284C7">FK</Ltr> بين الجداول العلائقية.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="locked"
            size={48}
            delay={secToFrame(cues.stickerLocked.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <CueMotionBox state={schemaState}>
        <SurfaceCard borderAccent={fkBoxActive ? "#0284C7" : pkBoxActive ? "#D97706" : "#0284C744"} padding="10px 14px">
          <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", gap: 16, fontFamily: FONT_MONO, fontSize: 12 }}>
            <div
              style={{
                flex: 1,
                border: `2px solid ${pkBoxActive ? "#D97706" : "#D9770688"}`,
                borderRadius: 12,
                overflow: "hidden",
                boxShadow: pkBoxActive ? "0 8px 18px -6px #D9770655" : undefined,
              }}
            >
              <div style={{ background: pkBoxActive ? "#FDE68A" : "#FEF3C7", padding: "5px 10px", fontWeight: 900, color: "#92400E" }}>
                Departments (Parent)
              </div>
              <div style={{ padding: "6px 10px", color: "#0F172A", fontWeight: 700 }}>
                <span style={{ color: "#D97706", fontWeight: 900 }}>PK</span> Dept_ID | Dept_Name
              </div>
            </div>
            <div
              style={{
                flex: 1,
                border: `2px solid ${fkBoxActive ? "#0284C7" : "#0284C788"}`,
                borderRadius: 12,
                overflow: "hidden",
                boxShadow: fkBoxActive ? "0 8px 18px -6px #0284C755" : undefined,
              }}
            >
              <div style={{ background: fkBoxActive ? "#BAE6FD" : "#E0F2FE", padding: "5px 10px", fontWeight: 900, color: "#0369A1" }}>
                Students (Child)
              </div>
              <div style={{ padding: "6px 10px", color: "#0F172A", fontWeight: 700 }}>
                <span style={{ color: "#D97706" }}>PK</span> Student_ID | <span style={{ color: "#0284C7", fontWeight: 900 }}>FK</span> Dept_ID
              </div>
            </div>
          </div>
          <ConnectorArc
            x1={140}
            y1={20}
            x2={480}
            y2={20}
            curveOffset={24}
            height={54}
            color={fkBoxActive ? "#0284C7" : "#D97706"}
            label="PK -> FK (1:M)"
            delay={secToFrame(cues.schemaCard.arcEnterSec, fps)}
          />
        </SurfaceCard>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        <Scene05IntroBeat frame={frame} fps={fps} endSec={cues.compareCards[0].enterSec - 0.15} />

        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {compareData.map((col, idx) => {
            const st = compareStates[idx];
            return (
              <div key={col.title} style={{ position: "relative", minHeight: 224 }}>
                <CueMotionBox state={st}>
                  <SurfaceCard
                    padding="13px 14px"
                    borderAccent={st.isActive ? col.accent : `${col.accent}44`}
                    bg={st.isActive ? col.bg : "#FFFFFF"}
                    style={{
                      direction: "rtl",
                      height: "100%",
                      fontFamily: FONT_AR,
                      boxShadow: st.isActive ? `0 12px 24px -8px ${col.accent}35, 0 0 0 2px ${col.accent}22` : undefined,
                    }}
                  >
                    <div style={{ marginBottom: 8 }}>
                      <CalmBadge label={col.badge} accent={col.accent} bg={`${col.accent}1A`} />
                    </div>
                    <div style={{ fontSize: 16.5, fontWeight: 900, color: col.accent, marginBottom: 8 }}>{col.title}</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      {col.items.map((item, j) => (
                        <div key={j} style={{ fontSize: 13.4, fontWeight: 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.45, display: "flex", gap: 6 }}>
                          <span style={{ color: col.accent, fontWeight: 900 }}>•</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </SurfaceCard>
                </CueMotionBox>
                {idx === 1 && !st.isEntered && (
                  <Scene05PkSideBeat
                    frame={frame}
                    fps={fps}
                    startSec={cues.compareCards[0].enterSec + 0.3}
                    endSec={cues.compareCards[1].enterSec - 0.15}
                    noDupSec={cues.pkRuleTimes.noDupSec}
                    noNullSec={cues.pkRuleTimes.noNullSec}
                    oneOnlySec={cues.pkRuleTimes.oneOnlySec}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div style={{ position: "relative", minHeight: isCalloutVisible ? "auto" : 148, flex: isCalloutVisible ? 0 : 1 }}>
          <Scene05PkBottomDemoBeat
            frame={frame}
            fps={fps}
            startSec={cues.compareCards[0].enterSec + 0.3}
            endSec={cues.compareCards[1].enterSec - 0.05}
          />
          <Scene05IntegrityBottomBeat
            frame={frame}
            fps={fps}
            startSec={cues.compareCards[1].enterSec + 0.05}
            endSec={cues.examRuleCallout.enterSec - 0.1}
          />
          <CueCalloutBanner
            state={calloutState}
            icon="🔑"
            title="قاعدة الامتحان: الـ PK يميز كل صف ولا يقبل NULL، والـ FK يربط الجداول وقد يتكرر."
            accent="#DC2626"
            bg="#FEF2F2"
            pill={<CalmBadge label="سؤال مضمون" accent="#DC2626" bg="#FEE2E2" />}
          />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 06: RELATIONSHIP DEGREES & CARDINALITIES
// =========================================================================
const Scene06Relationships = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene6.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const degreeStates = getGroupCueStates(frame, fps, duration, cues.degrees, {
    dimOpacity: 0.45,
    dimScale: 0.97,
    activeScale: 1.04,
    distance: 14,
    exitFrames: 11,
  });
  const cardStates = getGroupCueStates(frame, fps, duration, cues.cards, {
    dimOpacity: 0.34,
    dimScale: 0.985,
    activeScale: 1.022,
    distance: 18,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.breakCallout, { distance: 16, exitFrames: 10 });

  const degrees = [
    { en: "Unary", ar: "أحادية" },
    { en: "Binary", ar: "ثنائية" },
    { en: "Ternary", ar: "ثلاثية" },
    { en: "n-ary", ar: "ن من الكينونات" },
  ];

  const cards = [
    {
      en: "1:1",
      ar: "واحد لواحد",
      ex: "المدير ↔ القسم | المواطن ↔ الرقم الوطني",
      color: "#4F46E5",
      svg: (
        <svg viewBox="0 0 240 52" style={{ width: "100%", height: 48, direction: "ltr" }}>
          <rect x="6" y="12" width="66" height="28" rx="6" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="39" y="30" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#1E1B4B">المدير</text>
          <line x1="72" y1="26" x2="100" y2="26" stroke="#4F46E5" strokeWidth="2" />
          <polygon points="120,8 142,26 120,44 98,26" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="120" y="30" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="10" fontWeight="900" fill="#4F46E5" style={{ direction: "ltr", unicodeBidi: "isolate" }}>1:1</text>
          <line x1="142" y1="26" x2="168" y2="26" stroke="#4F46E5" strokeWidth="2" />
          <rect x="168" y="12" width="66" height="28" rx="6" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="201" y="30" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#1E1B4B">القسم</text>
        </svg>
      ),
    },
    {
      en: "1:M",
      ar: "واحد لمتعدد",
      ex: "القسم يضم عدة موظفين (الأكثر شيوعاً)",
      color: "#0284C7",
      svg: (
        <svg viewBox="0 0 240 52" style={{ width: "100%", height: 48, direction: "ltr" }}>
          <rect x="6" y="12" width="66" height="28" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <text x="39" y="30" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#0369A1">القسم</text>
          <line x1="72" y1="26" x2="98" y2="26" stroke="#0284C7" strokeWidth="2" />
          <polygon points="120,8 142,26 120,44 98,26" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2" />
          <text x="120" y="30" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="10" fontWeight="900" fill="#0284C7" style={{ direction: "ltr", unicodeBidi: "isolate" }}>1:M</text>
          <line x1="142" y1="26" x2="168" y2="26" stroke="#0284C7" strokeWidth="2" />
          <rect x="168" y="12" width="66" height="28" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <text x="201" y="30" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#0369A1">الموظفون</text>
        </svg>
      ),
    },
    {
      en: "M:M",
      ar: "متعدد لمتعدد",
      ex: <>تُكسر بجدول وسيط إلى علاقتي <Ltr accent="#059669">1:M</Ltr></>,
      color: "#059669",
      svg: (
        <svg viewBox="0 0 240 52" style={{ width: "100%", height: 48, direction: "ltr" }}>
          <rect x="4" y="12" width="58" height="28" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="33" y="30" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="10.5" fontWeight="900" fill="#065F46">موظفون</text>
          <line x1="62" y1="26" x2="80" y2="26" stroke="#059669" strokeWidth="2" />
          <rect x="80" y="9" width="80" height="34" rx="6" fill="#D1FAE5" stroke="#059669" strokeWidth="2.4" />
          <text x="120" y="24" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="9.5" fontWeight="900" fill="#064E3B">جدول وسيط</text>
          <text x="120" y="37" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="9" fontWeight="700" fill="#059669" style={{ direction: "ltr", unicodeBidi: "isolate" }}>1:M | 1:M</text>
          <line x1="160" y1="26" x2="178" y2="26" stroke="#059669" strokeWidth="2" />
          <rect x="178" y="12" width="58" height="28" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="207" y="30" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="10.5" fontWeight="900" fill="#065F46">مشاريع</text>
        </svg>
      ),
    },
    {
      en: "Recursive",
      ar: "دائرية",
      ex: "الكينونة مع نفسها: موظف يشرف على موظف",
      color: "#7C3AED",
      svg: (
        <svg viewBox="0 0 240 52" style={{ width: "100%", height: 48, direction: "ltr" }}>
          <rect x="24" y="12" width="84" height="28" rx="6" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" />
          <text x="66" y="30" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#4C1D95">الموظفون</text>
          <path d="M 108 18 C 165 2, 165 50, 108 34" fill="none" stroke="#7C3AED" strokeWidth="2.3" />
          <polygon points="113,30 105,34 113,39" fill="#7C3AED" />
          <text x="184" y="30" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="10.5" fontWeight="900" fill="#7C3AED">يشرف / يتزوج</text>
        </svg>
      ),
    },
  ];

  const degreeTimes = cues.degrees.map((d) => d.enterSec);
  const cardsStarted = cardStates[0].isEntered;
  const row2Started = cardStates[2].isEntered;

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="درجة العلاقة وأنواعها"
      sceneNum={6}
      from={from}
      duration={duration}
      audioFile="audio/scene6.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="tick" at={secToFrame(cues.degrees[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.cards[0].enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="click" at={secToFrame(cues.cards[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="whoosh_fast" at={secToFrame(cues.cards[2].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.breakCallout.enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.cards[3].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="معين العلاقة (Relationship)"
              title="درجات العلاقات وأنواع الارتباط الأربعة"
              subtitle="الدرجة تُقاس بعدد الكينونات المشاركة، والـ n-ary تعني ن من الكينونات وليس من العلاقات."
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

      <div dir="rtl" style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
        {degrees.map((d, idx) => {
          const degState = degreeStates[idx];
          return (
            <CueMotionBox key={d.en} state={degState}>
              <div
                dir="rtl"
                style={{
                  fontFamily: FONT_AR,
                  fontSize: 12,
                  fontWeight: 800,
                  background: degState.isActive ? "#0284C7" : "#FFFFFF",
                  color: degState.isActive ? "#FFFFFF" : "#0284C7",
                  border: "1.5px solid #0284C755",
                  borderRadius: 999,
                  padding: "4px 11px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  boxShadow: degState.isActive ? "0 6px 14px -4px #0284C750" : undefined,
                }}
              >
                <span dir="ltr" style={{ fontFamily: FONT_MONO, fontWeight: 900, unicodeBidi: "isolate" }}>{d.en}</span>
                <span>({d.ar})</span>
              </div>
            </CueMotionBox>
          );
        })}
      </div>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        {!cardsStarted && (
          <Scene06DegreesVisualBeat
            frame={frame}
            fps={fps}
            endSec={cues.cards[0].enterSec - 0.15}
            degreeTimes={degreeTimes}
          />
        )}

        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontFamily: FONT_AR }}>
          {cards.slice(0, 2).map((c, idx) => {
            const st = cardStates[idx];
            return (
              <div key={c.en} style={{ position: "relative", minHeight: cardsStarted ? 132 : 0 }}>
                <CueMotionBox state={st}>
                  <SurfaceCard
                    padding="11px 12px"
                    borderAccent={st.isActive ? c.color : `${c.color}44`}
                    bg={st.isActive ? `${c.color}0D` : "#FFFFFF"}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                      boxShadow: st.isActive ? `0 12px 24px -6px ${c.color}38, 0 0 0 2px ${c.color}28` : undefined,
                    }}
                  >
                    <div
                      dir="rtl"
                      style={{
                        fontFamily: FONT_AR,
                        fontSize: 13.8,
                        fontWeight: 900,
                        color: c.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 5,
                      }}
                    >
                      <span dir="ltr" style={{ fontFamily: FONT_MONO, unicodeBidi: "isolate" }}>{c.en}</span>
                      <span>({c.ar})</span>
                    </div>
                    {c.svg}
                    <div style={{ fontSize: 12.2, fontWeight: 700, color: LIGHT_THEME.textSecondary, textAlign: "center" }}>
                      {c.ex}
                    </div>
                  </SurfaceCard>
                </CueMotionBox>
                {idx === 1 && !st.isEntered && (
                  <Scene06OneToOneSideBeat
                    frame={frame}
                    fps={fps}
                    startSec={cues.cards[0].enterSec + 0.25}
                    endSec={cues.cards[1].enterSec - 0.15}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
          {cardsStarted && !row2Started && (
            <Scene06CommonBottomBeat
              frame={frame}
              fps={fps}
              startSec={cues.cards[0].enterSec + 0.2}
              oneToMSec={cues.cards[1].enterSec}
              endSec={cues.cards[2].enterSec - 0.05}
            />
          )}

          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontFamily: FONT_AR }}>
            {cards.slice(2, 4).map((c, offset) => {
              const idx = offset + 2;
              const st = cardStates[idx];
              return (
                <div key={c.en} style={{ position: "relative", minHeight: row2Started ? 132 : 0 }}>
                  <CueMotionBox state={st}>
                    <SurfaceCard
                      padding="11px 12px"
                      borderAccent={st.isActive ? c.color : `${c.color}44`}
                      bg={st.isActive ? `${c.color}0D` : "#FFFFFF"}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                        boxShadow: st.isActive ? `0 12px 24px -6px ${c.color}38, 0 0 0 2px ${c.color}28` : undefined,
                      }}
                    >
                      <div
                        dir="rtl"
                        style={{
                          fontFamily: FONT_AR,
                          fontSize: 13.8,
                          fontWeight: 900,
                          color: c.color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 5,
                        }}
                      >
                        <span dir="ltr" style={{ fontFamily: FONT_MONO, unicodeBidi: "isolate" }}>{c.en}</span>
                        <span>({c.ar})</span>
                      </div>
                      {c.svg}
                      <div style={{ fontSize: 12.2, fontWeight: 700, color: LIGHT_THEME.textSecondary, textAlign: "center" }}>
                        {c.ex}
                      </div>
                    </SurfaceCard>
                  </CueMotionBox>
                  {idx === 3 && !st.isEntered && (
                    <Scene06MmSideBeat
                      frame={frame}
                      fps={fps}
                      startSec={cues.cards[2].enterSec + 0.25}
                      endSec={cues.cards[3].enterSec - 0.15}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ position: "relative", minHeight: calloutState.isEntered ? "auto" : row2Started ? 155 : 0, flex: row2Started && !calloutState.isEntered ? 1 : 0 }}>
            <Scene06BreakMMBottomBeat
              frame={frame}
              fps={fps}
              startSec={cues.cards[2].enterSec + 0.25}
              endSec={cues.breakCallout.enterSec - 0.08}
            />
            <CueCalloutBanner
              state={calloutState}
              icon="🧩"
              title={
                <>
                  تذكير مهم: علاقة <Ltr accent="#059669">M:M</Ltr> تُكسر دائماً بكينونة مركبة (جدول وسيط) إلى علاقتي{" "}
                  <Ltr accent="#059669">1:M</Ltr>.
                </>
              }
              accent="#059669"
              bg="#ECFDF5"
              pill={<CalmBadge label="فك M:M" accent="#059669" bg="#D1FAE5" />}
            />
          </div>
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 07: 5 DBMS TYPES
// =========================================================================
const Scene07DbmsTypes = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene7.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const typeStates = getGroupCueStates(frame, fps, duration, cues.types, {
    dimOpacity: 0.42,
    dimScale: 0.99,
    activeScale: 1.015,
    distance: 18,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout, { distance: 16, exitFrames: 10 });

  const types = [
    {
      num: "1",
      name: "النظم العلائقية (Relational)",
      color: "#4F46E5",
      desc: "جداول ثنائية (صفوف وأعمدة) — الأسهل تصميماً والأعلى مرونة للاستعلامات الفورية ودمج البيانات.",
    },
    {
      num: "2",
      name: "النظم الهرمية (Hierarchical)",
      color: "#0284C7",
      desc: (
        <>
          بنية شجرية من أب وابن (<Ltr accent="#0284C7">Parent/Child</Ltr>) تدعم علاقة واحد لمتعدد{" "}
          <Ltr accent="#0284C7">1:M</Ltr> فقط.
        </>
      ),
    },
    {
      num: "3",
      name: "النظم الشبكية (Network)",
      color: "#059669",
      desc: (
        <>
          الأقدم والأقدر على رسم علاقات متعدد لمتعدد <Ltr accent="#059669">M:M</Ltr> مباشرة كالطلاب والمساقات.
        </>
      ),
    },
    {
      num: "4",
      name: "الموجهة للكائنات (OODB · الجيل 4)",
      color: "#7C3AED",
      desc: "تدعم الصوت والصورة و Java والبيانات الدائرية؛ تنتشر في التجارة والمالية.",
    },
    {
      num: "5",
      name: "العلائقية المهجنة (Object-Relational)",
      color: "#D97706",
      desc: "تجمع قوة الجداول العلائقية مع مرونة الكائنات والوسائط المعقدة.",
    },
  ];

  const showDemoArea = !calloutState.isEntered;

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="الأنواع الخمسة لنظم DBMS"
      sceneNum={7}
      from={from}
      duration={duration}
      audioFile="audio/scene7.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="tick" at={secToFrame(cues.types[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.types[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="click" at={secToFrame(cues.types[2].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.types[3].enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.types[4].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="تطور نماذج قواعد البيانات"
              title="أنواع نظم إدارة قواعد البيانات الخمسة"
              subtitle="من الشجرة الهرمية والشبكة القديمة إلى العلائقي المرن والشيئي المهجن."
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
        <Scene07IntroBeat frame={frame} fps={fps} endSec={cues.types[0].enterSec - 0.15} />

        {types.map((item, idx) => {
          const st = typeStates[idx];
          if (!st.isEntered) return null;
          return (
            <CueMotionBox key={item.num} state={st}>
              <SurfaceCard
                padding="9px 13px"
                borderAccent={st.isActive ? item.color : LIGHT_THEME.cardBorder}
                bg={st.isActive ? `${item.color}10` : "#FFFFFF"}
                style={{
                  direction: "rtl",
                  display: "flex",
                  alignItems: "center",
                  gap: 11,
                  boxShadow: st.isActive ? `0 8px 20px -6px ${item.color}36` : undefined,
                }}
              >
                <div
                  dir="ltr"
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 9,
                    background: st.isActive ? item.color : `${item.color}1C`,
                    color: st.isActive ? "#FFFFFF" : item.color,
                    fontFamily: FONT_MONO,
                    fontWeight: 900,
                    fontSize: 15,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {item.num}
                </div>
                <div style={{ fontFamily: FONT_AR }}>
                  <div style={{ fontSize: 14.8, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{item.name}</div>
                  <div style={{ fontSize: 12.6, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.38 }}>
                    {item.desc}
                  </div>
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}

        {showDemoArea && (
          <div style={{ position: "relative", flex: 1, minHeight: 150 }}>
            <Scene07StageDemoBeat
              frame={frame}
              fps={fps}
              stage="rel"
              startSec={cues.types[0].enterSec}
              endSec={cues.types[1].enterSec + 0.12}
            />
            <Scene07StageDemoBeat
              frame={frame}
              fps={fps}
              stage="hier"
              startSec={cues.types[1].enterSec - 0.18}
              endSec={cues.types[2].enterSec + 0.12}
            />
            <Scene07StageDemoBeat
              frame={frame}
              fps={fps}
              stage="net"
              startSec={cues.types[2].enterSec - 0.2}
              endSec={cues.types[3].enterSec + 0.12}
            />
            <Scene07StageDemoBeat
              frame={frame}
              fps={fps}
              stage="oodb"
              startSec={cues.types[3].enterSec - 0.2}
              endSec={cues.types[4].enterSec - 0.02}
            />
          </div>
        )}

        {calloutState.isEntered && (
          <CueCalloutBanner
            state={calloutState}
            icon="🏆"
            title="الأكثر شيوعاً: العلائقي (Relational) لمرونته، والشيئي (OODB) للوسائط المتعددة."
            accent="#4F46E5"
            bg="#EEF2FF"
            pill={<CalmBadge label="5 نماذج" accent="#4F46E5" bg="#E0E7FF" />}
          />
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 08: ORGANIZATIONAL ELEMENTS & TEAM ROLES
// =========================================================================
const Scene08TeamRoles = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene8.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const pipelineContainerState = getCueElementState(frame, fps, duration, cues.pipelineContainer, { distance: 18, exitFrames: 11 });
  const pipelineNodeStates = getGroupCueStates(frame, fps, duration, cues.pipelineNodes, {
    dimOpacity: 0.45,
    dimScale: 0.96,
    activeScale: 1.05,
    distance: 14,
    exitFrames: 11,
  });
  const roleStates = getGroupCueStates(frame, fps, duration, cues.roles, {
    dimOpacity: 0.42,
    dimScale: 0.99,
    activeScale: 1.015,
    distance: 18,
    exitFrames: 11,
  });

  const pipeArrowsActive = getHighlightStrength(frame, fps, cues.pipelineArrowWindows) > 0.25;
  const rolesStarted = roleStates[0].isEntered;
  const allRolesEntered = roleStates[4].isEntered;

  const roles = [
    { role: "إدارة البيانات (Data Admin)", task: "الاستراتيجيات والسياسات وقاموس البيانات على مستوى المنظمة.", color: "#4F46E5" },
    { role: "مدير القاعدة (DBA)", task: "متطلبات الأجهزة/البرمجيات، الأمان، الصلاحيات، ومراقبة الأداء.", color: "#DC2626" },
    { role: "مصمم القاعدة (Designer)", task: "طبيعة البيانات، التراكيب المنطقية، وشاشات التخاطب.", color: "#0284C7" },
    { role: "مبرمج القاعدة (Programmer)", task: "كتابة البرامج وتنفيذها وتصميم شاشات الإدخال والتقارير.", color: "#059669" },
    { role: "المستخدم النهائي (End-User)", task: "عادي (يحتاج تدريباً) أو خبير (يتعامل مع الأدوات المتقدمة).", color: "#7C3AED" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="العناصر التنظيمية وفريق العمل"
      sceneNum={8}
      from={from}
      duration={duration}
      audioFile="audio/scene8.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.pipelineContainer.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.pipelineNodes[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.roles[0].enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="alert" at={secToFrame(cues.roles[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="click" at={secToFrame(cues.roles[2].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="click" at={secToFrame(cues.roles[3].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.roles[4].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="إدارة البيانات مقابل DBA"
              title="العناصر التنظيمية الأربعة وأدوار الفريق"
              subtitle="الفرق الدقيق بين التخطيط الاستراتيجي، التشغيل والأمن، التصميم المنطقي، والبرمجة."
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

      <CueMotionBox state={pipelineContainerState}>
        <PipelineNodesDiagram
          accent="#4F46E5"
          animateArrows={pipeArrowsActive}
          nodeStates={pipelineNodeStates}
          nodes={[
            { icon: "📋", title: "إدارة البيانات", sub: "Data Admin", color: "#4F46E5" },
            { icon: "📐", title: "منهجية النمذجة", sub: "Modeling", color: "#0284C7" },
            { icon: "🖥️", title: "التقنية والبرمجيات", sub: "4 Categories", color: "#059669" },
            { icon: "👥", title: "العنصر البشري", sub: "DB Team", color: "#7C3AED" },
          ]}
        />
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {!rolesStarted && (
          <Scene08PillarsStoryBeat
            frame={frame}
            fps={fps}
            endSec={cues.roles[0].enterSec - 0.15}
            pillarTimes={cues.pipelineNodes.map((n) => n.enterSec)}
          />
        )}

        {roles.map((r, idx) => {
          const st = roleStates[idx];
          if (!st.isEntered) return null;
          return (
            <CueMotionBox key={r.role} state={st}>
              <SurfaceCard
                padding="9px 12px"
                borderAccent={st.isActive ? r.color : `${r.color}44`}
                bg={st.isActive ? `${r.color}0E` : "#FFFFFF"}
                style={{
                  direction: "rtl",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                  boxShadow: st.isActive ? `0 8px 18px -6px ${r.color}36` : undefined,
                }}
              >
                <div style={{ fontFamily: FONT_AR }}>
                  <div style={{ fontSize: 13.8, fontWeight: 900, color: r.color }}>{r.role}</div>
                  <div style={{ fontSize: 12.6, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{r.task}</div>
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}

        {rolesStarted && !allRolesEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 150 }}>
            <Scene08DbaSpotlightBeat
              frame={frame}
              fps={fps}
              startSec={cues.roles[1].enterSec - 0.1}
              endSec={cues.roles[2].enterSec + 0.08}
            />
            <Scene08DesignerSpotlightBeat
              frame={frame}
              fps={fps}
              startSec={cues.roles[2].enterSec - 0.12}
              endSec={cues.roles[3].enterSec + 0.08}
            />
            <Scene08ProgrammerStripBeat
              frame={frame}
              fps={fps}
              startSec={cues.roles[3].enterSec - 0.12}
              endSec={cues.roles[4].enterSec - 0.02}
            />
          </div>
        )}

        {roleStates[4].isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 105 }}>
            <Scene08EndUserStripBeat
              frame={frame}
              fps={fps}
              startSec={cues.roles[4].enterSec - 0.1}
              endSec={duration / fps - 0.35}
            />
          </div>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 09: PROS, CONS & INFORMATION BANKS
// =========================================================================
const Scene09ProsConsBank = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene9.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.prosCons, {
    dimOpacity: 0.42,
    dimScale: 0.99,
    activeScale: 1.022,
    distance: 20,
    exitFrames: 11,
  });
  const infoBankContainerState = getCueElementState(frame, fps, duration, cues.infoBankContainer, { distance: 18, exitFrames: 11 });
  const infoBankNodeStates = getGroupCueStates(frame, fps, duration, cues.infoBankNodes, {
    dimOpacity: 0.45,
    dimScale: 0.96,
    activeScale: 1.05,
    distance: 14,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.bankCallout, { distance: 16, exitFrames: 10 });

  const infoArrowsActive = getHighlightStrength(frame, fps, cues.infoBankArrowWindows) > 0.25;
  const compareStarted = compareStates[0].isEntered;
  const infoBankStarted = infoBankContainerState.isEntered;

  const compareCols = [
    {
      badge: "6 مزايا كبرى",
      title: "مزايا DBMS",
      accent: "#059669",
      bg: "#ECFDF5",
      items: [
        "1. إزالة التكرار 2. استقلالية البيانات",
        "3. استرداد سريع 4. تحسين الأمن",
        "5. ربط البيانات المتصلة 6. التنميط",
      ],
    },
    {
      badge: "3 عيوب واضحة",
      title: "عيوب وتكاليف DBMS",
      accent: "#DC2626",
      bg: "#FEF2F2",
      items: [
        "1. تعقيد البرامج وارتفاع تكلفتها.",
        "2. الحاجة الدائمة لكادر فني مؤهل.",
        "3. تطلب قدر كبير من الموارد المادية.",
      ],
    },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="المزايا والعيوب وبنوك المعلومات"
      sceneNum={9}
      from={from}
      duration={duration}
      audioFile="audio/scene9.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.prosCons[0].enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="alert" at={secToFrame(cues.prosCons[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="shimmer" at={secToFrame(cues.infoBankContainer.enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.bankCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="التقييم المؤسسي + شكل (1-9)"
              title="مزايا وعيوب DBMS وبنوك المعلومات"
              subtitle="6 مزايا استراتيجية مقابل 3 تحديات، وتكامل قواعد البيانات لبناء بنك المعلومات."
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        {!compareStarted && (
          <Scene09QuestionBeat frame={frame} fps={fps} endSec={cues.prosCons[0].enterSec - 0.15} />
        )}

        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {compareCols.map((col, idx) => {
            const st = compareStates[idx];
            return (
              <div key={col.title} style={{ position: "relative", minHeight: compareStarted ? 200 : 0 }}>
                <CueMotionBox state={st}>
                  <SurfaceCard
                    padding="13px 14px"
                    borderAccent={st.isActive ? col.accent : `${col.accent}44`}
                    bg={st.isActive ? col.bg : "#FFFFFF"}
                    style={{
                      direction: "rtl",
                      height: "100%",
                      fontFamily: FONT_AR,
                      boxShadow: st.isActive ? `0 12px 24px -8px ${col.accent}35, 0 0 0 2px ${col.accent}22` : undefined,
                    }}
                  >
                    <div style={{ marginBottom: 8 }}>
                      <CalmBadge label={col.badge} accent={col.accent} bg={`${col.accent}1A`} />
                    </div>
                    <div style={{ fontSize: 16.5, fontWeight: 900, color: col.accent, marginBottom: 8 }}>{col.title}</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      {col.items.map((item, j) => (
                        <div key={j} style={{ fontSize: 13.4, fontWeight: 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.48, display: "flex", gap: 6 }}>
                          <span style={{ color: col.accent, fontWeight: 900 }}>•</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </SurfaceCard>
                </CueMotionBox>
                {idx === 1 && !st.isEntered && (
                  <Scene09ProsSideBeat
                    frame={frame}
                    fps={fps}
                    startSec={cues.prosCons[0].enterSec + 0.25}
                    endSec={cues.prosCons[1].enterSec - 0.15}
                    proItemTimes={cues.proItemTimes}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div style={{ position: "relative", flex: 1, minHeight: infoBankStarted ? "auto" : compareStarted ? 155 : 0, display: "flex", flexDirection: "column", gap: 10 }}>
          {compareStarted && !compareStates[1].isEntered && (
            <Scene09ProsBottomBeat
              frame={frame}
              fps={fps}
              startSec={cues.prosCons[0].enterSec + 0.2}
              endSec={cues.prosCons[1].enterSec - 0.05}
            />
          )}
          {compareStates[1].isEntered && !infoBankStarted && (
            <Scene09ConsBottomBeat
              frame={frame}
              fps={fps}
              startSec={cues.prosCons[1].enterSec + 0.05}
              endSec={cues.infoBankContainer.enterSec - 0.08}
            />
          )}

          <CueMotionBox state={infoBankContainerState}>
            <PipelineNodesDiagram
              accent="#0284C7"
              animateArrows={infoArrowsActive}
              nodeStates={infoBankNodeStates}
              nodes={[
                { icon: "🌐", title: "شبكة معلومات", sub: "Info Network", color: "#4F46E5" },
                { icon: "🏛️", title: "بنك المعلومات", sub: "Info Bank", color: "#0284C7" },
                { icon: "🗄️", title: "قواعد بيانات", sub: "Databases", color: "#059669" },
                { icon: "🗂️", title: "ملفات وفهارس", sub: "Files/Indexes", color: "#7C3AED" },
              ]}
            />
          </CueMotionBox>

          <CueCalloutBanner
            state={calloutState}
            icon="🏛️"
            title="أمثلة بنوك المعلومات: بنك نيويورك تايمز وبنك معلومات الأمانة لجامعة الدول العربية."
            accent="#4F46E5"
            bg="#EEF2FF"
            pill={<CalmBadge label="6 مزايا vs 3" accent="#059669" bg="#D1FAE5" />}
          />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 10: DISTANCE LEARNING CASE STUDY (FIG 1-10)
// =========================================================================
const Scene10CaseStudy = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene10.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const erdCardState = getCueElementState(frame, fps, duration, cues.erdCard, { distance: 18, exitFrames: 11 });
  const entityStates = getGroupCueStates(frame, fps, duration, cues.entities, {
    dimOpacity: 0.36,
    dimScale: 1.0,
    activeScale: 1.0,
    distance: 0,
    exitFrames: 10,
  });
  const colTypesCardState = getCueElementState(frame, fps, duration, cues.colTypesCard, { distance: 18, exitFrames: 11 });
  const colTypeStates = getGroupCueStates(frame, fps, duration, cues.colTypes, {
    dimOpacity: 0.48,
    dimScale: 0.98,
    activeScale: 1.04,
    distance: 10,
    exitFrames: 10,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.relCallout, { distance: 16, exitFrames: 10 });

  const mmLineState = getCueElementState(frame, fps, duration, cues.relations.mmLine, { distance: 0, exitFrames: 10 });
  const oneToMLineState = getCueElementState(frame, fps, duration, cues.relations.oneToMLine, { distance: 0, exitFrames: 10 });
  const oneToOneLineState = getCueElementState(frame, fps, duration, cues.relations.oneToOneLine, { distance: 0, exitFrames: 10 });
  const profCourseLineState = getCueElementState(frame, fps, duration, cues.relations.profCourseLine, { distance: 0, exitFrames: 10 });

  const entities = [
    { ar: "الطالب", en: "Student", x: 35, y: 20, col: "#4F46E5" },
    { ar: "الأستاذ", en: "Professor", x: 245, y: 20, col: "#0284C7" },
    { ar: "المقرر", en: "Course", x: 455, y: 20, col: "#059669" },
    { ar: "المحاضرة", en: "Lecture", x: 35, y: 120, col: "#7C3AED" },
    { ar: "الحاسوب", en: "Computer", x: 245, y: 120, col: "#D97706" },
    { ar: "المدير", en: "Manager", x: 455, y: 120, col: "#DC2626" },
  ];

  const colTypes = [
    { k: "الرقم الأكاديمي", t: "Integer (عدد صحيح)" },
    { k: "الاسم الكامل", t: "Text / String (نص)" },
    { k: "تاريخ الميلاد", t: "Date (تاريخ)" },
    { k: "الحالة الاجتماعية", t: "Boolean (منطقي)" },
    { k: "المعدل التراكمي GPA", t: "Decimal (عدد عشري)" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="دراسة حالة التعليم عن بعد"
      sceneNum={10}
      from={from}
      duration={duration}
      audioFile="audio/scene10.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.erdCard.enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.colTypesCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.colTypes[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.relCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="شكل (1-10) · 6 كينونات و 12 علاقة"
              title="نظام التعليم عن بعد — من الفكرة إلى ERD"
              subtitle="تحديد الكينونات الست، أنواع البيانات في الأعمدة، والعلاقات الاثنتي عشرة."
            />
          </div>
          <AnimatedSticker
            name="graduation_cap"
            size={48}
            delay={secToFrame(cues.stickerGrad.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="tumble"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        {!erdCardState.isEntered && (
          <Scene10IntroBeat frame={frame} fps={fps} endSec={cues.erdCard.enterSec - 0.15} />
        )}

        <CueMotionBox state={erdCardState}>
          <SurfaceCard borderAccent="#05966944" padding="10px 12px">
            <svg viewBox="0 0 620 185" style={{ width: "100%", height: 175, display: "block", direction: "ltr" }}>
              {mmLineState.isEntered && (
                <g opacity={mmLineState.opacity}>
                  <line
                    x1="165"
                    y1="44"
                    x2="245"
                    y2="44"
                    stroke="#4F46E5"
                    strokeWidth={mmLineState.isActive ? "3.4" : "2.4"}
                    strokeDasharray="5 4"
                  />
                  <rect x="180" y="18" width="50" height="20" rx="6" fill={mmLineState.isActive ? "#4F46E5" : "#EEF2FF"} />
                  <text
                    x="205"
                    y="32"
                    textAnchor="middle"
                    fontFamily="Liberation Mono, monospace"
                    fontSize="10.5"
                    fontWeight="900"
                    fill={mmLineState.isActive ? "#FFFFFF" : "#4F46E5"}
                    style={{ direction: "ltr", unicodeBidi: "isolate" }}
                  >
                    M:M
                  </text>
                </g>
              )}

              {profCourseLineState.isEntered && (
                <g opacity={profCourseLineState.opacity}>
                  <line
                    x1="375"
                    y1="44"
                    x2="455"
                    y2="44"
                    stroke="#0284C7"
                    strokeWidth={profCourseLineState.isActive ? "3.4" : "2.4"}
                    strokeDasharray="5 4"
                  />
                </g>
              )}

              {oneToMLineState.isEntered && (
                <g opacity={oneToMLineState.opacity}>
                  <line
                    x1="310"
                    y1="68"
                    x2="100"
                    y2="120"
                    stroke="#7C3AED"
                    strokeWidth={oneToMLineState.isActive ? "3.2" : "2.2"}
                  />
                  <rect x="172" y="79" width="50" height="20" rx="6" fill={oneToMLineState.isActive ? "#7C3AED" : "#F5F3FF"} />
                  <text
                    x="197"
                    y="93"
                    textAnchor="middle"
                    fontFamily="Liberation Mono, monospace"
                    fontSize="10.5"
                    fontWeight="900"
                    fill={oneToMLineState.isActive ? "#FFFFFF" : "#7C3AED"}
                    style={{ direction: "ltr", unicodeBidi: "isolate" }}
                  >
                    1:M
                  </text>
                </g>
              )}

              {oneToOneLineState.isEntered && (
                <g opacity={oneToOneLineState.opacity}>
                  <line
                    x1="375"
                    y1="144"
                    x2="455"
                    y2="144"
                    stroke="#DC2626"
                    strokeWidth={oneToOneLineState.isActive ? "3.4" : "2.4"}
                  />
                  <rect x="392" y="120" width="46" height="20" rx="6" fill={oneToOneLineState.isActive ? "#DC2626" : "#FEE2E2"} />
                  <text
                    x="415"
                    y="134"
                    textAnchor="middle"
                    fontFamily="Liberation Mono, monospace"
                    fontSize="10.5"
                    fontWeight="900"
                    fill={oneToOneLineState.isActive ? "#FFFFFF" : "#DC2626"}
                    style={{ direction: "ltr", unicodeBidi: "isolate" }}
                  >
                    1:1
                  </text>
                </g>
              )}

              {entities.map((ent, idx) => {
                const st = entityStates[idx];
                if (!st.isEntered) return null;
                return (
                  <g key={ent.en} opacity={st.opacity}>
                    <rect
                      x={ent.x}
                      y={ent.y}
                      width="130"
                      height="48"
                      rx="10"
                      fill={st.isActive ? `${ent.col}1C` : "#FFFFFF"}
                      stroke={ent.col}
                      strokeWidth={st.isActive ? "3.2" : "2"}
                    />
                    <text x={ent.x + 65} y={ent.y + 22} textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13.5" fontWeight="900" fill="#0F172A">
                      {ent.ar}
                    </text>
                    <text x={ent.x + 65} y={ent.y + 39} textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="10.5" fontWeight="700" fill={ent.col}>
                      {ent.en}
                    </text>
                  </g>
                );
              })}
            </svg>
          </SurfaceCard>
        </CueMotionBox>

        <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
          {erdCardState.isEntered && !colTypesCardState.isEntered && (
            <Scene10EntitiesBottomBeat
              frame={frame}
              fps={fps}
              startSec={cues.erdCard.enterSec + 0.3}
              endSec={cues.colTypesCard.enterSec - 0.15}
            />
          )}

          <CueMotionBox state={colTypesCardState}>
            <SurfaceCard borderAccent="#0284C744" padding="11px 14px">
              <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: "#0284C7", marginBottom: 7 }}>
                أنواع البيانات القياسية لأعمدة الجداول:
              </div>
              <div dir="rtl" style={{ display: "flex", flexWrap: "wrap", gap: 7, fontFamily: FONT_AR }}>
                {colTypes.map((c, idx) => {
                  const ct = colTypeStates[idx];
                  return (
                    <CueMotionBox key={c.k} state={ct}>
                      <div
                        style={{
                          background: ct.isActive ? "#ECFDF5" : "#F8FAFC",
                          border: `1.5px solid ${ct.isActive ? "#059669" : "#E2E8F0"}`,
                          borderRadius: 10,
                          padding: "5px 10px",
                          fontSize: 12.5,
                          fontWeight: 700,
                          boxShadow: ct.isActive ? "0 6px 14px -4px #05966936" : undefined,
                        }}
                      >
                        {c.k}: <Ltr accent="#059669">{c.t}</Ltr>
                      </div>
                    </CueMotionBox>
                  );
                })}
              </div>
            </SurfaceCard>
          </CueMotionBox>

          <div style={{ position: "relative", flex: calloutState.isEntered ? 0 : colTypesCardState.isEntered ? 1 : 0, minHeight: calloutState.isEntered ? "auto" : colTypesCardState.isEntered ? 90 : 0 }}>
            <Scene10TypesBottomBeat
              frame={frame}
              fps={fps}
              startSec={cues.colTypesCard.enterSec + 0.25}
              endSec={cues.relCallout.enterSec - 0.15}
            />
            <CueCalloutBanner
              state={calloutState}
              icon="🔗"
              title={
                <>
                  العلاقات المحورية: الطالب والأستاذ <Ltr accent="#059669">M:M</Ltr> | الأستاذ والمحاضرة{" "}
                  <Ltr accent="#059669">1:M</Ltr> | المدير والحاسوب <Ltr accent="#059669">1:1</Ltr>.
                </>
              }
              accent="#059669"
              bg="#ECFDF5"
            />
          </div>
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 11: DR. AMIRA SECTION EXAM PROBLEM (UNIVERSITY ERD)
// =========================================================================
const Scene11AmiraUniversityERD = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene11.elements;
  const svgC = cues.svgItems;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const erdStageState = getCueElementState(frame, fps, duration, cues.erdStage, { distance: 18, exitFrames: 11 });
  const legendStates = getGroupCueStates(frame, fps, duration, cues.entities, {
    dimOpacity: 0.48,
    dimScale: 0.98,
    activeScale: 1.03,
    distance: 8,
    exitFrames: 10,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.relCallout, { distance: 16, exitFrames: 10 });

  // SVG entity and relationship states driven strictly by Whisper narration timestamps
  const deptSt = getCueElementState(frame, fps, duration, cues.entities[0], { distance: 0, scaleFrom: 1, activeScale: 1, exitFrames: 10 });
  const courseSt = getCueElementState(frame, fps, duration, cues.entities[1], { distance: 0, scaleFrom: 1, activeScale: 1, exitFrames: 10 });
  const studentSt = getCueElementState(frame, fps, duration, { enterSec: svgC.studentEnterSec, highlights: svgC.studentHighlights }, { distance: 0, scaleFrom: 1, activeScale: 1, exitFrames: 10 });
  const doctorSt = getCueElementState(frame, fps, duration, { enterSec: svgC.doctorEnterSec, highlights: svgC.doctorHighlights }, { distance: 0, scaleFrom: 1, activeScale: 1, exitFrames: 10 });

  const addressSt = getCueElementState(frame, fps, duration, { enterSec: svgC.addressAttrEnterSec, highlights: svgC.addressAttrHighlights }, { distance: 0, scaleFrom: 1, activeScale: 1, exitFrames: 10 });
  const phoneSt = getCueElementState(frame, fps, duration, { enterSec: svgC.phoneAttrEnterSec, highlights: svgC.phoneAttrHighlights }, { distance: 0, scaleFrom: 1, activeScale: 1, exitFrames: 10 });

  const deptStudentLineSt = getCueElementState(frame, fps, duration, { enterSec: svgC.deptStudentLineEnterSec, highlights: svgC.deptStudentLineHighlights }, { distance: 0, scaleFrom: 1, activeScale: 1, exitFrames: 10 });
  const deptDocLineSt = getCueElementState(frame, fps, duration, { enterSec: svgC.deptDocLineEnterSec, highlights: svgC.deptDocLineHighlights }, { distance: 0, scaleFrom: 1, activeScale: 1, exitFrames: 10 });
  const docCourseLineSt = getCueElementState(frame, fps, duration, { enterSec: svgC.docCourseLineEnterSec, highlights: svgC.docCourseLineHighlights }, { distance: 0, scaleFrom: 1, activeScale: 1, exitFrames: 10 });
  const mmLineSt = getCueElementState(frame, fps, duration, { enterSec: svgC.mmLineEnterSec, highlights: svgC.mmLineHighlights }, { distance: 0, scaleFrom: 1, activeScale: 1, exitFrames: 10 });

  const pkFocus = getHighlightStrength(frame, fps, svgC.pkUnderlineWindows) > 0.25;
  const anySvgActive =
    deptSt.isActive ||
    courseSt.isActive ||
    studentSt.isActive ||
    doctorSt.isActive ||
    addressSt.isActive ||
    phoneSt.isActive ||
    deptStudentLineSt.isActive ||
    deptDocLineSt.isActive ||
    docCourseLineSt.isActive ||
    mmLineSt.isActive;

  const svgOp = (st) => {
    if (!st.isEntered) return 0;
    if (!anySvgActive) return st.opacity;
    return st.opacity * (st.isActive ? 1 : 0.42);
  };

  const legendItems = [
    {
      id: "dept",
      label: (
        <>
          🔑 <span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate" }}>1:M</span> القسم والمفتاح
        </>
      ),
      color: "#4F46E5",
    },
    {
      id: "course",
      label: (
        <>
          🎓 <span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate" }}>1:M</span> الدكتور←مادة
        </>
      ),
      color: "#059669",
    },
    {
      id: "mm",
      label: (
        <>
          🔗 <span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate" }}>M:M</span> طالب↔دكتور
        </>
      ),
      color: "#D97706",
    },
    {
      id: "attrs",
      label: "📞 مركبة ومتعددة",
      color: "#7C3AED",
    },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="مسألة الجامعة (ERD)"
      sceneNum={11}
      from={from}
      duration={duration}
      audioFile="audio/scene11.wav"
      enterSfx="whoosh_fast"
    >
      <ProceduralSfxCue name="alert" at={secToFrame(cues.erdStage.enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="pop" at={secToFrame(svgC.studentEnterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="click" at={secToFrame(cues.entities[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="bubble" at={secToFrame(svgC.pkUnderlineWindows[0].startSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.relCallout.enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="success" at={secToFrame(svgC.mmLineEnterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="تأكيد د. بسمة: عالية الأهمية للامتحان"
              title="مسألة الجامعة: 4 كينونات وصفات مركبة ومتعددة"
              subtitle="ارسم 4 مستطيلات، ضع خطاً تحت المفاتيح الأساسية، وميّز العنوان المركب والهواتف المتعددة."
            />
          </div>
          <AnimatedSticker
            name="fire"
            size={46}
            delay={secToFrame(cues.stickerFire.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        {!erdStageState.isEntered && (
          <Scene11ExamAlertBeat frame={frame} fps={fps} endSec={cues.erdStage.enterSec - 0.15} />
        )}

        <CueMotionBox state={erdStageState}>
          <HeroStage accent="#DC2626" bgTint="#FFFFFF" padding="10px 12px" breatheAmplitude={0}>
            <svg viewBox="0 0 620 296" style={{ width: "100%", height: 282, display: "block", direction: "ltr" }}>
              {/* Department PK Oval (Dept Code) */}
              {deptSt.isEntered && (
                <g opacity={pkFocus ? 1 : svgOp(deptSt)}>
                  <ellipse
                    cx="100"
                    cy="22"
                    rx="46"
                    ry="13"
                    fill={pkFocus || deptSt.isActive ? "#FDE68A" : "#FEF3C7"}
                    stroke="#D97706"
                    strokeWidth={pkFocus || deptSt.isActive ? "2.6" : "1.8"}
                  />
                  <text x="100" y="26" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="10" fontWeight="900" fill="#92400E" textDecoration="underline">
                    كود القسم
                  </text>
                  <line x1="100" y1="35" x2="100" y2="56" stroke="#D97706" strokeWidth="1.8" />
                </g>
              )}

              {/* Relationship 1: Dept - Student (ينتمي 1:M) */}
              {deptStudentLineSt.isEntered && (
                <g opacity={svgOp(deptStudentLineSt)}>
                  <line x1="100" y1="104" x2="100" y2="178" stroke="#7C3AED" strokeWidth={deptStudentLineSt.isActive ? "3.2" : "2.4"} />
                  <polygon points="100,119 148,141 100,163 52,141" fill={deptStudentLineSt.isActive ? "#EDE9FE" : "#F5F3FF"} stroke="#7C3AED" strokeWidth={deptStudentLineSt.isActive ? "2.8" : "2.2"} />
                  <text x="100" y="145" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#5B21B6" style={{ direction: "rtl" }}>
                    ينتمي <tspan style={{ direction: "ltr", unicodeBidi: "isolate" }}>(1:M)</tspan>
                  </text>
                </g>
              )}

              {/* Relationship 2: Dept - Doctor (يعمل 1:M) */}
              {deptDocLineSt.isEntered && (
                <g opacity={svgOp(deptDocLineSt)}>
                  <line x1="158" y1="80" x2="452" y2="80" stroke="#0284C7" strokeWidth={deptDocLineSt.isActive ? "3.2" : "2.4"} />
                  <polygon points="305,56 353,80 305,104 257,80" fill={deptDocLineSt.isActive ? "#BAE6FD" : "#E0F2FE"} stroke="#0284C7" strokeWidth={deptDocLineSt.isActive ? "2.8" : "2.2"} />
                  <text x="305" y="84" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#0369A1" style={{ direction: "rtl" }}>
                    يعمل <tspan style={{ direction: "ltr", unicodeBidi: "isolate" }}>(1:M)</tspan>
                  </text>
                </g>
              )}

              {/* Relationship 3: Doctor - Course (يشرح 1:M) */}
              {docCourseLineSt.isEntered && (
                <g opacity={svgOp(docCourseLineSt)}>
                  <line x1="510" y1="104" x2="510" y2="178" stroke="#059669" strokeWidth={docCourseLineSt.isActive ? "3.2" : "2.4"} />
                  <polygon points="510,119 558,141 510,163 462,141" fill={docCourseLineSt.isActive ? "#D1FAE5" : "#ECFDF5"} stroke="#059669" strokeWidth={docCourseLineSt.isActive ? "2.8" : "2.2"} />
                  <text x="510" y="145" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#065F46" style={{ direction: "rtl" }}>
                    يشرح <tspan style={{ direction: "ltr", unicodeBidi: "isolate" }}>(1:M)</tspan>
                  </text>
                </g>
              )}

              {/* Relationship 4: Student - Doctor (يدرس M:M) */}
              {mmLineSt.isEntered && (
                <g opacity={svgOp(mmLineSt)}>
                  <line x1="168" y1="186" x2="452" y2="92" stroke="#D97706" strokeWidth={mmLineSt.isActive ? "3.4" : "2.4"} />
                  <polygon points="310,115 362,139 310,163 258,139" fill={mmLineSt.isActive ? "#FDE68A" : "#FEF3C7"} stroke="#D97706" strokeWidth={mmLineSt.isActive ? "2.8" : "2.2"} />
                  <text x="310" y="143" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#92400E" style={{ direction: "rtl" }}>
                    يدرس <tspan style={{ direction: "ltr", unicodeBidi: "isolate" }}>(M:M)</tspan>
                  </text>
                </g>
              )}

              {/* Composite Address below Student */}
              {addressSt.isEntered && (
                <g opacity={svgOp(addressSt)}>
                  <line x1="78" y1="226" x2="56" y2="239" stroke="#0284C7" strokeWidth="1.8" />
                  <line x1="40" y1="260" x2="24" y2="272" stroke="#0284C7" strokeWidth="1.5" />
                  <line x1="70" y1="260" x2="86" y2="272" stroke="#0284C7" strokeWidth="1.5" />
                  <ellipse
                    cx="56"
                    cy="250"
                    rx="34"
                    ry="11"
                    fill={addressSt.isActive ? "#BAE6FD" : "#E0F2FE"}
                    stroke="#0284C7"
                    strokeWidth={addressSt.isActive ? "2.5" : "1.8"}
                  />
                  <text x="56" y="253.5" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="10.5" fontWeight="900" fill="#0369A1">
                    العنوان
                  </text>
                  <ellipse cx="24" cy="282" rx="21" ry="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.6" />
                  <text x="24" y="285" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="9.5" fontWeight="700" fill="#0F172A">
                    شارع
                  </text>
                  <ellipse cx="86" cy="282" rx="21" ry="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.6" />
                  <text x="86" y="285" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="9.5" fontWeight="700" fill="#0F172A">
                    مدينة
                  </text>
                </g>
              )}

              {/* Multivalued Phones below Student */}
              {phoneSt.isEntered && (
                <g opacity={svgOp(phoneSt)}>
                  <line x1="144" y1="226" x2="180" y2="251" stroke="#7C3AED" strokeWidth={phoneSt.isActive ? "2.4" : "1.8"} />
                  <ellipse
                    cx="214"
                    cy="262"
                    rx="48"
                    ry="15"
                    fill={phoneSt.isActive ? "#EDE9FE" : "#F5F3FF"}
                    stroke="#7C3AED"
                    strokeWidth={phoneSt.isActive ? "2.6" : "1.8"}
                  />
                  <ellipse cx="214" cy="262" rx="40" ry="11" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.6" />
                  <text x="214" y="265.5" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="10" fontWeight="900" fill="#6D28D9">
                    أرقام الهاتف
                  </text>
                </g>
              )}

              {/* 4 Exact Entities */}
              {deptSt.isEntered && (
                <g opacity={pkFocus ? 1 : svgOp(deptSt)}>
                  <rect
                    x="42"
                    y="56"
                    width="116"
                    height="48"
                    rx="10"
                    fill={deptSt.isActive || pkFocus ? "#EEF2FF" : "#FFFFFF"}
                    stroke="#4F46E5"
                    strokeWidth={deptSt.isActive || pkFocus ? "3.2" : "2.4"}
                  />
                  <text x="100" y="78" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13.5" fontWeight="900" fill="#1E1B4B">
                    القسم العلمي
                  </text>
                  <text x="100" y="95" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="10" fontWeight="900" fill={pkFocus ? "#D97706" : "#4F46E5"} textDecoration="underline">
                    Dept_ID
                  </text>
                </g>
              )}

              {doctorSt.isEntered && (
                <g opacity={pkFocus ? 1 : svgOp(doctorSt)}>
                  <rect
                    x="452"
                    y="56"
                    width="116"
                    height="48"
                    rx="10"
                    fill={doctorSt.isActive || pkFocus ? "#ECFDF5" : "#FFFFFF"}
                    stroke="#059669"
                    strokeWidth={doctorSt.isActive || pkFocus ? "3.2" : "2.4"}
                  />
                  <text x="510" y="78" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13.5" fontWeight="900" fill="#064E3B">
                    الدكتور
                  </text>
                  <text x="510" y="95" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="10" fontWeight="900" fill={pkFocus ? "#D97706" : "#059669"} textDecoration="underline">
                    Doc_ID
                  </text>
                </g>
              )}

              {studentSt.isEntered && (
                <g opacity={pkFocus ? 1 : svgOp(studentSt)}>
                  <rect
                    x="42"
                    y="178"
                    width="128"
                    height="48"
                    rx="10"
                    fill={studentSt.isActive || pkFocus ? "#FEF2F2" : "#FFFFFF"}
                    stroke="#DC2626"
                    strokeWidth={studentSt.isActive || pkFocus ? "3.2" : "2.4"}
                  />
                  <text x="106" y="200" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13.5" fontWeight="900" fill="#7F1D1D">
                    الطالب
                  </text>
                  <text x="106" y="217" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="10" fontWeight="900" fill={pkFocus ? "#D97706" : "#DC2626"} textDecoration="underline">
                    Student_ID
                  </text>
                </g>
              )}

              {courseSt.isEntered && (
                <g opacity={pkFocus ? 1 : svgOp(courseSt)}>
                  <rect
                    x="442"
                    y="178"
                    width="136"
                    height="48"
                    rx="10"
                    fill={courseSt.isActive || pkFocus ? "#E0F2FE" : "#FFFFFF"}
                    stroke="#0284C7"
                    strokeWidth={courseSt.isActive || pkFocus ? "3.2" : "2.4"}
                  />
                  <text x="510" y="200" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13.5" fontWeight="900" fill="#0C4A6E">
                    المادة الدراسية
                  </text>
                  <text x="510" y="217" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="10" fontWeight="900" fill={pkFocus ? "#D97706" : "#0284C7"} textDecoration="underline">
                    Course_ID · Hours
                  </text>
                </g>
              )}
            </svg>

            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 6,
                marginTop: 8,
                paddingTop: 8,
                borderTop: "1px dashed #E2E8F0",
                fontFamily: FONT_AR,
              }}
            >
              {legendItems.map((leg, idx) => {
                const st = legendStates[idx];
                return (
                  <div
                    key={leg.id}
                    style={{
                      flex: 1,
                      textAlign: "center",
                      fontSize: 11.5,
                      fontWeight: 900,
                      padding: "4px 6px",
                      borderRadius: 999,
                      background: st.isActive ? leg.color : `${leg.color}12`,
                      color: st.isActive ? "#FFFFFF" : leg.color,
                      border: `1.5px solid ${leg.color}${st.isActive ? "" : "44"}`,
                      opacity: st.isEntered ? st.opacity : 0.25,
                      transform: st.isEntered ? `scale(${st.scale.toFixed(4)})` : "scale(0.95)",
                    }}
                  >
                    {leg.label}
                  </div>
                );
              })}
            </div>
          </HeroStage>
        </CueMotionBox>

        <div style={{ position: "relative", minHeight: calloutState.isEntered ? "auto" : erdStageState.isEntered ? 130 : 0, flex: erdStageState.isEntered && !calloutState.isEntered ? 1 : 0 }}>
          {erdStageState.isEntered && !calloutState.isEntered && (
            <Scene11BuildStepBeat
              frame={frame}
              fps={fps}
              startSec={cues.erdStage.enterSec + 0.1}
              endSec={cues.relCallout.enterSec - 0.08}
            />
          )}
          <CueCalloutBanner
            state={calloutState}
            icon="📝"
            title={
              <>
                العلاقات الأربع: القسم←طلاب <Ltr accent="#DC2626">1:M</Ltr> | القسم←دكاترة{" "}
                <Ltr accent="#DC2626">1:M</Ltr> | الدكتور←مواد <Ltr accent="#DC2626">1:M</Ltr> | الطالب↔دكاترة{" "}
                <Ltr accent="#DC2626">M:M</Ltr>.
              </>
            }
            accent="#DC2626"
            bg="#FEF2F2"
          />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 12: DR. BASMA SHEET Q1-Q10
// =========================================================================
const Scene12SheetBasma = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene12.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const qaStates = getGroupCueStates(frame, fps, duration, cues.qaCards, {
    dimOpacity: 0.42,
    dimScale: 0.99,
    activeScale: 1.015,
    distance: 20,
    exitFrames: 11,
  });
  const captionState = getCueElementState(frame, fps, duration, cues.smartCaption, { distance: 14, exitFrames: 10 });

  const qaCards = [
    {
      q: "أقرب مستوى للمستخدم vs المصمم vs نظام التشغيل؟",
      a: "المستخدم: الخارجي | المصمم: المفاهيمي | نظام التشغيل والتخزين: الداخلي.",
      color: "#4F46E5",
    },
    {
      q: "مثال لعلاقة دائرية (Recursive) خارج الكتاب؟",
      a: "الطالب يرشد طالباً مستجداً، أو المقرر ومتطلبه السابق (Prerequisite).",
      color: "#0284C7",
    },
    {
      q: "كيف نرسم العلاقة ونوضح درجتها في نموذج ERD؟",
      a: (
        <>
          الشكل دائماً معين، ونكتب الدرجة (<Ltr accent="#059669">1:1</Ltr> أو{" "}
          <Ltr accent="#059669">1:M</Ltr> أو <Ltr accent="#059669">M:M</Ltr>) فوق الخطوط.
        </>
      ),
      color: "#059669",
    },
  ];

  const q1Only = qaStates[0].isEntered && !qaStates[1].isEntered;
  const q2Active = qaStates[1].isEntered && !qaStates[2].isEntered;

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="أفكار شيت د. بسمة (الأسئلة 1–10)"
      sceneNum={12}
      from={from}
      duration={duration}
      audioFile="audio/scene12.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="tick" at={secToFrame(cues.qaCards[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.qaCards[1].enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.qaCards[2].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="أسئلة الفصل الأول النموذجية"
              title={
                <>
                  أبرز أفكار شيت{" "}
                  <HighlighterSwipe color="#FEF08A" delay={secToFrame(cues.highlighter.enterSec, fps)} duration={14} rtl>
                    الدكتورة بسمة
                  </HighlighterSwipe>{" "}
                  (1–10)
                </>
              }
              subtitle="الأسئلة المباشرة حول المستويات الثلاثة والعلاقات الدائرية وترميز المعين."
            />
          </div>
          <AnimatedSticker
            name="magnifying_glass"
            size={48}
            delay={secToFrame(cues.stickerGlass.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
        {!qaStates[0].isEntered && (
          <Scene12IntroBeat frame={frame} fps={fps} endSec={cues.qaCards[0].enterSec - 0.15} />
        )}

        {qaCards.map((item, idx) => {
          const st = qaStates[idx];
          if (!st.isEntered) return null;
          return (
            <CueMotionBox key={item.q} state={st}>
              <SurfaceCard
                padding="14px 16px"
                borderAccent={st.isActive ? item.color : `${item.color}44`}
                bg={st.isActive ? `${item.color}10` : "#FFFFFF"}
                style={{
                  direction: "rtl",
                  fontFamily: FONT_AR,
                  boxShadow: st.isActive ? `0 10px 22px -6px ${item.color}36` : undefined,
                }}
              >
                <div style={{ fontSize: 15.5, fontWeight: 900, color: item.color, marginBottom: 6 }}>
                  ❓ {item.q}
                </div>
                <div style={{ fontSize: 14.8, fontWeight: 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.5 }}>
                  ✓ {item.a}
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}

        {(q1Only || q2Active || qaStates[2].isEntered) && (
          <div style={{ position: "relative", flex: 1, minHeight: 120 }}>
            <Scene12Q1VisualBeat
              frame={frame}
              fps={fps}
              startSec={cues.qaCards[0].enterSec}
              endSec={cues.qaCards[1].enterSec + 0.1}
            />
            <Scene12Q2VisualBeat
              frame={frame}
              fps={fps}
              startSec={cues.qaCards[1].enterSec - 0.15}
              endSec={cues.qaCards[2].enterSec + 0.1}
            />
            <Scene12Q3VisualBeat
              frame={frame}
              fps={fps}
              startSec={cues.qaCards[2].enterSec - 0.1}
              endSec={duration / fps - 0.35}
            />
          </div>
        )}

        {captionState.isEntered && (
          <div style={{ marginTop: "auto" }}>
            <CueMotionBox state={captionState}>
              <SmartCaption
                text="المعين للعلاقة والدرجة على الخط"
                keyword="المعين"
                accent="#0284C7"
                badge="✓"
                delay={0}
                style={{
                  position: "relative",
                  bottom: "auto",
                  left: "auto",
                  right: "auto",
                }}
              />
            </CueMotionBox>
          </div>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 13: CHAPTER 1 COMPARISONS & ROLES (Q11-Q16)
// =========================================================================
const Scene13Comparisons = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene13.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const compStates = getGroupCueStates(frame, fps, duration, cues.comparisons, {
    dimOpacity: 0.42,
    dimScale: 0.99,
    activeScale: 1.015,
    distance: 20,
    exitFrames: 11,
  });
  const stickyState = getCueElementState(frame, fps, duration, cues.stickyNote, { distance: 16, exitFrames: 10 });

  const comparisons = [
    {
      badge: "المقارنة 1",
      title: "الهرمي (Hierarchical) مقابل العلائقي (Relational)",
      body: (
        <>
          بنية شجرية محدودة المرونة (<Ltr accent="#4F46E5">1:M</Ltr> فقط) مقابل جداول ثنائية الأبعاد مرنة وشائعة حديثاً.
        </>
      ),
      color: "#4F46E5",
    },
    {
      badge: "المقارنة 2",
      title: "الموجهة للكائنات (OODB) مقابل العلائقية",
      body: "الشيئية تتفوق في الصوت والصورة والبيانات الدائرية المعقدة؛ العلائقية في الجداول المهيكلة.",
      color: "#0284C7",
    },
    {
      badge: "المقارنة 3",
      title: "إدارة البيانات vs الـ DBA vs المصمم",
      body: "إدارة البيانات (سياسات استراتيجية) | DBA (تشغيل، أمان، أداء) | المصمم (بنية منطقية).",
      color: "#059669",
    },
  ];

  const comp1Only = compStates[0].isEntered && !compStates[1].isEntered;
  const comp2Active = compStates[1].isEntered && !compStates[2].isEntered;
  const comp3Active = compStates[2].isEntered && !stickyState.isEntered;

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="مقارنات الفصل الأول (11–16)"
      sceneNum={13}
      from={from}
      duration={duration}
      audioFile="audio/scene13.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="tick" at={secToFrame(cues.comparisons[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.comparisons[1].enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.comparisons[2].enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.stickyNote.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="استكمال شيت الفصل الأول"
              title="ثلاث مقارنات محورية تحسم الأسئلة المقالية"
              subtitle="اربط كلمات المفتاح الامتحانية بكل نموذج ودور تنظيمي."
            />
          </div>
          <AnimatedSticker
            name="monocle"
            size={48}
            delay={secToFrame(cues.stickerMonocle.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="tumble"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 11 }}>
        {!compStates[0].isEntered && (
          <Scene13IntroBeat frame={frame} fps={fps} endSec={cues.comparisons[0].enterSec - 0.15} />
        )}

        {comparisons.map((c, idx) => {
          const st = compStates[idx];
          if (!st.isEntered) return null;
          return (
            <CueMotionBox key={c.badge} state={st}>
              <SurfaceCard
                padding="12px 15px"
                borderAccent={st.isActive ? c.color : `${c.color}44`}
                bg={st.isActive ? `${c.color}0F` : "#FFFFFF"}
                style={{
                  direction: "rtl",
                  fontFamily: FONT_AR,
                  boxShadow: st.isActive ? `0 10px 22px -6px ${c.color}36` : undefined,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
                  <span
                    style={{
                      background: c.color,
                      color: "#FFFFFF",
                      borderRadius: 999,
                      padding: "2px 10px",
                      fontSize: 12,
                      fontWeight: 900,
                    }}
                  >
                    {c.badge}
                  </span>
                  <span style={{ fontSize: 15.2, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{c.title}</span>
                </div>
                <div style={{ fontSize: 14.2, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.48 }}>
                  {c.body}
                </div>
              </SurfaceCard>
            </CueMotionBox>
          );
        })}

        {(comp1Only || comp2Active || comp3Active) && (
          <div style={{ position: "relative", flex: 1, minHeight: 145 }}>
            <Scene13Comp1VisualBeat
              frame={frame}
              fps={fps}
              startSec={cues.comparisons[0].enterSec + 0.08}
              endSec={cues.comparisons[1].enterSec - 0.04}
            />
            <Scene13Comp2VisualBeat
              frame={frame}
              fps={fps}
              startSec={cues.comparisons[1].enterSec + 0.08}
              endSec={cues.comparisons[2].enterSec - 0.04}
            />
            <Scene13Comp3VisualBeat
              frame={frame}
              fps={fps}
              startSec={cues.comparisons[2].enterSec + 0.05}
              endSec={cues.stickyNote.enterSec - 0.08}
            />
          </div>
        )}

        {stickyState.isEntered && (
          <CueMotionBox state={stickyState}>
            <div style={{ display: "flex", justifyContent: "center", marginTop: 4 }}>
              <StickyNoteSticker
                title="قاعدة حسم المقالي"
                palette="sunburst"
                width={540}
                rotateDeg={-0.8}
                delay={0}
                showTape
              >
                تذكّر: <Ltr accent="#B45309">Data Admin</Ltr> للتخطيط الاستراتيجي، بينما الـ{" "}
                <Ltr accent="#DC2626">DBA</Ltr> للتنفيذ والأمان والأداء.
              </StickyNoteSticker>
            </div>
          </CueMotionBox>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 14: CHAPTER 1 COMPLETE & TRANSITION TO SQL
// =========================================================================
const Scene14SummaryOutro = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene14.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const pillarStates = getGroupCueStates(frame, fps, duration, cues.pillars, {
    dimOpacity: 0.48,
    dimScale: 0.99,
    activeScale: 1.018,
    distance: 14,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.sqlCallout, { distance: 16, exitFrames: 10 });

  const pillars = [
    { label: <>الفرق بين البيانات والمعلومات، ومفهوم <Ltr accent="#4F46E5">DBMS</Ltr> والمعمارية الثلاثية.</> },
    { label: <>إتقان الرموز التسعة في <Ltr accent="#0284C7">ERD</Ltr> والتمييز بين <Ltr accent="#D97706">PK</Ltr> و <Ltr accent="#0284C7">FK</Ltr>.</> },
    { label: <>أنواع النظم الخمسة وأدوار الفريق ومسألة الجامعة <Ltr accent="#DC2626">1:M / M:M</Ltr>.</> },
    { label: "حل جميع أفكار شيت د. بسمة استعداداً للانتقال إلى لغة SQL." },
  ];

  const trophyFrame = secToFrame(cues.trophyBurst.enterSec, fps);

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="إنجاز الفصل الأول 100%"
      sceneNum={14}
      from={from}
      duration={duration}
      audioFile="audio/scene14.wav"
      enterSfx="swoosh_in"
    >
      <ProceduralSfxCue name="success" at={trophyFrame} leadFrames={2} volume={0.17} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.pillars[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="shimmer" at={secToFrame(cues.sqlCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="الخطوة الأولى اكتملت بنجاح"
              title="تم تغطية الفصل الأول بنسبة 100%"
              subtitle="قبل الانتقال إلى بنك الأسئلة التفاعلي، تأكد من تثبيت الركائز الأربع:"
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        {!pillarStates[0].isEntered && (
          <Scene14CelebrationBeat frame={frame} fps={fps} endSec={cues.pillars[0].enterSec - 0.15} />
        )}

        <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {pillars.map((p, idx) => {
            const st = pillarStates[idx];
            if (!st.isEntered) return null;
            return (
              <CueMotionBox key={idx} state={st}>
                <SurfaceCard
                  padding="10px 13px"
                  borderAccent={st.isActive ? "#4F46E5" : "#4F46E544"}
                  bg={st.isActive ? "#EEF2FF" : "#FFFFFF"}
                  style={{
                    direction: "rtl",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontFamily: FONT_AR,
                    boxShadow: st.isActive ? "0 8px 18px -6px #4F46E533" : undefined,
                  }}
                >
                  <div
                    dir="ltr"
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 999,
                      background: st.isActive ? "#4F46E5" : "#059669",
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
                    ✓
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: LIGHT_THEME.textPrimary, lineHeight: 1.4 }}>{p.label}</div>
                </SurfaceCard>
              </CueMotionBox>
            );
          })}
        </div>

        {pillarStates[0].isEntered && !calloutState.isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 130 }}>
            <Scene14PillarsProgressBeat
              frame={frame}
              fps={fps}
              startSec={cues.pillars[0].enterSec + 0.1}
              endSec={cues.sqlCallout.enterSec - 0.05}
            />
          </div>
        )}

        {calloutState.isEntered && (
          <CueCalloutBanner
            state={calloutState}
            icon="🚀"
            title="الفيديو القادم (فيديو ٢): مقدمة شاملة إلى لغة SQL وإصداراتها وأقسامها الأربعة!"
            accent="#059669"
            bg="#ECFDF5"
            pill={<CalmBadge label="إلى الاختبار ↓" accent="#7C3AED" bg="#EDE9FE" />}
          />
        )}

        {calloutState.isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 96 }}>
            <Scene14SqlPreviewBeat
              frame={frame}
              fps={fps}
              startSec={cues.sqlCallout.enterSec + 0.35}
              endSec={duration / fps - 0.4}
            />
          </div>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 15: 14-QUESTION INTERACTIVE QUIZ BANK
// =========================================================================
const QUIZ_ITEMS = [
  {
    id: 1,
    q: <>صح أم خطأ: يُرمز للكينونة <Ltr accent="#7C3AED">Entity</Ltr> في نموذج <Ltr accent="#7C3AED">ERD</Ltr> بالشكل المعين، بينما يُرمز للعلاقة بالمستطيل.</>,
    opts: [
      { k: "أ", t: "صح (✓)" },
      { k: "ب", t: "خطأ (✗)" },
    ],
    correct: 1,
    takeaway: "خطأ — الكينونة يُرمز لها بالمستطيل، والعلاقة يُرمز لها بالمعين.",
  },
  {
    id: 2,
    q: "صح أم خطأ: يتكون نظام قاعدة البيانات بالكامل من البرمجيات فقط ولا يشمل المكونات المادية أو المستخدمين.",
    opts: [
      { k: "أ", t: "صح (✓)" },
      { k: "ب", t: "خطأ (✗)" },
    ],
    correct: 1,
    takeaway: "خطأ — يشمل الأجهزة والشبكات والبرمجيات والبيانات وفريق العمل والمستخدم النهائي.",
  },
  {
    id: 3,
    q: <>صح أم خطأ: في علاقة واحد إلى متعدد <Ltr accent="#7C3AED">1:M</Ltr>، يقابل السجل الواحد في الجدول الأول سجلاً واحداً فقط في الجدول الثاني.</>,
    opts: [
      { k: "أ", t: "صح (✓)" },
      { k: "ب", t: "خطأ (✗)" },
    ],
    correct: 1,
    takeaway: "خطأ — السجل الواحد يقابل أكثر من سجل في الجدول الثاني (القسم يضم عدة موظفين).",
  },
  {
    id: 4,
    q: <>صح أم خطأ: الصفة متعددة القيم <Ltr accent="#7C3AED">Multivalued</Ltr> مثل أرقام الهاتف يُمثل رمزها في <Ltr accent="#7C3AED">ERD</Ltr> بشكل بيضوي مزدوج.</>,
    opts: [
      { k: "أ", t: "صح (✓)" },
      { k: "ب", t: "خطأ (✗)" },
    ],
    correct: 0,
    takeaway: "صح — البيضوي المزدوج للمتعددة القيم، بينما البيضوي المنقط للمشتقة.",
  },
  {
    id: 5,
    q: <>صح أم خطأ: العلاقة الأحادية <Ltr accent="#7C3AED">Unary Relationship</Ltr> هي التي تربط بين كينونتين مختلفتين فقط.</>,
    opts: [
      { k: "أ", t: "صح (✓)" },
      { k: "ب", t: "خطأ (✗)" },
    ],
    correct: 1,
    takeaway: "خطأ — العلاقة الأحادية (Recursive) تربط كينونة واحدة بنفسها (موظف يشرف على موظفين).",
  },
  {
    id: 6,
    q: "الصفة \"العمر\" التي تُحسب استناداً إلى \"تاريخ الميلاد\" تُعتبر صفة:",
    opts: [
      { k: "أ", t: "مركبة (Composite)" },
      { k: "ب", t: "مشتقة (Derived)" },
      { k: "ج", t: "متعددة القيم (Multivalued)" },
      { k: "د", t: "مفتاحية (Key)" },
    ],
    correct: 1,
    takeaway: "مشتقة (Derived) — لا تُخزن مباشرة بل تُحسب وتُرسم بشكل بيضوي متقطع.",
  },
  {
    id: 7,
    q: "أي من المستويات التالية يصف البنية المنطقية لمخطط البيانات ككل ويتولى تصميمه مصمم قاعدة البيانات؟",
    opts: [
      { k: "أ", t: "المستوى الخارجي (External)" },
      { k: "ب", t: "المستوى الداخلي (Internal)" },
      { k: "ج", t: "المستوى المفاهيمي (Conceptual)" },
      { k: "د", t: "المستوى المادي (Physical)" },
    ],
    correct: 2,
    takeaway: "المستوى المفاهيمي يتوسط الخارجي والداخلي ويصممه مصمم قاعدة البيانات.",
  },
  {
    id: 8,
    q: <>أي من الرموز التالية يُستخدم لتمثيل الكينونة الضعيفة <Ltr accent="#7C3AED">Weak Entity</Ltr> في نموذج <Ltr accent="#7C3AED">ERD</Ltr>؟</>,
    opts: [
      { k: "أ", t: "مستطيل مفرد" },
      { k: "ب", t: "مستطيل مزدوج" },
      { k: "ج", t: "معين مفرد" },
      { k: "د", t: "شكل بيضوي منقط" },
    ],
    correct: 1,
    takeaway: "مستطيل مزدوج — الكينونة الضعيفة كأبناء الموظفين تعتمد على كينونة قوية.",
  },
  {
    id: 9,
    q: <>نوع قواعد البيانات الذي ينظم البيانات في بنية شجرية على شكل <Ltr accent="#7C3AED">Parent / Child</Ltr> هو:</>,
    opts: [
      { k: "أ", t: "الشبكي (Network)" },
      { k: "ب", t: "الهرمي (Hierarchical)" },
      { k: "ج", t: "العلائقي (Relational)" },
      { k: "د", t: "الشيئي (Object-Oriented)" },
    ],
    correct: 1,
    takeaway: "الهرمي (Hierarchical) يرتب السجلات في شجرة من جذر وأطفال بعلاقات 1:M.",
  },
  {
    id: 10,
    q: <>ما نوع قواعد البيانات الذي يتعامل مباشرة مع الوسائط المتعددة وتطبيقات <Ltr accent="#7C3AED">Java</Ltr> ويُستخدم في التجارة والمالية؟</>,
    opts: [
      { k: "أ", t: "العلائقية" },
      { k: "ب", t: "الهرمية" },
      { k: "ج", t: "الشبكية" },
      { k: "د", t: "الموجهة للكائنات (OODB)" },
    ],
    correct: 3,
    takeaway: "قواعد البيانات الشيئية (الجيل الرابع) تدعم الصوت والصورة والبيانات الدائرية.",
  },
  {
    id: 11,
    q: "الشخص المسؤول عن تحديد متطلبات البرمجيات والأجهزة وإدارة صلاحيات الأمان والسرية وضبط الأداء هو:",
    opts: [
      { k: "أ", t: "مبرمج قاعدة البيانات" },
      { k: "ب", t: "مدير قاعدة البيانات (DBA)" },
      { k: "ج", t: "مصمم قاعدة البيانات" },
      { k: "د", t: "المستخدم النهائي" },
    ],
    correct: 1,
    takeaway: "الـ DBA يتولى التشغيل والأمان والصلاحيات والأداء؛ أما المصمم فللبنية المنطقية.",
  },
  {
    id: 12,
    q: <>في التصميم العلائقي، الكينونة المركبة (الجدول الوسيط) تُستخدم لتحويل علاقة <Ltr accent="#7C3AED">M:M</Ltr> إلى:</>,
    opts: [
      { k: "أ", t: "علاقة واحد لواحد (1:1)" },
      { k: "ب", t: "علاقتين واحد لمتعدد (1:M)" },
      { k: "ج", t: "علاقة دائرية (Recursive)" },
      { k: "د", t: "جدول بدون مفاتيح" },
    ],
    correct: 1,
    takeaway: "نكسر M:M بجدول وسيط يرتبط بالطرفين بعلاقتي واحد لمتعدد (1:M).",
  },
  {
    id: 13,
    q: "مسألة د. أميرة (ERD): كيف نصنف ونرمز لصفتي \"العنوان (الشارع، المدينة)\" و\"أرقام الهاتف\" للطالب؟",
    opts: [
      { k: "أ", t: "العنوان: صفة مركبة (متفرع لبيضويين) | الهاتف: متعددة القيم (بيضوي مزدوج)" },
      { k: "ب", t: "العنوان: صفة مشتقة (متقطع) | الهاتف: صفة مفتاحية (تحتها خط)" },
    ],
    correct: 0,
    takeaway: "المركبة تتجزأ لأجزاء مستقلة المعنى، والمتعددة القيم تقبل أكثر من رقم لنفس الطالب.",
  },
  {
    id: 14,
    q: <>مقارنة عملية: في جدول الطلاب، لماذا يُمنع ترك <Ltr accent="#D97706">Student_ID (PK)</Ltr> فارغاً بينما يُسمح بتكرار <Ltr accent="#0284C7">Dept_ID (FK)</Ltr>؟</>,
    opts: [
      { k: "أ", t: "الـ PK يضمن الفرادة (لا تكرار ولا NULL)، والـ FK يربط عدة طلاب بنفس القسم (1:M)." },
      { k: "ب", t: "كلاهما يقبل NULL والتكرار ولكن الـ FK يُكتب في جدول الأقسام فقط." },
    ],
    correct: 0,
    takeaway: "جوهر الفرق بين النزاهة الكيانية (PK) والنزاهة الإشارية (FK).",
  },
];

const QuizQuestionWrapper = ({ item, qFrames, cdFrames, dur, globalStart }) => {
  const frame = useCurrentFrame();
  const revealFrame = qFrames + cdFrames;
  const totalDur = dur || qFrames + cdFrames + 144;
  const exit = getExitMotion(frame, totalDur, { exitFrames: 8, leadEnd: 1, slideY: -10, scaleTo: 0.97 });
  return (
    <AbsoluteFill>
      <LightCanvas mood="quiz_challenge" />
      <OrbitalDepthBackdrop accent="#7C3AED" secondary="#10B981" />
      <UniversalChrome
        mood="quiz_challenge"
        lessonLabel={LESSON_LABEL}
        sectionTitle={`بنك الأسئلة · سؤال ${item.id} من ${QUIZ_ITEMS.length}`}
        footerLabel={FOOTER_LABEL}
        sceneNum={15}
        totalScenes={TOTAL_SCENES}
        globalFrame={globalStart + frame}
        totalFrames={timings.totalFrames || 240}
        fps={timings.fps || 30}
      />
      <SceneStage
        gap={10}
        style={{
          opacity: exit.opacity,
          transform: `translateY(${exit.translateY.toFixed(2)}px) scale(${exit.scale.toFixed(4)})`,
        }}
      >
        <InteractiveQuizCard
          questionIndex={item.id}
          totalQuestions={QUIZ_ITEMS.length}
          question={item.q}
          options={item.opts}
          correctIdx={item.correct}
          takeaway={item.takeaway}
          qFrames={qFrames}
          cdFrames={cdFrames}
          countdownSec={4}
        />
        <div
          dir="rtl"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            minHeight: 46,
            marginTop: 2,
            fontFamily: FONT_AR,
          }}
        >
          {frame < revealFrame ? (
            <>
              <AnimatedSticker
                name="thinking"
                size={38}
                delay={4}
                exitFrame={Math.max(12, revealFrame - 6)}
                exitDuration={6}
                entrance="pop"
              />
              <span style={{ fontSize: 13.5, fontWeight: 700, color: "#6D28D9" }}>
                فكّر سريعاً واختر إجابتك قبل انتهاء العدّاد
              </span>
            </>
          ) : (
            <div style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 10 }}>
              <div style={{ position: "relative", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", pointerEvents: "none" }}>
                  <ConfettiBurst triggerFrame={revealFrame} durationFrames={30} spread={95} seed={item.id * 17 + 7} />
                </div>
                <AnimatedSticker
                  name="check_mark"
                  size={40}
                  delay={revealFrame}
                  exitFrame={Math.max(revealFrame + 12, totalDur - 10)}
                  exitDuration={8}
                  entrance="pop"
                />
              </div>
              <span style={{ fontSize: 14, fontWeight: 900, color: "#047857" }}>
                أحسنت! ثبّت القاعدة في ذهنك
              </span>
            </div>
          )}
        </div>
      </SceneStage>
      <ProceduralSfxCue name="pop" at={revealFrame} leadFrames={2} volume={0.15} />
      <StudioFinishOverlay />
    </AbsoluteFill>
  );
};

const QuizIntroWrapper = ({ introFrames, quizFrom }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.quizIntro.elements;
  const headerState = getCueElementState(
    frame,
    fps,
    introFrames,
    { enterSec: 0, highlights: [] },
    { distance: 16, exitFrames: 10 }
  );

  return (
    <AbsoluteFill>
      <LightCanvas mood="quiz_challenge" />
      <OrbitalDepthBackdrop accent="#7C3AED" secondary="#F59E0B" />
      <ProceduralSfxCue name="shimmer" at={0} leadFrames={0} volume={0.16} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.countBadge.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.catTrueFalse.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.timerBanner.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.readyCta.enterSec, fps)} leadFrames={2} volume={0.16} />
      <UniversalChrome
        mood="quiz_challenge"
        lessonLabel={LESSON_LABEL}
        sectionTitle="بنك الأسئلة التفاعلي (14 سؤالاً)"
        footerLabel={FOOTER_LABEL}
        sceneNum={15}
        totalScenes={TOTAL_SCENES}
        globalFrame={quizFrom + frame}
        totalFrames={timings.totalFrames || 240}
        fps={timings.fps || 30}
      />
      <SceneStage gap={16} style={{ justifyContent: "center" }}>
        <CueMotionBox state={headerState}>
          <div
            dir="rtl"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 10,
              fontFamily: FONT_AR,
            }}
          >
            <AnimatedSticker
              name="target"
              size={56}
              delay={6}
              exitFrame={Math.max(20, introFrames - 12)}
              exitDuration={10}
              loop
              entrance="pop"
            />
            <span
              style={{
                background: "#EDE9FE",
                color: "#6D28D9",
                border: "1.5px solid #7C3AED44",
                borderRadius: 999,
                padding: "4px 16px",
                fontSize: 14,
                fontWeight: 900,
              }}
            >
              بنك الأسئلة التفاعلي · الفصل الأول
            </span>
            <div style={{ fontSize: 30, fontWeight: 900, color: LIGHT_THEME.textPrimary, lineHeight: 1.3 }}>
              14 سؤالاً متدرجاً مع عدّاد 4 ثوانٍ
            </div>
            <div style={{ fontSize: 15.5, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.5 }}>
              صح أم خطأ، اختيار من متعدد، ومسائل ERD ومفاتيح الجداول العملية.
            </div>
          </div>
        </CueMotionBox>

        <Scene15QuizIntroBeat
          frame={frame}
          fps={fps}
          durationFrames={introFrames}
          cues={cues}
        />
      </SceneStage>
      <StudioFinishOverlay />
    </AbsoluteFill>
  );
};

const Scene15QuizBank = ({ cfg }) => {
  const introFrames = cfg.introFrames || 120;
  const cd = cfg.cdFrames || 96;
  const quizFrom = cfg.from || 0;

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
        <QuizIntroWrapper introFrames={introFrames} quizFrom={quizFrom} />
        <Audio src={staticFile("audio/quiz_intro.wav")} />
      </Sequence>

      {blocks.map((b) => (
        <Sequence key={b.item.id} from={b.start} durationInFrames={b.dur}>
          <QuizQuestionWrapper
            item={b.item}
            qFrames={b.qF}
            cdFrames={cd}
            dur={b.dur}
            globalStart={quizFrom + b.start}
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
export const DbVideo01Light = () => {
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
        totalFrames={timings.totalFrames || 4560}
        duckRanges={[{ from: qz.from, to: qz.from + qz.duration }]}
        duckFactor={0.65}
      />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={s1.duration + T}>
          <Scene01Intro from={s1.from} duration={s1.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, T)} />

        <TransitionSeries.Sequence durationInFrames={s2.duration + T}>
          <Scene02AnatomyDBMS from={s2.from} duration={s2.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, T)} />

        <TransitionSeries.Sequence durationInFrames={s3.duration + T}>
          <Scene03Architecture from={s3.from} duration={s3.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, T)} />

        <TransitionSeries.Sequence durationInFrames={s4.duration + T}>
          <Scene04ErdSymbols from={s4.from} duration={s4.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(3, T)} />

        <TransitionSeries.Sequence durationInFrames={s5.duration + T}>
          <Scene05KeysCompare from={s5.from} duration={s5.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(4, T)} />

        <TransitionSeries.Sequence durationInFrames={s6.duration + T}>
          <Scene06Relationships from={s6.from} duration={s6.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(5, T)} />

        <TransitionSeries.Sequence durationInFrames={s7.duration + T}>
          <Scene07DbmsTypes from={s7.from} duration={s7.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(6, T)} />

        <TransitionSeries.Sequence durationInFrames={s8.duration + T}>
          <Scene08TeamRoles from={s8.from} duration={s8.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(7, T)} />

        <TransitionSeries.Sequence durationInFrames={s9.duration + T}>
          <Scene09ProsConsBank from={s9.from} duration={s9.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(8, T)} />

        <TransitionSeries.Sequence durationInFrames={s10.duration + T}>
          <Scene10CaseStudy from={s10.from} duration={s10.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(9, T)} />

        <TransitionSeries.Sequence durationInFrames={s11.duration + T}>
          <Scene11AmiraUniversityERD from={s11.from} duration={s11.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(10, T)} />

        <TransitionSeries.Sequence durationInFrames={s12.duration + T}>
          <Scene12SheetBasma from={s12.from} duration={s12.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(11, T)} />

        <TransitionSeries.Sequence durationInFrames={s13.duration + T}>
          <Scene13Comparisons from={s13.from} duration={s13.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(12, T)} />

        <TransitionSeries.Sequence durationInFrames={s14.duration + T}>
          <Scene14SummaryOutro from={s14.from} duration={s14.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(13, T)} />

        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <Scene15QuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
