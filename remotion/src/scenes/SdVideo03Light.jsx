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
  PipelineNodesDiagram,
  InteractiveQuizCard,
  QuizIntroSlide,
  SpringReveal,
  StaggerList,
  Ltr,
  useBeatIndex,
} from "../lib";
import { SmartCaption } from "../components/motion";
import timings from "../timings.json";

const S = LIGHT_THEME.syntax;
const TOTAL_SCENES = 16;
const LESSON_LABEL = "تصميم البرامج · فيديو ٣";
const FOOTER_LABEL = "BIS Level 3 · Software Design Video 03 · Ch3 & Ch4 Python Intro (v4_modern_light 4:5)";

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
// SCENE 01: PYTHON INTRO & 7 BENEFITS + 4 PLATFORMS
// =========================================================================
const Scene01PythonBenefits = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const benefits = [
    { num: 1, label: "بناء بسيط قريب من الإنجليزية يسهل قراءته" },
    { num: 2, label: "إنتاجية عالية بأسطر كود أقل مقارنة بـ C++ / Java" },
    { num: 3, label: "مكتبة قياسية ضخمة قابلة لإعادة الاستخدام" },
    { num: 4, label: "سهولة الدمج مع لغات C و C++ و Java" },
    { num: 5, label: "مجتمع داعم بالملايين وموارد تعليمية وفيرة" },
    { num: 6, label: "قابلة للنقل عبر Windows / macOS / Linux / Unix" },
  ];
  const osNodes = [
    { icon: "🪟", title: "Windows", sub: "Supported", color: "#0284C7" },
    { icon: "🍎", title: "macOS", sub: "Supported", color: "#4F46E5" },
    { icon: "🐧", title: "Linux", sub: "Supported", color: "#059669" },
    { icon: "🖥️", title: "Unix", sub: "Supported", color: "#7C3AED" },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="الفصلان 3 و 4: مقدمة بايثون"
      sceneNum={1}
      from={from}
      audioFile="audio/scene1.wav"
    >
      <HeroHeader
        mood="hook_excited"
        badge="الفيديو الثالث · الفصل الثالث (ص 21–30)"
        title="لماذا يختار المبرمجون لغة بايثون (Python)؟"
        subtitle="لغة عالية المستوى، مفسّرة، مفتوحة المصدر، متعددة الاستخدامات والمنصات."
      />

      <StepChecklist steps={benefits} activeIdx={beat} accent="#4F46E5" startFrame={4} stepFrames={5} />

      <PipelineNodesDiagram nodes={osNodes} activeIndex={beat} accent="#059669" />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 02: WEB, AUTOMATION (8 TASKS), DATA SCIENCE VS ML
// =========================================================================
const Scene02PythonDomains1 = ({ from }) => {
  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="مجالات استخدام بايثون (1–3)"
      sceneNum={2}
      from={from}
      audioFile="audio/scene2.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="أتمتة المهام + علم البيانات مقابل تعلم الآلة"
        title="الويب والأتمتة وعلم البيانات وتعلم الآلة"
        subtitle="فهم دقيق لـ 8 مهام أتمتة يومية والفرق الامتحاني بين Data Science و ML."
      />

      <SurfaceCard borderAccent="#0284C755" bg="#F0F9FF" padding="10px 14px" style={{ fontFamily: FONT_AR }}>
        <div style={{ fontSize: 14.5, fontWeight: 900, color: "#0369A1", marginBottom: 4 }}>
          1. تطوير الويب (Server-Side) + 2. أتمتة المهام النصية (Scripting)
        </div>
        <div style={{ fontSize: 12.8, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.5 }}>
          إعادة تسمية ملفات دفعة واحدة · تحويل نوع ملف · إزالة الكلمات المكررة · إرسال البريد · تحليل السجلات · البحث عن الأخطاء.
        </div>
      </SurfaceCard>

      <SplitCompare
        delay={8}
        left={{
          badge: "استخراج المعرفة",
          title: <Ltr accent="#4F46E5">Data Science</Ltr>,
          accent: "#4F46E5",
          bg: "#EEF2FF",
          items: [
            "تنظيف البيانات (Data Cleaning) وإصلاح الناقص.",
            "استخراج الميزات وعنونتها (Data Labeling).",
            "التصور بالمخططات (Visualization) لفهم الأنماط.",
          ],
        }}
        right={{
          badge: "التدريب والتنبؤ",
          title: <Ltr accent="#059669">Machine Learning</Ltr>,
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "تدريب الحاسوب على البيانات التاريخية.",
            "بناء مصنّفات ذكية (ML Classifiers).",
            "إنتاج تنبؤات وتصنيفات دقيقة تلقائياً.",
          ],
        }}
      />

      <SmartCaption
        text="Data Science تنظيف وتصوّر · ML تنبؤ وتدريب"
        keyword="تنبؤ وتدريب"
        accent="#059669"
        badge="✓"
        delay={16}
        bottom={46}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 03: SOFTWARE DEV & TESTING / CI-CD
// =========================================================================
const Scene03DevTestingCiCd = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const cicdNodes = [
    { icon: "✍️", title: "كتابة الكود", sub: "Code Change", color: "#4F46E5" },
    { icon: "🧪", title: "أطر الاختبار", sub: "Unittest / Robot", color: "#0284C7" },
    { icon: "⚙️", title: "تشغيل تلقائي", sub: "Travis CI / Jenkins", color: "#D97706" },
    { icon: "✅", title: "تقرير المطابقة", sub: "Actual vs Expected", color: "#059669" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="تطوير البرامج واختبارها (CI/CD)"
      sceneNum={3}
      from={from}
      audioFile="audio/scene3.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="المجالان الرابع والخامس (ص 23–24)"
        title="من بناء التطبيقات إلى الاختبار التلقائي CI/CD"
        subtitle="التحقق من تطابق النتائج الواقعية مع المتوقعة تلقائياً عند كل تعديل بالكود."
      />

      <SplitCompare
        delay={4}
        left={{
          badge: "المجال الرابع",
          title: "تطوير البرامج",
          accent: "#4F46E5",
          bg: "#EEF2FF",
          items: [
            "تتبع الأخطاء وإنشاء البرامج تلقائياً.",
            "إدارة المشروعات وتطوير النماذج الأولية.",
            "واجهات سطح المكتب GUI وتطوير الألعاب.",
          ],
        }}
        right={{
          badge: "المجال الخامس",
          title: "نظم اختبار البرامج",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "أطر الاختبار: Unittest و Robot و PyUnit.",
            "أدوات التكامل المستمر CI/CD: Travis CI و Jenkins.",
            "تؤتمت الاختبارات (لا تمنعها!) فور كل تعديل.",
          ],
        }}
      />

      <PipelineNodesDiagram nodes={cicdNodes} activeIndex={beat} accent="#0284C7" />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 04: PYTHON HISTORY (1989 -> 3.13) & 5 FEATURES
// =========================================================================
const Scene04HistoryFeatures = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const timeline = [
    { icon: "🇳🇱", title: "1989 · CWI", sub: "Guido van Rossum", color: "#4F46E5" },
    { icon: "🚀", title: "1991 · v0.9.0", sub: "1994 v1.0 map/filter", color: "#0284C7" },
    { icon: "🌐", title: "2000 · v2.0", sub: "Unicode (end 2.7.18)", color: "#D97706" },
    { icon: "🐍", title: "2008 · v3.0", sub: "Latest in Book: 3.13", color: "#059669" },
  ];
  const features = [
    { num: 1, label: "مفسّرة (Interpreted): تنفيذ سطراً بسطر" },
    { num: 2, label: "سهلة الاستخدام: المسافة البادئة بدل الأقواس المتعرجة" },
    { num: 3, label: "مكتوبة ديناميكياً (Dynamically Typed): لا تحتاج إعلان نوع مسبق" },
    { num: 4, label: "عالية المستوى + موجهة بالكائنات (OOP + منظمة + وظيفية)" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="تاريخ بايثون وميزاتها الخمس"
      sceneNum={4}
      from={from}
      audioFile="audio/scene4.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="Guido van Rossum · CWI هولندا 1989"
        title="رحلة بايثون من 1989 حتى Python 3.13"
        subtitle="استوحى اسمها من برنامج كوميدي للـ BBC، وتطورت لتصبح أشهر لغة برمجة حديثة."
      />

      <PipelineNodesDiagram nodes={timeline} activeIndex={beat} accent="#4F46E5" />

      <StepChecklist steps={features} activeIdx={beat} accent="#059669" startFrame={8} stepFrames={6} />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 05: 6 FAMOUS PYTHON LIBRARIES (LECTURE 3 & P. 25)
// =========================================================================
const Scene05SixLibraries = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 6);
  const libs = [
    { name: "Matplotlib", desc: "رسم بيانات ومخططات ثنائية (2D) وثلاثية الأبعاد (3D)", col: "#4F46E5" },
    { name: "Pandas", desc: "هياكل بيانات مرنة لمعالجة الجداول والتسلسل الزمني بالدمج والفلترة", col: "#0284C7" },
    { name: "NumPy", desc: "إدارة المصفوفات وعمليات الجبر الخطي والتكامل مع C و C++", col: "#059669" },
    { name: "Requests", desc: "إرسال طلبات الويب HTTP وإدارة الرؤوس ومعاملات الروابط", col: "#D97706" },
    { name: "OpenCV-Python", desc: "معالجة الصور والفيديو وتطبيقات الرؤية الحاسوبية (Computer Vision)", col: "#7C3AED" },
    { name: "Keras", desc: "بناء الشبكات العصبونية العميقة (Deep Neural Networks) بهيكل مرن", col: "#DC2626" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="أشهر 6 مكتبات في بايثون"
      sceneNum={5}
      from={from}
      audioFile="audio/scene5.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="محاضرة 3 (3 صور) + الكتاب ص 25 (+137,000 مكتبة)"
        title="المكتبات الست الأساسية ووظيفة كل منها"
        subtitle="تُحفظ هذه الوظائف بدقة لأنها موضع أسئلة مباشر في الامتحانات."
      />

      <StaggerList
        items={libs}
        startFrame={3}
        stepFrames={5}
        gap={7}
        renderItem={(lb, idx) => {
          const active = beat === idx;
          return (
            <SurfaceCard
              padding="8px 12px"
              borderAccent={active ? lb.col : `${lb.col}44`}
              bg={active ? `${lb.col}10` : "#FFFFFF"}
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, fontFamily: FONT_AR }}
            >
              <span style={{ fontSize: 13.3, fontWeight: 700, color: LIGHT_THEME.textPrimary }}>{lb.desc}</span>
              <Ltr accent={lb.col}>{lb.name}</Ltr>
            </SurfaceCard>
          );
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 06: WEB & DEEP LEARNING FRAMEWORKS
// =========================================================================
const Scene06Frameworks = ({ from }) => {
  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="أطر العمل في بايثون (Frameworks)"
      sceneNum={6}
      from={from}
      audioFile="audio/scene6.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="الوحدة (Module) ← الحزمة (Package) ← الإطار (Framework)"
        title="أطر عمل الويب والتعلم العميق في بايثون"
        subtitle="الفرق بين الإطار الشامل (Full-Stack) والإطار الصغير (Micro-Framework)."
      />

      <SplitCompare
        delay={4}
        left={{
          badge: "أطر الويب الشاملة vs الصغيرة",
          title: "Web Frameworks",
          accent: "#4F46E5",
          bg: "#EEF2FF",
          items: [
            "Django: إطار شامل Full-Stack للتطبيقات الكبيرة.",
            "TurboGears: سريع بمحركات قواعد بيانات وواجهة.",
            "Flask: إطار صغير Micro-Framework ومرن بملحقات اختيارية.",
          ],
        }}
        right={{
          badge: "أطر التعلم العميق",
          title: "Deep Learning",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "Apache MXNet: يدعم عدة لغات ومعالجة اللغة الطبيعية NLP.",
            "PyTorch: مبني على Torch للرؤية والروبوتات على CPU و GPU.",
          ],
        }}
      />

      <CalloutBanner
        icon="📦"
        title="تذكّر التدرج: Module (مجموعة رموز مرتبطة) ← Package (مجموعة وحدات) ← Framework."
        accent="#0284C7"
        bg="#F0F9FF"
        delay={16}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 07: 5 IDEs & SDKs & BOTO3
// =========================================================================
const Scene07IdesAndSdks = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 5);
  const ides = [
    { name: "PyCharm", desc: "من JetBrains بنسختين: مجانية (Community) واحترافية (Pro)", col: "#059669" },
    { name: "IDLE", desc: "مثبتة افتراضياً مع بايثون بواجهة Tkinter (Shell + Editor + Debugger)", col: "#4F46E5" },
    { name: "Spyder", desc: "مفتوحة المصدر للعلماء: محرر الكود + المستكشف/المساعدة + Console", col: "#DC2626" },
    { name: "Atom", desc: "محرر نصوص مجاني ومفتوح المصدر من تطوير GitHub", col: "#0284C7" },
    { name: "Anaconda", desc: "منصة شاملة للمكتبات العلمية تضم Jupyter Notebook و Spyder و VS Code", col: "#D97706" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="بيئات التطوير المتكاملة IDEs و Boto3"
      sceneNum={7}
      from={from}
      audioFile="audio/scene7.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="الفصل الثالث ص 27–28"
        title="أشهر 5 بيئات تطوير + حزمة AWS Boto3"
        subtitle="بيئة IDE تجمع كتابة الكود وتحريره واختباره وتصحيحه في مكان واحد."
      />

      <StaggerList
        items={ides}
        startFrame={3}
        stepFrames={5}
        gap={7}
        renderItem={(ide, idx) => {
          const active = beat === idx;
          return (
            <SurfaceCard
              padding="8px 12px"
              borderAccent={active ? ide.col : `${ide.col}44`}
              bg={active ? `${ide.col}10` : "#FFFFFF"}
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, fontFamily: FONT_AR }}
            >
              <span style={{ fontSize: 13, fontWeight: 700, color: LIGHT_THEME.textPrimary }}>{ide.desc}</span>
              <Ltr accent={ide.col}>{ide.name}</Ltr>
            </SurfaceCard>
          );
        }}
      />

      <CalloutBanner
        icon="☁️"
        title="Boto3 هي AWS SDK لبايثون بواجهتي برمجة: منخفضة المستوى (Client) وموارد (Resource)."
        pill={<Ltr accent="#7C3AED">AWS Boto3</Ltr>}
        accent="#7C3AED"
        bg="#F5F3FF"
        delay={22}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 08: INSTALL, PATH & PYTHON SHELL FIRST PROGRAM
// =========================================================================
const Scene08InstallAndShell = ({ from }) => {
  const shellCode = [
    [{ t: "# Windows CMD verification", c: S.comment }],
    [{ t: "C:\\> ", c: S.comment }, { t: "python --version", c: S.func, b: true }],
    [{ t: "# Python 3.8.2 Interactive Shell", c: S.comment }],
    [{ t: ">>> ", c: S.keyword, b: true }, { t: "print", c: S.func }, { t: "(", c: S.plain }, { t: "\"hello world\"", c: S.string }, { t: ")", c: S.plain }],
  ];
  const shellOut = [
    { t: "Python 3.13.x", c: "#38BDF8" },
    { t: "hello world", c: "#34D399", b: true },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="التثبيت و PATH ونافذة Python Shell"
      sceneNum={8}
      from={from}
      audioFile="audio/scene8.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="ص 29–30 · التحقق والتشغيل التفاعلي"
        title="إضافة PATH وتشغيل أول أمر في Shell"
        subtitle="لا تنسَ تفعيل Add Python to PATH أثناء التثبيت (أو عبر sysdm.cpl يدوياً)."
      />

      <LiveCodePanel
        filename="Python 3.8.2 Shell"
        languageBadge="INTERACTIVE"
        lines={shellCode}
        charsPerFrame={1.6}
        startFrame={4}
        accent="#4F46E5"
      />

      <LiveOutputPanel
        title="CMD & SHELL OUTPUT"
        badge=">>>"
        accent="#059669"
        rows={shellOut}
        startFrame={26}
        revealIntervalFrames={16}
      />

      <CalloutBanner
        icon="📌"
        title="قاعدتان (ص 30): لا تحتاج لفاصلة منقوطة في نهاية السطر، لكنها تحسب المسافات بدقة!"
        accent="#D97706"
        bg="#FFFBEB"
        delay={28}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 09: RUNNING .PY AND .PYW FILES VIA IDLE & POWERSHELL
// =========================================================================
const Scene09RunPyFiles = ({ from }) => {
  const fileCode = [
    [{ t: "# File -> New File (Ctrl+N) | Save as hello.py / .pyw", c: S.comment }],
    [{ t: "print", c: S.func, b: true }, { t: "(", c: S.plain }, { t: "\"hello world\"", c: S.string }, { t: ")", c: S.plain }],
  ];
  const psOut = [
    { t: "===== RESTART: C:/Users/Student/hello world.py =====", c: "#94A3B8" },
    { t: "hello world", c: "#34D399", b: true },
    { t: "PS C:\\Python> python print.pyw", c: "#38BDF8" },
    { t: "hello world", c: "#34D399", b: true },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="تشغيل ملفات .py و .pyw"
      sceneNum={9}
      from={from}
      audioFile="audio/scene9.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="الفصل الرابع ص 31 · IDLE & PowerShell"
        title="حفظ الملف بامتداد .py أو .pyw وتشغيله بـ F5"
        subtitle="تكتب print مباشرة دون دالة main() أو أقواس معقدة كما في C و Java."
      />

      <LiveCodePanel
        filename="hello world.py"
        languageBadge="IDLE EDITOR"
        lines={fileCode}
        charsPerFrame={1.6}
        startFrame={4}
        accent="#0284C7"
      />

      <LiveOutputPanel
        title="IDLE RESTART (F5) & WINDOWS POWERSHELL"
        badge=".py / .pyw"
        accent="#059669"
        rows={psOut}
        startFrame={20}
        revealIntervalFrames={12}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 10: PYTHON INTERPRETER ARCHITECTURE (FIG 4-1)
// =========================================================================
const Scene10InterpreterArchitecture = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const stages = [
    { icon: "📝", title: "1. كود المصدر", sub: "Test.py (Source)", color: "#4F46E5" },
    { icon: "⚙️", title: "2. المترجم الداخلي", sub: "Compiler", color: "#0284C7" },
    { icon: "📦", title: "3. الكود الوسيط", sub: "Test.pyc (Bytecode)", color: "#D97706" },
    { icon: "🖥️", title: "4. الآلة الافتراضية", sub: "VM -> OS", color: "#059669" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="آلية عمل مفّسر بايثون (شكل 1-4)"
      sceneNum={10}
      from={from}
      audioFile="audio/scene10.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="شكل (1-4) ص 32 + ملخص محاضرة 5"
        title="كيف يُترجم ملف .py ويُنفّذ على نظام التشغيل؟"
        subtitle="أربعة مصطلحات متسلسلة داخل Python Interpreter تحفظ بالترتيب الدقيق."
      />

      <PipelineNodesDiagram nodes={stages} activeIndex={beat} accent="#4F46E5" />

      <StepChecklist
        steps={[
          { num: 1, label: <>كود المصدر <Ltr accent="#4F46E5">Source Code</Ltr>: الأوامر التي تكتبها في ملف <Ltr accent="#4F46E5">.py</Ltr>.</> },
          { num: 2, label: <>مترجم المفسّر <Ltr accent="#0284C7">Compiler</Ltr>: يحول الكود إلى صيغة وسيطة.</> },
          { num: 3, label: <>الكود الوسيط <Ltr accent="#D97706">Byte Code (.pyc)</Ltr>: صيغة ثنائية أسرع يفهمها الحاسوب.</> },
          { num: 4, label: <>الآلة الافتراضية <Ltr accent="#059669">Virtual Machine</Ltr>: تحوّل <Ltr accent="#059669">.pyc</Ltr> لنظام التشغيل (Win/Linux/Mac).</> },
        ]}
        activeIdx={beat}
        accent="#0284C7"
        startFrame={8}
        stepFrames={6}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 11: CODING PRINCIPLES (CASE SENSITIVITY, COMMENTS, SEMICOLON)
// =========================================================================
const Scene11CodingPrinciples = ({ from }) => {
  const code = [
    [{ t: "# 1. Case Sensitive: note != Note", c: S.comment }],
    [{ t: "note", c: S.param }, { t: " = ", c: S.plain }, { t: "14", c: S.string }, { t: "   ", c: S.plain }, { t: "# 2. snake_case for variables:", c: S.comment }],
    [{ t: "total_score", c: S.param }, { t: " = ", c: S.plain }, { t: "20", c: S.string }],
    [{ t: "class ", c: S.keyword, b: true }, { t: "FirstPythonClass", c: S.func }, { t: ": pass", c: S.plain }],
    [{ t: "# 5. Multiple statements with ;", c: S.comment }],
    [{ t: "x", c: S.param }, { t: " = 1; ", c: S.plain }, { t: "y", c: S.param }, { t: " = 2; ", c: S.plain }, { t: "z", c: S.param }, { t: " = 3", c: S.plain }],
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="مبادئ كتابة الكود الستة"
      sceneNum={11}
      from={from}
      audioFile="audio/scene11.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="ص 32–33 · القواعد الأساسية لكتابة الكود"
        title="حساسية الأحرف، التسمية، التعليقات، و ;"
        subtitle="بايثون تفرق بين note و Note، والتعليقات تبدأ بـ #، والفاصلة المنقوطة ; تجمع عدة أوامر."
      />

      <LiveCodePanel
        filename="coding_principles.py"
        languageBadge="PYTHON 3"
        lines={code}
        charsPerFrame={1.7}
        startFrame={4}
        accent="#4F46E5"
      />

      <SplitCompare
        delay={18}
        left={{
          badge: "المتغيرات",
          title: <Ltr accent="#059669">total_score</Ltr>,
          accent: "#059669",
          bg: "#ECFDF5",
          items: ["حروف صغيرة + شرطة سفلية (_) بين الكلمات."],
        }}
        right={{
          badge: "الكلاسات",
          title: <Ltr accent="#4F46E5">FirstPythonClass</Ltr>,
          accent: "#4F46E5",
          bg: "#EEF2FF",
          items: ["يبدأ كل مقطع بحرف كبير (PascalCase)."],
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 12: LINE CONTINUATION (\) VS BRACKETS
// =========================================================================
const Scene12LineContinuation = ({ from }) => {
  const backslashCode = [
    [{ t: "item_1", c: S.param }, { t: " = 10; ", c: S.plain }, { t: "item_2", c: S.param }, { t: " = 20; ", c: S.plain }, { t: "item_3", c: S.param }, { t: " = 30", c: S.plain }],
    [{ t: "total", c: S.param }, { t: " = item_1 + \\", c: S.plain }],
    [{ t: "        item_2 + \\", c: S.plain }],
    [{ t: "        item_3", c: S.plain }],
    [{ t: "seasons", c: S.param }, { t: " = [", c: S.plain }, { t: "'Autumn'", c: S.string }, { t: ", ", c: S.plain }, { t: "'Winter'", c: S.string }, { t: ",", c: S.plain }],
    [{ t: "           ", c: S.plain }, { t: "'Spring'", c: S.string }, { t: ", ", c: S.plain }, { t: "'Summer'", c: S.string }, { t: "]", c: S.plain }],
  ];
  const outRows = [
    { t: "total contains: 60", c: "#34D399", b: true },
    { t: "['Autumn', 'Winter', 'Spring', 'Summer']", c: "#38BDF8" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="تقسيم الأمر الطويل (\\) والأقواس"
      sceneNum={12}
      from={from}
      audioFile="audio/scene12.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="أمثلة ص 34 المحققة عملياً"
        title="متى نستخدم \\ ومتى نستغني عنها؟"
        subtitle="العمليات الحسابية تتطلب \\ في نهاية السطر، بينما البيانات داخل (), [], {} لا تحتاجها."
      />

      <LiveCodePanel
        filename="line_split.py"
        languageBadge="VERIFIED"
        lines={backslashCode}
        charsPerFrame={1.7}
        startFrame={4}
        accent="#059669"
      />

      <LiveOutputPanel
        title="OUTPUT"
        badge="OK"
        accent="#0284C7"
        rows={outRows}
        startFrame={26}
        revealIntervalFrames={14}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 13: IDENTIFIERS RULES & 34 KEYWORDS IN BOOK
// =========================================================================
const Scene13IdentifiersKeywords = ({ from }) => {
  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="قواعد المعرّفات والكلمات المحجوزة"
      sceneNum={13}
      from={from}
      audioFile="audio/scene13.wav"
    >
      <HeroHeader
        mood="warning_pitfall"
        badge="ص 34–35 · جدول الـ 34 كلمة محجوزة"
        title="قواعد Identifiers والتنبيه العلمي حول print و exec"
        subtitle="يبدأ المعرّف بحرف أو (_) فقط، ويُمنع البدء برقم أو رمز خاص أو كلمة محجوزة."
      />

      <SplitCompare
        delay={4}
        left={{
          badge: "معرّفات صحيحة ✓",
          title: "مقبولة في بايثون",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "name · _number · total_score",
            "FirstPythonClass · item_1",
          ],
        }}
        right={{
          badge: "معرّفات مرفوضة ✗",
          title: "تسبب SyntaxError",
          accent: "#DC2626",
          bg: "#FEF2F2",
          items: [
            "1st (يبدأ برقم) · -cash · @user",
            "True · False · None · class · if",
          ],
        }}
      />

      <SurfaceCard borderAccent="#4F46E555" bg="#FFFFFF" padding="9px 12px" style={{ fontFamily: FONT_MONO }}>
        <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 13, fontWeight: 900, color: "#312E81", marginBottom: 5 }}>
          كلمات جدول الكتاب ص 35 (34 كلمة):
        </div>
        <div dir="ltr" style={{ fontSize: 11.2, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.55 }}>
          and · as · assert · break · class · continue · def · del · elif · else · except · exec* · finally · for · from · global · if · import · in · is · lambda · not · or · pass · print* · raise · return · try · while · with · yield · True · False · None
        </div>
      </SurfaceCard>

      <CalloutBanner
        icon="⚠️"
        title="*تنبيه علمي: في Python 3 تُعد print و exec دالتين مدمجتين لا كلمات محجوزة، لكن تجنب استخدامهما كأسماء متغيرات."
        accent="#D97706"
        bg="#FFFBEB"
        delay={18}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 14: 8 FORMATTING RULES, 4 SPACES & MAX 79 CHARS
// =========================================================================
const Scene14FormattingRules = ({ from }) => {
  const formattedCode = [
    [{ t: "class ", c: S.keyword, b: true }, { t: "Test", c: S.func }, { t: ":", c: S.plain }],
    [{ t: "    note = 14", c: S.param }, { t: "   # 4 spaces (NEVER TAB)", c: S.comment }],
    [{ t: "    ", c: S.plain }, { t: "if", c: S.keyword, b: true }, { t: " note >= 10:", c: S.plain }],
    [{ t: "        print", c: S.func }, { t: "(\"Passed!\")", c: S.string }, { t: "  # 8 spaces (max 79 chars/line)", c: S.comment }],
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="قواعد تنسيق الكود الثمان (ص 36–37)"
      sceneNum={14}
      from={from}
      audioFile="audio/scene14.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="البلوك (Block) + المسافات البادئة (Indentation)"
        title="4 مسافات بدل TAB وحد 79 حرفاً للسطر"
        subtitle="في PyCharm نضبط التحويل عبر Convert Indents to Spaces لتفادي IndentationError."
      />

      <LiveCodePanel
        filename="indent_rules.py"
        languageBadge="PEP 8 / P.37"
        lines={formattedCode}
        charsPerFrame={1.6}
        startFrame={4}
        accent="#4F46E5"
      />

      <StepChecklist
        steps={[
          { num: 1, label: "4 مسافات بادئة لكل مستوى تداخل (تجنب زر TAB العشوائي)." },
          { num: 2, label: "سطر فارغ بين الكلاس ودواله، وبين كل دالتين، وبين البلوكات." },
          { num: 3, label: "مسافة حول معاملات الشرط والتحكم، و # بداية كل سطر تعليق طويل." },
          { num: 4, label: "الحد الأقصى لطول السطر الواحد: 79 حرفاً." },
        ]}
        activeIdx={0}
        accent="#059669"
        startFrame={14}
        stepFrames={6}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 15: CH3 QUESTION BANK RECAP & TRANSITION TO VIDEO 4
// =========================================================================
const Scene15RecapAndNext = ({ from }) => {
  const bullets = [
    { num: 1, label: "بايثون ديناميكية الكتابة (لا تطلب إعلان النوع) وتعتمد المسافة البادئة بدل {}." },
    { num: 2, label: "Matplotlib للرسوم البيانية، Requests لـ HTTP، Pandas للجداول، و OpenCV للصور." },
    { num: 3, label: "أدوات CI/CD (Jenkins/Travis) تؤتمت الاختبارات لا تمنعها، و IDLE مثبتة افتراضياً." },
    { num: 4, label: "الفيديو القادم: المتغيرات وهياكل البيانات في بايثون (الفصل الخامس)." },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="خلاصة بنك الفصل الثالث"
      sceneNum={15}
      from={from}
      audioFile="audio/scene15.wav"
    >
      <HeroHeader
        mood="hook_excited"
        badge="بنك أسئلة الفصل الثالث (30 سؤالاً) + الفصل الرابع"
        title="مراجعة سريعة قبل الاختبار التفاعلي"
        subtitle="ثبّت هذه الحقائق الأربع ثم اختبر نفسك في 14 سؤالاً متدرجاً."
      />

      <StepChecklist steps={bullets} activeIdx={3} accent="#4F46E5" startFrame={4} stepFrames={6} />

      <CalloutBanner
        icon="🎯"
        title="استعد الآن لبنك الأسئلة التفاعلي (14 سؤالاً · مؤقت 4 ثوانٍ)"
        pill={<Ltr accent="#7C3AED">Quiz Time</Ltr>}
        accent="#7C3AED"
        bg="#F5F3FF"
        delay={22}
      />
    </SceneShell>
  );
};

// =========================================================================
// QUIZ BANK (14 INTERACTIVE QUESTIONS)
// =========================================================================
const QUIZ_ITEMS = [
  {
    id: 1,
    q: <>صح أم خطأ: يجب في بايثون إعلان نوع كل متغير صراحة قبل إسناد قيمة له مثل <Ltr accent="#4F46E5">C++</Ltr>.</>,
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: "بايثون مكتوبة ديناميكياً (Dynamically Typed) وتحدد نوع المتغير وقت التشغيل.",
  },
  {
    id: 2,
    q: <>صح أم خطأ: تستخدم بايثون المسافة البادئة <Ltr accent="#0284C7">Indentation</Ltr> بدلاً من الأقواس <Ltr accent="#4F46E5">{"{}"}</Ltr> لتنظيم الكتل.</>,
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 0,
    takeaway: "القاعدة القياسية في الكتاب هي 4 مسافات فارغة لكل مستوى تداخل وتجنب TAB.",
  },
  {
    id: 3,
    q: <>صح أم خطأ: كُتبت مكتبة <Ltr accent="#4F46E5">Matplotlib</Ltr> أساساً لإرسال طلبات <Ltr accent="#0284C7">HTTP</Ltr> لصفحات الويب.</>,
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: "Matplotlib للرسوم البيانية ثنائية وثلاثية الأبعاد، بينما Requests لطلبات HTTP.",
  },
  {
    id: 4,
    q: <>صح أم خطأ: يتكون مفسّر بايثون من مترجم يحول الكود إلى <Ltr accent="#D97706">.pyc</Ltr> ومشغل كود <Ltr accent="#059669">Virtual Machine</Ltr>.</>,
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 0,
    takeaway: "شكل (1-4) ص 32: Source (.py) -> Compiler -> Byte Code (.pyc) -> VM -> OS.",
  },
  {
    id: 5,
    q: <>صح أم خطأ: المتغيران <Ltr accent="#4F46E5">note</Ltr> و <Ltr accent="#DC2626">Note</Ltr> يشيران إلى نفس المكان في الذاكرة داخل بايثون.</>,
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: "بايثون تطبق حساسية الأحرف (Case Sensitivity)، فهما اسمان مختلفان تماماً.",
  },
  {
    id: 6,
    q: "من الذي أنشأ لغة بايثون وبدأ العمل عليها عام 1989؟",
    opts: [
      { k: "أ", t: "جيمس جوسلينج" },
      { k: "ب", t: "جيدو فان روسم (Guido van Rossum)" },
      { k: "ج", t: "دينيس ريتشي" },
      { k: "د", t: "بيارن ستروستروب" },
    ],
    correct: 1,
    takeaway: "بدأها في معهد CWI بهولندا عام 1989 ونشر الإصدار 0.9.0 عام 1991.",
  },
  {
    id: 7,
    q: <>أي مكتبة في بايثون تُستخدم لمعالجة الصور وتطبيقات الرؤية الحاسوبية <Ltr accent="#7C3AED">Computer Vision</Ltr>:</>,
    opts: [
      { k: "أ", t: "Pandas" },
      { k: "ب", t: "Requests" },
      { k: "ج", t: "OpenCV-Python" },
      { k: "د", t: "Boto3" },
    ],
    correct: 2,
    takeaway: "OpenCV-Python متخصصة في قراءة الصور وتحليل الفيديو والرؤية الحاسوبية.",
  },
  {
    id: 8,
    q: <>أي مما يلي يصف بدقة الفرق بين <Ltr accent="#4F46E5">Django</Ltr> و <Ltr accent="#0284C7">Flask</Ltr>:</>,
    opts: [
      { k: "أ", t: "Django إطار صغير و Flask إطار شامل" },
      { k: "ب", t: "Django إطار ويب شامل لتطبيقات كبيرة و Flask إطار صغير مع ملحقات" },
      { k: "ج", t: "كلاهما مكتبة رسوم بيانية" },
      { k: "د", t: "كلاهما للتحكم بالعتاد فقط" },
    ],
    correct: 1,
    takeaway: "Django هو Full-Stack للتطبيقات الكبيرة، بينما Flask هو Micro-Framework مرن.",
  },
  {
    id: 9,
    q: <>ما بيئة التطوير الافتراضية المثبتة مع بايثون والمطوّرة بواجهة <Ltr accent="#4F46E5">Tkinter</Ltr>:</>,
    opts: [
      { k: "أ", t: "PyCharm" },
      { k: "ب", t: "IDLE" },
      { k: "ج", t: "Atom" },
      { k: "د", t: "Jenkins" },
    ],
    correct: 1,
    takeaway: "IDLE مثبتة افتراضياً وتضم Shell ومحرراً متعدد النوافذ ومصحح أخطاء.",
  },
  {
    id: 10,
    q: <>أي من أسماء المتغيرات <Ltr accent="#059669">Identifiers</Ltr> التالية مقبول ولا يسبب خطأ نحوياً:</>,
    opts: [
      { k: "أ", t: "1st_grade" },
      { k: "ب", t: "-cash" },
      { k: "ج", t: "_number" },
      { k: "د", t: "@user" },
    ],
    correct: 2,
    takeaway: "يجب أن يبدأ المعرّف بحرف أو شرطة سفلية (_) فقط ويُمنع البدء برقم أو رمز.",
  },
  {
    id: 11,
    q: "ما الحد الأقصى الموصى به لعدد الأحرف في السطر الواحد حسب قواعد تنسيق الكود ص 36؟",
    opts: [
      { k: "أ", t: "40 حرفاً" },
      { k: "ب", t: "79 حرفاً" },
      { k: "ج", t: "120 حرفاً" },
      { k: "د", t: "255 حرفاً" },
    ],
    correct: 1,
    takeaway: "الحد الأقصى 79 حرفاً في السطر الواحد (القاعدة الثامنة ص 36).",
  },
  {
    id: 12,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"x=1; y=2; z=3"}</Ltr> ثم <Ltr accent="#059669">{"total = x + \\ y + \\ z"}</Ltr>، ما مخرج <Ltr accent="#0284C7">{"print(\"total:\", total)"}</Ltr>؟</>,
    opts: [
      { k: "أ", t: "total: 6" },
      { k: "ب", t: "SyntaxError بسبب ; و \\" },
      { k: "ج", t: "total: 123" },
    ],
    correct: 0,
    takeaway: "; تفصل أوامر في سطر واحد، و \\ تقسم الأمر على عدة أسطر والنتيجة 6.",
  },
  {
    id: 13,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"note = 14"}</Ltr> ثم <Ltr accent="#059669">{"if note >= 10: print(\"Passed!\") else: print(\"Failed!\")"}</Ltr>:</>,
    opts: [
      { k: "أ", t: "Congratulations.. you passed the test!" },
      { k: "ب", t: "Sorry.. you failed the test!" },
    ],
    correct: 0,
    takeaway: "الشرط 14 >= 10 صحيح (True) فينفذ بلوك if ويتجاهل else.",
  },
  {
    id: 14,
    q: <>ما التنبيه العلمي الصحيح حول إدراج <Ltr accent="#D97706">print</Ltr> و <Ltr accent="#D97706">exec</Ltr> في جدول الـ 34 كلمة ص 35؟</>,
    opts: [
      { k: "أ", t: "في Python 3 هما دالتان مدمجتان وليستا كلمات محجوزة، لكن تجنب تسمية المتغيرات بهما" },
      { k: "ب", t: "هما الكلمتان الوحيدتان المسموح باستخدامهما كأسماء كلاسات" },
    ],
    correct: 0,
    takeaway: "إدراجهما بالكتاب جاء من قوائم قديمة؛ في Python 3 هما Built-in Functions.",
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
          badge="بنك الأسئلة التفاعلي · الفصلان 3 و 4"
          title="14 سؤالاً متدرجاً في بايثون وقواعد كتابة الكود"
          subtitle="التاريخ، المكتبات الست، آلية المفسّر (.pyc / VM)، المعرّفات، وتنسيق الكود."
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
// ROOT COMPOSITION (15 SCENES + 14-QUESTION QUIZ BANK)
// =========================================================================
export const SdVideo03Light = () => {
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
  const s15 = getScene(sc, "scene15", 3360, 240);
  const qz = sc.quiz || { from: 3600, duration: 1200, introFrames: 120, cdFrames: 96 };

  return (
    <AbsoluteFill style={{ backgroundColor: LIGHT_THEME.baseBg }}>
      <Sequence from={s1.from} durationInFrames={s1.duration}>
        <Scene01PythonBenefits from={s1.from} duration={s1.duration} />
      </Sequence>
      <Sequence from={s2.from} durationInFrames={s2.duration}>
        <Scene02PythonDomains1 from={s2.from} />
      </Sequence>
      <Sequence from={s3.from} durationInFrames={s3.duration}>
        <Scene03DevTestingCiCd from={s3.from} duration={s3.duration} />
      </Sequence>
      <Sequence from={s4.from} durationInFrames={s4.duration}>
        <Scene04HistoryFeatures from={s4.from} duration={s4.duration} />
      </Sequence>
      <Sequence from={s5.from} durationInFrames={s5.duration}>
        <Scene05SixLibraries from={s5.from} duration={s5.duration} />
      </Sequence>
      <Sequence from={s6.from} durationInFrames={s6.duration}>
        <Scene06Frameworks from={s6.from} />
      </Sequence>
      <Sequence from={s7.from} durationInFrames={s7.duration}>
        <Scene07IdesAndSdks from={s7.from} duration={s7.duration} />
      </Sequence>
      <Sequence from={s8.from} durationInFrames={s8.duration}>
        <Scene08InstallAndShell from={s8.from} />
      </Sequence>
      <Sequence from={s9.from} durationInFrames={s9.duration}>
        <Scene09RunPyFiles from={s9.from} />
      </Sequence>
      <Sequence from={s10.from} durationInFrames={s10.duration}>
        <Scene10InterpreterArchitecture from={s10.from} duration={s10.duration} />
      </Sequence>
      <Sequence from={s11.from} durationInFrames={s11.duration}>
        <Scene11CodingPrinciples from={s11.from} />
      </Sequence>
      <Sequence from={s12.from} durationInFrames={s12.duration}>
        <Scene12LineContinuation from={s12.from} />
      </Sequence>
      <Sequence from={s13.from} durationInFrames={s13.duration}>
        <Scene13IdentifiersKeywords from={s13.from} />
      </Sequence>
      <Sequence from={s14.from} durationInFrames={s14.duration}>
        <Scene14FormattingRules from={s14.from} />
      </Sequence>
      <Sequence from={s15.from} durationInFrames={s15.duration}>
        <Scene15RecapAndNext from={s15.from} />
      </Sequence>
      <Sequence from={qz.from} durationInFrames={qz.duration}>
        <SceneQuizBank cfg={qz} />
      </Sequence>
    </AbsoluteFill>
  );
};
