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
  LiveCodePanel,
  Ltr,
  ProceduralSfxCue,
  RichSidePanelBeat,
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
import fullCues from "../cues/db_video4_full_cues.json";
import {
  Scene01CrudLiveSandboxBeat,
  Scene01StaticVsLiveBeat,
  Scene01WelcomeDmlBeat,
  Scene02Ex5ShortInsertBeat,
  Scene02InsertIntroBeat,
  Scene02LiveRowInsertBeat,
  Scene02TwoRulesGuardBeat,
  Scene03IdentityGuardBeat,
  Scene03MultiRowBeat,
  Scene03StudentsNullTableBeat,
  Scene03WhyForm2Beat,
  Scene04AllRowsDisasterBeat,
  Scene04SafeWhereQuotesBeat,
  Scene04TableWipeWarningBeat,
  Scene04UpdateSyntaxBeat,
  Scene05BasicOpsDemoBeat,
  Scene05Ex8ResultBeat,
  Scene05OpsIntroBeat,
  Scene05SpecialOpsPreviewBeat,
  Scene06BetweenIntroBeat,
  Scene06InFiveRulesBeat,
  Scene06InMatcherBeat,
  Scene06IntDivTrapBeat,
  Scene06RangeSliderBeat,
  Scene07LikeIntroBeat,
  Scene07PatternMatchBeat,
  Scene07UnderscoreSideBeat,
  Scene07WildcardTesterBeat,
  Scene08EqualsNullTrapBeat,
  Scene08IsNotNullFilterBeat,
  Scene08IsNullFilterBeat,
  Scene08MemoryCellsBeat,
  Scene08NullQuestionBeat,
  Scene09AndExamplesBeat,
  Scene09AndTruthBeat,
  Scene09GateSideBeat,
  Scene09LogicIntroBeat,
  Scene09NotFlipBeat,
  Scene09OrMergeBeat,
  Scene10DangerIntroBeat,
  Scene10EvalStepsBeat,
  Scene10OrderPreviewBeat,
  Scene10SilentBugAlertBeat,
  Scene11DeleteNoWhereBeat,
  Scene11DeleteSyntaxBeat,
  Scene11Ex19Ex20TableBeat,
  Scene11UpdateVsDeleteVisualBeat,
  Scene12AmiraLabRoadmapBeat,
  Scene12PhoneTypeLessonBeat,
  Scene12SsmsStepsBeat,
  Scene13AnswerFlashcardBeat,
  Scene13ReviewIntroBeat,
  Scene14CelebrationGridBeat,
  Scene14NotesAndSectionsBeat,
  Scene14Project15InsertsBeat,
  Scene14QuizCountdownLaunchBeat,
  Scene14TrapsNotebookBeat,
} from "./DbVideo04StoryBeats";

const S = LIGHT_THEME.syntax;
const TOTAL_SCENES = 15;
const LESSON_LABEL = "قواعد البيانات · فيديو ٤";
const FOOTER_LABEL = "BIS Level 3 · Database Video 04 · SQL DML (v5_semantic_sync 4:5)";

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
    totalFrames={timings.totalFrames || 32661}
    fps={timings.fps || 30}
    audioFile={audioFile}
    enterSfx={enterSfx}
  >
    {children}
  </V3SceneShell>
);

