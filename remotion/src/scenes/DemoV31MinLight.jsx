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
  CueCalloutBanner,
  CueMotionBox,
  ExplainerMusicLoop,
  FONT_AR,
  FONT_MONO,
  HeroHeader,
  HighlighterSwipe,
  JsonKeyValueExplorer,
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
  getScene,
  secToFrame,
} from "../lib";
import { HeroStage } from "../components/motion";
import timings from "../timings.json";
import fullCues from "../cues/demo_v3_1min_full_cues.json";
import {
  Scene01AppsBeat,
  Scene01BottomStripBeat,
  Scene01FlowBottomBeat,
  Scene01RequestSideBeat,
  Scene02BottomStripBeat,
  Scene02Cell1SideBeat,
  Scene02Cell3SideBeat,
  Scene02IntroBeat,
  Scene02Row2Beat,
  Scene03BottomCompareBeat,
  Scene03BottomStripBeat,
  Scene03StatusTableBeat,
} from "./DemoV31MinStoryBeats";

const S = LIGHT_THEME.syntax;
const TOTAL_SCENES = 4;
const LESSON_LABEL = "أساسيات الـ API · درس سريع";
const FOOTER_LABEL =
  "Video Factory · V3 Gold Standard · API in 60s (v5_semantic_sync 4:5)";

const getLessonCfg = () => timings.demo_v3_1min || timings;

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
      totalFrames={lesson.totalFrames || 1800}
      fps={lesson.fps || 30}
      audioFile={audioFile}
      enterSfx={enterSfx}
    >
      {children}
    </V3SceneShell>
  );
};

