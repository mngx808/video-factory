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
const LESSON_LABEL = "تصميم البرامج · فيديو ٤";
const FOOTER_LABEL = "BIS Level 3 · Software Design Video 04 · Ch5 Variables & Data Structures (v4_modern_light 4:5)";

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
// SCENE 01: VARIABLES, 7 DATA CATEGORIES & IMMUTABLE VS MUTABLE
// =========================================================================
const Scene01ImmutableMutable = ({ from }) => {
  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="المتغيرات: Immutable مقابل Mutable"
      sceneNum={1}
      from={from}
      audioFile="audio/scene1.wav"
    >
      <HeroHeader
        mood="hook_excited"
        badge="الفيديو الرابع · الفصل الخامس (ص 38–53) + محاضرة د. هيثم"
        title="المتغيرات في الذاكرة وتصنيف أنواع البيانات"
        subtitle="المتغير مكان محجوز في الذاكرة، وتنقسم الأنواع لقسمين رئيسيين في التعديل."
      />

      <SplitCompare
        delay={4}
        left={{
          badge: "غير قابلة للتغيير",
          title: <Ltr accent="#4F46E5">Immutable</Ltr>,
          accent: "#4F46E5",
          bg: "#EEF2FF",
          items: [
            "ينشئ بايثون مكاناً جديداً بالذاكرة عند التعديل.",
            "int · float · complex · bool",
            "str (النصوص) · tuple (الصفوف) · frozenset",
          ],
        }}
        right={{
          badge: "قابلة للتغيير",
          title: <Ltr accent="#059669">Mutable</Ltr>,
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "تقبل التعديل المباشر في نفس المكان بالذاكرة.",
            "list (القوائم) · set (المجموعات)",
            "dict (القواميس) · bytearray",
          ],
        }}
      />

      <SurfaceCard borderAccent="#0284C755" bg="#F0F9FF" padding="9px 12px" style={{ fontFamily: FONT_AR }}>
        <div style={{ fontSize: 13.5, fontWeight: 900, color: "#0369A1", marginBottom: 4 }}>
          التصنيفات السبعة في بايثون (ص 38):
        </div>
        <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>
          Text: str | Numeric: int, float, complex | Sequence: list, tuple, range | Mapping: dict | Set: set, frozenset | Bool: bool | Binary: bytes, bytearray
        </div>
      </SurfaceCard>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 02: STRINGS & POSITIVE / NEGATIVE INDEXING
// =========================================================================
const Scene02StringsIndexing = ({ from }) => {
  const letters = [
    { ch: "p", pos: "0", neg: "-6", col: "#4F46E5" },
    { ch: "y", pos: "1", neg: "-5", col: "#0284C7" },
    { ch: "t", pos: "2", neg: "-4", col: "#059669" },
    { ch: "h", pos: "3", neg: "-3", col: "#D97706" },
    { ch: "o", pos: "4", neg: "-2", col: "#7C3AED" },
    { ch: "n", pos: "5", neg: "-1", col: "#DC2626" },
  ];

  const strCode = [
    [{ t: "x", c: S.param }, { t: " = ", c: S.plain }, { t: "\"python\"", c: S.string }, { t: "   # or 'python' / \"\"\"multi-line\"\"\"", c: S.comment }],
    [{ t: "print", c: S.func, b: true }, { t: "(x[", c: S.plain }, { t: "0", c: S.string }, { t: "], x[", c: S.plain }, { t: "-1", c: S.string }, { t: "])", c: S.plain }, { t: "  # -> p  n", c: S.comment }],
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="النصوص (Strings) والفهرسة"
      sceneNum={2}
      from={from}
      audioFile="audio/scene2.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="ص 39 · الفهرسة الموجبة والعكسية السالبة"
        title="تمثيل النصوص ومواقع الأحرف (Index)"
        subtitle="من اليسار نبدأ بالصفر (0..5)، ومن اليمين نبدأ بسالب واحد (-1..-6)."
      />

      <SurfaceCard borderAccent="#4F46E544" bg="#FFFFFF" padding="10px 12px">
        <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6, textAlign: "center", fontFamily: FONT_MONO }}>
          {letters.map((it) => (
            <div key={it.pos} style={{ border: `2px solid ${it.col}55`, borderRadius: 10, padding: "6px 4px", backgroundColor: `${it.col}0D` }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: it.col }}>{it.ch}</div>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#059669" }}>{it.pos}</div>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#DC2626" }}>{it.neg}</div>
            </div>
          ))}
        </div>
      </SurfaceCard>

      <LiveCodePanel
        filename="string_index.py"
        languageBadge="IDLE"
        lines={strCode}
        charsPerFrame={1.6}
        startFrame={6}
        accent="#4F46E5"
      />

      <SmartCaption
        text="أول حرف x[0] وآخر حرف x[-1]"
        keyword="x[-1]"
        accent="#DC2626"
        badge="📌"
        delay={18}
        bottom={46}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 03: STRING SLICING (START INCLUDED, END EXCLUDED)
