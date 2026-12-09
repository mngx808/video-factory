import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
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
  SocialBadge,
  StudioFinishOverlay,
  getExplainerTransition,
  getMoodPalette,
  LightCanvas,
  SceneStage,
  UniversalChrome,
  HeroHeader,
  SurfaceCard,
  CalloutBanner,
  SplitCompare,
  StepChecklist,
  AnimatedFlowDiagram,
  PipelineNodesDiagram,
  InteractiveQuizCard,
  QuizIntroSlide,
  SpringReveal,
  StaggerList,
  PulseBadge,
  Ltr,
  useBeatIndex,
} from "../lib";
import {
  AvatarRailBadge,
  BurstBadgeSticker,
  CircularSpotlightLoupe,
  DoodleBracket,
  HandDrawnArrow,
  HandDrawnCircle,
  HandDrawnUnderline,
  HandTapGesture,
  HighlighterSwipe,
  PointerTapSticker,
  ProgressRingSticker,
  ReactionSticker,
  RibbonBannerSticker,
  SparkleCluster,
  StampSticker,
  StickerPillTag,
  StickyNoteSticker,
} from "../lib/stickers";
import { HeroStage, ConnectorArc, SmartCaption } from "../components/motion";
import timings from "../timings.json";

const TOTAL_SCENES = 15;
const LESSON_LABEL = "قواعد البيانات · فيديو ١";
const FOOTER_LABEL = "BIS Level 3 · Database Video 01 · Concepts & ERD (v4_modern_light 4:5)";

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
  guideWaypoints = null,
  guideColor = "#F45D5D",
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
    guideWaypoints={guideWaypoints}
    guideColor={guideColor}
    cameraSeed={sceneNum}
  >
    {children}
  </ExplainerSceneShell>
);

// =========================================================================
// SCENE 01: INTRO — DATA VS INFORMATION & DATABASE
// =========================================================================
const Scene01Intro = ({ from, duration }) => {
  const p = getMoodPalette("hook_excited");
  const beat = useBeatIndex(duration, Math.max(4, Math.round(duration / 60)));

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="البيانات والمعلومات وقاعدة البيانات"
      sceneNum={1}
      from={from}
      duration={duration}
      audioFile="audio/scene1.wav"
      enterSfx="whoosh_soft"
      guideWaypoints={[
        { x: 640, y: 155 },
        { x: 360, y: 270 },
        { x: 95, y: 390 },
      ]}
      guideColor="#4F46E5"
    >
      <ProceduralSfxCue name="swoosh_in" at={14} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="bubble" at={26} leadFrames={2} volume={0.16} />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
        <div style={{ flex: 1 }}>
          <HeroHeader
            mood="hook_excited"
            badge="الفصل الأول · مفاهيم قواعد البيانات ونموذج ERD"
            title={
              <>
                من البيانات الخام إلى{" "}
                <HighlighterSwipe color="#FEF08A" delay={12} duration={14} rtl>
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
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 4, flexWrap: "wrap" }}>
            <SocialBadge variant="live" label="الفصل الأول" count="BIS" color="#4F46E5" delay={10} />
            <StickerPillTag label="منهجية منظمة" icon="zap" bg="#4F46E5" delay={18} idle="boil" rotateDeg={-1.5} />
            <HandDrawnUnderline width={150} height={14} variant="double" color="#F59E0B" delay={14} rtl />
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, flexShrink: 0 }}>
          <AnimatedSticker name="lightbulb" size={56} delay={8} entrance="pop" />
          <AnimatedSticker name="sparkles" size={40} delay={22} entrance="rise" />
        </div>
      </div>

      <div style={{ position: "relative" }}>
        <HeroStage accent={p.accent} bgTint="#FFFFFF" padding="10px 12px" breatheAmplitude={0.006}>
          <AnimatedFlowDiagram
            leftNode={{ icon: "🧱", title: "Raw Data", subtitle: "البيانات الخام", color: "#4F46E5" }}
            rightNode={{ icon: "💡", title: "Information", subtitle: "المعلومات", color: "#059669" }}
            forwardLabel="PROCESSING · معالجة وتنظيم"
            returnLabel="DECISION · دعم القرار"
            activeStage={beat % 2 === 0 ? 0 : 2}
            forwardColor="#4F46E5"
            returnColor="#059669"
          />
        </HeroStage>
        <div style={{ position: "absolute", left: 165, top: -22, pointerEvents: "none" }}>
          <HandDrawnArrow
            x1={250}
            y1={28}
            x2={55}
            y2={28}
            variant="curved"
            curveOffset={-18}
            color="#059669"
            strokeWidth={3.2}
            delay={22}
            drawDuration={18}
            label="معالجة ذكية"
            width={300}
            height={58}
          />
        </div>
      </div>

      <SplitCompare
        delay={10}
        left={{
          badge: "المادة الأولية",
          title: "البيانات (Data)",
          accent: "#4F46E5",
          bg: "#EEF2FF",
          items: [
            "حقائق أولية وأرقام وكلمات خام قبل المعالجة.",
            <>مثال: درجة <Ltr accent="#4F46E5">92</Ltr> أو اسم <Ltr accent="#4F46E5">Ahmed</Ltr> منفردة.</>,
          ],
        }}
        right={{
          badge: "الناتج المفيد",
          title: "المعلومات (Information)",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "بيانات تمت معالجتها وترتيبها لتصبح ذات معنى.",
            "أساس التخطيط واتخاذ القرار الإداري السليم.",
          ],
        }}
      />

      <CalloutBanner
        delay={22}
        icon="🗄️"
        title="قاعدة البيانات: تجميع رقمي منظم لبيانات مترابطة يمنع التكرار ويسهّل الاسترجاع."
        accent="#0284C7"
        bg="#F0F9FF"
        pill={<PulseBadge label="100% تغطية" accent="#0284C7" bg="#E0F2FE" />}
      />

      <SmartCaption
        text="البيانات خام والمعلومات قرار"
        keyword="المعلومات"
        accent={p.accent}
        badge="!"
        delay={18}
        bottom={46}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 02: DB ANATOMY, 5 ACCESS OBJECTS & DB VS DBMS
