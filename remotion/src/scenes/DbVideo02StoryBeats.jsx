import React from "react";
import {
  AnimatedSticker,
  BeatLayer,
  CalmBadge,
  FONT_AR,
  FONT_MONO,
  LIGHT_THEME,
  Ltr,
  RichCodeVisualBeat,
  RichCompareDemoBeat,
  RichMiniTableBeat,
  RichSidePanelBeat,
  RichStepFlowBeat,
  RichStoryGridBeat,
  SurfaceCard,
  getBeatState,
} from "../lib";

// =========================================================================
// SCENE 01 STORY BEATS (Intro, Relational SQL Preview, Code vs Loop, Optimizer)
// =========================================================================

export const Scene01WelcomeBeat = ({ frame, fps, endSec = 11.45 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="graduation_cap"
    headerTitle="أهلاً بكم في الفيديو الثاني · الفصل الثاني!"
    headerSub="مقدمة شاملة إلى لغة الاستعلام المهيكلة SQL وأسئلة البنك"
    accent="#4F46E5"
    bg="#EEF2FF"
    tiles={[
      {
        sticker: "books",
        title: "مراجعة شاملة 100%",
        sub: "كل تفاصيل الفصل الثاني",
        col: "#4F46E5",
        bg: "#EEF2FF",
        enterSec: 0.4,
      },
      {
        sticker: "optical_disk",
        title: "قواعد علائقية",
        sub: "جداول ومفاتيح ونزاهة",
        col: "#0284C7",
        bg: "#E0F2FE",
        enterSec: 0.9,
      },
      {
        sticker: "laptop",
        title: "لغة SQL القياسية",
        sub: "DDL · DML · DCL · TCL",
        col: "#059669",
        bg: "#ECFDF5",
        enterSec: 1.4,
      },
    ]}
    footerIcon="target"
    footerText="الأهم في بنك الأسئلة: تصنيف SQL وإصداراتها من 1986 إلى 2023"
  />
);

export const Scene01RelationalTeaseBeat = ({ frame, fps, startSec = 11.27, endSec = 23.45 }) => (
  <>
    <RichMiniTableBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={18.64}
      title="التعامل مع الجداول العلائقية بلغة SQL القياسية"
      badge="Relational SQL"
      accent="#0284C7"
      sticker="bar_chart"
      dir="ltr"
      headers={["Customer_ID (PK)", "Name", "City"]}
      activeColIdx={2}
      rows={[
        { cells: ["101", "أحمد علي", "Cairo"], enterSec: startSec + 0.1, bg: "#E0F2FE", accent: "#0284C7" },
        { cells: ["102", "سارة حسن", "Alex"], enterSec: startSec + 0.6, bg: "#F0F9FF" },
        { cells: ["103", "عمر طارق", "Cairo"], enterSec: startSec + 1.1, bg: "#E0F2FE", accent: "#0284C7" },
      ]}
      note={
        <>
          <Ltr accent="#0284C7">SELECT Name FROM Customers WHERE City = 'Cairo';</Ltr> — تصف النتيجة فقط!
        </>
      }
    />
    <RichStoryGridBeat
      frame={frame}
      fps={fps}
      startSec={18.34}
      endSec={endSec}
      headerSticker="lightbulb"
      headerTitle="تنبيه بنك الأسئلة المتكرر: ما تصنيف لغة SQL؟"
      headerSub="ركز جيداً على الفرق بين الوصفية والإجرائية"
      accent="#D97706"
      bg="#FEF3C7"
      tiles={[
        {
          sticker: "check_mark",
          title: "لغة وصفية (Declarative)",
          sub: "تحدد النتيجة المطلوبة فقط",
          col: "#059669",
          bg: "#ECFDF5",
          enterSec: 18.4,
        },
        {
          sticker: "cross_mark",
          title: "ليست إجرائية (Procedural)",
          sub: "مثل C++ و Java و Python",
          col: "#DC2626",
          bg: "#FEE2E2",
          enterSec: 18.85,
        },
      ]}
      footerIcon="fire"
      footerText="سؤال صح وخطأ ثابت في الاختبار: SQL لغة وصفية لا إجرائية!"
    />
  </>
);

export const Scene01DeclarativeSideBeat = ({ frame, fps, startSec = 23.4, endSec = 26.08 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="question_mark"
    secondSticker="laptop"
    title="مقارنة التصنيف"
    accent="#DC2626"
    bg="#FFE4E6"
    pills={[
      { label: "SQL ≠ لغة إجرائية", col: "#DC2626", bg: "#FFFFFF", enterSec: startSec },
      { label: "لا حلقات for/while يدوياً", col: "#B45309", bg: "#FEF3C7", enterSec: startSec + 0.4 },
    ]}
  />
);

export const Scene01CodeVsLoopBeat = ({ frame, fps, startSec = 23.22, endSec = 38.82 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 14, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  return (
    <BeatLayer
      state={wrap}
      style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}
    >
      <SurfaceCard borderAccent="#4F46E555" bg="#EEF2FF" padding="11px 13px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: "#312E81" }}>
            مثال عملي: الفرق في أسلوب كتابة الاستعلام
          </span>
          <AnimatedSticker name="zap" size={32} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
          <div dir="ltr" style={{ background: "#0F172A", border: "1.5px solid #059669", borderRadius: 12, padding: "9px 10px" }}>
            <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11.8, fontWeight: 900, color: "#34D399", marginBottom: 4 }}>
              ✓ أسلوب SQL الوصفي (سطر واحد)
            </div>
            <pre style={{ margin: 0, fontFamily: FONT_MONO, fontSize: 11.2, lineHeight: 1.45, color: "#F8FAFC", whiteSpace: "pre-wrap" }}>
              {"SELECT name FROM Students\nWHERE gpa >= 3.5;"}
            </pre>
          </div>
          <div dir="ltr" style={{ background: "#1E293B", border: "1.5px solid #DC2626", borderRadius: 12, padding: "9px 10px" }}>
            <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11.8, fontWeight: 900, color: "#FCA5A5", marginBottom: 4 }}>
              ✗ الأسلوب الإجرائي (خطوات يدوية)
            </div>
            <pre style={{ margin: 0, fontFamily: FONT_MONO, fontSize: 11, lineHeight: 1.45, color: "#CBD5E1", whiteSpace: "pre-wrap" }}>
              {"for s in students:\n  if s.gpa >= 3.5: out.add(s)"}
            </pre>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene01OptimizerFooterBeat = ({ frame, fps, startSec = 38.55, endSec = 45.2 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  const steps = [
    { title: "1. استعلام SQL", sub: "تصف النتيجة فقط", col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec },
    { title: "2. محسن الاستعلام", sub: "أفضل خوارزمية", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 0.35 },
    { title: "3. الفهرس الأنسب", sub: "وصول فوري", col: "#D97706", bg: "#FEF3C7", enterSec: startSec + 0.7 },
    { title: "4. النتيجة النهائية", sub: "بدون حلقات يدوية", col: "#059669", bg: "#D1FAE5", enterSec: startSec + 1.05 },
  ];

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard bg="#ECFDF5" borderAccent="#059669" padding="7px 10px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 5 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 12.2, fontWeight: 900, color: "#065F46" }}>
            كيف ينفذ الـ <Ltr accent="#059669">DBMS</Ltr> استعلامك الوصفي تلقائياً؟
          </span>
          <AnimatedSticker name="sparkles" size={22} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6 }}>
          {steps.map((s) => {
            const st = getBeatState(frame, fps, s.enterSec, endSec, { enterDistance: 8, exitFrames: 7 });
            if (!st.visible) return null;
            return (
              <BeatLayer key={s.title} state={st}>
                <div style={{ background: s.bg, border: `1.5px solid ${s.col}55`, borderRadius: 8, padding: "5px 6px", textAlign: "center" }}>
                  <div style={{ fontFamily: FONT_AR, fontSize: 10.6, fontWeight: 900, color: s.col, lineHeight: 1.25 }}>{s.title}</div>
                  <div style={{ fontFamily: FONT_AR, fontSize: 9.8, fontWeight: 700, color: LIGHT_THEME.textSecondary, marginTop: 1.5, lineHeight: 1.2 }}>{s.sub}</div>
                </div>
              </BeatLayer>
            );
          })}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 02 STORY BEATS (Edgar Codd 1970, Relational Table Anatomy, Integrity)
// =========================================================================