// =========================================================================
// SCENE 01: HOW AN API CONNECTS YOUR PHONE TO THE SERVER
// =========================================================================
const Scene01ApiFlow = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene1.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, {
    distance: 16,
    exitFrames: 11,
  });
  const flowState = getCueElementState(frame, fps, duration, cues.flowDiagram, {
    distance: 18,
    scaleFrom: 0.94,
    exitFrames: 11,
  });
  const compareStates = getGroupCueStates(frame, fps, duration, cues.compareCards, {
    dimOpacity: 0.4,
    dimScale: 0.985,
    activeScale: 1.02,
    distance: 18,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout, {
    distance: 14,
    activeScale: 1.015,
    exitFrames: 10,
  });

  const clientStrength = getHighlightStrength(frame, fps, cues.flowDiagram.clientHighlights);
  const serverStrength = getHighlightStrength(frame, fps, cues.flowDiagram.serverHighlights);
  const reqStrength = getHighlightStrength(frame, fps, cues.flowDiagram.requestFlowWindows);
  const resStrength = getHighlightStrength(frame, fps, cues.flowDiagram.responseFlowWindows);

  const activeStage = clientStrength >= 0.4 ? 0 : serverStrength >= 0.4 ? 2 : -1;
  const activeFlow =
    reqStrength >= 0.4 ? "forward" : resStrength >= 0.4 ? "return" : "none";

  const compareCols = [
    {
      badge: "الخطوة 1 · Request",
      title: "طلب العميل",
      accent: "#4F46E5",
      bg: "#EEF2FF",
      items: [
        <>الهاتف يطلب البيانات عبر <Ltr accent="#4F46E5">API</Ltr> دون تخزينها محلياً.</>,
        "يرسل اسم الخدمة والبيانات المطلوبة فقط.",
      ],
    },
    {
      badge: "الخطوة 2 · Response",
      title: "رد السيرفر",
      accent: "#059669",
      bg: "#ECFDF5",
      items: [
        "يعالج السيرفر الطلب داخل قاعدة البيانات بأمان.",
        <>يرجع النتيجة الفورية بصيغة <Ltr accent="#059669">JSON</Ltr> منظمة.</>,
      ],
    },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="ما هو الـ API؟"
      sceneNum={1}
      from={from}
      duration={duration}
      audioFile="audio/scene1.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerRocket.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="whoosh_soft" at={secToFrame(cues.flowDiagram.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.compareCards[0].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.compareCards[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.summaryCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="hook_excited"
              badge="الدرس السريع · شرح في 60 ثانية"
              title={
                <>
                  كيف يربط الـ <Ltr accent="#4F46E5">API</Ltr> هاتفك{" "}
                  <HighlighterSwipe
                    color="#FEF08A"
                    delay={secToFrame(cues.highlighter.enterSec, fps)}
                    duration={14}
                    rtl
                  >
                    بالسيرفر فوراً؟
                  </HighlighterSwipe>
                </>
              }
              subtitle="كل تطبيق يرسل طلباً محدداً ويستقبل النتيجة الفورية بصيغة JSON منظمة."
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        {!flowState.isEntered && (
          <Scene01AppsBeat
            frame={frame}
            fps={fps}
            endSec={cues.flowDiagram.enterSec}
          />
        )}

        {flowState.isEntered && (
          <CueMotionBox state={flowState}>
            <HeroStage accent="#4F46E5" bgTint="#FFFFFF" padding="9px 11px" breatheAmplitude={0}>
              <AnimatedFlowDiagram
                leftNode={{ icon: "📱", title: "Client App", subtitle: "هاتفك", color: "#4F46E5" }}
                rightNode={{ icon: "🌐", title: "API Server", subtitle: "السيرفر", color: "#059669" }}
                forwardLabel="API REQUEST · طلب"
                returnLabel="JSON RESPONSE · رد فوري"
                activeStage={activeStage}
                activeFlow={activeFlow}
                forwardColor="#4F46E5"
                returnColor="#059669"
              />
            </HeroStage>
          </CueMotionBox>
        )}

        {flowState.isEntered && (
          <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
            {!compareStates[0].isEntered && (
              <Scene01FlowBottomBeat
                frame={frame}
                fps={fps}
                startSec={cues.flowDiagram.enterSec}
                endSec={cues.compareCards[0].enterSec}
              />
            )}

            {compareStates[0].isEntered && (
              <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {compareCols.map((col, idx) => {
                  const st = compareStates[idx];
                  return (
                    <div key={col.title} style={{ position: "relative", minHeight: 165 }}>
                      {idx === 1 && !st.isEntered && (
                        <Scene01RequestSideBeat
                          frame={frame}
                          fps={fps}
                          startSec={cues.compareCards[0].enterSec}
                          endSec={cues.compareCards[1].enterSec}
                        />
                      )}
                      {st.isEntered && (
                        <CueMotionBox state={st} style={{ height: "100%" }}>
                          <SurfaceCard
                            borderAccent={st.isActive ? col.accent : `${col.accent}55`}
                            bg={col.bg}
                            padding="11px 12px"
                            style={{
                              direction: "rtl",
                              height: "100%",
                              boxSizing: "border-box",
                              boxShadow: st.isActive
                                ? `0 12px 24px -6px ${col.accent}3A, 0 0 0 2px ${col.accent}24`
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
                                padding: "2px 9px",
                                fontFamily: FONT_AR,
                                fontSize: 11.5,
                                fontWeight: 900,
                                marginBottom: 5,
                              }}
                            >
                              {col.badge}
                            </div>
                            <div
                              style={{
                                fontFamily: FONT_AR,
                                fontSize: 15.5,
                                fontWeight: 900,
                                color: LIGHT_THEME.textPrimary,
                                marginBottom: 6,
                              }}
                            >
                              {col.title}
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                              {col.items.map((it, j) => (
                                <div
                                  key={j}
                                  style={{
                                    fontFamily: FONT_AR,
                                    fontSize: 12.2,
                                    fontWeight: 700,
                                    color: LIGHT_THEME.textSecondary,
                                    background: "#FFFFFF",
                                    border: `1px solid ${col.accent}2A`,
                                    borderRadius: 9,
                                    padding: "6px 8px",
                                    lineHeight: 1.4,
                                  }}
                                >
                                  {it}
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

            {compareStates[0].isEntered && (
              <div style={{ position: "relative", flex: 1, minHeight: 62 }}>
                {!calloutState.isEntered && (
                  <Scene01BottomStripBeat
                    frame={frame}
                    fps={fps}
                    startSec={cues.compareCards[0].enterSec}
                    endSec={cues.summaryCallout.enterSec}
                  />
                )}
                <CueCalloutBanner
                  state={calloutState}
                  icon="⚡"
                  title={
                    <>
                      القاعدة الذهبية: الهاتف يطلب عبر <Ltr accent="#059669">API</Ltr> والسيرفر يرد بصيغة{" "}
                      <Ltr accent="#059669">JSON</Ltr> منظمة.
                    </>
                  }
                  accent="#059669"
                  bg="#ECFDF5"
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
// SCENE 02: THE 4 CORE HTTP VERBS (GET, POST, PUT, DELETE)
// =========================================================================
const Scene02HttpVerbs = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene2.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, {
    distance: 16,
    exitFrames: 11,
  });
  const verbStates = getGroupCueStates(frame, fps, duration, cues.verbCards, {
    dimOpacity: 0.48,
    dimScale: 0.985,
    activeScale: 1.025,
    distance: 16,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout, {
    distance: 14,
    activeScale: 1.015,
    exitFrames: 10,
  });

  const verbs = [
    {
      method: "GET",
      ar: "قراءة البيانات",
      desc: "جلب الرصيد أو حالة الطلب دون تعديل.",
      badge: "Read · آمن",
      accent: "#0284C7",
      bg: "#E0F2FE",
      icon: "🔍",
    },
    {
      method: "POST",
      ar: "إنشاء سجل جديد",
      desc: "إرسال بيانات لإضافة مستخدم أو طلب جديد.",
      badge: "Create · إضافة",
      accent: "#059669",
      bg: "#D1FAE5",
      icon: "➕",
    },
    {
      method: "PUT",
      ar: "تحديث بيانات موجودة",
      desc: "تعديل أو استبدال بيانات مسجلة مسبقاً.",
      badge: "Update · تعديل",
      accent: "#D97706",
      bg: "#FEF3C7",
      icon: "✏️",
    },
    {
      method: "DELETE",
      ar: "حذف سجل محدد",
      desc: "إزالة البيانات المطلوبة من السيرفر بدقة.",
      badge: "Delete · إزالة",
      accent: "#DC2626",
      bg: "#FEE2E2",
      icon: "🗑️",
    },
  ];

  const renderVerbCard = (v, st) => (
    <CueMotionBox state={st} style={{ height: "100%" }}>
      <SurfaceCard
        borderAccent={st.isActive ? v.accent : `${v.accent}66`}
        bg={v.bg}
        padding="13px 13px"
        style={{
          direction: "rtl",
          height: "100%",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 8,
          boxShadow: st.isActive
            ? `0 12px 24px -6px ${v.accent}3A, 0 0 0 2px ${v.accent}24`
            : undefined,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
          <span
            dir="ltr"
            style={{
              display: "inline-block",
              unicodeBidi: "isolate",
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 900,
              color: "#FFFFFF",
              background: v.accent,
              borderRadius: 9,
              padding: "3px 10px",
            }}
          >
            {v.method}
          </span>
          <CalmBadge label={v.badge} accent={v.accent} bg="#FFFFFF" style={{ fontSize: 11, padding: "3px 8px" }} />
        </div>
        <div style={{ fontFamily: FONT_AR, fontSize: 16.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
          {v.icon} {v.ar}
        </div>
        <div
          style={{
            fontFamily: FONT_AR,
            fontSize: 12.8,
            fontWeight: 700,
            color: LIGHT_THEME.textSecondary,
            background: "#FFFFFF",
            border: `1px solid ${v.accent}38`,
            borderRadius: 9,
            padding: "7px 9px",
            lineHeight: 1.42,
          }}
        >
          {v.desc}
        </div>
      </SurfaceCard>
    </CueMotionBox>
  );

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="أوامر الـ API الأساسية"
      sceneNum={2}
      from={from}
      duration={duration}
      audioFile="audio/scene2.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerGear.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="tick" at={secToFrame(cues.verbCards[0].enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.verbCards[1].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.verbCards[2].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="click" at={secToFrame(cues.verbCards[3].enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.summaryCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="concept_thinking"
              badge="بروتوكول HTTP · الأوامر الأربعة"
              title="أربعة أوامر تتحكم بها في أي نظام بدقة"
              subtitle="كل عملية قراءة أو إنشاء أو تعديل أو حذف لها أمر محدد يفهمه السيرفر."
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 11 }}>
        {!verbStates[0].isEntered && (
          <Scene02IntroBeat
            frame={frame}
            fps={fps}
            endSec={cues.verbCards[0].enterSec}
          />
        )}

        {verbStates[0].isEntered && (
          <>
            <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, flex: 1 }}>
              <div style={{ position: "relative", height: "100%" }}>
                {renderVerbCard(verbs[0], verbStates[0])}
              </div>
              <div style={{ position: "relative", height: "100%" }}>
                {!verbStates[1].isEntered && (
                  <Scene02Cell1SideBeat
                    frame={frame}
                    fps={fps}
                    startSec={cues.verbCards[0].enterSec}
                    endSec={cues.verbCards[1].enterSec}
                  />
                )}
                {verbStates[1].isEntered && renderVerbCard(verbs[1], verbStates[1])}
              </div>
            </div>

            <div style={{ position: "relative", flex: 1 }}>
              {!verbStates[2].isEntered && (
                <Scene02Row2Beat
                  frame={frame}
                  fps={fps}
                  startSec={cues.verbCards[0].enterSec}
                  endSec={cues.verbCards[2].enterSec}
                />
              )}
              {verbStates[2].isEntered && (
                <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, height: "100%" }}>
                  <div style={{ position: "relative", height: "100%" }}>
                    {renderVerbCard(verbs[2], verbStates[2])}
                  </div>
                  <div style={{ position: "relative", height: "100%" }}>
                    {!verbStates[3].isEntered && (
                      <Scene02Cell3SideBeat
                        frame={frame}
                        fps={fps}
                        startSec={cues.verbCards[2].enterSec}
                        endSec={cues.verbCards[3].enterSec}
                      />
                    )}
                    {verbStates[3].isEntered && renderVerbCard(verbs[3], verbStates[3])}
                  </div>
                </div>
              )}
            </div>

            <div style={{ position: "relative", minHeight: 58, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              {!calloutState.isEntered && (
                <Scene02BottomStripBeat
                  frame={frame}
                  fps={fps}
                  startSec={cues.verbCards[0].enterSec}
                  endSec={cues.summaryCallout.enterSec}
                />
              )}
              <CueCalloutBanner
                state={calloutState}
                icon="🛡️"
                title={
                  <>
                    تحكم كامل في النظام: <Ltr accent="#0284C7">GET</Ltr>، <Ltr accent="#059669">POST</Ltr>،{" "}
                    <Ltr accent="#D97706">PUT</Ltr>، <Ltr accent="#DC2626">DELETE</Ltr>.
                  </>
                }
                accent="#4F46E5"
                bg="#E0E7FF"
              />
            </div>
          </>
        )}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 03: PYTHON REQUESTS + 200 OK + JSON DICT RESPONSE
// =========================================================================
const Scene03PythonCode = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = fullCues.scenes.scene3.elements;

  const headerState = getCueElementState(frame, fps, duration, cues.header, {
    distance: 16,
    exitFrames: 11,
  });
  const codeState = getCueElementState(frame, fps, duration, cues.codeCard, {
    distance: 16,
    exitFrames: 11,
  });
  const jsonState = getCueElementState(frame, fps, duration, cues.jsonExplorer, {
    distance: 16,
    exitFrames: 11,
  });
  const calloutState = getCueElementState(frame, fps, duration, cues.summaryCallout, {
    distance: 14,
    activeScale: 1.015,
    exitFrames: 10,
  });

  const activeJsonRow = (cues.jsonExplorer.rowHighlights || []).reduce(
    (acc, win, idx) => {
      const s = getHighlightStrength(frame, fps, win, 5);
      return s > 0.35 ? idx : acc;
    },
    -1
  );

  const pythonLines = [
    [{ t: "import ", c: S.keyword, b: true }, { t: "requests", c: S.func, b: true }],
    [
      { t: "res", c: S.param },
      { t: " = ", c: S.plain },
      { t: "requests.get", c: S.func, b: true },
      { t: "(", c: S.plain },
      { t: '"https://api.example.com/user"', c: S.string },
      { t: ")", c: S.plain },
    ],
    [
      { t: "data", c: S.param },
      { t: " = ", c: S.plain },
      { t: "res.json", c: S.func, b: true },
      { t: "()   ", c: S.plain },
      { t: "# Status: 200 OK", c: S.comment },
    ],
    [
      { t: "print", c: S.func, b: true },
      { t: "(", c: S.plain },
      { t: "data", c: S.param },
      { t: "[", c: S.plain },
      { t: '"name"', c: S.string },
      { t: "])", c: S.plain },
    ],
  ];

  const jsonRows = [
    { k: '"status"', v: '"200 OK"', desc: "رمز نجاح استجابة السيرفر" },
    { k: '"name"', v: '"Sara"', desc: "بيانات المستخدم جاهزة كقاموس" },
    { k: '"plan"', v: '"Pro"', desc: "جاهز للعرض في تطبيقك فوراً" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="بايثون و JSON عملياً"
      sceneNum={3}
      from={from}
      duration={duration}
      audioFile="audio/scene3.wav"
      enterSfx="whoosh_soft"
    >
      <ProceduralSfxCue name="bubble" at={secToFrame(cues.stickerLaptop.enterSec, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="pop" at={secToFrame(cues.codeCard.enterSec, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="success" at={secToFrame(cues.jsonExplorer.enterSec, fps)} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="chime" at={secToFrame(cues.summaryCallout.enterSec, fps)} leadFrames={2} volume={0.16} />

      <CueMotionBox state={headerState}>
        <div dir="rtl" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <HeroHeader
              mood="aha_surprised"
              badge="تطبيق عملي بلغة بايثون"
              title={
                <>
                  سطر واحد عبر <Ltr accent="#059669">requests</Ltr> يجلب النتيجة!
                </>
              }
              subtitle="يعود الرد برمز الحالة 200 OK ومعه البيانات جاهزة كقاموس JSON."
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

      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        {!codeState.isEntered && (
          <Scene03StatusTableBeat
            frame={frame}
            fps={fps}
            endSec={cues.codeCard.enterSec}
          />
        )}

        {codeState.isEntered && (
          <CueMotionBox state={codeState}>
            <LiveCodePanel
              filename="fetch_user.py"
              languageBadge="PYTHON · requests"
              lines={pythonLines}
              charsPerFrame={2.0}
              startFrame={secToFrame(cues.codeCard.enterSec, fps)}
              activeLine={jsonState.isEntered ? 2 : 1}
              accent="#059669"
              fontSize={12.4}
            />
          </CueMotionBox>
        )}

        {codeState.isEntered && (
          <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
            {!jsonState.isEntered && (
              <Scene03BottomCompareBeat
                frame={frame}
                fps={fps}
                startSec={cues.codeCard.enterSec}
                endSec={cues.jsonExplorer.enterSec}
              />
            )}

            {jsonState.isEntered && (
              <CueMotionBox state={jsonState}>
                <JsonKeyValueExplorer
                  header="API RESPONSE (JSON)"
                  statusBadge="200 OK"
                  rows={jsonRows}
                  activeIndex={activeJsonRow}
                  extractedExpr="data['name']  # -> 'Sara'"
                  accent="#059669"
                />
              </CueMotionBox>
            )}

            {jsonState.isEntered && (
              <div style={{ position: "relative", flex: 1, minHeight: 62 }}>
                {!calloutState.isEntered && (
                  <Scene03BottomStripBeat
                    frame={frame}
                    fps={fps}
                    startSec={cues.jsonExplorer.enterSec}
                    endSec={cues.summaryCallout.enterSec}
                  />
                )}
                <CueCalloutBanner
                  state={calloutState}
                  icon="🚀"
                  title={
                    <>
                      الرد وصل برمز <Ltr accent="#059669">200 OK</Ltr> وجاهز للعرض في أجزاء من الثانية!
                    </>
                  }
                  accent="#059669"
                  bg="#ECFDF5"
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
// SCENE 04: 1-QUESTION INTERACTIVE QUIZ (4-SECOND COUNTDOWN)
// =========================================================================
const QUIZ_ITEM = {
  id: 1,
  q: (
    <>
      أي أمر <Ltr accent="#7C3AED">HTTP</Ltr> نستخدمه لإرسال وإنشاء سجل مستخدم جديد داخل السيرفر؟
    </>
  ),
  opts: [
    { k: "أ", t: <Ltr accent="#0284C7">GET</Ltr> },
    { k: "ب", t: <Ltr accent="#059669">POST</Ltr> },
    { k: "ج", t: <Ltr accent="#DC2626">DELETE</Ltr> },
    { k: "د", t: <Ltr accent="#64748B">404</Ltr> },
  ],
  correct: 1,
  takeaway: (
    <>
      أمر <Ltr accent="#065F46" bg="#FFFFFF">POST</Ltr> لإنشاء سجل جديد؛ بينما{" "}
      <Ltr accent="#065F46" bg="#FFFFFF">GET</Ltr> للقراءة و <Ltr accent="#065F46" bg="#FFFFFF">PUT</Ltr> للتحديث و{" "}
      <Ltr accent="#065F46" bg="#FFFFFF">DELETE</Ltr> للحذف.
    </>
  ),
};

const Scene04QuizBank = ({ cfg }) => {
  const lesson = getLessonCfg();
  const totalFrames = lesson.totalFrames || 1800;
  const fps = lesson.fps || 30;
  const introFrames = cfg.introFrames || 150;
  const cd = cfg.cdFrames || 120;
  const quizFrom = cfg.from || 1275;
  const q1F = cfg.q1Frames || 160;
  const a1F = cfg.a1Frames || 170;
  const qDur = q1F + cd + a1F;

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
          sceneNum={4}
          sectionTitle="اختبار سريع (4 ثوانٍ)"
          badge="اختبار الفهم السريع · 4 ثوانٍ"
          title="تحدّي الـ 60 ثانية: اختبر فهمك الآن"
          subtitle="سؤال عملي واحد لتثبيت أوامر الـ HTTP الأربعة."
          cues={fullCues.scenes.quizIntro.elements}
          categories={[
            { key: "catApi", icon: "electric_plug", title: "طلب ورد API", sub: "Request & Response", col: "#4F46E5", bg: "#EEF2FF" },
            { key: "catHttp", icon: "gear", title: "أوامر HTTP", sub: "GET · POST · PUT · DELETE", col: "#0284C7", bg: "#E0F2FE" },
            { key: "catJson", icon: "bar_chart", title: "بايثون و JSON", sub: "requests & 200 OK", col: "#059669", bg: "#ECFDF5" },
          ]}
          badgeLabel="🎯 سؤال واحد سريع لتثبيت الفكرة"
          timerLabel="لديك عدّاد 4 ثوانٍ لاختيار الإجابة الصحيحة قبل الكشف"
          readyLabel="🚀 استعد... لنبدأ السؤال الآن!"
        />
        <Audio src={staticFile("audio/quiz_intro.wav")} />
      </Sequence>

      <Sequence from={introFrames} durationInFrames={qDur}>
        <V3QuizQuestionWrapper
          item={QUIZ_ITEM}
          qFrames={q1F}
          cdFrames={cd}
          dur={qDur}
          globalStart={quizFrom + introFrames}
          totalFrames={totalFrames}
          fps={fps}
          totalQuestions={1}
          lessonLabel={LESSON_LABEL}
          footerLabel={FOOTER_LABEL}
          totalScenes={TOTAL_SCENES}
          sceneNum={4}
          countdownSec={4}
        />
        <Sequence from={0} durationInFrames={q1F}>
          <Audio src={staticFile("audio/quiz_q1.wav")} />
        </Sequence>
        <Sequence from={q1F} durationInFrames={cd}>
          <Audio src={staticFile("audio/countdown_4s.mp3")} />
        </Sequence>
        <Sequence from={q1F + cd} durationInFrames={a1F}>
          <Audio src={staticFile("audio/chime.mp3")} volume={0.55} />
          <Audio src={staticFile("audio/quiz_a1.wav")} />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

// =========================================================================
// ROOT COMPOSITION (3 CONTENT SCENES + 1 QUIZ)
// =========================================================================
export const DemoV31MinLight = () => {
  const lesson = getLessonCfg();
  const sc = lesson.scenes || {};
  const T = 10;
  const s1 = getScene(sc, "scene1", 0, 405);
  const s2 = getScene(sc, "scene2", 405, 450);
  const s3 = getScene(sc, "scene3", 855, 420);
  const qz = sc.quiz || {
    from: 1275,
    duration: 600,
    introFrames: 150,
    cdFrames: 120,
    q1Frames: 160,
    a1Frames: 170,
  };

  return (
    <AbsoluteFill style={{ backgroundColor: LIGHT_THEME.baseBg }}>
      <ExplainerMusicLoop
        name="bg_explainer_calm"
        volume={0.075}
        fadeInFrames={30}
        fadeOutFrames={45}
        totalFrames={lesson.totalFrames || 1875}
        duckRanges={[{ from: qz.from, to: qz.from + qz.duration }]}
        duckFactor={0.65}
      />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={s1.duration + T}>
          <Scene01ApiFlow from={s1.from} duration={s1.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(0, T)} />

        <TransitionSeries.Sequence durationInFrames={s2.duration + T}>
          <Scene02HttpVerbs from={s2.from} duration={s2.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(1, T)} />

        <TransitionSeries.Sequence durationInFrames={s3.duration + T}>
          <Scene03PythonCode from={s3.from} duration={s3.duration + T} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...getExplainerTransition(2, T)} />

        <TransitionSeries.Sequence durationInFrames={qz.duration}>
          <Scene04QuizBank cfg={qz} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
