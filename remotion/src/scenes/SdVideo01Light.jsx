import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  LIGHT_THEME,
  FONT_AR,
  FONT_MONO,
  LightCanvas,
  SceneStage,
  UniversalChrome,
  HeroHeader,
  SurfaceCard,
  CalloutBanner,
  SplitCompare,
  StepChecklist,
  LiveCodePanel,
  LiveOutputPanel,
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
import { SmartCaption } from "../components/motion";
import timings from "../timings.json";

const S = LIGHT_THEME.syntax;
const TOTAL_SCENES = 15;
const LESSON_LABEL = "تصميم البرامج · فيديو ١";
const FOOTER_LABEL = "BIS Level 3 · Software Design Video 01 · Ch1 Principles (v4_modern_light 4:5)";

const getScene = (scenes, key, fallbackFrom = 0, fallbackDuration = 240) => {
  const cfg = scenes && scenes[key];
  if (cfg && typeof cfg.from === "number" && typeof cfg.duration === "number") {
    return cfg;
  }
  return { from: fallbackFrom, duration: fallbackDuration };
};

const SceneShell = ({ mood, sectionTitle, sceneNum, from, children, audioFile }) => {
  const frame = useCurrentFrame();
  const totalFrames = timings.totalFrames || 240;
  const fps = timings.fps || 24;

  return (
    <AbsoluteFill>
      <LightCanvas mood={mood} />
      <UniversalChrome
        mood={mood}
        lessonLabel={LESSON_LABEL}
        sectionTitle={sectionTitle}
        footerLabel={FOOTER_LABEL}
        sceneNum={sceneNum}
        totalScenes={TOTAL_SCENES}
        globalFrame={from + frame}
        totalFrames={totalFrames}
        fps={fps}
      />
      <SceneStage gap={10}>{children}</SceneStage>
      {audioFile && <Audio src={staticFile(audioFile)} />}
    </AbsoluteFill>
  );
};

// =========================================================================
// SCENE 01: INTRO — WHAT IS A PROGRAM & PROGRAMMING LANGUAGE?
// =========================================================================
const Scene01IntroProgram = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const nodes = [
    { icon: "👨‍💻", title: "المبرمج", sub: "Human Logic", color: "#4F46E5" },
    { icon: "📝", title: "لغة البرمجة", sub: "Syntax + Semantics", color: "#0284C7" },
    { icon: "💻", title: "الحاسب الآلي", sub: "Execute Step-by-Step", color: "#7C3AED" },
    { icon: "✅", title: "النتائج", sub: "Solution Output", color: "#059669" },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="الفصل الأول: مبادئ كتابة برامج الحاسب"
      sceneNum={1}
      from={from}
      audioFile="audio/scene1.wav"
    >
      <HeroHeader
        mood="hook_excited"
        badge="الفيديو الأول · الفصل الأول (ص 2–12)"
        title="ما هو البرنامج وما هي لغة البرمجة؟"
        subtitle="البرنامج تسلسل دقيق من التعليمات لحل مشكلة، واللغة جسر التخاطب بين البشر والآلة."
      />

      <PipelineNodesDiagram nodes={nodes} activeIndex={beat} accent="#4F46E5" />

      <SplitCompare
        delay={8}
        left={{
          badge: "القواعد النحوية",
          title: <Ltr accent="#4F46E5">Syntax</Ltr>,
          accent: "#4F46E5",
          bg: "#EEF2FF",
          items: [
            "الشكل الصحيح لكتابة الأمر وعلامات الترقيم والأقواس.",
            "أول ما يكتشفه المترجم أو المفسر عند التشغيل.",
          ],
        }}
        right={{
          badge: "القواعد الدلالية",
          title: <Ltr accent="#059669">Semantics</Ltr>,
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "المعنى والمنطق الفعلي الذي ينفذه الحاسب من التعليمة.",
            "تربط مفردات اللغة بسلوك حقيقي يحقق الهدف المطلوب.",
          ],
        }}
      />

      <SmartCaption
        text="البرنامج = تعليمات متسلسلة تحل مشكلة"
        keyword="تعليمات متسلسلة"
        accent="#4F46E5"
        badge="!"
        delay={18}
        bottom={46}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 02: 5 AXES OF PROGRAMMING LANGUAGES CLASSIFICATION (FIG 1-1)