export const Scene02CoddIntroBeat = ({ frame, fps, endSec = 8.62 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="graduation_cap"
    headerTitle="الأساس العلمي: النموذج العلائقي (Relational Model)"
    headerSub="اقترحه العالم إدغار فرانك كود في ورقته البحثية الشهيرة عام 1970"
    accent="#0284C7"
    bg="#E0F2FE"
    tiles={[
      {
        sticker: "books",
        title: "ورقة Codd · 1970",
        sub: "الميلاد النظري لقواعد البيانات",
        col: "#4F46E5",
        bg: "#EEF2FF",
        enterSec: 0.4,
      },
      {
        sticker: "bar_chart",
        title: "الجداول أساس كل شيء",
        sub: "صفوف وأعمدة وعلاقات",
        col: "#0284C7",
        bg: "#E0F2FE",
        enterSec: 1.0,
      },
      {
        sticker: "locked",
        title: "3 قواعد نزاهة ذهبية",
        sub: "كيانية · إشارية · مجالية",
        col: "#059669",
        bg: "#ECFDF5",
        enterSec: 1.6,
      },
    ]}
    footerIcon="lightbulb"
    footerText="كل أوامر SQL مبنية على النموذج العلائقي لإدغار كود!"
  />
);

export const Scene02TableAnatomyBeat = ({ frame, fps, startSec = 8.4, endSec = 29.44 }) => {
  const isCols = frame >= Math.round(15.8 * fps) && frame < Math.round(19.1 * fps);
  const isRows = frame >= Math.round(19.1 * fps) && frame < Math.round(22.5 * fps);
  const isIntegrityIntro = frame >= Math.round(22.5 * fps);

  const badge = isIntegrityIntro
    ? "تمهيد: 3 قواعد نزاهة ذهبية"
    : isRows
      ? "الصفوف = السجلات (Tuples)"
      : isCols
        ? "الأعمدة = الصفات (Attributes)"
        : "الجدول = الكينونة (Entity)";

  const note = isIntegrityIntro
    ? "لضمان سلامة البيانات واتساقها: الكيانية + الإشارية + المجالية"
    : isRows
      ? "كل صف (Tuple) يمثل واقعة أو سجل عميل فردي مستقل"
      : isCols
        ? "كل عمود يمثل صفة أو حقلاً ثابتاً لبيانات الكينونة"
        : "في النموذج العلائقي: كل جدول يمثل كينونة مستقلة (Customers)";

  return (
    <RichMiniTableBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      title="تشريح الجدول العلائقي: جدول العملاء Customers"
      badge={badge}
      accent={isIntegrityIntro ? "#059669" : isRows ? "#7C3AED" : isCols ? "#0284C7" : "#4F46E5"}
      sticker={isIntegrityIntro ? "locked" : "bar_chart"}
      dir="ltr"
      headers={["Customer_ID (PK)", "Full_Name", "Email", "Credit_Limit"]}
      activeColIdx={isCols ? 1 : -1}
      activeRowIdx={isRows ? 1 : -1}
      rows={[
        { cells: ["101", "نور محمود", "noor@mail.com", "5000"], enterSec: startSec + 0.1, bg: "#EEF2FF" },
        { cells: ["102", "كريم عادل", "karim@mail.com", "7500"], enterSec: startSec + 0.6, bg: "#E0F2FE", accent: "#7C3AED" },
        { cells: ["103", "هبة سامي", "heba@mail.com", "6200"], enterSec: startSec + 1.1, bg: "#ECFDF5" },
      ]}
      note={note}
    />
  );
};

export const Scene02RuleDemoBeat = ({ frame, fps, stage = "entity", startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 14, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  if (stage === "entity") {
    return (
      <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
        <SurfaceCard borderAccent="#4F46E5" bg="#EEF2FF" padding="11px 14px" style={{ direction: "rtl" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: "#312E81" }}>
              مثال النزاهة الكيانية (<Ltr accent="#4F46E5">PK</Ltr>): فرادة السجل ومنع <Ltr accent="#DC2626">NULL</Ltr>
            </span>
            <AnimatedSticker name="locked" size={32} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          </div>
          <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, fontFamily: FONT_MONO, fontSize: 12 }}>
            <div style={{ background: "#ECFDF5", border: "1.5px solid #059669", borderRadius: 10, padding: "8px", textAlign: "center" }}>
              <div style={{ fontWeight: 900, color: "#065F46" }}>ID = 101</div>
              <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11.5, fontWeight: 800, color: "#059669", marginTop: 2 }}>✓ مقبول (فريد)</div>
            </div>
            <div style={{ background: "#FFE4E6", border: "1.5px solid #DC2626", borderRadius: 10, padding: "8px", textAlign: "center" }}>
              <div style={{ fontWeight: 900, color: "#991B1B" }}>ID = 101</div>
              <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11.5, fontWeight: 800, color: "#DC2626", marginTop: 2 }}>✗ مرفوض (مكرر)</div>
            </div>
            <div style={{ background: "#FEE2E2", border: "1.5px solid #DC2626", borderRadius: 10, padding: "8px", textAlign: "center" }}>
              <div style={{ fontWeight: 900, color: "#991B1B" }}>ID = NULL</div>
              <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11.5, fontWeight: 800, color: "#DC2626", marginTop: 2 }}>✗ مرفوض (فارغ)</div>
            </div>
          </div>
        </SurfaceCard>
      </BeatLayer>
    );
  }

  if (stage === "ref") {
    return (
      <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
        <SurfaceCard borderAccent="#0284C7" bg="#E0F2FE" padding="11px 14px" style={{ direction: "rtl" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: "#0369A1" }}>
              مثال النزاهة الإشارية (<Ltr accent="#0284C7">FK</Ltr>): حماية الروابط من الحذف اليتيم
            </span>
            <AnimatedSticker name="linked_paperclips" size={32} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, fontFamily: FONT_AR }}>
            <div style={{ background: "#FFFFFF", border: "1.5px solid #0284C7", borderRadius: 10, padding: "8px 10px", textAlign: "center" }}>
              <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 900, color: "#DC2626" }}>DELETE Customer 101</div>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#991B1B", marginTop: 3 }}>✗ مرفوض! العميل مرتبط بطلب #502</div>
            </div>
            <div style={{ background: "#ECFDF5", border: "1.5px solid #059669", borderRadius: 10, padding: "8px 10px", textAlign: "center" }}>
              <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 900, color: "#059669" }}>FK Integrity Guard</div>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#065F46", marginTop: 3 }}>✓ يمنع بقاء سجلات يتيمة في Orders</div>
            </div>
          </div>
        </SurfaceCard>
      </BeatLayer>
    );
  }

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#059669" bg="#ECFDF5" padding="11px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: "#065F46" }}>
            مثال النزاهة المجالية (<Ltr accent="#059669">Domain</Ltr>): تقييد نوع ونطاق القيم
          </span>
          <AnimatedSticker name="check_mark" size={32} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, fontFamily: FONT_MONO, fontSize: 12 }}>
          <div style={{ background: "#D1FAE5", border: "1.5px solid #059669", borderRadius: 10, padding: "8px", textAlign: "center" }}>
            <div style={{ fontWeight: 900, color: "#065F46" }}>Age = 22</div>
            <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11.5, fontWeight: 800, color: "#059669", marginTop: 2 }}>✓ عدد صحيح موجب</div>
          </div>
          <div style={{ background: "#FFE4E6", border: "1.5px solid #DC2626", borderRadius: 10, padding: "8px", textAlign: "center" }}>
            <div style={{ fontWeight: 900, color: "#991B1B" }}>Age = -5</div>
            <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11.5, fontWeight: 800, color: "#DC2626", marginTop: 2 }}>✗ خارج النطاق</div>
          </div>
          <div style={{ background: "#FEF3C7", border: "1.5px solid #D97706", borderRadius: 10, padding: "8px", textAlign: "center" }}>
            <div style={{ fontWeight: 900, color: "#92400E" }}>Age = 'abc'</div>
            <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11.5, fontWeight: 800, color: "#B45309", marginTop: 2 }}>✗ نوع غير مطابق</div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 03 STORY BEATS (Exam Alert + 8 Historical & Standard Stage Beats)
// =========================================================================

