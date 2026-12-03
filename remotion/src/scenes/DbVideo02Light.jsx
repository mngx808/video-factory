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
  PipelineNodesDiagram,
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
const TOTAL_SCENES = 14;
const LESSON_LABEL = "قواعد البيانات · فيديو ٢";
const FOOTER_LABEL = "BIS Level 3 · Database Video 02 · Intro to SQL (v4_modern_light 4:5)";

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
      <SceneStage gap={12}>{children}</SceneStage>
      {audioFile && <Audio src={staticFile(audioFile)} />}
    </AbsoluteFill>
  );
};

// =========================================================================
// SCENE 01: INTRO — SQL AS A DECLARATIVE LANGUAGE
// =========================================================================
const Scene01SqlIntro = ({ from, duration }) => {
  const p = getMoodPalette("hook_excited");
  const beat = useBeatIndex(duration, 4);

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="ما هي لغة SQL؟ (لغة وصفية)"
      sceneNum={1}
      from={from}
      audioFile="audio/scene1.wav"
    >
      <HeroHeader
        mood="hook_excited"
        badge="الفصل الثاني · مقدمة شاملة إلى لغة SQL"
        title="لغة الاستعلام المهيكلة (SQL) — لغة وصفية"
        subtitle={
          <>
            أهم تصنيف في بنك الأسئلة: <Ltr accent={p.accent}>SQL</Ltr> لغة{" "}
            <Ltr accent="#059669">Declarative</Ltr> تصف النتيجة المطلوبة وليست إجرائية!
          </>
        }
      />

      <HeroStage accent={p.accent} bgTint="#FFFFFF" padding="10px 12px" breatheAmplitude={0.006}>
        <AnimatedFlowDiagram
          leftNode={{ icon: "🧑‍💻", title: "SQL Query", subtitle: "وصف النتيجة فقط", color: "#4F46E5" }}
          rightNode={{ icon: "⚙️", title: "DBMS Engine", subtitle: "يختار الخطة المثلى", color: "#059669" }}
          forwardLabel="WHAT WE WANT · ماذا نريد"
          returnLabel="OPTIMAL PLAN + RESULT"
          activeStage={beat % 2 === 0 ? 0 : 2}
          forwardColor="#4F46E5"
          returnColor="#059669"
        />
      </HeroStage>

      <SplitCompare
        delay={10}
        left={{
          badge: "كيف ننفذ خطوة بخطوة",
          title: "اللغات الإجرائية (Procedural)",
          accent: "#DC2626",
          bg: "#FEF2F2",
          items: [
            <>مثل <Ltr accent="#DC2626">C++ / Java / Python</Ltr>.</>,
            "تكتب الحلقات البرمجية وإدارة الذاكرة يدوياً.",
          ],
        }}
        right={{
          badge: "ماذا نريد كنتيجة فقط",
          title: "SQL الوصفية (Declarative)",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "تحدد النتيجة والشروط دون كتابة خطوات التنفيذ.",
            "الـ DBMS يختار الخوارزمية والفهرس تلقائياً.",
          ],
        }}
      />

      <SmartCaption
        text="SQL لغة وصفية لا إجرائية"
        keyword="وصفية"
        accent={p.accent}
        badge="!"
        delay={18}
        bottom={46}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 02: EDGAR CODD RELATIONAL MODEL & 3 INTEGRITY RULES
