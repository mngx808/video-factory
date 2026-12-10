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
  Ltr,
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
import { ConnectorArc, HeroStage } from "../components/motion";
import timings from "../timings.json";
import fullCues from "../cues/db_video2_full_cues.json";
import {
  Scene01CodeVsLoopBeat,
  Scene01DeclarativeSideBeat,
  Scene01OptimizerFooterBeat,
  Scene01RelationalTeaseBeat,
  Scene01WelcomeBeat,
  Scene02CoddIntroBeat,
  Scene02RuleDemoBeat,
  Scene02TableAnatomyBeat,
  Scene03ExamWarningBeat,
  Scene03MilestoneBeat,
  Scene04AppsShowcaseBeat,
  Scene04BankTransferBeat,
  Scene04GoalPreviewBeat,
  Scene05CategoryStageBeat,
  Scene05DclSideBeat,
  Scene05DdlSideBeat,
  Scene05RolesWheelBeat,
  Scene06IntroBeat,
  Scene06LiveStateBeat,
  Scene07CandidateSideBeat,
  Scene07DenormSummaryBeat,
  Scene07KeysOverviewBeat,
  Scene07KeysTableBeat,
  Scene07NormSideBeat,
  Scene07NormTablesBeat,
  Scene07PillarsIntroBeat,
  Scene07PkSideBeat,
  Scene08JoinResultStripBeat,
  Scene08JoinRowMatchBeat,
  Scene08JoinSideBeat,
  Scene08PowerIntroBeat,
  Scene08SubqueryDemoBeat,
  Scene09IndexVisualBeat,
  Scene09IntroBeat,
  Scene09ProcNetworkBeat,
  Scene09ViewSecurityBeat,
  Scene10AggVsWinStripBeat,
  Scene10AggregateDemoBeat,
  Scene10IntroBeat,
  Scene10WindowFrameBeat,
  Scene11DbmsSpotlightBeat,
  Scene11IntroBeat,
  Scene12IntroBeat,
  Scene12ProsSideBeat,
  Scene12ProsVisualBeat,
  Scene12SqlVsNosqlBeat,
  Scene13CelebrationBeat,
  Scene13FactSpotlightBeat,
  Scene13QuizAndDdlPreviewBeat,
} from "./DbVideo02StoryBeats";

const S = LIGHT_THEME.syntax;
const TOTAL_SCENES = 14;
const LESSON_LABEL = "قواعد البيانات · فيديو ٢";
const FOOTER_LABEL = "BIS Level 3 · Database Video 02 · Intro to SQL (v5_semantic_sync 4:5)";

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
    totalFrames={timings.totalFrames || 34128}
    fps={timings.fps || 30}
    audioFile={audioFile}
    enterSfx={enterSfx}
  >
    {children}
  </V3SceneShell>
);