export const Scene03ExamWarningBeat = ({ frame, fps, endSec = 8.22 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="police_light"
    headerTitle="انتبه جيداً! أسئلة مضمونة عن إصدارات SQL في بنك الأسئلة"
    headerSub="احفظ اسم كل معيار والميزة الجديدة التي أضيفت فيه"
    accent="#DC2626"
    bg="#FFE4E6"
    tiles={[
      { sticker: "books", title: "البداية في السبعينيات", sub: <Ltr accent="#4F46E5">IBM System R → Oracle 1979</Ltr>, col: "#4F46E5", bg: "#EEF2FF", enterSec: 0.4 },
      { sticker: "target", title: "معايير ANSI / ISO", sub: "من SQL-86 حتى SQL:2016", col: "#0284C7", bg: "#E0F2FE", enterSec: 1.1 },
      { sticker: "fire", title: "أحدث معيار 2023", sub: "استعلامات الرسوم البيانية", col: "#DC2626", bg: "#FEE2E2", enterSec: 1.8 },
    ]}
    footerIcon="exclamation"
    footerText="ركز: 1992 (JOIN/Subquery) · 1999 (Procedures) · 2003 (XML/Window) · 2016 (JSON) · 2023 (Graph)"
  />
);

export const Scene03MilestoneBeat = ({ frame, fps, stage, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 14, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  if (stage === "ibm") {
    return (
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        title="السبعينيات: ولادة لغة SQL داخل معامل شركة IBM"
        accent="#4F46E5"
        bg="#EEF2FF"
        steps={[
          { sticker: "brain", title: "شامبرلين وبويس", sub: "باحثا شركة IBM", col: "#4F46E5", enterSec: startSec },
          { sticker: "pencil", title: "لغة SEQUEL", sub: "مشروع System R التجريبي", col: "#0284C7", enterSec: startSec + 0.6 },
          { sticker: "sparkles", title: "الاختصار إلى SQL", sub: "بسبب علامة تجارية", col: "#7C3AED", enterSec: startSec + 1.2 },
        ]}
        bottomNote="مشروع System R أثبت عملياً نجاح النموذج العلائقي!"
        bottomSticker="lightbulb"
      />
    );
  }

  if (stage === "oracle") {
    return (
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        left={{
          sticker: "writing_hand",
          title: <Ltr accent="#4F46E5">SEQUEL → SQL</Ltr>,
          body: "اختُصر الاسم إلى SQL بسبب تعارض علامة تجارية مسجلة.",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
        right={{
          sticker: "trophy",
          title: "Oracle · عام 1979",
          body: "أطلقت أول تطبيق تجاري ناجح للغة SQL في الأسواق العالمية!",
          accent: "#D97706",
          bg: "#FEF3C7",
        }}
        bottomNote="من مشروع بحثي في IBM إلى أول منتج تجاري من Oracle عام 1979"
        bottomAccent="#D97706"
        bottomSticker="coin"
      />
    );
  }

  if (stage === "sql86") {
    return (
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        title="SQL-86: أول معيار قياسي من منظمتي ANSI و ISO"
        accent="#0284C7"
        bg="#E0F2FE"
        steps={[
          { sticker: "magnifying_glass", title: "SELECT", sub: "الاستعلام", col: "#0284C7", enterSec: startSec },
          { sticker: "sparkles", title: "INSERT", sub: "الإدراج", col: "#059669", enterSec: startSec + 0.5 },
          { sticker: "pencil", title: "UPDATE", sub: "التحديث", col: "#D97706", enterSec: startSec + 1.0 },
          { sticker: "cross_mark", title: "DELETE", sub: "الحذف", col: "#DC2626", enterSec: startSec + 1.5 },
        ]}
        bottomNote="وضع المعيار القياسي الأول اللبنات الأربع للتعامل مع البيانات"
        bottomSticker="check_mark"
      />
    );
  }

  if (stage === "sql92") {
    return (
      <RichCodeVisualBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        title="إضافة SQL-92 الذهبية: الربط JOIN والاستعلامات الفرعية Subqueries"
        codeText={"SELECT c.name, o.total\nFROM Customers c INNER JOIN Orders o ON c.id = o.cust_id\nWHERE o.total > (SELECT AVG(total) FROM Orders);"}
        outputTitle="سؤال امتحان"
        outputText="SQL-92 أول معيار أضاف JOIN و Subqueries!"
        sticker="linked_paperclips"
        accent="#059669"
      />
    );
  }

  if (stage === "sql1999") {
    return (
      <RichCodeVisualBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        title="معيار SQL:1999 (SQL3): البرمجة الإجرائية داخل القاعدة"
        codeText={"CREATE PROCEDURE GetTopSales(@minTotal INT) AS\nBEGIN\n  SELECT * FROM Orders WHERE total >= @minTotal;\nEND;"}
        outputTitle="ميزة SQL3"
        outputText="Stored Procedures + User-Defined Functions!"
        sticker="gear"
        accent="#7C3AED"
      />
    );
  }

  if (stage === "sql2003") {
    return (
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        left={{
          sticker: "books",
          title: "دعم بيانات XML",
          body: "دمج وتخزين واستعلام ملفات XML المهيكلة داخل جداول SQL.",
          accent: "#D97706",
          bg: "#FEF3C7",
        }}
        right={{
          sticker: "bar_chart",
          title: "الدوال النافذة Window",
          body: "مثل RANK() OVER() لحساب الترتيب والمجاميع دون دمج الصفوف.",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
        bottomNote="SQL:2003 جمع بين XML والدوال التحليلية النافذة!"
        bottomAccent="#D97706"
        bottomSticker="star"
      />
    );
  }

  if (stage === "sql2016") {
    return (
      <RichCodeVisualBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        title="معيار SQL:2016: دعم JSON والبيانات غير المنظمة"
        codeText={"SELECT JSON_VALUE(profile, '$.city') AS city\nFROM Users\nWHERE ISJSON(profile) = 1;"}
        outputTitle="التوسع الحديث"
        outputText="تكامل كامل بين الجداول العلائقية وصيغة JSON!"
        sticker="laptop"
        accent="#0284C7"
      />
    );
  }

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#DC2626" bg="#FFE4E6" padding="9px 13px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: "#991B1B" }}>
            أحدث معيار <Ltr accent="#DC2626">SQL:2023</Ltr>: استعلامات الرسوم البيانية (<Ltr accent="#DC2626">Property Graph</Ltr>)
          </span>
          <AnimatedSticker name="trophy" size={30} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <svg viewBox="0 0 340 66" style={{ width: 290, height: 58, flexShrink: 0, direction: "ltr" }}>
            <circle cx="52" cy="33" r="24" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.4" />
            <text x="52" y="37" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="11" fontWeight="900" fill="#312E81">User</text>
            <line x1="76" y1="33" x2="144" y2="33" stroke="#DC2626" strokeWidth="2.6" />
            <polygon points="140,28 150,33 140,38" fill="#DC2626" />
            <rect x="86" y="10" width="54" height="17" rx="6" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.4" />
            <text x="113" y="22" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="9.5" fontWeight="900" fill="#DC2626">BOUGHT</text>
            <circle cx="174" cy="33" r="24" fill="#ECFDF5" stroke="#059669" strokeWidth="2.4" />
            <text x="174" y="37" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="10.5" fontWeight="900" fill="#065F46">Item</text>
            <line x1="198" y1="33" x2="262" y2="33" stroke="#0284C7" strokeWidth="2.6" />
            <polygon points="258,28 268,33 258,38" fill="#0284C7" />
            <rect x="206" y="10" width="50" height="17" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.4" />
            <text x="231" y="22" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="9.5" fontWeight="900" fill="#0369A1">IN_CAT</text>
            <circle cx="292" cy="33" r="24" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.4" />
            <text x="292" y="37" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="10" fontWeight="900" fill="#92400E">Graph</text>
          </svg>
          <div dir="ltr" style={{ flex: 1, background: "#0F172A", borderRadius: 10, padding: "7px 9px", fontFamily: FONT_MONO, fontSize: 10.8, color: "#F8FAFC" }}>
            <div style={{ color: "#34D399", fontWeight: 900 }}>GRAPH_TABLE (ShopGraph</div>
            <div>{"  MATCH (u)-[e:BOUGHT]->(i))"}</div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 04 STORY BEATS (World Apps, Live Goal Previews, Bank Transfer)
// =========================================================================

export const Scene04AppsShowcaseBeat = ({ frame, fps, endSec = 13.26 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="rocket"
    headerTitle="أين تعمل لغة SQL في الواقع اليومي؟"
    headerSub="من الأنظمة البنكية الكبرى حتى تطبيقات هاتفك"
    accent="#059669"
    bg="#ECFDF5"
    tiles={[
      { sticker: "coin", title: "المصارف والبنوك", sub: "تحويلات آمنة بلا أخطاء", col: "#D97706", bg: "#FEF3C7", enterSec: 0.4 },
      { sticker: "package_box", title: "متاجر Amazon", sub: "إدارة ملايين الطلبات", col: "#4F46E5", bg: "#EEF2FF", enterSec: 1.5 },
      { sticker: "bar_chart", title: "أدوات Tableau", sub: "لوحات تحليل البيانات", col: "#0284C7", bg: "#E0F2FE", enterSec: 4.5 },
      { sticker: "laptop", title: "تطبيقات الهواتف", sub: "قاعدة SQLite المدمجة", col: "#059669", bg: "#D1FAE5", enterSec: 6.7 },
    ]}
    footerIcon="target"
    footerText="السبب: لغة SQL تحقق 5 أهداف متكاملة للنظام!"
  />
);

export const Scene04GoalPreviewBeat = ({ frame, fps, stage, startSec, endSec }) => {
  if (stage === "g1") {
    return (
      <RichCodeVisualBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        title="الهدف ١: استرجاع البيانات وتصفيتها وترتيبها"
        codeText={"SELECT Dept, COUNT(*) AS Total\nFROM Orders WHERE Status = 'Paid'\nGROUP BY Dept ORDER BY Total DESC;"}
        outputTitle="النتيجة"
        outputText="Electronics: 1,420 طلب | Books: 890 طلب"
        sticker="magnifying_glass"
        accent="#4F46E5"
      />
    );
  }
  if (stage === "g2") {
    return (
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        headerSticker="writing_hand"
        headerTitle="الهدف ٢: معالجة السجلات داخل الجداول (DML)"
        accent="#0284C7"
        bg="#E0F2FE"
        tiles={[
          { sticker: "sparkles", title: "INSERT INTO", sub: "إضافة سجل عميل جديد", col: "#059669", bg: "#ECFDF5", enterSec: startSec },
          { sticker: "pencil", title: "UPDATE ... SET", sub: "تعديل بيانات أو رصيد", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 0.4 },
          { sticker: "cross_mark", title: "DELETE FROM", sub: "حذف سجل منتهٍ", col: "#DC2626", bg: "#FFE4E6", enterSec: startSec + 0.8 },
        ]}
        footerIcon="zap"
        footerText="إضافة · تعديل · حذف السجلات بأوامر واضحة ومباشرة"
      />
    );
  }
  if (stage === "g3") {
    return (
      <RichCodeVisualBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        title="الهدف ٣: بناء وتعديل وحذف هيكلية الجداول (DDL)"
        codeText={"CREATE TABLE Products (ID INT PRIMARY KEY, Price DECIMAL(8,2));\nALTER TABLE Products ADD Stock INT;\nDROP TABLE OldTempProducts;"}
        outputTitle="الهيكل"
        outputText="بناء الجداول والأعمدة وتعديلها وقت الحاجة!"
        sticker="gear"
        accent="#059669"
      />
    );
  }
  return (
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      left={{
        sticker: "check_mark",
        title: "GRANT · منح الصلاحية",
        body: "منح الموظف صلاحية قراءة الجدول المصرح له به فقط.",
        accent: "#059669",
        bg: "#ECFDF5",
      }}
      right={{
        sticker: "stop_sign",
        title: "REVOKE · منع غير المصرح",
        body: "إغلاق الوصول فوراً عن أي مستخدم لحماية البيانات الحساسة.",
        accent: "#DC2626",
        bg: "#FFE4E6",
      }}
      bottomNote="الهدف ٤: التحكم الكامل في الأمان والأذونات"
      bottomAccent="#D97706"
      bottomSticker="locked"
    />
  );
};

export const Scene04BankTransferBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 14, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#7C3AED" bg="#EDE9FE" padding="10px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 7 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: "#5B21B6" }}>
            الهدف ٥: وحدة التحويل المصرفي المتكاملة (<Ltr accent="#7C3AED">COMMIT / ROLLBACK</Ltr>)
          </span>
          <AnimatedSticker name="coin" size={32} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, fontFamily: FONT_AR, textAlign: "center" }}>
          <div style={{ background: "#FFFFFF", border: "1.5px solid #DC2626", borderRadius: 10, padding: "7px 8px" }}>
            <div style={{ fontSize: 12.5, fontWeight: 900, color: "#DC2626" }}>1. خصم من المرسل</div>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 800, color: "#0F172A" }}>Acc_A -= 1000</div>
          </div>
          <div style={{ background: "#FFFFFF", border: "1.5px solid #0284C7", borderRadius: 10, padding: "7px 8px" }}>
            <div style={{ fontSize: 12.5, fontWeight: 900, color: "#0284C7" }}>2. إيداع للمستقبل</div>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 800, color: "#0F172A" }}>Acc_B += 1000</div>
          </div>
          <div style={{ background: "#ECFDF5", border: "1.5px solid #059669", borderRadius: 10, padding: "7px 8px" }}>
            <div style={{ fontSize: 12.5, fontWeight: 900, color: "#059669" }}>3. كوحدة واحدة</div>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.2, fontWeight: 900, color: "#065F46" }}>COMMIT ✓ / ROLLBACK ↺</div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 05 STORY BEATS (4 SQL Categories: DDL, DML, DCL, TCL + ACID)
// =========================================================================

export const Scene05RolesWheelBeat = ({ frame, fps, endSec = 8.54 }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    title="توزيع الصلاحيات داخل المؤسسة عبر الفئات الأربع للغة SQL"
    accent="#0284C7"
    bg="#E0F2FE"
    steps={[
      { sticker: "gear", title: "DDL · الهيكل", sub: "المهندس المعماري", col: "#4F46E5", enterSec: 0.3 },
      { sticker: "pencil", title: "DML · المحتوى", sub: "تعديل واستعلام الصفوف", col: "#0284C7", enterSec: 1.0 },
      { sticker: "locked", title: "DCL · الأمان", sub: "الصلاحيات و GDPR", col: "#D97706", enterSec: 1.8 },
      { sticker: "check_mark", title: "TCL · المعاملات", sub: "حفظ مبدأ ACID", col: "#059669", enterSec: 2.6 },
    ]}
    bottomNote="كل فئة أوامر تخدم مستوى صلاحية محدداً داخل المؤسسة!"
    bottomSticker="handshake"
  />
);

export const Scene05DdlSideBeat = ({ frame, fps, startSec = 8.55, endSec = 26.25 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="gear"
    secondSticker="zap"
    title="أدوات المهندس المعماري للهيكل"
    accent="#4F46E5"
    bg="#EEF2FF"
    pills={[
      { label: "CREATE · بناء جدول", col: "#4F46E5", bg: "#FFFFFF", enterSec: startSec },
      { label: "ALTER · تعديل عمود", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 1.0 },
      { label: "TRUNCATE ⚡ تفريغ سريع", col: "#DC2626", bg: "#FFE4E6", enterSec: 20.5 },
    ]}
  />
);

export const Scene05DclSideBeat = ({ frame, fps, startSec = 36.7, endSec = 46.32 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="locked"
    secondSticker="check_mark"
    title="الأمان والامتثال (GDPR)"
    accent="#D97706"
    bg="#FEF3C7"
    pills={[
      { label: "GRANT · منح صلاحية", col: "#059669", bg: "#ECFDF5", enterSec: startSec },
      { label: "REVOKE · سحب صلاحية", col: "#DC2626", bg: "#FFE4E6", enterSec: startSec + 1.2 },
    ]}
  />
);

export const Scene05CategoryStageBeat = ({ frame, fps, stage, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 14, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  if (stage === "ddl") {
    return (
      <RichCodeVisualBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        title="DDL: بناء وتعديل وحذف هيكل الجدول (Schema)"
        codeText={"CREATE TABLE Invoices (ID INT, Amount DECIMAL);\nALTER TABLE Invoices ADD Paid BIT;\nTRUNCATE TABLE TempLogs;  -- تفريغ فوري"}
        outputTitle="ملاحظة"
        outputText="أوامر DDL تتعامل مع الهيكل لا الصفوف!"
        sticker="gear"
        accent="#4F46E5"
      />
    );
  }

  if (stage === "truncate") {
    return (
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        left={{
          sticker: "zap",
          title: "TRUNCATE (أمر DDL)",
          body: "يفرغ الجدول دفعة واحدة ولا يسجل كل صف محذوف كمعاملة ← الأسرع!",
          accent: "#059669",
          bg: "#ECFDF5",
        }}
        right={{
          sticker: "hourglass",
          title: "DELETE (أمر DML)",
          body: "يمسح صفاً بصف مع تسجيل كل صف في سجل المعاملات ← أبطأ.",
          accent: "#DC2626",
          bg: "#FFE4E6",
        }}
        bottomNote="نقطة امتحان مؤكدة: TRUNCATE أسرع من DELETE!"
        bottomAccent="#DC2626"
        bottomSticker="fire"
      />
    );
  }

  if (stage === "dml") {
    return (
      <RichMiniTableBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        title="DML: التفاعل المباشر مع صفوف الجدول (المحتوى)"
        badge="SELECT · INSERT · UPDATE · DELETE"
        accent="#0284C7"
        sticker="pencil"
        dir="ltr"
        headers={["Action", "SQL Command", "Target"]}
        activeRowIdx={1}
        rows={[
          { cells: ["استرجاع", "SELECT * FROM Students", "قراءة الصفوف"], enterSec: startSec, bg: "#E0F2FE" },
          { cells: ["إدراج/تعديل", "INSERT / UPDATE", "محتوى السجل"], enterSec: startSec + 0.5, bg: "#ECFDF5", accent: "#059669" },
          { cells: ["حذف صفوف", "DELETE WHERE id=5", "مع إمكانية ROLLBACK"], enterSec: startSec + 1.0, bg: "#FFE4E6" },
        ]}
      />
    );
  }

  if (stage === "dcl") {
    return (
      <RichMiniTableBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        title="DCL: مصفوفة الصلاحيات والامتثال لقوانين الخصوصية (GDPR)"
        badge="GRANT & REVOKE"
        accent="#D97706"
        sticker="locked"
        dir="rtl"
        headers={["المستخدم", "الصلاحية", "حالة الامتثال"]}
        rows={[
          { cells: ["مدير النظام DBA", "GRANT ALL", "✓ تحكم كامل"], enterSec: startSec, bg: "#ECFDF5" },
          { cells: ["فريق المبيعات", "GRANT SELECT", "✓ قراءة العملاء فقط"], enterSec: startSec + 0.5, bg: "#FEF3C7" },
          { cells: ["حساب موقوف", "REVOKE SELECT", "✗ منع الوصول فوراً"], enterSec: startSec + 1.0, bg: "#FFE4E6" },
        ]}
      />
    );
  }

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#059669" bg="#ECFDF5" padding="10px 13px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 7 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: "#065F46" }}>
            TCL: الحفاظ على مبدأ سلامة المعاملات <Ltr accent="#059669">ACID</Ltr>
          </span>
          <AnimatedSticker name="check_mark" size={30} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 7, textAlign: "center" }}>
          {[
            { k: "A · Atomicity", ar: "الكل أو لا شيء", c: "#4F46E5", bg: "#EEF2FF" },
            { k: "C · Consistency", ar: "اتساق الرصيد", c: "#0284C7", bg: "#E0F2FE" },
            { k: "I · Isolation", ar: "عزل العمليات", c: "#D97706", bg: "#FEF3C7" },
            { k: "D · Durability", ar: "ثبات دائم", c: "#059669", bg: "#D1FAE5" },
          ].map((it) => (
            <div key={it.k} style={{ background: it.bg, border: `1.5px solid ${it.c}`, borderRadius: 10, padding: "6px 5px" }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 10.5, fontWeight: 900, color: it.c }}>{it.k}</div>
              <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11, fontWeight: 800, color: LIGHT_THEME.textPrimary, marginTop: 2 }}>{it.ar}</div>
            </div>
          ))}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 06 STORY BEATS (Live DCL & TCL State Simulator)