// =========================================================================
// SCENE 01: INTRO — WHY DML? (FIG 4-1)
// =========================================================================
const Scene01DmlIntro = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene1.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const opStates = getGroupCueStates(frame, fps, duration, cues.ops, {
    dimOpacity: 0.44,
    activeScale: 1.022,
    distance: 16,
    exitFrames: 11,
  });

  const ops = [
    { icon: "+ INSERT", ar: "إضافة سجلات جديدة", desc: "إدخال صفوف كاملة أو حقول محددة في الجدول.", col: "#059669", bg: "#ECFDF5" },
    { icon: "◆ UPDATE", ar: "تعديل سجلات موجودة", desc: "تحديث قيم الأعمدة بدقة عبر شرط WHERE.", col: "#0284C7", bg: "#E0F2FE" },
    { icon: "✕ DELETE", ar: "حذف سجلات غير مرغوبة", desc: "إزالة صف أو مجموعة صفوف محددة أو التي يظهر بها خطأ.", col: "#DC2626", bg: "#FFE4E6" },
  ];

  const opsVisible = opStates[0].isEntered;

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="الفصل الرابع: لغة DML"
      sceneNum={1}
      from={from}
      duration={duration}
      audioFile="audio/scene1.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.stickerRocket.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="whoosh_soft" at={secToFrame(cues.beatStaticVsLive.startSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.ops[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.ops[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.ops[2].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="الفيديو الرابع والأخير · SQL DML + المعمل"
              title={
                <>
                  من مستودعات صماء إلى{" "}
                  <HighlighterSwipe color="#FEF08A" delay={secToFrame(cues.highlighter.enterSec, fps)} duration={14} rtl>
                    أنظمة بيانات حية
                  </HighlighterSwipe>
                </>
              }
              subtitle={
                <>
                  ثلاثة أوامر ديناميكية للتعامل مع الصفوف: <Ltr accent="#059669">INSERT</Ltr> و{" "}
                  <Ltr accent="#0284C7">UPDATE</Ltr> و <Ltr accent="#DC2626">DELETE</Ltr>.
                </>
              }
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        <Scene01WelcomeDmlBeat frame={frame} fps={fps} endSec={cues.beatWelcome.endSec} />
        <Scene01StaticVsLiveBeat
          frame={frame}
          fps={fps}
          startSec={cues.beatStaticVsLive.startSec}
          endSec={cues.beatStaticVsLive.endSec}
        />

        {opsVisible && (
          <>
            <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 7, fontFamily: FONT_AR }}>
              {ops.map((op, idx) => {
                const st = opStates[idx];
                if (!st.isEntered) return null;
                return (
                  <CueMotionBox key={op.icon} state={st}>
                    <SurfaceCard
                      padding="8px 13px"
                      borderAccent={st.isActive ? op.col : `${op.col}44`}
                      bg={st.isActive ? op.bg : "#FFFFFF"}
                      style={{
                        direction: "rtl",
                        fontFamily: FONT_AR,
                        boxShadow: st.isActive ? `0 10px 22px -6px ${op.col}38` : undefined,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                        <span style={{ fontSize: 15, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{op.ar}</span>
                        <Ltr accent={op.col}>{op.icon}</Ltr>
                      </div>
                      <div style={{ fontSize: 12.6, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{op.desc}</div>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>

            <div style={{ position: "relative", flex: 1, minHeight: 165 }}>
              <Scene01CrudLiveSandboxBeat
                frame={frame}
                fps={fps}
                startSec={cues.ops[0].enterSec - 0.16}
                endSec={duration / fps - 0.35}
                inline
              />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 02: INSERT FORM 1 (ALL FIELDS) + DBO.EMPLOYEE (Ex1 & Ex5)
// =========================================================================
const Scene02InsertAllCols = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene2.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const schemaState = getCueElementState(frame, fps, duration, cues.schemaBar, { distance: 14, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 18, exitFrames: 11 });
  const ruleStates = getGroupCueStates(frame, fps, duration, cues.rules, {
    dimOpacity: 0.45,
    activeScale: 1.02,
    distance: 14,
    exitFrames: 10,
  });

  const ex1Hi = getHighlightStrength(frame, fps, cues.codePanel.ex1Highlights) > 0.25;
  const ex5Hi = getHighlightStrength(frame, fps, cues.codePanel.ex5Highlights) > 0.25;
  const activeLine = ex5Hi ? 4 : ex1Hi ? 1 : -1;

  const codeLines = [
    [{ t: "-- Ex1: Explicit columns list", c: S.comment }],
    [{ t: "INSERT INTO ", c: S.keyword, b: true }, { t: "Employee (ID, FullName, Adress, Age, Salary, JoinDate)", c: S.func }],
    [{ t: "VALUES ", c: S.keyword, b: true }, { t: "(1, ", c: S.param }, { t: "'Ahmed'", c: S.string }, { t: ", ", c: S.plain }, { t: "'Giza'", c: S.string }, { t: ", 25, 3000, ", c: S.param }, { t: "'14/01/2000'", c: S.string }, { t: ");", c: S.plain }],
    [{ t: "-- Ex5: Omitting column names (2 strict rules!)", c: S.comment }],
    [{ t: "INSERT INTO ", c: S.keyword, b: true }, { t: "EMPLOYEE ", c: S.func }, { t: "VALUES ", c: S.keyword, b: true }, { t: "(2, ", c: S.param }, { t: "'Mona'", c: S.string }, { t: ", ", c: S.plain }, { t: "'Cairo'", c: S.string }, { t: ", 28, 4200, ", c: S.param }, { t: "'01/03/2021'", c: S.string }, { t: ");", c: S.plain }],
  ];

  const rules = [
    { label: "1. معرفة الترتيب الدقيق لجميع الأعمدة (صعب في الجداول +20 عموداً).", col: "#4F46E5", bg: "#EEF2FF" },
    { label: "2. مطابقة عدد القيم لعدد أعمدة الجدول تماماً + تنصيص مفرد للنص والتاريخ.", col: "#DC2626", bg: "#FFE4E6" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="أمر INSERT (كل الحقول)"
      sceneNum={2}
      from={from}
      duration={duration}
      audioFile="audio/scene2.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.stickerWriting.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.rules[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="alert" at={secToFrame(cues.rules[1].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="شكل 4-2: جدول dbo.Employee · Ex1 & Ex5"
              title="إدخال صف كامل بذكر الأعمدة أو اختصارها"
              subtitle={
                <>
                  لاحظ كتابة <Ltr accent="#4F46E5">Adress</Ltr> بحرف <Ltr accent="#DC2626">d</Ltr> واحد كما وردت نصاً في الكتاب.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="writing_hand"
            size={48}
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
        <Scene02InsertIntroBeat frame={frame} fps={fps} endSec={cues.beatIntro.endSec} />

        {codeState.isEntered && (
          <>
            <CueMotionBox state={schemaState}>
              <SurfaceCard borderAccent="#4F46E566" bg="#EEF2FF" padding="6px 12px" style={{ direction: "rtl" }}>
                <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.4, fontWeight: 900, color: "#312E81", textAlign: "center" }}>
                  dbo.Employee: [ PK ID | FullName | Adress | Age | Salary | JoinDate ]
                </div>
              </SurfaceCard>
            </CueMotionBox>

            <CueMotionBox state={codeState}>
              <LiveCodePanel
                filename="insert_all_columns.sql"
                languageBadge="Ex1 & Ex5"
                lines={codeLines}
                charsPerFrame={1.8}
                startFrame={secToFrame(cues.codePanel.enterSec, fps)}
                activeLine={activeLine}
                accent="#4F46E5"
                fontSize={11.6}
              />
            </CueMotionBox>

            {ruleStates[0].isEntered && (
              <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: FONT_AR }}>
                {rules.map((r, idx) => {
                  const st = ruleStates[idx];
                  if (!st.isEntered) return null;
                  return (
                    <CueMotionBox key={r.label} state={st}>
                      <SurfaceCard
                        padding="7px 11px"
                        borderAccent={st.isActive ? r.col : `${r.col}55`}
                        bg={r.bg}
                        style={{
                          direction: "rtl",
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          boxShadow: st.isActive ? `0 8px 18px -6px ${r.col}38` : undefined,
                        }}
                      >
                        <span
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: 999,
                            background: r.col,
                            color: "#FFFFFF",
                            fontFamily: FONT_MONO,
                            fontSize: 11.5,
                            fontWeight: 900,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          {idx + 1}
                        </span>
                        <span style={{ fontSize: 12.6, fontWeight: 800, color: LIGHT_THEME.textPrimary }}>{r.label}</span>
                      </SurfaceCard>
                    </CueMotionBox>
                  );
                })}
              </div>
            )}

            <div style={{ position: "relative", flex: 1, minHeight: 135 }}>
              <Scene02LiveRowInsertBeat frame={frame} fps={fps} startSec={8.4} endSec={24.55} inline />
              <Scene02Ex5ShortInsertBeat frame={frame} fps={fps} startSec={24.25} endSec={35.7} inline />
              <Scene02TwoRulesGuardBeat frame={frame} fps={fps} startSec={35.4} endSec={duration / fps - 0.35} inline />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 03: INSERT FORM 2 (SPECIFIC FIELDS) + MULTI-ROW + IDENTITY (Ex2–Ex4)
// =========================================================================
const Scene03InsertSpecificMulti = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene3.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 18, exitFrames: 11 });
  const calloutState = getCueElementState(frame, fps, duration, cues.identityCallout, { distance: 16, exitFrames: 10 });

  const ex23Hi = getHighlightStrength(frame, fps, cues.codePanel.ex23Highlights) > 0.25;
  const ex4Hi = getHighlightStrength(frame, fps, cues.codePanel.ex4Highlights) > 0.25;
  const activeLine = ex4Hi ? 4 : ex23Hi ? 1 : -1;

  const codeLines = [
    [{ t: "-- Ex2 & Ex3: Specific columns (Phone defaults to NULL)", c: S.comment }],
    [{ t: "INSERT INTO ", c: S.keyword, b: true }, { t: "Students (ID, FullName, Email) ", c: S.func }, { t: "VALUES ", c: S.keyword }, { t: "(4, ", c: S.param }, { t: "'Laila'", c: S.string }, { t: ", ", c: S.plain }, { t: "'l@bis.edu'", c: S.string }, { t: ");", c: S.plain }],
    [{ t: "-- Ex4: Multi-row Insert in a single statement", c: S.comment }],
    [{ t: "INSERT INTO ", c: S.keyword, b: true }, { t: "Students (ID, FullName, Phone)", c: S.func }],
    [{ t: "VALUES ", c: S.keyword, b: true }, { t: "(5, ", c: S.param }, { t: "'Sara'", c: S.string }, { t: ", ", c: S.plain }, { t: "'010111'", c: S.string }, { t: "), (6, ", c: S.param }, { t: "'Youssef'", c: S.string }, { t: ", ", c: S.plain }, { t: "'012222'", c: S.string }, { t: ");", c: S.plain }],
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="INSERT حقول محددة ومتعددة"
      sceneNum={3}
      from={from}
      duration={duration}
      audioFile="audio/scene3.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.stickerSparkles.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="alert" at={secToFrame(cues.identityCallout.enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="chime" at={secToFrame(39.78, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge={
                <>
                  الصيغة الثانية لـ <Ltr accent="#059669">INSERT</Ltr> و <Ltr accent="#059669">Multi-row</Ltr>
                </>
              }
              title={
                <>
                  إدخال أعمدة محددة وترك الحقول الاختيارية <Ltr accent="#059669">NULL</Ltr>
                </>
              }
              subtitle="مرونة الترتيب، وحفظ عدة صفوف بفاصلة بين الأقواس."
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        <Scene03WhyForm2Beat frame={frame} fps={fps} endSec={cues.beatWhyForm2.endSec} />

        {codeState.isEntered && (
          <>
            <CueMotionBox state={codeState}>
              <LiveCodePanel
                filename="insert_specific_multi.sql"
                languageBadge="Ex2 – Ex4"
                lines={codeLines}
                charsPerFrame={1.85}
                startFrame={secToFrame(cues.codePanel.enterSec, fps)}
                activeLine={activeLine}
                accent="#059669"
                fontSize={11.8}
              />
            </CueMotionBox>

            <CueCalloutBanner
              state={calloutState}
              icon="⚠️"
              title={
                <>
                  قاعدة ذهبية: لا تضع أبداً عمود الزيادة التلقائية <Ltr accent="#D97706">IDENTITY</Ltr> داخل قائمة الأعمدة في جملة{" "}
                  <Ltr accent="#059669">INSERT</Ltr>!
                </>
              }
              accent="#D97706"
              bg="#FEF3C7"
            />

            <div style={{ position: "relative", flex: 1, minHeight: 145 }}>
              <Scene03StudentsNullTableBeat frame={frame} fps={fps} startSec={12.8} endSec={29.98} inline />
              <Scene03IdentityGuardBeat frame={frame} fps={fps} startSec={29.7} endSec={39.9} inline />
              <Scene03MultiRowBeat frame={frame} fps={fps} startSec={39.6} endSec={duration / fps - 0.35} inline />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 04: UPDATE & DANGER OF MISSING WHERE (Ex6)
// =========================================================================
const Scene04UpdateWhereWarning = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene4.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 18, exitFrames: 11 });
  const outState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 16, exitFrames: 11 });
  const outRowStates = getGroupCueStates(frame, fps, duration, cues.outputRows, {
    dimOpacity: 0.48,
    activeScale: 1.015,
    distance: 10,
    exitFrames: 10,
  });

  const dangerHi = getHighlightStrength(frame, fps, cues.codePanel.dangerHighlights) > 0.25;
  const safeHi = getHighlightStrength(frame, fps, cues.codePanel.safeHighlights) > 0.25;
  const activeLine = dangerHi ? 1 : safeHi ? 3 : -1;

  const codeLines = [
    [{ t: "-- DANGER (Ex6): Missing WHERE updates ALL rows!", c: S.danger }],
    [{ t: "UPDATE ", c: S.danger, b: true }, { t: "Employee ", c: S.func }, { t: "SET ", c: S.keyword }, { t: "FullName = ", c: S.plain }, { t: "'UnKnown'", c: S.string }, { t: ", Adress = ", c: S.plain }, { t: "'Jeddah'", c: S.string }, { t: ";", c: S.plain }],
    [{ t: "-- SAFE: Target specific rows with WHERE + single quotes", c: S.comment }],
    [{ t: "UPDATE ", c: S.keyword, b: true }, { t: "Employee ", c: S.func }, { t: "SET ", c: S.keyword }, { t: "Salary = 4500 ", c: S.param }, { t: "WHERE ", c: S.keyword, b: true }, { t: "ID = 1;", c: S.plain }],
    [{ t: "UPDATE ", c: S.keyword, b: true }, { t: "Employee ", c: S.func }, { t: "SET ", c: S.keyword }, { t: "Adress = ", c: S.plain }, { t: "'Cairo' ", c: S.string }, { t: "WHERE ", c: S.keyword, b: true }, { t: "Adress = ", c: S.plain }, { t: "'Giza'", c: S.string }, { t: ";", c: S.plain }],
  ];

  const outputRows = [
    { t: "> Without WHERE -> ALL rows overwritten to UnKnown / Jeddah! (FATAL)", c: "#FB7185", b: true },
    { t: "> With WHERE ID = 1 -> (1 row affected) safely updated!", c: "#34D399", b: true },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="أمر UPDATE وتحذير غياب WHERE"
      sceneNum={4}
      from={from}
      duration={duration}
      audioFile="audio/scene4.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="alert" at={secToFrame(cues.stickerPolice.enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="error_soft" at={secToFrame(cues.outputRows[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="success" at={secToFrame(cues.outputRows[1].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="تحذير امتحاني قاتل (Ex6)"
              title={
                <>
                  تعديل البيانات بأمر <Ltr accent="#DC2626">UPDATE</Ltr> وخطورة نسيان <Ltr accent="#DC2626">WHERE</Ltr>
                </>
              }
              subtitle={
                <>
                  غياب <Ltr accent="#DC2626">WHERE</Ltr> لا يعدّل الصف الأول فقط — بل يعدّل الجدول كله دفعة واحدة!
                </>
              }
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <Scene04UpdateSyntaxBeat frame={frame} fps={fps} endSec={cues.beatSyntax.endSec} />

        {codeState.isEntered && (
          <>
            <CueMotionBox state={codeState}>
              <LiveCodePanel
                filename="update_where_safety.sql"
                languageBadge="Ex6 · SAFETY"
                lines={codeLines}
                charsPerFrame={1.9}
                startFrame={secToFrame(cues.codePanel.enterSec, fps)}
                activeLine={activeLine}
                accent="#DC2626"
                fontSize={11.6}
              />
            </CueMotionBox>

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
                      fontSize: 11.4,
                      fontWeight: 700,
                      color: "#E2E8F0",
                    }}
                  >
                    <span>SQL EXECUTION IMPACT</span>
                    <span style={{ color: "#34D399" }}>WHERE GUARD</span>
                  </div>
                  <div style={{ padding: "8px 12px", fontFamily: FONT_MONO, fontSize: 11.8, lineHeight: 1.48, display: "flex", flexDirection: "column", gap: 3 }}>
                    {outputRows.map((r, idx) => {
                      const st = outRowStates[idx];
                      if (!st.isEntered) return null;
                      return (
                        <CueMotionBox key={r.t} state={st}>
                          <div
                            style={{
                              color: r.c,
                              fontWeight: r.b ? 700 : 500,
                              background: st.isActive ? "rgba(255,255,255,0.08)" : "transparent",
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

            <div style={{ position: "relative", flex: 1, minHeight: 135 }}>
              <Scene04AllRowsDisasterBeat frame={frame} fps={fps} startSec={15.85} endSec={26.9} inline />
              <Scene04TableWipeWarningBeat frame={frame} fps={fps} startSec={26.65} endSec={35.6} inline />
              <Scene04SafeWhereQuotesBeat frame={frame} fps={fps} startSec={35.35} endSec={duration / fps - 0.35} inline />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 05: 11 COMPARISON OPERATORS (PAGE 8 + Ex8)
// =========================================================================
const Scene05ComparisonOps = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene5.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const opStates = getGroupCueStates(frame, fps, duration, cues.ops, {
    dimOpacity: 0.48,
    activeScale: 1.03,
    distance: 10,
    exitFrames: 10,
  });
  const ex8State = getCueElementState(frame, fps, duration, cues.ex8Code, { distance: 14, exitFrames: 10 });

  const ops = [
    { sym: "=", name: "يساوي", col: "#4F46E5", bg: "#EEF2FF" },
    { sym: "<> / !=", name: "لا يساوي", col: "#DC2626", bg: "#FFE4E6" },
    { sym: ">", name: "أكبر من", col: "#0284C7", bg: "#E0F2FE" },
    { sym: "<", name: "أصغر من", col: "#0284C7", bg: "#E0F2FE" },
    { sym: ">=", name: "أكبر أو يساوي", col: "#059669", bg: "#D1FAE5" },
    { sym: "<=", name: "أصغر أو يساوي", col: "#059669", bg: "#D1FAE5" },
    { sym: "BETWEEN", name: "نطاق بين قيمتين", col: "#4F46E5", bg: "#EEF2FF" },
    { sym: "LIKE", name: "بحث عن نمط نصي", col: "#0284C7", bg: "#E0F2FE" },
    { sym: "IN", name: "اختيار من قائمة", col: "#059669", bg: "#D1FAE5" },
    { sym: "IS NULL", name: "حقل فارغ", col: "#D97706", bg: "#FEF3C7" },
    { sym: "IS NOT NULL", name: "يحتوي قيمة", col: "#DC2626", bg: "#FFE4E6" },
  ];

  const ex8Code = [
    [{ t: "UPDATE ", c: S.keyword, b: true }, { t: "Employee ", c: S.func }, { t: "SET ", c: S.keyword }, { t: "Salary = 5000 ", c: S.param }, { t: "WHERE ", c: S.keyword, b: true }, { t: "Age >= 30;", c: S.plain }],
  ];

  const basicEntered = opStates[0].isEntered;
  const specialEntered = opStates[6].isEntered;

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="معاملات المقارنة الـ 11 مع WHERE"
      sceneNum={5}
      from={from}
      duration={duration}
      audioFile="audio/scene5.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.stickerScale.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.basicGroup.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.specialGroup.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.ex8Code.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge={
                <>
                  صفحة 8 · أدوات التصفية والشرط (<Ltr accent="#4F46E5">WHERE</Ltr>)
                </>
              }
              title={
                <>
                  إحدى عشرة أداة مقارنة قوية بعد جملة <Ltr accent="#4F46E5">WHERE</Ltr>
                </>
              }
              subtitle={
                <>
                  ست علامات أساسية + خمسة معاملات متخصصة (مثال 8: <Ltr accent="#0284C7">Age &gt;= 30</Ltr>).
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="balance_scale"
            size={48}
            delay={secToFrame(cues.stickerScale.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <Scene05OpsIntroBeat frame={frame} fps={fps} endSec={cues.beatIntro.endSec} />

        {basicEntered && (
          <>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6, fontFamily: FONT_AR }}>
              {ops.slice(0, 6).map((o, idx) => {
                const st = opStates[idx];
                return (
                  <CueMotionBox key={o.sym} state={st}>
                    <SurfaceCard
                      padding="5px 8px"
                      borderAccent={st.isActive ? o.col : `${o.col}55`}
                      bg={o.bg}
                      style={{
                        direction: "rtl",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 1,
                        boxShadow: st.isActive ? `0 8px 16px -4px ${o.col}40` : undefined,
                      }}
                    >
                      <Ltr accent={o.col}>{o.sym}</Ltr>
                      <span style={{ fontSize: 11.2, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{o.name}</span>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>

            {specialEntered && (
              <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 5.5, fontFamily: FONT_AR }}>
                {ops.slice(6).map((o, idx) => {
                  const st = opStates[6 + idx];
                  return (
                    <CueMotionBox key={o.sym} state={st}>
                      <SurfaceCard
                        padding="5px 4px"
                        borderAccent={st.isActive ? o.col : `${o.col}55`}
                        bg={o.bg}
                        style={{
                          direction: "rtl",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          textAlign: "center",
                          gap: 1,
                          boxShadow: st.isActive ? `0 8px 16px -4px ${o.col}40` : undefined,
                        }}
                      >
                        <span dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 10.2, fontWeight: 900, color: o.col }}>{o.sym}</span>
                        <span style={{ fontSize: 10.6, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{o.name}</span>
                      </SurfaceCard>
                    </CueMotionBox>
                  );
                })}
              </div>
            )}

            {ex8State.isEntered && (
              <CueMotionBox state={ex8State}>
                <LiveCodePanel
                  filename="ex8_comparison.sql"
                  languageBadge="Ex8"
                  lines={ex8Code}
                  charsPerFrame={2.2}
                  startFrame={secToFrame(cues.ex8Code.enterSec, fps)}
                  activeLine={0}
                  accent="#0284C7"
                  fontSize={12}
                />
              </CueMotionBox>
            )}

            <div style={{ position: "relative", flex: 1, minHeight: 210 }}>
              <Scene05BasicOpsDemoBeat frame={frame} fps={fps} startSec={7.9} endSec={23.8} />
              <Scene05SpecialOpsPreviewBeat frame={frame} fps={fps} startSec={23.5} endSec={39.25} />
              <Scene05Ex8ResultBeat frame={frame} fps={fps} startSec={39.0} endSec={duration / fps - 0.35} />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 06: BETWEEN (Ex9 + 110.0/100) & IN (Ex10)
// =========================================================================
const Scene06BetweenAndIn = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene6.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const rangeState = getCueElementState(frame, fps, duration, cues.rangeStage, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 18, exitFrames: 11 });
  const calloutState = getCueElementState(frame, fps, duration, cues.bookNoteCallout, { distance: 14, exitFrames: 10 });

  const ex9Hi = getHighlightStrength(frame, fps, cues.codePanel.ex9Highlights) > 0.25;
  const ex10Hi = getHighlightStrength(frame, fps, cues.codePanel.ex10Highlights) > 0.25;
  const activeLine = ex10Hi ? 4 : ex9Hi ? 1 : -1;

  const codeLines = [
    [{ t: "-- Ex9: BETWEEN (2000 = Low, 5000 = High) + 10% Raise", c: S.comment }],
    [{ t: "UPDATE ", c: S.keyword, b: true }, { t: "Employee ", c: S.func }, { t: "SET ", c: S.keyword }, { t: "Salary = Salary * ", c: S.plain }, { t: "110.0 / 100", c: S.param, b: true }],
    [{ t: "WHERE ", c: S.keyword, b: true }, { t: "Salary ", c: S.plain }, { t: "BETWEEN ", c: S.keyword, b: true }, { t: "2000 ", c: S.param }, { t: "AND ", c: S.keyword }, { t: "5000;", c: S.param }],
    [{ t: "-- Ex10: IN (or NOT IN) with values in any order", c: S.comment }],
    [{ t: "UPDATE ", c: S.keyword, b: true }, { t: "Employee ", c: S.func }, { t: "SET ", c: S.keyword }, { t: "Salary = 4000 ", c: S.param }, { t: "WHERE ", c: S.keyword, b: true }, { t: "ID ", c: S.plain }, { t: "IN ", c: S.keyword, b: true }, { t: "(1, 7, 9);", c: S.param }],
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="معاملا BETWEEN و IN"
      sceneNum={6}
      from={from}
      duration={duration}
      audioFile="audio/scene6.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.stickerChartUp.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.rangeStage.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="alert" at={secToFrame(24.96, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.bookNoteCallout.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="شكل 4-3 · Ex9 & Ex10"
              title={
                <>
                  استهداف نطاق (<Ltr accent="#4F46E5">BETWEEN</Ltr>) أو قائمة محددة (<Ltr accent="#0284C7">IN</Ltr>)
                </>
              }
              subtitle={
                <>
                  في <Ltr accent="#0284C7">SQL Server</Ltr> اكتب <Ltr accent="#059669">110.0/100</Ltr> أو{" "}
                  <Ltr accent="#059669">1.10</Ltr> لأن قسمة الصحيح <Ltr accent="#DC2626">110/100</Ltr> تعطي <Ltr accent="#DC2626">1</Ltr> فقط!
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="chart_up"
            size={48}
            delay={secToFrame(cues.stickerChartUp.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <Scene06BetweenIntroBeat frame={frame} fps={fps} endSec={cues.beatIntro.endSec} />

        {rangeState.isEntered && (
          <>
            <CueMotionBox state={rangeState}>
              <HeroStage accent="#4F46E5" bgTint="#EEF2FF" padding="7px 12px" breatheAmplitude={0}>
                <div dir="ltr" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 11.8, fontWeight: 900 }}>
                  <span style={{ background: "#4F46E5", color: "#FFF", padding: "3px 9px", borderRadius: 8 }}>Low: 2000</span>
                  <span style={{ color: "#312E81" }}>◄─── BETWEEN 2000 AND 5000 ───►</span>
                  <span style={{ background: "#059669", color: "#FFF", padding: "3px 9px", borderRadius: 8 }}>High: 5000</span>
                </div>
              </HeroStage>
            </CueMotionBox>

            {codeState.isEntered && (
              <CueMotionBox state={codeState}>
                <LiveCodePanel
                  filename="between_and_in.sql"
                  languageBadge="Ex9 & Ex10"
                  lines={codeLines}
                  charsPerFrame={1.85}
                  startFrame={secToFrame(cues.codePanel.enterSec, fps)}
                  activeLine={activeLine}
                  accent="#0284C7"
                  fontSize={11.5}
                />
              </CueMotionBox>
            )}

            <CueCalloutBanner
              state={calloutState}
              icon="💡"
              title={
                <>
                  ملاحظة الكتاب (Ex10): المقصود عملياً هو عمود <Ltr accent="#D97706">ID</Ltr> (وليس اسم الجدول{" "}
                  <Ltr accent="#DC2626">EMPLOYEE IN</Ltr>) مع 5 قواعد لـ <Ltr accent="#0284C7">IN</Ltr>.
                </>
              }
              accent="#D97706"
              bg="#FEF3C7"
            />

            <div style={{ position: "relative", flex: 1, minHeight: 135 }}>
              <Scene06RangeSliderBeat frame={frame} fps={fps} startSec={10.0} endSec={21.3} inline />
              <Scene06IntDivTrapBeat frame={frame} fps={fps} startSec={21.0} endSec={37.25} inline />
              <Scene06InMatcherBeat frame={frame} fps={fps} startSec={36.95} endSec={44.05} inline />
              <Scene06InFiveRulesBeat frame={frame} fps={fps} startSec={43.75} endSec={duration / fps - 0.35} inline />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 07: LIKE WILDCARDS (% vs _, Ex11)
// =========================================================================
const Scene07LikeWildcards = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene7.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const patternStates = getGroupCueStates(frame, fps, duration, cues.patterns, {
    dimOpacity: 0.45,
    activeScale: 1.022,
    distance: 14,
    exitFrames: 11,
  });
  const wildStates = getGroupCueStates(frame, fps, duration, cues.wildcards, {
    dimOpacity: 0.45,
    activeScale: 1.02,
    distance: 14,
    exitFrames: 10,
  });

  const patterns = [
    { pat: "WHERE FullName LIKE 'A%'", meaning: "يبدأ بحرف A", ex: "Ahmed, Ali, Amr", col: "#4F46E5", bg: "#EEF2FF" },
    { pat: "WHERE FullName LIKE '%A%'", meaning: "يحتوي حرف A في أي موضع", ex: "Sama, Tarek, Omar", col: "#0284C7", bg: "#E0F2FE" },
    { pat: "WHERE FullName LIKE '%A'", meaning: "ينتهي بحرف A", ex: "Mona, Sara, Laila", col: "#059669", bg: "#D1FAE5" },
  ];

  const wildCols = [
    { badge: "Wildcard 1", title: "النسبة المئوية (%)", accent: "#4F46E5", bg: "#EEF2FF", desc: "تمثل أي تتابع أحرف بأي طول (0 أو أكثر)." },
    { badge: "Wildcard 2", title: "الشرطة السفلية (_)", accent: "#DC2626", bg: "#FFE4E6", desc: "تمثل حرفاً واحداً فقط غير محدد." },
  ];

  const patternsStarted = patternStates[0].isEntered;

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="معامل التشابه LIKE (% و _)"
      sceneNum={7}
      from={from}
      duration={duration}
      audioFile="audio/scene7.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.stickerGlass.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.patterns[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.patterns[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.patterns[2].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.wildcards[0].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="المثال الحادي عشر (Ex11)"
              title={
                <>
                  البحث في النصوص باستخدام <Ltr accent="#4F46E5">LIKE</Ltr> ورمزي <Ltr accent="#4F46E5">%</Ltr> و{" "}
                  <Ltr accent="#DC2626">_</Ltr>
                </>
              }
              subtitle={
                <>
                  لا نستخدم <Ltr accent="#DC2626">=</Ltr> مع أنماط البحث النصي، بل معامل <Ltr accent="#4F46E5">LIKE</Ltr> حصراً.
                </>
              }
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <Scene07LikeIntroBeat frame={frame} fps={fps} endSec={cues.beatIntro.endSec} />

        {patternsStarted && (
          <>
            <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 6.5, fontFamily: FONT_AR }}>
              {patterns.map((p, idx) => {
                const st = patternStates[idx];
                if (!st.isEntered) return null;
                return (
                  <CueMotionBox key={p.pat} state={st}>
                    <SurfaceCard
                      padding="7px 11px"
                      borderAccent={st.isActive ? p.col : `${p.col}55`}
                      bg={st.isActive ? p.bg : "#FFFFFF"}
                      style={{
                        direction: "rtl",
                        fontFamily: FONT_AR,
                        boxShadow: st.isActive ? `0 8px 18px -6px ${p.col}38` : undefined,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                        <Ltr accent={p.col}>{p.pat}</Ltr>
                        <span style={{ fontSize: 12.8, fontWeight: 900, color: p.col }}>{p.meaning}</span>
                      </div>
                      <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.4, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>
                        Matches: {p.ex}
                      </div>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>

            {wildStates[0].isEntered && (
              <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
                {wildCols.map((w, idx) => {
                  const st = wildStates[idx];
                  return (
                    <div key={w.title} style={{ position: "relative", minHeight: 96 }}>
                      {idx === 1 && !st.isEntered && (
                        <Scene07UnderscoreSideBeat frame={frame} fps={fps} startSec={26.76} endSec={34.92} />
                      )}
                      {st.isEntered && (
                        <CueMotionBox state={st} style={{ height: "100%" }}>
                          <SurfaceCard
                            padding="9px 11px"
                            borderAccent={st.isActive ? w.accent : `${w.accent}55`}
                            bg={w.bg}
                            style={{
                              direction: "rtl",
                              height: "100%",
                              boxSizing: "border-box",
                              boxShadow: st.isActive ? `0 8px 18px -6px ${w.accent}38` : undefined,
                            }}
                          >
                            <CalmBadge label={w.badge} accent={w.accent} bg="#FFFFFF" style={{ fontSize: 10.8, padding: "2px 8px", marginBottom: 4 }} />
                            <div style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{w.title}</div>
                            <div style={{ fontFamily: FONT_AR, fontSize: 12, fontWeight: 700, color: LIGHT_THEME.textSecondary, marginTop: 2 }}>{w.desc}</div>
                          </SurfaceCard>
                        </CueMotionBox>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            <div style={{ position: "relative", flex: 1, minHeight: 200 }}>
              <Scene07PatternMatchBeat frame={frame} fps={fps} stage="starts" startSec={8.3} endSec={14.25} />
              <Scene07PatternMatchBeat frame={frame} fps={fps} stage="contains" startSec={14.0} endSec={21.12} />
              <Scene07PatternMatchBeat frame={frame} fps={fps} stage="ends" startSec={20.88} endSec={26.88} />
              <Scene07WildcardTesterBeat frame={frame} fps={fps} startSec={26.65} endSec={duration / fps - 0.35} />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 08: NULL vs 0 vs ' ' AND IS NULL / IS NOT NULL
// =========================================================================
const Scene08NullVsZeroSpace = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene8.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const cellStates = getGroupCueStates(frame, fps, duration, cues.cells, {
    dimOpacity: 0.45,
    activeScale: 1.03,
    distance: 14,
    exitFrames: 11,
  });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 16, exitFrames: 10 });

  const isNullHi = getHighlightStrength(frame, fps, cues.codePanel.isNullHighlights) > 0.25;
  const isNotNullHi = getHighlightStrength(frame, fps, cues.codePanel.isNotNullHighlights) > 0.25;
  const activeLine = isNotNullHi ? 2 : isNullHi ? 1 : -1;

  const cells = [
    { val: "0", label: "رقم حقيقي (صفر)", col: "#0284C7", bg: "#E0F2FE" },
    { val: "' '", label: "مسافة نصية (Blank Space)", col: "#D97706", bg: "#FEF3C7" },
    { val: "NULL", label: "قيمة خالية (غير معرفة أصلاً)", col: "#DC2626", bg: "#FFE4E6" },
  ];

  const codeLines = [
    [{ t: "-- Correct: use IS NULL / IS NOT NULL (never = NULL!)", c: S.comment }],
    [{ t: "UPDATE ", c: S.keyword, b: true }, { t: "Employee ", c: S.func }, { t: "SET ", c: S.keyword }, { t: "Salary = 1000 ", c: S.param }, { t: "WHERE ", c: S.keyword, b: true }, { t: "SALARY IS NULL;", c: S.danger, b: true }],
    [{ t: "SELECT ", c: S.keyword }, { t: "* ", c: S.plain }, { t: "FROM ", c: S.keyword }, { t: "Employee ", c: S.func }, { t: "WHERE ", c: S.keyword, b: true }, { t: "SALARY IS NOT NULL;", c: S.string, b: true }],
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="القيمة NULL ومعامل IS NULL"
      sceneNum={8}
      from={from}
      duration={duration}
      audioFile="audio/scene8.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.stickerQuestion.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.cells[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="alert" at={secToFrame(29.24, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="سؤال امتحاني شهير"
              title={
                <>
                  ما الفرق بين <Ltr accent="#DC2626">NULL</Ltr> والصفر (<Ltr accent="#0284C7">0</Ltr>) والمسافة (
                  <Ltr accent="#D97706">' '</Ltr>)؟
                </>
              }
              subtitle={
                <>
                  <Ltr accent="#DC2626">NULL</Ltr> تعني عدم وجود أي بيانات مطلقاً — ونختبرها بـ{" "}
                  <Ltr accent="#4F46E5">IS NULL</Ltr> وليس <Ltr accent="#DC2626">=</Ltr>.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="question_mark"
            size={48}
            delay={secToFrame(cues.stickerQuestion.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        <Scene08NullQuestionBeat frame={frame} fps={fps} endSec={cues.beatIntro.endSec} />

        {cellStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, fontFamily: FONT_AR }}>
              {cells.map((c, idx) => {
                const st = cellStates[idx];
                return (
                  <CueMotionBox key={c.val} state={st}>
                    <SurfaceCard
                      padding="9px"
                      borderAccent={c.col}
                      bg={c.bg}
                      style={{
                        direction: "rtl",
                        textAlign: "center",
                        boxShadow: st.isActive ? `0 10px 22px -6px ${c.col}42` : undefined,
                      }}
                    >
                      <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: c.col, marginBottom: 3 }}>{c.val}</div>
                      <div style={{ fontSize: 11.8, fontWeight: 800, color: LIGHT_THEME.textPrimary }}>{c.label}</div>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>

            {codeState.isEntered && (
              <CueMotionBox state={codeState}>
                <LiveCodePanel
                  filename="is_null_check.sql"
                  languageBadge="IS NULL / IS NOT NULL"
                  lines={codeLines}
                  charsPerFrame={2.0}
                  startFrame={secToFrame(cues.codePanel.enterSec, fps)}
                  activeLine={activeLine}
                  accent="#4F46E5"
                  fontSize={11.8}
                />
              </CueMotionBox>
            )}

            <div style={{ position: "relative", flex: 1, minHeight: 150 }}>
              <Scene08MemoryCellsBeat frame={frame} fps={fps} startSec={6.9} endSec={14.6} inline />
              <Scene08IsNullFilterBeat frame={frame} fps={fps} startSec={14.3} endSec={22.55} inline />
              <Scene08IsNotNullFilterBeat frame={frame} fps={fps} startSec={22.25} endSec={29.38} inline />
              <Scene08EqualsNullTrapBeat frame={frame} fps={fps} startSec={29.1} endSec={duration / fps - 0.35} inline />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 09: LOGICAL OPERATORS (AND, OR, NOT — Ex12–Ex17)
// =========================================================================
const Scene09LogicalOps = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene9.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const gateStates = getGroupCueStates(frame, fps, duration, cues.gates, {
    dimOpacity: 0.44,
    activeScale: 1.03,
    distance: 14,
    exitFrames: 11,
  });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 16, exitFrames: 10 });

  const andHi = getHighlightStrength(frame, fps, cues.codePanel.andHighlights) > 0.25;
  const orHi = getHighlightStrength(frame, fps, cues.codePanel.orHighlights) > 0.25;
  const notHi = getHighlightStrength(frame, fps, cues.codePanel.notHighlights) > 0.25;
  const activeLine = notHi ? 5 : orHi ? 3 : andHi ? 1 : -1;

  const gates = [
    { op: "AND", desc: "تقاطع: يجب تحقق جميع الشروط معاً", col: "#4F46E5", bg: "#EEF2FF" },
    { op: "OR", desc: "اتحاد: يكفي تحقق شرط واحد فقط", col: "#059669", bg: "#D1FAE5" },
    { op: "NOT", desc: "نفي: عكس نتيجة الشرط المنطقي", col: "#DC2626", bg: "#FFE4E6" },
  ];

  const codeLines = [
    [{ t: "-- Ex12–Ex14 (AND): Narrower filter", c: S.comment }],
    [{ t: "UPDATE ", c: S.keyword }, { t: "Employee ", c: S.func }, { t: "SET ", c: S.keyword }, { t: "Salary = 3500 ", c: S.param }, { t: "WHERE ", c: S.keyword }, { t: "Salary IS NULL ", c: S.plain }, { t: "AND ", c: S.keyword, b: true }, { t: "Age > 30;", c: S.plain }],
    [{ t: "-- Ex15–Ex16 (OR): Merge Sales or Marketing -> Business", c: S.comment }],
    [{ t: "UPDATE ", c: S.keyword }, { t: "Employee ", c: S.func }, { t: "SET ", c: S.keyword }, { t: "Dept = ", c: S.plain }, { t: "'Business' ", c: S.string }, { t: "WHERE ", c: S.keyword }, { t: "Dept = 'Sales' ", c: S.plain }, { t: "OR ", c: S.param, b: true }, { t: "Dept = 'Marketing';", c: S.plain }],
    [{ t: "-- Ex17 (NOT): Negates Age < 30 (means Age >= 30)", c: S.comment }],
    [{ t: "UPDATE ", c: S.keyword }, { t: "Employee ", c: S.func }, { t: "SET ", c: S.keyword }, { t: "Bonus = 500 ", c: S.param }, { t: "WHERE ", c: S.keyword }, { t: "NOT ", c: S.danger, b: true }, { t: "Age < 30;", c: S.plain }],
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="المعاملات AND و OR و NOT"
      sceneNum={9}
      from={from}
      duration={duration}
      audioFile="audio/scene9.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.stickerLinks.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.gates[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.gates[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="alert" at={secToFrame(cues.gates[2].enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge={
                <>
                  الأمثلة 12 – 17 · دمج الشروط في <Ltr accent="#4F46E5">WHERE</Ltr>
                </>
              }
              title={
                <>
                  المعاملات المنطقية الثلاثة (<Ltr accent="#4F46E5">AND</Ltr> · <Ltr accent="#059669">OR</Ltr> ·{" "}
                  <Ltr accent="#DC2626">NOT</Ltr>)
                </>
              }
              subtitle={
                <>
                  تضييق النطاق بـ <Ltr accent="#4F46E5">AND</Ltr>، توسيعه بـ <Ltr accent="#059669">OR</Ltr>، وعكس الشرط بـ{" "}
                  <Ltr accent="#DC2626">NOT</Ltr>.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="linked_paperclips"
            size={48}
            delay={secToFrame(cues.stickerLinks.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <Scene09LogicIntroBeat frame={frame} fps={fps} endSec={cues.beatIntro.endSec} />

        {gateStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, fontFamily: FONT_AR }}>
              {gates.map((g, idx) => {
                const st = gateStates[idx];
                return (
                  <div key={g.op} style={{ position: "relative", minHeight: 82 }}>
                    {idx === 1 && !st.isEntered && (
                      <Scene09GateSideBeat frame={frame} fps={fps} which="or" startSec={6.54} endSec={27.32} />
                    )}
                    {idx === 2 && !st.isEntered && (
                      <Scene09GateSideBeat frame={frame} fps={fps} which="not" startSec={6.54} endSec={37.88} />
                    )}
                    {st.isEntered && (
                      <CueMotionBox state={st} style={{ height: "100%" }}>
                        <SurfaceCard
                          padding="8px 10px"
                          borderAccent={st.isActive ? g.col : `${g.col}55`}
                          bg={g.bg}
                          style={{
                            direction: "rtl",
                            height: "100%",
                            boxSizing: "border-box",
                            boxShadow: st.isActive ? `0 8px 18px -6px ${g.col}38` : undefined,
                          }}
                        >
                          <Ltr accent={g.col}>{g.op}</Ltr>
                          <div style={{ fontSize: 11.4, fontWeight: 800, color: LIGHT_THEME.textPrimary, marginTop: 3 }}>{g.desc}</div>
                        </SurfaceCard>
                      </CueMotionBox>
                    )}
                  </div>
                );
              })}
            </div>

            {codeState.isEntered && (
              <CueMotionBox state={codeState}>
                <LiveCodePanel
                  filename="logical_operators_ex12_17.sql"
                  languageBadge="Ex12 – Ex17"
                  lines={codeLines}
                  charsPerFrame={2.0}
                  startFrame={secToFrame(cues.codePanel.enterSec, fps)}
                  activeLine={activeLine}
                  accent="#0284C7"
                  fontSize={11.3}
                />
              </CueMotionBox>
            )}

            <div style={{ position: "relative", flex: 1, minHeight: 135 }}>
              <Scene09AndTruthBeat frame={frame} fps={fps} startSec={6.45} endSec={11.45} inline />
              <Scene09AndExamplesBeat frame={frame} fps={fps} startSec={11.2} endSec={27.32} inline />
              <Scene09OrMergeBeat frame={frame} fps={fps} startSec={27.05} endSec={37.9} inline />
              <Scene09NotFlipBeat frame={frame} fps={fps} startSec={37.65} endSec={duration / fps - 0.35} inline />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 10: RULES OF PRECEDENCE & SILENT PARENTHESES BUG (Ex18)
// =========================================================================
const Scene10PrecedencePyramid = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene10.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const levelStates = getGroupCueStates(frame, fps, duration, cues.levels, {
    dimOpacity: 0.46,
    activeScale: 1.022,
    distance: 10,
    exitFrames: 10,
  });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards, {
    dimOpacity: 0.45,
    activeScale: 1.02,
    distance: 14,
    exitFrames: 10,
  });

  const levels = [
    { rank: "👑 0", name: "الأقواس ( ) — تملك الأولوية القصوى وتكسر الترتيب", col: "#7C3AED", bg: "#EDE9FE" },
    { rank: "1", name: "جميع عوامل المقارنة (=, >, <, LIKE, BETWEEN, IS NULL)", col: "#0284C7", bg: "#E0F2FE" },
    { rank: "2", name: "المعامل المنطقي NOT", col: "#DC2626", bg: "#FFE4E6" },
    { rank: "3", name: "المعامل المنطقي AND", col: "#059669", bg: "#D1FAE5" },
    { rank: "4", name: "المعامل المنطقي OR (الأقل أسبقية)", col: "#D97706", bg: "#FEF3C7" },
  ];

  const compareCols = [
    {
      badge: "المثال 18 الصحيح ✓",
      title: "NOT داخل القوس",
      accent: "#059669",
      bg: "#D1FAE5",
      body: <Ltr accent="#059669">(NOT Age &lt; 30 OR FullName = 'Ahmed') AND SALARY IS NULL</Ltr>,
    },
    {
      badge: "خطأ منطقي صامت ✗",
      title: "NOT خارج القوس",
      accent: "#DC2626",
      bg: "#FFE4E6",
      body: (
        <>
          <Ltr accent="#DC2626">NOT (Age &lt; 30 OR FullName = 'Ahmed') ...</Ltr>
          <div style={{ marginTop: 3 }}>ينفي الشرطين معاً بلا أي Syntax Error!</div>
        </>
      ),
    },
  ];

  const pyramidStarted = frame >= secToFrame(cues.pyramidGroup.enterSec, fps);

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="أسبقية المعاملات والأقواس (Ex18)"
      sceneNum={10}
      from={from}
      duration={duration}
      audioFile="audio/scene10.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="alert" at={secToFrame(cues.stickerWarning.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.levels[0].enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.compareCards[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="error_soft" at={secToFrame(cues.compareCards[1].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="أخطر جزء في الفصل الرابع (مثال 18)"
              title="قواعد أسبقية المعاملات وخطأ الأقواس الصامت"
              subtitle="تغيير موضع القوس لا يظهر رسالة خطأ — بل يحدث بيانات خاطئة بصمت تام!"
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
        <Scene10DangerIntroBeat frame={frame} fps={fps} endSec={cues.beatIntro.endSec} />

        {pyramidStarted && (
          <>
            <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 4.5, fontFamily: FONT_AR }}>
              {levels.map((lv, idx) => {
                const st = levelStates[idx];
                if (!st.isEntered) return null;
                return (
                  <CueMotionBox key={lv.rank} state={st}>
                    <SurfaceCard
                      padding="5px 10px"
                      borderAccent={st.isActive ? lv.col : `${lv.col}55`}
                      bg={lv.bg}
                      style={{
                        direction: "rtl",
                        display: "flex",
                        alignItems: "center",
                        gap: 9,
                        boxShadow: st.isActive ? `0 8px 16px -4px ${lv.col}38` : undefined,
                      }}
                    >
                      <span
                        dir="ltr"
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 11,
                          fontWeight: 900,
                          background: lv.col,
                          color: "#FFF",
                          borderRadius: 7,
                          padding: "2px 8px",
                        }}
                      >
                        {lv.rank}
                      </span>
                      <span style={{ fontSize: 12.2, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{lv.name}</span>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>

            {compareStates[0].isEntered && (
              <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
                {compareCols.map((col, idx) => {
                  const st = compareStates[idx];
                  return (
                    <div key={col.title} style={{ position: "relative", minHeight: 112 }}>
                      {idx === 1 && !st.isEntered && (
                        <RichSidePanelBeat
                          frame={frame}
                          fps={fps}
                          startSec={24.46}
                          endSec={35.38}
                          sticker="warning"
                          title="احذر موضع القوس!"
                          accent="#DC2626"
                          bg="#FFE4E6"
                          pills={[{ label: "إخراج NOT يغير المعنى بصمت!", col: "#DC2626", bg: "#FFFFFF", enterSec: 24.5 }]}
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
                              boxShadow: st.isActive ? `0 10px 20px -6px ${col.accent}38` : undefined,
                            }}
                          >
                            <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 10.6, padding: "2px 8px", marginBottom: 4 }} />
                            <div style={{ fontFamily: FONT_AR, fontSize: 13.4, fontWeight: 900, color: LIGHT_THEME.textPrimary, marginBottom: 3 }}>{col.title}</div>
                            <div style={{ fontFamily: FONT_AR, fontSize: 11.4, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{col.body}</div>
                          </SurfaceCard>
                        </CueMotionBox>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            <div style={{ position: "relative", flex: 1, minHeight: 135 }}>
              <Scene10OrderPreviewBeat frame={frame} fps={fps} startSec={8.4} endSec={24.55} inline />
              <Scene10EvalStepsBeat frame={frame} fps={fps} startSec={24.3} endSec={35.4} inline />
              <Scene10SilentBugAlertBeat frame={frame} fps={fps} startSec={35.15} endSec={duration / fps - 0.35} inline />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 11: DELETE & 3-WAY COMPARISON WITH UPDATE (Ex19–Ex20)
// =========================================================================
const Scene11DeleteVsUpdate = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene11.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 18, exitFrames: 11 });
  const compStates = getGroupCueStates(frame, fps, duration, cues.comparisons, {
    dimOpacity: 0.46,
    activeScale: 1.02,
    distance: 12,
    exitFrames: 10,
  });

  const ex19Hi = getHighlightStrength(frame, fps, cues.codePanel.ex19Highlights) > 0.25;
  const ex20Hi = getHighlightStrength(frame, fps, cues.codePanel.ex20Highlights) > 0.25;
  const activeLine = ex20Hi ? 3 : ex19Hi ? 1 : -1;

  const delCode = [
    [{ t: "-- Ex19: Delete specific employee (ID = 103)", c: S.comment }],
    [{ t: "DELETE FROM ", c: S.danger, b: true }, { t: "Employee ", c: S.func }, { t: "WHERE ", c: S.keyword, b: true }, { t: "ID = 103;", c: S.param }],
    [{ t: "-- Ex20: NOT runs before AND (Precedence!)", c: S.comment }],
    [{ t: "DELETE FROM ", c: S.danger, b: true }, { t: "Employees ", c: S.func }, { t: "WHERE ", c: S.keyword, b: true }, { t: "NOT ", c: S.param }, { t: "Department = ", c: S.plain }, { t: "'HR' ", c: S.string }, { t: "AND ", c: S.keyword }, { t: "Salary < 3000;", c: S.param }],
  ];

  const comp = [
    { label: "وجه الشبه: كلاهما DML ويعتمد على WHERE بنفس قواعد المعاملات.", col: "#4F46E5", bg: "#EEF2FF" },
    { label: "الاختلاف الجوهري: UPDATE يعدّل قيماً داخل صف قائم، و DELETE يزيل الصف كاملاً.", col: "#0284C7", bg: "#E0F2FE" },
    { label: "أثر غياب WHERE: في كليهما يُطبق الأمر على جميع صفوف الجدول دفعة واحدة!", col: "#DC2626", bg: "#FFE4E6" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="أمر DELETE والمقارنة مع UPDATE"
      sceneNum={11}
      from={from}
      duration={duration}
      audioFile="audio/scene11.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="alert" at={secToFrame(cues.stickerStop.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.comparisons[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.comparisons[2].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="الأمثلة 19 – 20 · وسؤال المراجعة الخامس"
              title={
                <>
                  حذف السجلات بأمر <Ltr accent="#DC2626">DELETE</Ltr> والمقارنة مع <Ltr accent="#0284C7">UPDATE</Ltr>
                </>
              }
              subtitle={
                <>
                  تذكر: <Ltr accent="#DC2626">DELETE</Ltr> يزيل صفوفاً بشرط <Ltr accent="#059669">WHERE</Ltr> دون هدم هيكل الجدول.
                </>
              }
            />
          </div>
          <AnimatedSticker
            name="stop_sign"
            size={48}
            delay={secToFrame(cues.stickerStop.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <Scene11DeleteSyntaxBeat frame={frame} fps={fps} endSec={cues.beatSyntax.endSec} />

        {codeState.isEntered && (
          <>
            <CueMotionBox state={codeState}>
              <LiveCodePanel
                filename="delete_examples_19_20.sql"
                languageBadge="Ex19 & Ex20"
                lines={delCode}
                charsPerFrame={1.9}
                startFrame={secToFrame(cues.codePanel.enterSec, fps)}
                activeLine={activeLine}
                accent="#DC2626"
                fontSize={11.6}
              />
            </CueMotionBox>

            {compStates[0].isEntered && (
              <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 5.5, fontFamily: FONT_AR }}>
                {comp.map((c, idx) => {
                  const st = compStates[idx];
                  if (!st.isEntered) return null;
                  return (
                    <CueMotionBox key={c.label} state={st}>
                      <SurfaceCard
                        padding="6px 11px"
                        borderAccent={st.isActive ? c.col : `${c.col}55`}
                        bg={c.bg}
                        style={{
                          direction: "rtl",
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          boxShadow: st.isActive ? `0 8px 16px -4px ${c.col}38` : undefined,
                        }}
                      >
                        <span
                          style={{
                            width: 21,
                            height: 21,
                            borderRadius: 999,
                            background: c.col,
                            color: "#FFFFFF",
                            fontFamily: FONT_MONO,
                            fontSize: 11,
                            fontWeight: 900,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          {idx + 1}
                        </span>
                        <span style={{ fontSize: 12.2, fontWeight: 800, color: LIGHT_THEME.textPrimary }}>{c.label}</span>
                      </SurfaceCard>
                    </CueMotionBox>
                  );
                })}
              </div>
            )}

            <div style={{ position: "relative", flex: 1, minHeight: 135 }}>
              <Scene11DeleteNoWhereBeat frame={frame} fps={fps} startSec={11.2} endSec={21.0} inline />
              <Scene11Ex19Ex20TableBeat frame={frame} fps={fps} startSec={20.75} endSec={34.6} inline />
              <Scene11UpdateVsDeleteVisualBeat frame={frame} fps={fps} startSec={34.3} endSec={duration / fps - 0.35} inline />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 12: DR. AMIRA HANI SSMS LAB ASSIGNMENT (11-15)
// =========================================================================
const Scene12SsmsAmiraLab = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene12.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 18, exitFrames: 11 });
  const outState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 16, exitFrames: 11 });
  const outRowStates = getGroupCueStates(frame, fps, duration, cues.outputRows, {
    dimOpacity: 0.48,
    activeScale: 1.015,
    distance: 10,
    exitFrames: 10,
  });

  const useHi = getHighlightStrength(frame, fps, cues.codePanel.useHighlights) > 0.25;
  const insHi = getHighlightStrength(frame, fps, cues.codePanel.insertHighlights) > 0.25;
  const selHi = getHighlightStrength(frame, fps, cues.codePanel.selectHighlights) > 0.25;
  const activeLine = selHi ? 3 : insHi ? 2 : useHi ? 1 : -1;

  const labCode = [
    [{ t: "-- SSMS Lab Assignment (5-7 Tables + 15 INSERTs)", c: S.comment }],
    [{ t: "USE ", c: S.keyword, b: true }, { t: "Company_BIS_DB;", c: S.func }],
    [{ t: "INSERT INTO ", c: S.keyword, b: true }, { t: "Customers (CustID, Name, Phone) ", c: S.func }, { t: "VALUES ", c: S.keyword }, { t: "(1, ", c: S.param }, { t: "'Omar'", c: S.string }, { t: ", ", c: S.plain }, { t: "'01000000000'", c: S.string, b: true }, { t: ");", c: S.plain }],
    [{ t: "SELECT ", c: S.keyword, b: true }, { t: "* ", c: S.plain }, { t: "FROM ", c: S.keyword }, { t: "Customers;", c: S.func }],
  ];

  const outputRows = [
    { t: "1 | Omar  | 01000000000   (VARCHAR keeps leading zero 0 ✓)", c: "#34D399", b: true },
    { t: "2 | Mona  | 1000000000    (INT drops leading zero 0 ✗!)", c: "#FB7185", b: true },
    { t: "> 9 rows returned successfully in SSMS Results Grid.", c: "#38BDF8" },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="معمل SSMS (تكليف م. أميرة)"
      sceneNum={12}
      from={from}
      duration={duration}
      audioFile="audio/scene12.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.stickerLaptop.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.outputPanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="error_soft" at={secToFrame(cues.outputRows[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="success" at={secToFrame(cues.outputRows[0].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="لقطة شاشة المعمل · 2026-11-15"
              title={
                <>
                  تنفيذ <Ltr accent="#059669">USE</Ltr> و <Ltr accent="#059669">INSERT</Ltr> و{" "}
                  <Ltr accent="#0284C7">SELECT *</Ltr> داخل <Ltr accent="#059669">SSMS</Ltr>
                </>
              }
              subtitle={
                <>
                  قاعدة من 5–7 جداول + 15 أمراً <Ltr accent="#059669">INSERT</Ltr> + الاستعداد لأمر{" "}
                  <Ltr accent="#0284C7">UPDATE</Ltr>.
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
        <Scene12AmiraLabRoadmapBeat frame={frame} fps={fps} endSec={cues.beatRoadmap.endSec} />

        {codeState.isEntered && (
          <>
            <CueMotionBox state={codeState}>
              <LiveCodePanel
                filename="amira_lab_ssms.sql"
                languageBadge="SSMS · LAB"
                lines={labCode}
                charsPerFrame={1.9}
                startFrame={secToFrame(cues.codePanel.enterSec, fps)}
                activeLine={activeLine}
                accent="#059669"
                fontSize={11.6}
              />
            </CueMotionBox>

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
                      fontSize: 11.4,
                      fontWeight: 700,
                      color: "#E2E8F0",
                    }}
                  >
                    <span>SSMS RESULTS GRID (PHONE DATA TYPE LESSON)</span>
                    <span style={{ color: "#38BDF8" }}>9 ROWS</span>
                  </div>
                  <div style={{ padding: "8px 12px", fontFamily: FONT_MONO, fontSize: 11.8, lineHeight: 1.48, display: "flex", flexDirection: "column", gap: 3 }}>
                    {[outputRows[2], outputRows[1], outputRows[0]].map((r, renderIdx) => {
                      const stIdx = renderIdx === 0 ? 2 : renderIdx === 1 ? 1 : 0;
                      const st = outRowStates[stIdx];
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

            <div style={{ position: "relative", flex: 1, minHeight: 140 }}>
              <Scene12SsmsStepsBeat frame={frame} fps={fps} startSec={15.55} endSec={29.1} inline />
              <Scene12PhoneTypeLessonBeat frame={frame} fps={fps} startSec={28.8} endSec={duration / fps - 0.35} inline />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 13: CHAPTER 4 REVIEW QUESTIONS (5 QUESTIONS, PAGE 16)
// =========================================================================
const Scene13Chapter4ReviewQs = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene13.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const qStates = getGroupCueStates(frame, fps, duration, cues.questions, {
    dimOpacity: 0.45,
    activeScale: 1.022,
    distance: 12,
    exitFrames: 10,
  });

  const qs = [
    { n: "س1", t: "أهمية WHERE في UPDATE و DELETE وأثر غيابها", ref: "مثال 6", col: "#DC2626", bg: "#FFE4E6" },
    { n: "س2", t: "الفرق بين AND (تضييق النطاق) و OR (توسيع النطاق)", ref: "مثال 12 / 15", col: "#0284C7", bg: "#E0F2FE" },
    { n: "س3", t: "أسبقية المعاملات والأقواس والخطأ المنطقي الصامت", ref: "مثال 18", col: "#7C3AED", bg: "#EDE9FE" },
    { n: "س4", t: "دور DML في تحويل القواعد من مستودعات صماء لأنظمة حية", ref: "شكل 4-1", col: "#059669", bg: "#D1FAE5" },
    { n: "س5", t: "المقارنة الكاملة بين UPDATE و DELETE", ref: "مثال 19 / 20", col: "#4F46E5", bg: "#EEF2FF" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="مراجعة أسئلة الفصل الرابع الخمسة"
      sceneNum={13}
      from={from}
      duration={duration}
      audioFile="audio/scene13.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="pop" at={secToFrame(cues.stickerBooks.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.questions[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.questions[1].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.questions[2].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.questions[3].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.questions[4].enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="أسئلة نهاية الفصل الرابع · ص 16"
              title="الأسئلة الخمسة الشاملة وربطها بالأمثلة العملية"
              subtitle="إجاباتها النموذجية الكاملة موثقة في نوت بوك الشرح الكامل."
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <Scene13ReviewIntroBeat frame={frame} fps={fps} endSec={cues.beatIntro.endSec} />

        {qStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: FONT_AR }}>
              {qs.map((q, idx) => {
                const st = qStates[idx];
                if (!st.isEntered) return null;
                return (
                  <CueMotionBox key={q.n} state={st}>
                    <SurfaceCard
                      padding="7px 11px"
                      borderAccent={st.isActive ? q.col : `${q.col}55`}
                      bg={st.isActive ? q.bg : "#FFFFFF"}
                      style={{
                        direction: "rtl",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 8,
                        fontFamily: FONT_AR,
                        boxShadow: st.isActive ? `0 8px 18px -6px ${q.col}38` : undefined,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ background: q.col, color: "#FFF", fontSize: 11.5, fontWeight: 900, borderRadius: 7, padding: "2px 8px" }}>
                          {q.n}
                        </span>
                        <span style={{ fontSize: 12.8, fontWeight: 800, color: LIGHT_THEME.textPrimary }}>{q.t}</span>
                      </div>
                      <span style={{ fontSize: 11.2, fontWeight: 900, color: "#059669", flexShrink: 0 }}>{q.ref}</span>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>

            <div style={{ position: "relative", flex: 1, minHeight: 200 }}>
              <Scene13AnswerFlashcardBeat frame={frame} fps={fps} stage="q1" startSec={5.8} endSec={11.45} />
              <Scene13AnswerFlashcardBeat frame={frame} fps={fps} stage="q2" startSec={11.2} endSec={16.7} />
              <Scene13AnswerFlashcardBeat frame={frame} fps={fps} stage="q3" startSec={16.45} endSec={21.15} />
              <Scene13AnswerFlashcardBeat frame={frame} fps={fps} stage="q4" startSec={20.88} endSec={26.45} />
              <Scene13AnswerFlashcardBeat frame={frame} fps={fps} stage="q5" startSec={26.18} endSec={duration / fps - 0.35} />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 14: 100% SERIES COMPLETION & FINAL QUIZ TRANSITION
// =========================================================================
const Scene14SeriesCompleteOutro = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene14.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const milestoneStates = getGroupCueStates(frame, fps, duration, cues.milestones, {
    dimOpacity: 0.5,
    activeScale: 1.018,
    distance: 12,
    exitFrames: 10,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.quizCallout, { distance: 14, exitFrames: 10 });
  const trophyFrame = secToFrame(cues.trophyBurst.enterSec, fps);

  const milestones = [
    { label: "الفصل 1: مفاهيم قواعد البيانات ونموذج ERD + مسألة الجامعة ✓", col: "#4F46E5", bg: "#EEF2FF" },
    { label: "الفصل 2: لغة SQL الوصفية وإصداراتها (86–2023) و DCL/TCL ✓", col: "#0284C7", bg: "#E0F2FE" },
    { label: "الفصل 3: لغة تعريف البيانات DDL وتريكات الفاينال والقيود الستة ✓", col: "#7C3AED", bg: "#EDE9FE" },
    { label: "الفصل 4: لغة معالجة البيانات DML والأسبقية ومشروع SSMS ✓", col: "#059669", bg: "#D1FAE5" },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="اكتملت السلسلة التعليمية 100%"
      sceneNum={14}
      from={from}
      duration={duration}
      audioFile="audio/scene14.wav"
      enterSfx="swoosh_in"
    >
      <ProceduralSfxCue name="success" at={trophyFrame} leadFrames={0} volume={0.17} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.milestones[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.quizCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="100% تغطية شاملة للمنهج والمعامل"
              title="مبارك! أنهيت مراجعة مادة قواعد البيانات بالكامل"
              subtitle={
                <>
                  راجع جدول فخاخ بنك الأسئلة في النوت بوك، ونفّذ 15 أمراً <Ltr accent="#059669">INSERT</Ltr> في مشروعك.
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
        <Scene14CelebrationGridBeat frame={frame} fps={fps} endSec={cues.beatCelebration.endSec} />

        {milestoneStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 5.5, fontFamily: FONT_AR }}>
              {milestones.map((m, idx) => {
                const st = milestoneStates[idx];
                if (!st.isEntered) return null;
                return (
                  <CueMotionBox key={m.label} state={st}>
                    <SurfaceCard
                      padding="6px 11px"
                      borderAccent={st.isActive ? m.col : `${m.col}55`}
                      bg={m.bg}
                      style={{
                        direction: "rtl",
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        boxShadow: st.isActive ? `0 8px 16px -4px ${m.col}35` : undefined,
                      }}
                    >
                      <span
                        style={{
                          width: 21,
                          height: 21,
                          borderRadius: 999,
                          background: m.col,
                          color: "#FFFFFF",
                          fontFamily: FONT_MONO,
                          fontSize: 11.5,
                          fontWeight: 900,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        ✓
                      </span>
                      <span style={{ fontSize: 12.2, fontWeight: 800, color: LIGHT_THEME.textPrimary }}>{m.label}</span>
                    </SurfaceCard>
                  </CueMotionBox>
                );
              })}
            </div>

            <CueCalloutBanner
              state={calloutState}
              icon="🏆"
              title="الاختبار التفاعلي الأخير (14 سؤالاً) — اختبر جاهزيتك الكاملة للامتحان!"
              accent="#7C3AED"
              bg="#EDE9FE"
              pill={<CalmBadge label="إلى الاختبار النهائي ↓" accent="#7C3AED" bg="#FFFFFF" />}
            />

            <div style={{ position: "relative", flex: 1, minHeight: 135 }}>
              <Scene14NotesAndSectionsBeat frame={frame} fps={fps} startSec={6.15} endSec={10.0} inline />
              <Scene14TrapsNotebookBeat frame={frame} fps={fps} startSec={9.75} endSec={14.78} inline />
              <Scene14Project15InsertsBeat frame={frame} fps={fps} startSec={14.5} endSec={17.88} inline />
              <Scene14QuizCountdownLaunchBeat frame={frame} fps={fps} startSec={17.6} endSec={duration / fps - 0.35} inline />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 15: INTERACTIVE QUIZ BANK (14 PROGRESSIVE QUESTIONS)
// =========================================================================
const QUIZ_ITEMS = [
  {
    id: 1,
    q: <>صح أم خطأ: عند غياب جملة <Ltr accent="#DC2626">WHERE</Ltr> مع أمر <Ltr accent="#0284C7">UPDATE</Ltr>، يقتصر التعديل على الصف الأول فقط:</>,
    opts: [{ k: "أ", t: "صح ✓" }, { k: "ب", t: "خطأ ✗" }],
    correct: 1,
    takeaway: "غياب WHERE يؤدي إلى تعديل كافة الصفوف الموجودة في الجدول دفعة واحدة.",
  },
  {
    id: 2,
    q: <>صح أم خطأ: في معامل <Ltr accent="#4F46E5">LIKE</Ltr>، الرمز <Ltr accent="#DC2626">%</Ltr> يمثل حرفاً واحداً فقط غير محدد:</>,
    opts: [{ k: "أ", t: "صح ✓" }, { k: "ب", t: "خطأ ✗" }],
    correct: 1,
    takeaway: "% يمثل أي تتابع أحرف بأي طول، بينما _ هي التي تمثل حرفاً واحداً فقط.",
  },
  {
    id: 3,
    q: <>صح أم خطأ: لا تختلف القيمة <Ltr accent="#DC2626">NULL</Ltr> عن المسافة الفارغة أو الرقم صفر (0):</>,
    opts: [{ k: "أ", t: "صح ✓" }, { k: "ب", t: "خطأ ✗" }],
    correct: 1,
    takeaway: "NULL تعني قيمة غير معرفة أصلاً وتختلف تماماً عن 0 وعن المسافة الفارغة.",
  },
  {
    id: 4,
    q: <>صح أم خطأ: في قواعد الأسبقية، المعامل <Ltr accent="#D97706">OR</Ltr> له أولوية التنفيذ على المعامل <Ltr accent="#059669">AND</Ltr>:</>,
    opts: [{ k: "أ", t: "صح ✓" }, { k: "ب", t: "خطأ ✗" }],
    correct: 1,
    takeaway: "الترتيب بدون أقواس: المقارنة أولاً، ثم NOT، ثم AND، ثم OR.",
  },
  {
    id: 5,
    q: <>صح أم خطأ: أمر <Ltr accent="#DC2626">DELETE FROM Employee WHERE ID=1</Ltr> يحذف الجدول بالكامل:</>,
    opts: [{ k: "أ", t: "صح ✓" }, { k: "ب", t: "خطأ ✗" }],
    correct: 1,
    takeaway: "يحذف فقط السجل صاحب ID=1؛ حذف الجدول بالكامل يتم بأمر DROP TABLE.",
  },
  {
    id: 6,
    q: <>صح أم خطأ: عند الإدخال في كل الحقول بالترتيب الصحيح لا يلزم ذكر أسماء الأعمدة في <Ltr accent="#059669">INSERT</Ltr>:</>,
    opts: [{ k: "أ", t: "صح ✓" }, { k: "ب", t: "خطأ ✗" }],
    correct: 0,
    takeaway: "بشرطين: معرفة ترتيب الأعمدة بدقة، ومطابقة عدد القيم لعدد الأعمدة.",
  },
  {
    id: 7,
    q: <>المعامل المنطقي الذي يستلزم تحقق جميع الشروط المذكورة مع <Ltr accent="#4F46E5">WHERE</Ltr> هو:</>,
    opts: [
      { k: "أ", t: "OR" },
      { k: "ب", t: "NOT" },
      { k: "ج", t: "AND" },
      { k: "د", t: "IN" },
    ],
    correct: 2,
    takeaway: "AND يتطلب تحقق كل الشروط معاً، بينما OR يكتفي بشرط واحد.",
  },
  {
    id: 8,
    q: <>الصيغة الصحيحة لإضافة موظف لبعض الحقول فقط (<Ltr accent="#0284C7">ID, Name</Ltr>) هي:</>,
    opts: [
      { k: "أ", t: "INSERT Employees VALUES (101, 'أحمد');" },
      { k: "ب", t: "INSERT INTO Employees (ID, Name) VALUES (101, 'أحمد');" },
      { k: "ج", t: "ADD INTO Employees (ID, Name) VALUES (101, 'أحمد');" },
      { k: "د", t: "UPDATE Employees SET ID=101, Name='أحمد';" },
    ],
    correct: 1,
    takeaway: "تبدأ بـ INSERT INTO ثم اسم الجدول وأسماء الأعمدة المحددة ثم VALUES.",
  },
  {
    id: 9,
    q: <>لتحديث السجلات التي يبدأ اسم الموظف فيها بحرف <Ltr accent="#4F46E5">'A'</Ltr> نستخدم الشرط:</>,
    opts: [
      { k: "أ", t: "WHERE FullName = 'A%'" },
      { k: "ب", t: "WHERE FullName LIKE 'A%'" },
      { k: "ج", t: "WHERE FullName LIKE '%A'" },
      { k: "د", t: "WHERE FullName IN ('A')" },
    ],
    correct: 1,
    takeaway: "'A%' تعني يبدأ بـ A، أما '%A' فتعني ينتهي بـ A، ولا نستخدم = مع النمط.",
  },
  {
    id: 10,
    q: <>تُستخدم العبارة <Ltr accent="#DC2626">WHERE Salary IS NULL</Ltr> لتحديد السجلات التي:</>,
    opts: [
      { k: "أ", t: "تساوي رواتبهم صفراً" },
      { k: "ب", t: "تحتوي رواتبهم على قيم خالية (غير معرفة)" },
      { k: "ج", t: "تحتوي على مسافات فارغة" },
      { k: "د", t: "تزيد رواتبهم عن المتوسط" },
    ],
    correct: 1,
    takeaway: "معامل IS NULL يفحص الحقول التي لم تُسجل لها قيمة أصلاً.",
  },
  {
    id: 11,
    q: <>في <Ltr accent="#0284C7">UPDATE Employee SET FullName='Unknown', Address='Cairo' WHERE Address='Giza';</Ltr> يتم:</>,
    opts: [
      { k: "أ", t: "تغيير الموظف رقم 1 فقط" },
      { k: "ب", t: "تغيير اسم وعنوان جميع المقيمين في الجيزة ليصبح القاهرة و Unknown" },
      { k: "ج", t: "حذف المقيمين في الجيزة" },
      { k: "د", t: "إنشاء سجل جديد" },
    ],
    correct: 1,
    takeaway: "WHERE Address='Giza' تستهدف كل صفوف الجيزة لتحديث حقلي الاسم والعنوان.",
  },
  {
    id: 12,
    q: "الترتيب الصحيح لأسبقية المعاملات المنطقية عند عدم وجود أقواس هو:",
    opts: [
      { k: "أ", t: "NOT ثم AND ثم OR" },
      { k: "ب", t: "OR ثم AND ثم NOT" },
      { k: "ج", t: "NOT ثم OR ثم AND" },
      { k: "د", t: "حسب ترتيب الكتابة" },
    ],
    correct: 0,
    takeaway: "المقارنات أولاً، ثم NOT، ثم AND، ثم OR ولا يتغير إلا بوضع الأقواس ().",
  },
  {
    id: 13,
    q: <>عملي SQL: حذف الموظفين من <Ltr accent="#0284C7">Employees</Ltr> الذين لا يعملون في <Ltr accent="#059669">'HR'</Ltr> وراتبهم أقل من 3000:</>,
    opts: [
      { k: "أ", t: "DELETE FROM Employees WHERE NOT Department = 'HR' AND Salary < 3000;" },
      { k: "ب", t: "DROP FROM Employees WHERE Department != 'HR' OR Salary < 3000;" },
    ],
    correct: 0,
    takeaway: "أسبقية NOT تسبق AND، فتُنفي Department = 'HR' أولاً ثم تُدمج مع Salary < 3000.",
  },
  {
    id: 14,
    q: <>أثر تغيير الأقواس إلى <Ltr accent="#DC2626">WHERE NOT (Age &lt; 30 OR FullName = 'Ahmed')</Ltr> — وهل يظهر خطأ برمجي؟</>,
    opts: [
      { k: "أ", t: "لا يظهر Syntax Error، لكن يتغير المعنى تماماً ويحدث خطأ بيانات صامت!" },
      { k: "ب", t: "يوقف المحرك التنفيذ فوراً برسالة Syntax Error" },
    ],
    correct: 0,
    takeaway: "تحذير مثال 18: الصيغتان صحيحتان نحوياً لكن تغيير القوس يقلب المعنى بصمت.",
  },
];

const Scene15QuizBank = ({ cfg }) => {
  const introFrames = cfg.introFrames || 674;
  const cd = cfg.cdFrames || 120;
  const quizFrom = cfg.from || 0;
  const totalFrames = timings.totalFrames || 32661;
  const fps = timings.fps || 30;

  let cursor = introFrames;
  const blocks = QUIZ_ITEMS.map((item) => {
    const qF = cfg[`q${item.id}Frames`] || 291;
    const aF = cfg[`a${item.id}Frames`] || 284;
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
          sceneNum={15}
          sectionTitle="بنك الأسئلة التفاعلي (14 سؤالاً)"
          badge="بنك الأسئلة التفاعلي · الفصل الرابع"
          title="14 سؤالاً متدرجاً في لغة DML وأسبقية المعاملات"
          subtitle="INSERT, UPDATE, DELETE، معاملات المقارنة الـ 11، وأخطاء الأقواس الصامتة."
          cues={fullCues.scenes.quizIntro.elements}
          categories={[
            { key: "catTrueFalse", icon: "check_mark", title: "صح أم خطأ", sub: "INSERT / UPDATE / DELETE", col: "#059669", bg: "#ECFDF5" },
            { key: "catMcq", icon: "target", title: "اختيار من متعدد", sub: "معاملات المقارنة الـ 11", col: "#7C3AED", bg: "#EDE9FE" },
            { key: "catPractical", icon: "pencil", title: "تطبيق عملي", sub: "الأسبقية و DELETE", col: "#0284C7", bg: "#E0F2FE" },
          ]}
          badgeLabel="🎯 14 سؤالاً متدرجاً لتثبيت الفصل الرابع"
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
            sceneNum={15}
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
// ROOT COMPOSITION (14 SCENES + 14-QUESTION QUIZ BANK)
// =========================================================================
export const DbVideo04Light = () => {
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
        totalFrames={timings.totalFrames || 32661}
        duckRanges={[{ from: qz.from, to: qz.from + qz.duration }]}
        duckFactor={0.65}
      />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={s1.duration + T}>
          <Scene01DmlIntro from={s1.from} duration={s1.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, T)} />

        <TransitionSeries.Sequence durationInFrames={s2.duration + T}>
          <Scene02InsertAllCols from={s2.from} duration={s2.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, T)} />

        <TransitionSeries.Sequence durationInFrames={s3.duration + T}>
          <Scene03InsertSpecificMulti from={s3.from} duration={s3.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, T)} />

        <TransitionSeries.Sequence durationInFrames={s4.duration + T}>
          <Scene04UpdateWhereWarning from={s4.from} duration={s4.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(3, T)} />

        <TransitionSeries.Sequence durationInFrames={s5.duration + T}>
          <Scene05ComparisonOps from={s5.from} duration={s5.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(4, T)} />

        <TransitionSeries.Sequence durationInFrames={s6.duration + T}>
          <Scene06BetweenAndIn from={s6.from} duration={s6.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(5, T)} />

        <TransitionSeries.Sequence durationInFrames={s7.duration + T}>
          <Scene07LikeWildcards from={s7.from} duration={s7.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(6, T)} />

        <TransitionSeries.Sequence durationInFrames={s8.duration + T}>
          <Scene08NullVsZeroSpace from={s8.from} duration={s8.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(7, T)} />

        <TransitionSeries.Sequence durationInFrames={s9.duration + T}>
          <Scene09LogicalOps from={s9.from} duration={s9.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(8, T)} />

        <TransitionSeries.Sequence durationInFrames={s10.duration + T}>
          <Scene10PrecedencePyramid from={s10.from} duration={s10.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(9, T)} />

        <TransitionSeries.Sequence durationInFrames={s11.duration + T}>
          <Scene11DeleteVsUpdate from={s11.from} duration={s11.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(10, T)} />

        <TransitionSeries.Sequence durationInFrames={s12.duration + T}>
          <Scene12SsmsAmiraLab from={s12.from} duration={s12.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(11, T)} />

        <TransitionSeries.Sequence durationInFrames={s13.duration + T}>
          <Scene13Chapter4ReviewQs from={s13.from} duration={s13.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(12, T)} />

        <TransitionSeries.Sequence durationInFrames={s14.duration + T}>
          <Scene14SeriesCompleteOutro from={s14.from} duration={s14.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(13, T)} />

        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <Scene15QuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