// =========================================================================
// SCENE 01: INTRO — SQL AS A DECLARATIVE LANGUAGE
// =========================================================================
const Scene01SqlIntro = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = getMoodPalette("hook_excited");
  const cues = fullCues.scenes.scene1.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const flowState = getCueElementState(frame, fps, duration, cues.flowDiagram, { distance: 20, exitFrames: 11 });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards, {
    dimOpacity: 0.4,
    activeScale: 1.02,
    distance: 20,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.goldenRuleCallout, { distance: 16, exitFrames: 10 });

  const qStrength = getHighlightStrength(frame, fps, cues.flowDiagram.queryHighlights);
  const dStrength = getHighlightStrength(frame, fps, cues.flowDiagram.dbmsHighlights);
  const fStrength = getHighlightStrength(frame, fps, cues.flowDiagram.forwardFlowWindows);
  const rStrength = getHighlightStrength(frame, fps, cues.flowDiagram.returnFlowWindows);
  const activeStage = qStrength >= 0.4 ? 0 : dStrength >= 0.4 ? 2 : -1;
  const activeFlow = fStrength >= 0.4 ? "forward" : rStrength >= 0.4 ? "return" : "none";

  const compareCols = [
    {
      badge: "ماذا نريد كنتيجة فقط",
      title: "SQL الوصفية (Declarative)",
      accent: "#059669",
      bg: "#ECFDF5",
      items: [
        "تحدد النتيجة والشروط دون كتابة خطوات التنفيذ.",
        "الـ DBMS يختار الخوارزمية والفهرس تلقائياً.",
      ],
    },
    {
      badge: "كيف ننفذ خطوة بخطوة",
      title: "اللغات الإجرائية (Procedural)",
      accent: "#DC2626",
      bg: "#FFE4E6",
      items: [
        <>مثل <Ltr accent="#DC2626">C++ / Java / Python</Ltr>.</>,
        "تكتب الحلقات البرمجية وإدارة الذاكرة يدوياً.",
      ],
    },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="ما هي لغة SQL؟ (لغة وصفية)"
      sceneNum={1}
      from={from}
      duration={duration}
      audioFile="audio/scene1.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="whoosh_soft" at={secToFrame(cues.flowDiagram.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerLightbulb.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.compareCards[0].enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.compareCards[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.goldenRuleCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="الفصل الثاني · مقدمة شاملة إلى لغة SQL"
              title={
                <>
                  لغة الاستعلام المهيكلة (<Ltr accent={p.accent}>SQL</Ltr>) — لغة{" "}
                  <HighlighterSwipe color="#FEF08A" delay={secToFrame(cues.highlighter.enterSec, fps)} duration={14} rtl>
                    وصفية
                  </HighlighterSwipe>
                </>
              }
              subtitle={
                <>
                  أهم تصنيف في بنك الأسئلة: <Ltr accent={p.accent}>SQL</Ltr> لغة{" "}
                  <Ltr accent="#059669">Declarative</Ltr> تصف النتيجة المطلوبة وليست إجرائية!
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        {!flowState.isEntered && (
          <Scene01WelcomeBeat frame={frame} fps={fps} endSec={cues.flowDiagram.enterSec + 0.12} />
        )}

        {flowState.isEntered && (
          <CueMotionBox state={flowState}>
            <HeroStage accent={p.accent} bgTint="#FFFFFF" padding="8px 10px" breatheAmplitude={0}>
              <AnimatedFlowDiagram
                leftNode={{ icon: "🧑‍💻", title: "SQL Query", subtitle: "وصف النتيجة فقط", color: "#4F46E5" }}
                rightNode={{ icon: "⚙️", title: "DBMS Engine", subtitle: "يختار الخطة المثلى", color: "#059669" }}
                forwardLabel="WHAT WE WANT · ماذا نريد"
                returnLabel="OPTIMAL PLAN + RESULT"
                activeStage={activeStage}
                activeFlow={activeFlow}
                forwardColor="#4F46E5"
                returnColor="#059669"
              />
            </HeroStage>
          </CueMotionBox>
        )}

        {flowState.isEntered && (
          <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
            {!compareStates[0].isEntered && (
              <Scene01RelationalTeaseBeat
                frame={frame}
                fps={fps}
                startSec={cues.flowDiagram.enterSec - 0.08}
                endSec={cues.compareCards[0].enterSec + 0.12}
              />
            )}

            {compareStates[0].isEntered && (
              <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {compareCols.map((col, idx) => {
                  const st = compareStates[idx];
                  return (
                    <div key={col.title} style={{ position: "relative", minHeight: 146 }}>
                      {idx === 1 && !st.isEntered && (
                        <Scene01DeclarativeSideBeat
                          frame={frame}
                          fps={fps}
                          startSec={cues.compareCards[0].enterSec + 0.05}
                          endSec={cues.compareCards[1].enterSec + 0.05}
                        />
                      )}
                      {st.isEntered && (
                        <CueMotionBox state={st} style={{ height: "100%" }}>
                          <SurfaceCard
                            padding="10px 12px"
                            borderAccent={st.isActive ? col.accent : `${col.accent}55`}
                            bg={col.bg}
                            style={{
                              direction: "rtl",
                              height: "100%",
                              boxSizing: "border-box",
                              boxShadow: st.isActive ? `0 10px 22px -6px ${col.accent}38, 0 0 0 2px ${col.accent}26` : undefined,
                            }}
                          >
                            <div style={{ marginBottom: 5 }}>
                              <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 11.5, padding: "2px 9px" }} />
                            </div>
                            <div style={{ fontFamily: FONT_AR, fontSize: 14.5, fontWeight: 900, color: LIGHT_THEME.textPrimary, marginBottom: 5 }}>
                              {col.title}
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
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
                                    padding: "4px 8px",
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
            )}

            {compareStates[0].isEntered && !calloutState.isEntered && (
              <div style={{ position: "relative", flex: 1, minHeight: 125 }}>
                <Scene01CodeVsLoopBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.compareCards[0].enterSec - 0.1}
                  endSec={cues.goldenRuleCallout.enterSec + 0.12}
                />
              </div>
            )}

            <CueCalloutBanner
              state={calloutState}
              icon="⚡"
              title={
                <>
                  <Ltr accent="#059669">SQL</Ltr> لغة وصفية لا إجرائية — الـ <Ltr accent="#4F46E5">DBMS</Ltr> يختار الخوارزمية والفهرس تلقائياً!
                </>
              }
              accent="#059669"
              bg="#ECFDF5"
              pill={<CalmBadge label="Declarative" accent="#059669" bg="#D1FAE5" />}
            />

            {calloutState.isEntered && (
              <div style={{ position: "relative", flex: 1, minHeight: 100 }}>
                <Scene01OptimizerFooterBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.goldenRuleCallout.enterSec - 0.15}
                  endSec={duration / fps - 0.35}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 02: EDGAR CODD RELATIONAL MODEL & 3 INTEGRITY RULES
// =========================================================================
const Scene02CoddIntegrity = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene2.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const schemaState = getCueElementState(frame, fps, duration, cues.schemaCard, { distance: 18, exitFrames: 11 });
  const ruleStates = getGroupCueStates(frame, fps, duration, cues.rules, {
    dimOpacity: 0.42,
    activeScale: 1.02,
    distance: 16,
    exitFrames: 11,
  });

  const entityHi = getHighlightStrength(frame, fps, cues.schemaCard.entityHighlights) > 0.25;
  const colHi = getHighlightStrength(frame, fps, cues.schemaCard.colHighlights) > 0.25;
  const rowHi = getHighlightStrength(frame, fps, cues.schemaCard.rowHighlights) > 0.25;
  const fkHi = getHighlightStrength(frame, fps, cues.schemaCard.fkHighlights) > 0.25;

  const rules = [
    {
      title: "1. النزاهة الكيانية",
      en: "Entity Integrity",
      desc: "فرادة السجلات وعدم تكرار المفتاح الأساسي أو تركه فارغاً.",
      color: "#4F46E5",
    },
    {
      title: "2. النزاهة الإشارية",
      en: "Referential Integrity",
      desc: "منع حذف سجل يُشار إليه بمفتاح أجنبي في جدول آخر.",
      color: "#0284C7",
    },
    {
      title: "3. النزاهة المجالية",
      en: "Domain Integrity",
      desc: "تقييد نوع ونطاق القيم المسموحة داخل كل عمود.",
      color: "#059669",
    },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="نموذج إدغار كود وقواعد النزاهة"
      sceneNum={2}
      from={from}
      duration={duration}
      audioFile="audio/scene2.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.stickerBooks.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.schemaCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.rules[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="click" at={secToFrame(cues.rules[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.rules[2].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge={
                <>
                  ورقة <Ltr accent="#0284C7">Edgar F. Codd</Ltr> البحثية · <Ltr accent="#0284C7">1970</Ltr>
                </>
              }
              title="الأساس العلائقي وقواعد النزاهة الثلاث"
              subtitle={
                <>
                  الجدول = كينونة، العمود = صفة، والصف = سجل أو <Ltr accent="#0284C7">Tuple</Ltr>.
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        {!schemaState.isEntered && (
          <Scene02CoddIntroBeat frame={frame} fps={fps} endSec={cues.schemaCard.enterSec + 0.12} />
        )}

        {schemaState.isEntered && (
          <CueMotionBox state={schemaState}>
            <SurfaceCard borderAccent={fkHi ? "#0284C7" : entityHi ? "#4F46E5" : "#0284C744"} padding="9px 12px" style={{ direction: "rtl" }}>
              <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", gap: 12, fontFamily: FONT_MONO, fontSize: 12 }}>
                <div
                  style={{
                    flex: 1,
                    border: `2px solid ${entityHi || colHi ? "#4F46E5" : "#4F46E588"}`,
                    borderRadius: 12,
                    overflow: "hidden",
                    boxShadow: entityHi ? "0 6px 16px -4px #4F46E544" : undefined,
                  }}
                >
                  <div style={{ background: entityHi ? "#E0E7FF" : "#EEF2FF", padding: "4px 9px", fontWeight: 900, color: "#312E81" }}>
                    Customers (Entity)
                  </div>
                  <div style={{ padding: "5px 9px", color: "#0F172A", fontWeight: 700, background: colHi ? "#E0F2FE" : "#FFFFFF" }}>
                    <span style={{ color: "#4F46E5" }}>PK</span> Customer_ID | Name
                  </div>
                </div>
                <div
                  style={{
                    flex: 1,
                    border: `2px solid ${fkHi || rowHi ? "#059669" : "#05966988"}`,
                    borderRadius: 12,
                    overflow: "hidden",
                    boxShadow: fkHi ? "0 6px 16px -4px #0284C744" : undefined,
                  }}
                >
                  <div style={{ background: rowHi ? "#D1FAE5" : "#ECFDF5", padding: "4px 9px", fontWeight: 900, color: "#065F46" }}>
                    Orders (Tuples)
                  </div>
                  <div style={{ padding: "5px 9px", color: "#0F172A", fontWeight: 700, background: fkHi ? "#E0F2FE" : "#FFFFFF" }}>
                    <span style={{ color: "#059669" }}>PK</span> Order_ID | <span style={{ color: "#0284C7", fontWeight: 900 }}>FK</span> Customer_ID
                  </div>
                </div>
              </div>
              <ConnectorArc
                x1={140}
                y1={18}
                x2={480}
                y2={18}
                curveOffset={20}
                height={44}
                color={fkHi ? "#0284C7" : "#4F46E5"}
                label="Customer_ID Link"
                delay={secToFrame(cues.schemaCard.arcEnterSec, fps)}
              />
            </SurfaceCard>
          </CueMotionBox>
        )}

        {schemaState.isEntered && !ruleStates[0].isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 165 }}>
            <Scene02TableAnatomyBeat
              frame={frame}
              fps={fps}
              startSec={cues.schemaCard.enterSec - 0.1}
              endSec={cues.rules[0].enterSec + 0.12}
            />
          </div>
        )}

        {ruleStates[0].isEntered && (
          <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 7, fontFamily: FONT_AR }}>
            {rules.map((r, idx) => {
              const st = ruleStates[idx];
              if (!st.isEntered) return null;
              return (
                <CueMotionBox key={r.en} state={st}>
                  <SurfaceCard
                    padding="8px 12px"
                    borderAccent={st.isActive ? r.color : `${r.color}44`}
                    bg={st.isActive ? `${r.color}14` : "#FFFFFF"}
                    style={{
                      direction: "rtl",
                      boxShadow: st.isActive ? `0 8px 18px -6px ${r.color}38` : undefined,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                      <span style={{ fontSize: 14.5, fontWeight: 900, color: r.color }}>{r.title}</span>
                      <Ltr accent={r.color}>{r.en}</Ltr>
                    </div>
                    <div style={{ fontSize: 12.8, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{r.desc}</div>
                  </SurfaceCard>
                </CueMotionBox>
              );
            })}
          </div>
        )}

        {ruleStates[0].isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 135 }}>
            <Scene02RuleDemoBeat
              frame={frame}
              fps={fps}
              stage="entity"
              startSec={cues.rules[0].enterSec - 0.12}
              endSec={cues.rules[1].enterSec + 0.12}
            />
            <Scene02RuleDemoBeat
              frame={frame}
              fps={fps}
              stage="ref"
              startSec={cues.rules[1].enterSec - 0.18}
              endSec={cues.rules[2].enterSec + 0.12}
            />
            <Scene02RuleDemoBeat
              frame={frame}
              fps={fps}
              stage="domain"
              startSec={cues.rules[2].enterSec - 0.18}
              endSec={duration / fps - 0.35}
            />
          </div>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 03: HISTORY & SQL STANDARDS TIMELINE (1970 -> 2023)
// =========================================================================
const Scene03StandardsTimeline = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene3.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const milestoneStates = getGroupCueStates(frame, fps, duration, cues.milestones, {
    dimOpacity: 0.45,
    dimScale: 0.99,
    activeScale: 1.015,
    distance: 14,
    exitFrames: 11,
  });

  const milestones = [
    { yr: "1970–79", title: <>Codd ← IBM SEQUEL ← Oracle</>, detail: <>نموذج كود (<Ltr accent="#4F46E5">1970</Ltr>)، مشروع <Ltr accent="#4F46E5">System R</Ltr>، وأول تطبيق تجاري (<Ltr accent="#4F46E5">Oracle 1979</Ltr>)</>, col: "#4F46E5" },
    { yr: "SQL-86", title: <>أول معيار قياسي <Ltr accent="#0284C7">ANSI/ISO</Ltr></>, detail: <>وضع الأوامر الأساسية: <Ltr accent="#0284C7">SELECT, INSERT, UPDATE, DELETE</Ltr></>, col: "#0284C7" },
    { yr: "SQL-92", title: "الربط والاستعلامات الفرعية", detail: <>إضافة أنواع الربط <Ltr accent="#059669">JOIN</Ltr> و <Ltr accent="#059669">Subqueries</Ltr></>, col: "#059669" },
    { yr: "SQL:1999", title: <><Ltr accent="#7C3AED">SQL3</Ltr> والبرمجة الإجرائية</>, detail: <>إدخال الإجراءات المخزنة <Ltr accent="#7C3AED">Stored Procedures</Ltr> والدوال المعرفة</>, col: "#7C3AED" },
    { yr: "SQL:2003", title: <><Ltr accent="#D97706">XML</Ltr> والدوال النافذة</>, detail: <>دعم <Ltr accent="#D97706">XML</Ltr> و <Ltr accent="#D97706">Window Functions</Ltr> مثل <Ltr accent="#D97706">RANK() OVER</Ltr></>, col: "#D97706" },
    { yr: "SQL:2016", title: <><Ltr accent="#0284C7">JSON</Ltr> والبيانات غير المنظمة</>, detail: <>التوسع لدعم صيغة <Ltr accent="#0284C7">JSON</Ltr> وتكاملها مع الجداول</>, col: "#0284C7" },
    { yr: "SQL:2023", title: "أحدث معيار قياسي", detail: <>إضافة استعلامات الرسوم البيانية <Ltr accent="#DC2626">Property Graph Queries</Ltr></>, col: "#DC2626" },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="تاريخ وإصدارات SQL (1970–2023)"
      sceneNum={3}
      from={from}
      duration={duration}
      audioFile="audio/scene3.wav"
      enterSfx="whoosh_fast"
    >
      <ProceduralSfxCue name="alert" at={secToFrame(cues.stickerPoliceLight.enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.milestones[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.milestones[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.milestones[2].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.milestones[3].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.milestones[4].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.milestones[5].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.milestones[6].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="تنبيه بنك الأسئلة (2026-11-11)"
              title={
                <>
                  خط الزمن الذهبي لإصدارات معايير <Ltr accent="#DC2626">SQL</Ltr>
                </>
              }
              subtitle="أسئلة الإصدارات من الأسئلة الحاسمة في البنك — ركّز على الميزة المضافة في كل إصدار."
            />
          </div>
          <AnimatedSticker
            name="police_light"
            size={48}
            delay={secToFrame(cues.stickerPoliceLight.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
        {!milestoneStates[0].isEntered && (
          <Scene03ExamWarningBeat frame={frame} fps={fps} endSec={cues.milestones[0].enterSec + 0.12} />
        )}

        {milestoneStates[0].isEntered && (
          <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 5, fontFamily: FONT_AR }}>
            {milestones.map((m, idx) => {
              const st = milestoneStates[idx];
              if (!st.isEntered) return null;
              return (
                <CueMotionBox key={m.yr} state={st}>
                  <SurfaceCard
                    padding="5.5px 10px"
                    borderAccent={st.isActive ? m.col : `${m.col}44`}
                    bg={st.isActive ? `${m.col}14` : "#FFFFFF"}
                    style={{
                      direction: "rtl",
                      display: "flex",
                      alignItems: "center",
                      gap: 9,
                      boxShadow: st.isActive ? `0 8px 18px -6px ${m.col}38` : undefined,
                    }}
                  >
                    <span
                      dir="ltr"
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 11,
                        fontWeight: 900,
                        background: m.col,
                        color: "#FFFFFF",
                        borderRadius: 8,
                        padding: "3px 8px",
                        minWidth: 70,
                        textAlign: "center",
                        flexShrink: 0,
                        unicodeBidi: "isolate",
                      }}
                    >
                      {m.yr}
                    </span>
                    <div style={{ lineHeight: 1.25 }}>
                      <div style={{ fontSize: 13, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{m.title}</div>
                      <div style={{ fontSize: 11.2, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{m.detail}</div>
                    </div>
                  </SurfaceCard>
                </CueMotionBox>
              );
            })}
          </div>
        )}

        {milestoneStates[0].isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 120 }}>
            <Scene03MilestoneBeat
              frame={frame}
              fps={fps}
              stage="ibm"
              startSec={cues.milestones[0].enterSec - 0.1}
              endSec={cues.milestones[0].renameSec + 0.12}
            />
            <Scene03MilestoneBeat
              frame={frame}
              fps={fps}
              stage="oracle"
              startSec={cues.milestones[0].renameSec - 0.18}
              endSec={cues.milestones[1].enterSec + 0.12}
            />
            <Scene03MilestoneBeat
              frame={frame}
              fps={fps}
              stage="sql86"
              startSec={cues.milestones[1].enterSec - 0.18}
              endSec={cues.milestones[2].enterSec + 0.12}
            />
            <Scene03MilestoneBeat
              frame={frame}
              fps={fps}
              stage="sql92"
              startSec={cues.milestones[2].enterSec - 0.18}
              endSec={cues.milestones[3].enterSec + 0.12}
            />
            <Scene03MilestoneBeat
              frame={frame}
              fps={fps}
              stage="sql1999"
              startSec={cues.milestones[3].enterSec - 0.18}
              endSec={cues.milestones[4].enterSec + 0.12}
            />
            <Scene03MilestoneBeat
              frame={frame}
              fps={fps}
              stage="sql2003"
              startSec={cues.milestones[4].enterSec - 0.18}
              endSec={cues.milestones[5].enterSec + 0.12}
            />
            <Scene03MilestoneBeat
              frame={frame}
              fps={fps}
              stage="sql2016"
              startSec={cues.milestones[5].enterSec - 0.18}
              endSec={cues.milestones[6].enterSec + 0.12}
            />
            <Scene03MilestoneBeat
              frame={frame}
              fps={fps}
              stage="sql2023"
              startSec={cues.milestones[6].enterSec - 0.18}
              endSec={duration / fps - 0.35}
            />
          </div>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 04: 5 GOALS & REAL-WORLD USES OF SQL
// =========================================================================
const Scene04FiveGoals = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene4.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const goalStates = getGroupCueStates(frame, fps, duration, cues.goals, {
    dimOpacity: 0.44,
    activeScale: 1.018,
    distance: 14,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.appsCallout, { distance: 14, exitFrames: 10 });

  const goals = [
    { num: "1", t: "استرجاع البيانات", cmd: "SELECT + WHERE + ORDER BY + GROUP BY", col: "#4F46E5" },
    { num: "2", t: "معالجة البيانات", cmd: "INSERT / UPDATE / DELETE", col: "#0284C7" },
    { num: "3", t: "إدارة هيكلية القاعدة", cmd: "CREATE / ALTER / DROP", col: "#059669" },
    { num: "4", t: "التحكم في الأمان والأذونات", cmd: "GRANT / REVOKE", col: "#D97706" },
    { num: "5", t: "إدارة المعاملات المصرفية", cmd: "COMMIT / ROLLBACK (وحدة متكاملة)", col: "#7C3AED" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="الأهداف الخمسة لاستخدام SQL"
      sceneNum={4}
      from={from}
      duration={duration}
      audioFile="audio/scene4.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerTarget.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.goals[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.goals[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.goals[2].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.goals[3].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.goals[4].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge={
                <>
                  المصارف · <Ltr accent="#059669">Amazon</Ltr> · <Ltr accent="#059669">Tableau</Ltr> ·{" "}
                  <Ltr accent="#059669">SQLite</Ltr>
                </>
              }
              title="خمسة أهداف متكاملة تشغّل الأنظمة العالمية"
              subtitle="من التجارة الإلكترونية وأدوات التحليل حتى تطبيقات الهواتف والتحويلات البنكية."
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {!goalStates[0].isEntered && (
          <Scene04AppsShowcaseBeat frame={frame} fps={fps} endSec={cues.goals[0].enterSec + 0.12} />
        )}

        {goalStates[0].isEntered && (
          <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: FONT_AR }}>
            {goals.map((g, idx) => {
              const st = goalStates[idx];
              if (!st.isEntered) return null;
              return (
                <CueMotionBox key={g.num} state={st}>
                  <SurfaceCard
                    padding="7px 12px"
                    borderAccent={st.isActive ? g.col : `${g.col}44`}
                    bg={st.isActive ? `${g.col}12` : "#FFFFFF"}
                    style={{
                      direction: "rtl",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 10,
                      boxShadow: st.isActive ? `0 8px 18px -6px ${g.col}36` : undefined,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                      <span
                        dir="ltr"
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: 8,
                          background: g.col,
                          color: "#FFFFFF",
                          fontFamily: FONT_MONO,
                          fontWeight: 900,
                          fontSize: 13.5,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {g.num}
                      </span>
                      <span style={{ fontSize: 14.2, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{g.t}</span>
                    </div>
                    <Ltr accent={g.col}>{g.cmd}</Ltr>
                  </SurfaceCard>
                </CueMotionBox>
              );
            })}
          </div>
        )}

        {goalStates[0].isEntered && !calloutState.isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 155 }}>
            <Scene04GoalPreviewBeat
              frame={frame}
              fps={fps}
              stage="g1"
              startSec={cues.goals[0].enterSec - 0.1}
              endSec={cues.goals[1].enterSec + 0.12}
            />
            <Scene04GoalPreviewBeat
              frame={frame}
              fps={fps}
              stage="g2"
              startSec={cues.goals[1].enterSec - 0.18}
              endSec={cues.goals[2].enterSec + 0.12}
            />
            <Scene04GoalPreviewBeat
              frame={frame}
              fps={fps}
              stage="g3"
              startSec={cues.goals[2].enterSec - 0.18}
              endSec={cues.goals[3].enterSec + 0.12}
            />
            <Scene04GoalPreviewBeat
              frame={frame}
              fps={fps}
              stage="g4"
              startSec={cues.goals[3].enterSec - 0.18}
              endSec={cues.appsCallout.enterSec + 0.12}
            />
          </div>
        )}

        <CueCalloutBanner
          state={calloutState}
          icon="🏦"
          title={
            <>
              تطبيقات حية: المصارف (تحويلات آمنة) · <Ltr accent="#059669">Amazon</Ltr> (الطلبات) ·{" "}
              <Ltr accent="#059669">Tableau</Ltr> (التحليلات) · <Ltr accent="#059669">SQLite</Ltr> (الهواتف).
            </>
          }
          accent="#059669"
          bg="#ECFDF5"
        />

        {calloutState.isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 125 }}>
            <Scene04BankTransferBeat
              frame={frame}
              fps={fps}
              startSec={cues.appsCallout.enterSec - 0.15}
              endSec={duration / fps - 0.35}
            />
          </div>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 05: 4 CATEGORIES OF SQL (DDL, DML, DCL, TCL)
// =========================================================================
const Scene05SqlCategories = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene5.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const catStates = getGroupCueStates(frame, fps, duration, cues.categories, {
    dimOpacity: 0.45,
    activeScale: 1.022,
    distance: 16,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.truncateCallout, { distance: 14, exitFrames: 10 });

  const cats = [
    { code: "DDL", ar: "لغة تعريف البيانات", role: "أدوات المهندس المعماري للهيكل", cmds: "CREATE · ALTER · DROP · TRUNCATE", color: "#4F46E5" },
    { code: "DML", ar: "لغة معالجة البيانات", role: "التفاعل مع المحتوى داخل الجداول", cmds: "SELECT · INSERT · UPDATE · DELETE", color: "#0284C7" },
    { code: "DCL", ar: "لغة التحكم بالبيانات", role: <>الأمان والصلاحيات والامتثال (<Ltr accent="#D97706">GDPR</Ltr>)</>, cmds: "GRANT · REVOKE", color: "#D97706" },
    { code: "TCL", ar: "لغة التحكم بالمعاملات", role: <>الحفاظ على مبدأ سلامة المعاملات <Ltr accent="#059669">ACID</Ltr></>, cmds: "COMMIT · ROLLBACK · SAVEPOINT", color: "#059669" },
  ];

  const renderCatCell = (c, idx) => {
    const st = catStates[idx];
    return (
      <div key={c.code} style={{ position: "relative", minHeight: 118 }}>
        {idx === 1 && !st.isEntered && (
          <Scene05DdlSideBeat
            frame={frame}
            fps={fps}
            startSec={cues.categories[0].enterSec + 0.1}
            endSec={cues.categories[1].enterSec + 0.05}
          />
        )}
        {idx === 3 && !st.isEntered && (
          <Scene05DclSideBeat
            frame={frame}
            fps={fps}
            startSec={cues.categories[2].enterSec + 0.1}
            endSec={cues.categories[3].enterSec + 0.05}
          />
        )}
        {st.isEntered && (
          <CueMotionBox state={st} style={{ height: "100%" }}>
            <SurfaceCard
              padding="10px 11px"
              borderAccent={st.isActive ? c.color : `${c.color}44`}
              bg={st.isActive ? `${c.color}14` : "#FFFFFF"}
              style={{
                direction: "rtl",
                height: "100%",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 5,
                boxShadow: st.isActive ? `0 10px 22px -6px ${c.color}38` : undefined,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 14.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{c.ar}</span>
                <span
                  dir="ltr"
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 12.2,
                    fontWeight: 900,
                    background: c.color,
                    color: "#FFFFFF",
                    borderRadius: 7,
                    padding: "2px 8px",
                    unicodeBidi: "isolate",
                  }}
                >
                  {c.code}
                </span>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{c.role}</div>
              <div
                dir="ltr"
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 10.6,
                  fontWeight: 700,
                  color: c.color,
                  background: "#F8FAFC",
                  border: `1px solid ${c.color}33`,
                  borderRadius: 7,
                  padding: "4px 6px",
                  textAlign: "center",
                }}
              >
                {c.cmds}
              </div>
            </SurfaceCard>
          </CueMotionBox>
        )}
      </div>
    );
  };

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="أقسام لغة SQL الأربعة"
      sceneNum={5}
      from={from}
      duration={duration}
      audioFile="audio/scene5.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.categories[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="alert" at={secToFrame(cues.truncateCallout.enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.categories[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.categories[2].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.categories[3].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="توزيع الصلاحيات داخل المؤسسة"
              title={
                <>
                  الفئات الأربع لأوامر لغة <Ltr accent="#0284C7">SQL</Ltr>
                </>
              }
              subtitle="كل فئة مسؤولة عن مستوى محدد: الهيكل، المحتوى، الصلاحيات، أو المعاملات."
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
        {!catStates[0].isEntered && (
          <Scene05RolesWheelBeat frame={frame} fps={fps} endSec={cues.categories[0].enterSec + 0.12} />
        )}

        {catStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, fontFamily: FONT_AR }}>
              {renderCatCell(cats[0], 0)}
              {renderCatCell(cats[1], 1)}
            </div>

            {catStates[2].isEntered && (
              <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, fontFamily: FONT_AR }}>
                {renderCatCell(cats[2], 2)}
                {renderCatCell(cats[3], 3)}
              </div>
            )}

            <CueCalloutBanner
              state={calloutState}
              icon="⚡"
              title={
                <>
                  نقطة امتحان: <Ltr accent="#DC2626">TRUNCATE</Ltr> (أمر <Ltr accent="#4F46E5">DDL</Ltr>) أسرع من{" "}
                  <Ltr accent="#DC2626">DELETE</Ltr> لأنه لا يسجل كل صف محذوف كمعاملة!
                </>
              }
              accent="#DC2626"
              bg="#FFE4E6"
            />

            <div style={{ position: "relative", flex: 1, minHeight: 135 }}>
              <Scene05CategoryStageBeat
                frame={frame}
                fps={fps}
                stage="ddl"
                startSec={cues.categories[0].enterSec - 0.1}
                endSec={cues.truncateCallout.enterSec + 0.12}
              />
              <Scene05CategoryStageBeat
                frame={frame}
                fps={fps}
                stage="truncate"
                startSec={cues.truncateCallout.enterSec - 0.18}
                endSec={cues.categories[1].enterSec + 0.12}
              />
              <Scene05CategoryStageBeat
                frame={frame}
                fps={fps}
                stage="dml"
                startSec={cues.categories[1].enterSec - 0.18}
                endSec={cues.categories[2].enterSec + 0.12}
              />
              <Scene05CategoryStageBeat
                frame={frame}
                fps={fps}
                stage="dcl"
                startSec={cues.categories[2].enterSec - 0.18}
                endSec={cues.categories[3].enterSec + 0.12}
              />
              <Scene05CategoryStageBeat
                frame={frame}
                fps={fps}
                stage="tcl"
                startSec={cues.categories[3].enterSec - 0.18}
                endSec={duration / fps - 0.35}
              />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 06: PRACTICAL DCL & TCL EXAMPLES
// =========================================================================
const Scene06DclTclLive = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene6.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 18, exitFrames: 11 });
  const outState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 16, exitFrames: 11 });
  const outRowStates = getGroupCueStates(frame, fps, duration, cues.outputRows, {
    dimOpacity: 0.48,
    activeScale: 1.015,
    distance: 10,
    exitFrames: 10,
  });

  const isGrant = getHighlightStrength(frame, fps, cues.codePanel.grantHighlights) > 0.25;
  const isRevoke = getHighlightStrength(frame, fps, cues.codePanel.revokeHighlights) > 0.25;
  const isCommit = getHighlightStrength(frame, fps, cues.codePanel.commitHighlights) > 0.25;
  const isRollback = getHighlightStrength(frame, fps, cues.codePanel.rollbackHighlights) > 0.25;
  const isSavepoint = getHighlightStrength(frame, fps, cues.codePanel.savepointHighlights) > 0.25;
  const activeLine = isGrant ? 1 : isRevoke ? 2 : isSavepoint ? 4 : isCommit ? 5 : isRollback ? 6 : -1;

  const codeLines = [
    [{ t: "-- 1) DCL: Permissions & GDPR", c: S.comment }],
    [
      { t: "GRANT ", c: S.keyword, b: true },
      { t: "SELECT ", c: S.keyword, b: true },
      { t: "ON ", c: S.keyword },
      { t: "Customers ", c: S.func },
      { t: "TO ", c: S.keyword },
      { t: "'user_sales'", c: S.string },
      { t: ";", c: S.plain },
    ],
    [
      { t: "REVOKE ", c: S.danger, b: true },
      { t: "SELECT ", c: S.keyword },
      { t: "ON ", c: S.keyword },
      { t: "Customers ", c: S.func },
      { t: "FROM ", c: S.keyword },
      { t: "'user_sales'", c: S.string },
      { t: ";", c: S.plain },
    ],
    [{ t: "-- 2) TCL: Bank Transfer (ACID)", c: S.comment }],
    [{ t: "SAVEPOINT ", c: S.param, b: true }, { t: "before_fee;", c: S.plain }],
    [{ t: "COMMIT", c: S.string, b: true }, { t: ";   ", c: S.plain }, { t: "-- Permanent save", c: S.comment }],
    [{ t: "ROLLBACK", c: S.danger, b: true }, { t: "; ", c: S.plain }, { t: "-- Undo all changes", c: S.comment }],
  ];

  const outputRows = [
    { t: "> GRANT SELECT ON Customers -> Permission Granted", c: "#38BDF8", b: true },
    { t: "> REVOKE SELECT ON Customers -> Permission Revoked", c: "#FBBF24", b: true },
    { t: "> COMMIT -> Changes permanently written (ACID OK)", c: "#34D399", b: true },
    { t: "> ROLLBACK -> Restored original state on error", c: "#FB7185", b: true },
    { t: "> SAVEPOINT before_fee -> Partial checkpoint saved", c: "#FBBF24" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="تطبيق عملي على DCL و TCL"
      sceneNum={6}
      from={from}
      duration={duration}
      audioFile="audio/scene6.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="click" at={secToFrame(cues.outputRows[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.outputRows[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="success" at={secToFrame(cues.outputRows[2].enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="alert" at={secToFrame(cues.outputRows[3].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.outputRows[4].enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="الأمان والمعاملات المالية عملياً"
              title={
                <>
                  تنفيذ أوامر <Ltr accent="#0284C7">GRANT/REVOKE</Ltr> و <Ltr accent="#059669">COMMIT/ROLLBACK</Ltr>
                </>
              }
              subtitle="التحكم في صلاحيات القراءة وحماية التحويلات البنكية من الأخطاء الجزئية."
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        {!codeState.isEntered && (
          <Scene06IntroBeat frame={frame} fps={fps} endSec={cues.codePanel.enterSec + 0.12} />
        )}

        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="dcl_tcl_security.sql"
              languageBadge="SQL · DCL + TCL"
              lines={codeLines}
              charsPerFrame={0.95}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#059669"
              fontSize={12.8}
            />
          </CueMotionBox>
        )}

        {outState.isEntered && (
          <CueMotionBox state={outState}>
            <div
              dir="ltr"
              style={{
                background: "#0B1220",
                borderRadius: 15,
                border: "1.5px solid #0284C766",
                overflow: "hidden",
                boxShadow: "0 10px 22px -6px rgba(15, 23, 42, 0.22)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "6px 13px",
                  background: "#0284C722",
                  borderBottom: "1px solid #0284C744",
                  fontFamily: FONT_MONO,
                  fontSize: 11.5,
                  fontWeight: 700,
                  color: "#E2E8F0",
                }}
              >
                <span>SQL TRANSACTION LOG</span>
                <span style={{ color: "#38BDF8" }}>ACID SAFE</span>
              </div>
              <div style={{ padding: "8px 12px", fontFamily: FONT_MONO, fontSize: 12, lineHeight: 1.5, display: "flex", flexDirection: "column", gap: 3 }}>
                {outputRows.map((r, idx) => {
                  const st = outRowStates[idx];
                  if (!st.isEntered) return null;
                  return (
                    <CueMotionBox key={r.t} state={st}>
                      <div
                        style={{
                          color: r.c,
                          fontWeight: r.b ? 700 : 500,
                          background: st.isActive ? "rgba(56,189,248,0.14)" : "transparent",
                          borderRadius: 6,
                          padding: "2px 6px",
                        }}
                      >
                        {r.t}
                      </div>
                    </CueMotionBox>
                  );
                })}
              </div>
            </div>
          </CueMotionBox>
        )}

        {codeState.isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 118 }}>
            <Scene06LiveStateBeat
              frame={frame}
              fps={fps}
              startSec={cues.codePanel.enterSec - 0.1}
              endSec={duration / fps - 0.35}
            />
          </div>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 07: CORE CONCEPTS — KEYS & NORMALIZATION
// =========================================================================
const Scene07KeysNormalization = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene7.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const keyStates = getGroupCueStates(frame, fps, duration, cues.keyTypes, {
    dimOpacity: 0.44,
    activeScale: 1.022,
    distance: 14,
    exitFrames: 11,
  });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards, {
    dimOpacity: 0.44,
    activeScale: 1.02,
    distance: 16,
    exitFrames: 11,
  });

  const keysStarted = frame >= secToFrame(cues.keysSection.enterSec, fps);

  const keyTypes = [
    { k: "Primary Key", ar: "المفتاح الأساسي", d: "فريد ويميز كل صف" },
    { k: "Foreign Key", ar: "المفتاح الخارجي", d: "يربط الجداول مع تحديث/حذف تلقائي" },
    { k: "Candidate Key", ar: "المفتاح المرشح", d: "البدائل المحتملة للأساسي" },
    { k: "Composite Key", ar: "المفتاح المركب", d: "يجمع أكثر من عمود معاً" },
  ];

  const compareCols = [
    {
      badge: "التصميم النظيف",
      title: "التطبيع (Normalization)",
      accent: "#059669",
      bg: "#ECFDF5",
      items: [
        "تقليل تكرار البيانات عبر تقسيم الجداول.",
        <>حل شذوذ التحديث (<Ltr accent="#059669">Update Anomaly</Ltr>) وتحسين السلامة.</>,
      ],
    },
    {
      badge: "تسريع القراءة الثقيلة",
      title: "إلغاء التطبيع (Denormalization)",
      accent: "#D97706",
      bg: "#FEF3C7",
      items: [
        <>دمج محسوب لبعض البيانات لتقليل عدد الـ <Ltr accent="#D97706">JOIN</Ltr>.</>,
        "يُستخدم لتسريع الاستعلامات والتقارير التحليلية.",
      ],
    },
  ];

  const renderKeyCell = (kt, idx) => {
    const st = keyStates[idx];
    return (
      <div key={kt.k} style={{ position: "relative", minHeight: 68 }}>
        {idx === 1 && !st.isEntered && (
          <Scene07PkSideBeat
            frame={frame}
            fps={fps}
            startSec={cues.keyTypes[0].enterSec + 0.08}
            endSec={cues.keyTypes[1].enterSec + 0.05}
          />
        )}
        {idx === 3 && !st.isEntered && (
          <Scene07CandidateSideBeat
            frame={frame}
            fps={fps}
            startSec={cues.keyTypes[2].enterSec + 0.08}
            endSec={cues.keyTypes[3].enterSec + 0.05}
          />
        )}
        {st.isEntered && (
          <CueMotionBox state={st} style={{ height: "100%" }}>
            <SurfaceCard
              padding="7.5px 10px"
              borderAccent={st.isActive ? "#0284C7" : LIGHT_THEME.cardBorder}
              bg={st.isActive ? "#E0F2FE" : "#FFFFFF"}
              style={{
                direction: "rtl",
                height: "100%",
                boxSizing: "border-box",
                boxShadow: st.isActive ? "0 8px 18px -6px #0284C738" : undefined,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                <span style={{ fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{kt.ar}</span>
                <Ltr accent="#0284C7">{kt.k}</Ltr>
              </div>
              <div style={{ fontSize: 11.6, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{kt.d}</div>
            </SurfaceCard>
          </CueMotionBox>
        )}
      </div>
    );
  };

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="الجداول والمفاتيح والتطبيع"
      sceneNum={7}
      from={from}
      duration={duration}
      audioFile="audio/scene7.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.keysSection.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.keyTypes[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="click" at={secToFrame(cues.keyTypes[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.compareCards[0].enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.compareCards[1].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="الأساسيات النظرية للفصل الثاني"
              title={
                <>
                  المفاتيح الأربعة ومفهوم التطبيع (<Ltr accent="#0284C7">Normalization</Ltr>)
                </>
              }
              subtitle={
                <>
                  تنظيم الجداول لمنع التكرار وحل شذوذ التحديث <Ltr accent="#059669">Update Anomaly</Ltr>.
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {!keysStarted && (
          <Scene07PillarsIntroBeat frame={frame} fps={fps} endSec={cues.keysSection.enterSec + 0.12} />
        )}

        {keysStarted && !keyStates[0].isEntered && (
          <Scene07KeysOverviewBeat
            frame={frame}
            fps={fps}
            startSec={cues.keysSection.enterSec - 0.08}
            endSec={cues.keyTypes[0].enterSec + 0.12}
          />
        )}

        {keyStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, fontFamily: FONT_AR }}>
              {renderKeyCell(keyTypes[0], 0)}
              {renderKeyCell(keyTypes[1], 1)}
            </div>
            {keyStates[2].isEntered && (
              <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, fontFamily: FONT_AR }}>
                {renderKeyCell(keyTypes[2], 2)}
                {renderKeyCell(keyTypes[3], 3)}
              </div>
            )}
          </>
        )}

        {keyStates[0].isEntered && !compareStates[0].isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 165 }}>
            <Scene07KeysTableBeat
              frame={frame}
              fps={fps}
              startSec={cues.keyTypes[0].enterSec - 0.1}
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
                  <div key={col.title} style={{ position: "relative", minHeight: 146 }}>
                    {idx === 1 && !st.isEntered && (
                      <Scene07NormSideBeat
                        frame={frame}
                        fps={fps}
                        startSec={cues.compareCards[0].enterSec + 0.08}
                        endSec={cues.compareCards[1].enterSec + 0.05}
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
                          <div style={{ fontFamily: FONT_AR, fontSize: 14, fontWeight: 900, color: LIGHT_THEME.textPrimary, marginBottom: 4 }}>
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

            <div style={{ position: "relative", flex: 1, minHeight: 125 }}>
              <Scene07NormTablesBeat
                frame={frame}
                fps={fps}
                startSec={cues.compareCards[0].enterSec - 0.1}
                endSec={cues.compareCards[1].enterSec + 0.12}
              />
              <Scene07DenormSummaryBeat
                frame={frame}
                fps={fps}
                startSec={cues.compareCards[1].enterSec - 0.18}
                endSec={duration / fps - 0.35}
              />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 08: ADVANCED (1) — SUBQUERIES & 4 JOIN TYPES
// =========================================================================
const Scene08SubqueryJoins = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene8.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const subState = getCueElementState(frame, fps, duration, cues.subqueryPanel, { distance: 16, exitFrames: 11 });
  const joinStates = getGroupCueStates(frame, fps, duration, cues.joins, {
    dimOpacity: 0.44,
    activeScale: 1.022,
    distance: 14,
    exitFrames: 11,
  });

  const outerHi = getHighlightStrength(frame, fps, cues.subqueryPanel.outerHighlights) > 0.25;
  const innerHi = getHighlightStrength(frame, fps, cues.subqueryPanel.innerHighlights) > 0.25;
  const subActiveLine = innerHi ? 1 : outerHi ? 0 : -1;
  const joinsIntroStarted = frame >= secToFrame(cues.joinsIntroSec, fps);

  const subCode = [
    [
      { t: "SELECT ", c: S.keyword, b: true },
      { t: "name, salary ", c: S.plain },
      { t: "FROM ", c: S.keyword, b: true },
      { t: "employees", c: S.func },
    ],
    [
      { t: "WHERE ", c: S.keyword, b: true },
      { t: "salary > (", c: S.plain },
      { t: "SELECT ", c: S.param, b: true },
      { t: "AVG(salary) ", c: S.func },
      { t: "FROM ", c: S.param },
      { t: "employees);", c: S.func },
    ],
  ];

  const joins = [
    { name: "INNER JOIN", ar: "الربط الداخلي", desc: "المتطابق في الجدولين فقط", left: "#93C5FD", mid: "#4F46E5", right: "#93C5FD", lFill: false, rFill: false },
    { name: "LEFT JOIN", ar: "الربط الأيسر", desc: "كل الأيسر + المتطابق", left: "#0284C7", mid: "#0284C7", right: "#E2E8F0", lFill: true, rFill: false },
    { name: "RIGHT JOIN", ar: "الربط الأيمن", desc: "كل الأيمن + المتطابق", left: "#E2E8F0", mid: "#059669", right: "#059669", lFill: false, rFill: true },
    { name: "FULL JOIN", ar: "الربط الكامل", desc: <>الكل + <Ltr accent="#7C3AED">NULL</Ltr> عند الغياب</>, left: "#7C3AED", mid: "#6D28D9", right: "#7C3AED", lFill: true, rFill: true },
  ];

  const renderJoinCard = (j, idx) => {
    const st = joinStates[idx];
    return (
      <div key={j.name} style={{ position: "relative", minHeight: 82 }}>
        {idx === 1 && !st.isEntered && (
          <Scene08JoinSideBeat
            frame={frame}
            fps={fps}
            mode="inner"
            startSec={cues.joins[0].enterSec + 0.08}
            endSec={cues.joins[1].enterSec + 0.05}
          />
        )}
        {idx === 3 && !st.isEntered && (
          <Scene08JoinSideBeat
            frame={frame}
            fps={fps}
            mode="right"
            startSec={cues.joins[2].enterSec + 0.05}
            endSec={cues.joins[3].enterSec + 0.05}
          />
        )}
        {st.isEntered && (
          <CueMotionBox state={st} style={{ height: "100%" }}>
            <SurfaceCard
              padding="7.5px 10px"
              borderAccent={st.isActive ? j.mid : LIGHT_THEME.cardBorder}
              bg={st.isActive ? `${j.mid}14` : "#FFFFFF"}
              style={{
                direction: "rtl",
                height: "100%",
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
                gap: 9,
                boxShadow: st.isActive ? `0 8px 18px -6px ${j.mid}38` : undefined,
              }}
            >
              <svg viewBox="0 0 84 50" style={{ width: 66, height: 39, flexShrink: 0, direction: "ltr" }}>
                <circle cx="30" cy="25" r="18" fill={j.lFill ? `${j.left}44` : "#F8FAFC"} stroke={j.mid} strokeWidth="2" />
                <circle cx="54" cy="25" r="18" fill={j.rFill ? `${j.right}44` : "#F8FAFC"} stroke={j.mid} strokeWidth="2" />
                <path d="M 42 11 A 18 18 0 0 1 42 39 A 18 18 0 0 1 42 11" fill={j.mid} opacity="0.82" />
              </svg>
              <div>
                <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 900, color: j.mid, unicodeBidi: "isolate" }}>{j.name}</div>
                <div style={{ fontSize: 13, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{j.ar}</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{j.desc}</div>
              </div>
            </SurfaceCard>
          </CueMotionBox>
        )}
      </div>
    );
  };

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="الاستعلامات الفرعية والربط JOIN"
      sceneNum={8}
      from={from}
      duration={duration}
      audioFile="audio/scene8.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.subqueryPanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.joinsIntroSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.joins[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="click" at={secToFrame(cues.joins[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="click" at={secToFrame(cues.joins[2].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.joins[3].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="الأدوات المتقدمة (1)"
              title={
                <>
                  الاستعلام الفرعي (<Ltr accent="#059669">Subquery</Ltr>) وأنواع الربط الأربعة
                </>
              }
              subtitle="استعلام متداخل داخل استعلام رئيسي + دمج الجداول عبر عمود مشترك."
            />
          </div>
          <AnimatedSticker
            name="linked_paperclips"
            size={48}
            delay={secToFrame(cues.stickerPaperclips.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {!subState.isEntered && (
          <Scene08PowerIntroBeat frame={frame} fps={fps} endSec={cues.subqueryPanel.enterSec + 0.12} />
        )}

        {subState.isEntered && (
          <CueMotionBox state={subState}>
            <LiveCodePanel
              filename="subquery_avg_salary.sql"
              languageBadge="SUBQUERY"
              lines={subCode}
              charsPerFrame={1.6}
              startFrame={secToFrame(cues.subqueryPanel.enterSec, fps)}
              activeLine={subActiveLine}
              accent="#4F46E5"
              fontSize={12.8}
            />
          </CueMotionBox>
        )}

        {subState.isEntered && !joinsIntroStarted && (
          <div style={{ position: "relative", flex: 1, minHeight: 180 }}>
            <Scene08SubqueryDemoBeat
              frame={frame}
              fps={fps}
              startSec={cues.subqueryPanel.enterSec - 0.08}
              endSec={cues.joinsIntroSec + 0.12}
            />
          </div>
        )}

        {joinsIntroStarted && !joinStates[0].isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 180 }}>
            <Scene08JoinRowMatchBeat
              frame={frame}
              fps={fps}
              startSec={cues.joinsIntroSec - 0.12}
              endSec={cues.joins[0].enterSec + 0.12}
            />
          </div>
        )}

        {joinStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontFamily: FONT_AR }}>
              {renderJoinCard(joins[0], 0)}
              {renderJoinCard(joins[1], 1)}
            </div>
            {joinStates[2].isEntered && (
              <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontFamily: FONT_AR }}>
                {renderJoinCard(joins[2], 2)}
                {renderJoinCard(joins[3], 3)}
              </div>
            )}
            <div style={{ position: "relative", flex: 1, minHeight: 118 }}>
              <Scene08JoinResultStripBeat
                frame={frame}
                fps={fps}
                startSec={cues.joins[0].enterSec - 0.12}
                endSec={duration / fps - 0.35}
              />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 09: ADVANCED (2) — INDEXES, VIEWS & STORED PROCEDURES
// =========================================================================
const Scene09PerfSecurity = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene9.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const idxState = getCueElementState(frame, fps, duration, cues.indexCard, { distance: 16, exitFrames: 11 });
  const viewState = getCueElementState(frame, fps, duration, cues.viewPanel, { distance: 16, exitFrames: 11 });
  const procState = getCueElementState(frame, fps, duration, cues.procCard, { distance: 16, exitFrames: 11 });

  const viewCode = [
    [
      { t: "CREATE VIEW ", c: S.keyword, b: true },
      { t: "high_paid_employees ", c: S.func },
      { t: "AS", c: S.keyword, b: true },
    ],
    [
      { t: "SELECT ", c: S.keyword },
      { t: "name, salary ", c: S.plain },
      { t: "FROM ", c: S.keyword },
      { t: "employees ", c: S.func },
      { t: "WHERE ", c: S.keyword },
      { t: "salary > 10000;", c: S.param },
    ],
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="الفهارس والمشاهدات والإجراءات"
      sceneNum={9}
      from={from}
      duration={duration}
      audioFile="audio/scene9.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.indexCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="alert" at={secToFrame(cues.indexCard.writeSlowSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.viewPanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.procCard.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="الأدوات المتقدمة (2)"
              title="تسريع الأداء وحماية البيانات الحساسة"
              subtitle="الفهارس تسرّع القراءة، والمشاهدات تخفي الحساس، والإجراءات تقلل ضغط الشبكة."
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
        {!idxState.isEntered && (
          <Scene09IntroBeat frame={frame} fps={fps} endSec={cues.indexCard.enterSec + 0.12} />
        )}

        {idxState.isEntered && (
          <CueMotionBox state={idxState}>
            <SurfaceCard
              padding="9px 12px"
              borderAccent={idxState.isActive ? "#D97706" : LIGHT_THEME.cardBorder}
              bg={idxState.isActive ? "#FEF3C7" : "#FFFFFF"}
              style={{ direction: "rtl" }}
            >
              <div style={{ fontFamily: FONT_AR }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                  <span style={{ fontSize: 14.5, fontWeight: 900, color: "#B45309" }}>1. الفهارس (Indexes)</span>
                  <Ltr accent="#DC2626">يبطئ INSERT / UPDATE</Ltr>
                </div>
                <div style={{ fontSize: 12.6, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.45 }}>
                  مثل فهرس الكتاب لتسريع البحث: <Ltr accent="#0284C7">Clustered</Ltr> يرتب البيانات فعلياً، و{" "}
                  <Ltr accent="#4F46E5">Non-Clustered</Ltr> نسخة منفصلة مرتبة.
                </div>
              </div>
            </SurfaceCard>
          </CueMotionBox>
        )}

        {viewState.isEntered && (
          <CueMotionBox state={viewState}>
            <LiveCodePanel
              filename="create_view.sql"
              languageBadge="2. VIEW (جدول افتراضي)"
              lines={viewCode}
              charsPerFrame={1.6}
              startFrame={secToFrame(cues.viewPanel.enterSec, fps)}
              activeLine={viewState.isActive ? 0 : -1}
              accent="#0284C7"
              fontSize={12.4}
            />
          </CueMotionBox>
        )}

        {procState.isEntered && (
          <CueMotionBox state={procState}>
            <SurfaceCard
              padding="9px 12px"
              borderAccent={procState.isActive ? "#059669" : LIGHT_THEME.cardBorder}
              bg={procState.isActive ? "#ECFDF5" : "#FFFFFF"}
              style={{ direction: "rtl" }}
            >
              <div style={{ fontFamily: FONT_AR }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                  <span style={{ fontSize: 14.5, fontWeight: 900, color: "#059669" }}>3. الإجراءات المخزنة (Stored Procedures)</span>
                  <Ltr accent="#059669">SQL:1999</Ltr>
                </div>
                <div style={{ fontSize: 12.6, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.45 }}>
                  أوامر مجمعة ومخزنة داخل القاعدة تُستدعى مراراً، فتقلل حركة الشبكة وترفع الأمان.
                </div>
              </div>
            </SurfaceCard>
          </CueMotionBox>
        )}

        {idxState.isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 135 }}>
            {!viewState.isEntered && (
              <Scene09IndexVisualBeat
                frame={frame}
                fps={fps}
                startSec={cues.indexCard.enterSec - 0.08}
                endSec={cues.viewPanel.enterSec + 0.12}
              />
            )}
            {viewState.isEntered && !procState.isEntered && (
              <Scene09ViewSecurityBeat
                frame={frame}
                fps={fps}
                startSec={cues.viewPanel.enterSec - 0.12}
                endSec={cues.procCard.enterSec + 0.12}
              />
            )}
            {procState.isEntered && (
              <Scene09ProcNetworkBeat
                frame={frame}
                fps={fps}
                startSec={cues.procCard.enterSec - 0.18}
                endSec={duration / fps - 0.35}
              />
            )}
          </div>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 10: ADVANCED (3) — AGGREGATE VS WINDOW FUNCTIONS
// =========================================================================
const Scene10AggVsWindow = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene10.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const aggState = getCueElementState(frame, fps, duration, cues.aggCard, { distance: 16, exitFrames: 11 });
  const aggFuncStates = getGroupCueStates(frame, fps, duration, cues.aggFuncs, {
    dimOpacity: 0.65,
    activeScale: 1.06,
    distance: 0,
    scaleFrom: 1,
    exitFrames: 10,
  });
  const winState = getCueElementState(frame, fps, duration, cues.windowCode, { distance: 16, exitFrames: 11 });
  const outState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 16, exitFrames: 11 });
  const outRowStates = getGroupCueStates(frame, fps, duration, cues.outputRows, {
    dimOpacity: 0.5,
    activeScale: 1.015,
    distance: 10,
    exitFrames: 10,
  });

  const overHi = getHighlightStrength(frame, fps, cues.windowCode.overWindows) > 0.25;
  const rowsHi = getHighlightStrength(frame, fps, cues.windowCode.rowsWindows) > 0.25;
  const winActiveLine = overHi ? 1 : rowsHi ? 0 : -1;

  const rankCode = [
    [
      { t: "SELECT ", c: S.keyword, b: true },
      { t: "name, salary,", c: S.plain },
    ],
    [
      { t: "  RANK() OVER ", c: S.func, b: true },
      { t: "(", c: S.plain },
      { t: "ORDER BY ", c: S.keyword },
      { t: "salary ", c: S.plain },
      { t: "DESC", c: S.param },
      { t: ") ", c: S.plain },
      { t: "AS ", c: S.keyword },
      { t: "rank", c: S.string },
    ],
    [{ t: "FROM ", c: S.keyword, b: true }, { t: "employees;", c: S.func }],
  ];

  const outputRows = [
    { t: "1 | Sara   | 18000 | rank = 1  (كل صف يظل ظاهراً!)", c: "#34D399", b: true },
    { t: "2 | Omar   | 15000 | rank = 2", c: "#38BDF8" },
    { t: "3 | Nadia  | 12500 | rank = 3", c: "#CBD5E1" },
  ];

  const aggPills = ["COUNT", "SUM", "AVG", "MAX", "MIN"];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="الدوال التجميعية والدوال النافذة"
      sceneNum={10}
      from={from}
      duration={duration}
      audioFile="audio/scene10.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.aggCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.aggFuncs[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.windowCode.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="click" at={secToFrame(cues.outputPanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.outputRows[0].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge={
                <>
                  الأدوات المتقدمة (3) · <Ltr accent="#059669">SQL:2003</Ltr>
                </>
              }
              title="الدوال التجميعية مقابل الدوال النافذة"
              subtitle="التجميعية تدمج الصفوف في قيمة واحدة، بينما النافذة تحتفظ بكل صف فردي!"
            />
          </div>
          <AnimatedSticker
            name="bar_chart"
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
        {!aggState.isEntered && (
          <Scene10IntroBeat frame={frame} fps={fps} endSec={cues.aggCard.enterSec + 0.12} />
        )}

        {aggState.isEntered && (
          <CueMotionBox state={aggState}>
            <SurfaceCard borderAccent="#4F46E544" bg="#EEF2FF" padding="8px 12px" style={{ direction: "rtl" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6, fontFamily: FONT_AR }}>
                <span style={{ fontSize: 13.8, fontWeight: 900, color: "#312E81" }}>الدوال التجميعية الخمس:</span>
                <div dir="ltr" style={{ display: "flex", gap: 5, fontFamily: FONT_MONO }}>
                  {aggPills.map((fn, idx) => {
                    const st = aggFuncStates[idx];
                    return (
                      <span
                        key={fn}
                        style={{
                          fontSize: 11.5,
                          fontWeight: 900,
                          padding: "2px 7px",
                          borderRadius: 7,
                          background: st.isActive ? "#4F46E5" : "#FFFFFF",
                          color: st.isActive ? "#FFFFFF" : "#4F46E5",
                          border: "1.5px solid #4F46E555",
                          transform: `scale(${st.scale.toFixed(4)})`,
                        }}
                      >
                        {fn}
                      </span>
                    );
                  })}
                </div>
              </div>
            </SurfaceCard>
          </CueMotionBox>
        )}

        {aggState.isEntered && !winState.isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 185 }}>
            <Scene10AggregateDemoBeat
              frame={frame}
              fps={fps}
              startSec={cues.aggCard.enterSec - 0.08}
              endSec={cues.windowCode.enterSec + 0.12}
            />
          </div>
        )}

        {winState.isEntered && (
          <CueMotionBox state={winState}>
            <LiveCodePanel
              filename="window_rank.sql"
              languageBadge="WINDOW FUNCTION"
              lines={rankCode}
              charsPerFrame={1.6}
              startFrame={secToFrame(cues.windowCode.enterSec, fps)}
              activeLine={winActiveLine}
              accent="#7C3AED"
              fontSize={12.8}
            />
          </CueMotionBox>
        )}

        {outState.isEntered && (
          <CueMotionBox state={outState}>
            <div
              dir="ltr"
              style={{
                background: "#0B1220",
                borderRadius: 15,
                border: "1.5px solid #05966966",
                overflow: "hidden",
                boxShadow: "0 10px 22px -6px rgba(15, 23, 42, 0.22)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "6px 13px",
                  background: "#05966922",
                  borderBottom: "1px solid #05966944",
                  fontFamily: FONT_MONO,
                  fontSize: 11.5,
                  fontWeight: 700,
                  color: "#E2E8F0",
                }}
              >
                <span>RESULT (ROWS PRESERVED)</span>
                <span style={{ color: "#34D399" }}>OVER()</span>
              </div>
              <div style={{ padding: "8px 12px", fontFamily: FONT_MONO, fontSize: 12, lineHeight: 1.5, display: "flex", flexDirection: "column", gap: 3 }}>
                {outputRows.map((r, idx) => {
                  const st = outRowStates[idx];
                  if (!st.isEntered) return null;
                  return (
                    <CueMotionBox key={r.t} state={st}>
                      <div style={{ color: r.c, fontWeight: r.b ? 700 : 500 }}>{r.t}</div>
                    </CueMotionBox>
                  );
                })}
              </div>
            </div>
          </CueMotionBox>
        )}

        {winState.isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 118 }}>
            {!outState.isEntered && (
              <Scene10WindowFrameBeat
                frame={frame}
                fps={fps}
                startSec={cues.windowCode.enterSec - 0.12}
                endSec={cues.outputPanel.enterSec + 0.12}
              />
            )}
            {outState.isEntered && (
              <Scene10AggVsWinStripBeat
                frame={frame}
                fps={fps}
                startSec={cues.outputPanel.enterSec - 0.18}
                endSec={duration / fps - 0.35}
              />
            )}
          </div>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 11: TOP 5 SQL DBMS PLATFORMS