// =========================================================================

export const Scene06IntroBeat = ({ frame, fps, endSec = 4.32 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    left={{
      sticker: "locked",
      title: "DCL · أوامر الأمان",
      body: "منح صلاحية القراءة GRANT وسحبها لاحقاً بأمر REVOKE.",
      accent: "#0284C7",
      bg: "#E0F2FE",
    }}
    right={{
      sticker: "coin",
      title: "TCL · المعاملات البنكية",
      body: "تأكيد التحويل COMMIT، التراجع ROLLBACK، ونقطة الحفظ SAVEPOINT.",
      accent: "#059669",
      bg: "#ECFDF5",
    }}
    bottomNote="شاهد الكود الحقيقي وسجل التنفيذ المباشر لحظة بلحظة!"
    bottomAccent="#4F46E5"
    bottomSticker="laptop"
  />
);

export const Scene06LiveStateBeat = ({ frame, fps, startSec = 4.15, endSec = 42.5 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 8 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  const stage =
    frame >= Math.round(36.4 * fps)
      ? "savepoint"
      : frame >= Math.round(29.3 * fps)
        ? "rollback"
        : frame >= Math.round(17.9 * fps)
          ? "commit"
          : frame >= Math.round(12.6 * fps)
            ? "revoke"
            : "grant";

  const cfg = {
    grant: {
      col: "#0284C7",
      bg: "#E0F2FE",
      sticker: "check_mark",
      title: (
        <>
          حالة الصلاحيات: <Ltr accent="#0284C7">GRANT SELECT ON Customers TO 'user_sales'</Ltr>
        </>
      ),
      cards: [
        { k: "المستخدم", v: <Ltr accent="#0284C7">'user_sales'</Ltr>, c: "#0284C7" },
        { k: "قراءة Customers", v: "✓ مسموح (READ)", c: "#059669" },
        { k: "حذف / تعديل", v: "✗ ممنوع", c: "#DC2626" },
      ],
    },
    revoke: {
      col: "#DC2626",
      bg: "#FFE4E6",
      sticker: "stop_sign",
      title: (
        <>
          تعديل الأمان: استبدلنا <Ltr accent="#0284C7">GRANT</Ltr> بـ <Ltr accent="#DC2626">REVOKE</Ltr> لسحب الصلاحية
        </>
      ),
      cards: [
        { k: "المستخدم", v: <Ltr accent="#DC2626">'user_sales'</Ltr>, c: "#DC2626" },
        { k: "قراءة Customers", v: "✗ مسحوب (REVOKED)", c: "#DC2626" },
        { k: "النتيجة", v: "حماية كاملة للبيانات", c: "#059669" },
      ],
    },
    commit: {
      col: "#059669",
      bg: "#ECFDF5",
      sticker: "locked",
      title: (
        <>
          التحويل البنكي نجح: تنفيذ <Ltr accent="#059669">COMMIT</Ltr> لحفظ التغيير نهائياً
        </>
      ),
      cards: [
        { k: "حساب المرسل", v: <Ltr accent="#0284C7">5000 → 4000</Ltr>, c: "#0284C7" },
        { k: "حساب المستقبل", v: <Ltr accent="#059669">1000 → 2000</Ltr>, c: "#059669" },
        { k: "الحالة (ACID)", v: "✓ دائم (لا تراجع)", c: "#059669" },
      ],
    },
    rollback: {
      col: "#DC2626",
      bg: "#FFE4E6",
      sticker: "warning",
      title: "حدث خطأ أثناء التحويل! تنفيذ ROLLBACK لاسترجاع الرصيد",
      cards: [
        { k: "حساب المرسل", v: "عادت 5000 ↺", c: "#D97706" },
        { k: "حساب المستقبل", v: "عادت 1000 ↺", c: "#D97706" },
        { k: "سلامة البنك", v: "✓ صفر أرصدة مفقودة", c: "#059669" },
      ],
    },
    savepoint: {
      col: "#D97706",
      bg: "#FEF3C7",
      sticker: "target",
      title: "نقطة الحفظ SAVEPOINT before_fee: تراجع جزئي دون فقدان العمل",
      cards: [
        { k: "الخطوة 1 (محفوظة)", v: "✓ بقيت سليمة", c: "#059669" },
        { k: "نقطة SAVEPOINT", v: "⚑ before_fee", c: "#D97706" },
        { k: "تراجع الخطوة 2", v: "↺ تراجع جزئي فقط", c: "#4F46E5" },
      ],
    },
  }[stage];

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent={cfg.col} bg={cfg.bg} padding="10px 13px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 7 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.2, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{cfg.title}</span>
          <AnimatedSticker key={cfg.sticker} name={cfg.sticker} size={32} delay={wrap.startFrame} exitFrame={endF} exitDuration={6} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, textAlign: "center", fontFamily: FONT_AR }}>
          {cfg.cards.map((c) => (
            <div key={c.k} style={{ background: "#FFFFFF", border: `1.5px solid ${c.c}55`, borderRadius: 10, padding: "7px 8px" }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{c.k}</div>
              <div style={{ fontSize: 12.6, fontWeight: 900, color: c.c, marginTop: 2 }}>{c.v}</div>
            </div>
          ))}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 07 STORY BEATS (2D Matrix, Keys Table, Normalization Split)
// =========================================================================

export const Scene07PillarsIntroBeat = ({ frame, fps, endSec = 10.14 }) => (
  <>
    <RichStepFlowBeat
      frame={frame}
      fps={fps}
      startSec={0.2}
      endSec={4.56}
      title="أربعة محاور سريعة للأساسيات النظرية في الفصل الثاني"
      accent="#0284C7"
      bg="#E0F2FE"
      steps={[
        { sticker: "bar_chart", title: "1. الجداول", sub: "مصفوفات 2D", col: "#4F46E5", enterSec: 0.3 },
        { sticker: "locked", title: "2. المفاتيح", sub: "4 أنواع رئيسية", col: "#0284C7", enterSec: 0.9 },
        { sticker: "linked_paperclips", title: "3. العلاقات", sub: "1:1 · 1:M · M:M", col: "#059669", enterSec: 1.5 },
        { sticker: "sparkles", title: "4. التطبيع", sub: "Normalization", col: "#7C3AED", enterSec: 2.1 },
      ]}
      bottomNote="ابدأ بالمحور الأول: تنظيم البيانات داخل الجداول والمخططات"
      bottomSticker="books"
    />
    <RichMiniTableBeat
      frame={frame}
      fps={fps}
      startSec={4.26}
      endSec={endSec}
      title="أولاً: الجداول والمخططات — مصفوفات ثنائية الأبعاد (صفوف × أعمدة)"
      badge="2D Matrix"
      accent="#4F46E5"
      sticker="bar_chart"
      dir="ltr"
      headers={["Col 1: Emp_ID", "Col 2: Name", "Col 3: Dept"]}
      activeColIdx={0}
      activeRowIdx={1}
      rows={[
        { cells: ["Row 1: 201", "طارق", "IT"], enterSec: 4.35, bg: "#EEF2FF" },
        { cells: ["Row 2: 202", "منى", "Finance"], enterSec: 4.8, bg: "#E0F2FE", accent: "#4F46E5" },
        { cells: ["Row 3: 203", "يوسف", "HR"], enterSec: 5.25, bg: "#ECFDF5" },
      ]}
      note="كل جدول ينظم البيانات في صفوف (Rows) وأعمدة (Columns)!"
    />
  </>
);

export const Scene07KeysOverviewBeat = ({ frame, fps, startSec = 9.96, endSec = 12.66 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    headerSticker="locked"
    headerTitle="ثانياً: المفاتيح بأنواعها الأربعة في قواعد البيانات"
    headerSub="الأساسي · الخارجي · المرشح · المركب"
    accent="#0284C7"
    bg="#E0F2FE"
    tiles={[
      { sticker: "star", title: "Primary Key", sub: "يضمن فرادة السجل", col: "#4F46E5", bg: "#EEF2FF", enterSec: startSec },
      { sticker: "linked_paperclips", title: "Foreign Key", sub: "يربط الجداول معاً", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 0.35 },
      { sticker: "target", title: "Candidate Key", sub: "بدائل للأساسي", col: "#059669", bg: "#ECFDF5", enterSec: startSec + 0.7 },
      { sticker: "books", title: "Composite Key", sub: "أكثر من عمود معاً", col: "#7C3AED", bg: "#EDE9FE", enterSec: startSec + 1.05 },
    ]}
  />
);

export const Scene07PkSideBeat = ({ frame, fps, startSec = 12.6, endSec = 15.1 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="star"
    title="ضمان الفرادة"
    accent="#4F46E5"
    bg="#EEF2FF"
    pills={[
      { label: "لا تكرار للـ PK", col: "#4F46E5", bg: "#FFFFFF", enterSec: startSec },
      { label: "لا يقبل NULL", col: "#DC2626", bg: "#FFE4E6", enterSec: startSec + 0.4 },
    ]}
  />
);

export const Scene07CandidateSideBeat = ({ frame, fps, startSec = 19.3, endSec = 23.35 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="target"
    title="المرشح مقابل المركب"
    accent="#059669"
    bg="#ECFDF5"
    pills={[
      { label: "Email و National_ID مرشحة", col: "#059669", bg: "#FFFFFF", enterSec: startSec },
      { label: "أحدها يصبح PK والباقي بدائل", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 0.5 },
    ]}
  />
);

export const Scene07KeysTableBeat = ({ frame, fps, startSec = 12.45, endSec = 30.06 }) => {
  const stage =
    frame >= Math.round(26.45 * fps)
      ? "rel"
      : frame >= Math.round(23.4 * fps)
        ? "comp"
        : frame >= Math.round(19.15 * fps)
          ? "cand"
          : frame >= Math.round(15.15 * fps)
            ? "fk"
            : "pk";

  const cfg = {
    pk: { col: 0, badge: "1. Primary Key (فريد)", note: "Student_ID يميز كل طالب بشكل فريد ولا يتكرر!" },
    fk: { col: 2, badge: "2. Foreign Key (تحديث/حذف تلقائي)", note: "Dept_ID يربط الطالب بجدول الأقسام (ON UPDATE/DELETE CASCADE)!" },
    cand: { col: 3, badge: "3. Candidate Key (بديل للأساسي)", note: "National_ID فريد أيضاً ويمكن ترشيحه كمفتاح أساسي!" },
    comp: { col: 1, badge: "4. Composite Key (عمودان معاً)", note: "(Student_ID + Course_ID) معاً يشكلان مفتاحاً مركباً فريداً!" },
    rel: { col: -1, badge: "ثالثاً: العلاقات والبيانات الأساسية", note: "البيانات (INT · VARCHAR · DATE · DECIMAL) مرتبطة بعلاقات 1:1 و 1:M و M:M" },
  }[stage];

  return (
    <RichMiniTableBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      title="تطبيق حي للمفاتيح الأربعة: جدول التسجيل (Enrollments)"
      badge={cfg.badge}
      accent="#0284C7"
      sticker="locked"
      dir="ltr"
      headers={["Student_ID (PK)", "Course_ID", "Dept_ID (FK)", "National_ID (Cand)"]}
      activeColIdx={cfg.col}
      rows={[
        { cells: ["S101", "CS201", "D10", "29901..."], enterSec: startSec, bg: "#E0F2FE" },
        { cells: ["S101", "DB302", "D10", "29901..."], enterSec: startSec + 0.4, bg: "#EEF2FF" },
      ]}
      note={cfg.note}
    />
  );
};

export const Scene07NormSideBeat = ({ frame, fps, startSec = 30.05, endSec = 41.22 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="sparkles"
    secondSticker="check_mark"
    title="مراحل التطبيع المتدرجة"
    accent="#059669"
    bg="#ECFDF5"
    pills={[
      { label: "1NF · قيم ذرية بلا تكرار أعمدة", col: "#059669", bg: "#FFFFFF", enterSec: startSec },
      { label: "2NF · تبعية كاملة للمفتاح", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 1.2 },
      { label: "3NF · لا تبعية متعدية", col: "#4F46E5", bg: "#EEF2FF", enterSec: startSec + 2.4 },
    ]}
  />
);

export const Scene07NormTablesBeat = ({ frame, fps, startSec = 29.85, endSec = 41.48 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 14, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#059669" bg="#ECFDF5" padding="10px 13px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 7 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: "#065F46" }}>
            كيف يحل التطبيع (<Ltr accent="#059669">Normalization</Ltr>) التكرار وشذوذ التحديث؟
          </span>
          <AnimatedSticker name="sparkles" size={30} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, fontFamily: FONT_AR }}>
          <div style={{ background: "#FFE4E6", border: "1.5px solid #DC2626", borderRadius: 10, padding: "8px 10px" }}>
            <div style={{ fontSize: 12.2, fontWeight: 900, color: "#991B1B", marginBottom: 4 }}>✗ قبل التطبيع (تكرار وشذوذ)</div>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 10.8, color: "#0F172A" }}>
              <div>101 | Ali | CS | Building_A</div>
              <div>102 | Mona | CS | Building_A</div>
            </div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#DC2626", marginTop: 3 }}>تعديل مبنى القسم يتطلب تعديل كل الصفوف!</div>
          </div>
          <div style={{ background: "#FFFFFF", border: "1.5px solid #059669", borderRadius: 10, padding: "8px 10px" }}>
            <div style={{ fontSize: 12.2, fontWeight: 900, color: "#065F46", marginBottom: 4 }}>✓ بعد التطبيع (جدولان نظيفان)</div>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 10.8, color: "#0F172A" }}>
              <div>Students(ID, Name, Dept_FK)</div>
              <div>Depts(Dept_PK, Building_A)</div>
            </div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#059669", marginTop: 3 }}>تعديل واحد فقط يحافظ على سلامة البيانات!</div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene07DenormSummaryBeat = ({ frame, fps, startSec = 41.18, endSec = 46.8 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    left={{
      sticker: "locked",
      title: "التطبيع · سلامة البيانات",
      body: "تقسيم الجداول يمنع التكرار وشذوذ التحديث والحذف.",
      accent: "#059669",
      bg: "#ECFDF5",
    }}
    right={{
      sticker: "chart_up",
      title: "إلغاء التطبيع · سرعة التقارير",
      body: "دمج مدروس يقلل JOIN لتسريع الاستعلامات التحليلية الثقيلة!",
      accent: "#D97706",
      bg: "#FEF3C7",
    }}
    bottomNote="التوازن الهندسي: تطبيع لحماية الكتابة vs إلغاء تطبيع لتسريع القراءة!"
    bottomAccent="#0284C7"
    bottomSticker="balance_scale"
  />
);

