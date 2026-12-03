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
import { HeroStage, ConnectorArc, SmartCaption } from "../components/motion";
import timings from "../timings.json";

const S = LIGHT_THEME.syntax;
const TOTAL_SCENES = 16;
const LESSON_LABEL = "قواعد البيانات · فيديو ٣";
const FOOTER_LABEL = "BIS Level 3 · Database Video 03 · SQL DDL (v4_modern_light 4:5)";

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
// SCENE 01: FINAL EXAM QUESTION STRUCTURE (4 TABLES + HYPER1)
// =========================================================================
const Scene01FinalExamIntro = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const tables = [
    { name: "Employees", pk: "Emp_ID", cols: "Emp_Name, Dept, Salary", col: "#4F46E5" },
    { name: "Products", pk: "Prod_ID", cols: "Prod_Name, Price, Stock", col: "#0284C7" },
    { name: "Customers", pk: "Cust_ID", cols: "FullName, Phone, City", col: "#059669" },
    { name: "Sales", pk: "Sale_ID", cols: "Cust_ID (FK), Sale_Date", col: "#D97706" },
  ];
  const tasks = [
    { label: <>1. إنشاء قاعدة البيانات مثل <Ltr accent="#4F46E5">CREATE DATABASE Hyper1;</Ltr></> },
    { label: <>2. حذفها (<Ltr accent="#DC2626">DROP</Ltr>) أو أخذ نسخة احتياطية (<Ltr accent="#059669">BACKUP</Ltr>)</> },
    { label: "3. إنشاء جدول مع استنتاج نوع البيانات والمفاتيح PK" },
    { label: <>4. تعديل جدول قائم بأوامر <Ltr accent="#7C3AED">ALTER TABLE</Ltr></> },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="شكل سؤال الفاينال العملي (DDL)"
      sceneNum={1}
      from={from}
      audioFile="audio/scene1.wav"
    >
      <HeroHeader
        mood="hook_excited"
        badge="الفصل الثالث · لغة تعريف البيانات SQL DDL"
        title="سؤال الفاينال المضمون وتطبيقات المحاضرة"
        subtitle="4 جداول متصلة، عمود تحته خط (PK)، واستنتاج Data Types عملياً."
      />

      <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontFamily: FONT_MONO }}>
        {tables.map((tb, idx) => {
          const active = beat === idx;
          return (
            <SpringReveal key={tb.name} delay={4 + idx * 5} direction="up" distance={10}>
              <SurfaceCard
                padding="8px 10px"
                borderAccent={active ? tb.col : `${tb.col}55`}
                bg={active ? `${tb.col}0E` : "#FFFFFF"}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 900, color: tb.col }}>{tb.name}</span>
                  <span style={{ fontSize: 10, fontWeight: 900, background: tb.col, color: "#FFF", borderRadius: 6, padding: "1px 6px" }}>PK</span>
                </div>
                <div style={{ fontSize: 11.5, fontWeight: 900, color: "#0F172A", textDecoration: "underline" }}>
                  {tb.pk} (PK)
                </div>
                <div style={{ fontSize: 10.5, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{tb.cols}</div>
              </SurfaceCard>
            </SpringReveal>
          );
        })}
      </div>

      <StepChecklist steps={tasks} activeIdx={3} accent="#4F46E5" startFrame={10} stepFrames={7} />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 02: WHAT IS DDL? TOP-DOWN PHILOSOPHY & SQL EDITOR