// =========================================================================
const Scene11Top5Dbms = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene11.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const sysStates = getGroupCueStates(frame, fps, duration, cues.systems, {
    dimOpacity: 0.44,
    activeScale: 1.018,
    distance: 14,
    exitFrames: 11,
  });

  const systems = [
    { name: "MySQL", lic: "مفتوح المصدر · مجاني", use: <>الأشهر في مواقع الويب (<Ltr accent="#0284C7">Facebook, Twitter</Ltr>)</>, col: "#0284C7" },
    { name: "PostgreSQL", lic: "مفتوح المصدر · صارم", use: "موثوقية عالية ودعم أنواع بيانات مخصصة", col: "#4F46E5" },
    { name: "MS SQL Server", lic: "تجاري (المعمل)", use: <>بيئات الشركات والتكامل مع <Ltr accent="#DC2626">Microsoft</Ltr> و <Ltr accent="#DC2626">BI</Ltr></>, col: "#DC2626" },
    { name: "Oracle Database", lic: "تجاري مؤسسي", use: "أقوى الأنظمة للبنوك والحكومات والبيانات الضخمة", col: "#D97706" },
    { name: "SQLite", lic: "مدمج بلا خادم", use: <>ملف واحد خفيف للهواتف (<Ltr accent="#059669">Android / iOS</Ltr>)</>, col: "#059669" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="أشهر 5 أنظمة SQL DBMS"
      sceneNum={11}
      from={from}
      duration={duration}
      audioFile="audio/scene11.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.systems[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.systems[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="click" at={secToFrame(cues.systems[2].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.systems[3].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.systems[4].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="بيئات العمل الفعلية"
              title={
                <>
                  أشهر خمسة أنظمة إدارة قواعد بيانات تدعم <Ltr accent="#0284C7">SQL</Ltr>
                </>
              }
              subtitle="لكل نظام نكهته الخاصة ومجال تفوقه من الهواتف حتى البنوك الكبرى."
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {!sysStates[0].isEntered && (
          <Scene11IntroBeat frame={frame} fps={fps} endSec={cues.systems[0].enterSec + 0.12} />
        )}

        {sysStates[0].isEntered && (
          <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: FONT_AR }}>
            {systems.map((sys, idx) => {
              const st = sysStates[idx];
              if (!st.isEntered) return null;
              return (
                <CueMotionBox key={sys.name} state={st}>
                  <SurfaceCard
                    padding="7px 11px"
                    borderAccent={st.isActive ? sys.col : `${sys.col}44`}
                    bg={st.isActive ? `${sys.col}14` : "#FFFFFF"}
                    style={{
                      direction: "rtl",
                      boxShadow: st.isActive ? `0 8px 18px -6px ${sys.col}36` : undefined,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                      <Ltr accent={sys.col}>{sys.name}</Ltr>
                      <span style={{ fontSize: 11.8, fontWeight: 900, color: sys.col }}>{sys.lic}</span>
                    </div>
                    <div style={{ fontSize: 12.8, fontWeight: 700, color: LIGHT_THEME.textPrimary }}>{sys.use}</div>
                  </SurfaceCard>
                </CueMotionBox>
              );
            })}
          </div>
        )}

        {sysStates[0].isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 125 }}>
            <Scene11DbmsSpotlightBeat
              frame={frame}
              fps={fps}
              stage="mysql"
              startSec={cues.systems[0].enterSec - 0.08}
              endSec={cues.systems[1].enterSec + 0.12}
            />
            <Scene11DbmsSpotlightBeat
              frame={frame}
              fps={fps}
              stage="postgres"
              startSec={cues.systems[1].enterSec - 0.18}
              endSec={cues.systems[2].enterSec + 0.12}
            />
            <Scene11DbmsSpotlightBeat
              frame={frame}
              fps={fps}
              stage="mssql"
              startSec={cues.systems[2].enterSec - 0.18}
              endSec={cues.systems[3].enterSec + 0.12}
            />
            <Scene11DbmsSpotlightBeat
              frame={frame}
              fps={fps}
              stage="oracle"
              startSec={cues.systems[3].enterSec - 0.18}
              endSec={cues.systems[4].enterSec + 0.12}
            />
            <Scene11DbmsSpotlightBeat
              frame={frame}
              fps={fps}
              stage="sqlite"
              startSec={cues.systems[4].enterSec - 0.18}
              endSec={duration / fps - 0.35}
            />
          </div>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 12: PROS & CONS OF SQL
// =========================================================================
const Scene12ProsCons = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene12.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards, {
    dimOpacity: 0.44,
    activeScale: 1.018,
    distance: 16,
    exitFrames: 11,
  });
  const proStates = getGroupCueStates(frame, fps, duration, cues.proItems, {
    dimOpacity: 0.55,
    activeScale: 1.02,
    distance: 0,
    scaleFrom: 1,
    exitFrames: 10,
  });
  const conStates = getGroupCueStates(frame, fps, duration, cues.conItems, {
    dimOpacity: 0.55,
    activeScale: 1.02,
    distance: 0,
    scaleFrom: 1,
    exitFrames: 10,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.acidCallout, { distance: 14, exitFrames: 10 });

  const prosItems = [
    "1. سهولة الاستخدام (تشبه اللغة الإنجليزية).",
    "2. المرونة العالية في الاستعلامات.",
    "3. المعيارية القياسية عبر الأنظمة.",
    <>4. دعم مبدأ <Ltr accent="#059669">ACID</Ltr> للمعاملات المالية.</>,
    "5. الأمان القوي والتحكم بالوصول.",
  ];

  const consItems = [
    "1. غير مناسبة للبيانات غير الهيكلية (صور/فيديو).",
    <>2. صعوبة التوسع الأفقي مقارنة بـ <Ltr accent="#DC2626">NoSQL</Ltr>.</>,
    "3. اختلافات طفيفة في الدوال المتقدمة بين الأنظمة.",
  ];

  const compareCols = [
    { badge: "5 نقاط قوة", title: "مميزات SQL", accent: "#059669", bg: "#ECFDF5", items: prosItems, itemStates: proStates },
    { badge: "3 قيود رئيسية", title: "عيوب وتحديات SQL", accent: "#DC2626", bg: "#FFE4E6", items: consItems, itemStates: conStates },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="مميزات وعيوب لغة SQL"
      sceneNum={12}
      from={from}
      duration={duration}
      audioFile="audio/scene12.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.compareCards[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="alert" at={secToFrame(cues.compareCards[1].enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.acidCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="أسئلة التقييم والمقارنة"
              title={
                <>
                  المزايا الخمس مقابل العيوب الثلاثة للغة <Ltr accent="#DC2626">SQL</Ltr>
                </>
              }
              subtitle={
                <>
                  متى تتفوق <Ltr accent="#059669">SQL</Ltr> ومتى تواجه تحدياً أمام أنظمة{" "}
                  <Ltr accent="#DC2626">NoSQL</Ltr> والبيانات غير الهيكلية؟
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
        {!compareStates[0].isEntered && (
          <Scene12IntroBeat frame={frame} fps={fps} endSec={cues.compareCards[0].enterSec + 0.12} />
        )}

        {compareStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {compareCols.map((col, idx) => {
                const st = compareStates[idx];
                return (
                  <div key={col.title} style={{ position: "relative", minHeight: 245 }}>
                    {idx === 1 && !st.isEntered && (
                      <Scene12ProsSideBeat
                        frame={frame}
                        fps={fps}
                        startSec={cues.compareCards[0].enterSec + 0.08}
                        endSec={cues.compareCards[1].enterSec + 0.05}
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
                            <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 11, padding: "2px 8px" }} />
                          </div>
                          <div style={{ fontFamily: FONT_AR, fontSize: 14.5, fontWeight: 900, color: LIGHT_THEME.textPrimary, marginBottom: 6 }}>
                            {col.title}
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                            {col.items.map((item, j) => {
                              const iSt = col.itemStates[j];
                              return (
                                <div
                                  key={j}
                                  style={{
                                    fontFamily: FONT_AR,
                                    fontSize: 12,
                                    fontWeight: iSt && iSt.isActive ? 900 : 700,
                                    color: LIGHT_THEME.textPrimary,
                                    background: iSt && iSt.isActive ? "#FFFFFF" : "rgba(255,255,255,0.75)",
                                    border: `1.5px solid ${iSt && iSt.isActive ? col.accent : `${col.accent}33`}`,
                                    borderRadius: 8,
                                    padding: "4px 7px",
                                    lineHeight: 1.35,
                                    opacity: iSt && iSt.isEntered ? 1 : 0.45,
                                  }}
                                >
                                  {item}
                                </div>
                              );
                            })}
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
              icon="⚖️"
              title={
                <>
                  <Ltr accent="#059669">ACID</Ltr> قوة في المعاملات المالية، والتوسع الأفقي تحدٍ أمام{" "}
                  <Ltr accent="#DC2626">NoSQL</Ltr>!
                </>
              }
              accent="#059669"
              bg="#ECFDF5"
            />

            <div style={{ position: "relative", flex: 1, minHeight: 125 }}>
              <Scene12ProsVisualBeat
                frame={frame}
                fps={fps}
                startSec={cues.compareCards[0].enterSec - 0.08}
                endSec={cues.compareCards[1].enterSec + 0.12}
              />
              <Scene12SqlVsNosqlBeat
                frame={frame}
                fps={fps}
                startSec={cues.compareCards[1].enterSec - 0.18}
                endSec={duration / fps - 0.35}
              />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 13: CHAPTER 2 GOLDEN CHECKLIST & TRANSITION
// =========================================================================
const Scene13Summary = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene13.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const factStates = getGroupCueStates(frame, fps, duration, cues.facts, {
    dimOpacity: 0.46,
    activeScale: 1.018,
    distance: 14,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.nextCallout, { distance: 14, exitFrames: 10 });
  const trophyFrame = secToFrame(cues.trophyBurst.enterSec, fps);

  const checklist = [
    {
      label: (
        <>
          لغة <Ltr accent="#4F46E5">SQL</Ltr> لغة وصفية (<Ltr accent="#4F46E5">Declarative</Ltr>) لا إجرائية، وأسسها إدغار كود (<Ltr accent="#4F46E5">1970</Ltr>) وتطورت من <Ltr accent="#0284C7">SQL-86</Ltr> حتى <Ltr accent="#DC2626">SQL:2023</Ltr>.
        </>
      ),
    },
    {
      label: (
        <>
          أمر <Ltr accent="#DC2626">TRUNCATE</Ltr> أسرع من <Ltr accent="#0284C7">DELETE</Ltr> لأنه لا يسجل كل صف محذوف كمعاملة، و <Ltr accent="#059669">COMMIT/ROLLBACK</Ltr> تحمي المعاملات.
        </>
      ),
    },
    {
      label: (
        <>
          الربط (<Ltr accent="#7C3AED">JOIN</Ltr>) يدمج الجداول عبر عمود مشترك (<Ltr accent="#7C3AED">INNER / LEFT / RIGHT / FULL</Ltr>).
        </>
      ),
    },
    {
      label: (
        <>
          الفهرس يسرّع البحث والقراءة، ولكنه قد يبطئ الإدخال والتحديث (<Ltr accent="#D97706">INSERT / UPDATE</Ltr>).
        </>
      ),
    },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="ملخص الفصل الثاني 100%"
      sceneNum={13}
      from={from}
      duration={duration}
      audioFile="audio/scene13.wav"
      enterSfx="swoosh_in"
    >
      <ProceduralSfxCue name="success" at={trophyFrame} leadFrames={2} volume={0.17} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.facts[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.facts[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.facts[2].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.nextCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="اكتمل الفصل الثاني بنجاح"
              title="أربع حقائق ذهبية تحسم أسئلة الفصل الثاني"
              subtitle="راجع هذه النقاط قبل دخول بنك الأسئلة التفاعلي."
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
        {!factStates[0].isEntered && (
          <Scene13CelebrationBeat frame={frame} fps={fps} endSec={cues.facts[0].enterSec + 0.12} />
        )}

        {factStates[0].isEntered && (
          <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 7, fontFamily: FONT_AR }}>
            {checklist.map((item, idx) => {
              const st = factStates[idx];
              if (!st.isEntered) return null;
              return (
                <CueMotionBox key={idx} state={st}>
                  <SurfaceCard
                    padding="8.5px 12px"
                    borderAccent={st.isActive ? "#4F46E5" : "#4F46E544"}
                    bg={st.isActive ? "#EEF2FF" : "#FFFFFF"}
                    style={{
                      direction: "rtl",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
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
                    <div style={{ fontSize: 13.4, fontWeight: 800, color: LIGHT_THEME.textPrimary, lineHeight: 1.4 }}>{item.label}</div>
                  </SurfaceCard>
                </CueMotionBox>
              );
            })}
          </div>
        )}

        {factStates[0].isEntered && !calloutState.isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 145 }}>
            <Scene13FactSpotlightBeat
              frame={frame}
              fps={fps}
              startSec={cues.facts[0].enterSec - 0.08}
              endSec={cues.nextCallout.enterSec + 0.12}
            />
          </div>
        )}

        <CueCalloutBanner
          state={calloutState}
          icon="🚀"
          title={
            <>
              الفيديو القادم (فيديو ٣): لغة تعريف البيانات <Ltr accent="#059669">SQL DDL</Ltr> وإنشاء الجداول في{" "}
              <Ltr accent="#059669">SQL Server</Ltr>!
            </>
          }
          accent="#059669"
          bg="#ECFDF5"
          pill={<CalmBadge label="إلى الاختبار ↓" accent="#7C3AED" bg="#EDE9FE" />}
        />

        {calloutState.isEntered && (
          <div style={{ position: "relative", flex: 1, minHeight: 120 }}>
            <Scene13QuizAndDdlPreviewBeat
              frame={frame}
              fps={fps}
              startSec={cues.nextCallout.enterSec - 0.15}
              endSec={duration / fps - 0.35}
            />
          </div>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 14: 14-QUESTION INTERACTIVE QUIZ BANK
// =========================================================================
const QUIZ_ITEMS = [
  {
    id: 1,
    q: <>صح أم خطأ: تُصنف لغة <Ltr accent="#7C3AED">SQL</Ltr> على أنها لغة إجرائية (<Ltr accent="#7C3AED">Procedural</Ltr>) تتطلب تحديد خطوات التنفيذ الدقيقة.</>,
    opts: [
      { k: "أ", t: "صح (✓)" },
      { k: "ب", t: "خطأ (✗)" },
    ],
    correct: 1,
    takeaway: "خطأ — SQL لغة وصفية (Declarative) تصف النتيجة المطلوبة ويختار الـ DBMS خطة التنفيذ.",
  },
  {
    id: 2,
    q: <>صح أم خطأ: أمر <Ltr accent="#7C3AED">COMMIT</Ltr> يُستخدم للتراجع عن التغييرات وإعادة قاعدة البيانات لحالتها السابقة.</>,
    opts: [
      { k: "أ", t: "صح (✓)" },
      { k: "ب", t: "خطأ (✗)" },
    ],
    correct: 1,
    takeaway: "خطأ — COMMIT يؤكد التغييرات بشكل دائم، بينما ROLLBACK للتراجع.",
  },
  {
    id: 3,
    q: <>صح أم خطأ: أمر <Ltr accent="#7C3AED">TRUNCATE</Ltr> أسرع من أمر <Ltr accent="#7C3AED">DELETE</Ltr> لأنه لا يسجل كل صف محذوف كمعاملة مستقلة.</>,
    opts: [
      { k: "أ", t: "صح (✓)" },
      { k: "ب", t: "خطأ (✗)" },
    ],
    correct: 0,
    takeaway: "صح — TRUNCATE يفرغ الجدول دفعة واحدة كأمر DDL ولذلك فهو أسرع.",
  },
  {
    id: 4,
    q: <>صح أم خطأ: الفهرس (<Ltr accent="#7C3AED">Index</Ltr>) يسرّع البحث والاستعلام، ولكنه قد يبطئ <Ltr accent="#7C3AED">INSERT</Ltr> و <Ltr accent="#7C3AED">UPDATE</Ltr>.</>,
    opts: [
      { k: "أ", t: "صح (✓)" },
      { k: "ب", t: "خطأ (✗)" },
    ],
    correct: 0,
    takeaway: "صح — عند الإضافة أو التعديل يحدث النظام بنية الفهرس أيضاً.",
  },
  {
    id: 5,
    q: <>صح أم خطأ: الاستعلام الفرعي (<Ltr accent="#7C3AED">Subquery</Ltr>) هو استعلام SQL متداخل يُكتب داخل استعلام رئيسي آخر.</>,
    opts: [
      { k: "أ", t: "صح (✓)" },
      { k: "ب", t: "خطأ (✗)" },
    ],
    correct: 0,
    takeaway: "صح — مثل حساب متوسط الرواتب ديناميكياً داخل قوسي الشرط.",
  },
  {
    id: 6,
    q: "من الذي اقترح النموذج العلائقي للبيانات في ورقته البحثية الشهيرة عام 1970؟",
    opts: [
      { k: "أ", t: "دونالد تشامبرلين" },
      { k: "ب", t: "إدغار فرانك كود (Edgar F. Codd)" },
      { k: "ج", t: "بيل جيتس" },
      { k: "د", t: "لاري إليسون" },
    ],
    correct: 1,
    takeaway: "إدغار فرانك كود (1970) وضع الأساس النظري لقواعد البيانات العلائقية.",
  },
  {
    id: 7,
    q: <>أي من إصدارات SQL التالية أضاف مفاهيم الربط (<Ltr accent="#7C3AED">JOIN</Ltr>) والاستعلامات الفرعية (<Ltr accent="#7C3AED">Subqueries</Ltr>) لأول مرة؟</>,
    opts: [
      { k: "أ", t: "SQL-86" },
      { k: "ب", t: "SQL-92" },
      { k: "ج", t: "SQL:2003" },
      { k: "د", t: "SQL:2016" },
    ],
    correct: 1,
    takeaway: "SQL-92 أضاف JOIN و Subqueries، و 2003 أضاف XML/Window، و 2016 أضاف JSON.",
  },
  {
    id: 8,
    q: <>أي إصدار من معايير SQL أضاف دعم استعلامات الرسوم البيانية (<Ltr accent="#7C3AED">Property Graph Queries</Ltr>)؟</>,
    opts: [
      { k: "أ", t: "SQL:1999" },
      { k: "ب", t: "SQL:2003" },
      { k: "ج", t: "SQL:2016" },
      { k: "د", t: "SQL:2023" },
    ],
    correct: 3,
    takeaway: "SQL:2023 هو أحدث المعايير ودمج استعلامات الرسوم البيانية.",
  },
  {
    id: 9,
    q: <>ما هو العيب الرئيسي المذكور للغة SQL مقارنة بأنظمة <Ltr accent="#7C3AED">NoSQL</Ltr>؟</>,
    opts: [
      { k: "أ", t: "صعوبة تعلمها" },
      { k: "ب", t: "عدم دعمها للمعاملات" },
      { k: "ج", t: "صعوبة التوسع الأفقي في البيانات الضخمة" },
      { k: "د", t: "عدم قدرتها على العمل مع الجداول" },
    ],
    correct: 2,
    takeaway: "صعوبة التوسع الأفقي (Horizontal Scaling) والبيانات غير الهيكلية.",
  },
  {
    id: 10,
    q: <>نظام إدارة قواعد البيانات المشهور كونه مفتوح المصدر وتستخدمه منصات ويب كبرى مثل <Ltr accent="#7C3AED">Facebook</Ltr> هو:</>,
    opts: [
      { k: "أ", t: "Oracle" },
      { k: "ب", t: "MySQL" },
      { k: "ج", t: "MS SQL Server" },
      { k: "د", t: "SQLite" },
    ],
    correct: 1,
    takeaway: "MySQL مفتوح المصدر وشائع للويب؛ SQLite للهواتف؛ Oracle للبنوك والمؤسسات الكبرى.",
  },
  {
    id: 11,
    q: <>خاصية النزاهة الكيانية (<Ltr accent="#7C3AED">Entity Integrity</Ltr>) تضمن:</>,
    opts: [
      { k: "أ", t: "صحة العلاقات بين الجداول" },
      { k: "ب", t: "فرادة السجلات وعدم تكرار المفتاح الأساسي أو كونه خالياً" },
      { k: "ج", t: "استخدام XML" },
      { k: "د", t: "تشفير الشبكة" },
    ],
    correct: 1,
    takeaway: "النزاهة الكيانية للـ PK، بينما صحة الروابط بين الجداول للنزاهة الإشارية.",
  },
  {
    id: 12,
    q: <>العملية المنهجية التي تهدف إلى تقليل تكرار البيانات وحل شذوذ التحديث (<Ltr accent="#7C3AED">Update Anomaly</Ltr>) تُسمى:</>,
    opts: [
      { k: "أ", t: "التطبيع (Normalization)" },
      { k: "ب", t: "الفهرسة (Indexing)" },
      { k: "ج", t: "التجميد (Freezing)" },
      { k: "د", t: "الربط (Joining)" },
    ],
    correct: 0,
    takeaway: "التطبيع يمنع التكرار ويحمي من شذوذ التحديث، وعكسه Denormalization.",
  },
  {
    id: 13,
    q: <>تطبيق عملي DCL: ما أمر منح <Ltr accent="#0284C7">'user_sales'</Ltr> صلاحية قراءة جدول <Ltr accent="#059669">Customers</Ltr> فقط، وما أمر سحبها لاحقاً؟</>,
    opts: [
      { k: "أ", t: <Ltr accent="#059669">GRANT SELECT ON Customers TO 'user_sales'; | REVOKE SELECT ON Customers FROM 'user_sales';</Ltr> },
      { k: "ب", t: <Ltr accent="#64748B">ALLOW READ Customers TO 'user_sales'; | DENY READ Customers FROM 'user_sales';</Ltr> },
    ],
    correct: 0,
    takeaway: "ينتمي GRANT و REVOKE إلى لغة التحكم بالبيانات DCL.",
  },
  {
    id: 14,
    q: <>تطبيق عملي Subquery: عرض أسماء الموظفين ورواتبهم من <Ltr accent="#0284C7">employees</Ltr> الأعلى من متوسط الرواتب:</>,
    opts: [
      { k: "أ", t: <Ltr accent="#059669">{"SELECT name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees);"}</Ltr> },
      { k: "ب", t: <Ltr accent="#64748B">{"SELECT name, salary FROM employees WHERE salary > AVG(salary);"}</Ltr> },
    ],
    correct: 0,
    takeaway: "لا يمكن وضع AVG مباشرة في WHERE دون استعلام فرعي (Subquery) بين قوسين.",
  },
];

const Scene14QuizBank = ({ cfg }) => {
  const introFrames = cfg.introFrames || 578;
  const cd = cfg.cdFrames || 120;
  const quizFrom = cfg.from || 0;
  const totalFrames = timings.totalFrames || 34128;
  const fps = timings.fps || 30;

  let cursor = introFrames;
  const blocks = QUIZ_ITEMS.map((item) => {
    const qF = cfg[`q${item.id}Frames`] || 316;
    const aF = cfg[`a${item.id}Frames`] || 414;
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
          sceneNum={14}
          sectionTitle="بنك الأسئلة التفاعلي (14 سؤالاً)"
          badge="بنك الأسئلة التفاعلي · الفصل الثاني"
          title="14 سؤالاً متدرجاً في لغة SQL وإصداراتها"
          subtitle="المفاهيم الوصفية، إصدارات SQL 86–2023، DCL/TCL، والاستعلامات الفرعية."
          cues={fullCues.scenes.quizIntro.elements}
          categories={[
            { key: "catTrueFalse", icon: "check_mark", title: "صح أم خطأ", sub: "5 أسئلة سريعة", col: "#059669", bg: "#ECFDF5" },
            { key: "catMcq", icon: "target", title: "اختيار من متعدد", sub: "7 أسئلة وإصدارات SQL", col: "#7C3AED", bg: "#EDE9FE" },
            { key: "catPractical", icon: "pencil", title: "تطبيق عملي", sub: "DCL و Subquery", col: "#0284C7", bg: "#E0F2FE" },
          ]}
          badgeLabel="🎯 14 سؤالاً متدرجاً لتثبيت الفصل الثاني"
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
            sceneNum={14}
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
// ROOT COMPOSITION (13 SCENES + 14-QUESTION QUIZ BANK)
// =========================================================================
export const DbVideo02Light = () => {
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
  const qz = sc.quiz || { from: 3120, duration: 1200, introFrames: 120, cdFrames: 96 };

  return (
    <AbsoluteFill style={{ backgroundColor: LIGHT_THEME.baseBg }}>
      <ExplainerMusicLoop
        name="bg_explainer_calm"
        volume={0.075}
        fadeInFrames={30}
        fadeOutFrames={45}
        totalFrames={timings.totalFrames || 34128}
        duckRanges={[{ from: qz.from, to: qz.from + qz.duration }]}
        duckFactor={0.65}
      />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={s1.duration + T}>
          <Scene01SqlIntro from={s1.from} duration={s1.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, T)} />

        <TransitionSeries.Sequence durationInFrames={s2.duration + T}>
          <Scene02CoddIntegrity from={s2.from} duration={s2.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, T)} />

        <TransitionSeries.Sequence durationInFrames={s3.duration + T}>
          <Scene03StandardsTimeline from={s3.from} duration={s3.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, T)} />

        <TransitionSeries.Sequence durationInFrames={s4.duration + T}>
          <Scene04FiveGoals from={s4.from} duration={s4.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(3, T)} />

        <TransitionSeries.Sequence durationInFrames={s5.duration + T}>
          <Scene05SqlCategories from={s5.from} duration={s5.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(4, T)} />

        <TransitionSeries.Sequence durationInFrames={s6.duration + T}>
          <Scene06DclTclLive from={s6.from} duration={s6.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(5, T)} />

        <TransitionSeries.Sequence durationInFrames={s7.duration + T}>
          <Scene07KeysNormalization from={s7.from} duration={s7.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(6, T)} />

        <TransitionSeries.Sequence durationInFrames={s8.duration + T}>
          <Scene08SubqueryJoins from={s8.from} duration={s8.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(7, T)} />

        <TransitionSeries.Sequence durationInFrames={s9.duration + T}>
          <Scene09PerfSecurity from={s9.from} duration={s9.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(8, T)} />

        <TransitionSeries.Sequence durationInFrames={s10.duration + T}>
          <Scene10AggVsWindow from={s10.from} duration={s10.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(9, T)} />

        <TransitionSeries.Sequence durationInFrames={s11.duration + T}>
          <Scene11Top5Dbms from={s11.from} duration={s11.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(10, T)} />

        <TransitionSeries.Sequence durationInFrames={s12.duration + T}>
          <Scene12ProsCons from={s12.from} duration={s12.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(11, T)} />

        <TransitionSeries.Sequence durationInFrames={s13.duration + T}>
          <Scene13Summary from={s13.from} duration={s13.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(12, T)} />

        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <Scene14QuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
