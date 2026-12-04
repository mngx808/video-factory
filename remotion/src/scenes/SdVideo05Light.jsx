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
const TOTAL_SCENES = 15;
const LESSON_LABEL = "تصميم البرامج · فيديو ٥";
const FOOTER_LABEL = "BIS Level 3 · Software Design Video 05 · Conditionals, Loops, Functions & Tkinter (v4_modern_light 4:5)";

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
// SCENE 01: CONTROL FLOW & PRACTICAL ROADMAP
// =========================================================================
const Scene01ControlRoadmap = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const nodes = [
    { icon: "🔀", title: "الشروط", sub: "if / elif / else", color: "#4F46E5" },
    { icon: "🔁", title: "الحلقات", sub: "for / while", color: "#0284C7" },
    { icon: "🧩", title: "الدوال", sub: "def / return", color: "#059669" },
    { icon: "🖥️", title: "المشاريع", sub: "Tkinter GUI", color: "#D97706" },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="الفيديو الخامس: التطبيق العملي"
      sceneNum={1}
      from={from}
      audioFile="audio/scene1.wav"
    >
      <HeroHeader
        mood="hook_excited"
        badge="الفيديو الخامس والأخير · السكاشن 3–5 ومشاريع Tkinter"
        title="من هياكل البيانات إلى منطق التحكم والتطبيقات العملية"
        subtitle="الجزء الأهم في الامتحان: تتبع الأكواد حرفياً واكتشاف أخطاء الصياغة."
      />

      <PipelineNodesDiagram nodes={nodes} activeIndex={beat} accent="#4F46E5" />

      <CalloutBanner
        icon="⚠️"
        title="تنبيه د. هيثم: أصغر خطأ في (:) أو (==) أو المسافة البادئة يغيّر المخرج أو يوقف الكود!"
        accent="#DC2626"
        bg="#FEF2F2"
        delay={14}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 02: IF / ELIF / ELSE & 3 STRICT SYNTAX RULES
// =========================================================================
const Scene02IfElifElse = ({ from }) => {
  const fixedCode = [
    [{ t: "score", c: S.param }, { t: " = ", c: S.plain }, { t: "75", c: S.string }],
    [{ t: "if ", c: S.keyword, b: true }, { t: "score >= 90:", c: S.plain }, { t: "   print(\"Grade : A\")", c: S.string }],
    [{ t: "elif ", c: S.keyword, b: true }, { t: "score >= 80:", c: S.plain }, { t: " print(\"Grade : B\")", c: S.string }],
    [{ t: "elif ", c: S.keyword, b: true }, { t: "score >= 70:", c: S.plain }, { t: " print(\"Grade : C\")", c: S.string }, { t: "  # Match!", c: S.comment }],
    [{ t: "else:", c: S.keyword, b: true }, { t: "             print(\"Grade : D\")", c: S.string }],
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="الجمل الشرطية if / elif / else"
      sceneNum={2}
      from={from}
      audioFile="audio/scene2.wav"
    >
      <HeroHeader
        mood="warning_pitfall"
        badge="3 قواعد صارمة لا تقبل التهاون في بايثون"
        title="صياغة الشروط: النقطتان (:) و == و 4 مسافات"
        subtitle="يتحقق أول شرط صحيح ثم يخرج البرنامج من السلسلة دون اختبار الباقي."
      />

      <LiveCodePanel
        filename="grades_if.py"
        languageBadge="OUTPUT: Grade : C"
        lines={fixedCode}
        charsPerFrame={1.7}
        startFrame={4}
        accent="#059669"
      />

      <SplitCompare
        delay={16}
        left={{
          badge: "أخطاء الورقة اليدوية ✗",
          title: "SyntaxError فوري",
          accent: "#DC2626",
          bg: "#FEF2F2",
          items: [
            "نسيان النقطتين (:) مثل if b > a",
            "استخدام (=) بدل (==) مثل elif b = a:",
            "كتابة Score 75 بدون علامة يساوي (=)",
          ],
        }}
        right={{
          badge: "القواعد الثلاث الصحيحة ✓",
          title: "التزم بها دائماً",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "نقطتان (:) في نهاية if و elif و else.",
            "علامة (==) للمقارنة و (=) للتعيين.",
            "4 مسافات بادئة أمام أوامر الشرط.",
          ],
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 03: NESTED IF TRACE (DR. MOHAMED ABO EL-HAMAD)
// =========================================================================
const Scene03NestedIf = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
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
      sectionTitle="سؤال الشروط المتداخلة (Nested if)"
      sceneNum={3}
      from={from}
      audioFile="audio/scene3.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="سؤال د. محمد أبو الحمد (2026-10-22)"
        title="تتبع الشروط المتداخلة خطوة بخطوة"
        subtitle="عند تحقق الشرط الخارجي ندخل البلوك الداخلي ونتجاهل فرع else الخارجي تماماً."
      />

      <LiveCodePanel
        filename="nested_if.py"
        languageBadge="TRACE"
        lines={traceCode}
        charsPerFrame={1.7}
        startFrame={4}
        accent="#4F46E5"
      />

      <PipelineNodesDiagram nodes={traceNodes} activeIndex={beat} accent="#059669" />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 04: ENG. MARIAM TOUSSON SHEET (PARTS 1 & 2)
// =========================================================================
const Scene04SheetParts12 = ({ from }) => {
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
      sectionTitle="شيت تحليل الدرجات (الجزء 1 و 2)"
      sceneNum={4}
      from={from}
      audioFile="audio/scene4.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="شيت سكشن 4 (م. مريم طوسون) على VS Code"
        title="قوائم الطلاب الـ 6 وتحويل النص للعدد الصحيح"
        subtitle="استخدام len() لحساب العدد و int() لتحويل النص \"100\" قبل الجمع مع 20."
      />

      <LiveCodePanel
        filename="students_sheet_p1_p2.py"
        languageBadge="VS CODE"
        lines={sheetCode}
        charsPerFrame={1.7}
        startFrame={4}
        accent="#0284C7"
      />

      <LiveOutputPanel
        title="VS CODE TERMINAL"
        badge="OUTPUT"
        accent="#059669"
        rows={sheetOut}
        startFrame={24}
        revealIntervalFrames={14}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 05: SHEET PART 3 GRADING LADDER & TOP STUDENT BONUS
// =========================================================================
const Scene05SheetPart3Bonus = ({ from }) => {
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
      sectionTitle="تصنيف التقديرات وسؤال Bonus"
      sceneNum={5}
      from={from}
      audioFile="audio/scene5.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="شيت م. مريم طوسون · الجزء الثالث"
        title="سلم التقديرات المتدرج واستخراج أعلى طالب"
        subtitle="التقديرات: >=85 ممتاز، >=75 جيد جداً، >=65 جيد، >=50 مقبول، <50 راسب."
      />

      <LiveCodePanel
        filename="top_student_bonus.py"
        languageBadge="BONUS"
        lines={bonusCode}
        charsPerFrame={1.7}
        startFrame={4}
        accent="#4F46E5"
      />

      <LiveOutputPanel
        title="TERMINAL OUTPUT"
        badge="95 MAX"
        accent="#059669"
        rows={bonusOut}
        startFrame={22}
        revealIntervalFrames={14}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 06: FOR LOOP WITH RANGE(), LISTS & STRINGS (SEC 4)
// =========================================================================
const Scene06ForLoop = ({ from }) => {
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
      sectionTitle="حلقة for مع range() والقوائم"
      sceneNum={6}
      from={from}
      audioFile="audio/scene6.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="سكشن 4 · الحلقات التكرارية (for)"
        title="التكرار بالأرقام عبر range() أو على القوائم والنصوص"
        subtitle="في range(start, stop) البداية مشمولة والنهاية (stop) غير مشمولة دائماً."
      />

      <LiveCodePanel
        filename="for_loops_sec4.py"
        languageBadge="SEC 4"
        lines={forCode}
        charsPerFrame={1.7}
        startFrame={4}
        accent="#0284C7"
      />

      <LiveOutputPanel
        title="OUTPUT"
        badge="FOR"
        accent="#059669"
        rows={forOut}
        startFrame={22}
        revealIntervalFrames={14}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 07: WHILE LOOP & THE INFINITE LOOP INDENTATION TRAP
// =========================================================================
const Scene07WhileTrap = ({ from }) => {
  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="حلقة while وفخ الحلقة اللانهائية"
      sceneNum={7}
      from={from}
      audioFile="audio/scene7.wav"
    >
      <HeroHeader
        mood="warning_pitfall"
        badge="تحذير حرج من ورقة سكشن 4 المصورة"
        title="أين تضع سطر زيادة العداد i += 1؟"
        subtitle="إخراج i += 1 عن المسافة البادئة يثبت i عند 1 ويسبب حلقة لا نهائية (Infinite Loop)."
      />

      <SplitCompare
        delay={4}
        left={{
          badge: "كود الورقة الخاطئ ✗",
          title: "Infinite Loop!",
          accent: "#DC2626",
          bg: "#FEF2F2",
          items: [
            "i = 1",
            "while i < 6:",
            "    print(i)",
            "i += 1  # خارج while! يطبع 1 للأبد",
          ],
        }}
        right={{
          badge: "الكود المصحح ✓",
          title: "يطبع 1 2 3 4 5",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "i = 1",
            "while i < 6:",
            "    print(i)",
            "    i += 1  # داخل جسم while (4 مسافات)",
          ],
        }}
      />

      <CalloutBanner
        icon="🚨"
        title="في الامتحان: راقب محاذاة سطر زيادة العداد بدقة لتكتشف هل الحلقة تتوقف أم لا."
        accent="#D97706"
        bg="#FFFBEB"
        delay={18}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 08: SECTION 5 ASSIGNMENT SOLUTIONS (4 QUESTIONS)
// =========================================================================
const Scene08Sec5Assignment = ({ from }) => {
  const assignCode = [
    [{ t: "# Q1: Print 1..5", c: S.comment }, { t: "   for i in range(1, 6): print(i)", c: S.plain }],
    [{ t: "# Q2: 3 subjects", c: S.comment }, { t: " subjects = [\"IS\", \"CS\", \"Math\"]; for x in subjects: print(x)", c: S.plain }],
    [{ t: "# Q3: Letters", c: S.comment }, { t: "    for ch in \"Python\": print(ch)", c: S.plain }],
    [{ t: "# Q4: while 1..8", c: S.comment }, { t: " i = 1", c: S.plain }],
    [{ t: "while ", c: S.keyword, b: true }, { t: "i <= 8:", c: S.plain }, { t: "   print(i);  i += 1", c: S.plain }],
  ];
  const assignOut = [
    { t: "Q1: 1..5  |  Q2: IS, CS, Math  |  Q3: P y t h o n  |  Q4: 1..8", c: "#34D399", b: true },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="حلول أسايمنت سكشن 5 (م. مريم)"
      sceneNum={8}
      from={from}
      audioFile="audio/scene8.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="أسايمنت سكشن 5 (2026-11-15) · 4 أسئلة"
        title="التطبيق الفوري على for و while معاً"
        subtitle="استخدام range(1, 6) لطباعة 1..5 و while i <= 8 لطباعة 1..8."
      />

      <LiveCodePanel
        filename="assignment_sec5.py"
        languageBadge="ALL 4 SOLVED"
        lines={assignCode}
        charsPerFrame={1.7}
        startFrame={4}
        accent="#4F46E5"
      />

      <LiveOutputPanel
        title="VERIFIED TERMINAL OUTPUT"
        badge="4/4 PASS"
        accent="#059669"
        rows={assignOut}
        startFrame={24}
        revealIntervalFrames={14}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 09: FUNCTIONS (DEF & CALLING) + SELF-CALL ERRATA
// =========================================================================
const Scene09FunctionsDef = ({ from }) => {
  const fnCode = [
    [{ t: "def ", c: S.keyword, b: true }, { t: "say_hello", c: S.func }, { t: "():", c: S.plain }],
    [{ t: "    print", c: S.func }, { t: "(\"hello\")", c: S.string }],
    [{ t: "say_hello", c: S.func, b: true }, { t: "()", c: S.plain }, { t: "            # Must call OUTSIDE def!", c: S.comment }],
    [{ t: "def ", c: S.keyword, b: true }, { t: "greet", c: S.func }, { t: "(name):", c: S.plain }],
    [{ t: "    print", c: S.func }, { t: "(\"hello\", name)", c: S.plain }, { t: "  # Comma adds space -> hello Ahmed", c: S.comment }],
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="الدوال (Functions): التعريف والاستدعاء"
      sceneNum={9}
      from={from}
      audioFile="audio/scene9.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="سكشن 5 · الكلمة المحجوزة def"
        title="تعريف الدالة بـ def واستدعاؤها بالاسم والأقواس"
        subtitle="الدالة لا تعمل عند تعريفها، ولا بد من استدعائها من خارج جسم الدالة."
      />

      <LiveCodePanel
        filename="functions_intro.py"
        languageBadge="SEC 5"
        lines={fnCode}
        charsPerFrame={1.7}
        startFrame={4}
        accent="#0284C7"
      />

      <SplitCompare
        delay={18}
        left={{
          badge: "أخطاء ورقة السكشن ✗",
          title: "انتبه لها",
          accent: "#DC2626",
          bg: "#FEF2F2",
          items: [
            "استدعاء الدالة داخل نفسها يمنع تشغيلها.",
            "\"hello\" + name تطبع helloAhmed بلا مسافة.",
          ],
        }}
        right={{
          badge: "الحل السليم ✓",
          title: "الصيغة الصحيحة",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "استدعِ الدالة في السطر الخارجي دون إزاحة.",
            "استخدم print(\"hello\", name) أو \"hello \".",
          ],
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 10: RETURN & SECTION 5 ERRATA TABLE (CALCULATE_PRICE)
// =========================================================================
const Scene10ReturnAndErrata = ({ from }) => {
  const retCode = [
    [{ t: "def ", c: S.keyword, b: true }, { t: "add", c: S.func }, { t: "(a, b): ", c: S.plain }, { t: "return ", c: S.keyword, b: true }, { t: "a + b", c: S.plain }],
    [{ t: "x", c: S.param }, { t: " = add(5, 3);  print(x * 2)", c: S.plain }, { t: "   # x=8 -> prints 16", c: S.comment }],
    [{ t: "def ", c: S.keyword, b: true }, { t: "calculate_price", c: S.func }, { t: "(price, tax):", c: S.plain }],
    [{ t: "    ", c: S.plain }, { t: "return ", c: S.keyword, b: true }, { t: "price + tax", c: S.plain }, { t: "       # (100, 14) -> 114", c: S.comment }],
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="إرجاع القيم (return) وتصحيح أخطاء سكشن 5"
      sceneNum={10}
      from={from}
      audioFile="audio/scene10.wav"
    >
      <HeroHeader
        mood="warning_pitfall"
        badge="تصويبات قاتلة من ورق سكشن 5"
        title="الكلمة return وحساسية الأحرف في الدوال"
        subtitle="أي اختلاف في حرف واحد بين التعريف والاستدعاء أو المعامل يطلق NameError."
      />

      <LiveCodePanel
        filename="return_fixed.py"
        languageBadge="FIXED"
        lines={retCode}
        charsPerFrame={1.7}
        startFrame={4}
        accent="#059669"
      />

      <SurfaceCard borderAccent="#DC262655" bg="#FEF2F2" padding="10px 14px" style={{ fontFamily: FONT_AR }}>
        <div style={{ fontSize: 13.5, fontWeight: 900, color: "#991B1B", marginBottom: 5 }}>
          أخطاء الورق المصححة (سكشن 5):
        </div>
        <div style={{ fontSize: 12.6, fontWeight: 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.55 }}>
          1) نقص (:) بعد الأقواس أو كتابة Return بحرف كبير ← <Ltr accent="#DC2626">SyntaxError</Ltr>
          <br />
          2) تعريف Calculate_Price ثم استدعاء calculate_Price ← <Ltr accent="#DC2626">NameError</Ltr>
          <br />
          3) تعريف المعامل Tax ثم كتابة Tex داخل المعادلة ← <Ltr accent="#DC2626">NameError</Ltr>
        </div>
      </SurfaceCard>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 11: PROJECT 1 - DIGITALCLOCK (TKINTER)
// =========================================================================
const Scene11DigitalClock = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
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
      sectionTitle="مشروع 1: الساعة الرقمية (Tkinter)"
      sceneNum={11}
      from={from}
      audioFile="audio/scene11.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="مشاريع م. هند شحوت · DigitalClock"
        title="بناء ساعة رقمية تفاعلية بمكتبة Tkinter"
        subtitle="أهم سطر برمجي: after(1000, ...) يحدّث الساعة كل ثانية دون تجميد الأزرار والواجهة."
      />

      <PipelineNodesDiagram nodes={archNodes} activeIndex={beat} accent="#4F46E5" />

      <LiveCodePanel
        filename="digital_clock.py"
        languageBadge="TKINTER"
        lines={clockCode}
        charsPerFrame={1.6}
        startFrame={8}
        accent="#059669"
      />

      <CalloutBanner
        icon="💡"
        title="لا نستخدم time.sleep(1) أو while True داخل Tkinter لأنها تجمد نافذة البرنامج!"
        accent="#DC2626"
        bg="#FEF2F2"
        delay={22}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 12: PROJECT 2 - PAINTAPP (TK.CANVAS) & 50 PROJECTS
// =========================================================================
const Scene12PaintApp = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const mouseNodes = [
    { icon: "🖱️", title: "الضغط", sub: "<ButtonPress-1>", color: "#4F46E5" },
    { icon: "✏️", title: "السحب", sub: "<B1-Motion>", color: "#0284C7" },
    { icon: "💾", title: "الرفع", sub: "<ButtonRelease-1>", color: "#059669" },
    { icon: "↩️", title: "Undo", sub: "strokes.pop()", color: "#D97706" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="مشروع 2: لوحة الرسم PaintApp و50 فكرة"
      sceneNum={12}
      from={from}
      audioFile="audio/scene12.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="مشاريع م. هند شحوت · tk.Canvas"
        title="ربط أحداث الماوس بـ Canvas وتنفيذ Undo عبر pop()"
        subtitle="كل خط مرسوم يُحفظ في قائمة self.strokes لتسهيل التراجع بالترتيب العكسي."
      />

      <PipelineNodesDiagram nodes={mouseNodes} activeIndex={beat} accent="#0284C7" />

      <SplitCompare
        delay={12}
        left={{
          badge: "أدوات PaintApp",
          title: "مكونات اللوحة",
          accent: "#4F46E5",
          bg: "#EEF2FF",
          items: [
            "create_line لرسم الخطوط المتصلة.",
            "تغيير اللون + الممحاة + حفظ (.ps).",
            "Undo عبر self.strokes.pop().",
          ],
        }}
        right={{
          badge: "قائمة الـ 50 مشروعاً",
          title: "أفكار متدرجة",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "الحاسبة ومحول العملات.",
            "اختبار الأسئلة ومؤشر كتلة الجسم BMI.",
            "لعبة XO وساعة الإيقاف.",
          ],
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 13: 5 GOLDEN FINAL EXAM TIPS (CH 1-5)
// =========================================================================
const Scene13GoldenTips = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 5);
  const tips = [
    { num: 1, label: "تأكد من حالة الأحرف الصغيرة (Lowercase) في الدوال والكلمات المحجوزة." },
    { num: 2, label: "راجع النقطتين (:) والمسافات البادئة الـ 4 في كل if و for و while و def." },
    { num: 3, label: "في Slicing و range() و randrange() البداية مشمولة والنهاية غير مشمولة." },
    { num: 4, label: "ممنوع تحويل complex إلى int/float، وممنوع وضع list داخل set." },
    { num: 5, label: "في النظري: محاور اللغات الـ 5، الرموز الـ 9 للخرائط، ومسار .py -> .pyc -> VM." },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="الوصايا الذهبية الخمس للامتحان"
      sceneNum={13}
      from={from}
      audioFile="audio/scene13.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="المراجعة النهائية الشاملة · الفصول 1–5 والسكاشن"
        title="5 قواعد ذهبية تضمن لك الدرجة النهائية"
        subtitle="مرّ عليها قبل تسليم ورقة الامتحان لتتجنب كل الفخاخ الشائعة."
      />

      <StepChecklist steps={tips} activeIdx={beat} accent="#4F46E5" startFrame={4} stepFrames={5} />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 14: SERIES COMPLETION CARD & QUIZ BANK TRANSITION
// =========================================================================
const Scene14SeriesComplete = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 5);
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
      sectionTitle="ختام السلسلة (100% تغطية)"
      sceneNum={14}
      from={from}
      audioFile="audio/scene14.wav"
    >
      <HeroHeader
        mood="hook_excited"
        badge="تمت تغطية 58/58 ملفاً بنسبة 100%"
        title="مبروك! أتممت سلسلة تصميم برامج الحاسب الآلي كاملة"
        subtitle="الآن اختبر جاهزيتك الكاملة في تتبع الأكواد داخل بنك الأسئلة الخامس والأخير."
      />

      <PipelineNodesDiagram nodes={series} activeIndex={beat} accent="#059669" />

      <CalloutBanner
        icon="🎯"
        title="استعد الآن لبنك الأسئلة التفاعلي الخامس (14 سؤالاً · مؤقت 4 ثوانٍ)"
        pill={<Ltr accent="#7C3AED">Final Quiz</Ltr>}
        accent="#7C3AED"
        bg="#F5F3FF"
        delay={18}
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
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"x=5; y=10"}</Ltr> ثم <Ltr accent="#0284C7">{"if x < 10: if y > 5: print(\"Yes\") else: print(\"No\")"}</Ltr>، ما المخرج؟</>,
    opts: [
      { k: "أ", t: "Yes" },
      { k: "ب", t: "No" },
      { k: "ج", t: "Maybe" },
    ],
    correct: 0,
    takeaway: "الشرط الخارجي 5 < 10 صحيح والشرط الداخلي 10 > 5 صحيح فينفذ print(\"Yes\").",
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
      { k: "ب", t: "NameError" },
      { k: "ج", t: "يطبع equal بدون خطأ" },
    ],
    correct: 0,
    takeaway: "الصيغة الصحيحة للمقارنة هي elif b == a: وليس = المخصصة للتعيين.",
  },
  {
    id: 4,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"for j in range(1, 5): print(j)"}</Ltr>، ما الأرقام المطبوعة؟</>,
    opts: [
      { k: "أ", t: "1, 2, 3, 4, 5" },
      { k: "ب", t: "1, 2, 3, 4" },
      { k: "ج", t: "0, 1, 2, 3, 4" },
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
      { k: "ج", t: "None" },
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
      { k: "أ", t: "hello Ahmed" },
      { k: "ب", t: "helloAhmed (ملتصقتان بدون مسافة)" },
      { k: "ج", t: "SyntaxError" },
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
      { k: "أ", t: "10 5 2 3" },
      { k: "ب", t: "10 3 2 5" },
      { k: "ج", t: "3 5 2 10" },
    ],
    correct: 0,
    takeaway: "المجموع 10، والأكبر 5، والأصغر 2، وعدد العناصر 3.",
  },
  {
    id: 13,
    q: <>في مشروع <Ltr accent="#4F46E5">DigitalClock</Ltr>، ما الدالة المستخدمة لتحديث الوقت كل ثانية دون تجميد الواجهة؟</>,
    opts: [
      { k: "أ", t: "time.sleep(1)" },
      { k: "ب", t: "self.root.after(1000, self.update_clock)" },
      { k: "ج", t: "while True:" },
      { k: "د", t: "canvas.pop()" },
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
          badge="بنك الأسئلة التفاعلي الخامس · الأخير"
          title="14 سؤالاً في تتبع الأكواد والتطبيق العملي"
          subtitle="الشروط المتداخلة، الحلقات for و while، الدوال def و return، ومشاريع Tkinter."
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
export const SdVideo05Light = () => {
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
        <Scene01ControlRoadmap from={s1.from} duration={s1.duration} />
      </Sequence>
      <Sequence from={s2.from} durationInFrames={s2.duration}>
        <Scene02IfElifElse from={s2.from} />
      </Sequence>
      <Sequence from={s3.from} durationInFrames={s3.duration}>
        <Scene03NestedIf from={s3.from} duration={s3.duration} />
      </Sequence>
      <Sequence from={s4.from} durationInFrames={s4.duration}>
        <Scene04SheetParts12 from={s4.from} />
      </Sequence>
      <Sequence from={s5.from} durationInFrames={s5.duration}>
        <Scene05SheetPart3Bonus from={s5.from} />
      </Sequence>
      <Sequence from={s6.from} durationInFrames={s6.duration}>
        <Scene06ForLoop from={s6.from} />
      </Sequence>
      <Sequence from={s7.from} durationInFrames={s7.duration}>
        <Scene07WhileTrap from={s7.from} />
      </Sequence>
      <Sequence from={s8.from} durationInFrames={s8.duration}>
        <Scene08Sec5Assignment from={s8.from} />
      </Sequence>
      <Sequence from={s9.from} durationInFrames={s9.duration}>
        <Scene09FunctionsDef from={s9.from} />
      </Sequence>
      <Sequence from={s10.from} durationInFrames={s10.duration}>
        <Scene10ReturnAndErrata from={s10.from} />
      </Sequence>
      <Sequence from={s11.from} durationInFrames={s11.duration}>
        <Scene11DigitalClock from={s11.from} duration={s11.duration} />
      </Sequence>
      <Sequence from={s12.from} durationInFrames={s12.duration}>
        <Scene12PaintApp from={s12.from} duration={s12.duration} />
      </Sequence>
      <Sequence from={s13.from} durationInFrames={s13.duration}>
        <Scene13GoldenTips from={s13.from} duration={s13.duration} />
      </Sequence>
      <Sequence from={s14.from} durationInFrames={s14.duration}>
        <Scene14SeriesComplete from={s14.from} duration={s14.duration} />
      </Sequence>
      <Sequence from={qz.from} durationInFrames={qz.duration}>
        <SceneQuizBank cfg={qz} />
      </Sequence>
    </AbsoluteFill>
  );
};