// =========================================================================
const Scene02DdlTopDown = ({ from }) => {
  const editorLines = [
    [{ t: "-- SQL keywords turn BLUE & are case-insensitive", c: S.comment }],
    [
      { t: "CREATE ", c: S.keyword, b: true },
      { t: "DATABASE ", c: S.keyword, b: true },
      { t: "Hyper1;", c: S.func },
    ],
    [
      { t: "create ", c: S.keyword, b: true },
      { t: "table ", c: S.keyword, b: true },
      { t: "Employees (", c: S.func },
      { t: "EmpID ", c: S.plain },
      { t: "INT", c: S.param },
      { t: ");  ", c: S.plain },
      { t: "-- Auto-saved on Tab!", c: S.comment },
    ],
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="فلسفة Top-Down ومحرر SQL"
      sceneNum={2}
      from={from}
      audioFile="audio/scene2.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="بناء وتعديل وحذف هيكل القاعدة"
        title="مخطط المبنى وفلسفة العمل من أعلى إلى أسفل"
        subtitle="3 أهداف لـ DDL: إنشاء الهيكل، ضمان السلامة بالقيود، وإدارة الكائنات."
      />

      <SplitCompare
        delay={4}
        left={{
          badge: "أسلوب تقليدي",
          title: "برنامج Word (Bottom-Up)",
          accent: "#DC2626",
          bg: "#FEF2F2",
          items: [
            "1. تكتب المحتوى والنصوص أولاً.",
            "2. تضغط Save As في النهاية لحفظ الملف.",
          ],
        }}
        right={{
          badge: "قواعد البيانات",
          title: "SQL Top-Down (من أعلى لأسفل)",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "1. CREATE DATABASE ← ثم الجداول ← الأعمدة.",
            <>2. الصفوف تُحفظ تلقائياً عند الضغط على <Ltr accent="#059669">Tab</Ltr>.</>,
          ],
        }}
      />

      <LiveCodePanel
        filename="sql_editor_features.sql"
        languageBadge="CASE-INSENSITIVE"
        lines={editorLines}
        charsPerFrame={2.4}
        startFrame={10}
        accent="#0284C7"
        fontSize={13}
      />

      <CalloutBanner
        delay={22}
        icon="💙"
        title="ميزة المحرر: الأوامر الصحيحة تتلون بالأزرق تلقائياً، واللغة غير حساسة لحالة الأحرف."
        accent="#0284C7"
        bg="#F0F9FF"
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 03: 4 NAMING RULES
// =========================================================================
const Scene03NamingRules = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const rules = [
    { num: "1", title: "لا يبدأ برقم أبداً", bad: "5x", good: "Hyper1 / x5", col: "#DC2626" },
    { num: "2", title: "ممنوع الكلمات المحجوزة", bad: "CREATE / INT", good: "Employees", col: "#D97706" },
    { num: "3", title: "ممنوع المسافات الفارغة", bad: "Person ID", good: "Person_ID", col: "#4F46E5" },
    { num: "4", title: "الحد الأقصى للطول", bad: "> 255 chars", good: "<= 255 حرفاً", col: "#059669" },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="القواعد الأربع لتسمية الكائنات"
      sceneNum={3}
      from={from}
      audioFile="audio/scene3.wav"
    >
      <HeroHeader
        mood="warning_pitfall"
        badge="قواعد التسمية الإلزامية"
        title="كيف نسمي قاعدة البيانات والجدول والعمود؟"
        subtitle="التزم بهذه القواعد الأربع حتى لا يرفض SQL Server تنفيذ الكود."
      />

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, fontFamily: FONT_AR }}>
        {rules.map((r, idx) => {
          const active = beat === idx;
          return (
            <SpringReveal key={r.num} delay={4 + idx * 6} direction="up" distance={12}>
              <SurfaceCard
                padding="10px 12px"
                borderAccent={active ? r.col : `${r.col}44`}
                bg={active ? `${r.col}10` : "#FFFFFF"}
                style={{ display: "flex", flexDirection: "column", gap: 7 }}
              >
                <div style={{ fontSize: 14.5, fontWeight: 900, color: r.col }}>
                  {r.num}. {r.title}
                </div>
                <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 12, fontWeight: 800 }}>
                  <span style={{ color: "#DC2626", background: "#FEF2F2", padding: "3px 7px", borderRadius: 7 }}>✗ {r.bad}</span>
                  <span style={{ color: "#059669", background: "#ECFDF5", padding: "3px 7px", borderRadius: 7 }}>✓ {r.good}</span>
                </div>
              </SurfaceCard>
            </SpringReveal>
          );
        })}
      </div>

      <CalloutBanner
        delay={24}
        icon="🌐"
        title="نصيحة ذهبية: سمِّ دائماً بالإنجليزية لتجنب أخطاء التاء المربوطة والهاء (هـ/ة) والهمزات!"
        accent="#059669"
        bg="#ECFDF5"
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 04: SQL SERVER NUMERIC & DATE DATA TYPES
// =========================================================================
const Scene04NumericDateTypes = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const rows = [
    { type: "BIT", ex: "0 / 1 (1 bit)", use: "الحالة (أعزب/متزوج) — حذارِ هدر BIGINT (8B)!", col: "#DC2626" },
    { type: "INT", ex: "240001", use: "القياسي لأكواد الطلاب والموظفين والعمر", col: "#4F46E5" },
    { type: "BIGINT", ex: "30101011234567", use: "الرقم القومي (14 رقماً) والباركود الضخم", col: "#0284C7" },
    { type: "DECIMAL / MONEY", ex: "91.50 / 3.14", use: "المعدل، الأسعار، الرواتب (INT يرفض 91.5!)", col: "#059669" },
    { type: "DATE / DATETIME2", ex: "2026-12-01", use: "التاريخ DATE، الوقت TIME، والأدق DATETIME2", col: "#7C3AED" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="أنواع البيانات الرقمية والتاريخ"
      sceneNum={4}
      from={from}
      audioFile="audio/scene4.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="استنتاج Data Types في الفاينال"
        title="أنواع الأرقام الصحيحة والعشرية والتواريخ"
        subtitle="في الامتحان لا تُكتب الأنواع — استنتجها من قيم الجدول بدقة."
      />

      <StaggerList
        items={rows}
        startFrame={4}
        stepFrames={6}
        gap={7}
        renderItem={(row, idx) => {
          const active = beat === Math.min(3, idx);
          return (
            <SurfaceCard
              padding="8px 12px"
              borderAccent={active ? row.col : `${row.col}44`}
              bg={active ? `${row.col}0E` : "#FFFFFF"}
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}
            >
              <div style={{ fontFamily: FONT_AR, flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                  <Ltr accent={row.col}>{row.type}</Ltr>
                  <span dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11, color: LIGHT_THEME.textSecondary }}>{row.ex}</span>
                </div>
                <div style={{ fontSize: 12.6, fontWeight: 700, color: LIGHT_THEME.textPrimary }}>{row.use}</div>
              </div>
            </SurfaceCard>
          );
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 05: ARABIC NVARCHAR + BUS ANALOGY + 4 EXAM TRAPS
// =========================================================================
const Scene05ArabicBusTraps = ({ from }) => {
  const traps = [
    { badge: "NVARCHAR", desc: "يحمي الأسماء العربية من التحول إلى ????", col: "#4F46E5" },
    { badge: "BirthDate → DATE", desc: "نختار DATE لا VARCHAR لنحسب العمر حسابياً", col: "#0284C7" },
    { badge: "Salary + Student_ID", desc: "Salary للجمع، و ID كـ INT للزيادة التلقائية +1", col: "#059669" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="تشبيه أتوبيس الكمسري وتريكات الفاينال"
      sceneNum={5}
      from={from}
      audioFile="audio/scene5.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="تريكات الفاينال الأربع"
        title="CHAR(50) مقابل VARCHAR(50) ودعم العربية NVARCHAR"
        subtitle="تشبيه أتوبيس الكمسري: حجز ثابت 50 مقعداً مقابل حجز مرن على قدر الحروف."
      />

      <HeroStage accent="#0284C7" bgTint="#FFFFFF" padding="10px 12px">
        <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 8, fontFamily: FONT_AR }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <Ltr accent="#DC2626">CHAR(50) — ثابت</Ltr>
            <svg viewBox="0 0 280 34" style={{ width: 290, height: 34 }}>
              <rect x="2" y="4" width="276" height="26" rx="7" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2" />
              <rect x="6" y="8" width="44" height="18" rx="4" fill="#DC2626" />
              <rect x="54" y="8" width="220" height="18" rx="4" fill="#FCA5A5" opacity="0.55" />
              <text x="145" y="21" textAnchor="middle" fontSize="10" fontWeight="900" fill="#7F1D1D">4 أحرف + 46 مقعداً محجوزاً مهدراً</text>
            </svg>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <Ltr accent="#059669">VARCHAR(50) — مرن</Ltr>
            <svg viewBox="0 0 280 34" style={{ width: 290, height: 34 }}>
              <rect x="2" y="4" width="276" height="26" rx="7" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
              <rect x="6" y="8" width="52" height="18" rx="4" fill="#059669" />
              <text x="32" y="20" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#FFF">4 فقط</text>
              <text x="165" y="21" textAnchor="middle" fontSize="10" fontWeight="900" fill="#065F46">يحجز قدر الحروف ويوفر المساحة ✓</text>
            </svg>
          </div>
        </div>
      </HeroStage>

      <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 7, fontFamily: FONT_AR }}>
        {traps.map((t, idx) => (
          <SpringReveal key={t.badge} delay={8 + idx * 6} direction="up" distance={10}>
            <SurfaceCard padding="8px 12px" borderAccent={`${t.col}55`} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <Ltr accent={t.col}>{t.badge}</Ltr>
              <span style={{ fontSize: 12.8, fontWeight: 800, color: LIGHT_THEME.textPrimary }}>{t.desc}</span>
            </SurfaceCard>
          </SpringReveal>
        ))}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 06: CREATE / DROP / BACKUP DATABASE (Ex1–Ex3)
// =========================================================================
const Scene06DbCommandsLive = ({ from }) => {
  const codeLines = [
    [{ t: "-- Ex1: Create Database (Final Exam: Hyper1)", c: S.comment }],
    [{ t: "CREATE DATABASE ", c: S.keyword, b: true }, { t: "Hyper1;", c: S.func }],
    [{ t: "-- Ex2: Drop Database permanently", c: S.comment }],
    [{ t: "DROP DATABASE ", c: S.danger, b: true }, { t: "Hyper1;", c: S.func }],
    [{ t: "-- Ex3: Full & Differential Backup", c: S.comment }],
    [
      { t: "BACKUP DATABASE ", c: S.keyword, b: true },
      { t: "testDB ", c: S.func },
      { t: "TO DISK ", c: S.keyword },
      { t: "= ", c: S.plain },
      { t: "'D:\\backups\\testDB.bak'", c: S.string },
      { t: ";", c: S.plain },
    ],
    [
      { t: "BACKUP DATABASE ", c: S.keyword, b: true },
      { t: "testDB ", c: S.func },
      { t: "TO DISK ", c: S.keyword },
      { t: "= ", c: S.plain },
      { t: "'D:\\backups\\testDB.bak' ", c: S.string },
      { t: "WITH DIFFERENTIAL;", c: S.param, b: true },
    ],
  ];

  const outputRows = [
    { t: "> CREATE DATABASE Hyper1 -> Command(s) completed successfully.", c: "#34D399", b: true },
    { t: "> DROP DATABASE Hyper1 -> Database deleted from server.", c: "#FB7185" },
    { t: "> BACKUP WITH DIFFERENTIAL -> Changed extents saved only!", c: "#38BDF8", b: true },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="إنشاء وحذف ونسخ قواعد البيانات"
      sceneNum={6}
      from={from}
      audioFile="audio/scene6.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="الأمثلة العملية Ex1 – Ex3"
        title="أوامر CREATE و DROP و BACKUP DATABASE"
        subtitle="النسخ الكامل مقابل التفاضلي (WITH DIFFERENTIAL) لتسريع الحفظ."
      />

      <LiveCodePanel
        filename="database_commands.sql"
        languageBadge="SQL SERVER · DDL"
        lines={codeLines}
        charsPerFrame={2.2}
        startFrame={4}
        accent="#4F46E5"
        fontSize={12.4}
      />

      <LiveOutputPanel
        title="SSMS MESSAGES"
        badge="Ex1–Ex3"
        accent="#059669"
        rows={outputRows}
        startFrame={20}
        revealIntervalFrames={26}
        fontSize={12.3}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 07: CREATE TABLE & COPY WITH AS SELECT (Ex4–Ex6)
// =========================================================================
const Scene07CreateCopyTable = ({ from }) => {
  const createCode = [
    [{ t: "-- Ex4 & Ex5: CREATE TABLE with NOT NULL", c: S.comment }],
    [{ t: "CREATE TABLE ", c: S.keyword, b: true }, { t: "Persons (", c: S.func }],
    [{ t: "  PersonID ", c: S.plain }, { t: "int ", c: S.param }, { t: "NOT NULL,", c: S.danger, b: true }],
    [{ t: "  LastName ", c: S.plain }, { t: "varchar(255) ", c: S.param }, { t: "NOT NULL,", c: S.danger, b: true }],
    [{ t: "  FirstName ", c: S.plain }, { t: "varchar(255) ", c: S.param }, { t: "NOT NULL,", c: S.danger, b: true }],
    [{ t: "  Age ", c: S.plain }, { t: "int", c: S.param }, { t: "  -- Optional", c: S.comment }],
    [{ t: ");", c: S.plain }],
    [{ t: "-- Ex6: Copy columns & data into a new table", c: S.comment }],
    [{ t: "CREATE TABLE ", c: S.keyword, b: true }, { t: "TestTable ", c: S.func }, { t: "AS", c: S.keyword, b: true }],
    [{ t: "SELECT ", c: S.keyword }, { t: "customername, contactname ", c: S.plain }, { t: "FROM ", c: S.keyword }, { t: "customers;", c: S.func }],
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="إنشاء الجداول ونسخها AS SELECT"
      sceneNum={7}
      from={from}
      audioFile="audio/scene7.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="الأمثلة العملية Ex4 – Ex6"
        title="بناء جدول Persons ونسخ جدول جديد بـ AS SELECT"
        subtitle="الترتيب الثابت: اسم العمود → نوع البيانات → القيد، مع فاصلة بين الأعمدة."
      />

      <LiveCodePanel
        filename="create_and_copy_table.sql"
        languageBadge="Ex4 – Ex6"
        lines={createCode}
        charsPerFrame={2.2}
        startFrame={4}
        accent="#0284C7"
        fontSize={12.4}
      />

      <AnimatedFlowDiagram
        leftNode={{ icon: "📋", title: "customers", subtitle: "الجدول الأصلي", color: "#4F46E5" }}
        rightNode={{ icon: "🆕", title: "TestTable", subtitle: "الأعمدة + الصفوف", color: "#059669" }}
        forwardLabel="CREATE TABLE ... AS SELECT"
        returnLabel="COPIED SCHEMA + ROWS"
        activeStage={1}
        forwardColor="#4F46E5"
        returnColor="#059669"
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 08: DROP vs TRUNCATE vs DELETE (ERRATUM FIX)
// =========================================================================
const Scene08DropTruncateDelete = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 3);
  const ops = [
    { cmd: "DROP TABLE Shippers;", kind: "DDL · هدم كامل", desc: "يحذف الهيكل والأعمدة والبيانات نهائياً من القاعدة.", col: "#DC2626" },
    { cmd: "TRUNCATE TABLE Shippers;", kind: "DDL · تصفير سريع", desc: "يمسح الصفوف دفعة واحدة بدون تسجيل كل صف، ويُبقي الهيكل.", col: "#D97706" },
    { cmd: "DELETE FROM Customers WHERE ...;", kind: "DML · حذف انتقائي", desc: "يحذف صفوفاً محددة فقط بشرط WHERE دون هدم الجدول.", col: "#059669" },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="المقارنة الحاسمة: DROP vs TRUNCATE vs DELETE"
      sceneNum={8}
      from={from}
      audioFile="audio/scene8.wav"
    >
      <HeroHeader
        mood="warning_pitfall"
        badge="أهم مقارنة + تصحيح خطأ كراسة الطالب"
        title="الفرق بين DROP و TRUNCATE و DELETE"
        subtitle="ميز بدقة بين أوامر DDL التي تمس الهيكل وأمر DML المخصص للصفوف."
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
              padding="11px 13px"
              borderAccent={active ? op.col : `${op.col}44`}
              bg={active ? `${op.col}10` : "#FFFFFF"}
              style={{ fontFamily: FONT_AR }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <Ltr accent={op.col}>{op.cmd}</Ltr>
                <span style={{ fontSize: 12, fontWeight: 900, color: op.col }}>{op.kind}</span>
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: LIGHT_THEME.textPrimary }}>{op.desc}</div>
            </SurfaceCard>
          );
        }}
      />

      <CalloutBanner
        delay={22}
        icon="🚨"
        title="تصحيح خطأ شائع في الكراسة: أمر TRUNCATE لا يقبل جملة WHERE نهائياً — WHERE تخص DELETE فقط!"
        accent="#DC2626"
        bg="#FEF2F2"
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 09: ALTER TABLE (4 OPERATIONS + DIALECTS)
// =========================================================================
const Scene09AlterTableOps = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const ops = [
    { t: "1. إضافة عمود (Ex8)", code: "ALTER TABLE Customers ADD Email varchar(255);", col: "#059669" },
    { t: "2. حذف عمود (Ex9 — بدون نوع!)", code: "ALTER TABLE Customers DROP COLUMN Email;", col: "#DC2626" },
    { t: "3. إعادة تسمية عمود", code: "ALTER TABLE t RENAME COLUMN old_name TO new_name;", col: "#4F46E5" },
    { t: "4. تعديل نوع عمود (SQL Server vs MySQL)", code: "SQL Server: ALTER COLUMN col type | MySQL/Oracle: MODIFY COLUMN", col: "#0284C7" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="تعديل هيكل الجدول ALTER TABLE"
      sceneNum={9}
      from={from}
      audioFile="audio/scene9.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="العمليات الأربع على الجداول القائمة"
        title="أمر ALTER TABLE وإضافة وحذف وتعديل الأعمدة"
        subtitle="انتبه لعدم كتابة نوع البيانات عند الحذف، ولفارق ALTER COLUMN في SQL Server."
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
              padding="10px 13px"
              borderAccent={active ? op.col : `${op.col}44`}
              bg={active ? `${op.col}0F` : "#FFFFFF"}
              style={{ fontFamily: FONT_AR }}
            >
              <div style={{ fontSize: 14, fontWeight: 900, color: op.col, marginBottom: 5 }}>{op.t}</div>
              <div
                dir="ltr"
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 11.4,
                  fontWeight: 700,
                  color: "#0F172A",
                  background: "#F8FAFC",
                  border: `1px solid ${op.col}33`,
                  borderRadius: 8,
                  padding: "5px 8px",
                }}
              >
                {op.code}
              </div>
            </SurfaceCard>
          );
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 10: CONSTRAINTS INTRO + NOT NULL & UNIQUE (Ex10–Ex14)
// =========================================================================
const Scene10NotNullUnique = ({ from }) => {
  const codeLines = [
    [{ t: "-- Ex10 & Ex11: NOT NULL (Create & Alter)", c: S.comment }],
    [{ t: "ID ", c: S.plain }, { t: "int ", c: S.param }, { t: "NOT NULL", c: S.danger, b: true }, { t: ";", c: S.plain }],
    [{ t: "ALTER TABLE ", c: S.keyword }, { t: "Persons ", c: S.func }, { t: "ALTER COLUMN ", c: S.keyword }, { t: "Age int ", c: S.param }, { t: "NOT NULL;", c: S.danger, b: true }],
    [{ t: "-- Ex12–Ex14: UNIQUE & DROP INDEX", c: S.comment }],
    [{ t: "CONSTRAINT ", c: S.keyword }, { t: "UC_Person ", c: S.func }, { t: "UNIQUE ", c: S.param, b: true }, { t: "(ID, LastName);", c: S.plain }],
    [{ t: "ALTER TABLE ", c: S.keyword }, { t: "Persons ", c: S.func }, { t: "DROP INDEX ", c: S.danger, b: true }, { t: "UC_Person;", c: S.plain }],
  ];

  const outputRows = [
    { t: "> INSERT NULL into NOT NULL column -> ERROR: Cannot insert NULL!", c: "#FB7185", b: true },
    { t: "> INSERT duplicate Phone -> ERROR: Violation of UNIQUE KEY constraint!", c: "#FBBF24", b: true },
    { t: "> Note: Multiple UNIQUE constraints allowed, only ONE Primary Key!", c: "#34D399" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="القيود: NOT NULL و UNIQUE"
      sceneNum={10}
      from={from}
      audioFile="audio/scene10.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="قيود سلامة البيانات (Ex10 – Ex14)"
        title="قيد الإلزام NOT NULL وقيد التفرد UNIQUE"
        subtitle="القيود تُكتب ثالثاً بعد الاسم والنوع — عدة UNIQUE مسموحة في الجدول الواحد."
      />

      <LiveCodePanel
        filename="not_null_unique.sql"
        languageBadge="Ex10 – Ex14"
        lines={codeLines}
        charsPerFrame={2.3}
        startFrame={4}
        accent="#4F46E5"
        fontSize={12.3}
      />

      <LiveOutputPanel
        title="CONSTRAINT ENFORCEMENT"
        badge="VALIDATION"
        accent="#DC2626"
        rows={outputRows}
        startFrame={20}
        revealIntervalFrames={26}
        fontSize={12}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 11: PRIMARY KEY — INLINE, TABLE-LEVEL & COMPOSITE (Ex15–Ex19)
// =========================================================================
const Scene11PrimaryKeyComposite = ({ from }) => {
  const compositeCode = [
    [{ t: "-- Ex16: Composite Primary Key (2 columns)", c: S.comment }],
    [{ t: "CREATE TABLE ", c: S.keyword, b: true }, { t: "Persons (", c: S.func }],
    [{ t: "  ID ", c: S.plain }, { t: "int NOT NULL,", c: S.param }, { t: "  LastName ", c: S.plain }, { t: "varchar(255) NOT NULL,", c: S.param }],
    [{ t: "  CONSTRAINT ", c: S.keyword, b: true }, { t: "PK_Person ", c: S.func }, { t: "PRIMARY KEY ", c: S.param, b: true }, { t: "(ID, LastName)", c: S.plain }],
    [{ t: ");", c: S.plain }],
    [{ t: "-- Ex17–Ex19: Add / Drop PK via ALTER TABLE", c: S.comment }],
    [{ t: "ALTER TABLE ", c: S.keyword }, { t: "Persons ", c: S.func }, { t: "DROP CONSTRAINT ", c: S.danger, b: true }, { t: "PK_Person;", c: S.plain }],
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="المفتاح الأساسي PRIMARY KEY"
      sceneNum={11}
      from={from}
      audioFile="audio/scene11.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="Ex15 – Ex19 · UNIQUE + NOT NULL تلقائياً"
        title="طريقتا كتابة PRIMARY KEY والمفتاح المركب"
        subtitle="في الطريقة الثانية يجب تعريف العمود أولاً ثم تعيينه مفتاحاً أساسياً بالأسفل."
      />

      <SplitCompare
        delay={4}
        left={{
          badge: "Method 1 · Inline",
          title: "على نفس سطر العمود",
          accent: "#0284C7",
          bg: "#F0F9FF",
          items: [<Ltr accent="#0284C7">ID int PRIMARY KEY</Ltr>, "لا يحتاج تكرار NOT NULL."],
        }}
        right={{
          badge: "Method 2 · Ex15",
          title: "في سطر مستقل بالأسفل",
          accent: "#059669",
          bg: "#ECFDF5",
          items: ["1. ID int NOT NULL (أولاً)", <Ltr accent="#059669">2. PRIMARY KEY (ID)</Ltr>],
        }}
      />

      <LiveCodePanel
        filename="primary_key_composite.sql"
        languageBadge="Ex16 – Ex19"
        lines={compositeCode}
        charsPerFrame={2.3}
        startFrame={10}
        accent="#4F46E5"
        fontSize={12.3}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 12: FOREIGN KEY (PERSONS -> ORDERS, Ex20–Ex22)
// =========================================================================
const Scene12ForeignKey = ({ from }) => {
  const fkCode = [
    [{ t: "-- Ex20: FOREIGN KEY inside Orders (Child Table)", c: S.comment }],
    [{ t: "CREATE TABLE ", c: S.keyword, b: true }, { t: "Orders (", c: S.func }],
    [{ t: "  OrderID ", c: S.plain }, { t: "int PRIMARY KEY,", c: S.param }, { t: "  OrderNumber ", c: S.plain }, { t: "int NOT NULL,", c: S.param }],
    [{ t: "  PersonID ", c: S.plain }, { t: "int ", c: S.param }, { t: "FOREIGN KEY REFERENCES ", c: S.keyword, b: true }, { t: "Persons(PersonID)", c: S.func }],
    [{ t: ");", c: S.plain }],
    [{ t: "-- Ex21 & Ex22: Add / Drop FK via ALTER TABLE", c: S.comment }],
    [{ t: "ALTER TABLE ", c: S.keyword }, { t: "Orders ", c: S.func }, { t: "ADD CONSTRAINT ", c: S.keyword }, { t: "FK_PersonOrder ", c: S.plain }, { t: "FOREIGN KEY ", c: S.param }, { t: "(PersonID) REFERENCES Persons(PersonID);", c: S.plain }],
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="المفتاح الأجنبي FOREIGN KEY"
      sceneNum={12}
      from={from}
      audioFile="audio/scene12.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="الربط ومنع تحطيم العلاقات (Ex20 – Ex22)"
        title="الجدول المرجعي (Parent) والجدول الفرعي (Child)"
        subtitle="يرفض النظام تسجيل طلب لشخص غير موجود في جدول Persons."
      />

      <SurfaceCard borderAccent="#0284C744" padding="9px 12px">
        <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", gap: 12, fontFamily: FONT_MONO, fontSize: 11.8 }}>
          <div style={{ flex: 1, border: "2px solid #4F46E5", borderRadius: 10, padding: "6px 9px", background: "#EEF2FF" }}>
            <div style={{ fontWeight: 900, color: "#312E81" }}>Persons (Parent / المرجعي)</div>
            <div style={{ fontWeight: 800, color: "#0F172A" }}><span style={{ color: "#4F46E5" }}>PK</span> PersonID | LastName</div>
          </div>
          <div style={{ flex: 1, border: "2px solid #059669", borderRadius: 10, padding: "6px 9px", background: "#ECFDF5" }}>
            <div style={{ fontWeight: 900, color: "#065F46" }}>Orders (Child / الفرعي)</div>
            <div style={{ fontWeight: 800, color: "#0F172A" }}>PK OrderID | <span style={{ color: "#0284C7" }}>FK</span> PersonID</div>
          </div>
        </div>
        <ConnectorArc x1={480} y1={16} x2={140} y2={16} curveOffset={20} height={44} color="#0284C7" label="REFERENCES Persons(PersonID)" delay={6} />
      </SurfaceCard>

      <LiveCodePanel
        filename="foreign_key_orders.sql"
        languageBadge="Ex20 – Ex22"
        lines={fkCode}
        charsPerFrame={2.3}
        startFrame={10}
        accent="#059669"
        fontSize={12}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 13: CHECK & DEFAULT CONSTRAINTS (Ex23–Ex24)
// =========================================================================
const Scene13CheckDefault = ({ from }) => {
  const codeLines = [
    [{ t: "-- Ex23: CHECK constraint (Single & Named Composite)", c: S.comment }],
    [{ t: "Age ", c: S.plain }, { t: "int ", c: S.param }, { t: "CHECK (Age >= 18),", c: S.keyword, b: true }],
    [{ t: "CONSTRAINT ", c: S.keyword }, { t: "CHK_Person ", c: S.func }, { t: "CHECK ", c: S.param, b: true }, { t: "(Age >= 18 AND City = 'Sandnes')", c: S.string }],
    [{ t: "-- Ex24: DEFAULT value (Create, Alter & Drop)", c: S.comment }],
    [{ t: "City ", c: S.plain }, { t: "varchar(255) ", c: S.param }, { t: "DEFAULT ", c: S.keyword, b: true }, { t: "'Cairo'", c: S.string }, { t: ",  Nationality nvarchar(30) DEFAULT N'مصري'", c: S.comment }],
    [{ t: "ALTER TABLE ", c: S.keyword }, { t: "Persons ", c: S.func }, { t: "ALTER ", c: S.keyword }, { t: "City ", c: S.plain }, { t: "DROP DEFAULT;", c: S.danger, b: true }],
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="قيد التحقق CHECK والقيد الافتراضي DEFAULT"
      sceneNum={13}
      from={from}
      audioFile="audio/scene13.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="Ex23 & Ex24 · فحص الشرط والقيمة التلقائية"
        title="قيد التحقق (CHECK) والقيد الافتراضي (DEFAULT)"
        subtitle="فحص شروط الإدخال مثل العمر >= 18 وتعيين قيم تلقائية مثل 'Cairo' أو 'مصري'."
      />

      <LiveCodePanel
        filename="check_and_default.sql"
        languageBadge="Ex23 – Ex24"
        lines={codeLines}
        charsPerFrame={2.2}
        startFrame={4}
        accent="#7C3AED"
        fontSize={12.2}
      />

      <CalloutBanner
        delay={22}
        icon="🇪🇬"
        title="مثال المحاضرة: وضع DEFAULT N'مصري' لعمود الجنسية يملأ الحقل تلقائياً ولا نعدله إلا للوافد."
        accent="#059669"
        bg="#ECFDF5"
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 14: CREATE & DROP INDEX (Ex25–Ex26)
// =========================================================================
const Scene14Indexes = ({ from }) => {
  const idxCode = [
    [{ t: "-- Ex25: Standard Index (Allows duplicates)", c: S.comment }],
    [{ t: "CREATE INDEX ", c: S.keyword, b: true }, { t: "idx_lastname ", c: S.func }, { t: "ON ", c: S.keyword }, { t: "Persons (LastName);", c: S.plain }],
    [{ t: "-- Ex26: Multi-column Index & Unique Index", c: S.comment }],
    [{ t: "CREATE INDEX ", c: S.keyword, b: true }, { t: "idx_pname ", c: S.func }, { t: "ON ", c: S.keyword }, { t: "Persons (LastName, FirstName);", c: S.plain }],
    [{ t: "CREATE UNIQUE INDEX ", c: S.param, b: true }, { t: "idx_uid ", c: S.func }, { t: "ON ", c: S.keyword }, { t: "Persons (PersonID);", c: S.plain }],
    [{ t: "-- Drop Index (SQL Server vs MySQL syntax)", c: S.comment }],
    [{ t: "DROP INDEX ", c: S.danger, b: true }, { t: "Persons.idx_lastname;  ", c: S.plain }, { t: "-- SQL Server", c: S.comment }],
    [{ t: "ALTER TABLE ", c: S.keyword }, { t: "Persons ", c: S.func }, { t: "DROP INDEX ", c: S.danger, b: true }, { t: "idx_lastname;  ", c: S.plain }, { t: "-- MySQL", c: S.comment }],
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="إنشاء وحذف الفهارس INDEX"
      sceneNum={14}
      from={from}
      audioFile="audio/scene14.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="Ex25 & Ex26 · تسريع استرداد البيانات"
        title="إنشاء وحذف الفهارس (CREATE / DROP INDEX)"
        subtitle="فهرس غير مرئي للمستخدمين يسرّع البحث على عمود أو عدة أعمدة."
      />

      <LiveCodePanel
        filename="create_drop_index.sql"
        languageBadge="Ex25 – Ex26"
        lines={idxCode}
        charsPerFrame={2.3}
        startFrame={4}
        accent="#0284C7"
        fontSize={12.2}
      />

      <SmartCaption
        text="CREATE UNIQUE INDEX يمنع القيم المكررة"
        keyword="UNIQUE"
        accent="#0284C7"
        badge="⚡"
        delay={20}
        bottom={46}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 15: CHAPTER 3 Q3 PRACTICAL SOLUTION (PRODUCTS TABLE)
// =========================================================================
const Scene15ProductsFinalSolution = ({ from }) => {
  const productsCode = [
    [{ t: "-- Chapter 3 Q3: Complete Final-Exam Pattern", c: S.comment }],
    [{ t: "CREATE TABLE ", c: S.keyword, b: true }, { t: "Products (", c: S.func }],
    [{ t: "  ProductID   ", c: S.plain }, { t: "INT ", c: S.param }, { t: "PRIMARY KEY NOT NULL,", c: S.keyword, b: true }],
    [{ t: "  ProductName ", c: S.plain }, { t: "NVARCHAR(100) ", c: S.param }, { t: "NOT NULL,", c: S.danger, b: true }],
    [{ t: "  SupplierID  ", c: S.plain }, { t: "INT,", c: S.param }],
    [{ t: "  Price       ", c: S.plain }, { t: "DECIMAL(10,2) ", c: S.param }, { t: "CHECK (Price > 0),", c: S.keyword, b: true }],
    [{ t: "  DateAdded   ", c: S.plain }, { t: "DATE ", c: S.param }, { t: "DEFAULT GETDATE()", c: S.string, b: true }],
    [{ t: ");", c: S.plain }],
  ];

  const outputRows = [
    { t: "> SSMS Execution: Table 'Products' created successfully!", c: "#34D399", b: true },
    { t: "> Video 4 Preview: SQL DML (SELECT, INSERT, UPDATE, DELETE)", c: "#38BDF8" },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="التطبيق العملي الكامل: جدول Products"
      sceneNum={15}
      from={from}
      audioFile="audio/scene15.wav"
    >
      <HeroHeader
        mood="hook_excited"
        badge="السؤال الثالث من الفصل الثالث (نموذج الفاينال)"
        title="إنشاء جدول Products بكل أنواع البيانات والقيود"
        subtitle="دمج PRIMARY KEY و NVARCHAR و DECIMAL و CHECK و DEFAULT GETDATE()."
      />

      <LiveCodePanel
        filename="final_exam_products.sql"
        languageBadge="SSMS · READY"
        lines={productsCode}
        charsPerFrame={2.2}
        startFrame={4}
        accent="#059669"
        fontSize={12.4}
      />

      <LiveOutputPanel
        title="SQL SERVER MANAGEMENT STUDIO"
        badge="SUCCESS"
        accent="#059669"
        rows={outputRows}
        startFrame={20}
        revealIntervalFrames={26}
        fontSize={12.4}
      />

      <CalloutBanner
        delay={26}
        icon="🎯"
        title="استعد الآن لبنك الأسئلة التفاعلي (14 سؤالاً) — ثم الفيديو الرابع للغة DML!"
        accent="#7C3AED"
        bg="#F5F3FF"
        pill={<PulseBadge label="إلى الاختبار ↓" accent="#7C3AED" bg="#EDE9FE" />}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 16: INTERACTIVE QUIZ BANK (14 PROGRESSIVE QUESTIONS)
// =========================================================================
const QUIZ_ITEMS = [
  {
    id: 1,
    q: <>صح أم خطأ: يمكن إضافة عمود جديد لجدول قائم باستخدام العبارة <Ltr accent="#4F46E5">ALTER TABLE ... ADD</Ltr>:</>,
    opts: [{ k: "أ", t: "صح ✓" }, { k: "ب", t: "خطأ ✗" }],
    correct: 0,
    takeaway: "يستخدم ALTER TABLE table_name ADD column_name datatype لإضافة عمود جديد.",
  },
  {
    id: 2,
    q: <>صح أم خطأ: لتغيير نوع البيانات لعمود في جدول نستخدم أمر DML مثل <Ltr accent="#DC2626">UPDATE</Ltr>:</>,
    opts: [{ k: "أ", t: "صح ✓" }, { k: "ب", t: "خطأ ✗" }],
    correct: 1,
    takeaway: "تعديل الهيكل ونوع العمود يتم بأمر DDL هو ALTER TABLE ... ALTER/MODIFY COLUMN.",
  },
  {
    id: 3,
    q: <>صح أم خطأ: أمر <Ltr accent="#DC2626">DROP TABLE</Ltr> يحذف البيانات فقط ويترك هيكل الجدول فارغاً:</>,
    opts: [{ k: "أ", t: "صح ✓" }, { k: "ب", t: "خطأ ✗" }],
    correct: 1,
    takeaway: "DROP TABLE يحذف الهيكل والبيانات نهائياً؛ الذي يبقي الهيكل هو TRUNCATE TABLE.",
  },
  {
    id: 4,
    q: "صح أم خطأ: لا يمكن أبداً إنشاء جدول جديد ونسخ البيانات إليه من جدول آخر في خطوة DDL واحدة:",
    opts: [{ k: "أ", t: "صح ✓" }, { k: "ب", t: "خطأ ✗" }],
    correct: 1,
    takeaway: "يمكن ذلك في خطوة واحدة عبر CREATE TABLE new_table AS SELECT ... FROM existing_table;",
  },
  {
    id: 5,
    q: <>صح أم خطأ: قيد <Ltr accent="#059669">UNIQUE</Ltr> يمكن تكراره على أكثر من عمود بالجدول بخلاف <Ltr accent="#4F46E5">PRIMARY KEY</Ltr> الواحد:</>,
    opts: [{ k: "أ", t: "صح ✓" }, { k: "ب", t: "خطأ ✗" }],
    correct: 0,
    takeaway: "يسمح بعدة قيود UNIQUE في الجدول، ولا يسمح بأكثر من PRIMARY KEY واحد.",
  },
  {
    id: 6,
    q: <>صح أم خطأ: يمكن استخدام الأمر <Ltr accent="#D97706">TRUNCATE TABLE</Ltr> مع جملة <Ltr accent="#DC2626">WHERE</Ltr> لحذف صفوف محددة:</>,
    opts: [{ k: "أ", t: "صح ✓" }, { k: "ب", t: "خطأ ✗" }],
    correct: 1,
    takeaway: "تصحيح الكراسة: TRUNCATE يفرغ الجدول بلا شرط؛ الحذف بشرط WHERE يخص DELETE فقط.",
  },
  {
    id: 7,
    q: <>أي من الأوامر التالية ينتمي إلى فئة لغة تعريف البيانات (<Ltr accent="#7C3AED">DDL</Ltr>):</>,
    opts: [
      { k: "أ", t: "SELECT" },
      { k: "ب", t: "INSERT" },
      { k: "ج", t: "DROP" },
      { k: "د", t: "UPDATE" },
    ],
    correct: 2,
    takeaway: "أوامر DDL هي CREATE, ALTER, DROP, TRUNCATE بينما البقية من DML.",
  },
  {
    id: 8,
    q: <>القيد الذي يجمع بين خصائص <Ltr accent="#4F46E5">NOT NULL</Ltr> و <Ltr accent="#059669">UNIQUE</Ltr> في عمود واحد تلقائياً هو:</>,
    opts: [
      { k: "أ", t: "FOREIGN KEY" },
      { k: "ب", t: "PRIMARY KEY" },
      { k: "ج", t: "CHECK" },
      { k: "د", t: "DEFAULT" },
    ],
    correct: 1,
    takeaway: "المفتاح الأساسي يضمن تلقائياً عدم التكرار وعدم ترك القيمة فارغة.",
  },
  {
    id: 9,
    q: "نوع بيانات SQL لتخزين النصوص متغيرة الطول مع حد أقصى لتوفير مساحة الذاكرة هو:",
    opts: [
      { k: "أ", t: "CHAR" },
      { k: "ب", t: "VARCHAR (وللعربي NVARCHAR)" },
      { k: "ج", t: "INT" },
      { k: "د", t: "BIT" },
    ],
    correct: 1,
    takeaway: "VARCHAR يحجز على قدر الحروف المدخلة فعلياً، بعكس CHAR ذي الحجز الثابت.",
  },
  {
    id: 10,
    q: "لمنع إدخال قيم للسن أقل من 18 في جدول الأشخاص، نستخدم القيد:",
    opts: [
      { k: "أ", t: "DEFAULT (Age>=18)" },
      { k: "ب", t: "CHECK (Age>=18)" },
      { k: "ج", t: "UNIQUE (Age>=18)" },
      { k: "د", t: "CONSTRAINT Age>=18" },
    ],
    correct: 1,
    takeaway: "قيد CHECK يتحقق من تحقق الشرط المنطقي قبل قبول القيمة المدخلة.",
  },
  {
    id: 11,
    q: <>لتحديد القيمة الافتراضية لعمود المدينة <Ltr accent="#0284C7">'Cairo'</Ltr> داخل <Ltr accent="#4F46E5">CREATE TABLE</Ltr> نكتب:</>,
    opts: [
      { k: "أ", t: "City varchar(255) SET 'Cairo'" },
      { k: "ب", t: "City varchar(255) DEFAULT 'Cairo'" },
      { k: "ج", t: "City varchar(255) CHECK 'Cairo'" },
      { k: "د", t: "City varchar(255) FIX 'Cairo'" },
    ],
    correct: 1,
    takeaway: "قيد DEFAULT يحدد القيمة التلقائية للعمود عند عدم إدخال قيمة.",
  },
  {
    id: 12,
    q: <>تعريف مفتاح أساسي مركب من عمودين (<Ltr accent="#7C3AED">ID, LastName</Ltr>) داخل جدول يتم بكتابة:</>,
    opts: [
      { k: "أ", t: "PRIMARY KEY (ID), PRIMARY KEY (LastName)" },
      { k: "ب", t: "CONSTRAINT PK_Person PRIMARY KEY (ID, LastName)" },
      { k: "ج", t: "SET PRIMARY KEY ID AND LastName" },
      { k: "د", t: "UNIQUE (ID, LastName) PRIMARY" },
    ],
    correct: 1,
    takeaway: "لا يجوز تكرار PRIMARY KEY مرتين في الجدول؛ بل نجمع العمودين بقيد واحد.",
  },
  {
    id: 13,
    q: <>عملي SQL: إنشاء قاعدة <Ltr accent="#4F46E5">Hyper1</Ltr> وجدول <Ltr accent="#059669">Customers</Ltr> (CustomerID PK + FullName عربي حتى 50 لا يقبل NULL):</>,
    opts: [
      { k: "أ", t: "CREATE DATABASE Hyper1; CREATE TABLE Customers (CustomerID INT PRIMARY KEY, FullName NVARCHAR(50) NOT NULL);" },
      { k: "ب", t: "NEW DB Hyper1; CREATE TABLE Customers (CustomerID VARCHAR, FullName CHAR(50));" },
    ],
    correct: 0,
    takeaway: "استخدمنا NVARCHAR(50) لدعم العربية دون تحولها إلى ???? مع PRIMARY KEY و NOT NULL.",
  },
  {
    id: 14,
    q: <>عملي SQL: إضافة قيد المفتاح الأجنبي على جدول <Ltr accent="#0284C7">Orders</Ltr> لربط <Ltr accent="#4F46E5">CustomerID</Ltr> بجدول <Ltr accent="#059669">Customers</Ltr>:</>,
    opts: [
      { k: "أ", t: "ALTER TABLE Orders ADD FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID);" },
      { k: "ب", t: "ALTER TABLE Customers LINK Orders(CustomerID);" },
    ],
    correct: 0,
    takeaway: "يشير المفتاح الأجنبي في الجدول الفرعي Orders إلى المفتاح الأساسي في المرجعي Customers.",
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
        sceneNum={16}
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

const Scene16QuizBank = ({ cfg }) => {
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
          badge="بنك الأسئلة التفاعلي · الفصل الثالث"
          title="14 سؤالاً متدرجاً في لغة DDL وأسئلة الفاينال"
          subtitle="أنواع البيانات، أتوبيس CHAR/VARCHAR، TRUNCATE، ALTER، والقيود الستة."
        />
        <UniversalChrome
          mood="quiz_challenge"
          lessonLabel={LESSON_LABEL}
          sectionTitle="بنك الأسئلة التفاعلي (14 سؤالاً)"
          footerLabel={FOOTER_LABEL}
          sceneNum={16}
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
export const DbVideo03Light = () => {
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
        <Scene01FinalExamIntro from={s1.from} duration={s1.duration} />
      </Sequence>
      <Sequence from={s2.from} durationInFrames={s2.duration}>
        <Scene02DdlTopDown from={s2.from} />
      </Sequence>
      <Sequence from={s3.from} durationInFrames={s3.duration}>
        <Scene03NamingRules from={s3.from} duration={s3.duration} />
      </Sequence>
      <Sequence from={s4.from} durationInFrames={s4.duration}>
        <Scene04NumericDateTypes from={s4.from} duration={s4.duration} />
      </Sequence>
      <Sequence from={s5.from} durationInFrames={s5.duration}>
        <Scene05ArabicBusTraps from={s5.from} />
      </Sequence>
      <Sequence from={s6.from} durationInFrames={s6.duration}>
        <Scene06DbCommandsLive from={s6.from} />
      </Sequence>
      <Sequence from={s7.from} durationInFrames={s7.duration}>
        <Scene07CreateCopyTable from={s7.from} />
      </Sequence>
      <Sequence from={s8.from} durationInFrames={s8.duration}>
        <Scene08DropTruncateDelete from={s8.from} duration={s8.duration} />
      </Sequence>
      <Sequence from={s9.from} durationInFrames={s9.duration}>
        <Scene09AlterTableOps from={s9.from} duration={s9.duration} />
      </Sequence>
      <Sequence from={s10.from} durationInFrames={s10.duration}>
        <Scene10NotNullUnique from={s10.from} />
      </Sequence>
      <Sequence from={s11.from} durationInFrames={s11.duration}>
        <Scene11PrimaryKeyComposite from={s11.from} />
      </Sequence>
      <Sequence from={s12.from} durationInFrames={s12.duration}>
        <Scene12ForeignKey from={s12.from} />
      </Sequence>
      <Sequence from={s13.from} durationInFrames={s13.duration}>
        <Scene13CheckDefault from={s13.from} />
      </Sequence>
      <Sequence from={s14.from} durationInFrames={s14.duration}>
        <Scene14Indexes from={s14.from} />
      </Sequence>
      <Sequence from={s15.from} durationInFrames={s15.duration}>
        <Scene15ProductsFinalSolution from={s15.from} />
      </Sequence>
      <Sequence from={qz.from} durationInFrames={qz.duration}>
        <Scene16QuizBank cfg={qz} />
      </Sequence>
    </AbsoluteFill>
  );
};