// =========================================================================
const Scene02FiveAxes = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 5);
  const axes = [
    { num: 1, ar: "مستوى الترميز", en: "Coding Level", desc: "منخفضة (الآلة والتجميع) · متوسطة (C) · عالية (Python / Java)", col: "#4F46E5" },
    { num: 2, ar: "طريقة معالجة التعليمات", en: "Execution Model", desc: "مترجمة (Compiled) · مفسرة (Interpreted) · هجينة (Hybrid / JIT)", col: "#0284C7" },
    { num: 3, ar: "أسلوب هيكلة الكود", en: "Paradigm", desc: "وظيفية (Functional) · إجرائية (Procedural) · كائنية التوجه (OOP)", col: "#059669" },
    { num: 4, ar: "مجالات الاستخدام", en: "Domain Scope", desc: "عامة الغرض (General Purpose) · خاصة الغرض (DSL)", col: "#D97706" },
    { num: 5, ar: "طريقة كتابة الأكواد", en: "Representation", desc: "نصية (Text-based) · رسومية مرئية (Scratch / Blockly / PLC)", col: "#7C3AED" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="تصنيف لغات البرمجة (شكل 1-1)"
      sceneNum={2}
      from={from}
      audioFile="audio/scene2.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="كتاب تصميم البرامج ص 3 + محاضرة د. إيهاب صبري"
        title="خريطة المحاور الخمسة لتصنيف لغات البرمجة"
        subtitle="كل لغة برمجة تُحدد هويتها ومكانتها عبر هذه المحاور الخمسة المعتمدة في المنهج."
      />

      <StaggerList
        items={axes}
        startFrame={4}
        stepFrames={6}
        gap={8}
        renderItem={(ax, idx) => {
          const active = beat === idx;
          return (
            <SurfaceCard
              padding="9px 13px"
              borderAccent={active ? ax.col : `${ax.col}40`}
              bg={active ? `${ax.col}10` : "#FFFFFF"}
              style={{ fontFamily: FONT_AR }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                <span style={{ fontSize: 15.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
                  {ax.num}. {ax.ar}
                </span>
                <Ltr accent={ax.col}>{ax.en}</Ltr>
              </div>
              <div style={{ fontSize: 12.8, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{ax.desc}</div>
            </SurfaceCard>
          );
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 03: AXIS 1 — LOW, MID, HIGH LEVEL (25 + 123 EXAMPLE, P.4-5)
// =========================================================================
const Scene03CodingLevels = ({ from }) => {
  const levels = [
    {
      title: "1. منخفضة: لغة الآلة (Machine Language)",
      code: "B82301  |  052500",
      desc: "اللغة الأصيلة الوحيدة التي يفهمها المعالج مباشرة بالنظام الثنائي (0 و 1).",
      col: "#DC2626",
    },
    {
      title: "2. منخفضة: لغة التجميع (Assembly)",
      code: "MOV AX, 123  |  ADD AX, 25",
      desc: "رموز مختصرة بدون حلقات أو شروط جاهزة وتحتاج برنامج المجمّع Assembler.",
      col: "#D97706",
    },
    {
      title: "3. عالية المستوى (Python / Java / C++)",
      code: "int num = 25 + 123;",
      desc: "قريبة من الإنجليزية، توفر الحلقات والشروط والإجرائيات وإدارة الذاكرة.",
      col: "#059669",
    },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="المحور الأول: مستوى الترميز"
      sceneNum={3}
      from={from}
      audioFile="audio/scene3.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="مقارنة مثال جمع 25 + 123 (ص 4–5)"
        title="من لغة الآلة إلى اللغات عالية المستوى"
        subtitle="كلما ارتفع المستوى ابتعدنا عن تفاصيل العتاد واقتربنا من صياغة البشر."
      />

      <StaggerList
        items={levels}
        startFrame={4}
        stepFrames={8}
        gap={9}
        renderItem={(lv) => (
          <SurfaceCard borderAccent={`${lv.col}55`} bg="#FFFFFF" padding="10px 14px" style={{ fontFamily: FONT_AR }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
              <span style={{ fontSize: 15, fontWeight: 900, color: lv.col }}>{lv.title}</span>
            </div>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 13.5, fontWeight: 700, background: "#0F172A", color: "#38BDF8", padding: "5px 10px", borderRadius: 8, marginBottom: 5 }}>
              {lv.code}
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{lv.desc}</div>
          </SurfaceCard>
        )}
      />

      <CalloutBanner
        icon="⚖️"
        title="لغة C متوسطة المستوى: تجمع سهولة الهياكل العالية مع إدارة الذاكرة والمؤشرات."
        pill={<Ltr accent="#4F46E5">Mid-Level C</Ltr>}
        accent="#4F46E5"
        bg="#EEF2FF"
        delay={22}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 04: AXIS 2 — COMPILED VS INTERPRETED (FIG 1-2 & 1-3)
// =========================================================================
const Scene04CompiledVsInterpreted = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 3);
  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="المحور الثاني: المترجم vs المفسّر"
      sceneNum={4}
      from={from}
      audioFile="audio/scene4.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="شكلا (2-1) و (3-1) في الكتاب ص 5–6"
        title="المترجم (Compiler) مقابل المفسّر (Interpreter)"
        subtitle="الفرق الجوهري بين ترجمة الملف كاملاً قبل التشغيل والتنفيذ سطراً بسطر."
      />

      <AnimatedFlowDiagram
        leftNode={{ icon: "📄", title: "hello.c", subtitle: "كود المصدر", color: "#4F46E5" }}
        rightNode={{ icon: "⚙️", title: "hello.exe", subtitle: "تنفيذ فائق", color: "#059669" }}
        forwardLabel="Compiler (All Code + Opt)"
        returnLabel="Catch Syntax Errors Before Run"
        activeStage={beat === 1 ? 2 : 0}
        forwardColor="#4F46E5"
        returnColor="#059669"
      />

      <SplitCompare
        delay={10}
        left={{
          badge: "اللغات المترجمة Compiled",
          title: "C / C++ / Go / Swift / COBOL",
          accent: "#4F46E5",
          bg: "#EEF2FF",
          items: [
            "يمسح الكود كاملاً ويحسّنه وينتج ملفاً تنفيذياً بلغة الآلة.",
            "سرعة تنفيذ فائقة ويلتقط أخطاء الصياغة قبل التشغيل.",
            "لا يشتغل البرنامج إطلاقاً إذا بقي خطأ نحو واحد.",
          ],
        }}
        right={{
          badge: "اللغات المفسّرة Interpreted",
          title: "Python / JS / Perl / MATLAB",
          accent: "#0284C7",
          bg: "#F0F9FF",
          items: [
            "يقرأ وينفذ سطراً بسطر مثل المترجم الشفهي الفوري.",
            "يبدأ التشغيل أسرع ويسهل تعديل الكود أثناء التطوير.",
            "أبطأ في التنفيذ ويتوقف فوراً عند مصادفة أول خطأ.",
          ],
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 05: HYBRID LANGUAGES (JIT) & RUNTIME CONCEPT
// =========================================================================
const Scene05HybridRuntime = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const stages = [
    { icon: "☕", title: "كود المصدر", sub: "Java / C# / F#", color: "#4F46E5" },
    { icon: "📦", title: "لغة وسيطة", sub: "Bytecode", color: "#0284C7" },
    { icon: "⚡", title: "المفسّر الفوري", sub: "JIT Compiler", color: "#D97706" },
    { icon: "🖥️", title: "المعالج CPU", sub: "Fast Runtime", color: "#059669" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="اللغات الهجينة وزمن التنفيذ Runtime"
      sceneNum={5}
      from={from}
      audioFile="audio/scene5.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="أمثلة الهجينة: Java · C# · F# · VB · Erlang"
        title="كيف تجمع اللغات الهجينة بين السرعة والمرونة؟"
        subtitle="مرحلة وسيطة إلى Bytecode ثم تحسين فوري بالمعالج عبر JIT Compiler."
      />

      <PipelineNodesDiagram nodes={stages} activeIndex={beat} accent="#0284C7" />

      <SurfaceCard borderAccent="#4F46E566" bg="#EEF2FF" padding="12px 15px" style={{ fontFamily: FONT_AR }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <span style={{ fontSize: 16.5, fontWeight: 900, color: "#312E81" }}>مصطلح امتحاني مهم: زمن التنفيذ</span>
          <Ltr accent="#4F46E5">Runtime</Ltr>
        </div>
        <div style={{ fontSize: 13.8, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.55 }}>
          هو الزمن الحقيقي لتنفيذ التعليمات البرمجية فعلياً على الحاسب الآلي:
        </div>
      </SurfaceCard>

      <SplitCompare
        delay={12}
        left={{
          badge: "في المترجمة Compiled",
          title: "أخطاء تشغيل أقل",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "لا يبدأ Runtime إلا بعد انتهاء المترجم من تنقيح الكود وتحويله للآلة.",
          ],
        }}
        right={{
          badge: "في المفسّرة Interpreted",
          title: "زمن التنفيذ = القراءة",
          accent: "#D97706",
          bg: "#FFFBEB",
          items: [
            "زمن التنفيذ هو نفسه زمن قراءة وتفسير الكود سطراً بسطر.",
          ],
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 06: AXIS 3 — FUNCTIONAL VS PROCEDURAL PROGRAMMING
// =========================================================================
const Scene06FunctionalVsProcedural = ({ from }) => {
  const fsharpCode = [
    [{ t: "// Functional F# (No traditional loops)", c: S.comment }],
    [{ t: "printfn ", c: S.keyword, b: true }, { t: "\"Hello, world!\"", c: S.string }],
  ];
  const cCode = [
    [{ t: "/* Procedural C (p. 8) */", c: S.comment }],
    [{ t: "#include ", c: S.keyword }, { t: "<stdio.h>", c: S.string }],
    [{ t: "int ", c: S.keyword, b: true }, { t: "main", c: S.func }, { t: "() { ", c: S.plain }, { t: "printf", c: S.func }, { t: "(\"Hello\"); }", c: S.string }],
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="المحور الثالث: الوظيفية vs الإجرائية"
      sceneNum={6}
      from={from}
      audioFile="audio/scene6.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="أسلوب هيكلة الكود (ص 7–8)"
        title="البرمجة الوظيفية مقابل البرمجة الإجرائية"
        subtitle="دوال تعاودية خالية من الثغرات مقابل إجرائيات تعتمد التسلسل والحلقات."
      />

      <SplitCompare
        delay={6}
        left={{
          badge: "الوظيفية Functional",
          title: "F# · Haskell · Erlang · Elixir · Lisp",
          accent: "#7C3AED",
          bg: "#F5F3FF",
          items: [
            "تجمع التعليمات في دوال تقبل وسطاء وتعيد قيماً.",
            "لا تستخدم حلقات أو شروطاً تقليدية بل الدوال التعاودية Recursion.",
            "تكاد تخلو من الثغرات وتتفوق في البرمجة المتوازية.",
          ],
        }}
        right={{
          badge: "الإجرائية Procedural",
          title: "C · Pascal · Fortran · BASIC",
          accent: "#0284C7",
          bg: "#F0F9FF",
          items: [
            "تُجمع التعليمات في إجرائيات تُستدعى في أي موضع.",
            "تسمح بالكامل بالتسلسل والحلقات والعبارات الشرطية.",
            "أسلوب كلاسيكي منظم لتقسيم المهام الكبيرة إلى إجراءات.",
          ],
        }}
      />

      <LiveCodePanel
        filename="fsharp_vs_c.txt"
        languageBadge="F# & C"
        lines={[...fsharpCode, ...cCode]}
        charsPerFrame={2.5}
        startFrame={10}
        accent="#059669"
        fontSize={12.8}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 07: AXIS 3 CONT. — OOP (ENCAPSULATION, INHERITANCE, POLYMORPHISM)
// =========================================================================
const Scene07OopPillars = ({ from }) => {
  const csharpLines = [
    [{ t: "// C# OOP Example (p. 9)", c: S.comment }],
    [{ t: "class ", c: S.keyword, b: true }, { t: "Program ", c: S.func }, { t: "{ ", c: S.plain }, { t: "static void ", c: S.keyword }, { t: "Main", c: S.func }, { t: "() {", c: S.plain }],
    [{ t: "  Console.WriteLine(", c: S.func }, { t: "\"Hello, World!\"", c: S.string }, { t: "); } }", c: S.plain }],
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="البرمجة كائنية التوجه OOP"
      sceneNum={7}
      from={from}
      audioFile="audio/scene7.wav"
    >
      <HeroHeader
        mood="hook_excited"
        badge="Python · Java · C++ · C# · Ruby · Swift"
        title="تغليف الكائنات والوراثة وتعدد الأشكال"
        subtitle="كل كائن يغلف المتغيرات والعمليات في وحدة مستقلة قابلة لإعادة الاستخدام."
      />

      <SplitCompare
        delay={5}
        left={{
          badge: "1. الوراثة Inheritance",
          title: "أب: مركبات -> سيارة وزورق",
          accent: "#4F46E5",
          bg: "#EEF2FF",
          items: [
            "يرث الابن الصفات المشتركة كالمحرك والهيكل من الكائن الأب.",
            "يحتفظ كل كائن بصفاته ووظائفه الخاصة به.",
          ],
        }}
        right={{
          badge: "2. تعدد الأشكال Polymorphism",
          title: "نفس الدالة: التحرك()",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "نفس اسم الإجرائية لوظيفة مشتركة بين كائنات مختلفة.",
            "القط (يمشي على اليابسة) والسمكة (تسبح في الماء).",
          ],
        }}
      />

      <LiveCodePanel
        filename="Program.cs"
        languageBadge="C# OOP"
        lines={csharpLines}
        charsPerFrame={2.4}
        startFrame={10}
        accent="#4F46E5"
        fontSize={12.8}
      />

      <SmartCaption
        text="الكائن يجمع الصفات والوظائف معاً"
        keyword="الصفات والوظائف"
        accent="#4F46E5"
        badge="✓"
        delay={20}
        bottom={46}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 08: AXES 4 & 5 — SCOPE (GENERAL/DSL) & WRITING STYLE (TEXT/VISUAL)
// =========================================================================
const Scene08ScopeAndVisual = ({ from }) => (
  <SceneShell
    mood="concept_thinking"
    sectionTitle="مجالات الاستخدام وطريقة كتابة الأكواد"
    sceneNum={8}
    from={from}
    audioFile="audio/scene8.wav"
  >
    <HeroHeader
      mood="concept_thinking"
      badge="المحوران الرابع والخامس (ص 9–10)"
      title="لغات عامة مقابل خاصة، ونصية مقابل رسومية"
      subtitle="من برمجة الأردوينو وراسبيري باي إلى المكعبات الرسومية والمتحكمات المنطقية."
    />

    <SplitCompare
      delay={4}
      left={{
        badge: "محور 4: عامة الغرض General",
        title: "Python · Java · C · C++ · Ruby",
        accent: "#059669",
        bg: "#ECFDF5",
        items: [
          "الويب والذكاء الاصطناعي والروبوتات واللوحات الإلكترونية.",
          "Arduino: لغات C / C++ / Java.",
          "Raspberry Pi: لغة Python (و Scratch).",
        ],
      }}
      right={{
        badge: "محور 4: خاصة الغرض DSL",
        title: "مهام وأنظمة محددة بكفاءة",
        accent: "#D97706",
        bg: "#FFFBEB",
        items: [
          "Kotlin (أندرويد) · Swift / Objective-C (آبل).",
          "PHP / ASP.Net (خادم الويب).",
          "SQL (قواعد البيانات) · Verilog (العتاد).",
        ],
      }}
    />

    <SurfaceCard borderAccent="#7C3AED66" bg="#F5F3FF" padding="11px 14px" style={{ fontFamily: FONT_AR }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
        <span style={{ fontSize: 15.5, fontWeight: 900, color: "#5B21B6" }}>محور 5: طريقة كتابة الأكواد</span>
        <Ltr accent="#7C3AED">Text vs Visual</Ltr>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <div style={{ flex: 1, background: "#FFFFFF", padding: "8px 10px", borderRadius: 10, border: "1px solid #DDD6FE", fontSize: 13, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>
          ⌨️ <b style={{ color: "#0F172A" }}>نصية (Text):</b> تُكتب كأوامر ونصوص برمجية مثل Python و C.
        </div>
        <div style={{ flex: 1, background: "#FFFFFF", padding: "8px 10px", borderRadius: 10, border: "1px solid #DDD6FE", fontSize: 13, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>
          🧩 <b style={{ color: "#0F172A" }}>رسومية (Visual):</b> سحب وربط الكتل كـ Scratch و Blockly و Alice، أو Ladder و FBD لبرمجة PLC.
        </div>
      </div>
    </SurfaceCard>
  </SceneShell>
);

// =========================================================================
// SCENE 09: 6 STAGES OF PROGRAM PLANNING (STAGES 1-3)
// =========================================================================
const Scene09Stages1To3 = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 3);
  const steps = [
    { num: 1, label: "فهم وتحديد وتحليل المشكلة: معرفة المعطيات والنتيجة المطلوبة (مثال السيارة: 700 ألف - 300 ألف = عجز 400 ألف جنيه)." },
    { num: 2, label: "إعداد خطة الحل (الخوارزمية): خطوات منطقية كاملة ومفصلة ومحدودة نسبةً للخوارزمي (مثال صب كوب اللبن وفحص فراغ الكرتونة)." },
    { num: 3, label: "تصميم مخطط الانسياب (Flowchart): تمثيل منطق الحل بصرياً بأشكال قياسية قبل كتابة الكود." },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="مراحل تخطيط البرنامج (1 إلى 3)"
      sceneNum={9}
      from={from}
      audioFile="audio/scene9.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="مراحل حل المشكلة الست · النصف الأول (ص 10–11)"
        title="التفكير المنطقي يسبق كتابة الكود دائماً"
        subtitle="ثلاث مراحل ذهنية وتصميمية تضمن سلامة منطق الحل قبل لمس لوحة المفاتيح."
      />

      <StepChecklist steps={steps} activeIdx={beat} accent="#059669" startFrame={4} stepFrames={8} />

      <CalloutBanner
        icon="🥛"
        title="قاعدة الخوارزمية: خطوات محدودة ومرتبة تعالج الاحتمالات الاستثنائية كفراغ الكرتونة."
        pill={<Ltr accent="#059669">Algorithm</Ltr>}
        accent="#059669"
        bg="#ECFDF5"
        delay={24}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 10: 6 STAGES OF PROGRAM PLANNING (STAGES 4-6 + INFOGRAPHIC ERRATUM)
// =========================================================================
const Scene10Stages4To6 = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 3);
  const steps = [
    { num: 4, label: "كتابة البرنامج الفعلي: تحويل التصميم إلى كود بلغة مناسبة مثل Python ثم ترجمته أو تفسيره." },
    { num: 5, label: "اختبار وتصحيح الأخطاء: الأخطاء تسمى عللاً (Bugs) وعملية اكتشافها وإصلاحها تسمى (Debugging)." },
    { num: 6, label: "توثيق البرنامج (Documentation): كتابة ملفات المساعدة والتعليقات الداخلية لصيانته مستقبلاً." },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="مراحل التنفيذ والتوثيق (4 إلى 6)"
      sceneNum={10}
      from={from}
      audioFile="audio/scene10.wav"
    >
      <HeroHeader
        mood="warning_pitfall"
        badge="مراحل حل المشكلة الست · النصف الثاني (ص 11)"
        title="من كتابة الكود إلى Debugging والتوثيق"
        subtitle="التوثيق يحفظ جهد الصيانة والتطوير رغم أن كثيراً من المبرمجين يغفلون عنه."
      />

      <StepChecklist steps={steps} activeIdx={beat} accent="#4F46E5" startFrame={4} stepFrames={8} />

      <CalloutBanner
        icon="⚠️"
        title="تنبيه الإنفوجرافيك: المربع 6 كرر سهواً (تحليل المشكلة)، لكن الصحيح في الكتاب هو (التوثيق)."
        pill={<Ltr accent="#DC2626">Erratum Fix</Ltr>}
        accent="#DC2626"
        bg="#FEF2F2"
        delay={22}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 11: PROGRAMMING ERRORS — SYNTAX VS RUNTIME VS LOGICAL
// =========================================================================
const Scene11ErrorTypes = ({ from }) => {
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

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="أنواع الأخطاء البرمجية الثلاثة"
      sceneNum={11}
      from={from}
      audioFile="audio/scene11.wav"
    >
      <HeroHeader
        mood="warning_pitfall"
        badge="ص 11–12 + الإنفوجرافيك + بنك الأسئلة"
        title="النحوية (Syntax) والتشغيلية (Runtime) والمنطقية"
        subtitle="الخطأ المنطقي أخطر الأنواع لأنه لا يوقف البرنامج وقد يعطي نتائج خاطئة بصمت."
      />

      <LiveCodePanel filename="error_demo.py" languageBadge="p. 12 Example" lines={errLines} charsPerFrame={2.5} startFrame={4} accent="#DC2626" fontSize={12.8} />
      <LiveOutputPanel title="PYTHON CONSOLE" badge="Compare" accent="#DC2626" rows={outRows} startFrame={16} revealIntervalFrames={10} fontSize={12.4} />

      <SplitCompare
        delay={12}
        left={{
          badge: "نحوية Syntax & تشغيل Runtime",
          title: "يكتشفها النظام ويوقف التشغيل",
          accent: "#D97706",
          bg: "#FFFBEB",
          items: [
            "Syntax: مخالفة قواعد اللغة مثل PRINT HELLO.",
            "Runtime: يظهر أثناء التنفيذ كالقسمة على 0 أو فتح ملف مفقود.",
          ],
        }}
        right={{
          badge: "منطقية Logical (الأخطر!)",
          title: "نتائج خاطئة دون رسالة خطأ",
          accent: "#DC2626",
          bg: "#FEF2F2",
          items: [
            "خلل في التصميم مثل الطرح (-) بدلاً من الجمع (+).",
            "يُكتشف فقط بالاختبار المتكرر ببيانات واقعية.",
          ],
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 12: CONNECTING LECTURE 1 + 13-PAGE SUMMARY + ERRATA
// =========================================================================
const Scene12LectureAndSummary = ({ from }) => {
  const items = [
    { icon: "✅", title: "لغة الآلة والـ Assembler والـ JIT", desc: "الآلة مباشرة بلا مترجم، التجميع عبر Assembler، والهجينة عبر Bytecode + JIT.", col: "#059669" },
    { icon: "🌐", title: "أمثلة إضافية للغات خاصة الغرض (DSL)", desc: "SQL لقواعد البيانات، HTML و CSS للويب، و Verilog لتصميم العتاد.", col: "#0284C7" },
    { icon: "🔧", title: "تصحيح شريحة الملخص المصور حول C++", desc: "وردت C++ في العمودين سهواً؛ التصنيف الأدق أنها عالية المستوى مع تحكم متوسط بالذاكرة.", col: "#DC2626" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="ربط محاضرة 1 والملخص المصور"
      sceneNum={12}
      from={from}
      audioFile="audio/scene12.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="تكامل المصادر: المحاضرة (14 شريحة) + الملخص (13 صفحة)"
        title="نقاط التطابق والإضافات المعتمدة للامتحان"
        subtitle="دمج كامل لشرائح د. إيهاب صبري مع تصحيح الهفوات المطبعية في الملخص."
      />

      <StaggerList
        items={items}
        startFrame={4}
        stepFrames={8}
        gap={10}
        renderItem={(it) => (
          <SurfaceCard borderAccent={`${it.col}55`} bg="#FFFFFF" padding="11px 14px" style={{ fontFamily: FONT_AR }}>
            <div style={{ fontSize: 15.5, fontWeight: 900, color: it.col, marginBottom: 4 }}>
              {it.icon} {it.title}
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.5 }}>{it.desc}</div>
          </SurfaceCard>
        )}
      />

      <SmartCaption
        text="دقة التصنيف العلمي تمنع اللبس"
        keyword="دقة التصنيف"
        accent="#059669"
        badge="✓"
        delay={22}
        bottom={46}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 13: CH1 QUESTION BANK (150 QUESTIONS) TOP EXAM TRAPS
// =========================================================================
const Scene13ExamTraps = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 5);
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
      sectionTitle="تريكات بنك أسئلة الفصل الأول (150 سؤالاً)"
      sceneNum={13}
      from={from}
      audioFile="audio/scene13.wav"
    >
      <HeroHeader
        mood="warning_pitfall"
        badge="100 صح/خطأ · 40 اختيار من متعدد · 10 مقالي"
        title="أعلى 5 أفكار وفخاخ متكررة في بنك الفصل الأول"
        subtitle="راجع هذه النقاط بدقة لأنها تُمثل جوهر أسئلة الامتحانات السابقة."
      />

      <StepChecklist steps={traps} activeIdx={beat} accent="#DC2626" startFrame={4} stepFrames={6} />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 14: OUTRO & ROADMAP TO VIDEO 02
// =========================================================================
const Scene14Outro = ({ from }) => (
  <SceneShell
    mood="hook_excited"
    sectionTitle="ختام الفصل الأول والتمهيد للثاني"
    sceneNum={14}
    from={from}
    audioFile="audio/scene14.wav"
  >
    <HeroHeader
      mood="hook_excited"
      badge="اكتمل الفصل الأول 100%"
      title="ملخص رحلتك في الفيديو الأول وخطة التالي"
      subtitle="جاهز الآن لاختبار مستواك في 14 سؤالاً ثم الانطلاق إلى الخوارزميات وخرائط التدفق."
    />

    <SplitCompare
      delay={6}
      left={{
        badge: "ما أنجزناه اليوم ✓",
        title: "أساسيات البرمجة وحل المشكلات",
        accent: "#059669",
        bg: "#ECFDF5",
        items: [
          "تعريف البرنامج و Syntax / Semantics.",
          "المحاور الخمسة لتصنيف اللغات.",
          "المراحل الست للحل وأنواع الأخطاء.",
        ],
      }}
      right={{
        badge: "الفيديو القادم (فيديو ٢)",
        title: "الخوارزميات وخرائط التدفق",
        accent: "#4F46E5",
        bg: "#EEF2FF",
        items: [
          "الرموز التسعة القياسية لـ Flowcharts.",
          "إرشادات الرسم و Pseudo-code و Desk Tracing.",
          "المسائل التطبيقية الخمس كاملة.",
        ],
      }}
    />

    <CalloutBanner
      icon="🎯"
      title="الآن اختبر إتقانك في بنك الأسئلة التفاعلي (14 سؤالاً + عداد 4 ثوانٍ)."
      pill={<PulseBadge label="ابدأ التحدي" accent="#7C3AED" bg="#EDE9FE" />}
      accent="#7C3AED"
      bg="#F5F3FF"
      delay={18}
    />
  </SceneShell>
);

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
    takeaway: "لغة التجميع منخفضة المستوى (MOV / ADD)، بينما Python و Java عاليتا المستوى.",
  },
  {
    id: 3,
    q: "صح أم خطأ: يبدأ المبرمج بكتابة الكود البرمجي قبل تحديد المشكلة ووضع الخوارزمية لتوفير الوقت.",
    opts: [{ k: "أ", t: "صح" }, { k: "ب", t: "خطأ" }],
    correct: 1,
    takeaway: "الترتيب الصحيح: تحديد المشكلة -> الخوارزمية -> مخطط الانسياب -> كتابة الكود.",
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
    takeaway: "اللغات الوظيفية تعتمد على الدوال التعاودية Recursion بدلاً من الحلقات والشروط التقليدية.",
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
    takeaway: "Java (وكذلك C# و F#) تترجم إلى Bytecode ثم يُحسّنها JIT أثناء التشغيل.",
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
    takeaway: "Kotlin لنظام Android، و Swift لـ iOS، و PHP/ASP.Net لخادم الويب.",
  },
  {
    id: 9,
    q: <>تُصنف لغتا <Ltr accent="#7C3AED">Scratch / Blockly</Ltr> وفق محور طريقة كتابة الأكواد ضمن:</>,
    opts: [
      { k: "أ", t: "اللغات منخفضة المستوى" },
      { k: "ب", t: "اللغات الرسومية / المرئية (Visual)" },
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
      { k: "أ", t: "خطأ منطقي برسالة ZeroDivisionError" },
      { k: "ب", t: "خطأ نحوي (Syntax) برسالة NameError لمخالفة print(\"Hello\")" },
      { k: "ج", t: "خطأ توثيق فقط" },
      { k: "د", t: "لا يحدث أي خطأ" },
    ],
    correct: 1,
    takeaway: "بايثون حساسة للأحرف وتتطلب print صغيرة مع أقواس وعلامات تنصيص.",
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
      { k: "أ", t: "Raspberry Pi بـ Python (أو Scratch)، و Arduino بـ C / C++ / Java" },
      { k: "ب", t: "كلاهما يُبرمج بلغة SQL فقط" },
    ],
    correct: 0,
    takeaway: "الكتاب ص 9–10: Python و Scratch لراسبيري باي، و C/C++/Java للأردوينو.",
  },
];

const QuizQuestionWrapper = ({ item, qFrames, cdFrames, globalStart }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <LightCanvas mood="quiz_challenge" />
      <UniversalChrome
        mood="quiz_challenge"
        lessonLabel={LESSON_LABEL}
        sectionTitle={`بنك الأسئلة · سؤال ${item.id} من ${QUIZ_ITEMS.length}`}
        footerLabel={FOOTER_LABEL}
        sceneNum={TOTAL_SCENES}
        totalScenes={TOTAL_SCENES}
        globalFrame={globalStart + frame}
        totalFrames={timings.totalFrames || 240}
        fps={timings.fps || 24}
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
    </AbsoluteFill>
  );
};

const SceneQuizBank = ({ cfg }) => {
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
          title="14 سؤالاً متدرجاً في مبادئ البرمجة وحل المشكلات"
          subtitle="تصنيف اللغات، Compiler vs Interpreter، مراحل الحل الست، وأنواع الأخطاء."
        />
        <UniversalChrome
          mood="quiz_challenge"
          lessonLabel={LESSON_LABEL}
          sectionTitle="بنك الأسئلة التفاعلي (14 سؤالاً)"
          footerLabel={FOOTER_LABEL}
          sceneNum={TOTAL_SCENES}
          totalScenes={TOTAL_SCENES}
          globalFrame={quizFrom}
          totalFrames={timings.totalFrames || 240}
          fps={timings.fps || 24}
        />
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
export const SdVideo01Light = () => {
  const sc = timings.scenes || {};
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
      <Sequence from={s1.from} durationInFrames={s1.duration}>
        <Scene01IntroProgram from={s1.from} duration={s1.duration} />
      </Sequence>
      <Sequence from={s2.from} durationInFrames={s2.duration}>
        <Scene02FiveAxes from={s2.from} duration={s2.duration} />
      </Sequence>
      <Sequence from={s3.from} durationInFrames={s3.duration}>
        <Scene03CodingLevels from={s3.from} />
      </Sequence>
      <Sequence from={s4.from} durationInFrames={s4.duration}>
        <Scene04CompiledVsInterpreted from={s4.from} duration={s4.duration} />
      </Sequence>
      <Sequence from={s5.from} durationInFrames={s5.duration}>
        <Scene05HybridRuntime from={s5.from} duration={s5.duration} />
      </Sequence>
      <Sequence from={s6.from} durationInFrames={s6.duration}>
        <Scene06FunctionalVsProcedural from={s6.from} />
      </Sequence>
      <Sequence from={s7.from} durationInFrames={s7.duration}>
        <Scene07OopPillars from={s7.from} />
      </Sequence>
      <Sequence from={s8.from} durationInFrames={s8.duration}>
        <Scene08ScopeAndVisual from={s8.from} />
      </Sequence>
      <Sequence from={s9.from} durationInFrames={s9.duration}>
        <Scene09Stages1To3 from={s9.from} duration={s9.duration} />
      </Sequence>
      <Sequence from={s10.from} durationInFrames={s10.duration}>
        <Scene10Stages4To6 from={s10.from} duration={s10.duration} />
      </Sequence>
      <Sequence from={s11.from} durationInFrames={s11.duration}>
        <Scene11ErrorTypes from={s11.from} />
      </Sequence>
      <Sequence from={s12.from} durationInFrames={s12.duration}>
        <Scene12LectureAndSummary from={s12.from} />
      </Sequence>
      <Sequence from={s13.from} durationInFrames={s13.duration}>
        <Scene13ExamTraps from={s13.from} duration={s13.duration} />
      </Sequence>
      <Sequence from={s14.from} durationInFrames={s14.duration}>
        <Scene14Outro from={s14.from} />
      </Sequence>
      <Sequence from={qz.from} durationInFrames={qz.duration}>
        <SceneQuizBank cfg={qz} />
      </Sequence>
    </AbsoluteFill>
  );
};