// =========================================================================
const Scene02CoddIntegrity = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 3);
  const rules = [
    {
      title: "1. النزاهة الكيانية",
      en: "Entity Integrity",
      desc: "فرادة السجلات وعدم تكرار المفتاح الأساسي أو تركه فارغاً.",
      color: "#4F46E5",
    },
    {
      title: "2. النزاهة الإشارية",
      en: "Referential Integrity",
      desc: "منع حذف سجل يُشار إليه بمفتاح أجنبي في جدول آخر.",
      color: "#0284C7",
    },
    {
      title: "3. النزاهة المجالية",
      en: "Domain Integrity",
      desc: "تقييد نوع ونطاق القيم المسموحة داخل كل عمود.",
      color: "#059669",
    },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="نموذج إدغار كود وقواعد النزاهة"
      sceneNum={2}
      from={from}
      audioFile="audio/scene2.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="ورقة Edgar F. Codd البحثية · 1970"
        title="الأساس العلائقي وقواعد النزاهة الثلاث"
        subtitle="الجدول = كينونة، العمود = صفة، والصف = سجل أو Tuple."
      />

      <SurfaceCard borderAccent="#0284C744" padding="10px 14px">
        <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", gap: 14, fontFamily: FONT_MONO, fontSize: 12 }}>
          <div style={{ flex: 1, border: "2px solid #4F46E5", borderRadius: 12, overflow: "hidden" }}>
            <div style={{ background: "#EEF2FF", padding: "5px 10px", fontWeight: 900, color: "#312E81" }}>
              Customers (Entity)
            </div>
            <div style={{ padding: "6px 10px", color: "#0F172A", fontWeight: 700 }}>
              <span style={{ color: "#4F46E5" }}>PK</span> Customer_ID | Name
            </div>
          </div>
          <div style={{ flex: 1, border: "2px solid #059669", borderRadius: 12, overflow: "hidden" }}>
            <div style={{ background: "#ECFDF5", padding: "5px 10px", fontWeight: 900, color: "#065F46" }}>
              Orders (Tuples)
            </div>
            <div style={{ padding: "6px 10px", color: "#0F172A", fontWeight: 700 }}>
              <span style={{ color: "#059669" }}>PK</span> Order_ID | <span style={{ color: "#0284C7" }}>FK</span> Customer_ID
            </div>
          </div>
        </div>
        <ConnectorArc
          x1={140}
          y1={18}
          x2={480}
          y2={18}
          curveOffset={24}
          height={52}
          color="#0284C7"
          label="Customer_ID Link"
          delay={6}
        />
      </SurfaceCard>

      <StaggerList
        items={rules}
        startFrame={8}
        stepFrames={8}
        gap={8}
        renderItem={(r, idx) => {
          const active = beat === idx;
          return (
            <SurfaceCard
              padding="10px 13px"
              borderAccent={active ? r.color : `${r.color}44`}
              bg={active ? `${r.color}10` : "#FFFFFF"}
              style={{ fontFamily: FONT_AR }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                <span style={{ fontSize: 15, fontWeight: 900, color: r.color }}>{r.title}</span>
                <Ltr accent={r.color}>{r.en}</Ltr>
              </div>
              <div style={{ fontSize: 13.2, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{r.desc}</div>
            </SurfaceCard>
          );
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 03: HISTORY & SQL STANDARDS TIMELINE (1970 -> 2023)
// =========================================================================
const Scene03StandardsTimeline = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const milestones = [
    { yr: "1970–79", title: "Codd → IBM SEQUEL → Oracle", detail: "نموذج كود (1970)، مشروع System R، وأول تطبيق تجاري (Oracle 1979)", col: "#4F46E5" },
    { yr: "SQL-86", title: "أول معيار قياسي ANSI/ISO", detail: "وضع الأوامر الأساسية: SELECT, INSERT, UPDATE, DELETE", col: "#0284C7" },
    { yr: "SQL-92", title: "الربط والاستعلامات الفرعية", detail: "إضافة أنواع الربط JOIN و Subqueries", col: "#059669" },
    { yr: "SQL:1999", title: "SQL3 والبرمجة الإجرائية", detail: "إدخال الإجراءات المخزنة Stored Procedures والدوال المعرفة", col: "#7C3AED" },
    { yr: "SQL:2003", title: "XML والدوال النافذة", detail: "دعم XML و Window Functions مثل RANK() OVER", col: "#D97706" },
    { yr: "SQL:2016", title: "JSON والبيانات غير المنظمة", detail: "التوسع لدعم صيغة JSON وتكاملها مع الجداول", col: "#0284C7" },
    { yr: "SQL:2023", title: "أحدث معيار قياسي", detail: "إضافة استعلامات الرسوم البيانية Property Graph Queries", col: "#DC2626" },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="تاريخ وإصدارات SQL (1970–2023)"
      sceneNum={3}
      from={from}
      audioFile="audio/scene3.wav"
    >
      <HeroHeader
        mood="warning_pitfall"
        badge="تنبيه بنك الأسئلة (2026-11-11)"
        title="خط الزمن الذهبي لإصدارات معايير SQL"
        subtitle="أسئلة الإصدارات من الأسئلة الحاسمة في البنك — ركّز على الميزة المضافة في كل إصدار."
      />

      <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 6.5, fontFamily: FONT_AR }}>
        {milestones.map((m, idx) => {
          const active = beat === Math.min(3, Math.floor(idx / 2));
          return (
            <SpringReveal key={m.yr} delay={4 + idx * 5} direction="up" distance={10}>
              <SurfaceCard
                padding="8px 12px"
                borderAccent={active ? m.col : `${m.col}44`}
                bg={active ? `${m.col}0F` : "#FFFFFF"}
                style={{ display: "flex", alignItems: "center", gap: 10 }}
              >
                <span
                  dir="ltr"
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 11.5,
                    fontWeight: 900,
                    background: m.col,
                    color: "#FFFFFF",
                    borderRadius: 8,
                    padding: "4px 9px",
                    minWidth: 74,
                    textAlign: "center",
                    flexShrink: 0,
                  }}
                >
                  {m.yr}
                </span>
                <div>
                  <div style={{ fontSize: 13.8, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{m.title}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{m.detail}</div>
                </div>
              </SurfaceCard>
            </SpringReveal>
          );
        })}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 04: 5 GOALS & REAL-WORLD USES OF SQL
// =========================================================================
const Scene04FiveGoals = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 5);
  const goals = [
    { num: "1", t: "استرجاع البيانات", cmd: "SELECT + WHERE + ORDER BY + GROUP BY", col: "#4F46E5" },
    { num: "2", t: "معالجة البيانات", cmd: "INSERT / UPDATE / DELETE", col: "#0284C7" },
    { num: "3", t: "إدارة هيكلية القاعدة", cmd: "CREATE / ALTER / DROP", col: "#059669" },
    { num: "4", t: "التحكم في الأمان والأذونات", cmd: "GRANT / REVOKE", col: "#D97706" },
    { num: "5", t: "إدارة المعاملات المصرفية", cmd: "COMMIT / ROLLBACK (وحدة متكاملة)", col: "#7C3AED" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="الأهداف الخمسة لاستخدام SQL"
      sceneNum={4}
      from={from}
      audioFile="audio/scene4.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="المصارف · Amazon · Tableau · SQLite"
        title="خمسة أهداف متكاملة تشغّل الأنظمة العالمية"
        subtitle="من التجارة الإلكترونية وأدوات التحليل حتى تطبيقات الهواتف والتحويلات البنكية."
      />

      <StaggerList
        items={goals}
        startFrame={4}
        stepFrames={7}
        gap={8}
        renderItem={(g, idx) => {
          const active = beat === idx;
          return (
            <SurfaceCard
              padding="10px 13px"
              borderAccent={active ? g.col : LIGHT_THEME.cardBorder}
              bg={active ? `${g.col}10` : "#FFFFFF"}
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: FONT_AR }}>
                <span
                  dir="ltr"
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 9,
                    background: g.col,
                    color: "#FFFFFF",
                    fontFamily: FONT_MONO,
                    fontWeight: 900,
                    fontSize: 14,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {g.num}
                </span>
                <span style={{ fontSize: 15, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{g.t}</span>
              </div>
              <Ltr accent={g.col}>{g.cmd}</Ltr>
            </SurfaceCard>
          );
        }}
      />

      <CalloutBanner
        delay={24}
        icon="🏦"
        title="تطبيقات حية: المصارف (تحويلات آمنة) · Amazon (الطلبات) · Tableau (التحليلات) · SQLite (الهواتف)."
        accent="#059669"
        bg="#ECFDF5"
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 05: 4 CATEGORIES OF SQL (DDL, DML, DCL, TCL)
// =========================================================================
const Scene05SqlCategories = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const cats = [
    {
      code: "DDL",
      ar: "لغة تعريف البيانات",
      role: "أدوات المهندس المعماري للهيكل",
      cmds: "CREATE · ALTER · DROP · TRUNCATE",
      color: "#4F46E5",
    },
    {
      code: "DML",
      ar: "لغة معالجة البيانات",
      role: "التفاعل مع المحتوى داخل الجداول",
      cmds: "SELECT · INSERT · UPDATE · DELETE",
      color: "#0284C7",
    },
    {
      code: "DCL",
      ar: "لغة التحكم بالبيانات",
      role: "الأمان والصلاحيات والامتثال (GDPR)",
      cmds: "GRANT · REVOKE",
      color: "#D97706",
    },
    {
      code: "TCL",
      ar: "لغة التحكم بالمعاملات",
      role: "الحفاظ على مبدأ سلامة المعاملات ACID",
      cmds: "COMMIT · ROLLBACK · SAVEPOINT",
      color: "#059669",
    },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="أقسام لغة SQL الأربعة"
      sceneNum={5}
      from={from}
      audioFile="audio/scene5.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="توزيع الصلاحيات داخل المؤسسة"
        title="الفئات الأربع لأوامر لغة SQL"
        subtitle="كل فئة مسؤولة عن مستوى محدد: الهيكل، المحتوى، الصلاحيات، أو المعاملات."
      />

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontFamily: FONT_AR }}>
        {cats.map((c, idx) => {
          const active = beat === idx;
          return (
            <SpringReveal key={c.code} delay={6 + idx * 7} direction="up" distance={14}>
              <SurfaceCard
                padding="12px 13px"
                borderAccent={active ? c.color : `${c.color}44`}
                bg={active ? `${c.color}10` : "#FFFFFF"}
                style={{ display: "flex", flexDirection: "column", gap: 6 }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 15.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{c.ar}</span>
                  <span
                    dir="ltr"
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 13,
                      fontWeight: 900,
                      background: c.color,
                      color: "#FFFFFF",
                      borderRadius: 8,
                      padding: "2px 9px",
                    }}
                  >
                    {c.code}
                  </span>
                </div>
                <div style={{ fontSize: 12.8, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{c.role}</div>
                <div
                  dir="ltr"
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 11.2,
                    fontWeight: 700,
                    color: c.color,
                    background: "#F8FAFC",
                    border: `1px solid ${c.color}33`,
                    borderRadius: 8,
                    padding: "5px 8px",
                    textAlign: "center",
                  }}
                >
                  {c.cmds}
                </div>
              </SurfaceCard>
            </SpringReveal>
          );
        })}
      </div>

      <CalloutBanner
        delay={24}
        icon="⚡"
        title="نقطة امتحان: TRUNCATE (أمر DDL) أسرع من DELETE لأنه لا يسجل كل صف محذوف كمعاملة!"
        accent="#DC2626"
        bg="#FEF2F2"
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 06: PRACTICAL DCL & TCL EXAMPLES
// =========================================================================
const Scene06DclTclLive = ({ from }) => {
  const codeLines = [
    [{ t: "-- 1) DCL: Permissions & GDPR", c: S.comment }],
    [
      { t: "GRANT ", c: S.keyword, b: true },
      { t: "SELECT ", c: S.keyword, b: true },
      { t: "ON ", c: S.keyword },
      { t: "Customers ", c: S.func },
      { t: "TO ", c: S.keyword },
      { t: "'user_sales'", c: S.string },
      { t: ";", c: S.plain },
    ],
    [
      { t: "REVOKE ", c: S.danger, b: true },
      { t: "SELECT ", c: S.keyword },
      { t: "ON ", c: S.keyword },
      { t: "Customers ", c: S.func },
      { t: "FROM ", c: S.keyword },
      { t: "'user_sales'", c: S.string },
      { t: ";", c: S.plain },
    ],
    [{ t: "-- 2) TCL: Bank Transfer (ACID)", c: S.comment }],
    [{ t: "SAVEPOINT ", c: S.param, b: true }, { t: "before_fee;", c: S.plain }],
    [{ t: "COMMIT", c: S.string, b: true }, { t: ";   ", c: S.plain }, { t: "-- Permanent save", c: S.comment }],
    [{ t: "ROLLBACK", c: S.danger, b: true }, { t: "; ", c: S.plain }, { t: "-- Undo all changes", c: S.comment }],
  ];

  const outputRows = [
    { t: "> GRANT SELECT ON Customers -> Permission Granted", c: "#38BDF8", b: true },
    { t: "> SAVEPOINT before_fee -> Partial checkpoint saved", c: "#FBBF24" },
    { t: "> COMMIT -> Changes permanently written (ACID OK)", c: "#34D399", b: true },
    { t: "> ROLLBACK -> Restored original state on error", c: "#FB7185" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="تطبيق عملي على DCL و TCL"
      sceneNum={6}
      from={from}
      audioFile="audio/scene6.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="الأمان والمعاملات المالية عملياً"
        title="تنفيذ أوامر GRANT/REVOKE و COMMIT/ROLLBACK"
        subtitle="التحكم في صلاحيات القراءة وحماية التحويلات البنكية من الأخطاء الجزئية."
      />

      <LiveCodePanel
        filename="dcl_tcl_security.sql"
        languageBadge="SQL · DCL + TCL"
        lines={codeLines}
        charsPerFrame={2.2}
        startFrame={4}
        accent="#059669"
        fontSize={13.5}
      />

      <LiveOutputPanel
        title="SQL TRANSACTION LOG"
        badge="ACID SAFE"
        accent="#0284C7"
        rows={outputRows}
        startFrame={20}
        revealIntervalFrames={28}
        fontSize={12.8}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 07: CORE CONCEPTS — KEYS & NORMALIZATION
// =========================================================================
const Scene07KeysNormalization = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const keyTypes = [
    { k: "Primary Key", ar: "المفتاح الأساسي", d: "فريد ويميز كل صف" },
    { k: "Foreign Key", ar: "المفتاح الخارجي", d: "يربط الجداول مع تحديث/حذف تلقائي" },
    { k: "Candidate Key", ar: "المفتاح المرشح", d: "البدائل المحتملة للأساسي" },
    { k: "Composite Key", ar: "المفتاح المركب", d: "يجمع أكثر من عمود معاً" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="الجداول والمفاتيح والتطبيع"
      sceneNum={7}
      from={from}
      audioFile="audio/scene7.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="الأساسيات النظرية للفصل الثاني"
        title="المفاتيح الأربعة ومفهوم التطبيع (Normalization)"
        subtitle="تنظيم الجداول لمنع التكرار وحل شذوذ التحديث Update Anomaly."
      />

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, fontFamily: FONT_AR }}>
        {keyTypes.map((kt, idx) => (
          <SpringReveal key={kt.k} delay={4 + idx * 6} direction="up" distance={12}>
            <SurfaceCard
              padding="10px 12px"
              borderAccent={beat === idx ? "#0284C7" : LIGHT_THEME.cardBorder}
              bg={beat === idx ? "#F0F9FF" : "#FFFFFF"}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <span style={{ fontSize: 14.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{kt.ar}</span>
                <Ltr accent="#0284C7">{kt.k}</Ltr>
              </div>
              <div style={{ fontSize: 12.6, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{kt.d}</div>
            </SurfaceCard>
          </SpringReveal>
        ))}
      </div>

      <SplitCompare
        delay={12}
        left={{
          badge: "التصميم النظيف",
          title: "التطبيع (Normalization)",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "تقليل تكرار البيانات عبر تقسيم الجداول.",
            <>حل شذوذ التحديث (<Ltr accent="#059669">Update Anomaly</Ltr>) وتحسين السلامة.</>,
          ],
        }}
        right={{
          badge: "تسريع القراءة الثقيلة",
          title: "إلغاء التطبيع (Denormalization)",
          accent: "#D97706",
          bg: "#FFFBEB",
          items: [
            "دمج محسوب لبعض البيانات لتقليل عدد الـ JOIN.",
            "يُستخدم لتسريع الاستعلامات والتقارير التحليلية.",
          ],
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 08: ADVANCED (1) — SUBQUERIES & 4 JOIN TYPES
// =========================================================================
const Scene08SubqueryJoins = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const subCode = [
    [
      { t: "SELECT ", c: S.keyword, b: true },
      { t: "name, salary ", c: S.plain },
      { t: "FROM ", c: S.keyword, b: true },
      { t: "employees", c: S.func },
    ],
    [
      { t: "WHERE ", c: S.keyword, b: true },
      { t: "salary > (", c: S.plain },
      { t: "SELECT ", c: S.param, b: true },
      { t: "AVG(salary) ", c: S.func },
      { t: "FROM ", c: S.param },
      { t: "employees);", c: S.func },
    ],
  ];

  const joins = [
    { name: "INNER JOIN", ar: "الربط الداخلي", desc: "المتطابق في الجدولين فقط", left: "#93C5FD", mid: "#4F46E5", right: "#93C5FD", lFill: false, rFill: false },
    { name: "LEFT JOIN", ar: "الربط الأيسر", desc: "كل الأيسر + المتطابق", left: "#0284C7", mid: "#0284C7", right: "#E2E8F0", lFill: true, rFill: false },
    { name: "RIGHT JOIN", ar: "الربط الأيمن", desc: "كل الأيمن + المتطابق", left: "#E2E8F0", mid: "#059669", right: "#059669", lFill: false, rFill: true },
    { name: "FULL JOIN", ar: "الربط الكامل", desc: "الكل + NULL عند الغياب", left: "#7C3AED", mid: "#6D28D9", right: "#7C3AED", lFill: true, rFill: true },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="الاستعلامات الفرعية والربط JOIN"
      sceneNum={8}
      from={from}
      audioFile="audio/scene8.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="الأدوات المتقدمة (1)"
        title="الاستعلام الفرعي (Subquery) وأنواع الربط الأربعة"
        subtitle="استعلام متداخل داخل استعلام رئيسي + دمج الجداول عبر عمود مشترك."
      />

      <LiveCodePanel
        filename="subquery_avg_salary.sql"
        languageBadge="SUBQUERY"
        lines={subCode}
        charsPerFrame={2.5}
        startFrame={4}
        accent="#4F46E5"
        fontSize={13.5}
      />

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, fontFamily: FONT_AR }}>
        {joins.map((j, idx) => {
          const active = beat === idx;
          return (
            <SpringReveal key={j.name} delay={8 + idx * 6} direction="up" distance={12}>
              <SurfaceCard
                padding="9px 11px"
                borderAccent={active ? j.mid : LIGHT_THEME.cardBorder}
                bg={active ? `${j.mid}0E` : "#FFFFFF"}
                style={{ display: "flex", alignItems: "center", gap: 10 }}
              >
                <svg viewBox="0 0 84 50" style={{ width: 72, height: 42, flexShrink: 0 }}>
                  <circle cx="30" cy="25" r="18" fill={j.lFill ? `${j.left}44` : "#F8FAFC"} stroke={j.mid} strokeWidth="2" />
                  <circle cx="54" cy="25" r="18" fill={j.rFill ? `${j.right}44` : "#F8FAFC"} stroke={j.mid} strokeWidth="2" />
                  <path d="M 42 11 A 18 18 0 0 1 42 39 A 18 18 0 0 1 42 11" fill={j.mid} opacity="0.82" />
                </svg>
                <div>
                  <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 900, color: j.mid }}>{j.name}</div>
                  <div style={{ fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{j.ar}</div>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{j.desc}</div>
                </div>
              </SurfaceCard>
            </SpringReveal>
          );
        })}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 09: ADVANCED (2) — INDEXES, VIEWS & STORED PROCEDURES
// =========================================================================
const Scene09PerfSecurity = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 3);
  const viewCode = [
    [
      { t: "CREATE VIEW ", c: S.keyword, b: true },
      { t: "high_paid_employees ", c: S.func },
      { t: "AS", c: S.keyword, b: true },
    ],
    [
      { t: "SELECT ", c: S.keyword },
      { t: "name, salary ", c: S.plain },
      { t: "FROM ", c: S.keyword },
      { t: "employees ", c: S.func },
      { t: "WHERE ", c: S.keyword },
      { t: "salary > 10000;", c: S.param },
    ],
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="الفهارس والمشاهدات والإجراءات المخزنة"
      sceneNum={9}
      from={from}
      audioFile="audio/scene9.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="الأدوات المتقدمة (2)"
        title="تسريع الأداء وحماية البيانات الحساسة"
        subtitle="الفهارس تسرّع القراءة، والمشاهدات تخفي الحساس، والإجراءات تقلل ضغط الشبكة."
      />

      <SurfaceCard
        padding="11px 14px"
        borderAccent={beat === 0 ? "#D97706" : LIGHT_THEME.cardBorder}
        bg={beat === 0 ? "#FFFBEB" : "#FFFFFF"}
      >
        <div dir="rtl" style={{ fontFamily: FONT_AR }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <span style={{ fontSize: 15.5, fontWeight: 900, color: "#B45309" }}>1. الفهارس (Indexes)</span>
            <Ltr accent="#DC2626">يبطئ INSERT / UPDATE</Ltr>
          </div>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.5 }}>
            مثل فهرس الكتاب لتسريع البحث: <Ltr accent="#0284C7">Clustered</Ltr> يرتب البيانات فعلياً، و{" "}
            <Ltr accent="#4F46E5">Non-Clustered</Ltr> نسخة منفصلة مرتبة.
          </div>
        </div>
      </SurfaceCard>

      <LiveCodePanel
        filename="create_view.sql"
        languageBadge="2. VIEW (جدول افتراضي)"
        lines={viewCode}
        charsPerFrame={2.4}
        startFrame={8}
        accent="#0284C7"
        fontSize={13}
      />

      <SurfaceCard
        padding="11px 14px"
        borderAccent={beat === 2 ? "#059669" : LIGHT_THEME.cardBorder}
        bg={beat === 2 ? "#ECFDF5" : "#FFFFFF"}
      >
        <div dir="rtl" style={{ fontFamily: FONT_AR }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <span style={{ fontSize: 15.5, fontWeight: 900, color: "#059669" }}>3. الإجراءات المخزنة (Stored Procedures)</span>
            <Ltr accent="#059669">SQL:1999</Ltr>
          </div>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.5 }}>
            أوامر مجمعة ومخزنة داخل القاعدة تُستدعى مراراً، فتقلل حركة الشبكة وترفع الأمان.
          </div>
        </div>
      </SurfaceCard>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 10: ADVANCED (3) — AGGREGATE VS WINDOW FUNCTIONS
// =========================================================================
const Scene10AggVsWindow = ({ from }) => {
  const rankCode = [
    [
      { t: "SELECT ", c: S.keyword, b: true },
      { t: "name, salary,", c: S.plain },
    ],
    [
      { t: "  RANK() OVER ", c: S.func, b: true },
      { t: "(", c: S.plain },
      { t: "ORDER BY ", c: S.keyword },
      { t: "salary ", c: S.plain },
      { t: "DESC", c: S.param },
      { t: ") ", c: S.plain },
      { t: "AS ", c: S.keyword },
      { t: "rank", c: S.string },
    ],
    [{ t: "FROM ", c: S.keyword, b: true }, { t: "employees;", c: S.func }],
  ];

  const outputRows = [
    { t: "1 | Sara   | 18000 | rank = 1  (كل صف يظل ظاهراً!)", c: "#34D399", b: true },
    { t: "2 | Omar   | 15000 | rank = 2", c: "#38BDF8" },
    { t: "3 | Nadia  | 12500 | rank = 3", c: "#CBD5E1" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="الدوال التجميعية والدوال النافذة"
      sceneNum={10}
      from={from}
      audioFile="audio/scene10.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="الأدوات المتقدمة (3) · SQL:2003"
        title="الدوال التجميعية مقابل الدوال النافذة"
        subtitle="التجميعية تدمج الصفوف في قيمة واحدة، بينما النافذة تحتفظ بكل صف فردي!"
      />

      <SurfaceCard borderAccent="#4F46E544" bg="#EEF2FF" padding="10px 14px">
        <div dir="rtl" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6, fontFamily: FONT_AR }}>
          <span style={{ fontSize: 14.5, fontWeight: 900, color: "#312E81" }}>الدوال التجميعية الخمس:</span>
          <Ltr accent="#4F46E5">COUNT · SUM · AVG · MAX · MIN</Ltr>
        </div>
      </SurfaceCard>

      <LiveCodePanel
        filename="window_rank.sql"
        languageBadge="WINDOW FUNCTION"
        lines={rankCode}
        charsPerFrame={2.4}
        startFrame={6}
        accent="#7C3AED"
        fontSize={13.5}
      />

      <LiveOutputPanel
        title="RESULT (ROWS PRESERVED)"
        badge="OVER()"
        accent="#059669"
        rows={outputRows}
        startFrame={18}
        revealIntervalFrames={22}
        fontSize={12.8}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 11: TOP 5 SQL DBMS PLATFORMS
// =========================================================================
const Scene11Top5Dbms = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 5);
  const systems = [
    { name: "MySQL", lic: "مفتوح المصدر · مجاني", use: "الأشهر في مواقع الويب (Facebook, Twitter)", col: "#0284C7" },
    { name: "PostgreSQL", lic: "مفتوح المصدر · صارم", use: "موثوقية عالية ودعم أنواع بيانات مخصصة", col: "#4F46E5" },
    { name: "MS SQL Server", lic: "تجاري (المعمل)", use: "بيئات الشركات والتكامل مع Microsoft و BI", col: "#DC2626" },
    { name: "Oracle Database", lic: "تجاري مؤسسي", use: "أقوى الأنظمة للبنوك والحكومات والبيانات الضخمة", col: "#D97706" },
    { name: "SQLite", lic: "مدمج بلا خادم", use: "ملف واحد خفيف للهواتف (Android / iOS)", col: "#059669" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="أشهر 5 أنظمة SQL DBMS"
      sceneNum={11}
      from={from}
      audioFile="audio/scene11.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="بيئات العمل الفعلية"
        title="أشهر خمسة أنظمة إدارة قواعد بيانات تدعم SQL"
        subtitle="لكل نظام نكهته الخاصة ومجال تفوقه من الهواتف حتى البنوك الكبرى."
      />

      <StaggerList
        items={systems}
        startFrame={4}
        stepFrames={6}
        gap={8}
        renderItem={(sys, idx) => {
          const active = beat === idx;
          return (
            <SurfaceCard
              padding="10px 13px"
              borderAccent={active ? sys.col : `${sys.col}44`}
              bg={active ? `${sys.col}10` : "#FFFFFF"}
              style={{ fontFamily: FONT_AR }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                <Ltr accent={sys.col}>{sys.name}</Ltr>
                <span style={{ fontSize: 12.2, fontWeight: 900, color: sys.col }}>{sys.lic}</span>
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: LIGHT_THEME.textPrimary }}>{sys.use}</div>
            </SurfaceCard>
          );
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 12: PROS & CONS OF SQL
// =========================================================================
const Scene12ProsCons = ({ from }) => (
  <SceneShell
    mood="warning_pitfall"
    sectionTitle="مميزات وعيوب لغة SQL"
    sceneNum={12}
    from={from}
    audioFile="audio/scene12.wav"
  >
    <HeroHeader
      mood="warning_pitfall"
      badge="أسئلة التقييم والمقارنة"
      title="المزايا الخمس مقابل العيوب الثلاثة للغة SQL"
      subtitle="متى تتفوق SQL ومتى تواجه تحدياً أمام أنظمة NoSQL والبيانات غير الهيكلية؟"
    />

    <SplitCompare
      delay={6}
      left={{
        badge: "5 نقاط قوة",
        title: "مميزات SQL",
        accent: "#059669",
        bg: "#ECFDF5",
        items: [
          "1. سهولة الاستخدام (تشبه اللغة الإنجليزية).",
          "2. المرونة العالية في الاستعلامات.",
          "3. المعيارية القياسية عبر الأنظمة.",
          <>4. دعم مبدأ <Ltr accent="#059669">ACID</Ltr> للمعاملات المالية.</>,
          "5. الأمان القوي والتحكم بالوصول.",
        ],
      }}
      right={{
        badge: "3 قيود رئيسية",
        title: "عيوب وتحديات SQL",
        accent: "#DC2626",
        bg: "#FEF2F2",
        items: [
          "1. غير مناسبة للبيانات غير الهيكلية (صور/فيديو).",
          <>2. صعوبة التوسع الأفقي مقارنة بـ <Ltr accent="#DC2626">NoSQL</Ltr>.</>,
          "3. اختلافات طفيفة في الدوال المتقدمة بين الأنظمة.",
        ],
      }}
    />

    <SmartCaption
      text="ACID قوة والتوسع الأفقي تحدٍ"
      keyword="ACID"
      accent="#059669"
      badge="!"
      delay={18}
      bottom={46}
    />
  </SceneShell>
);

// =========================================================================
// SCENE 13: CHAPTER 2 GOLDEN CHECKLIST & TRANSITION
// =========================================================================
const Scene13Summary = ({ from }) => {
  const checklist = [
    { label: <>لغة <Ltr accent="#4F46E5">SQL</Ltr> لغة وصفية (<Ltr accent="#4F46E5">Declarative</Ltr>) لا إجرائية، وأسسها إدغار كود (1970).</> },
    { label: <>معايير الإصدارات من <Ltr accent="#0284C7">SQL-86</Ltr> و <Ltr accent="#0284C7">SQL-92</Ltr> حتى <Ltr accent="#DC2626">SQL:2023</Ltr>.</> },
    { label: <>أمر <Ltr accent="#DC2626">TRUNCATE</Ltr> أسرع من <Ltr accent="#0284C7">DELETE</Ltr>، و <Ltr accent="#059669">COMMIT/ROLLBACK</Ltr> تحمي المعاملات.</> },
    { label: <>الفهرس يسرّع البحث ويبطئ الكتابة، والـ <Ltr accent="#7C3AED">JOIN</Ltr> يدمج الجداول بعمود مشترك.</> },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="ملخص الفصل الثاني 100%"
      sceneNum={13}
      from={from}
      audioFile="audio/scene13.wav"
    >
      <HeroHeader
        mood="hook_excited"
        badge="اكتمل الفصل الثاني بنجاح"
        title="أربع حقائق ذهبية تحسم أسئلة الفصل الثاني"
        subtitle="راجع هذه النقاط قبل دخول بنك الأسئلة التفاعلي."
      />

      <StepChecklist steps={checklist} activeIdx={3} accent="#4F46E5" startFrame={6} stepFrames={8} />

      <CalloutBanner
        delay={24}
        icon="🚀"
        title="الفيديو القادم (فيديو ٣): لغة تعريف البيانات SQL DDL وإنشاء الجداول في SQL Server!"
        accent="#059669"
        bg="#ECFDF5"
        pill={<PulseBadge label="إلى الاختبار ↓" accent="#7C3AED" bg="#EDE9FE" />}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 14: 14-QUESTION INTERACTIVE QUIZ BANK
// =========================================================================
const QUIZ_ITEMS = [
  {
    id: 1,
    q: <>صح أم خطأ: تُصنف لغة <Ltr accent="#7C3AED">SQL</Ltr> على أنها لغة إجرائية (<Ltr accent="#7C3AED">Procedural</Ltr>) تتطلب تحديد خطوات التنفيذ الدقيقة.</>,
    opts: [
      { k: "أ", t: "صح (✓)" },
      { k: "ب", t: "خطأ (✗)" },
    ],
    correct: 1,
    takeaway: "خطأ — SQL لغة وصفية (Declarative) تصف النتيجة المطلوبة ويختار الـ DBMS خطة التنفيذ.",
  },
  {
    id: 2,
    q: <>صح أم خطأ: أمر <Ltr accent="#7C3AED">COMMIT</Ltr> يُستخدم للتراجع عن التغييرات وإعادة قاعدة البيانات لحالتها السابقة.</>,
    opts: [
      { k: "أ", t: "صح (✓)" },
      { k: "ب", t: "خطأ (✗)" },
    ],
    correct: 1,
    takeaway: "خطأ — COMMIT يؤكد التغييرات بشكل دائم، بينما ROLLBACK للتراجع.",
  },
  {
    id: 3,
    q: <>صح أم خطأ: أمر <Ltr accent="#7C3AED">TRUNCATE</Ltr> أسرع من أمر <Ltr accent="#7C3AED">DELETE</Ltr> لأنه لا يسجل كل صف محذوف كمعاملة مستقلة.</>,
    opts: [
      { k: "أ", t: "صح (✓)" },
      { k: "ب", t: "خطأ (✗)" },
    ],
    correct: 0,
    takeaway: "صح — TRUNCATE يفرغ الجدول دفعة واحدة كأمر DDL ولذلك فهو أسرع.",
  },
  {
    id: 4,
    q: <>صح أم خطأ: الفهرس (<Ltr accent="#7C3AED">Index</Ltr>) يسرّع البحث والاستعلام، ولكنه قد يبطئ <Ltr accent="#7C3AED">INSERT</Ltr> و <Ltr accent="#7C3AED">UPDATE</Ltr>.</>,
    opts: [
      { k: "أ", t: "صح (✓)" },
      { k: "ب", t: "خطأ (✗)" },
    ],
    correct: 0,
    takeaway: "صح — عند الإضافة أو التعديل يحدث النظام بنية الفهرس أيضاً.",
  },
  {
    id: 5,
    q: <>صح أم خطأ: الاستعلام الفرعي (<Ltr accent="#7C3AED">Subquery</Ltr>) هو استعلام SQL متداخل يُكتب داخل استعلام رئيسي آخر.</>,
    opts: [
      { k: "أ", t: "صح (✓)" },
      { k: "ب", t: "خطأ (✗)" },
    ],
    correct: 0,
    takeaway: "صح — مثل حساب متوسط الرواتب ديناميكياً داخل قوسي الشرط.",
  },
  {
    id: 6,
    q: "من الذي اقترح النموذج العلائقي للبيانات في ورقته البحثية الشهيرة عام 1970؟",
    opts: [
      { k: "أ", t: "دونالد تشامبرلين" },
      { k: "ب", t: "إدغار فرانك كود (Edgar F. Codd)" },
      { k: "ج", t: "بيل جيتس" },
      { k: "د", t: "لاري إليسون" },
    ],
    correct: 1,
    takeaway: "إدغار فرانك كود (1970) وضع الأساس النظري لقواعد البيانات العلائقية.",
  },
  {
    id: 7,
    q: <>أي من إصدارات SQL التالية أضاف مفاهيم الربط (<Ltr accent="#7C3AED">JOIN</Ltr>) والاستعلامات الفرعية (<Ltr accent="#7C3AED">Subqueries</Ltr>) لأول مرة؟</>,
    opts: [
      { k: "أ", t: "SQL-86" },
      { k: "ب", t: "SQL-92" },
      { k: "ج", t: "SQL:2003" },
      { k: "د", t: "SQL:2016" },
    ],
    correct: 1,
    takeaway: "SQL-92 أضاف JOIN و Subqueries، و 2003 أضاف XML/Window، و 2016 أضاف JSON.",
  },
  {
    id: 8,
    q: <>أي إصدار من معايير SQL أضاف دعم استعلامات الرسوم البيانية (<Ltr accent="#7C3AED">Property Graph Queries</Ltr>)؟</>,
    opts: [
      { k: "أ", t: "SQL:1999" },
      { k: "ب", t: "SQL:2003" },
      { k: "ج", t: "SQL:2016" },
      { k: "د", t: "SQL:2023" },
    ],
    correct: 3,
    takeaway: "SQL:2023 هو أحدث المعايير ودمج استعلامات الرسوم البيانية.",
  },
  {
    id: 9,
    q: <>ما هو العيب الرئيسي المذكور للغة SQL مقارنة بأنظمة <Ltr accent="#7C3AED">NoSQL</Ltr>؟</>,
    opts: [
      { k: "أ", t: "صعوبة تعلمها" },
      { k: "ب", t: "عدم دعمها للمعاملات" },
      { k: "ج", t: "صعوبة التوسع الأفقي في البيانات الضخمة" },
      { k: "د", t: "عدم قدرتها على العمل مع الجداول" },
    ],
    correct: 2,
    takeaway: "صعوبة التوسع الأفقي (Horizontal Scaling) والبيانات غير الهيكلية.",
  },
  {
    id: 10,
    q: <>نظام إدارة قواعد البيانات المشهور كونه مفتوح المصدر وتستخدمه منصات ويب كبرى مثل <Ltr accent="#7C3AED">Facebook</Ltr> هو:</>,
    opts: [
      { k: "أ", t: "Oracle" },
      { k: "ب", t: "MySQL" },
      { k: "ج", t: "MS SQL Server" },
      { k: "د", t: "SQLite" },
    ],
    correct: 1,
    takeaway: "MySQL مفتوح المصدر وشائع للويب؛ SQLite للهواتف؛ Oracle للبنوك والمؤسسات الكبرى.",
  },
  {
    id: 11,
    q: <>خاصية النزاهة الكيانية (<Ltr accent="#7C3AED">Entity Integrity</Ltr>) تضمن:</>,
    opts: [
      { k: "أ", t: "صحة العلاقات بين الجداول" },
      { k: "ب", t: "فرادة السجلات وعدم تكرار المفتاح الأساسي أو كونه خالياً" },
      { k: "ج", t: "استخدام XML" },
      { k: "د", t: "تشفير الشبكة" },
    ],
    correct: 1,
    takeaway: "النزاهة الكيانية للـ PK، بينما صحة الروابط بين الجداول للنزاهة الإشارية.",
  },
  {
    id: 12,
    q: <>العملية المنهجية التي تهدف إلى تقليل تكرار البيانات وحل شذوذ التحديث (<Ltr accent="#7C3AED">Update Anomaly</Ltr>) تُسمى:</>,
    opts: [
      { k: "أ", t: "التطبيع (Normalization)" },
      { k: "ب", t: "الفهرسة (Indexing)" },
      { k: "ج", t: "التجميد (Freezing)" },
      { k: "د", t: "الربط (Joining)" },
    ],
    correct: 0,
    takeaway: "التطبيع يمنع التكرار ويحمي من شذوذ التحديث، وعكسه Denormalization.",
  },
  {
    id: 13,
    q: <>تطبيق عملي DCL: ما أمر منح <Ltr accent="#0284C7">'user_sales'</Ltr> صلاحية قراءة جدول <Ltr accent="#059669">Customers</Ltr> فقط، وما أمر سحبها لاحقاً؟</>,
    opts: [
      { k: "أ", t: "GRANT SELECT ON Customers TO 'user_sales';  |  REVOKE SELECT ON Customers FROM 'user_sales';" },
      { k: "ب", t: "ALLOW READ Customers TO 'user_sales';  |  DENY READ Customers FROM 'user_sales';" },
    ],
    correct: 0,
    takeaway: "ينتمي GRANT و REVOKE إلى لغة التحكم بالبيانات DCL.",
  },
  {
    id: 14,
    q: <>تطبيق عملي Subquery: عرض أسماء الموظفين ورواتبهم من <Ltr accent="#0284C7">employees</Ltr> الأعلى من متوسط الرواتب:</>,
    opts: [
      { k: "أ", t: "SELECT name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees);" },
      { k: "ب", t: "SELECT name, salary FROM employees WHERE salary > AVG(salary);" },
    ],
    correct: 0,
    takeaway: "لا يمكن وضع AVG مباشرة في WHERE دون استعلام فرعي (Subquery) بين قوسين.",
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
        sceneNum={14}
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

const Scene14QuizBank = ({ cfg }) => {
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
          badge="بنك الأسئلة التفاعلي · الفصل الثاني"
          title="14 سؤالاً متدرجاً في لغة SQL وإصداراتها"
          subtitle="المفاهيم الوصفية، إصدارات SQL 86–2023، DCL/TCL، والاستعلامات الفرعية."
        />
        <UniversalChrome
          mood="quiz_challenge"
          lessonLabel={LESSON_LABEL}
          sectionTitle="بنك الأسئلة التفاعلي (14 سؤالاً)"
          footerLabel={FOOTER_LABEL}
          sceneNum={14}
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
// ROOT COMPOSITION (13 SCENES + 14-QUESTION QUIZ BANK)
// =========================================================================
export const DbVideo02Light = () => {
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
  const qz = sc.quiz || { from: 3120, duration: 1200, introFrames: 120, cdFrames: 96 };

  return (
    <AbsoluteFill style={{ backgroundColor: LIGHT_THEME.baseBg }}>
      <Sequence from={s1.from} durationInFrames={s1.duration}>
        <Scene01SqlIntro from={s1.from} duration={s1.duration} />
      </Sequence>
      <Sequence from={s2.from} durationInFrames={s2.duration}>
        <Scene02CoddIntegrity from={s2.from} duration={s2.duration} />
      </Sequence>
      <Sequence from={s3.from} durationInFrames={s3.duration}>
        <Scene03StandardsTimeline from={s3.from} duration={s3.duration} />
      </Sequence>
      <Sequence from={s4.from} durationInFrames={s4.duration}>
        <Scene04FiveGoals from={s4.from} duration={s4.duration} />
      </Sequence>
      <Sequence from={s5.from} durationInFrames={s5.duration}>
        <Scene05SqlCategories from={s5.from} duration={s5.duration} />
      </Sequence>
      <Sequence from={s6.from} durationInFrames={s6.duration}>
        <Scene06DclTclLive from={s6.from} duration={s6.duration} />
      </Sequence>
      <Sequence from={s7.from} durationInFrames={s7.duration}>
        <Scene07KeysNormalization from={s7.from} duration={s7.duration} />
      </Sequence>
      <Sequence from={s8.from} durationInFrames={s8.duration}>
        <Scene08SubqueryJoins from={s8.from} duration={s8.duration} />
      </Sequence>
      <Sequence from={s9.from} durationInFrames={s9.duration}>
        <Scene09PerfSecurity from={s9.from} duration={s9.duration} />
      </Sequence>
      <Sequence from={s10.from} durationInFrames={s10.duration}>
        <Scene10AggVsWindow from={s10.from} duration={s10.duration} />
      </Sequence>
      <Sequence from={s11.from} durationInFrames={s11.duration}>
        <Scene11Top5Dbms from={s11.from} duration={s11.duration} />
      </Sequence>
      <Sequence from={s12.from} durationInFrames={s12.duration}>
        <Scene12ProsCons from={s12.from} duration={s12.duration} />
      </Sequence>
      <Sequence from={s13.from} durationInFrames={s13.duration}>
        <Scene13Summary from={s13.from} duration={s13.duration} />
      </Sequence>
      <Sequence from={qz.from} durationInFrames={qz.duration}>
        <Scene14QuizBank cfg={qz} />
      </Sequence>
    </AbsoluteFill>
  );
};
