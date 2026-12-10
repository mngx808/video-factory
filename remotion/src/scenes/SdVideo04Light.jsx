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
import fullCues from "../cues/sd_video4_full_cues.json";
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
} from "./SdVideo04StoryBeats";

const S = LIGHT_THEME.syntax;
const TOTAL_SCENES = 16;
const LESSON_LABEL = "تصميم البرامج · فيديو ٤";
const FOOTER_LABEL =
  "BIS Level 3 · Software Design Video 04 · Ch5 Variables & Data Structures (v5_semantic_sync 4:5)";

const getLessonCfg = () => timings.sd_video4 || timings;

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
      totalFrames={lesson.totalFrames || 31579}
      fps={lesson.fps || 30}
      audioFile={audioFile}
      enterSfx={enterSfx}
    >
      {children}
    </V3SceneShell>
  );
};

// =========================================================================
// SCENE 01: VARIABLES, 7 DATA CATEGORIES & IMMUTABLE VS MUTABLE
// =========================================================================
const Scene01ImmutableMutable = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene1.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const catState = getCueElementState(frame, fps, duration, cues.catStrip, { distance: 12, exitFrames: 11 });
  const immState = getCueElementState(frame, fps, duration, cues.immutableCard, { distance: 14, exitFrames: 11 });
  const mutState = getCueElementState(frame, fps, duration, cues.mutableCard, { distance: 14, exitFrames: 11 });

  const compareCols = [
    {
      st: immState,
      badge: "غير قابلة للتغيير",
      title: <Ltr accent="#4F46E5">Immutable</Ltr>,
      accent: "#4F46E5",
      bg: "#EEF2FF",
      items: [
        "ينشئ بايثون مكاناً جديداً بالذاكرة عند التعديل.",
        <Ltr accent="#4F46E5">int · float · complex · bool · str · tuple · frozenset</Ltr>,
      ],
    },
    {
      st: mutState,
      badge: "قابلة للتغيير",
      title: <Ltr accent="#059669">Mutable</Ltr>,
      accent: "#059669",
      bg: "#ECFDF5",
      items: [
        "تقبل التعديل المباشر في نفس المكان بالذاكرة.",
        <Ltr accent="#059669">list [] · set {"{}"} · dict {"{k:v}"} · bytearray</Ltr>,
      ],
    },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="المتغيرات وأنواع البيانات"
      sceneNum={1}
      from={from}
      duration={duration}
      audioFile="audio/scene1.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerLaptop.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.immutableCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.mutableCard.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="الفيديو الرابع · الفصل الخامس (ص 38–53) + محاضرة د. هيثم"
              title="المتغيرات في الذاكرة وتصنيف أنواع البيانات"
              subtitle="المتغير مكان محجوز في الذاكرة، وتنقسم الأنواع لقسمين رئيسيين في التعديل."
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
        {catState.isEntered && (
          <CueMotionBox state={catState}>
            <SurfaceCard borderAccent="#0284C755" bg="#F0F9FF" padding="6px 10px" style={{ fontFamily: FONT_AR }}>
              <div style={{ fontSize: 12, fontWeight: 900, color: "#0369A1", marginBottom: 2 }}>
                التصنيفات السبعة في بايثون (ص 38):
              </div>
              <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 10.6, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.35 }}>
                Text: str | Numeric: int, float, complex | Sequence: list, tuple, range | Mapping: dict | Set: set, frozenset | Bool: bool | Binary: bytes
              </div>
            </SurfaceCard>
          </CueMotionBox>
        )}

        {immState.isEntered && (
          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 8 }}>
            {compareCols.map((col, idx) => (
              <div key={idx} style={{ minWidth: 0 }}>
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
                        boxShadow: col.st.isActive ? `0 8px 18px -6px ${col.accent}35` : undefined,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                        <span style={{ fontFamily: FONT_AR, fontSize: 13, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{col.title}</span>
                        <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 10.2, padding: "2px 7px" }} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        {col.items.map((item, j) => (
                          <div
                            key={j}
                            style={{
                              fontFamily: FONT_AR,
                              fontSize: 11,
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

        <div style={{ position: "relative", flex: 1, minHeight: 195 }}>
          <Scene01Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 02: STRINGS & POSITIVE / NEGATIVE INDEXING
// =========================================================================
const Scene02StringsIndexing = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene2.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const indexState = getCueElementState(frame, fps, duration, cues.indexCard, { distance: 14, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const letterStates = getGroupCueStates(frame, fps, duration, cues.letters, {
    dimOpacity: 0.55,
    activeScale: 1.07,
    distance: 8,
    exitFrames: 11,
  });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const letters = [
    { ch: "p", pos: "0", neg: "-6", col: "#4F46E5" },
    { ch: "y", pos: "1", neg: "-5", col: "#0284C7" },
    { ch: "t", pos: "2", neg: "-4", col: "#059669" },
    { ch: "h", pos: "3", neg: "-3", col: "#D97706" },
    { ch: "o", pos: "4", neg: "-2", col: "#7C3AED" },
    { ch: "n", pos: "5", neg: "-1", col: "#DC2626" },
  ];

  const strCode = [
    [{ t: "x", c: S.param }, { t: " = ", c: S.plain }, { t: "\"python\"", c: S.string }, { t: "   # 'python' / \"\"\"multi-line\"\"\"", c: S.comment }],
    [{ t: "print", c: S.func, b: true }, { t: "(x[", c: S.plain }, { t: "0", c: S.string }, { t: "], x[", c: S.plain }, { t: "-1", c: S.string }, { t: "])", c: S.plain }, { t: "  # -> p  n", c: S.comment }],
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="النصوص والفهرسة (Index)"
      sceneNum={2}
      from={from}
      duration={duration}
      audioFile="audio/scene2.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerPencil.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.indexCard.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="ص 39 · الفهرسة الموجبة والعكسية السالبة"
              title={
                <>
                  تمثيل النصوص ومواقع الأحرف (<Ltr accent="#4F46E5">Index</Ltr>)
                </>
              }
              subtitle="من اليسار نبدأ بالصفر (0..5)، ومن اليمين نبدأ بسالب واحد (-1..-6)."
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="string_index.py"
              languageBadge="IDLE"
              lines={strCode}
              charsPerFrame={1.6}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#4F46E5"
              fontSize={12}
            />
          </CueMotionBox>
        )}

        {indexState.isEntered && (
          <CueMotionBox state={indexState}>
            <HeroStage accent="#4F46E5" bgTint="#FFFFFF" padding="7px 10px" breatheAmplitude={0}>
              <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6, textAlign: "center", fontFamily: FONT_MONO }}>
                {letters.map((it, idx) => {
                  const st = letterStates[idx];
                  const hi = st && st.isActive;
                  return (
                    <CueMotionBox key={it.pos} state={st}>
                      <div
                        style={{
                          border: `2px solid ${hi ? it.col : `${it.col}55`}`,
                          borderRadius: 10,
                          padding: "4px 3px",
                          backgroundColor: hi ? `${it.col}22` : `${it.col}0D`,
                          boxShadow: hi ? `0 8px 16px -6px ${it.col}44` : undefined,
                        }}
                      >
                        <div style={{ fontSize: 19, fontWeight: 900, color: it.col }}>{it.ch}</div>
                        <div style={{ fontSize: 11, fontWeight: 800, color: "#059669" }}>{it.pos}</div>
                        <div style={{ fontSize: 11, fontWeight: 800, color: "#DC2626" }}>{it.neg}</div>
                      </div>
                    </CueMotionBox>
                  );
                })}
              </div>
            </HeroStage>
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 190 }}>
          <Scene02Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 03: STRING SLICING (START INCLUDED, END EXCLUDED)
// =========================================================================
const Scene03Slicing = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene3.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const outState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 14, exitFrames: 11 });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const sliceCode = [
    [{ t: "x", c: S.param }, { t: " = ", c: S.plain }, { t: "\"python\"", c: S.string }],
    [{ t: "print", c: S.func, b: true }, { t: "(x[2:5])", c: S.plain }, { t: "           # indexes 2, 3, 4", c: S.comment }],
    [{ t: "print", c: S.func, b: true }, { t: "(x[:3])", c: S.plain }, { t: "            # indexes 0, 1, 2", c: S.comment }],
    [{ t: "print", c: S.func, b: true }, { t: "(x[-2:])", c: S.plain }, { t: "           # from -2 to end", c: S.comment }],
    [{ t: "print", c: S.func, b: true }, { t: "(x[:-2] + x[-2:])", c: S.plain }, { t: "  # full string", c: S.comment }],
  ];
  const sliceOut = [
    { t: "x[2:5] -> tho   |   x[:3] -> pyt", c: "#34D399", b: true },
    { t: "x[-2:] -> on    |   x[:-2] + x[-2:] -> python", c: "#38BDF8", b: true },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="اقتطاع النصوص (Slicing)"
      sceneNum={3}
      from={from}
      duration={duration}
      audioFile="audio/scene3.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerScissors.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.outputPanel.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="ص 40 · قاعدة البداية مشمولة والنهاية غير مشمولة"
              title={
                <>
                  اقتطاع أجزاء النص عبر <Ltr accent="#0284C7">[start:end]</Ltr>
                </>
              }
              subtitle="القاعدة الذهبية في الامتحان: يدخل start ولا يدخل end أبداً."
            />
          </div>
          <AnimatedSticker
            name="scissors"
            size={46}
            delay={secToFrame(cues.stickerScissors.enterSec, fps)}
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
              filename="slicing_demo.py"
              languageBadge="PYTHON 3"
              lines={sliceCode}
              charsPerFrame={1.7}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#0284C7"
              fontSize={11.8}
            />
          </CueMotionBox>
        )}

        {outState.isEntered && (
          <CueMotionBox state={outState}>
            <LiveOutputPanel
              title="IDLE SHELL OUTPUT"
              badge=">>>"
              accent="#059669"
              rows={sliceOut}
              startFrame={secToFrame(cues.outputPanel.enterSec, fps)}
              revealIntervalFrames={16}
            />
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
// SCENE 04: NUMBERS & 7 ARITHMETIC OPERATIONS
// =========================================================================
const Scene04NumbersOps = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene4.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const typesState = getCueElementState(frame, fps, duration, cues.typesRow, { distance: 14, exitFrames: 11 });
  const typeStates = getGroupCueStates(frame, fps, duration, cues.types, {
    dimOpacity: 0.48,
    activeScale: 1.03,
    distance: 10,
    exitFrames: 11,
  });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const outState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 14, exitFrames: 11 });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const numTypes = [
    { name: "int", desc: "أعداد صحيحة: 2, -5", col: "#4F46E5", bg: "#EEF2FF" },
    { name: "float", desc: "أعداد عشرية: 20.65", col: "#0284C7", bg: "#E0F2FE" },
    { name: "complex", desc: "مركبة بـ j: 85 + 25j", col: "#7C3AED", bg: "#EDE9FE" },
  ];

  const numCode = [
    [{ t: "a", c: S.param }, { t: " = 2;  ", c: S.plain }, { t: "b", c: S.param }, { t: " = 20.65;  ", c: S.plain }, { t: "c", c: S.param }, { t: " = 85 + 25j", c: S.plain }],
    [{ t: "print", c: S.func, b: true }, { t: "(10 / 5)", c: S.plain }, { t: "    # / always returns float!", c: S.comment }],
    [{ t: "print", c: S.func, b: true }, { t: "(17 % 3)", c: S.plain }, { t: "    # Modulo remainder", c: S.comment }],
    [{ t: "print", c: S.func, b: true }, { t: "(2 ** 2)", c: S.plain }, { t: "    # Power (exponent)", c: S.comment }],
    [{ t: "print", c: S.func, b: true }, { t: "(\"*\" * 10)", c: S.plain }, { t: " # String repetition", c: S.comment }],
  ];
  const numOut = [
    { t: "10/5 -> 2.0 (float!)   |   17%3 -> 2   |   2**2 -> 4", c: "#34D399", b: true },
    { t: "\"*\" * 10 -> **********", c: "#A78BFA" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="الأنواع الرقمية والحساب"
      sceneNum={4}
      from={from}
      duration={duration}
      audioFile="audio/scene4.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerAbacus.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.outputPanel.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="ص 41 · int & float & complex"
              title="الأنواع الرقمية الثلاثة والعمليات الحسابية"
              subtitle="القسمة / تعطي float دائماً في بايثون 3، و % لباقي القسمة، و ** للأس."
            />
          </div>
          <AnimatedSticker
            name="bar_chart"
            size={46}
            delay={secToFrame(cues.stickerAbacus.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {typesState.isEntered && (
          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 6, fontFamily: FONT_AR }}>
            {numTypes.map((tp, idx) => {
              const st = typeStates[idx];
              const hi = st && st.isActive;
              return (
                <CueMotionBox key={tp.name} state={st} style={{ minWidth: 0 }}>
                  <SurfaceCard
                    padding="5px 8px"
                    borderAccent={hi ? tp.col : `${tp.col}44`}
                    bg={hi ? tp.bg : "#FFFFFF"}
                    style={{ textAlign: "center" }}
                  >
                    <div style={{ fontSize: 13, fontWeight: 900 }}><Ltr accent={tp.col}>{tp.name}</Ltr></div>
                    <div style={{ fontSize: 10.6, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{tp.desc}</div>
                  </SurfaceCard>
                </CueMotionBox>
              );
            })}
          </div>
        )}

        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="numbers_ops.py"
              languageBadge="PYTHON 3"
              lines={numCode}
              charsPerFrame={1.7}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#4F46E5"
              fontSize={11.6}
            />
          </CueMotionBox>
        )}

        {outState.isEntered && (
          <CueMotionBox state={outState}>
            <LiveOutputPanel
              title="OUTPUT"
              badge="CALC"
              accent="#059669"
              rows={numOut}
              startFrame={secToFrame(cues.outputPanel.enterSec, fps)}
              revealIntervalFrames={16}
            />
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 155 }}>
          <Scene04Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 05: TYPE CASTING, COMPLEX RULE, ERRATA & RANDOM
// =========================================================================
const Scene05CastingAndRandom = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene5.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const rightState = getCueElementState(frame, fps, duration, cues.rightCard, { distance: 14, exitFrames: 11 });
  const wrongState = getCueElementState(frame, fps, duration, cues.wrongCard, { distance: 14, exitFrames: 11 });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const castCode = [
    [{ t: "print", c: S.func, b: true }, { t: "(", c: S.plain }, { t: "int", c: S.func }, { t: "(\"5\"), ", c: S.string }, { t: "int", c: S.func }, { t: "(5.9))", c: S.plain }, { t: "  # -> 5  5 (no rounding)", c: S.comment }],
    [{ t: "import ", c: S.keyword, b: true }, { t: "random", c: S.plain }],
    [{ t: "print", c: S.func, b: true }, { t: "(random.", c: S.plain }, { t: "randrange", c: S.func }, { t: "(1, 10))", c: S.plain }, { t: " # 1..9 (10 excluded)", c: S.comment }],
  ];

  const compareCols = [
    {
      st: rightState,
      badge: "التصحيح والقاعدة ✓",
      title: "الصيغة القياسية",
      accent: "#059669",
      bg: "#ECFDF5",
      items: [
        <>استخدم النقطة العشرية: <Ltr accent="#059669">int(5.9) -&gt; 5</Ltr>.</>,
        <><Ltr accent="#059669">random.randrange(1, 10)</Ltr> من 1 إلى 9 فقط.</>,
      ],
    },
    {
      st: wrongState,
      badge: "أخطاء شائعة ✗",
      title: "احذر في الاختبار",
      accent: "#DC2626",
      bg: "#FEF2F2",
      items: [
        <><Ltr accent="#DC2626">(5,9)</Ltr> بفاصلة = tuple، و <Ltr accent="#DC2626">int(5-9)</Ltr> = -4!</>,
        <>تحويل <Ltr accent="#DC2626">complex</Ltr> إلى int/float يطلق TypeError.</>,
      ],
    },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="التحويل والرقم العشوائي"
      sceneNum={5}
      from={from}
      duration={duration}
      audioFile="audio/scene5.wav"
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
              badge="ص 42 + محاضرة د. هيثم + تصويب سكشن 2"
              title={
                <>
                  دوال التحويل وقاعدة <Ltr accent="#DC2626">complex</Ltr> وتوليد العشوائي
                </>
              }
              subtitle="انتبه لأخطاء الورقة اليدوية ولحذف الكسر بدون تقريب في int()."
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
              filename="casting_random.py"
              languageBadge="VERIFIED"
              lines={castCode}
              charsPerFrame={1.7}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#0284C7"
              fontSize={11.8}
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
                          <div key={j} style={{ fontFamily: FONT_AR, fontSize: 11, fontWeight: 700, color: LIGHT_THEME.textSecondary, background: "#FFFFFF", border: `1px solid ${col.accent}33`, borderRadius: 7, padding: "3px 6px", lineHeight: 1.28 }}>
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
          <Scene05Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 06: BOOLEANS & THE 7 FALSE VALUES
// =========================================================================
const Scene06Booleans = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene6.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const trueState = getCueElementState(frame, fps, duration, cues.trueCard, { distance: 14, exitFrames: 11 });
  const falseState = getCueElementState(frame, fps, duration, cues.falseCard, { distance: 14, exitFrames: 11 });
  const caseStates = getGroupCueStates(frame, fps, duration, cues.falseCases, {
    dimOpacity: 0.48,
    activeScale: 1.03,
    distance: 10,
    exitFrames: 11,
  });

  const falseCases = [
    { num: "1", col: "#DC2626", label: <>القوس الدائري الفارغ <Ltr accent="#DC2626">{"()"}</Ltr></> },
    { num: "2–3", col: "#D97706", label: <>القائمة <Ltr accent="#DC2626">{"[]"}</Ltr> والقاموس <Ltr accent="#DC2626">{"{}"}</Ltr></> },
    { num: "4–5", col: "#7C3AED", label: <>الرقم <Ltr accent="#DC2626">0</Ltr> والنص الفارغ <Ltr accent="#DC2626">{"\"\""}</Ltr></> },
    { num: "6–7", col: "#B91C1C", label: <>القيمة <Ltr accent="#DC2626">False</Ltr> و <Ltr accent="#DC2626">None</Ltr></> },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="القيم المنطقية (bool)"
      sceneNum={6}
      from={from}
      duration={duration}
      audioFile="audio/scene6.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerScale.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.trueCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="warning" at={secToFrame(cues.falseCard.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="ص 43 · True vs False"
              title={
                <>
                  دالة التقييم <Ltr accent="#4F46E5">bool()</Ltr> والحالات السبع لـ <Ltr accent="#DC2626">False</Ltr>
                </>
              }
              subtitle="كل قيمة غير فارغة أو غير صفرية تعطي True، ما عدا 7 حالات قياسية تحفظ جيداً."
            />
          </div>
          <AnimatedSticker
            name="balance_scale"
            size={46}
            delay={secToFrame(cues.stickerScale.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {trueState.isEntered && (
          <CueMotionBox state={trueState}>
            <SurfaceCard borderAccent="#05966966" bg="#ECFDF5" padding="6px 10px" style={{ direction: "rtl", display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: FONT_AR }}>
              <span style={{ fontSize: 12.2, fontWeight: 900, color: "#065F46" }}>قيم تعطي True ✓</span>
              <span dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.4, fontWeight: 800, color: "#059669" }}>
                10 &gt; 9 -&gt; True | bool("python") -&gt; True | bool(15) -&gt; True
              </span>
            </SurfaceCard>
          </CueMotionBox>
        )}

        {falseState.isEntered && (
          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 6, fontFamily: FONT_AR }}>
            {falseCases.map((fc, idx) => {
              const st = caseStates[idx];
              const hi = st && st.isActive;
              return (
                <CueMotionBox key={fc.num} state={st} style={{ minWidth: 0 }}>
                  <SurfaceCard padding="6px 9px" borderAccent={hi ? fc.col : `${fc.col}44`} bg={hi ? "#FEE2E2" : "#FFFFFF"} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <span dir="ltr" style={{ padding: "2px 6px", borderRadius: 6, background: hi ? fc.col : `${fc.col}22`, color: hi ? "#FFFFFF" : fc.col, fontFamily: FONT_MONO, fontWeight: 900, fontSize: 10.5, flexShrink: 0 }}>
                      {fc.num}
                    </span>
                    <span style={{ flex: 1, minWidth: 0, fontSize: 11.4, fontWeight: hi ? 900 : 700, color: LIGHT_THEME.textPrimary }}>{fc.label}</span>
                  </SurfaceCard>
                </CueMotionBox>
              );
            })}
          </div>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 195 }}>
          <Scene06Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 07: LIST VS TUPLE
// =========================================================================
const Scene07ListVsTuple = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene7.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const outState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 14, exitFrames: 11 });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const listCode = [
    [{ t: "mylist", c: S.param }, { t: " = [", c: S.plain }, { t: "\"Python\"", c: S.string }, { t: ", ", c: S.plain }, { t: "\"Java\"", c: S.string }, { t: ", ", c: S.plain }, { t: "\"C++\"", c: S.string }, { t: "]", c: S.plain }],
    [{ t: "mylist[2]", c: S.param }, { t: " = ", c: S.plain }, { t: "\"SQL\"", c: S.string }, { t: "         # Mutable! Replace index 2", c: S.comment }],
    [{ t: "mylist.", c: S.plain }, { t: "append", c: S.func }, { t: "(", c: S.plain }, { t: "\"C#\"", c: S.string }, { t: "); mylist.", c: S.plain }, { t: "insert", c: S.func }, { t: "(1, ", c: S.plain }, { t: "\"Go\"", c: S.string }, { t: ")", c: S.plain }],
    [{ t: "mytuple", c: S.param }, { t: " = (", c: S.plain }, { t: "10", c: S.string }, { t: ", ", c: S.plain }, { t: "20", c: S.string }, { t: ", ", c: S.plain }, { t: "30", c: S.string }, { t: ")", c: S.plain }, { t: "     # Immutable! No edit/append", c: S.comment }],
  ];
  const listOut = [
    { t: "['Python', 'Go', 'Java', 'SQL', 'C#']  len=5", c: "#34D399", b: true },
    { t: "mytuple[0] -> 10   (TypeError if modified)", c: "#38BDF8" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="القائمة [] والصف ()"
      sceneNum={7}
      from={from}
      duration={duration}
      audioFile="audio/scene7.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerChain.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.outputPanel.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="ص 44–45 + سكشن 1 (م. مريم طوسون)"
              title={
                <>
                  هياكل مرتبة ومفهرسة: <Ltr accent="#4F46E5">[]</Ltr> مرنة مقابل <Ltr accent="#0284C7">()</Ltr> ثابتة
                </>
              }
              subtitle="كلاهما يقبل الفهرسة والاقتطاع والتكرار، لكن list تتعدل و tuple لا تتعدل."
            />
          </div>
          <AnimatedSticker
            name="chains"
            size={46}
            delay={secToFrame(cues.stickerChain.enterSec, fps)}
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
              filename="list_tuple.py"
              languageBadge="VS CODE"
              lines={listCode}
              charsPerFrame={1.7}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#4F46E5"
              fontSize={11.8}
            />
          </CueMotionBox>
        )}

        {outState.isEntered && (
          <CueMotionBox state={outState}>
            <LiveOutputPanel
              title="OUTPUT"
              badge="LIST & TUPLE"
              accent="#059669"
              rows={listOut}
              startFrame={secToFrame(cues.outputPanel.enterSec, fps)}
              revealIntervalFrames={16}
            />
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 175 }}>
          <Scene07Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 08: 5 HELPER FUNCTIONS (LEN, MAX, MIN, SUM, SORTED)
// =========================================================================
const Scene08HelperFunctions = ({ from, duration }) => {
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

  const fnCode = [
    [{ t: "nums", c: S.param }, { t: " = [10, 50, 20]", c: S.plain }],
    [{ t: "print", c: S.func, b: true }, { t: "(", c: S.plain }, { t: "len", c: S.func }, { t: "(\"Good\"), ", c: S.string }, { t: "max", c: S.func }, { t: "(nums), ", c: S.plain }, { t: "min", c: S.func }, { t: "(nums))", c: S.plain }],
    [{ t: "print", c: S.func, b: true }, { t: "(", c: S.plain }, { t: "sum", c: S.func }, { t: "([2, 5, 3]), ", c: S.plain }, { t: "sorted", c: S.func }, { t: "(nums))", c: S.plain }],
  ];
  const fnOut = [
    { t: "4   50   10", c: "#34D399", b: true },
    { t: "10   [10, 20, 50]", c: "#38BDF8", b: true },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="الدوال المساعدة الخمس"
      sceneNum={8}
      from={from}
      duration={duration}
      audioFile="audio/scene8.wav"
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
              badge="ملخص سكشن 3 · 5 دوال أساسية للامتحان"
              title={
                <>
                  <Ltr accent="#4F46E5">len</Ltr> و <Ltr accent="#0284C7">max</Ltr> و <Ltr accent="#059669">min</Ltr> و <Ltr accent="#D97706">sum</Ltr> و <Ltr accent="#7C3AED">sorted</Ltr>
                </>
              }
              subtitle="دوال جاهزة سريعة على النصوص والقوائم — تكتب دائماً بحروف صغيرة."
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
              filename="helper_funcs.py"
              languageBadge="VERIFIED"
              lines={fnCode}
              charsPerFrame={1.6}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#0284C7"
              fontSize={12}
            />
          </CueMotionBox>
        )}

        {outState.isEntered && (
          <CueMotionBox state={outState}>
            <LiveOutputPanel
              title="OUTPUT"
              badge="5 FUNCS"
              accent="#059669"
              rows={fnOut}
              startFrame={secToFrame(cues.outputPanel.enterSec, fps)}
              revealIntervalFrames={16}
            />
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 190 }}>
          <Scene08Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 09: SETS (3 GOLDEN PROPERTIES & UNHASHABLE LIST ERROR)
// =========================================================================
const Scene09SetsIntro = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene9.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const validState = getCueElementState(frame, fps, duration, cues.validCard, { distance: 14, exitFrames: 11 });
  const invalidState = getCueElementState(frame, fps, duration, cues.invalidCard, { distance: 14, exitFrames: 11 });

  const compareCols = [
    {
      st: validState,
      badge: "مثال صحيح ✓",
      title: "عناصر ثابتة مقبولة",
      accent: "#059669",
      bg: "#ECFDF5",
      items: [
        <Ltr accent="#059669">{"s = {\"hello\", 604, (1, 2, 3)}"}</Ltr>,
        <Ltr accent="#059669">{"s = {1, 2, 5, 3, 2, 4, 3} -> len = 5"}</Ltr>,
        "تحذف العناصر المكررة تلقائياً.",
      ],
    },
    {
      st: invalidState,
      badge: "مثال خاطئ ✗",
      title: <>يسبب <Ltr accent="#DC2626">TypeError</Ltr> فوراً</>,
      accent: "#DC2626",
      bg: "#FEF2F2",
      items: [
        <Ltr accent="#DC2626">{"s = {[\"python\", \"c++\"], 604}"}</Ltr>,
        <Ltr accent="#DC2626">TypeError: unhashable type: 'list'</Ltr>,
        <><Ltr accent="#DC2626">s[0]</Ltr> يسبب TypeError (بلا فهرس).</>,
      ],
    },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="المجموعات (Sets)"
      sceneNum={9}
      from={from}
      duration={duration}
      audioFile="audio/scene9.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerStop.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.validCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="warning" at={secToFrame(cues.invalidCard.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="warning_pitfall"
              badge="ص 45–46 · 3 خصائص ذهبية تتكرر في الامتحان"
              title={
                <>
                  المجموعة <Ltr accent="#D97706">{"{}"}</Ltr> غير مرتبة وتمنع التكرار وترفض <Ltr accent="#DC2626">list</Ltr>
                </>
              }
              subtitle="لا يوجد فهرس index في المجموعة، ولا تقبل بداخلها إلا العناصر الثابتة (Immutable)."
            />
          </div>
          <AnimatedSticker
            name="stop_sign"
            size={46}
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
        {validState.isEntered && (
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
                        boxShadow: col.st.isActive ? `0 8px 18px -6px ${col.accent}34` : undefined,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                        <span style={{ fontFamily: FONT_AR, fontSize: 12.8, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{col.title}</span>
                        <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 10.2, padding: "2px 7px" }} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        {col.items.map((item, j) => (
                          <div key={j} style={{ fontFamily: FONT_AR, fontSize: 11, fontWeight: 700, color: LIGHT_THEME.textSecondary, background: "#FFFFFF", border: `1px solid ${col.accent}33`, borderRadius: 7, padding: "3.5px 6px", lineHeight: 1.3 }}>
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
          <Scene09Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 10: SET METHODS, POP() CORRECTION & FROZENSET
// =========================================================================
const Scene10SetMethodsFrozenset = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene10.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const leftState = getCueElementState(frame, fps, duration, cues.leftCard, { distance: 14, exitFrames: 11 });
  const rightState = getCueElementState(frame, fps, duration, cues.rightCard, { distance: 14, exitFrames: 11 });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const setCode = [
    [{ t: "s", c: S.param }, { t: " = {10, 20};  s.", c: S.plain }, { t: "add", c: S.func }, { t: "(30);  s.", c: S.plain }, { t: "update", c: S.func }, { t: "([40, 20])", c: S.plain }],
    [{ t: "s.", c: S.plain }, { t: "remove", c: S.func }, { t: "(20)", c: S.plain }, { t: "       # KeyError if missing", c: S.comment }],
    [{ t: "s.", c: S.plain }, { t: "pop", c: S.func }, { t: "()", c: S.plain }, { t: "             # Removes an ARBITRARY element!", c: S.comment }],
    [{ t: "s.", c: S.plain }, { t: "clear", c: S.func }, { t: "()", c: S.plain }, { t: "           # -> set()  |  del s -> NameError", c: S.comment }],
    [{ t: "fs", c: S.param }, { t: " = ", c: S.plain }, { t: "frozenset", c: S.func }, { t: "([1, 2])", c: S.plain }, { t: " # fs.remove(1) -> AttributeError", c: S.comment }],
  ];

  const compareCols = [
    {
      st: leftState,
      badge: "قواعد set الحرجة",
      title: <>تصويب <Ltr accent="#0284C7">pop()</Ltr></>,
      accent: "#0284C7",
      bg: "#F0F9FF",
      items: [
        "pop() تحذف عنصراً عشوائياً (ليست مرتبة).",
        <>clear() تفرغ لـ <Ltr accent="#0284C7">set()</Ltr>، و del تحذف المتغير.</>,
      ],
    },
    {
      st: rightState,
      badge: "مجموعة مجمدة",
      title: <Ltr accent="#DC2626">frozenset</Ltr>,
      accent: "#DC2626",
      bg: "#FEF2F2",
      items: [
        "ثابتة وتصلح كمفتاح للقاموس (لا add ولا remove).",
        <>محاولة الحذف تعطي <Ltr accent="#DC2626">AttributeError</Ltr>.</>,
      ],
    },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="أوامر set و frozenset"
      sceneNum={10}
      from={from}
      duration={duration}
      audioFile="audio/scene10.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerSnow.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.leftCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.rightCard.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="ص 46–48 · تصويب pop() والمجموعة المجمدة"
              title={
                <>
                  التعديل والحذف في <Ltr accent="#4F46E5">set</Ltr> والفرق عن <Ltr accent="#0284C7">frozenset</Ltr>
                </>
              }
              subtitle="frozenset نسخة ثابتة لا تقبل add أو remove وتصلح كمفتاح للقاموس."
            />
          </div>
          <AnimatedSticker
            name="snowflake"
            size={46}
            delay={secToFrame(cues.stickerSnow.enterSec, fps)}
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
              filename="set_frozenset.py"
              languageBadge="VERIFIED"
              lines={setCode}
              charsPerFrame={1.7}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#7C3AED"
              fontSize={11.5}
            />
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

        <div style={{ position: "relative", flex: 1, minHeight: 165 }}>
          <Scene10Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 11: DICTIONARIES ANATOMY (KEY: VALUE RULES)
// =========================================================================
const Scene11DictAnatomy = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene11.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const valuesState = getCueElementState(frame, fps, duration, cues.valuesCard, { distance: 14, exitFrames: 11 });
  const keysState = getCueElementState(frame, fps, duration, cues.keysCard, { distance: 14, exitFrames: 11 });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const dictCode = [
    [{ t: "cars", c: S.param }, { t: " = {", c: S.plain }, { t: "\"brand\"", c: S.string }, { t: ": ", c: S.plain }, { t: "\"BMW\"", c: S.string }, { t: ", ", c: S.plain }, { t: "\"year\"", c: S.string }, { t: ": ", c: S.plain }, { t: "\"1964\"", c: S.string }, { t: "}", c: S.plain }],
    [{ t: "print", c: S.func, b: true }, { t: "(", c: S.plain }, { t: "len", c: S.func }, { t: "(cars))", c: S.plain }, { t: "  # 2 (each key:value pair = 1 item)", c: S.comment }],
  ];

  const compareCols = [
    {
      st: valuesState,
      badge: "مرونة كاملة ✓",
      title: <>القيم <Ltr accent="#059669">Values</Ltr></>,
      accent: "#059669",
      bg: "#ECFDF5",
      items: [
        "يمكن أن تتكرر بحرية.",
        "تقبل أي نوع بيانات: أرقام، نصوص، قوائم، أو قواميس.",
      ],
    },
    {
      st: keysState,
      badge: "شروط صارمة",
      title: <>المفاتيح <Ltr accent="#DC2626">Keys</Ltr></>,
      accent: "#DC2626",
      bg: "#FEF2F2",
      items: [
        "فريدة لا تتكرر (Unique).",
        <>غير قابلة للتغيير (<Ltr accent="#DC2626">str, int, float, tuple, frozenset</Ltr>).</>,
      ],
    },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="القواميس (Dictionaries)"
      sceneNum={11}
      from={from}
      duration={duration}
      audioFile="audio/scene11.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerLocked.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.keysCard.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="ص 48–49 · أزواج key: value"
              title={
                <>
                  بنية القاموس <Ltr accent="#059669">dict</Ltr> وشروط المفاتيح والقيم
                </>
              }
              subtitle="يكتب بأقواس {} مع نقطتين :، ويُحسب كل زوج مفتاح:قيمة كعنصر واحد."
            />
          </div>
          <AnimatedSticker
            name="locked"
            size={46}
            delay={secToFrame(cues.stickerLocked.enterSec, fps)}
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
              filename="dict_intro.py"
              languageBadge="PYTHON 3"
              lines={dictCode}
              charsPerFrame={1.6}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#059669"
              fontSize={12}
            />
          </CueMotionBox>
        )}

        {valuesState.isEntered && (
          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 8 }}>
            {compareCols.map((col, idx) => (
              <div key={idx} style={{ minWidth: 0 }}>
                {col.st.isEntered && (
                  <CueMotionBox state={col.st} style={{ height: "100%" }}>
                    <SurfaceCard padding="7px 9px" borderAccent={col.st.isActive ? col.accent : `${col.accent}55`} bg={col.bg} style={{ direction: "rtl", height: "100%", boxSizing: "border-box" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                        <span style={{ fontFamily: FONT_AR, fontSize: 12.8, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{col.title}</span>
                        <CalmBadge label={col.badge} accent={col.accent} bg="#FFFFFF" style={{ fontSize: 10.2, padding: "2px 7px" }} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        {col.items.map((item, j) => (
                          <div key={j} style={{ fontFamily: FONT_AR, fontSize: 11, fontWeight: 700, color: LIGHT_THEME.textSecondary, background: "#FFFFFF", border: `1px solid ${col.accent}33`, borderRadius: 7, padding: "3.5px 6px", lineHeight: 1.3 }}>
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

        <div style={{ position: "relative", flex: 1, minHeight: 195 }}>
          <Scene11Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 12: DICT OPERATIONS (GET, UPDATE, POP, POPITEM, IN)
// =========================================================================
const Scene12DictOps = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene12.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const outState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 14, exitFrames: 11 });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const opsCode = [
    [{ t: "nums", c: S.param }, { t: " = {1: ", c: S.plain }, { t: "\"one\"", c: S.string }, { t: ", 2: ", c: S.plain }, { t: "\"two\"", c: S.string }, { t: ", 3: ", c: S.plain }, { t: "\"three\"", c: S.string }, { t: "}", c: S.plain }],
    [{ t: "nums[1]", c: S.param }, { t: " = ", c: S.plain }, { t: "\"ten\"", c: S.string }, { t: "             # Update value of key 1", c: S.comment }],
    [{ t: "print", c: S.func, b: true }, { t: "(\"one\" ", c: S.string }, { t: "in", c: S.keyword, b: true }, { t: " nums, 1 ", c: S.plain }, { t: "in", c: S.keyword, b: true }, { t: " nums, nums.", c: S.plain }, { t: "get", c: S.func }, { t: "(2))", c: S.plain }],
    [{ t: "nums.", c: S.plain }, { t: "pop", c: S.func }, { t: "(2); nums.", c: S.plain }, { t: "popitem", c: S.func }, { t: "(); nums.", c: S.plain }, { t: "clear", c: S.func }, { t: "()", c: S.plain }],
  ];
  const opsOut = [
    { t: "False   True   two", c: "#34D399", b: true },
    { t: "# 'in' checks KEYS only, NEVER values!", c: "#FBBF24" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="عمليات القاموس و in"
      sceneNum={12}
      from={from}
      duration={duration}
      audioFile="audio/scene12.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerKey.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.outputPanel.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="ص 49–51 · القراءة والتحديث والحذف"
              title={
                <>
                  <Ltr accent="#4F46E5">get()</Ltr> و <Ltr accent="#0284C7">keys()</Ltr> و <Ltr accent="#059669">values()</Ltr> و <Ltr accent="#D97706">pop()</Ltr> و <Ltr accent="#7C3AED">popitem()</Ltr>
                </>
              }
              subtitle="قاعدة الامتحان الذهبية: المعامل in يفحص المفاتيح فقط ولا يبحث في القيم."
            />
          </div>
          <AnimatedSticker
            name="magnifying_glass"
            size={46}
            delay={secToFrame(cues.stickerKey.enterSec, fps)}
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
              filename="dict_ops.py"
              languageBadge="VERIFIED"
              lines={opsCode}
              charsPerFrame={1.7}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#4F46E5"
              fontSize={11.8}
            />
          </CueMotionBox>
        )}

        {outState.isEntered && (
          <CueMotionBox state={outState}>
            <LiveOutputPanel
              title="OUTPUT"
              badge="DICT OPS"
              accent="#059669"
              rows={opsOut}
              startFrame={secToFrame(cues.outputPanel.enterSec, fps)}
              revealIntervalFrames={16}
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
// SCENE 13: NESTED DICTIONARIES & DICT() CONSTRUCTOR
// =========================================================================
const Scene13NestedDict = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene13.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const codeState = getCueElementState(frame, fps, duration, cues.codePanel, { distance: 14, exitFrames: 11 });
  const outState = getCueElementState(frame, fps, duration, cues.outputPanel, { distance: 14, exitFrames: 11 });

  const activeLine = cues.activeLines.reduce((acc, ln, idx) => {
    const s = getHighlightStrength(frame, fps, ln.highlights, 5);
    return s > 0.3 ? idx : acc;
  }, 0);

  const nestedCode = [
    [{ t: "# Way 2: Separate sub-dicts combined into one dict", c: S.comment }],
    [{ t: "intnum", c: S.param }, { t: " = {", c: S.plain }, { t: "\"a\"", c: S.string }, { t: ": 1};  ", c: S.plain }, { t: "floatnum", c: S.param }, { t: " = {", c: S.plain }, { t: "\"b\"", c: S.string }, { t: ": 2.5}", c: S.plain }],
    [{ t: "nums", c: S.param }, { t: " = {", c: S.plain }, { t: "\"int\"", c: S.string }, { t: ": intnum, ", c: S.plain }, { t: "\"float\"", c: S.string }, { t: ": floatnum}", c: S.plain }],
    [{ t: "# dict() constructor: no quotes on keys, use =", c: S.comment }],
    [{ t: "student", c: S.param }, { t: " = ", c: S.plain }, { t: "dict", c: S.func, b: true }, { t: "(name=", c: S.plain }, { t: "\"ahmed\"", c: S.string }, { t: ", age=", c: S.plain }, { t: "\"25\"", c: S.string }, { t: ")", c: S.plain }],
  ];
  const nestedOut = [
    { t: "{'name': 'ahmed', 'age': '25'}", c: "#34D399", b: true },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="القواميس المتداخلة"
      sceneNum={13}
      from={from}
      duration={duration}
      audioFile="audio/scene13.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerPackage.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codePanel.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.outputPanel.enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="ص 52–53 · آخر صفحتين بالفصل الخامس"
              title={
                <>
                  طريقتا القاموس المتداخل وباني <Ltr accent="#4F46E5">dict()</Ltr>
                </>
              }
              subtitle="في dict() نحذف التنصيص حول المفاتيح النصية ونستبدل النقطتين بعلامة =."
            />
          </div>
          <AnimatedSticker
            name="package_box"
            size={46}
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
        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="nested_dict.py"
              languageBadge="PYTHON 3"
              lines={nestedCode}
              charsPerFrame={1.7}
              startFrame={secToFrame(cues.codePanel.enterSec, fps)}
              activeLine={activeLine}
              accent="#0284C7"
              fontSize={11.6}
            />
          </CueMotionBox>
        )}

        {outState.isEntered && (
          <CueMotionBox state={outState}>
            <LiveOutputPanel
              title="dict() OUTPUT"
              badge="OK"
              accent="#059669"
              rows={nestedOut}
              startFrame={secToFrame(cues.outputPanel.enterSec, fps)}
              revealIntervalFrames={14}
            />
          </CueMotionBox>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 175 }}>
          <Scene13Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 14: GOLDEN 5-STRUCTURE COMPARISON BOARD
// =========================================================================
const Scene14GoldenCompare = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene14.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const boardState = getCueElementState(frame, fps, duration, cues.boardCard, { distance: 14, exitFrames: 11 });
  const rowStates = getGroupCueStates(frame, fps, duration, cues.rows, {
    dimOpacity: 0.45,
    activeScale: 1.02,
    distance: 10,
    exitFrames: 11,
  });

  const rows = [
    { name: "list []", desc: "مرتب · مفهرس · قابل للتغيير · يقبل التكرار · append/insert", col: "#4F46E5" },
    { name: "tuple ()", desc: "مرتب · مفهرس · غير قابل للتغيير · يقبل التكرار · ثابت", col: "#0284C7" },
    { name: "set {}", desc: "غير مرتب · بلا فهرس · قابل للتغيير · يمنع التكرار · يرفض list", col: "#059669" },
    { name: "frozenset", desc: "غير مرتب · بلا فهرس · مجمد لا يقبل add/remove · يصلح كمفتاح", col: "#D97706" },
    { name: "dict {k:v}", desc: "أزواج مفتاح:قيمة · مفاتيح فريدة ثابتة · قيم مرنة · قابل للتعديل", col: "#7C3AED" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="لوحة المقارنة الذهبية"
      sceneNum={14}
      from={from}
      duration={duration}
      audioFile="audio/scene14.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerSparkles.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.boardCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.rows[4].enterSec, fps)} leadFrames={2} volume={0.15} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="ملخص الفاينال · مقارنة شاملة في لوحة واحدة"
              title={
                <>
                  الفروق الحاسمة بين <Ltr accent="#4F46E5">list</Ltr> و <Ltr accent="#0284C7">tuple</Ltr> و <Ltr accent="#059669">set</Ltr> و <Ltr accent="#D97706">frozenset</Ltr> و <Ltr accent="#7C3AED">dict</Ltr>
                </>
              }
              subtitle="احفظ هذه الصفات الخمس لتحل أي سؤال مقارنة أو اكتشاف خطأ في ثوانٍ."
            />
          </div>
          <AnimatedSticker
            name="sparkles"
            size={46}
            delay={secToFrame(cues.stickerSparkles.enterSec, fps)}
            exitFrame={Math.max(20, duration - 13)}
            exitDuration={10}
            loop={false}
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>
      </CueMotionBox>

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        {boardState.isEntered && (
          <div style={{ display: "flex", flexDirection: "column", gap: 4.5 }}>
            {rows.map((r, idx) => {
              const st = rowStates[idx];
              const active = st && st.isActive;
              return (
                <CueMotionBox key={r.name} state={st}>
                  <SurfaceCard
                    padding="5px 10px"
                    borderAccent={active ? r.col : `${r.col}44`}
                    bg={active ? `${r.col}14` : "#FFFFFF"}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 10,
                      fontFamily: FONT_AR,
                      boxShadow: active ? `0 8px 16px -6px ${r.col}38` : undefined,
                    }}
                  >
                    <span style={{ fontSize: 11.4, fontWeight: active ? 900 : 700, color: LIGHT_THEME.textPrimary }}>{r.desc}</span>
                    <Ltr accent={r.col}>{r.name}</Ltr>
                  </SurfaceCard>
                </CueMotionBox>
              );
            })}
          </div>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 165 }}>
          <Scene14Beats frame={frame} fps={fps} beats={cues.beats} endSec={duration / fps - 0.15} />
        </div>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 15: RECAP & ROADMAP TO VIDEO 05 + QUIZ BANK
// =========================================================================
const Scene15RecapAndNext = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene15.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, { distance: 16, exitFrames: 11 });
  const roadState = getCueElementState(frame, fps, duration, cues.roadmapCard, { distance: 14, exitFrames: 11 });
  const nodeStates = getGroupCueStates(frame, fps, duration, cues.nodes, {
    dimOpacity: 0.48,
    activeScale: 1.04,
    distance: 10,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.quizCallout, { distance: 12, exitFrames: 10 });

  const roadmap = [
    { icon: "1️⃣", title: "الأساسيات", sub: "Video 01 ✓", color: "#059669" },
    { icon: "2️⃣", title: "الخوارزميات", sub: "Video 02 ✓", color: "#059669" },
    { icon: "3️⃣", title: "مقدمة بايثون", sub: "Video 03 ✓", color: "#059669" },
    { icon: "4️⃣", title: "هياكل البيانات", sub: "Video 04 ✓", color: "#4F46E5" },
    { icon: "5️⃣", title: "الشروط والمشاريع", sub: "Next: Video 05", color: "#D97706" },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="ختام الفصل 5 والتمهيد"
      sceneNum={15}
      from={from}
      duration={duration}
      audioFile="audio/scene15.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerCap.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.roadmapCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.quizCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="اكتمل الفصل الخامس 100%"
              title="من هياكل البيانات إلى التطبيق العملي في الفيديو 05"
              subtitle="في الفيديو الخامس والأخير: الشروط والحلقات والدوال وشيتات السكاشن ومشاريع Tkinter."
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
        {roadState.isEntered && (
          <CueMotionBox state={roadState}>
            <HeroStage accent="#4F46E5" bgTint="#FFFFFF" padding="6px 8px" breatheAmplitude={0}>
              <PipelineNodesDiagram nodes={roadmap} nodeStates={nodeStates} accent="#4F46E5" />
            </HeroStage>
          </CueMotionBox>
        )}

        <CueCalloutBanner
          state={calloutState}
          icon="🎯"
          title="استعد الآن لبنك الأسئلة التفاعلي للفصل الخامس (14 سؤالاً · مؤقت 4 ثوانٍ)"
          pill={<Ltr accent="#7C3AED">Quiz Time</Ltr>}
          accent="#7C3AED"
          bg="#F5F3FF"
        />

        <div style={{ position: "relative", flex: 1, minHeight: 185 }}>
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
    q: <>صح أم خطأ: الأنواع غير القابلة للتغيير (<Ltr accent="#4F46E5">Immutable</Ltr>) مثل <Ltr accent="#0284C7">int</Ltr> و <Ltr accent="#0284C7">str</Ltr> تعني عدم القدرة على تغيير قيمة المتغير نهائياً.</>,
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: "يمكن إسناد قيمة جديدة، لكن بايثون ينشئ مكاناً جديداً بالذاكرة بنفس الاسم القديم.",
  },
  {
    id: 2,
    q: <>صح أم خطأ: يمكن تحويل العدد المركب <Ltr accent="#4F46E5">{"4 + 6j"}</Ltr> إلى عدد صحيح باستخدام <Ltr accent="#0284C7">int()</Ltr>.</>,
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: "يرفض بايثون تحويل complex إلى int أو float ويطلق TypeError.",
  },
  {
    id: 3,
    q: <>صح أم خطأ: تضمين قائمة <Ltr accent="#059669">list</Ltr> داخل مجموعة <Ltr accent="#4F46E5">set</Ltr> ينفذ بنجاح ويحذف التكرار فقط.</>,
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: "القوائم قابلة للتغيير (Unhashable)، فتطلق TypeError: unhashable type: 'list'.",
  },
  {
    id: 4,
    q: <>صح أم خطأ: اختبار العضوية <Ltr accent="#4F46E5">in</Ltr> في القاموس (<Ltr accent="#059669">dict</Ltr>) يفحص القيم (<Ltr accent="#0284C7">Values</Ltr>) أولاً.</>,
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: "المعامل in في القاموس يبحث في المفاتيح (Keys) فقط ولا يبحث في القيم.",
  },
  {
    id: 5,
    q: <>صح أم خطأ: في <Ltr accent="#4F46E5">random.randrange(1, 10)</Ltr> يدخل الرقم 10 ضمن الأرقام العشوائية.</>,
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: "النهاية 10 غير مشمولة، فتولد الدالة أرقاماً صحيحة من 1 إلى 9 فقط.",
  },
  {
    id: 6,
    q: <>أي من العبارات التالية تعيد <Ltr accent="#059669">True</Ltr> عند تمريرها لدالة <Ltr accent="#4F46E5">bool()</Ltr>؟</>,
    opts: [
      { k: "أ", t: <Ltr accent="#4F46E5">bool([])</Ltr> },
      { k: "ب", t: <Ltr accent="#4F46E5">bool(0)</Ltr> },
      { k: "ج", t: <Ltr accent="#059669">bool("python")</Ltr> },
      { k: "د", t: <Ltr accent="#4F46E5">bool(None)</Ltr> },
    ],
    correct: 2,
    takeaway: "كل من [] و 0 و None من حالات False السبع، أما النص غير الفارغ فيعطي True.",
  },
  {
    id: 7,
    q: <>ما نوع الخطأ عند محاولة استدعاء <Ltr accent="#DC2626">{"x.remove(\"c++\")"}</Ltr> على كائن <Ltr accent="#D97706">frozenset</Ltr>؟</>,
    opts: [
      { k: "أ", t: <Ltr accent="#4F46E5">NameError</Ltr> },
      { k: "ب", t: <Ltr accent="#DC2626">AttributeError</Ltr> },
      { k: "ج", t: <Ltr accent="#4F46E5">ZeroDivisionError</Ltr> },
      { k: "د", t: <Ltr accent="#4F46E5">IndexError</Ltr> },
    ],
    correct: 1,
    takeaway: "frozenset مجموعة مجمدة ثابتة لا تمتلك دالة remove أو add.",
  },
  {
    id: 8,
    q: <>ما الفرق الصحيح بين <Ltr accent="#0284C7">x.clear()</Ltr> وأمر <Ltr accent="#DC2626">del x</Ltr> على مجموعة أو قاموس؟</>,
    opts: [
      { k: "أ", t: "كلاهما يبقي x فارغاً" },
      { k: "ب", t: "clear() تفرغ العناصر وتبقي المتغير، بينما del يحذف المتغير من الذاكرة" },
      { k: "ج", t: "del x يحذف أول عنصر فقط" },
      { k: "د", t: "لا يوجد فرق بينهما" },
    ],
    correct: 1,
    takeaway: "الطباعة بعد del x تسبب NameError: name 'x' is not defined.",
  },
  {
    id: 9,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"x = \"python\""}</Ltr> ثم <Ltr accent="#0284C7">{"print(x[2:5])"}</Ltr>، ما المخرج؟</>,
    opts: [
      { k: "أ", t: <Ltr accent="#059669">tho</Ltr> },
      { k: "ب", t: <Ltr accent="#4F46E5">thon</Ltr> },
      { k: "ج", t: <Ltr accent="#4F46E5">pyt</Ltr> },
    ],
    correct: 0,
    takeaway: "الفهارس المشمولة هي 2 (t) و 3 (h) و 4 (o)، أما الفهرس 5 فغير مشمول.",
  },
  {
    id: 10,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"x = \"python\""}</Ltr> ثم <Ltr accent="#0284C7">{"print(x[:3] + x[-2:])"}</Ltr>، ما المخرج؟</>,
    opts: [
      { k: "أ", t: <Ltr accent="#4F46E5">python</Ltr> },
      { k: "ب", t: <Ltr accent="#059669">pyton</Ltr> },
      { k: "ج", t: <Ltr accent="#4F46E5">pythn</Ltr> },
    ],
    correct: 1,
    takeaway: "x[:3] تعطي \"pyt\" و x[-2:] تعطي \"on\" ودمجهما ينتج \"pyton\".",
  },
  {
    id: 11,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"print(int(5.9), 17 % 3, 10 / 5)"}</Ltr>، ما المخرج؟</>,
    opts: [
      { k: "أ", t: <Ltr accent="#4F46E5">6 2 2</Ltr> },
      { k: "ب", t: <Ltr accent="#059669">5 2 2.0</Ltr> },
      { k: "ج", t: <Ltr accent="#4F46E5">5 5 2.0</Ltr> },
    ],
    correct: 1,
    takeaway: "int(5.9) تحذف الكسر (5)، و 17%3 الباقي 2، و 10/5 تعطي float (2.0).",
  },
  {
    id: 12,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"s = {1, 2, 5, 3, 2, 4, 3}"}</Ltr> ثم <Ltr accent="#059669">{"print(len(s))"}</Ltr>:</>,
    opts: [
      { k: "أ", t: "7" },
      { k: "ب", t: "5" },
      { k: "ج", t: <Ltr accent="#DC2626">TypeError</Ltr> },
    ],
    correct: 1,
    takeaway: "المجموعة set تحذف التكرارات وتحتفظ بالعناصر الفريدة الخمسة {1,2,3,4,5} فقط.",
  },
  {
    id: 13,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"nums = {1:\"one\", 2:\"two\", 3:\"three\"}; nums[1]=\"ten\""}</Ltr> ثم <Ltr accent="#0284C7">{"print(\"one\" in nums, 1 in nums, nums.get(2))"}</Ltr>:</>,
    opts: [
      { k: "أ", t: <Ltr accent="#4F46E5">True True two</Ltr> },
      { k: "ب", t: <Ltr accent="#059669">False True two</Ltr> },
      { k: "ج", t: <Ltr accent="#4F46E5">False False ten</Ltr> },
    ],
    correct: 1,
    takeaway: "\"one\" قيمة لا مفتاح (False)، المفتاح 1 موجود (True)، و nums.get(2) تعيد \"two\".",
  },
  {
    id: 14,
    q: <>ما الخطأ في <Ltr accent="#DC2626">{"a = (5,9); print(int(5-9))"}</Ltr> بالورقة اليدوية، وكيف نصححه؟</>,
    opts: [
      { k: "أ", t: "(5,9) تنشئ tuple و 5-9 تطرح (-4)؛ التصحيح a = 5.9 ثم int(a) -> 5" },
      { k: "ب", t: "لا يوجد خطأ والنتيجة 5" },
    ],
    correct: 0,
    takeaway: "الفاصلة العشرية في بايثون هي النقطة (.) وليست (,) أو (-).",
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
        badge="بنك الأسئلة التفاعلي · الفصل الخامس"
        title="14 سؤالاً متدرجاً في المتغيرات وهياكل البيانات"
        subtitle="النصوص والاقتطاع، الأرقام والتحويل، وحالات bool، و list و tuple و set و dict."
        cues={fullCues.scenes.quizIntro.elements}
        categories={[
          { key: "catTrueFalse", icon: "check_mark", title: "صح أم خطأ", sub: "5 أسئلة سريعة", col: "#059669", bg: "#D1FAE5" },
          { key: "catMcq", icon: "target", title: "اختيار من متعدد", sub: "3 أسئلة مفاهيمية", col: "#7C3AED", bg: "#EDE9FE" },
          { key: "catPractical", icon: "pencil", title: "تتبع وتصويب", sub: "6 أسئلة عملية", col: "#0284C7", bg: "#E0F2FE" },
        ]}
        badgeLabel="🎯 14 سؤالاً متدرجاً لتثبيت الفصل الخامس"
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
  const introFrames = cfg.introFrames || 570;
  const cd = cfg.cdFrames || 120;
  const quizFrom = cfg.from || 18810;
  const lesson = getLessonCfg();
  const totalFrames = lesson.totalFrames || 31579;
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
// ROOT COMPOSITION (15 SCENES + 14-QUESTION QUIZ BANK)
// =========================================================================
export const SdVideo04Light = () => {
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
  const qz = sc.quiz || { from: 18810, duration: 12769, introFrames: 570, cdFrames: 120 };

  return (
    <AbsoluteFill style={{ backgroundColor: LIGHT_THEME.baseBg }}>
      <ExplainerMusicLoop
        name="bg_explainer_calm"
        volume={0.075}
        fadeInFrames={30}
        fadeOutFrames={45}
        totalFrames={lesson.totalFrames || 31579}
        duckRanges={[{ from: qz.from, to: qz.from + qz.duration }]}
        duckFactor={0.65}
      />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={s1.duration + T}>
          <Scene01ImmutableMutable from={s1.from} duration={s1.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, T)} />

        <TransitionSeries.Sequence durationInFrames={s2.duration + T}>
          <Scene02StringsIndexing from={s2.from} duration={s2.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, T)} />

        <TransitionSeries.Sequence durationInFrames={s3.duration + T}>
          <Scene03Slicing from={s3.from} duration={s3.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, T)} />

        <TransitionSeries.Sequence durationInFrames={s4.duration + T}>
          <Scene04NumbersOps from={s4.from} duration={s4.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(3, T)} />

        <TransitionSeries.Sequence durationInFrames={s5.duration + T}>
          <Scene05CastingAndRandom from={s5.from} duration={s5.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(4, T)} />

        <TransitionSeries.Sequence durationInFrames={s6.duration + T}>
          <Scene06Booleans from={s6.from} duration={s6.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(5, T)} />

        <TransitionSeries.Sequence durationInFrames={s7.duration + T}>
          <Scene07ListVsTuple from={s7.from} duration={s7.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(6, T)} />

        <TransitionSeries.Sequence durationInFrames={s8.duration + T}>
          <Scene08HelperFunctions from={s8.from} duration={s8.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(7, T)} />

        <TransitionSeries.Sequence durationInFrames={s9.duration + T}>
          <Scene09SetsIntro from={s9.from} duration={s9.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(8, T)} />

        <TransitionSeries.Sequence durationInFrames={s10.duration + T}>
          <Scene10SetMethodsFrozenset from={s10.from} duration={s10.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(9, T)} />

        <TransitionSeries.Sequence durationInFrames={s11.duration + T}>
          <Scene11DictAnatomy from={s11.from} duration={s11.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(10, T)} />

        <TransitionSeries.Sequence durationInFrames={s12.duration + T}>
          <Scene12DictOps from={s12.from} duration={s12.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(11, T)} />

        <TransitionSeries.Sequence durationInFrames={s13.duration + T}>
          <Scene13NestedDict from={s13.from} duration={s13.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(12, T)} />

        <TransitionSeries.Sequence durationInFrames={s14.duration + T}>
          <Scene14GoldenCompare from={s14.from} duration={s14.duration + T} />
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