// =========================================================================
const Scene02AnatomyDBMS = ({ from, duration }) => {
  const beat = useBeatIndex(duration, Math.max(4, Math.round(duration / 60)));
  const p = getMoodPalette("concept_thinking");

  const accessObjects = [
    { name: "الجداول", en: "Tables", desc: "تخزين البيانات" },
    { name: "الاستعلامات", en: "Queries", desc: "بحث وتصفية" },
    { name: "النماذج", en: "Forms", desc: "واجهات إدخال" },
    { name: "التقارير", en: "Reports", desc: "للطباعة" },
    { name: "العلاقات", en: "Relations", desc: "ربط الجداول" },
  ];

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
      <ProceduralSfxCue name="click" at={18} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="bubble" at={26} leadFrames={2} volume={0.16} />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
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
        <AnimatedSticker name="books" size={52} delay={6} entrance="pop" style={{ flexShrink: 0 }} />
      </div>

      <PipelineNodesDiagram
        accent="#0284C7"
        activeIndex={beat % 4}
        nodes={[
          { icon: "🔤", title: "حقل / عمود", sub: "Field (صفة)", color: "#0284C7" },
          { icon: "📄", title: "سجل / صف", sub: "Record (طالب)", color: "#4F46E5" },
          { icon: "📊", title: "ملف / جدول", sub: "Table / File", color: "#059669" },
          { icon: "🗄️", title: "قاعدة بيانات", sub: "Database", color: "#7C3AED" },
        ]}
      />

      <SurfaceCard borderAccent="#0284C744" padding="10px 14px" style={{ position: "relative" }}>
        <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: "#0284C7", marginBottom: 6 }}>
          مخطط شكل (1-1): نظام إدارة قواعد البيانات <Ltr accent="#0284C7">DBMS</Ltr> كوسيط إداري
        </div>
        <svg viewBox="0 0 620 112" style={{ width: "100%", height: 108, display: "block" }}>
          <rect x="8" y="18" width="142" height="74" rx="14" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="79" y="50" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="14" fontWeight="900" fill="#1E1B4B">المستخدمون</text>
          <text x="79" y="72" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="12" fontWeight="700" fill="#4F46E5">والتطبيقات</text>

          <path d="M 154 55 L 222 55" stroke="#0284C7" strokeWidth="3.5" strokeDasharray="6 5" />
          <polygon points="220,48 234,55 220,62" fill="#0284C7" />

          <rect x="236" y="10" width="150" height="90" rx="16" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
          <text x="311" y="47" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="20" fontWeight="900" fill="#0369A1">DBMS</text>
          <text x="311" y="72" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="12.5" fontWeight="700" fill="#0F172A">البرنامج الوسيط</text>

          <path d="M 390 55 L 458 55" stroke="#059669" strokeWidth="3.5" strokeDasharray="6 5" />
          <polygon points="456,48 470,55 456,62" fill="#059669" />

          <rect x="472" y="18" width="140" height="74" rx="14" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="542" y="50" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="14" fontWeight="900" fill="#064E3B">قاعدة البيانات</text>
          <text x="542" y="72" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="12" fontWeight="700" fill="#059669">Data &amp; Files</text>
        </svg>
        <div style={{ position: "absolute", left: "40%", top: 34, pointerEvents: "none" }}>
          <HandDrawnCircle width={144} height={82} color="#0284C7" strokeWidth={3} delay={16} drawDuration={18} />
        </div>
        <div style={{ position: "absolute", left: 20, top: -18, pointerEvents: "none" }}>
          <HandDrawnArrow
            x1={60}
            y1={8}
            x2={210}
            y2={46}
            variant="curved"
            curveOffset={-18}
            color="#0284C7"
            strokeWidth={3.2}
            delay={22}
            drawDuration={16}
            label="الوسيط"
            width={240}
            height={70}
          />
        </div>
        <HandTapGesture x={325} y={96} tapFrame={28} delay={14} color="#0284C7" size={42} />
      </SurfaceCard>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 7, fontFamily: FONT_AR }}>
        {accessObjects.map((obj, idx) => (
          <SpringReveal key={obj.en} delay={8 + idx * 6} direction="up" distance={12}>
            <SurfaceCard
              padding="8px 6px"
              borderAccent={beat === idx % 4 ? p.accent : LIGHT_THEME.cardBorder}
              bg={beat === idx % 4 ? "#F0F9FF" : "#FFFFFF"}
              style={{ textAlign: "center" }}
            >
              <div style={{ fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{obj.name}</div>
              <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 10.5, fontWeight: 700, color: "#0284C7", margin: "2px 0" }}>
                {obj.en}
              </div>
              <div style={{ fontSize: 11, fontWeight: 700, color: LIGHT_THEME.textMuted }}>{obj.desc}</div>
            </SurfaceCard>
          </SpringReveal>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ flex: 1 }}>
          <CalloutBanner
            delay={24}
            icon="⚠️"
            title="سؤال امتحان: القاعدة هي الملفات والبيانات، أما الـ DBMS فهو البرنامج الذي يديرها."
            accent="#DC2626"
            bg="#FEF2F2"
          />
        </div>
        <AnimatedSticker name="warning" size={46} delay={24} entrance="tumble" style={{ flexShrink: 0 }} />
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 03: 3-LEVEL DBMS ARCHITECTURE
// =========================================================================
const Scene03Architecture = ({ from, duration }) => {
  const beat = useBeatIndex(duration, Math.max(4, Math.round(duration / 60)));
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
      <ProceduralSfxCue name="pop" at={16} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="chime" at={26} leadFrames={2} volume={0.16} />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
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
        <AnimatedSticker name="gear" size={52} delay={8} entrance="pop" style={{ flexShrink: 0 }} />
      </div>

      <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 11, fontFamily: FONT_AR }}>
        {layers.map((layer, idx) => {
          const active = beat % 3 === idx;
          return (
            <SpringReveal key={layer.num} delay={6 + idx * 10} direction="up" distance={16}>
              <SurfaceCard
                borderAccent={active ? layer.accent : `${layer.accent}55`}
                bg={active ? layer.bg : "#FFFFFF"}
                padding="13px 16px"
                style={{
                  transform: active ? "scale(1.015)" : "scale(1)",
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
            </SpringReveal>
          );
        })}
      </div>

      <div style={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
        <RibbonBannerSticker
          text="استقلالية البيانات"
          subtext="Data Independence"
          palette="cobaltMesh"
          delay={24}
          rotateDeg={-1}
        />
      </div>

      <CalloutBanner
        delay={26}
        icon="🛡️"
        title="الهدف الذهبي: فصل المستوى المنطقي عن المادي يحقق استقلالية البيانات Data Independence."
        accent="#059669"
        bg="#ECFDF5"
        pill={<PulseBadge label="سؤال أساسي" accent="#059669" bg="#D1FAE5" />}
      />

      <SmartCaption
        text="فصل المستويات يحقق الاستقلالية"
        keyword="الاستقلالية"
        accent="#0284C7"
        badge="✓"
        delay={20}
        bottom={46}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 04: 9 OFFICIAL ERD SYMBOLS (SVG GRID)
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
  const beat = useBeatIndex(duration, Math.max(4, Math.round(duration / 60)));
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
      <ProceduralSfxCue name="tick" at={16} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="shimmer" at={26} leadFrames={2} volume={0.15} />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
        <div style={{ flex: 1 }}>
          <HeroHeader
            mood="aha_surprised"
            badge="خريطة النظام قبل كتابة الكود"
            title="الرموز التسعة الرسمية في نموذج ERD"
            subtitle="احفظ شكل كل رمز ومثاله العملي: كينونة، علاقة، وخمسة أنواع من الصفات."
          />
          <div style={{ marginTop: 4 }}>
            <StickerPillTag label="احفظ الـ 9 رموز" icon="star" bg="#7C3AED" delay={14} idle="boil" rotateDeg={-1.5} />
          </div>
        </div>
        <AnimatedSticker name="pencil" size={52} delay={6} entrance="tumble" style={{ flexShrink: 0 }} />
      </div>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 9, fontFamily: FONT_AR }}>
        {symbols.map((sym, idx) => {
          const isGroup = Math.floor(idx / 3) === beat % 3;
          return (
            <SpringReveal key={sym.kind} delay={4 + idx * 4} direction="up" distance={12}>
              <SurfaceCard
                padding="9px 8px"
                borderAccent={isGroup ? sym.color : LIGHT_THEME.cardBorder}
                bg={isGroup ? `${sym.color}10` : "#FFFFFF"}
                style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}
              >
                <ErdSymbolSvg kind={sym.kind} stroke={sym.color} />
                <div style={{ fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{sym.title}</div>
                <div style={{ fontSize: 11.2, fontWeight: 700, color: sym.color }}>{sym.ex}</div>
              </SurfaceCard>
            </SpringReveal>
          );
        })}
      </div>

      <CalloutBanner
        delay={24}
        icon="✨"
        title="القاعدة الذهبية: المزدوج يعني اعتماد/تعدد، والخط السفلي للمفتاح، والمتقطع للمحسوب!"
        accent="#059669"
        bg="#ECFDF5"
      />
      <div style={{ display: "flex", justifyContent: "center" }}>
        <HandDrawnUnderline width={260} height={14} variant="wave" color="#059669" delay={26} rtl />
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 05: PRIMARY KEY (PK) VS FOREIGN KEY (FK)
// =========================================================================
const Scene05KeysCompare = ({ from, duration }) => {
  const beat = useBeatIndex(duration, Math.max(4, Math.round(duration / 60)));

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
      <ProceduralSfxCue name="bubble" at={14} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="alert" at={28} leadFrames={2} volume={0.16} />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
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
        <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
          <AnimatedSticker name="locked" size={46} delay={6} entrance="pop" />
          <AnimatedSticker name="linked_paperclips" size={46} delay={14} entrance="tumble" />
        </div>
      </div>

      <SurfaceCard borderAccent="#0284C744" padding="10px 14px">
        <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", gap: 16, fontFamily: FONT_MONO, fontSize: 12 }}>
          <div style={{ flex: 1, border: "2px solid #D97706", borderRadius: 12, overflow: "hidden" }}>
            <div style={{ background: "#FEF3C7", padding: "5px 10px", fontWeight: 900, color: "#92400E" }}>
              Departments (Parent)
            </div>
            <div style={{ padding: "6px 10px", color: "#0F172A", fontWeight: 700 }}>
              <span style={{ color: "#D97706" }}>PK</span> Dept_ID | Dept_Name
            </div>
          </div>
          <div style={{ flex: 1, border: "2px solid #0284C7", borderRadius: 12, overflow: "hidden" }}>
            <div style={{ background: "#E0F2FE", padding: "5px 10px", fontWeight: 900, color: "#0369A1" }}>
              Students (Child)
            </div>
            <div style={{ padding: "6px 10px", color: "#0F172A", fontWeight: 700 }}>
              <span style={{ color: "#D97706" }}>PK</span> Student_ID | <span style={{ color: "#0284C7" }}>FK</span> Dept_ID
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
          color={beat % 2 === 0 ? "#D97706" : "#0284C7"}
          label="PK -> FK (1:M)"
          delay={6}
        />
      </SurfaceCard>

      <div style={{ position: "relative" }}>
        <div style={{ position: "absolute", left: 220, top: -26, pointerEvents: "none", zIndex: 10 }}>
          <HandDrawnArrow
            x1={20}
            y1={28}
            x2={210}
            y2={28}
            variant="sCurve"
            curveOffset={-16}
            color="#D97706"
            strokeWidth={3.2}
            delay={14}
            drawDuration={18}
            label="الربط المرجعي"
            width={240}
            height={56}
          />
        </div>
      <SplitCompare
        delay={10}
        left={{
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
        }}
        right={{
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
        }}
      />
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginTop: 2 }}>
        <StampSticker
          text="سؤال مضمون"
          subtext="EXAM KEY"
          color="#DC2626"
          icon="alert"
          rotateDeg={-5}
          delay={28}
        />
        <SocialBadge variant="notification" label="سؤال امتحان" count="PK/FK" color="#D97706" delay={20} />
      </div>

      <SmartCaption
        text="الأساسي فريد والأجنبي للربط"
        keyword="فريد"
        accent="#DC2626"
        badge="!"
        delay={18}
        bottom={46}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 06: RELATIONSHIP DEGREES & CARDINALITIES
// =========================================================================
const Scene06Relationships = ({ from, duration }) => {
  const beat = useBeatIndex(duration, Math.max(4, Math.round(duration / 60)));
  const degrees = ["Unary (أحادية)", "Binary (ثنائية)", "Ternary (ثلاثية)", "n-ary (ن من الكينونات)"];

  const cards = [
    {
      title: "1:1 (واحد لواحد)",
      ex: "المدير ↔ القسم | المواطن ↔ الرقم الوطني",
      color: "#4F46E5",
      svg: (
        <svg viewBox="0 0 240 52" style={{ width: "100%", height: 48 }}>
          <rect x="6" y="12" width="66" height="28" rx="6" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="39" y="30" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#1E1B4B">المدير</text>
          <line x1="72" y1="26" x2="100" y2="26" stroke="#4F46E5" strokeWidth="2" />
          <polygon points="120,8 142,26 120,44 98,26" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="120" y="30" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="10" fontWeight="900" fill="#4F46E5">1:1</text>
          <line x1="142" y1="26" x2="168" y2="26" stroke="#4F46E5" strokeWidth="2" />
          <rect x="168" y="12" width="66" height="28" rx="6" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="201" y="30" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#1E1B4B">القسم</text>
        </svg>
      ),
    },
    {
      title: "1:M (واحد لمتعدد)",
      ex: "القسم يضم عدة موظفين (الأكثر شيوعاً)",
      color: "#0284C7",
      svg: (
        <svg viewBox="0 0 240 52" style={{ width: "100%", height: 48 }}>
          <rect x="6" y="12" width="66" height="28" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <text x="39" y="30" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#0369A1">القسم</text>
          <line x1="72" y1="26" x2="98" y2="26" stroke="#0284C7" strokeWidth="2" />
          <polygon points="120,8 142,26 120,44 98,26" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2" />
          <text x="120" y="30" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="10" fontWeight="900" fill="#0284C7">1:M</text>
          <line x1="142" y1="26" x2="168" y2="26" stroke="#0284C7" strokeWidth="2" />
          <rect x="168" y="12" width="66" height="28" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <text x="201" y="30" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#0369A1">الموظفون</text>
        </svg>
      ),
    },
    {
      title: "M:M (متعدد لمتعدد)",
      ex: "تُكسر بجدول وسيط إلى علاقتي 1:M",
      color: "#059669",
      svg: (
        <svg viewBox="0 0 240 52" style={{ width: "100%", height: 48 }}>
          <rect x="4" y="12" width="58" height="28" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="33" y="30" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="10.5" fontWeight="900" fill="#065F46">موظفون</text>
          <line x1="62" y1="26" x2="80" y2="26" stroke="#059669" strokeWidth="2" />
          <rect x="80" y="9" width="80" height="34" rx="6" fill="#D1FAE5" stroke="#059669" strokeWidth="2.4" />
          <text x="120" y="24" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="9.5" fontWeight="900" fill="#064E3B">جدول وسيط</text>
          <text x="120" y="37" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="9" fontWeight="700" fill="#059669">1:M | 1:M</text>
          <line x1="160" y1="26" x2="178" y2="26" stroke="#059669" strokeWidth="2" />
          <rect x="178" y="12" width="58" height="28" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="207" y="30" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="10.5" fontWeight="900" fill="#065F46">مشاريع</text>
        </svg>
      ),
    },
    {
      title: "Recursive (دائرية)",
      ex: "الكينونة مع نفسها: موظف يشرف على موظف",
      color: "#7C3AED",
      svg: (
        <svg viewBox="0 0 240 52" style={{ width: "100%", height: 48 }}>
          <rect x="24" y="12" width="84" height="28" rx="6" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" />
          <text x="66" y="30" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#4C1D95">الموظفون</text>
          <path d="M 108 18 C 165 2, 165 50, 108 34" fill="none" stroke="#7C3AED" strokeWidth="2.3" />
          <polygon points="113,30 105,34 113,39" fill="#7C3AED" />
          <text x="184" y="30" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="10.5" fontWeight="900" fill="#7C3AED">يشرف / يتزوج</text>
        </svg>
      ),
    },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="درجة العلاقة وأنواعها"
      sceneNum={6}
      from={from}
      duration={duration}
      audioFile="audio/scene6.wav"
      enterSfx="whoosh_soft"
      guideWaypoints={[
        { x: 640, y: 220 },
        { x: 360, y: 420 },
        { x: 100, y: 630 },
      ]}
      guideColor="#0284C7"
    >
      <ProceduralSfxCue name="click" at={16} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="chime" at={26} leadFrames={2} volume={0.16} />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
        <div style={{ flex: 1 }}>
          <HeroHeader
            mood="concept_thinking"
            badge="معين العلاقة (Relationship)"
            title="درجات العلاقات وأنواع الارتباط الأربعة"
            subtitle="الدرجة تُقاس بعدد الكينونات المشاركة، والـ n-ary تعني ن من الكينونات وليس من العلاقات."
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
          <ReactionSticker type="idea" size={40} delay={10} idle="wiggle" rotateDeg={6} />
          <AnimatedSticker name="target" size={48} delay={6} entrance="pop" />
        </div>
      </div>

      <div dir="rtl" style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
        {degrees.map((d, idx) => (
          <div
            key={d}
            dir="ltr"
            style={{
              fontFamily: FONT_MONO,
              fontSize: 11.5,
              fontWeight: 700,
              background: beat % 4 === idx ? "#0284C7" : "#FFFFFF",
              color: beat % 4 === idx ? "#FFFFFF" : "#0284C7",
              border: "1.5px solid #0284C755",
              borderRadius: 999,
              padding: "4px 11px",
            }}
          >
            {d}
          </div>
        ))}
      </div>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontFamily: FONT_AR }}>
        {cards.map((c, idx) => (
          <SpringReveal key={c.title} delay={6 + idx * 7} direction="up" distance={14}>
            <SurfaceCard
              padding="11px 12px"
              borderAccent={beat % 4 === idx ? c.color : `${c.color}44`}
              bg={beat % 4 === idx ? `${c.color}0D` : "#FFFFFF"}
              style={{ display: "flex", flexDirection: "column", gap: 6 }}
            >
              <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 13.5, fontWeight: 900, color: c.color, textAlign: "center" }}>
                {c.title}
              </div>
              {c.svg}
              <div style={{ fontSize: 12.2, fontWeight: 700, color: LIGHT_THEME.textSecondary, textAlign: "center" }}>
                {c.ex}
              </div>
            </SurfaceCard>
          </SpringReveal>
        ))}
      </div>

      <div style={{ position: "relative" }}>
        <div style={{ position: "absolute", left: 195, top: -44, pointerEvents: "none", zIndex: 10 }}>
          <HandDrawnArrow
            x1={20}
            y1={10}
            x2={120}
            y2={42}
            variant="curved"
            curveOffset={-16}
            color="#059669"
            strokeWidth={3.2}
            delay={22}
            drawDuration={16}
            label="فك M:M"
            width={160}
            height={54}
          />
        </div>
        <CalloutBanner
          delay={24}
          icon="🧩"
          title="تذكير مهم: علاقة M:M تُكسر دائماً بكينونة مركبة (جدول وسيط) إلى علاقتي 1:M."
          accent="#059669"
          bg="#ECFDF5"
        />
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 07: 5 DBMS TYPES
// =========================================================================
const Scene07DbmsTypes = ({ from, duration }) => {
  const beat = useBeatIndex(duration, Math.max(5, Math.round(duration / 60)));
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
      desc: "بنية شجرية من أب وابن (Parent/Child) تدعم علاقة واحد لمتعدد (1:M) فقط.",
    },
    {
      num: "3",
      name: "النظم الشبكية (Network)",
      color: "#059669",
      desc: "الأقدم والأقدر على رسم علاقات متعدد لمتعدد (M:M) مباشرة كالطلاب والمساقات.",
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
      <ProceduralSfxCue name="tick" at={14} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="bubble" at={24} leadFrames={2} volume={0.16} />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
        <div style={{ flex: 1 }}>
          <HeroHeader
            mood="concept_thinking"
            badge="تطور نماذج قواعد البيانات"
            title="أنواع نظم إدارة قواعد البيانات الخمسة"
            subtitle="من الشجرة الهرمية والشبكة القديمة إلى العلائقي المرن والشيئي المهجن."
          />
        </div>
        <AnimatedSticker name="laptop" size={50} delay={6} entrance="pop" style={{ flexShrink: 0 }} />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <DoodleBracket height={110} width={24} side="right" color="#4F46E5" delay={12} />
        <div style={{ flex: 1 }}>
          <StaggerList
        items={types}
        startFrame={4}
        stepFrames={7}
        gap={8}
        renderItem={(item, idx) => {
          const active = beat % 5 === idx;
          return (
            <SurfaceCard
              padding="10px 13px"
              borderAccent={active ? item.color : LIGHT_THEME.cardBorder}
              bg={active ? `${item.color}10` : "#FFFFFF"}
              style={{ display: "flex", alignItems: "center", gap: 11 }}
            >
              <div
                dir="ltr"
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 9,
                  background: active ? item.color : `${item.color}1C`,
                  color: active ? "#FFFFFF" : item.color,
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
                <div style={{ fontSize: 12.8, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.4 }}>
                  {item.desc}
                </div>
              </div>
            </SurfaceCard>
          );
        }}
      />
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-start" }}>
        <StickerPillTag label="العلائقي الأكثر شيوعاً" icon="check" bg="#4F46E5" delay={22} idle="boil" rotateDeg={-1} />
      </div>

      <SmartCaption
        text="العلائقي أسهل والشيئي للوسائط"
        keyword="العلائقي"
        accent="#4F46E5"
        badge="✓"
        delay={18}
        bottom={46}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 08: ORGANIZATIONAL ELEMENTS & TEAM ROLES
// =========================================================================
const Scene08TeamRoles = ({ from, duration }) => {
  const beat = useBeatIndex(duration, Math.max(4, Math.round(duration / 60)));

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
      <ProceduralSfxCue name="click" at={14} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={24} leadFrames={2} volume={0.16} />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
        <div style={{ flex: 1 }}>
          <HeroHeader
            mood="concept_thinking"
            badge="إدارة البيانات مقابل DBA"
            title="العناصر التنظيمية الأربعة وأدوار الفريق"
            subtitle="الفرق الدقيق بين التخطيط الاستراتيجي، التشغيل والأمن، التصميم المنطقي، والبرمجة."
          />
          <div style={{ marginTop: 4 }}>
            <SocialBadge variant="verified" label="4 أدوار قيادية" color="#4F46E5" delay={14} />
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, flexShrink: 0 }}>
          <AnimatedSticker name="brain" size={46} delay={6} entrance="pop" />
          <AvatarRailBadge
            avatars={[
              { initials: "DBA", bg: "#DC2626" },
              { initials: "Des", bg: "#0284C7" },
              { initials: "Dev", bg: "#059669" },
              { initials: "Usr", bg: "#7C3AED" },
            ]}
            delay={10}
            stagger={4}
          />
        </div>
      </div>

      <PipelineNodesDiagram
        accent="#4F46E5"
        activeIndex={beat % 4}
        nodes={[
          { icon: "📋", title: "إدارة البيانات", sub: "Data Admin", color: "#4F46E5" },
          { icon: "📐", title: "منهجية النمذجة", sub: "Modeling", color: "#0284C7" },
          { icon: "🖥️", title: "التقنية والبرمجيات", sub: "4 Categories", color: "#059669" },
          { icon: "👥", title: "العنصر البشري", sub: "DB Team", color: "#7C3AED" },
        ]}
      />

      <StaggerList
        items={roles}
        startFrame={6}
        stepFrames={6}
        gap={7}
        renderItem={(r, idx) => (
          <SurfaceCard
            padding="9px 12px"
            borderAccent={beat === idx % 4 ? r.color : `${r.color}44`}
            bg={beat === idx % 4 ? `${r.color}0E` : "#FFFFFF"}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}
          >
            <div style={{ fontFamily: FONT_AR }}>
              <div style={{ fontSize: 13.8, fontWeight: 900, color: r.color }}>{r.role}</div>
              <div style={{ fontSize: 12.6, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{r.task}</div>
            </div>
          </SurfaceCard>
        )}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 09: PROS, CONS & INFORMATION BANKS
// =========================================================================
const Scene09ProsConsBank = ({ from, duration }) => {
  const beat = useBeatIndex(duration, Math.max(4, Math.round(duration / 60)));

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
      <ProceduralSfxCue name="pop" at={16} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="shimmer" at={22} leadFrames={2} volume={0.16} />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
        <div style={{ flex: 1 }}>
          <HeroHeader
            mood="aha_surprised"
            badge="التقييم المؤسسي + شكل (1-9)"
            title="مزايا وعيوب DBMS وبنوك المعلومات"
            subtitle="6 مزايا استراتيجية مقابل 3 تحديات، وتكامل قواعد البيانات لبناء بنك المعلومات."
          />
        </div>
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <AnimatedSticker name="balance_scale" size={48} delay={6} entrance="pop" />
          <BurstBadgeSticker label="6 مزايا" sublabel="vs 3" size={76} bg="#059669" delay={16} spinSpeed={0.3} />
          <div style={{ position: "absolute", left: -12, top: -12 }}>
            <SparkleCluster triggerFrame={22} durationFrames={26} radius={44} color="#059669" accent="#F59E0B" />
          </div>
        </div>
      </div>

      <SplitCompare
        delay={6}
        left={{
          badge: "6 مزايا كبرى",
          title: "مزايا DBMS",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "1. إزالة التكرار 2. استقلالية البيانات",
            "3. استرداد سريع 4. تحسين الأمن",
            "5. ربط البيانات المتصلة 6. التنميط",
          ],
        }}
        right={{
          badge: "3 عيوب واضحة",
          title: "عيوب وتكاليف DBMS",
          accent: "#DC2626",
          bg: "#FEF2F2",
          items: [
            "1. تعقيد البرامج وارتفاع تكلفتها.",
            "2. الحاجة الدائمة لكادر فني مؤهل.",
            "3. تطلب قدر كبير من الموارد المادية.",
          ],
        }}
      />

      <PipelineNodesDiagram
        accent="#0284C7"
        activeIndex={beat % 4}
        nodes={[
          { icon: "🌐", title: "شبكة معلومات", sub: "Info Network", color: "#4F46E5" },
          { icon: "🏛️", title: "بنك المعلومات", sub: "Info Bank", color: "#0284C7" },
          { icon: "🗄️", title: "قواعد بيانات", sub: "Databases", color: "#059669" },
          { icon: "🗂️", title: "ملفات وفهارس", sub: "Files/Indexes", color: "#7C3AED" },
        ]}
      />

      <CalloutBanner
        delay={20}
        icon="🏛️"
        title="أمثلة بنوك المعلومات: بنك نيويورك تايمز وبنك معلومات الأمانة لجامعة الدول العربية."
        accent="#4F46E5"
        bg="#EEF2FF"
      />

      <SmartCaption
        text="ست مزايا وتكامل بنوك المعلومات"
        keyword="ست مزايا"
        accent="#059669"
        badge="✓"
        delay={16}
        bottom={46}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 10: DISTANCE LEARNING CASE STUDY (FIG 1-10)
// =========================================================================
const Scene10CaseStudy = ({ from, duration }) => {
  const beat = useBeatIndex(duration, Math.max(4, Math.round(duration / 60)));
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
      guideWaypoints={[
        { x: 110, y: 270 },
        { x: 360, y: 245 },
        { x: 590, y: 310 },
        { x: 360, y: 390 },
      ]}
      guideColor="#059669"
    >
      <ProceduralSfxCue name="pop" at={16} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="chime" at={24} leadFrames={2} volume={0.15} />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
        <div style={{ flex: 1 }}>
          <HeroHeader
            mood="aha_surprised"
            badge="شكل (1-10) · 6 كينونات و 12 علاقة"
            title="نظام التعليم عن بعد — من الفكرة إلى ERD"
            subtitle="تحديد الكينونات الست، أنواع البيانات في الأعمدة، والعلاقات الاثنتي عشرة."
          />
          <div style={{ marginTop: 4 }}>
            <StickerPillTag label="6 كيانات · 12 علاقة" icon="zap" bg="#059669" delay={16} idle="boil" rotateDeg={-1} />
          </div>
        </div>
        <AnimatedSticker name="graduation_cap" size={52} delay={6} entrance="tumble" style={{ flexShrink: 0 }} />
      </div>

      <SurfaceCard borderAccent="#05966944" padding="10px 12px">
        <svg viewBox="0 0 620 185" style={{ width: "100%", height: 175, display: "block" }}>
          <line x1="165" y1="44" x2="245" y2="44" stroke="#4F46E5" strokeWidth="2.5" strokeDasharray="5 4" />
          <line x1="375" y1="44" x2="455" y2="44" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="5 4" />
          <line x1="310" y1="68" x2="100" y2="120" stroke="#7C3AED" strokeWidth="2.2" />
          <line x1="375" y1="144" x2="455" y2="144" stroke="#DC2626" strokeWidth="2.5" />
          <rect x="180" y="18" width="50" height="20" rx="6" fill="#EEF2FF" />
          <text x="205" y="32" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="10.5" fontWeight="900" fill="#4F46E5">M:M</text>
          <rect x="172" y="79" width="50" height="20" rx="6" fill="#F5F3FF" />
          <text x="197" y="93" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="10.5" fontWeight="900" fill="#7C3AED">1:M</text>
          <rect x="392" y="120" width="46" height="20" rx="6" fill="#FEE2E2" />
          <text x="415" y="134" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="10.5" fontWeight="900" fill="#DC2626">1:1</text>

          {entities.map((ent, idx) => {
            const hi = beat % 4 === idx % 4;
            return (
              <g key={ent.en}>
                <rect
                  x={ent.x}
                  y={ent.y}
                  width="130"
                  height="48"
                  rx="10"
                  fill={hi ? `${ent.col}18` : "#FFFFFF"}
                  stroke={ent.col}
                  strokeWidth={hi ? "3" : "2"}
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

      <SurfaceCard borderAccent="#0284C744" padding="11px 14px">
        <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: "#0284C7", marginBottom: 7 }}>
          أنواع البيانات القياسية لأعمدة الجداول:
        </div>
        <div dir="rtl" style={{ display: "flex", flexWrap: "wrap", gap: 7, fontFamily: FONT_AR }}>
          {colTypes.map((c) => (
            <div
              key={c.k}
              style={{
                background: "#F8FAFC",
                border: "1.5px solid #E2E8F0",
                borderRadius: 10,
                padding: "5px 10px",
                fontSize: 12.5,
                fontWeight: 700,
              }}
            >
              {c.k}: <Ltr accent="#059669">{c.t}</Ltr>
            </div>
          ))}
        </div>
      </SurfaceCard>

      <CalloutBanner
        delay={20}
        icon="🔗"
        title="العلاقات المحورية: الطالب والأستاذ M:M | الأستاذ والمحاضرة 1:M | المدير والحاسوب 1:1."
        accent="#059669"
        bg="#ECFDF5"
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 11: DR. AMIRA SECTION EXAM PROBLEM (UNIVERSITY ERD)
// =========================================================================
const Scene11AmiraUniversityERD = ({ from, duration }) => {
  const beat = useBeatIndex(duration, Math.max(4, Math.round(duration / 60)));

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="مسألة د. أميرة المهمة جداً (ERD الجامعة)"
      sceneNum={11}
      from={from}
      duration={duration}
      audioFile="audio/scene11.wav"
      enterSfx="whoosh_fast"
    >
      <ProceduralSfxCue name="alert" at={20} leadFrames={2} volume={0.17} />
      <ProceduralSfxCue name="success" at={30} leadFrames={2} volume={0.16} />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
        <div style={{ flex: 1 }}>
          <HeroHeader
            mood="warning_pitfall"
            badge="تأكيد د. بسمة: عالية الأهمية للامتحان"
            title="مسألة الجامعة: 4 كينونات وصفات مركبة ومتعددة"
            subtitle="ارسم 4 مستطيلات، ضع خطاً تحت المفاتيح الأساسية، وميّز العنوان المركب والهواتف المتعددة."
          />
          <div style={{ marginTop: 4 }}>
            <SocialBadge variant="live" label="هام جداً للامتحان" count="ERD" color="#DC2626" delay={8} />
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, flexShrink: 0 }}>
          <div style={{ display: "flex", gap: 4 }}>
            <AnimatedSticker name="police_light" size={44} delay={4} entrance="pop" />
            <AnimatedSticker name="fire" size={44} delay={12} entrance="pop" />
          </div>
          <StampSticker
            text="هام للامتحان"
            subtext="DR. AMIRA"
            color="#DC2626"
            icon="alert"
            rotateDeg={-6}
            delay={20}
          />
        </div>
      </div>

      <HeroStage accent="#DC2626" bgTint="#FFFFFF" padding="10px 12px" breatheAmplitude={0.005} style={{ position: "relative" }}>
        <CircularSpotlightLoupe x={106} y={202} radius={42} color="#DC2626" delay={26} pulse />
        <div style={{ position: "absolute", left: 132, top: 210, pointerEvents: "none" }}>
          <PointerTapSticker tapFrame={34} delay={24} color="#DC2626" size={34} />
        </div>
        <div style={{ position: "absolute", left: 210, top: 215, pointerEvents: "none" }}>
          <HandDrawnArrow
            x1={150}
            y1={28}
            x2={20}
            y2={28}
            variant="curved"
            curveOffset={-14}
            color="#7C3AED"
            strokeWidth={3}
            delay={28}
            drawDuration={16}
            label="متعددة"
            width={170}
            height={52}
          />
        </div>
        <svg viewBox="0 0 620 278" style={{ width: "100%", height: 268, display: "block" }}>
          {/* Relationships lines: 4 exact relationships across 4 entities */}
          <line x1="158" y1="82" x2="452" y2="82" stroke="#0284C7" strokeWidth="2.5" />
          <line x1="100" y1="106" x2="100" y2="178" stroke="#7C3AED" strokeWidth="2.5" />
          <line x1="510" y1="106" x2="510" y2="178" stroke="#059669" strokeWidth="2.5" />
          <line x1="170" y1="190" x2="452" y2="92" stroke="#D97706" strokeWidth="2.5" />

          {/* Composite Address attached to Student */}
          <line x1="62" y1="195" x2="26" y2="238" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="26" y1="238" x2="10" y2="264" stroke="#0F172A" strokeWidth="1.3" />
          <line x1="26" y1="238" x2="58" y2="264" stroke="#0F172A" strokeWidth="1.3" />
          <ellipse cx="44" cy="238" rx="34" ry="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
          <text x="44" y="242" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="10.5" fontWeight="900" fill="#0369A1">العنوان</text>
          <ellipse cx="22" cy="266" rx="20" ry="9" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <text x="22" y="269" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="9" fontWeight="700" fill="#0F172A">شارع</text>
          <ellipse cx="66" cy="266" rx="20" ry="9" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <text x="66" y="269" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="9" fontWeight="700" fill="#0F172A">مدينة</text>

          {/* Multivalued Phones attached to Student */}
          <line x1="138" y1="226" x2="174" y2="250" stroke="#7C3AED" strokeWidth="1.6" />
          <ellipse cx="188" cy="256" rx="44" ry="14" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.8" />
          <ellipse cx="188" cy="256" rx="37" ry="10" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.4" />
          <text x="188" y="259" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="9.5" fontWeight="900" fill="#6D28D9">أرقام الهاتف</text>

          {/* PK Attribute linked to Department */}
          <ellipse cx="100" cy="22" rx="44" ry="13" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
          <text x="100" y="26" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="10" fontWeight="900" fill="#92400E" textDecoration="underline">كود القسم</text>
          <line x1="100" y1="35" x2="100" y2="58" stroke="#D97706" strokeWidth="1.5" />

          {/* Diamond: Dept -> Students (1:M) */}
          <polygon points="100,122 146,144 100,166 54,144" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" />
          <text x="100" y="148" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#5B21B6">ينتمي (1:M)</text>

          {/* Diamond: Dept -> Doctors (1:M) */}
          <polygon points="305,58 351,82 305,106 259,82" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <text x="305" y="86" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#0369A1">يعمل (1:M)</text>

          {/* Diamond: Doctors -> Courses (1:M) */}
          <polygon points="510,122 558,144 510,166 462,144" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="510" y="148" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#065F46">يشرح (1:M)</text>

          {/* Diamond: Student <-> Doctors (M:M) */}
          <polygon points="305,120 356,144 305,168 254,144" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.2" />
          <text x="305" y="148" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#92400E">يدرس (M:M)</text>

          {/* 4 Exact Entities */}
          <rect x="42" y="58" width="116" height="48" rx="10" fill={beat % 4 === 0 ? "#EEF2FF" : "#FFFFFF"} stroke="#4F46E5" strokeWidth="2.6" />
          <text x="100" y="80" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13.5" fontWeight="900" fill="#1E1B4B">القسم العلمي</text>
          <text x="100" y="97" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="10" fontWeight="700" fill="#4F46E5" textDecoration="underline">Dept_ID</text>

          <rect x="452" y="58" width="116" height="48" rx="10" fill={beat % 4 === 1 ? "#ECFDF5" : "#FFFFFF"} stroke="#059669" strokeWidth="2.6" />
          <text x="510" y="80" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13.5" fontWeight="900" fill="#064E3B">الدكتور</text>
          <text x="510" y="97" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="10" fontWeight="700" fill="#059669" textDecoration="underline">Doc_ID</text>

          <rect x="42" y="178" width="128" height="48" rx="10" fill={beat % 4 === 2 ? "#FEF2F2" : "#FFFFFF"} stroke="#DC2626" strokeWidth="2.6" />
          <text x="106" y="200" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13.5" fontWeight="900" fill="#7F1D1D">الطالب</text>
          <text x="106" y="217" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="10" fontWeight="700" fill="#DC2626" textDecoration="underline">Student_ID</text>

          <rect x="442" y="178" width="136" height="48" rx="10" fill={beat % 4 === 3 ? "#E0F2FE" : "#FFFFFF"} stroke="#0284C7" strokeWidth="2.6" />
          <text x="510" y="200" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13.5" fontWeight="900" fill="#0C4A6E">المادة الدراسية</text>
          <text x="510" y="217" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="10" fontWeight="700" fill="#0284C7" textDecoration="underline">Course_ID · Hours</text>
        </svg>
      </HeroStage>

      <CalloutBanner
        delay={18}
        icon="📝"
        title="العلاقات الأربع: القسم←طلاب (1:M) | القسم←دكاترة (1:M) | الدكتور←مواد (1:M) | الطالب↔دكاترة (M:M)."
        accent="#DC2626"
        bg="#FEF2F2"
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 12: DR. BASMA SHEET Q1-Q10
// =========================================================================
const Scene12SheetBasma = ({ from, duration }) => {
  const beat = useBeatIndex(duration, Math.max(3, Math.round(duration / 60)));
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
      a: "الشكل دائماً معين، ونكتب الدرجة (1:1 أو 1:M أو M:M) فوق الخطوط.",
      color: "#059669",
    },
  ];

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
      <ProceduralSfxCue name="tick" at={14} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={26} leadFrames={2} volume={0.16} />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
        <div style={{ flex: 1 }}>
          <HeroHeader
            mood="concept_thinking"
            badge="أسئلة الفصل الأول النموذجية"
            title={
              <>
                أبرز أفكار شيت{" "}
                <HighlighterSwipe color="#FEF08A" delay={10} duration={14} rtl>
                  الدكتورة بسمة
                </HighlighterSwipe>{" "}
                (1–10)
              </>
            }
            subtitle="الأسئلة المباشرة حول المستويات الثلاثة والعلاقات الدائرية وترميز المعين."
          />
        </div>
        <AnimatedSticker name="magnifying_glass" size={50} delay={6} entrance="pop" style={{ flexShrink: 0 }} />
      </div>

      <StaggerList
        items={qaCards}
        startFrame={6}
        stepFrames={10}
        gap={12}
        renderItem={(item, idx) => {
          const hi = beat % 3 === idx;
          return (
            <SurfaceCard
              padding="14px 16px"
              borderAccent={hi ? item.color : `${item.color}44`}
              bg={hi ? `${item.color}10` : "#FFFFFF"}
              style={{ fontFamily: FONT_AR }}
            >
              <div style={{ fontSize: 15.5, fontWeight: 900, color: item.color, marginBottom: 6 }}>
                ❓ {item.q}
              </div>
              <div style={{ fontSize: 14.8, fontWeight: 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.5 }}>
                ✓ {item.a}
              </div>
            </SurfaceCard>
          );
        }}
      />
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-start" }}>
        <StickerPillTag label="العلائقي الأكثر شيوعاً" icon="check" bg="#4F46E5" delay={22} idle="boil" rotateDeg={-1} />
      </div>

      <SmartCaption
        text="المعين للعلاقة والدرجة على الخط"
        keyword="المعين"
        accent="#0284C7"
        badge="✓"
        delay={18}
        bottom={46}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 13: CHAPTER 1 COMPARISONS & ROLES (Q11-Q16)
// =========================================================================
const Scene13Comparisons = ({ from, duration }) => {
  const beat = useBeatIndex(duration, Math.max(3, Math.round(duration / 60)));
  const comparisons = [
    {
      badge: "المقارنة 1",
      title: "الهرمي (Hierarchical) مقابل العلائقي (Relational)",
      body: "بنية شجرية محدودة المرونة (1:M فقط) مقابل جداول ثنائية الأبعاد مرنة وشائعة حديثاً.",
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
      <ProceduralSfxCue name="tick" at={14} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="bubble" at={22} leadFrames={2} volume={0.16} />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
        <div style={{ flex: 1 }}>
          <HeroHeader
            mood="concept_thinking"
            badge="استكمال شيت الفصل الأول"
            title="ثلاث مقارنات محورية تحسم الأسئلة المقالية"
            subtitle="اربط كلمات المفتاح الامتحانية بكل نموذج ودور تنظيمي."
          />
        </div>
        <AnimatedSticker name="monocle" size={50} delay={6} entrance="tumble" style={{ flexShrink: 0 }} />
      </div>

      <StaggerList
        items={comparisons}
        startFrame={6}
        stepFrames={10}
        gap={12}
        renderItem={(c, idx) => {
          const active = beat % 3 === idx;
          return (
            <SurfaceCard
              padding="13px 16px"
              borderAccent={active ? c.color : `${c.color}44`}
              bg={active ? `${c.color}0F` : "#FFFFFF"}
              style={{ fontFamily: FONT_AR }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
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
                <span style={{ fontSize: 15.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{c.title}</span>
              </div>
              <div style={{ fontSize: 14.5, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.5 }}>
                {c.body}
              </div>
            </SurfaceCard>
          );
        }}
      />
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-start" }}>
        <StickerPillTag label="العلائقي الأكثر شيوعاً" icon="check" bg="#4F46E5" delay={22} idle="boil" rotateDeg={-1} />
      </div>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <StickyNoteSticker
          title="قاعدة حسم المقالي"
          palette="sunburst"
          width={560}
          rotateDeg={-0.8}
          delay={22}
          showTape
        >
          تذكّر: <Ltr accent="#B45309">Data Admin</Ltr> للتخطيط الاستراتيجي، بينما الـ{" "}
          <Ltr accent="#DC2626">DBA</Ltr> للتنفيذ والأمان والأداء.
        </StickyNoteSticker>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 14: CHAPTER 1 COMPLETE & TRANSITION TO SQL
// =========================================================================
const Scene14SummaryOutro = ({ from, duration }) => {
  const pillars = [
    { label: <>الفرق بين البيانات والمعلومات، ومفهوم <Ltr accent="#4F46E5">DBMS</Ltr> والمعمارية الثلاثية.</> },
    { label: <>إتقان الرموز التسعة في <Ltr accent="#0284C7">ERD</Ltr> والتمييز بين <Ltr accent="#D97706">PK</Ltr> و <Ltr accent="#0284C7">FK</Ltr>.</> },
    { label: <>أنواع النظم الخمسة وأدوار الفريق ومسألة الجامعة <Ltr accent="#DC2626">1:M / M:M</Ltr>.</> },
    { label: "حل جميع أفكار شيت د. بسمة استعداداً للانتقال إلى لغة SQL." },
  ];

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
      <ProceduralSfxCue name="shimmer" at={18} leadFrames={2} volume={0.16} />
      <ProceduralSfxCue name="success" at={22} leadFrames={2} volume={0.17} />

      <div style={{ position: "relative", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
        <div style={{ flex: 1 }}>
          <HeroHeader
            mood="hook_excited"
            badge="الخطوة الأولى اكتملت بنجاح"
            title="تم تغطية الفصل الأول بنسبة 100%"
            subtitle="قبل الانتقال إلى بنك الأسئلة التفاعلي، تأكد من تثبيت الركائز الأربع:"
          />
          <div style={{ marginTop: 4 }}>
            <SocialBadge variant="verified" label="100% مكتمل" color="#059669" delay={14} />
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <ProgressRingSticker percent={100} label="الفصل ١" size={84} color="#10B981" delay={10} />
          <AnimatedSticker name="trophy" size={54} delay={6} entrance="pop" />
        </div>
        <div style={{ position: "absolute", left: 40, top: 20, pointerEvents: "none" }}>
          <ConfettiBurst triggerFrame={18} durationFrames={36} spread={130} />
          <SparkleCluster triggerFrame={20} durationFrames={30} radius={64} color="#10B981" accent="#F59E0B" />
        </div>
      </div>

      <StepChecklist steps={pillars} activeIdx={3} accent="#4F46E5" startFrame={6} stepFrames={8} />

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ flex: 1 }}>
          <CalloutBanner
            delay={24}
            icon="🚀"
            title="الفيديو القادم (فيديو ٢): مقدمة شاملة إلى لغة SQL وإصداراتها وأقسامها الأربعة!"
            accent="#059669"
            bg="#ECFDF5"
            pill={<PulseBadge label="إلى الاختبار ↓" accent="#7C3AED" bg="#EDE9FE" />}
          />
        </div>
        <AnimatedSticker name="rocket" size={54} delay={16} entrance="tumble" style={{ flexShrink: 0 }} />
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

const QuizQuestionWrapper = ({ item, qFrames, cdFrames, globalStart }) => {
  const frame = useCurrentFrame();
  const revealFrame = qFrames + cdFrames;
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
      <SceneStage gap={10}>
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
      </SceneStage>
      <div style={{ position: "absolute", left: 36, bottom: 72, pointerEvents: "none", zIndex: 18 }}>
        <AnimatedSticker name="thinking" size={44} delay={4} exitFrame={Math.max(8, revealFrame - 6)} entrance="pop" />
      </div>
      <div style={{ position: "absolute", left: 36, bottom: 72, width: 48, height: 48, pointerEvents: "none", zIndex: 18 }}>
        <AnimatedSticker name="check_mark" size={48} delay={revealFrame} entrance="pop" />
        <div style={{ position: "absolute", left: -120, top: -120, pointerEvents: "none" }}>
          <ConfettiBurst triggerFrame={revealFrame} durationFrames={30} spread={120} seed={item.id * 17 + 7} />
        </div>
        <div style={{ position: "absolute", left: 24, top: 24, pointerEvents: "none" }}>
          <SparkleCluster triggerFrame={revealFrame} durationFrames={26} radius={44} color="#10B981" accent="#F59E0B" />
        </div>
      </div>
      <ProceduralSfxCue name="pop" at={revealFrame} leadFrames={2} volume={0.15} />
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
        <QuizIntroSlide
          badge="بنك الأسئلة التفاعلي · الفصل الأول"
          title="14 سؤالاً متدرجاً مع عدّاد 4 ثوانٍ"
          subtitle="صح أم خطأ، اختيار من متعدد، ومسائل ERD ومفاتيح الجداول العملية."
        />
        <OrbitalDepthBackdrop accent="#7C3AED" secondary="#F59E0B" />
        <div style={{ position: "absolute", top: 112, left: 48, right: 48, display: "flex", justifyContent: "space-between", alignItems: "center", pointerEvents: "none", zIndex: 18 }}>
          <AnimatedSticker name="target" size={62} delay={8} entrance="pop" />
          <RibbonBannerSticker text="تحدي بنك الأسئلة" subtext="14 Qs" palette="violetPop" delay={12} rotateDeg={-1} />
          <AnimatedSticker name="alarm_clock" size={56} delay={16} entrance="tumble" />
        </div>
        <ProceduralSfxCue name="shimmer" at={6} leadFrames={0} volume={0.16} />
        <UniversalChrome
          mood="quiz_challenge"
          lessonLabel={LESSON_LABEL}
          sectionTitle="بنك الأسئلة التفاعلي (14 سؤالاً)"
          footerLabel={FOOTER_LABEL}
          sceneNum={15}
          totalScenes={TOTAL_SCENES}
          globalFrame={quizFrom}
          totalFrames={timings.totalFrames || 240}
          fps={timings.fps || 30}
        />
        <StudioFinishOverlay />
        <Audio src={staticFile("audio/quiz_intro.wav")} />
      </Sequence>

      {blocks.map((b) => (
        <Sequence key={b.item.id} from={b.start} durationInFrames={b.dur}>
          <QuizQuestionWrapper
            item={b.item}
            qFrames={b.qF}
            cdFrames={cd}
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
