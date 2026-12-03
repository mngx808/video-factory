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
  InteractiveQuizCard,
  QuizIntroSlide,
  SpringReveal,
  StaggerList,
  PulseBadge,
  Ltr,
  useBeatIndex,
} from "../lib";
import { HeroStage, SmartCaption } from "../components/motion";
import timings from "../timings.json";

const S = LIGHT_THEME.syntax;
const TOTAL_SCENES = 15;
const LESSON_LABEL = "قواعد البيانات · فيديو ٤";
const FOOTER_LABEL = "BIS Level 3 · Database Video 04 · SQL DML (v4_modern_light 4:5)";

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
      <SceneStage gap={11}>{children}</SceneStage>
      {audioFile && <Audio src={staticFile(audioFile)} />}
    </AbsoluteFill>
  );
};

// =========================================================================
// SCENE 01: INTRO — WHY DML? (FIG 4-1)
// =========================================================================
const Scene01DmlIntro = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 3);
  const ops = [
    { icon: "+ INSERT", ar: "إضافة سجلات جديدة", desc: "إدخال صفوف كاملة أو حقول محددة في الجدول.", col: "#059669" },
    { icon: "◆ UPDATE", ar: "تعديل سجلات موجودة", desc: "تحديث قيم الأعمدة بدقة عبر شرط WHERE.", col: "#0284C7" },
    { icon: "✕ DELETE", ar: "حذف سجلات غير مرغوبة", desc: "إزالة صف أو مجموعة صفوف محددة بالشرط.", col: "#DC2626" },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="الفصل الرابع: لغة معالجة البيانات DML"
      sceneNum={1}
      from={from}
      audioFile="audio/scene1.wav"
    >
      <HeroHeader
        mood="hook_excited"
        badge="الفيديو الرابع والأخير · SQL DML + المعمل"
        title="من مستودعات صماء إلى أنظمة بيانات حية"
        subtitle="ثلاثة أوامر ديناميكية للتعامل مع الصفوف: INSERT و UPDATE و DELETE."
      />

      <StaggerList
        items={ops}
        startFrame={4}
        stepFrames={7}
        gap={9}
        renderItem={(op, idx) => {
          const active = beat === idx;
          return (
            <SurfaceCard
              padding="11px 14px"
              borderAccent={active ? op.col : `${op.col}44`}
              bg={active ? `${op.col}10` : "#FFFFFF"}
              style={{ fontFamily: FONT_AR }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <span style={{ fontSize: 16, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{op.ar}</span>
                <Ltr accent={op.col}>{op.icon}</Ltr>
              </div>
              <div style={{ fontSize: 13.4, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{op.desc}</div>
            </SurfaceCard>
          );
        }}
      />

      <SmartCaption
        text="DML تحوّل القواعد الصماء لأنظمة حية"
        keyword="DML"
        accent="#059669"
        badge="⚡"
        delay={20}
        bottom={46}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 02: INSERT FORM 1 (ALL FIELDS) + DBO.EMPLOYEE (Ex1 & Ex5)
// =========================================================================
const Scene02InsertAllCols = ({ from }) => {
  const codeLines = [
    [{ t: "-- Ex1: Explicit columns list", c: S.comment }],
    [{ t: "INSERT INTO ", c: S.keyword, b: true }, { t: "Employee (ID, FullName, Adress, Age, Salary, JoinDate)", c: S.func }],
    [{ t: "VALUES ", c: S.keyword, b: true }, { t: "(1, ", c: S.param }, { t: "'Ahmed'", c: S.string }, { t: ", ", c: S.plain }, { t: "'Giza'", c: S.string }, { t: ", 25, 3000, ", c: S.param }, { t: "'14/01/2000'", c: S.string }, { t: ");", c: S.plain }],
    [{ t: "-- Ex5: Omitting column names (2 strict rules!)", c: S.comment }],
    [{ t: "INSERT INTO ", c: S.keyword, b: true }, { t: "EMPLOYEE ", c: S.func }, { t: "VALUES ", c: S.keyword, b: true }, { t: "(2, ", c: S.param }, { t: "'Mona'", c: S.string }, { t: ", ", c: S.plain }, { t: "'Cairo'", c: S.string }, { t: ", 28, 4200, ", c: S.param }, { t: "'01/03/2021'", c: S.string }, { t: ");", c: S.plain }],
  ];

  const rules = [
    { label: "1. معرفة الترتيب الدقيق لجميع الأعمدة (صعب في الجداول +20 عموداً)." },
    { label: "2. مطابقة عدد القيم لعدد أعمدة الجدول تماماً + تنصيص مفرد للنص والتاريخ." },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="أمر INSERT — الصيغة الأولى (كل الحقول)"
      sceneNum={2}
      from={from}
      audioFile="audio/scene2.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="شكل 4-2: جدول dbo.Employee · Ex1 & Ex5"
        title="إدخال صف كامل بذكر الأعمدة أو اختصارها"
        subtitle="لاحظ كتابة Adress بحرف d واحد كما وردت نصاً في الكتاب."
      />

      <SurfaceCard borderAccent="#4F46E544" bg="#EEF2FF" padding="7px 12px">
        <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 800, color: "#312E81", textAlign: "center" }}>
          dbo.Employee: [ PK ID | FullName | Adress | Age | Salary | JoinDate ]
        </div>
      </SurfaceCard>

      <LiveCodePanel
        filename="insert_all_columns.sql"
        languageBadge="Ex1 & Ex5"
        lines={codeLines}
        charsPerFrame={2.2}
        startFrame={4}
        accent="#4F46E5"
        fontSize={12}
      />

      <StepChecklist steps={rules} activeIdx={1} accent="#DC2626" startFrame={14} stepFrames={8} />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 03: INSERT FORM 2 (SPECIFIC FIELDS) + MULTI-ROW + IDENTITY (Ex2–Ex4)
// =========================================================================
const Scene03InsertSpecificMulti = ({ from }) => {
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
      sectionTitle="حقول محددة والإضافة المتعددة (Ex2–Ex4)"
      sceneNum={3}
      from={from}
      audioFile="audio/scene3.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="الصيغة الثانية لـ INSERT و Multi-row"
        title="إدخال أعمدة محددة وترك الحقول الاختيارية NULL"
        subtitle="مرونة الترتيب، وحفظ عدة صفوف بفاصلة بين الأقواس."
      />

      <LiveCodePanel
        filename="insert_specific_multi.sql"
        languageBadge="Ex2 – Ex4"
        lines={codeLines}
        charsPerFrame={2.2}
        startFrame={4}
        accent="#059669"
        fontSize={12}
      />

      <CalloutBanner
        delay={18}
        icon="⚠️"
        title="قاعدة ذهبية: لا تضع أبداً عمود الزيادة التلقائية IDENTITY داخل قائمة الأعمدة في جملة INSERT!"
        accent="#D97706"
        bg="#FFFBEB"
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 04: UPDATE & DANGER OF MISSING WHERE (Ex6)
// =========================================================================
const Scene04UpdateWhereWarning = ({ from }) => {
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
      audioFile="audio/scene4.wav"
    >
      <HeroHeader
        mood="warning_pitfall"
        badge="تحذير امتحاني قاتل (Ex6)"
        title="تعديل البيانات بأمر UPDATE وخطورة نسيان WHERE"
        subtitle="غياب WHERE لا يعدّل الصف الأول فقط — بل يعدّل الجدول كله دفعة واحدة!"
      />

      <LiveCodePanel
        filename="update_where_safety.sql"
        languageBadge="Ex6 · SAFETY"
        lines={codeLines}
        charsPerFrame={2.2}
        startFrame={4}
        accent="#DC2626"
        fontSize={12}
      />

      <LiveOutputPanel
        title="SQL EXECUTION IMPACT"
        badge="WHERE GUARD"
        accent="#059669"
        rows={outputRows}
        startFrame={20}
        revealIntervalFrames={26}
        fontSize={12.2}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 05: 11 COMPARISON OPERATORS (PAGE 8 + Ex8)
// =========================================================================
const Scene05ComparisonOps = ({ from }) => {
  const ops = [
    { sym: "=", name: "يساوي" },
    { sym: "<> / !=", name: "لا يساوي" },
    { sym: ">", name: "أكبر من" },
    { sym: "<", name: "أصغر من" },
    { sym: ">=", name: "أكبر أو يساوي" },
    { sym: "<=", name: "أصغر أو يساوي" },
    { sym: "BETWEEN", name: "نطاق بين قيمتين" },
    { sym: "LIKE", name: "بحث عن نمط نصي" },
    { sym: "IN", name: "اختيار من قائمة" },
    { sym: "IS NULL", name: "حقل فارغ (غير معرف)" },
    { sym: "IS NOT NULL", name: "حقل يحتوي قيمة" },
  ];

  const ex8Code = [
    [{ t: "UPDATE ", c: S.keyword, b: true }, { t: "Employee ", c: S.func }, { t: "SET ", c: S.keyword }, { t: "Salary = 5000 ", c: S.param }, { t: "WHERE ", c: S.keyword, b: true }, { t: "Age >= 30;", c: S.plain }],
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="معاملات المقارنة الـ 11 مع WHERE"
      sceneNum={5}
      from={from}
      audioFile="audio/scene5.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="صفحة 8 · أدوات التصفية والشرط"
        title="إحدى عشرة أداة مقارنة قوية بعد جملة WHERE"
        subtitle="ست علامات أساسية + خمسة معاملات متخصصة (مثال 8: Age >= 30)."
      />

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6.5, fontFamily: FONT_AR }}>
        {ops.map((o, idx) => (
          <SpringReveal key={o.sym} delay={3 + idx * 2} direction="up" distance={8}>
            <SurfaceCard padding="6px 8px" borderAccent="#4F46E544" style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Ltr accent="#4F46E5">{o.sym}</Ltr>
              <span style={{ fontSize: 11.4, fontWeight: 800, color: LIGHT_THEME.textSecondary }}>{o.name}</span>
            </SurfaceCard>
          </SpringReveal>
        ))}
      </div>

      <LiveCodePanel
        filename="ex8_comparison.sql"
        languageBadge="Ex8"
        lines={ex8Code}
        charsPerFrame={2.5}
        startFrame={16}
        accent="#0284C7"
        fontSize={12.6}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 06: BETWEEN (Ex9 + 110.0/100) & IN (Ex10)
// =========================================================================
const Scene06BetweenAndIn = ({ from }) => {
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
      sectionTitle="معامل النطاق BETWEEN ومعامل القائمة IN"
      sceneNum={6}
      from={from}
      audioFile="audio/scene6.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="شكل 4-3 · Ex9 & Ex10"
        title="استهداف نطاق (BETWEEN) أو قائمة محددة (IN)"
        subtitle="في SQL Server اكتب 110.0/100 أو 1.10 لأن قسمة الصحيح 110/100 تعطي 1 فقط!"
      />

      <HeroStage accent="#4F46E5" bgTint="#EEF2FF" padding="8px 12px">
        <div dir="ltr" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 12, fontWeight: 900 }}>
          <span style={{ background: "#4F46E5", color: "#FFF", padding: "4px 10px", borderRadius: 8 }}>Low: 2000</span>
          <span style={{ color: "#312E81" }}>◄─── BETWEEN 2000 AND 5000 ───►</span>
          <span style={{ background: "#059669", color: "#FFF", padding: "4px 10px", borderRadius: 8 }}>High: 5000</span>
        </div>
      </HeroStage>

      <LiveCodePanel
        filename="between_and_in.sql"
        languageBadge="Ex9 & Ex10"
        lines={codeLines}
        charsPerFrame={2.2}
        startFrame={6}
        accent="#0284C7"
        fontSize={12}
      />

      <CalloutBanner
        delay={22}
        icon="💡"
        title="ملاحظة الكتاب (Ex10): المقصود عملياً هو عمود ID (وليس اسم الجدول EMPLOYEE IN) مع 5 قواعد لـ IN."
        accent="#D97706"
        bg="#FFFBEB"
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 07: LIKE WILDCARDS (% vs _, Ex11)
// =========================================================================
const Scene07LikeWildcards = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 3);
  const patterns = [
    { pat: "WHERE FullName LIKE 'A%'", meaning: "يبدأ بحرف A", ex: "Ahmed, Ali, Amr", col: "#4F46E5" },
    { pat: "WHERE FullName LIKE '%A%'", meaning: "يحتوي حرف A في أي موضع", ex: "Sama, Tarek, Omar", col: "#0284C7" },
    { pat: "WHERE FullName LIKE '%A'", meaning: "ينتهي بحرف A", ex: "Mona, Sara, Laila", col: "#059669" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="معامل التشابه LIKE (% و _)"
      sceneNum={7}
      from={from}
      audioFile="audio/scene7.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="المثال الحادي عشر (Ex11)"
        title="البحث في النصوص باستخدام LIKE ورمزي % و _"
        subtitle="لا نستخدم = مع أنماط البحث النصي، بل معامل LIKE حصراً."
      />

      <StaggerList
        items={patterns}
        startFrame={4}
        stepFrames={7}
        gap={8}
        renderItem={(p, idx) => {
          const active = beat === idx;
          return (
            <SurfaceCard
              padding="10px 13px"
              borderAccent={active ? p.col : `${p.col}44`}
              bg={active ? `${p.col}0F` : "#FFFFFF"}
              style={{ fontFamily: FONT_AR }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <Ltr accent={p.col}>{p.pat}</Ltr>
                <span style={{ fontSize: 13.5, fontWeight: 900, color: p.col }}>{p.meaning}</span>
              </div>
              <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>
                Matches: {p.ex}
              </div>
            </SurfaceCard>
          );
        }}
      />

      <SplitCompare
        delay={18}
        left={{
          badge: "Wildcard 1",
          title: "النسبة المئوية (%)",
          accent: "#4F46E5",
          bg: "#EEF2FF",
          items: ["تمثل أي تتابع أحرف بأي طول (0 أو أكثر)."],
        }}
        right={{
          badge: "Wildcard 2",
          title: "الشرطة السفلية (_)",
          accent: "#DC2626",
          bg: "#FEF2F2",
          items: ["تمثل حرفاً واحداً فقط غير محدد."],
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 08: NULL vs 0 vs ' ' AND IS NULL / IS NOT NULL
// =========================================================================
const Scene08NullVsZeroSpace = ({ from }) => {
  const cells = [
    { val: "0", label: "رقم حقيقي (صفر)", col: "#0284C7", bg: "#F0F9FF" },
    { val: "' '", label: "مسافة نصية (Blank Space)", col: "#D97706", bg: "#FFFBEB" },
    { val: "NULL", label: "قيمة خالية (غير معرفة أصلاً)", col: "#DC2626", bg: "#FEF2F2" },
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
      audioFile="audio/scene8.wav"
    >
      <HeroHeader
        mood="warning_pitfall"
        badge="سؤال امتحاني شهير"
        title="ما الفرق بين NULL والصفر (0) والمسافة (' ')؟"
        subtitle="NULL تعني عدم وجود أي بيانات مطلقاً — ونختبرها بـ IS NULL وليس =."
      />

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, fontFamily: FONT_AR }}>
        {cells.map((c, idx) => (
          <SpringReveal key={c.val} delay={4 + idx * 5} direction="up" distance={10}>
            <SurfaceCard padding="10px" borderAccent={c.col} bg={c.bg} style={{ textAlign: "center" }}>
              <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: c.col, marginBottom: 4 }}>{c.val}</div>
              <div style={{ fontSize: 12, fontWeight: 800, color: LIGHT_THEME.textPrimary }}>{c.label}</div>
            </SurfaceCard>
          </SpringReveal>
        ))}
      </div>

      <LiveCodePanel
        filename="is_null_check.sql"
        languageBadge="IS NULL / IS NOT NULL"
        lines={codeLines}
        charsPerFrame={2.3}
        startFrame={12}
        accent="#4F46E5"
        fontSize={12}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 09: LOGICAL OPERATORS (AND, OR, NOT — Ex12–Ex17)
// =========================================================================
const Scene09LogicalOps = ({ from }) => {
  const gates = [
    { op: "AND", desc: "تقاطع: يجب تحقق جميع الشروط معاً", col: "#4F46E5" },
    { op: "OR", desc: "اتحاد: يكفي تحقق شرط واحد فقط", col: "#059669" },
    { op: "NOT", desc: "نفي: عكس نتيجة الشرط المنطقي", col: "#DC2626" },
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
      sectionTitle="المعاملات المنطقية AND و OR و NOT"
      sceneNum={9}
      from={from}
      audioFile="audio/scene9.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="الأمثلة 12 – 17 · دمج الشروط في WHERE"
        title="المعاملات المنطقية الثلاثة (AND · OR · NOT)"
        subtitle="تضييق النطاق بـ AND، توسيعه بـ OR، وعكس الشرط بـ NOT."
      />

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, fontFamily: FONT_AR }}>
        {gates.map((g, idx) => (
          <SpringReveal key={g.op} delay={3 + idx * 5} direction="up" distance={10}>
            <SurfaceCard padding="8px 10px" borderAccent={`${g.col}55`}>
              <Ltr accent={g.col}>{g.op}</Ltr>
              <div style={{ fontSize: 11.8, fontWeight: 800, color: LIGHT_THEME.textSecondary, marginTop: 3 }}>{g.desc}</div>
            </SurfaceCard>
          </SpringReveal>
        ))}
      </div>

      <LiveCodePanel
        filename="logical_operators_ex12_17.sql"
        languageBadge="Ex12 – Ex17"
        lines={codeLines}
        charsPerFrame={2.3}
        startFrame={10}
        accent="#0284C7"
        fontSize={11.8}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 10: RULES OF PRECEDENCE & SILENT PARENTHESES BUG (Ex18)
// =========================================================================
const Scene10PrecedencePyramid = ({ from }) => {
  const levels = [
    { rank: "👑 0", name: "الأقواس ( ) — تملك الأولوية القصوى وتكسر الترتيب", col: "#7C3AED" },
    { rank: "1", name: "جميع عوامل المقارنة (=, >, <, LIKE, BETWEEN, IS NULL)", col: "#0284C7" },
    { rank: "2", name: "المعامل المنطقي NOT", col: "#DC2626" },
    { rank: "3", name: "المعامل المنطقي AND", col: "#059669" },
    { rank: "4", name: "المعامل المنطقي OR (الأقل أسبقية)", col: "#D97706" },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="أسبقية المعاملات والأقواس (Ex18)"
      sceneNum={10}
      from={from}
      audioFile="audio/scene10.wav"
    >
      <HeroHeader
        mood="warning_pitfall"
        badge="أخطر جزء في الفصل الرابع (مثال 18)"
        title="قواعد أسبقية المعاملات وخطأ الأقواس الصامت"
        subtitle="تغيير موضع القوس لا يظهر رسالة خطأ — بل يحدث بيانات خاطئة بصمت تام!"
      />

      <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 5.5, fontFamily: FONT_AR }}>
        {levels.map((lv, idx) => (
          <SpringReveal key={lv.rank} delay={3 + idx * 4} direction="up" distance={8}>
            <SurfaceCard padding="6px 11px" borderAccent={`${lv.col}55`} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 900, background: lv.col, color: "#FFF", borderRadius: 7, padding: "2px 8px" }}>
                {lv.rank}
              </span>
              <span style={{ fontSize: 12.6, fontWeight: 800, color: LIGHT_THEME.textPrimary }}>{lv.name}</span>
            </SurfaceCard>
          </SpringReveal>
        ))}
      </div>

      <SplitCompare
        delay={16}
        left={{
          badge: "المثال 18 الصحيح ✓",
          title: "NOT داخل القوس",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [<Ltr accent="#059669">(NOT Age &lt; 30 OR FullName = 'Ahmed') AND SALARY IS NULL</Ltr>],
        }}
        right={{
          badge: "خطأ منطقي صامت ✗",
          title: "NOT خارج القوس",
          accent: "#DC2626",
          bg: "#FEF2F2",
          items: [<Ltr accent="#DC2626">NOT (Age &lt; 30 OR FullName = 'Ahmed') ...</Ltr>, "ينفي الشرطين معاً بلا أي Syntax Error!"],
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 11: DELETE & 3-WAY COMPARISON WITH UPDATE (Ex19–Ex20)
// =========================================================================
const Scene11DeleteVsUpdate = ({ from }) => {
  const delCode = [
    [{ t: "-- Ex19: Delete specific employee (ID = 103)", c: S.comment }],
    [{ t: "DELETE FROM ", c: S.danger, b: true }, { t: "Employee ", c: S.func }, { t: "WHERE ", c: S.keyword, b: true }, { t: "ID = 103;", c: S.param }],
    [{ t: "-- Ex20: NOT runs before AND (Precedence!)", c: S.comment }],
    [{ t: "DELETE FROM ", c: S.danger, b: true }, { t: "Employees ", c: S.func }, { t: "WHERE ", c: S.keyword, b: true }, { t: "NOT ", c: S.param }, { t: "Department = ", c: S.plain }, { t: "'HR' ", c: S.string }, { t: "AND ", c: S.keyword }, { t: "Salary < 3000;", c: S.param }],
  ];

  const comp = [
    { label: "وجه الشبه: كلاهما DML ويعتمد على WHERE بنفس قواعد المعاملات." },
    { label: "الاختلاف الجوهري: UPDATE يعدّل قيماً داخل صف قائم، و DELETE يزيل الصف كاملاً." },
    { label: "أثر غياب WHERE: في كليهما يُطبق الأمر على جميع صفوف الجدول دفعة واحدة!" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="أمر DELETE والمقارنة مع UPDATE"
      sceneNum={11}
      from={from}
      audioFile="audio/scene11.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="الأمثلة 19 – 20 · وسؤال المراجعة الخامس"
        title="حذف السجلات بأمر DELETE والمقارنة مع UPDATE"
        subtitle="تذكر: DELETE يزيل صفوفاً بشرط WHERE دون هدم هيكل الجدول."
      />

      <LiveCodePanel
        filename="delete_examples_19_20.sql"
        languageBadge="Ex19 & Ex20"
        lines={delCode}
        charsPerFrame={2.3}
        startFrame={4}
        accent="#DC2626"
        fontSize={12}
      />

      <StepChecklist steps={comp} activeIdx={2} accent="#0284C7" startFrame={14} stepFrames={8} />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 12: DR. AMIRA HANI SSMS LAB ASSIGNMENT (11-15)
// =========================================================================
const Scene12SsmsAmiraLab = ({ from }) => {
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
      sectionTitle="تطبيق المعمل SSMS (تكليف م. أميرة 11-15)"
      sceneNum={12}
      from={from}
      audioFile="audio/scene12.wav"
    >
      <HeroHeader
        mood="hook_excited"
        badge="لقطة شاشة المعمل · 2026-11-15"
        title="تنفيذ USE و INSERT و SELECT * داخل SSMS"
        subtitle="قاعدة من 5–7 جداول + 15 أمراً INSERT + الاستعداد لأمر UPDATE."
      />

      <LiveCodePanel
        filename="amira_lab_ssms.sql"
        languageBadge="SSMS · LAB"
        lines={labCode}
        charsPerFrame={2.3}
        startFrame={4}
        accent="#059669"
        fontSize={12}
      />

      <LiveOutputPanel
        title="SSMS RESULTS GRID (PHONE DATA TYPE LESSON)"
        badge="9 ROWS"
        accent="#0284C7"
        rows={outputRows}
        startFrame={18}
        revealIntervalFrames={24}
        fontSize={12.2}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 13: CHAPTER 4 REVIEW QUESTIONS (5 QUESTIONS, PAGE 16)
// =========================================================================
const Scene13Chapter4ReviewQs = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 5);
  const qs = [
    { n: "س1", t: "أهمية WHERE في UPDATE و DELETE وأثر غيابها", ref: "مثال 6" },
    { n: "س2", t: "الفرق بين AND (تضييق النطاق) و OR (توسيع النطاق)", ref: "مثال 12 / 15" },
    { n: "س3", t: "أسبقية المعاملات والأقواس والخطأ المنطقي الصامت", ref: "مثال 18" },
    { n: "س4", t: "دور DML في تحويل القواعد من مستودعات صماء لأنظمة حية", ref: "شكل 4-1" },
    { n: "س5", t: "المقارنة الكاملة بين UPDATE و DELETE", ref: "مثال 19 / 20" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="مراجعة أسئلة الفصل الرابع الخمسة"
      sceneNum={13}
      from={from}
      audioFile="audio/scene13.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="أسئلة نهاية الفصل الرابع · ص 16"
        title="الأسئلة الخمسة الشاملة وربطها بالأمثلة العملية"
        subtitle="إجاباتها النموذجية الكاملة موثقة في نوت بوك الشرح الكامل."
      />

      <StaggerList
        items={qs}
        startFrame={4}
        stepFrames={6}
        gap={8}
        renderItem={(q, idx) => {
          const active = beat === idx;
          return (
            <SurfaceCard
              padding="9px 13px"
              borderAccent={active ? "#4F46E5" : LIGHT_THEME.cardBorder}
              bg={active ? "#EEF2FF" : "#FFFFFF"}
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, fontFamily: FONT_AR }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <span style={{ background: "#4F46E5", color: "#FFF", fontSize: 12, fontWeight: 900, borderRadius: 7, padding: "2px 8px" }}>{q.n}</span>
                <span style={{ fontSize: 13.4, fontWeight: 800, color: LIGHT_THEME.textPrimary }}>{q.t}</span>
              </div>
              <span style={{ fontSize: 11.5, fontWeight: 900, color: "#059669", flexShrink: 0 }}>{q.ref}</span>
            </SurfaceCard>
          );
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 14: 100% SERIES COMPLETION & FINAL QUIZ TRANSITION
// =========================================================================
const Scene14SeriesCompleteOutro = ({ from }) => {
  const milestones = [
    { label: "الفصل 1: مفاهيم قواعد البيانات ونموذج ERD + مسألة الجامعة ✓" },
    { label: "الفصل 2: لغة SQL الوصفية وإصداراتها (86–2023) و DCL/TCL ✓" },
    { label: "الفصل 3: لغة تعريف البيانات DDL وتريكات الفاينال والقيود الستة ✓" },
    { label: "الفصل 4: لغة معالجة البيانات DML والأسبقية ومشروع SSMS ✓" },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="اكتملت السلسلة التعليمية 100%"
      sceneNum={14}
      from={from}
      audioFile="audio/scene14.wav"
    >
      <HeroHeader
        mood="hook_excited"
        badge="100% تغطية شاملة للمنهج والمعامل"
        title="مبارك! أنهيت مراجعة مادة قواعد البيانات بالكامل"
        subtitle="راجع جدول فخاخ بنك الأسئلة في النوت بوك، ونفّذ 15 أمراً INSERT في مشروعك."
      />

      <StepChecklist steps={milestones} activeIdx={3} accent="#059669" startFrame={6} stepFrames={7} />

      <CalloutBanner
        delay={24}
        icon="🏆"
        title="الاختبار التفاعلي الأخير (14 سؤالاً) — اختبر جاهزيتك الكاملة للامتحان!"
        accent="#7C3AED"
        bg="#F5F3FF"
        pill={<PulseBadge label="إلى الاختبار النهائي ↓" accent="#7C3AED" bg="#EDE9FE" />}
      />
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
        sceneNum={15}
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
          badge="بنك الأسئلة التفاعلي · الفصل الرابع"
          title="14 سؤالاً متدرجاً في لغة DML وأسبقية المعاملات"
          subtitle="INSERT, UPDATE, DELETE، معاملات المقارنة الـ 11، وأخطاء الأقواس الصامتة."
        />
        <UniversalChrome
          mood="quiz_challenge"
          lessonLabel={LESSON_LABEL}
          sectionTitle="بنك الأسئلة التفاعلي (14 سؤالاً)"
          footerLabel={FOOTER_LABEL}
          sceneNum={15}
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
export const DbVideo04Light = () => {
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
        <Scene01DmlIntro from={s1.from} duration={s1.duration} />
      </Sequence>
      <Sequence from={s2.from} durationInFrames={s2.duration}>
        <Scene02InsertAllCols from={s2.from} />
      </Sequence>
      <Sequence from={s3.from} durationInFrames={s3.duration}>
        <Scene03InsertSpecificMulti from={s3.from} />
      </Sequence>
      <Sequence from={s4.from} durationInFrames={s4.duration}>
        <Scene04UpdateWhereWarning from={s4.from} />
      </Sequence>
      <Sequence from={s5.from} durationInFrames={s5.duration}>
        <Scene05ComparisonOps from={s5.from} />
      </Sequence>
      <Sequence from={s6.from} durationInFrames={s6.duration}>
        <Scene06BetweenAndIn from={s6.from} />
      </Sequence>
      <Sequence from={s7.from} durationInFrames={s7.duration}>
        <Scene07LikeWildcards from={s7.from} duration={s7.duration} />
      </Sequence>
      <Sequence from={s8.from} durationInFrames={s8.duration}>
        <Scene08NullVsZeroSpace from={s8.from} />
      </Sequence>
      <Sequence from={s9.from} durationInFrames={s9.duration}>
        <Scene09LogicalOps from={s9.from} />
      </Sequence>
      <Sequence from={s10.from} durationInFrames={s10.duration}>
        <Scene10PrecedencePyramid from={s10.from} />
      </Sequence>
      <Sequence from={s11.from} durationInFrames={s11.duration}>
        <Scene11DeleteVsUpdate from={s11.from} />
      </Sequence>
      <Sequence from={s12.from} durationInFrames={s12.duration}>
        <Scene12SsmsAmiraLab from={s12.from} />
      </Sequence>
      <Sequence from={s13.from} durationInFrames={s13.duration}>
        <Scene13Chapter4ReviewQs from={s13.from} duration={s13.duration} />
      </Sequence>
      <Sequence from={s14.from} durationInFrames={s14.duration}>
        <Scene14SeriesCompleteOutro from={s14.from} />
      </Sequence>
      <Sequence from={qz.from} durationInFrames={qz.duration}>
        <Scene15QuizBank cfg={qz} />
      </Sequence>
    </AbsoluteFill>
  );
};