// =========================================================================
const Scene03Slicing = ({ from }) => {
  const sliceCode = [
    [{ t: "x", c: S.param }, { t: " = ", c: S.plain }, { t: "\"python\"", c: S.string }],
    [{ t: "print", c: S.func, b: true }, { t: "(x[2:5])", c: S.plain }, { t: "           # indexes 2, 3, 4", c: S.comment }],
    [{ t: "print", c: S.func, b: true }, { t: "(x[:3])", c: S.plain }, { t: "            # indexes 0, 1, 2", c: S.comment }],
    [{ t: "print", c: S.func, b: true }, { t: "(x[-2:])", c: S.plain }, { t: "           # from -2 to end", c: S.comment }],
    [{ t: "print", c: S.func, b: true }, { t: "(x[:-2] + x[-2:])", c: S.plain }, { t: "  # full string", c: S.comment }],
  ];
  const sliceOut = [
    { t: "tho", c: "#34D399", b: true },
    { t: "pyt", c: "#38BDF8" },
    { t: "on", c: "#FBBF24" },
    { t: "python", c: "#A78BFA", b: true },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="اقتطاع النصوص (Slicing)"
      sceneNum={3}
      from={from}
      audioFile="audio/scene3.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="ص 40 · قاعدة البداية مشمولة والنهاية غير مشمولة"
        title="اقتطاع أجزاء النص عبر [start:end]"
        subtitle="القاعدة الذهبية في الامتحان: يدخل start ولا يدخل end أبداً."
      />

      <LiveCodePanel
        filename="slicing_demo.py"
        languageBadge="PYTHON 3"
        lines={sliceCode}
        charsPerFrame={1.7}
        startFrame={4}
        accent="#0284C7"
      />

      <LiveOutputPanel
        title="IDLE SHELL OUTPUT"
        badge=">>>"
        accent="#059669"
        rows={sliceOut}
        startFrame={24}
        revealIntervalFrames={12}
      />

      <CalloutBanner
        icon="🎯"
        title="في x[2:5] نأخذ الفهارس 2 و 3 و 4 فقط (tho)، ويُستبعد الحرف الخامس (n)."
        accent="#D97706"
        bg="#FFFBEB"
        delay={30}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 04: NUMBERS & 7 ARITHMETIC OPERATIONS
// =========================================================================
const Scene04NumbersOps = ({ from }) => {
  const numCode = [
    [{ t: "a", c: S.param }, { t: " = 2;  ", c: S.plain }, { t: "b", c: S.param }, { t: " = 20.65;  ", c: S.plain }, { t: "c", c: S.param }, { t: " = 85 + 25j", c: S.plain }],
    [{ t: "print", c: S.func, b: true }, { t: "(10 / 5)", c: S.plain }, { t: "    # / always returns float!", c: S.comment }],
    [{ t: "print", c: S.func, b: true }, { t: "(17 % 3)", c: S.plain }, { t: "    # Modulo remainder", c: S.comment }],
    [{ t: "print", c: S.func, b: true }, { t: "(2 ** 2)", c: S.plain }, { t: "    # Power (exponent)", c: S.comment }],
    [{ t: "print", c: S.func, b: true }, { t: "(\"*\" * 10)", c: S.plain }, { t: " # String repetition", c: S.comment }],
  ];
  const numOut = [
    { t: "2.0", c: "#38BDF8", b: true },
    { t: "2", c: "#34D399" },
    { t: "4", c: "#FBBF24" },
    { t: "**********", c: "#A78BFA" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="الأرقام والعمليات الحسابية"
      sceneNum={4}
      from={from}
      audioFile="audio/scene4.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="ص 41 · int & float & complex"
        title="الأنواع الرقمية الثلاثة والعمليات الحسابية"
        subtitle="القسمة / تعطي float دائماً في بايثون 3، و % لباقي القسمة، و ** للأس."
      />

      <LiveCodePanel
        filename="numbers_ops.py"
        languageBadge="PYTHON 3"
        lines={numCode}
        charsPerFrame={1.7}
        startFrame={4}
        accent="#4F46E5"
      />

      <LiveOutputPanel
        title="OUTPUT"
        badge="CALC"
        accent="#059669"
        rows={numOut}
        startFrame={22}
        revealIntervalFrames={12}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 05: TYPE CASTING, COMPLEX RULE, ERRATA & RANDOM
// =========================================================================
const Scene05CastingAndRandom = ({ from }) => {
  const castCode = [
    [{ t: "print", c: S.func, b: true }, { t: "(", c: S.plain }, { t: "int", c: S.func }, { t: "(\"5\"), ", c: S.string }, { t: "int", c: S.func }, { t: "(5.9))", c: S.plain }, { t: "  # -> 5  5 (no rounding)", c: S.comment }],
    [{ t: "import ", c: S.keyword, b: true }, { t: "random", c: S.plain }],
    [{ t: "print", c: S.func, b: true }, { t: "(random.", c: S.plain }, { t: "randrange", c: S.func }, { t: "(1, 10))", c: S.plain }, { t: " # 1..9 (10 excluded)", c: S.comment }],
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="تحويل الأنواع (Casting) و random"
      sceneNum={5}
      from={from}
      audioFile="audio/scene5.wav"
    >
      <HeroHeader
        mood="warning_pitfall"
        badge="ص 42 + محاضرة د. هيثم + تصويب سكشن 2"
        title="دوال التحويل وقاعدة complex وتوليد العشوائي"
        subtitle="انتبه لأخطاء الورقة اليدوية ولحذف الكسر بدون تقريب في int()."
      />

      <LiveCodePanel
        filename="casting_random.py"
        languageBadge="VERIFIED"
        lines={castCode}
        charsPerFrame={1.7}
        startFrame={4}
        accent="#0284C7"
      />

      <SplitCompare
        delay={14}
        left={{
          badge: "أخطاء شائعة ✗",
          title: "احذر في الورقة والاختبار",
          accent: "#DC2626",
          bg: "#FEF2F2",
          items: [
            "(5,9) بفاصلة تُنشئ tuple لا float!",
            "int(5-9) تطرح فتُخرج -4.",
            "تحويل complex إلى int/float يطلق TypeError.",
          ],
        }}
        right={{
          badge: "التصحيح والقاعدة ✓",
          title: "الصيغة القياسية",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "استخدم النقطة العشرية: int(5.9) -> 5.",
            "جميع الدوال بحروف صغيرة: int, float, str.",
            "random.randrange(1, 10) من 1 إلى 9 فقط.",
          ],
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 06: BOOLEANS & THE 7 FALSE VALUES
// =========================================================================
const Scene06Booleans = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const falseCases = [
    { num: 1, label: <>القوس الدائري الفارغ <Ltr accent="#DC2626">{"()"}</Ltr></> },
    { num: 2, label: <>القائمة الفارغة <Ltr accent="#DC2626">{"[]"}</Ltr> والقاموس الفارغ <Ltr accent="#DC2626">{"{}"}</Ltr></> },
    { num: 3, label: <>الرقم صفر <Ltr accent="#DC2626">0</Ltr> والنص الفارغ <Ltr accent="#DC2626">{"\"\""}</Ltr></> },
    { num: 4, label: <>القيمة <Ltr accent="#DC2626">False</Ltr> والقيمة الفارغة <Ltr accent="#DC2626">None</Ltr></> },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="القيم المنطقية (Booleans)"
      sceneNum={6}
      from={from}
      audioFile="audio/scene6.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="ص 43 · True vs False"
        title="دالة التقييم bool() والحالات السبع لـ False"
        subtitle="كل قيمة غير فارغة أو غير صفرية تعطي True، ما عدا 7 حالات قياسية تحفظ جيداً."
      />

      <StepChecklist steps={falseCases} activeIdx={beat} accent="#DC2626" startFrame={4} stepFrames={5} />

      <SplitCompare
        delay={18}
        left={{
          badge: "تعطي True ✓",
          title: "قيم ممتلئة / صحيحة",
          accent: "#059669",
          bg: "#ECFDF5",
          items: ["10 > 9  -> True", "bool(\"python\") -> True", "bool(15) -> True"],
        }}
        right={{
          badge: "تعطي False ✗",
          title: "الحالات السبع الفارغة",
          accent: "#DC2626",
          bg: "#FEF2F2",
          items: ["10 < 9  -> False", "bool(()) | bool([]) | bool({})", "bool(0) | bool(\"\") | bool(None)"],
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 07: LIST VS TUPLE
// =========================================================================
const Scene07ListVsTuple = ({ from }) => {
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
      sectionTitle="القائمة (List) والصف (Tuple)"
      sceneNum={7}
      from={from}
      audioFile="audio/scene7.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="ص 44–45 + سكشن 1 (م. مريم طوسون)"
        title="هياكل مرتبة ومفهرسة: [] مرنة مقابل () ثابتة"
        subtitle="كلاهما يقبل الفهرسة والاقتطاع والتكرار، لكن list تتعدل و tuple لا تتعدل."
      />

      <LiveCodePanel
        filename="list_tuple.py"
        languageBadge="VS CODE"
        lines={listCode}
        charsPerFrame={1.7}
        startFrame={4}
        accent="#4F46E5"
      />

      <LiveOutputPanel
        title="OUTPUT"
        badge="LIST & TUPLE"
        accent="#059669"
        rows={listOut}
        startFrame={24}
        revealIntervalFrames={14}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 08: 5 HELPER FUNCTIONS (LEN, MAX, MIN, SUM, SORTED)
// =========================================================================
const Scene08HelperFunctions = ({ from }) => {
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
      audioFile="audio/scene8.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="ملخص سكشن 3 · 5 دوال أساسية للامتحان"
        title="len و max و min و sum و sorted"
        subtitle="دوال جاهزة سريعة على النصوص والقوائم — تكتب دائماً بحروف صغيرة."
      />

      <LiveCodePanel
        filename="helper_funcs.py"
        languageBadge="VERIFIED"
        lines={fnCode}
        charsPerFrame={1.6}
        startFrame={4}
        accent="#0284C7"
      />

      <LiveOutputPanel
        title="OUTPUT"
        badge="5 FUNCS"
        accent="#059669"
        rows={fnOut}
        startFrame={20}
        revealIntervalFrames={14}
      />

      <CalloutBanner
        icon="⚠️"
        title="خطأ في الورقة اليدوية: كتابة Len أو Sum بحرف كبير تسبب NameError فوراً!"
        accent="#DC2626"
        bg="#FEF2F2"
        delay={26}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 09: SETS (3 GOLDEN PROPERTIES & UNHASHABLE LIST ERROR)
// =========================================================================
const Scene09SetsIntro = ({ from }) => {
  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="المجموعات (Sets) وخطأ unhashable"
      sceneNum={9}
      from={from}
      audioFile="audio/scene9.wav"
    >
      <HeroHeader
        mood="warning_pitfall"
        badge="ص 45–46 · 3 خصائص ذهبية تتكرر في الامتحان"
        title="المجموعة {} غير مرتبة وتمنع التكرار وترفض list"
        subtitle="لا يوجد فهرس index في المجموعة، ولا تقبل بداخلها إلا العناصر الثابتة (Immutable)."
      />

      <SplitCompare
        delay={4}
        left={{
          badge: "مثال صحيح ✓",
          title: "عناصر ثابتة مقبولة",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "s = {\"hello\", 604, (1, 2, 3)}",
            "s = {1, 2, 5, 3, 2, 4, 3} -> len(s) = 5",
            "تحذف العناصر المكررة تلقائياً.",
          ],
        }}
        right={{
          badge: "مثال خاطئ ✗",
          title: "يسبب TypeError فوراً",
          accent: "#DC2626",
          bg: "#FEF2F2",
          items: [
            "s = {[\"python\", \"c++\"], 604}",
            "TypeError: unhashable type: 'list'",
            "s[0] يسبب TypeError (بلا فهرس).",
          ],
        }}
      />

      <CalloutBanner
        icon="💡"
        title="ملاحظة: قد تظهر الأرقام الصغيرة مرتبة عند الطباعة، لكن المجموعة غير مرتبة برمجياً."
        accent="#4F46E5"
        bg="#EEF2FF"
        delay={18}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 10: SET METHODS, POP() CORRECTION & FROZENSET
// =========================================================================
const Scene10SetMethodsFrozenset = ({ from }) => {
  const setCode = [
    [{ t: "s", c: S.param }, { t: " = {10, 20};  s.", c: S.plain }, { t: "add", c: S.func }, { t: "(30);  s.", c: S.plain }, { t: "update", c: S.func }, { t: "([40, 20])", c: S.plain }],
    [{ t: "s.", c: S.plain }, { t: "remove", c: S.func }, { t: "(20)", c: S.plain }, { t: "       # KeyError if missing", c: S.comment }],
    [{ t: "s.", c: S.plain }, { t: "pop", c: S.func }, { t: "()", c: S.plain }, { t: "             # Removes an ARBITRARY element!", c: S.comment }],
    [{ t: "s.", c: S.plain }, { t: "clear", c: S.func }, { t: "()", c: S.plain }, { t: "           # -> set()  |  del s -> NameError", c: S.comment }],
    [{ t: "fs", c: S.param }, { t: " = ", c: S.plain }, { t: "frozenset", c: S.func }, { t: "([1, 2])", c: S.plain }, { t: " # fs.remove(1) -> AttributeError", c: S.comment }],
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="أوامر المجموعات و frozenset"
      sceneNum={10}
      from={from}
      audioFile="audio/scene10.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="ص 46–48 · تصويب pop() والمجموعة المجمدة"
        title="التعديل والحذف في set والفرق عن frozenset"
        subtitle="frozenset نسخة ثابتة لا تقبل add أو remove وتصلح كمفتاح للقاموس."
      />

      <LiveCodePanel
        filename="set_frozenset.py"
        languageBadge="VERIFIED"
        lines={setCode}
        charsPerFrame={1.7}
        startFrame={4}
        accent="#7C3AED"
      />

      <SplitCompare
        delay={18}
        left={{
          badge: "تصويب pop() و clear vs del",
          title: "قواعد set الحرجة",
          accent: "#0284C7",
          bg: "#F0F9FF",
          items: [
            "pop() تحذف عنصراً عشوائياً (ليست مرتبة).",
            "clear() تفرغ لـ set()، و del تحذف المتغير.",
          ],
        }}
        right={{
          badge: "frozenset",
          title: "مجموعة مجمدة ثابتة",
          accent: "#DC2626",
          bg: "#FEF2F2",
          items: [
            "لا تمتلك add أو remove أو pop.",
            "محاولة الحذف تعطي AttributeError.",
          ],
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 11: DICTIONARIES ANATOMY (KEY: VALUE RULES)
// =========================================================================
const Scene11DictAnatomy = ({ from }) => {
  const dictCode = [
    [{ t: "cars", c: S.param }, { t: " = {", c: S.plain }, { t: "\"brand\"", c: S.string }, { t: ": ", c: S.plain }, { t: "\"BMW\"", c: S.string }, { t: ", ", c: S.plain }, { t: "\"year\"", c: S.string }, { t: ": ", c: S.plain }, { t: "\"1964\"", c: S.string }, { t: "}", c: S.plain }],
    [{ t: "print", c: S.func, b: true }, { t: "(", c: S.plain }, { t: "len", c: S.func }, { t: "(cars))", c: S.plain }, { t: "  # 2 (each key:value pair = 1 item)", c: S.comment }],
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="القواميس (Dictionaries) وقواعدها"
      sceneNum={11}
      from={from}
      audioFile="audio/scene11.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="ص 48–49 · أزواج key: value"
        title="بنية القاموس dict وشروط المفاتيح والقيم"
        subtitle="يكتب بأقواس {} مع نقطتين :، ويُحسب كل زوج مفتاح:قيمة كعنصر واحد."
      />

      <LiveCodePanel
        filename="dict_intro.py"
        languageBadge="PYTHON 3"
        lines={dictCode}
        charsPerFrame={1.6}
        startFrame={4}
        accent="#059669"
      />

      <SplitCompare
        delay={14}
        left={{
          badge: "المفاتيح Keys",
          title: "شروط صارمة",
          accent: "#DC2626",
          bg: "#FEF2F2",
          items: [
            "فريدة لا تتكرر (Unique).",
            "غير قابلة للتغيير (Immutable):",
            "str, int, float, tuple, frozenset فقط.",
          ],
        }}
        right={{
          badge: "القيم Values",
          title: "مرونة كاملة",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "يمكن أن تتكرر بحرية.",
            "تقبل أي نوع بيانات:",
            "أرقام، نصوص، قوائم، أو قواميس أخرى.",
          ],
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 12: DICT OPERATIONS (GET, UPDATE, POP, POPITEM, IN)
// =========================================================================
const Scene12DictOps = ({ from }) => {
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
      sectionTitle="عمليات القاموس واختبار العضوية"
      sceneNum={12}
      from={from}
      audioFile="audio/scene12.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="ص 49–51 · القراءة والتحديث والحذف"
        title="get() و keys() و values() و pop() و popitem()"
        subtitle="قاعدة الامتحان الذهبية: المعامل in يفحص المفاتيح فقط ولا يبحث في القيم."
      />

      <LiveCodePanel
        filename="dict_ops.py"
        languageBadge="VERIFIED"
        lines={opsCode}
        charsPerFrame={1.7}
        startFrame={4}
        accent="#4F46E5"
      />

      <LiveOutputPanel
        title="OUTPUT"
        badge="DICT OPS"
        accent="#059669"
        rows={opsOut}
        startFrame={22}
        revealIntervalFrames={14}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 13: NESTED DICTIONARIES & DICT() CONSTRUCTOR
// =========================================================================
const Scene13NestedDict = ({ from }) => {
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
      sectionTitle="القواميس المتداخلة وباني dict()"
      sceneNum={13}
      from={from}
      audioFile="audio/scene13.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="ص 52–53 · آخر صفحتين بالفصل الخامس"
        title="طريقتا القاموس المتداخل وباني dict()"
        subtitle="في dict() نحذف التنصيص حول المفاتيح النصية ونستبدل النقطتين بعلامة =."
      />

      <LiveCodePanel
        filename="nested_dict.py"
        languageBadge="PYTHON 3"
        lines={nestedCode}
        charsPerFrame={1.7}
        startFrame={4}
        accent="#0284C7"
      />

      <LiveOutputPanel
        title="dict() OUTPUT"
        badge="OK"
        accent="#059669"
        rows={nestedOut}
        startFrame={22}
        revealIntervalFrames={14}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 14: GOLDEN 5-STRUCTURE COMPARISON BOARD
// =========================================================================
const Scene14GoldenCompare = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 5);
  const rows = [
    { name: "list []", desc: "مرتب · مفهرس · قابل للتغيير · يقبل التكرار · append/insert", col: "#4F46E5" },
    { name: "tuple ()", desc: "مرتب · مفهرس · غير قابل للتغيير · يقبل التكرار · ثابت", col: "#0284C7" },
    { name: "set {}", desc: "غير مرتب · بلا فهرس · قابل للتغيير · يمنع التكرار · يرفض list", col: "#059669" },
    { name: "frozenset", desc: "غير مرتب · بلا فهرس · مجمد لا يقبل add/remove · يصلح كمفتاح", col: "#D97706" },
    { name: "dict {k:v}", desc: "أزواج مفتاح:قيمة · مفاتيح فريدة ثابتة · قيم مرنة · قابل للتغيير", col: "#7C3AED" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="لوحة المقارنة الذهبية للهياكل الـ 5"
      sceneNum={14}
      from={from}
      audioFile="audio/scene14.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="ملخص الفاينال · مقارنة شاملة في لوحة واحدة"
        title="الفروق الحاسمة بين list و tuple و set و frozenset و dict"
        subtitle="احفظ هذه الصفات الخمس لتحل أي سؤال مقارنة أو اكتشاف خطأ في ثوانٍ."
      />

      <StaggerList
        items={rows}
        startFrame={3}
        stepFrames={5}
        gap={7}
        renderItem={(r, idx) => {
          const active = beat === idx;
          return (
            <SurfaceCard
              padding="8px 12px"
              borderAccent={active ? r.col : `${r.col}44`}
              bg={active ? `${r.col}10` : "#FFFFFF"}
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, fontFamily: FONT_AR }}
            >
              <span style={{ fontSize: 12.6, fontWeight: 700, color: LIGHT_THEME.textPrimary }}>{r.desc}</span>
              <Ltr accent={r.col}>{r.name}</Ltr>
            </SurfaceCard>
          );
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 15: RECAP & ROADMAP TO VIDEO 05 + QUIZ BANK
// =========================================================================
const Scene15RecapAndNext = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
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
      sectionTitle="ختام الفصل الخامس والتمهيد للتطبيق"
      sceneNum={15}
      from={from}
      audioFile="audio/scene15.wav"
    >
      <HeroHeader
        mood="hook_excited"
        badge="اكتمل الفصل الخامس 100%"
        title="من هياكل البيانات إلى التطبيق العملي في الفيديو 05"
        subtitle="في الفيديو الخامس والأخير: الشروط والحلقات والدوال وشيتات السكاشن ومشاريع Tkinter."
      />

      <PipelineNodesDiagram nodes={roadmap} activeIndex={beat} accent="#4F46E5" />

      <CalloutBanner
        icon="🎯"
        title="استعد الآن لبنك الأسئلة التفاعلي للفصل الخامس (14 سؤالاً · مؤقت 4 ثوانٍ)"
        pill={<Ltr accent="#7C3AED">Quiz Time</Ltr>}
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
      { k: "أ", t: "bool([])" },
      { k: "ب", t: "bool(0)" },
      { k: "ج", t: "bool(\"python\")" },
      { k: "د", t: "bool(None)" },
    ],
    correct: 2,
    takeaway: "كل من [] و 0 و None من حالات False السبع، أما النص غير الفارغ فيعطي True.",
  },
  {
    id: 7,
    q: <>ما نوع الخطأ عند محاولة استدعاء <Ltr accent="#DC2626">{"x.remove(\"c++\")"}</Ltr> على كائن <Ltr accent="#D97706">frozenset</Ltr>؟</>,
    opts: [
      { k: "أ", t: "NameError" },
      { k: "ب", t: "AttributeError" },
      { k: "ج", t: "ZeroDivisionError" },
      { k: "د", t: "IndexError" },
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
      { k: "أ", t: "tho" },
      { k: "ب", t: "thon" },
      { k: "ج", t: "pyt" },
    ],
    correct: 0,
    takeaway: "الفهارس المشمولة هي 2 (t) و 3 (h) و 4 (o)، أما الفهرس 5 فغير مشمول.",
  },
  {
    id: 10,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"x = \"python\""}</Ltr> ثم <Ltr accent="#0284C7">{"print(x[:3] + x[-2:])"}</Ltr>، ما المخرج؟</>,
    opts: [
      { k: "أ", t: "python" },
      { k: "ب", t: "pyton" },
      { k: "ج", t: "pythn" },
    ],
    correct: 1,
    takeaway: "x[:3] تعطي \"pyt\" و x[-2:] تعطي \"on\" ودمجهما ينتج \"pyton\".",
  },
  {
    id: 11,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"print(int(5.9), 17 % 3, 10 / 5)"}</Ltr>، ما المخرج؟</>,
    opts: [
      { k: "أ", t: "6 2 2" },
      { k: "ب", t: "5 2 2.0" },
      { k: "ج", t: "5 5 2.0" },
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
      { k: "ج", t: "TypeError" },
    ],
    correct: 1,
    takeaway: "المجموعة set تحذف التكرارات وتحتفظ بالعناصر الفريدة الخمسة {1,2,3,4,5} فقط.",
  },
  {
    id: 13,
    q: <>تتبع كود: <Ltr accent="#4F46E5">{"nums = {1:\"one\", 2:\"two\", 3:\"three\"}; nums[1]=\"ten\""}</Ltr> ثم <Ltr accent="#0284C7">{"print(\"one\" in nums, 1 in nums, nums.get(2))"}</Ltr>:</>,
    opts: [
      { k: "أ", t: "True True two" },
      { k: "ب", t: "False True two" },
      { k: "ج", t: "False False ten" },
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
          badge="بنك الأسئلة التفاعلي · الفصل الخامس"
          title="14 سؤالاً متدرجاً في المتغيرات وهياكل البيانات"
          subtitle="النصوص والاقتطاع، الأرقام والتحويل، وحالات bool، و list و tuple و set و dict."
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
export const SdVideo04Light = () => {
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
        <Scene01ImmutableMutable from={s1.from} />
      </Sequence>
      <Sequence from={s2.from} durationInFrames={s2.duration}>
        <Scene02StringsIndexing from={s2.from} />
      </Sequence>
      <Sequence from={s3.from} durationInFrames={s3.duration}>
        <Scene03Slicing from={s3.from} />
      </Sequence>
      <Sequence from={s4.from} durationInFrames={s4.duration}>
        <Scene04NumbersOps from={s4.from} />
      </Sequence>
      <Sequence from={s5.from} durationInFrames={s5.duration}>
        <Scene05CastingAndRandom from={s5.from} />
      </Sequence>
      <Sequence from={s6.from} durationInFrames={s6.duration}>
        <Scene06Booleans from={s6.from} duration={s6.duration} />
      </Sequence>
      <Sequence from={s7.from} durationInFrames={s7.duration}>
        <Scene07ListVsTuple from={s7.from} />
      </Sequence>
      <Sequence from={s8.from} durationInFrames={s8.duration}>
        <Scene08HelperFunctions from={s8.from} />
      </Sequence>
      <Sequence from={s9.from} durationInFrames={s9.duration}>
        <Scene09SetsIntro from={s9.from} />
      </Sequence>
      <Sequence from={s10.from} durationInFrames={s10.duration}>
        <Scene10SetMethodsFrozenset from={s10.from} />
      </Sequence>
      <Sequence from={s11.from} durationInFrames={s11.duration}>
        <Scene11DictAnatomy from={s11.from} />
      </Sequence>
      <Sequence from={s12.from} durationInFrames={s12.duration}>
        <Scene12DictOps from={s12.from} />
      </Sequence>
      <Sequence from={s13.from} durationInFrames={s13.duration}>
        <Scene13NestedDict from={s13.from} />
      </Sequence>
      <Sequence from={s14.from} durationInFrames={s14.duration}>
        <Scene14GoldenCompare from={s14.from} duration={s14.duration} />
      </Sequence>
      <Sequence from={s15.from} durationInFrames={s15.duration}>
        <Scene15RecapAndNext from={s15.from} duration={s15.duration} />
      </Sequence>
      <Sequence from={qz.from} durationInFrames={qz.duration}>
        <SceneQuizBank cfg={qz} />
      </Sequence>
    </AbsoluteFill>
  );
};