// =========================================================================
// SCENE 08 STORY BEATS (Subquery Execution Trace + JOIN Match + Live Output)
// =========================================================================

export const Scene08PowerIntroBeat = ({ frame, fps, endSec = 6.38 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    left={{
      sticker: "magnifying_glass",
      title: "1. الاستعلام الفرعي (Subquery)",
      body: "استعلام متداخل داخل استعلام رئيسي لحساب شروط ديناميكية.",
      accent: "#4F46E5",
      bg: "#EEF2FF",
    }}
    right={{
      sticker: "linked_paperclips",
      title: "2. الربط بين الجداول (JOIN)",
      body: "دمج صفوف من جدولين بناءً على عمود مشترك مثل Customer_ID.",
      accent: "#0284C7",
      bg: "#E0F2FE",
    }}
    bottomNote="الأدوات المتقدمة التي تمنح لغة SQL قوتها الحقيقية!"
    bottomAccent="#059669"
    bottomSticker="rocket"
  />
);

export const Scene08SubqueryDemoBeat = ({ frame, fps, startSec = 6.2, endSec = 20.7 }) => {
  const showOuter = frame >= Math.round(12.8 * fps);
  return (
    <RichMiniTableBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      title={showOuter ? "الخطوة ٢: الاستعلام الخارجي يعرض من يتجاوزون 13,000" : "الخطوة ١: الاستعلام الفرعي الداخلي يحسب المتوسط أولاً"}
      badge={showOuter ? "AVG = 13,000 ✓" : "Inner Subquery"}
      accent={showOuter ? "#059669" : "#4F46E5"}
      sticker={showOuter ? "check_mark" : "gear"}
      dir="ltr"
      headers={["Emp_Name", "Salary", "salary > AVG(13,000)?"]}
      rows={[
        { cells: ["Sara", "18,000", "✓ مقبول (أعلى من المتوسط)"], enterSec: startSec, bg: "#ECFDF5", accent: "#059669" },
        { cells: ["Omar", "15,000", "✓ مقبول (أعلى من المتوسط)"], enterSec: startSec + 0.5, bg: "#ECFDF5", accent: "#059669" },
        { cells: ["Ali", "10,000", "✗ مستبعد (أقل من 13,000)"], enterSec: startSec + 1.0, bg: "#FFE4E6", textColor: "#991B1B" },
      ]}
      note="الاستعلام الداخلي ينتج القيمة (13,000) ثم يستخدمها الاستعلام الرئيسي كشرط!"
    />
  );
};

export const Scene08JoinRowMatchBeat = ({ frame, fps, startSec = 20.45, endSec = 34.14 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 14, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#0284C7" bg="#F0F9FF" padding="12px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 9 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 14.2, fontWeight: 900, color: "#0369A1" }}>
            آلية عمل <Ltr accent="#0284C7">JOIN</Ltr>: دمج الصفوف عبر عمود مشترك (<Ltr accent="#4F46E5">Customer_ID</Ltr>)
          </span>
          <AnimatedSticker name="linked_paperclips" size={34} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "1fr 64px 1fr", alignItems: "center", gap: 6, fontFamily: FONT_MONO, fontSize: 11.5 }}>
          <div style={{ background: "#FFFFFF", border: "2px solid #4F46E5", borderRadius: 11, padding: "8px 10px" }}>
            <div style={{ fontWeight: 900, color: "#4F46E5", marginBottom: 4 }}>Customers (Left)</div>
            <div style={{ background: "#EEF2FF", padding: "3px 6px", borderRadius: 6, fontWeight: 900, color: "#312E81" }}>ID=1 | سارة</div>
            <div style={{ padding: "3px 6px", color: "#64748B" }}>ID=2 | طارق</div>
          </div>
          <div style={{ textAlign: "center", fontWeight: 900, color: "#059669" }}>
            <div>═══</div>
            <div style={{ fontSize: 10 }}>ON ID</div>
          </div>
          <div style={{ background: "#FFFFFF", border: "2px solid #059669", borderRadius: 11, padding: "8px 10px" }}>
            <div style={{ fontWeight: 900, color: "#059669", marginBottom: 4 }}>Orders (Right)</div>
            <div style={{ background: "#ECFDF5", padding: "3px 6px", borderRadius: 6, fontWeight: 900, color: "#065F46" }}>Cust_ID=1 | #901</div>
            <div style={{ padding: "3px 6px", color: "#64748B" }}>Cust_ID=3 | #902</div>
          </div>
        </div>
        <div style={{ marginTop: 9, background: "#ECFDF5", border: "1.5px solid #059669", borderRadius: 10, padding: "7px 10px", textAlign: "center", fontFamily: FONT_AR, fontSize: 12.8, fontWeight: 900, color: "#065F46" }}>
          النتيجة المدمجة: (ID=1 · سارة · طلب #901) — وللربط 4 أنواع مختلفة!
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene08JoinSideBeat = ({ frame, fps, mode = "inner", startSec, endSec }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker={mode === "inner" ? "target" : "linked_paperclips"}
    title={mode === "inner" ? "الأنواع الأربعة للربط" : "تغطية شاملة"}
    accent={mode === "inner" ? "#4F46E5" : "#059669"}
    bg={mode === "inner" ? "#EEF2FF" : "#ECFDF5"}
    pills={
      mode === "inner"
        ? [
            { label: "INNER: المتطابق فقط", col: "#4F46E5", bg: "#FFFFFF", enterSec: startSec },
            { label: "القادم: LEFT / RIGHT / FULL", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 0.5 },
          ]
        : [
            { label: "RIGHT: كل الأيمن + المتطابق", col: "#059669", bg: "#FFFFFF", enterSec: startSec },
          ]
    }
  />
);

export const Scene08JoinResultStripBeat = ({ frame, fps, startSec = 33.9, endSec = 53.2 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  const stage =
    frame >= Math.round(45.9 * fps)
      ? "full"
      : frame >= Math.round(44.16 * fps)
        ? "right"
        : frame >= Math.round(38.42 * fps)
          ? "left"
          : "inner";

  const info = {
    inner: {
      col: "#4F46E5",
      bg: "#EEF2FF",
      title: "نتيجة INNER JOIN: يرجع الصفوف المتطابقة في الجدولين فقط",
      rows: ["1 | سارة | طلب #901 ✓ (متطابق في الجدولين)"],
    },
    left: {
      col: "#0284C7",
      bg: "#E0F2FE",
      title: "نتيجة LEFT JOIN: كل صفوف الأيسر (Customers) + المتطابق",
      rows: ["1 | سارة | #901 ✓", "2 | طارق | NULL (لا يملك طلبات في الأيمن)"],
    },
    right: {
      col: "#059669",
      bg: "#ECFDF5",
      title: "نتيجة RIGHT JOIN: عكس الأيسر — كل صفوف الأيمن (Orders)",
      rows: ["1 | سارة | #901 ✓", "3 | NULL | #902 (طلب بلا عميل مطابق في الأيسر)"],
    },
    full: {
      col: "#7C3AED",
      bg: "#EDE9FE",
      title: "نتيجة FULL JOIN: جميع الصفوف مع وضع NULL عند غياب التطابق",
      rows: ["1 | سارة | #901 ✓", "2 | طارق | NULL", "3 | NULL | #902"],
    },
  }[stage];

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent={info.col} bg={info.bg} padding="9px 13px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{info.title}</span>
          <AnimatedSticker name="bar_chart" size={28} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div dir="ltr" style={{ display: "flex", flexDirection: "column", gap: 4, fontFamily: FONT_MONO, fontSize: 11.2 }}>
          {info.rows.map((r) => (
            <div
              key={r}
              style={{
                background: "#FFFFFF",
                border: `1.5px solid ${r.includes("NULL") ? "#DC2626" : info.col}66`,
                color: r.includes("NULL") ? "#991B1B" : "#0F172A",
                borderRadius: 8,
                padding: "4px 9px",
                fontWeight: 800,
              }}
            >
              {r}
            </div>
          ))}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 09 STORY BEATS (Indexes, Views Security Masking, Stored Procedures)
// =========================================================================

export const Scene09IntroBeat = ({ frame, fps, endSec = 4.82 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="zap"
    headerTitle="ثلاث آليات متقدمة لتسريع الأداء وحماية البيانات"
    headerSub="الفهارس · المشاهدات الافتراضية · الإجراءات المخزنة"
    accent="#0284C7"
    bg="#E0F2FE"
    tiles={[
      { sticker: "magnifying_glass", title: "1. الفهارس Indexes", sub: "تسريع القراءة والبحث", col: "#D97706", bg: "#FEF3C7", enterSec: 0.3 },
      { sticker: "eyes", title: "2. المشاهدات Views", sub: "جداول افتراضية آمنة", col: "#0284C7", bg: "#E0F2FE", enterSec: 1.0 },
      { sticker: "gear", title: "3. الإجراءات المخزنة", sub: "تقليل ضغط الشبكة", col: "#059669", bg: "#ECFDF5", enterSec: 1.7 },
    ]}
  />
);

export const Scene09IndexVisualBeat = ({ frame, fps, startSec = 4.65, endSec = 26.34 }) => {
  const wrap = getBeatState(frame, fps, startSec, 12.52, { enterDistance: 14, exitFrames: 9 });
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  return (
    <>
      {wrap.visible && (
        <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
          <SurfaceCard borderAccent="#D97706" bg="#FEF3C7" padding="12px 14px" style={{ direction: "rtl" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 9 }}>
              <span style={{ fontFamily: FONT_AR, fontSize: 14.5, fontWeight: 900, color: "#92400E" }}>
                مثل فهرس الكتاب: الوصول للمعلومة في ثوانٍ دون فحص كل صفحة!
              </span>
              <AnimatedSticker name="magnifying_glass" size={36} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontFamily: FONT_AR }}>
              <div style={{ background: "#FFE4E6", border: "1.5px solid #DC2626", borderRadius: 11, padding: "10px" }}>
                <div style={{ fontSize: 13.2, fontWeight: 900, color: "#DC2626" }}>بدون فهرس (Full Table Scan)</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#0F172A", marginTop: 3 }}>يفحص 1,000,000 صف واحداً تلو الآخر 🐢</div>
              </div>
              <div style={{ background: "#ECFDF5", border: "1.5px solid #059669", borderRadius: 11, padding: "10px" }}>
                <div style={{ fontSize: 13.2, fontWeight: 900, color: "#059669" }}>مع الفهرس (B-Tree Lookup)</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#0F172A", marginTop: 3 }}>قفز مباشر إلى الصف المطلوب في 3 خطوات ⚡</div>
              </div>
            </div>
          </SurfaceCard>
        </BeatLayer>
      )}
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={12.22}
        endSec={21.74}
        left={{
          sticker: "books",
          title: "عنقودي (Clustered)",
          body: "يرتب صفوف الجدول فعلياً على القرص (فهرس واحد فقط للجدول).",
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
        right={{
          sticker: "linked_paperclips",
          title: "غير عنقودي (Non-Clustered)",
          body: "نسخة منفصلة مرتبة تحتوي مؤشرات (Pointers) للبيانات الأصلية.",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
        bottomNote="مقارنة مهمة: Clustered يرتب البيانات فعلياً vs Non-Clustered نسخة مؤشرات"
        bottomAccent="#4F46E5"
        bottomSticker="magnifying_glass"
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={21.44}
        endSec={endSec}
        left={{
          sticker: "rocket",
          title: "SELECT · البحث والقراءة",
          body: "سريع جداً بفضل الفهرس دون فحص ملايين الصفوف.",
          accent: "#059669",
          bg: "#ECFDF5",
        }}
        right={{
          sticker: "hourglass",
          title: "INSERT / UPDATE · الكتابة",
          body: "قد تصبح أبطأ لأن النظام يحدث بنية الفهرس مع كل تعديل!",
          accent: "#DC2626",
          bg: "#FFE4E6",
        }}
        bottomNote="سؤال بنك أسئلة متكرر: الفهرس يسرّع القراءة ولكنه يبطئ الإدخال والتحديث!"
        bottomAccent="#DC2626"
        bottomSticker="warning"
      />
    </>
  );
};

export const Scene09ViewSecurityBeat = ({ frame, fps, startSec = 26.1, endSec = 37.5 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    left={{
      sticker: "locked",
      title: "الجدول الأصلي (employees)",
      body: "يحتوي: ID · Name · Salary · National_ID 🔒 · Password 🔒",
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
    right={{
      sticker: "eyes",
      title: "المشاهدة (VIEW افتراضي)",
      body: "يُظهر للمستخدم Name و Salary فقط ويخفي البيانات الحساسة!",
      accent: "#0284C7",
      bg: "#E0F2FE",
    }}
    bottomNote="المشاهدة تبسّط الاستعلامات المعقدة وتقيد الوصول للبيانات الحساسة"
    bottomAccent="#0284C7"
    bottomSticker="check_mark"
  />
);

export const Scene09ProcNetworkBeat = ({ frame, fps, startSec = 37.2, endSec = 48.8 }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    title="كيف تسرّع الإجراءات المخزنة (Stored Procedures) الشبكة؟"
    accent="#059669"
    bg="#ECFDF5"
    steps={[
      { sticker: "laptop", title: "استدعاء واحد", sub: "EXEC GetHighPaid", col: "#4F46E5", enterSec: startSec },
      { sticker: "zap", title: "حركة شبكة أقل", sub: "بدل إرسال 50 سطر SQL", col: "#0284C7", enterSec: startSec + 0.5 },
      { sticker: "locked", title: "أمان وأداء أعلى", sub: "مخزنة ومجمعة بالقاعدة", col: "#059669", enterSec: startSec + 1.0 },
    ]}
    bottomNote="تُحفظ داخل القاعدة لتُستدعى مراراً (أُضيفت في معيار SQL:1999)!"
    bottomSticker="rocket"
  />
);

// =========================================================================
// SCENE 10 STORY BEATS (Aggregate Funnel vs Window Frame OVER())
// =========================================================================

export const Scene10IntroBeat = ({ frame, fps, endSec = 4.82 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    left={{
      sticker: "package_box",
      title: "الدوال التجميعية (Aggregate)",
      body: "تجري الحسابات على مجموعة صفوف وتدمجها في قيمة واحدة فقط!",
      accent: "#4F46E5",
      bg: "#EEF2FF",
    }}
    right={{
      sticker: "bar_chart",
      title: "الدوال النافذة (Window · 2003)",
      body: "تجري الحسابات عبر نافذة مع الاحتفاظ بكل صف فردي ظاهراً!",
      accent: "#7C3AED",
      bg: "#EDE9FE",
    }}
    bottomNote="فرق حاسم في تحليل البيانات والتقارير!"
    bottomAccent="#059669"
    bottomSticker="balance_scale"
  />
);

export const Scene10AggregateDemoBeat = ({ frame, fps, startSec = 4.65, endSec = 22.12 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 14, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  const metrics = [
    { fn: "COUNT", val: "3 موظفين", ar: "حساب العدد", sec: 13.4, c: "#4F46E5", bg: "#EEF2FF" },
    { fn: "SUM", val: "45,500", ar: "المجموع", sec: 15.34, c: "#0284C7", bg: "#E0F2FE" },
    { fn: "AVG", val: "15,167", ar: "المتوسط", sec: 16.78, c: "#059669", bg: "#ECFDF5" },
    { fn: "MAX", val: "18,000", ar: "أكبر قيمة", sec: 18.48, c: "#D97706", bg: "#FEF3C7" },
    { fn: "MIN", val: "12,500", ar: "أصغر قيمة", sec: 20.36, c: "#DC2626", bg: "#FFE4E6" },
  ];

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 9, pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#4F46E5" bg="#FFFFFF" padding="12px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 14.2, fontWeight: 900, color: "#312E81" }}>
            كيف تدمج الدوال التجميعية 3 صفوف في قيمة واحدة فقط؟
          </span>
          <AnimatedSticker name="bar_chart" size={34} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 7, fontFamily: FONT_MONO, fontSize: 11.5, marginBottom: 10 }}>
          <div style={{ background: "#EEF2FF", border: "1.5px solid #4F46E544", borderRadius: 8, padding: "5px 8px", textAlign: "center", fontWeight: 800 }}>Sara: 18,000</div>
          <div style={{ background: "#E0F2FE", border: "1.5px solid #0284C744", borderRadius: 8, padding: "5px 8px", textAlign: "center", fontWeight: 800 }}>Omar: 15,000</div>
          <div style={{ background: "#ECFDF5", border: "1.5px solid #05966944", borderRadius: 8, padding: "5px 8px", textAlign: "center", fontWeight: 800 }}>Nadia: 12,500</div>
        </div>
        <div style={{ textAlign: "center", fontFamily: FONT_AR, fontSize: 12, fontWeight: 900, color: "#4F46E5", marginBottom: 8 }}>
          ⬇ دمج الصفوف ← قيمة ناتجة واحدة لكل دالة ⬇
        </div>
        <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6, textAlign: "center" }}>
          {metrics.map((m) => {
            const active = frame >= Math.round(m.sec * fps);
            return (
              <div
                key={m.fn}
                style={{
                  background: active ? m.bg : "#F8FAFC",
                  border: `2px solid ${active ? m.c : `${m.c}44`}`,
                  borderRadius: 10,
                  padding: "7px 4px",
                  opacity: active ? 1 : 0.65,
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 900, color: m.c }}>{m.fn}</div>
                <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 10.5, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{m.ar}</div>
                <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11.5, fontWeight: 900, color: LIGHT_THEME.textPrimary, marginTop: 2 }}>{m.val}</div>
              </div>
            );
          })}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene10WindowFrameBeat = ({ frame, fps, startSec = 21.9, endSec = 30.28 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    headerSticker="sparkles"
    headerTitle="الدوال النافذة (Window Functions · SQL:2003)"
    headerSub="تحسب عبر نافذة صفوف OVER() دون دمج الجدول!"
    accent="#7C3AED"
    bg="#EDE9FE"
    tiles={[
      { sticker: "star", title: "أُضيفت في SQL:2003", sub: "عبر عبارة OVER()", col: "#7C3AED", bg: "#EDE9FE", enterSec: startSec },
      { sticker: "eyes", title: "لا تدمج الصفوف", sub: "كل موظف يبقى ظاهراً", col: "#059669", bg: "#ECFDF5", enterSec: startSec + 0.5 },
      { sticker: "chart_up", title: "دالة RANK()", sub: "ترتيب تنازلي حسب الراتب", col: "#4F46E5", bg: "#EEF2FF", enterSec: startSec + 1.0 },
    ]}
  />
);

export const Scene10AggVsWinStripBeat = ({ frame, fps, startSec = 30.0, endSec = 44.5 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    left={{
      sticker: "package_box",
      title: "التجميعية: 3 صفوف ← صف واحد",
      body: "تخفي تفاصيل الأسماء وترجع قيمة واحدة (مثل SUM / AVG).",
      accent: "#4F46E5",
      bg: "#EEF2FF",
    }}
    right={{
      sticker: "check_mark",
      title: "النافذة: 3 صفوف ← 3 صفوف",
      body: "تحتفظ بكل موظف وراتبه مع إضافة عمود الترتيب (rank = 1, 2, 3)!",
      accent: "#059669",
      bg: "#ECFDF5",
    }}
  />
);

// =========================================================================
// SCENE 11 STORY BEATS (Top 5 DBMS Platforms Spotlights)
// =========================================================================

export const Scene11IntroBeat = ({ frame, fps, endSec = 6.88 }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    title="رغم أن SQL قياسية، لكل نظام إدارة قواعد بيانات نكهته الخاصة!"
    accent="#0284C7"
    bg="#E0F2FE"
    steps={[
      { sticker: "rocket", title: "MySQL", sub: "الويب", col: "#0284C7", enterSec: 0.3 },
      { sticker: "gear", title: "PostgreSQL", sub: "الصرامة", col: "#4F46E5", enterSec: 0.9 },
      { sticker: "graduation_cap", title: "SQL Server", sub: "المعمل", col: "#DC2626", enterSec: 1.5 },
      { sticker: "trophy", title: "Oracle", sub: "البنوك", col: "#D97706", enterSec: 2.1 },
      { sticker: "optical_disk", title: "SQLite", sub: "الهواتف", col: "#059669", enterSec: 2.7 },
    ]}
    bottomNote="تعرف على استخدام كل نظام في سوق العمل والامتحان!"
    bottomSticker="laptop"
  />
);

export const Scene11DbmsSpotlightBeat = ({ frame, fps, stage, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 14, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  const info = {
    mysql: {
      col: "#0284C7",
      bg: "#E0F2FE",
      sticker: "rocket",
      title: "نكهة MySQL: سرعة الويب والمشاريع مفتوحة المصدر",
      pills: ["مفتوح المصدر ومجاني", "Facebook & Twitter", "الأكثر انتشاراً في الويب"],
    },
    postgres: {
      col: "#4F46E5",
      bg: "#EEF2FF",
      sticker: "check_mark",
      title: "نكهة PostgreSQL: الموثوقية والامتثال الصارم للمعايير",
      pills: ["مفتوح المصدر", "امتثال صارم لـ ANSI SQL", "دعم أنواع بيانات مخصصة"],
    },
    mssql: {
      col: "#DC2626",
      bg: "#FFE4E6",
      sticker: "graduation_cap",
      title: "نكهة MS SQL Server: نظام المعامل وبيئات الشركات",
      pills: ["تكامل مع منتجات Microsoft", "أدوات تحليل BI وأمان قوي", "النظام المعتمد في المعامل!"],
    },
    oracle: {
      col: "#D97706",
      bg: "#FEF3C7",
      sticker: "trophy",
      title: "نكهة Oracle Database: العملاق التجاري للبنوك والحكومات",
      pills: ["أقوى الأنظمة التجارية", "البنوك والمؤسسات الحكومية", "البيانات الضخمة والحساسة"],
    },
    sqlite: {
      col: "#059669",
      bg: "#ECFDF5",
      sticker: "optical_disk",
      title: "نكهة SQLite: محرك مدمج في ملف واحد بلا خادم منفصل!",
      pills: ["خفيف وبلا Server", "Android & iOS", "متصفحات الويب والتطبيقات"],
    },
  }[stage];

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent={info.col} bg={info.bg} padding="11px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{info.title}</span>
          <AnimatedSticker name={info.sticker} size={36} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, textAlign: "center", fontFamily: FONT_AR }}>
          {info.pills.map((p) => (
            <div key={p} style={{ background: "#FFFFFF", border: `1.5px solid ${info.col}55`, borderRadius: 10, padding: "8px 7px", fontSize: 12.2, fontWeight: 900, color: info.col }}>
              {p}
            </div>
          ))}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 12 STORY BEATS (Pros Showcase + SQL Vertical vs NoSQL Horizontal)
// =========================================================================

export const Scene12IntroBeat = ({ frame, fps, endSec = 5.04 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    left={{
      sticker: "thumbs_up",
      title: "5 مميزات كبرى للغة SQL",
      body: "سهولة الصياغة، المرونة، المعيارية، دعم ACID، والأمان القوي.",
      accent: "#059669",
      bg: "#ECFDF5",
    }}
    right={{
      sticker: "warning",
      title: "3 تحديات رئيسية",
      body: "البيانات غير الهيكلية، التوسع الأفقي مقابل NoSQL، واختلاف الدوال.",
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
    bottomNote="نقاط قوة وضعف واجبة الحفظ لأسئلة المقارنة بالامتحان!"
    bottomAccent="#D97706"
    bottomSticker="balance_scale"
  />
);

export const Scene12ProsSideBeat = ({ frame, fps, startSec = 5.05, endSec = 25.25 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="thumbs_up"
    secondSticker="locked"
    title="نقاط القوة تفتح الآن:"
    accent="#059669"
    bg="#ECFDF5"
    pills={[
      { label: "1. تشبه الإنجليزية", col: "#059669", bg: "#FFFFFF", enterSec: 8.18 },
      { label: "2. مرونة عالية", col: "#0284C7", bg: "#E0F2FE", enterSec: 12.34 },
      { label: "3. معيارية ANSI/ISO", col: "#4F46E5", bg: "#EEF2FF", enterSec: 15.76 },
      { label: "4. مبدأ ACID للمعاملات", col: "#D97706", bg: "#FEF3C7", enterSec: 18.48 },
      { label: "5. أمان وصلاحيات", col: "#059669", bg: "#D1FAE5", enterSec: 23.04 },
    ]}
  />
);

export const Scene12ProsVisualBeat = ({ frame, fps, startSec = 4.9, endSec = 25.52 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    headerSticker="star"
    headerTitle="لماذا تسيطر SQL على الأنظمة البنكية والمؤسسية؟"
    accent="#059669"
    bg="#ECFDF5"
    tiles={[
      { sticker: "writing_hand", title: "قريبة من الإنجليزية", sub: "SELECT * FROM Users", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec },
      { sticker: "coin", title: "ضمان ACID المالي", sub: "لا معاملات ناقصة", col: "#059669", bg: "#D1FAE5", enterSec: startSec + 0.6 },
      { sticker: "locked", title: "أمان وتحكم وصول", sub: "صلاحيات دقيقة DCL", col: "#4F46E5", bg: "#EEF2FF", enterSec: startSec + 1.2 },
    ]}
  />
);

export const Scene12SqlVsNosqlBeat = ({ frame, fps, startSec = 25.25, endSec = 44.3 }) => {
  const wrap = getBeatState(frame, fps, 32.72, endSec, { enterDistance: 14, exitFrames: 9 });
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  return (
    <>
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={33.02}
        left={{
          sticker: "cross_mark",
          title: "العيب ١: البيانات غير الهيكلية",
          body: "الصور والفيديوهات والصوتيات لا تناسب الجداول الصارمة بسهولة.",
          accent: "#DC2626",
          bg: "#FFE4E6",
        }}
        right={{
          sticker: "bar_chart",
          title: "البيانات المنظمة (SQL)",
          body: "جداول وصفوف وأعمدة ثابتة ومحددة مسبقاً.",
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
      />
      {wrap.visible && (
        <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
          <SurfaceCard borderAccent="#DC2626" bg="#FFE4E6" padding="9px 13px" style={{ direction: "rtl" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontFamily: FONT_AR, fontSize: 13.2, fontWeight: 900, color: "#991B1B" }}>
                التحدي ٢ و ٣: التوسع الأفقي مقابل <Ltr accent="#DC2626">NoSQL</Ltr> + اختلافات اللهجات
              </span>
              <AnimatedSticker name="balance_scale" size={30} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, textAlign: "center", fontFamily: FONT_AR }}>
              <div style={{ background: "#FFFFFF", border: "1.5px solid #DC2626", borderRadius: 10, padding: "7px 8px" }}>
                <div style={{ fontSize: 12.2, fontWeight: 900, color: "#DC2626" }}>SQL: توسع رأسي (Scale-Up)</div>
                <div style={{ fontSize: 11.2, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>خادم واحد أقوى — التوسع الأفقي أصعب</div>
              </div>
              <div style={{ background: "#ECFDF5", border: "1.5px solid #059669", borderRadius: 10, padding: "7px 8px" }}>
                <div style={{ fontSize: 12.2, fontWeight: 900, color: "#059669" }}>NoSQL: توسع أفقي (Scale-Out)</div>
                <div style={{ fontSize: 11.2, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>توزيع سهل عبر عشرات الخوادم للبيانات الضخمة</div>
              </div>
            </div>
          </SurfaceCard>
        </BeatLayer>
      )}
    </>
  );
};

// =========================================================================
// SCENE 13 STORY BEATS (Chapter 2 Summary & Transition to Quiz + Video 3 DDL)
// =========================================================================

export const Scene13CelebrationBeat = ({ frame, fps, endSec = 5.88 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="party_popper"
    headerTitle="اكتمل الفصل الثاني 100% بكل تفاصيله!"
    headerSub="تم تغطية المفهوم الوصفي، الإصدارات، الفئات الأربع، والـ JOIN والنوافذ"
    accent="#4F46E5"
    bg="#EEF2FF"
    tiles={[
      { sticker: "gold_medal", title: "التصنيف والإصدارات", sub: "SQL الوصفية · 86–2023", col: "#D97706", bg: "#FEF3C7", enterSec: 0.3 },
      { sticker: "locked", title: "DDL · DML · DCL · TCL", sub: "الأقسام الأربعة كاملة", col: "#0284C7", bg: "#E0F2FE", enterSec: 0.8 },
      { sticker: "trophy", title: "أدوات متقدمة", sub: "Subquery · JOIN · Index", col: "#059669", bg: "#ECFDF5", enterSec: 1.3 },
    ]}
  />
);

export const Scene13FactSpotlightBeat = ({ frame, fps, startSec = 5.7, endSec = 24.16 }) => (
  <>
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={10.92}
      left={{ sticker: "check_mark", title: "SQL لغة وصفية", body: "تصف النتيجة فقط (Declarative)", accent: "#059669", bg: "#ECFDF5" }}
      right={{ sticker: "cross_mark", title: "ليست إجرائية", body: "عكس C++ / Java / Python", accent: "#DC2626", bg: "#FFE4E6" }}
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={10.62}
      endSec={16.02}
      left={{ sticker: "zap", title: "TRUNCATE (DDL)", body: "أسرع لأنه لا يسجل كل صف كمعاملة!", accent: "#059669", bg: "#ECFDF5" }}
      right={{ sticker: "hourglass", title: "DELETE (DML)", body: "يمسح ويسجل صفاً بصف", accent: "#DC2626", bg: "#FFE4E6" }}
    />
    <RichStepFlowBeat
      frame={frame}
      fps={fps}
      startSec={15.72}
      endSec={19.38}
      title="الربط (JOIN) يدمج الجداول عبر عمود مشترك"
      accent="#7C3AED"
      bg="#EDE9FE"
      steps={[
        { sticker: "books", title: "Customers", sub: "Customer_ID", col: "#4F46E5", bg: "#E0E7FF", enterSec: 15.75 },
        { sticker: "linked_paperclips", title: "JOIN ON", sub: "INNER / LEFT / RIGHT / FULL", col: "#7C3AED", bg: "#EDE9FE", enterSec: 16.2 },
        { sticker: "package_box", title: "Orders", sub: "Customer_ID", col: "#059669", bg: "#D1FAE5", enterSec: 16.65 },
      ]}
      bottomNote="العمود المشترك يطابق كل عميل مع طلباته بدقة عبر INNER و LEFT و RIGHT و FULL JOIN"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={19.08}
      endSec={endSec}
      left={{ sticker: "magnifying_glass", title: "Index + البحث", body: "يسرّع الاستعلام والقراءة (SELECT)!", accent: "#059669", bg: "#ECFDF5" }}
      right={{ sticker: "warning", title: "Index + الكتابة", body: "قد يبطئ الإدخال والتحديث (INSERT/UPDATE).", accent: "#D97706", bg: "#FEF3C7" }}
    />
  </>
);

export const Scene13QuizAndDdlPreviewBeat = ({ frame, fps, startSec = 23.9, endSec = 33.0 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    left={{
      sticker: "target",
      title: "الآن: بنك الأسئلة (14 سؤالاً)",
      body: "اختبر فهمك في المفاهيم والإصدارات و DCL والاستعلامات الفرعية!",
      accent: "#7C3AED",
      bg: "#EDE9FE",
    }}
    right={{
      sticker: "rocket",
      title: "المحطة القادمة: فيديو ٣ (DDL)",
      body: "لغة تعريف البيانات SQL DDL وإنشاء الجداول في SQL Server!",
      accent: "#059669",
      bg: "#ECFDF5",
    }}
  />
);
