import React from "react";
import {
  AnimatedSticker,
  BeatLayer,
  CalmBadge,
  FONT_AR,
  FONT_MONO,
  LIGHT_THEME,
  Ltr,
  RichCompareDemoBeat,
  RichMiniTableBeat,
  RichSidePanelBeat,
  RichStepFlowBeat,
  RichStoryGridBeat,
  SurfaceCard,
  getBeatState,
} from "../lib";

// =========================================================================
// SCENE 01 STORY BEATS (Welcome Video 4, Static vs Live DML, CRUD Sandbox)
// =========================================================================

export const Scene01WelcomeDmlBeat = ({ frame, fps, endSec = 12.88 }) => {
  const wrap = getBeatState(frame, fps, 0.2, endSec, { enterDistance: 16, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  const tiles = [
    {
      sticker: "books",
      title: "الفصل الرابع: DML",
      sub: "لغة معالجة وتداول البيانات",
      col: "#4F46E5",
      bg: "#EEF2FF",
      enterSec: 0.35,
      from: 5.36,
      to: 9.66,
    },
    {
      sticker: "laptop",
      title: "مشروع السكشن العملي",
      sub: "تطبيق SQL Server (SSMS)",
      col: "#0284C7",
      bg: "#E0F2FE",
      enterSec: 0.85,
      from: 9.66,
      to: 12.72,
    },
    {
      sticker: "trophy",
      title: "14 سؤالاً ختامياً",
      sub: "بنك الأسئلة الشامل في النهاية",
      col: "#059669",
      bg: "#D1FAE5",
      enterSec: 1.35,
      from: 0.8,
      to: 5.36,
    },
  ];

  return (
    <BeatLayer
      state={wrap}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 12,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent="#05966966"
        bg="#ECFDF5"
        padding="15px 17px"
        style={{
          direction: "rtl",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ fontFamily: FONT_AR, flex: 1 }}>
          <div style={{ fontSize: 18.5, fontWeight: 900, color: "#065F46" }}>
            أهلاً بكم في الفيديو الرابع والأخير من المراجعة الكاملة!
          </div>
          <div style={{ fontSize: 13.4, fontWeight: 700, color: "#047857", marginTop: 4 }}>
            الفصل الرابع: لغة معالجة البيانات <Ltr accent="#059669">DML</Ltr> + التطبيق العملي لمشروع السكشن
          </div>
        </div>
        <AnimatedSticker
          name="graduation_cap"
          size={58}
          delay={wrap.startFrame}
          exitFrame={endF}
          exitDuration={7}
          loop
          entrance="pop"
          style={{ flexShrink: 0 }}
        />
      </SurfaceCard>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
        {tiles.map((t) => {
          const tSt = getBeatState(frame, fps, t.enterSec, endSec, { enterDistance: 12, exitFrames: 8 });
          const entered = tSt.visible;
          const isActive = frame >= Math.round(t.from * fps) && frame <= Math.round(t.to * fps);
          return (
            <div
              key={t.title}
              style={{
                opacity: entered ? tSt.opacity : 0.25,
                transform: entered
                  ? `translateY(${tSt.translateY.toFixed(2)}px) scale(${(isActive ? 1.03 : tSt.scale).toFixed(4)})`
                  : "scale(0.95)",
              }}
            >
              <SurfaceCard
                borderAccent={isActive ? t.col : `${t.col}55`}
                bg={t.bg}
                padding="13px 10px"
                style={{
                  direction: "rtl",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  gap: 6,
                  fontFamily: FONT_AR,
                  boxShadow: isActive ? `0 10px 22px -6px ${t.col}40, 0 0 0 2px ${t.col}26` : undefined,
                }}
              >
                <AnimatedSticker
                  name={t.sticker}
                  size={48}
                  delay={tSt.startFrame}
                  exitFrame={endF}
                  exitDuration={7}
                  loop
                  entrance="pop"
                />
                <div style={{ fontSize: 13.8, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{t.title}</div>
                <div style={{ fontSize: 11.8, fontWeight: 700, color: t.col }}>{t.sub}</div>
              </SurfaceCard>
            </div>
          );
        })}
      </div>

      <SurfaceCard
        borderAccent="#4F46E566"
        bg="#0F172A"
        padding="11px 15px"
        style={{
          direction: "rtl",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <AnimatedSticker name="zap" size={32} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          <span style={{ fontFamily: FONT_AR, fontSize: 13.4, fontWeight: 900, color: "#E0F2FE" }}>
            3 أوامر رئيسية تحوّل الجداول إلى أنظمة تفاعلية حية
          </span>
        </div>
        <span dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 900, color: "#34D399" }}>
          INSERT · UPDATE · DELETE
        </span>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene01StaticVsLiveBeat = ({ frame, fps, startSec = 12.55, endSec = 28.98 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 16, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  const liveActive = frame >= Math.round(19.4 * fps);

  return (
    <BeatLayer
      state={wrap}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 11,
        pointerEvents: "none",
      }}
    >
      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <SurfaceCard
          borderAccent={!liveActive ? "#DC2626" : "#DC262655"}
          bg="#FFE4E6"
          padding="13px 12px"
          style={{
            direction: "rtl",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 6,
            fontFamily: FONT_AR,
            boxShadow: !liveActive ? "0 10px 22px -6px rgba(220,38,38,0.3)" : undefined,
          }}
        >
          <AnimatedSticker name="package_box" size={46} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          <div style={{ fontSize: 14.5, fontWeight: 900, color: "#DC2626" }}>بدون آلية تداول (Static)</div>
          <div style={{ fontSize: 12.4, fontWeight: 700, color: "#7F1D1D", lineHeight: 1.45 }}>
            تبقى قواعد البيانات مجرد مستودعات صماء جامدة لا تتفاعل مع الواقع!
          </div>
        </SurfaceCard>

        <SurfaceCard
          borderAccent={liveActive ? "#059669" : "#05966955"}
          bg="#D1FAE5"
          padding="13px 12px"
          style={{
            direction: "rtl",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 6,
            fontFamily: FONT_AR,
            boxShadow: liveActive ? "0 10px 22px -6px rgba(5,150,105,0.34)" : undefined,
          }}
        >
          <AnimatedSticker name="zap" size={46} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          <div style={{ fontSize: 14.5, fontWeight: 900, color: "#059669" }}>لغة معالجة البيانات (DML)</div>
          <div style={{ fontSize: 12.4, fontWeight: 700, color: "#065F46", lineHeight: 1.45 }}>
            3 أوامر رئيسية للتفاعل الديناميكي المباشر مع الصفوف والسجلات!
          </div>
        </SurfaceCard>
      </div>

      <SurfaceCard borderAccent="#4F46E555" bg="#EEF2FF" padding="12px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 14, fontWeight: 900, color: "#312E81" }}>
            شكل 4-1: كيف تحيي أوامر <Ltr accent="#4F46E5">DML</Ltr> جدول <Ltr accent="#4F46E5">Employee</Ltr>؟
          </span>
          <CalmBadge label="Fig 4-1" accent="#4F46E5" bg="#FFFFFF" />
        </div>
        <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, fontFamily: FONT_MONO, fontSize: 12 }}>
          <div style={{ background: "#ECFDF5", border: "1.5px solid #059669", borderRadius: 10, padding: "8px 6px", textAlign: "center" }}>
            <div style={{ fontWeight: 900, color: "#059669" }}>+ INSERT</div>
            <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11.5, fontWeight: 800, color: "#065F46", marginTop: 2 }}>
              إضافة صفوف جديدة
            </div>
          </div>
          <div style={{ background: "#E0F2FE", border: "1.5px solid #0284C7", borderRadius: 10, padding: "8px 6px", textAlign: "center" }}>
            <div style={{ fontWeight: 900, color: "#0284C7" }}>◆ UPDATE</div>
            <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11.5, fontWeight: 800, color: "#0369A1", marginTop: 2 }}>
              تعديل قيم موجودة
            </div>
          </div>
          <div style={{ background: "#FFE4E6", border: "1.5px solid #DC2626", borderRadius: 10, padding: "8px 6px", textAlign: "center" }}>
            <div style={{ fontWeight: 900, color: "#DC2626" }}>✕ DELETE</div>
            <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11.5, fontWeight: 800, color: "#991B1B", marginTop: 2 }}>
              حذف صفوف غير مرغوبة
            </div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene01CrudLiveSandboxBeat = ({ frame, fps, startSec = 28.66, endSec = 41.2, inline = false }) => {
  const isUpdate = frame >= Math.round(32.42 * fps) && frame < Math.round(35.82 * fps);
  const isDelete = frame >= Math.round(35.82 * fps);
  const activeRow = isDelete ? 2 : isUpdate ? 1 : 0;

  return (
    <RichMiniTableBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      inline={inline}
      title="محاكاة حية لأثر أوامر DML الثلاثة على جدول Employee"
      badge={isDelete ? "✕ DELETE" : isUpdate ? "◆ UPDATE" : "+ INSERT"}
      accent={isDelete ? "#DC2626" : isUpdate ? "#0284C7" : "#059669"}
      sticker={isDelete ? "cross_mark" : isUpdate ? "gear" : "sparkles"}
      dir="ltr"
      headers={["Action", "ID", "FullName", "Salary"]}
      activeRowIdx={activeRow}
      rows={[
        { cells: ["+ INSERT", "101", "Ahmed", "3000 (سجل جديد ✓)"], enterSec: startSec, bg: "#D1FAE5", accent: "#059669" },
        { cells: ["◆ UPDATE", "102", "Mona", isUpdate || isDelete ? "3000 ➔ 4500 ✓" : "3000"], enterSec: 32.3, bg: "#E0F2FE", accent: "#0284C7" },
        { cells: ["✕ DELETE", "103", "TempErr", "مزال لوجود خطأ ✕"], enterSec: 35.7, bg: "#FFE4E6", accent: "#DC2626" },
      ]}
      note="DML تحوّل القواعد الصماء لأنظمة حية — Fig 4-1"
    />
  );
};

// =========================================================================
// SCENE 02 STORY BEATS (INSERT Form 1 All Cols, Ex1 vs Ex5, 2 Strict Rules)
// =========================================================================

export const Scene02InsertIntroBeat = ({ frame, fps, endSec = 8.7 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="writing_hand"
    headerTitle="الأمر الأول في DML: أمر الإضافة INSERT INTO"
    headerSub="الصيغة الأولى: إدخال قيم في جميع حقول الجدول بالترتيب"
    accent="#4F46E5"
    bg="#EEF2FF"
    tiles={[
      { sticker: "books", title: "1. اسم الجدول", sub: "dbo.Employee", col: "#4F46E5", bg: "#EEF2FF", enterSec: 0.35 },
      { sticker: "pencil", title: "2. الأعمدة أو الاختصار", sub: "Ex1 vs Ex5", col: "#0284C7", bg: "#E0F2FE", enterSec: 0.85 },
      { sticker: "check_mark", title: "3. كلمة VALUES", sub: "تنصيص مفرد ' ' للنص", col: "#059669", bg: "#D1FAE5", enterSec: 1.35 },
    ]}
    footerIcon="lightbulb"
    footerText="لاحظ كتابة Adress بحرف d واحد كما وردت نصاً في الكتاب!"
  />
);

export const Scene02LiveRowInsertBeat = ({ frame, fps, startSec = 8.4, endSec = 24.55, inline = false }) => {
  const quotesMode = frame >= Math.round(18.22 * fps);
  const valuesMode = frame >= Math.round(14.34 * fps) && !quotesMode;
  return (
    <RichMiniTableBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      inline={inline}
      title="تنفيذ المثال الأول (Ex1): إدخال صف كامل مع ذكر الأعمدة"
      badge={quotesMode ? "تنصيص مفرد ' '" : valuesMode ? "VALUES بنفس الترتيب" : "تطابق الأعمدة"}
      accent={quotesMode ? "#059669" : "#4F46E5"}
      sticker="check_mark"
      dir="ltr"
      headers={["ID", "FullName", "Adress", "Age", "Salary", "JoinDate"]}
      activeRowIdx={0}
      rows={[
        {
          cells: ["1", "'Ahmed'", "'Giza'", "25", "3000", "'14/01/2000'"],
          enterSec: startSec,
          bg: quotesMode ? "#D1FAE5" : "#EEF2FF",
          accent: quotesMode ? "#059669" : "#4F46E5",
        },
      ]}
      note={
        quotesMode
          ? "النصوص ('Ahmed', 'Giza') والتواريخ ('14/01/2000') توضع بين تنصيص مفرد!"
          : "نكتب INSERT INTO ثم اسم الجدول ثم الأعمدة بين قوسين ثم VALUES."
      }
    />
  );
};

export const Scene02Ex5ShortInsertBeat = ({ frame, fps, startSec = 24.25, endSec = 35.7, inline = false }) => (
  <RichMiniTableBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="المثال الخامس (Ex5): اختصار أسماء الأعمدة في INSERT"
    badge="بدون أسماء أعمدة"
    accent="#0284C7"
    sticker="zap"
    dir="ltr"
    headers={["ID", "FullName", "Adress", "Age", "Salary", "JoinDate"]}
    activeRowIdx={1}
    rows={[
      { cells: ["1", "'Ahmed'", "'Giza'", "25", "3000", "'14/01/2000'"], enterSec: startSec, bg: "#E0F2FE" },
      { cells: ["2", "'Mona'", "'Cairo'", "28", "4200", "'01/03/2021'"], enterSec: startSec + 0.5, bg: "#D1FAE5", accent: "#059669" },
    ]}
    note="اختصار أسماء الأعمدة ممكن — لكنه يشترط شرطين صارمين جداً!"
  />
);

export const Scene02TwoRulesGuardBeat = ({ frame, fps, startSec = 35.4, endSec = 55.45, inline = false }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    left={{
      sticker: "check_mark",
      title: "6 قيم === 6 أعمدة بالترتيب ✓",
      body: <Ltr accent="#059669">VALUES (2, 'Mona', 'Cairo', 28, 4200, '01/03/2021')</Ltr>,
      accent: "#059669",
      bg: "#D1FAE5",
    }}
    right={{
      sticker: "cross_mark",
      title: "نقص قيمة أو خطأ ترتيب ✗",
      body: "في جداول +20 عموداً أي خطأ في العدد أو الترتيب يوقف التنفيذ فوراً!",
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
  />
);

// =========================================================================
// SCENE 03 STORY BEATS (INSERT Form 2 Specific Cols, NULL, IDENTITY, Multi-Row)
// =========================================================================

export const Scene03WhyForm2Beat = ({ frame, fps, endSec = 13.1 }) => {
  const wrap = getBeatState(frame, fps, 0.2, endSec, { enterDistance: 16, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  const tiles = [
    { sticker: "books", title: "1. جداول ضخمة", sub: "يتعذر حفظ ترتيب 20+ عموداً", col: "#4F46E5", bg: "#EEF2FF", enterSec: 0.35, from: 0.0, to: 2.8 },
    { sticker: "package_box", title: "2. حقول اختيارية", sub: "ترك أعمدة فتأخذ NULL تلقائياً", col: "#D97706", bg: "#FEF3C7", enterSec: 0.85, from: 2.8, to: 5.6 },
    { sticker: "gear", title: "3. ترتيب مختلف", sub: "الإدخال بترتيب الأعمدة التي تذكرها", col: "#0284C7", bg: "#E0F2FE", enterSec: 1.35, from: 5.6, to: 9.52 },
  ];

  return (
    <BeatLayer
      state={wrap}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 11,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard borderAccent="#05966955" bg="#ECFDF5" padding="13px 15px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontFamily: FONT_AR }}>
            <div style={{ fontSize: 16.5, fontWeight: 900, color: "#065F46" }}>
              متى نلجأ للصيغة الثانية من أمر <Ltr accent="#059669">INSERT</Ltr>؟
            </div>
            <div style={{ fontSize: 12.6, fontWeight: 700, color: "#047857", marginTop: 3 }}>
              تحديد أسماء الأعمدة المطلوبة فقط بعد اسم الجدول يمنحك مرونة كاملة
            </div>
          </div>
          <AnimatedSticker name="sparkles" size={46} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
      </SurfaceCard>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 9 }}>
        {tiles.map((t) => {
          const tSt = getBeatState(frame, fps, t.enterSec, endSec, { enterDistance: 12, exitFrames: 8 });
          const entered = tSt.visible;
          const isActive = frame >= Math.round(t.from * fps) && frame <= Math.round(t.to * fps);
          return (
            <div
              key={t.title}
              style={{
                opacity: entered ? tSt.opacity : 0.25,
                transform: entered
                  ? `translateY(${tSt.translateY.toFixed(2)}px) scale(${(isActive ? 1.03 : tSt.scale).toFixed(4)})`
                  : "scale(0.95)",
              }}
            >
              <SurfaceCard
                borderAccent={isActive ? t.col : `${t.col}55`}
                bg={t.bg}
                padding="12px 9px"
                style={{
                  direction: "rtl",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 6,
                  fontFamily: FONT_AR,
                  boxShadow: isActive ? `0 10px 20px -6px ${t.col}38` : undefined,
                }}
              >
                <AnimatedSticker name={t.sticker} size={46} delay={tSt.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
                <div style={{ fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{t.title}</div>
                <div style={{ fontSize: 11.6, fontWeight: 700, color: t.col }}>{t.sub}</div>
              </SurfaceCard>
            </div>
          );
        })}
      </div>

      <SurfaceCard borderAccent="#4F46E566" bg="#EEF2FF" padding="9px 14px" style={{ direction: "ltr", textAlign: "center" }}>
        <span style={{ fontFamily: FONT_MONO, fontSize: 12.5, fontWeight: 900, color: "#312E81" }}>
          INSERT INTO Students (ID, FullName, Email) VALUES (...);
        </span>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene03StudentsNullTableBeat = ({ frame, fps, startSec = 12.8, endSec = 29.98, inline = false }) => {
  const ex3Mode = frame >= Math.round(22.36 * fps);
  return (
    <RichMiniTableBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      inline={inline}
      title="جدول الطلاب (Ex2 & Ex3): الحقول غير المذكورة تأخذ NULL"
      badge={ex3Mode ? "Ex3: ترتيب مختلف لليلى ✓" : "Ex2: Phone ➔ NULL تلقائياً"}
      accent={ex3Mode ? "#059669" : "#D97706"}
      sticker="check_mark"
      dir="ltr"
      headers={["ID", "FullName", "Email", "Phone (اختياري)"]}
      activeColIdx={3}
      activeRowIdx={1}
      rows={[
        { cells: ["3", "'Omar'", "'o@bis.edu'", "010555"], enterSec: startSec, bg: "#E0F2FE" },
        { cells: ["4", "'Laila'", "'l@bis.edu'", "NULL (فارغ تلقائياً)"], enterSec: startSec + 0.5, bg: "#FEF3C7", accent: "#D97706" },
      ]}
      note={
        ex3Mode
          ? "أُدخلت بيانات ليلى بترتيب مختلف فأُضيفت كصف رابع بنجاح!"
          : "لم يُذكر عمود Phone في INSERT فأخذ تلقائياً القيمة الفارغة NULL."
      }
    />
  );
};

export const Scene03IdentityGuardBeat = ({ frame, fps, startSec = 29.7, endSec = 39.9, inline = false }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    left={{
      sticker: "check_mark",
      title: "حذف عمود IDENTITY من القائمة ✓",
      body: "يُنشئ SQL Server الرقم التلقائي (1, 2, 3...) بنفسه دون أي خطأ!",
      accent: "#059669",
      bg: "#D1FAE5",
    }}
    right={{
      sticker: "stop_sign",
      title: "إدراج IDENTITY في INSERT ✗",
      body: "خطأ فوري! القاعدة الذهبية: لا تضع عمود الزيادة التلقائية داخل جملة الإدخال!",
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
  />
);

export const Scene03MultiRowBeat = ({ frame, fps, startSec = 39.6, endSec = 48.65, inline = false }) => (
  <RichMiniTableBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="المثال الرابع (Ex4): إضافة عدة سجلات بأمر INSERT واحد!"
    badge="Multi-Row (,)"
    accent="#059669"
    sticker="rocket"
    dir="ltr"
    headers={["Row", "ID", "FullName", "Phone"]}
    rows={[
      { cells: ["صف 5", "5", "'Sara'", "'010111'"], enterSec: startSec, bg: "#D1FAE5", accent: "#059669" },
      { cells: ["صف 6", "6", "'Youssef'", "'012222'"], enterSec: startSec + 0.45, bg: "#E0F2FE", accent: "#0284C7" },
    ]}
    note="نفصل أقواس كل صف بفاصلة ( , ) لحفظ عدة سجلات في جملة واحدة!"
  />
);

// =========================================================================
// SCENE 04 STORY BEATS (UPDATE Syntax, Missing WHERE Disaster, Safe Quotes)
// =========================================================================

export const Scene04UpdateSyntaxBeat = ({ frame, fps, endSec = 16.12 }) => {
  const wrap = getBeatState(frame, fps, 0.2, endSec, { enterDistance: 16, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  const steps = [
    { sticker: "pencil", title: "1. UPDATE", sub: "اسم الجدول المستهدف", col: "#0284C7", bg: "#E0F2FE", enterSec: 0.4, from: 6.16, to: 8.66 },
    { sticker: "gear", title: "2. SET", sub: "العمود = القيمة الجديدة", col: "#4F46E5", bg: "#EEF2FF", enterSec: 0.9, from: 8.66, to: 13.44 },
    { sticker: "target", title: "3. WHERE", sub: "شرط تحديد الصفوف!", col: "#DC2626", bg: "#FFE4E6", enterSec: 1.4, from: 13.44, to: 16.0 },
  ];

  return (
    <BeatLayer
      state={wrap}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 11,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard borderAccent="#0284C755" bg="#E0F2FE" padding="12px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 15.5, fontWeight: 900, color: "#0369A1" }}>
            الصيغة العامة للأمر الثاني: <Ltr accent="#0284C7">UPDATE</Ltr> لتعديل البيانات
          </span>
          <AnimatedSticker name="gear" size={38} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
          {steps.map((s) => {
            const st = getBeatState(frame, fps, s.enterSec, endSec, { enterDistance: 10, exitFrames: 8 });
            const active = frame >= Math.round(s.from * fps) && frame <= Math.round(s.to * fps);
            return (
              <div
                key={s.title}
                style={{
                  opacity: st.visible ? st.opacity : 0.25,
                  transform: st.visible ? `scale(${(active ? 1.03 : st.scale).toFixed(4)})` : "scale(0.95)",
                }}
              >
                <SurfaceCard
                  borderAccent={active ? s.col : `${s.col}55`}
                  bg={s.bg}
                  padding="11px 8px"
                  style={{
                    direction: "rtl",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    gap: 5,
                    fontFamily: FONT_AR,
                  }}
                >
                  <AnimatedSticker name={s.sticker} size={42} delay={st.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
                  <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 13.5, fontWeight: 900, color: s.col }}>{s.title}</div>
                  <div style={{ fontSize: 11.6, fontWeight: 800, color: LIGHT_THEME.textPrimary }}>{s.sub}</div>
                </SurfaceCard>
              </div>
            );
          })}
        </div>
      </SurfaceCard>

      <SurfaceCard borderAccent="#DC262655" bg="#FEF3C7" padding="10px 14px" style={{ direction: "rtl", display: "flex", alignItems: "center", justifyContent: "center", gap: 9 }}>
        <AnimatedSticker name="warning" size={34} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        <span style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: "#92400E" }}>
          الخطوة 3 (<Ltr accent="#DC2626">WHERE</Ltr>) هي صمام الأمان لمنع تدمير الجدول كله!
        </span>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene04AllRowsDisasterBeat = ({ frame, fps, startSec = 15.85, endSec = 26.9, inline = false }) => (
  <RichMiniTableBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="كارثة المثال السادس (Ex6): تنفيذ UPDATE بدون WHERE!"
    badge="ALL ROWS OVERWRITTEN!"
    accent="#DC2626"
    sticker="police_light"
    dir="ltr"
    headers={["ID", "FullName (بعد الخطأ)", "Adress (بعد الخطأ)"]}
    rows={[
      { cells: ["1", "Ahmed ➔ 'UnKnown' ✗", "Giza ➔ 'Jeddah' ✗"], enterSec: startSec, bg: "#FFE4E6", accent: "#DC2626" },
      { cells: ["2", "Mona ➔ 'UnKnown' ✗", "Cairo ➔ 'Jeddah' ✗"], enterSec: startSec + 0.35, bg: "#FFE4E6", accent: "#DC2626" },
      { cells: ["3", "Omar ➔ 'UnKnown' ✗", "Alex ➔ 'Jeddah' ✗"], enterSec: startSec + 0.7, bg: "#FFE4E6", accent: "#DC2626" },
    ]}
    note="غياب WHERE يمسح هويات كل الموظفين ويستبدلها دفعة واحدة!"
  />
);

export const Scene04TableWipeWarningBeat = ({ frame, fps, startSec = 26.65, endSec = 35.6, inline = false }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    left={{
      sticker: "cross_mark",
      title: "وهم شائع في الامتحان ✗",
      body: "يظن البعض أن غياب WHERE يعدّل الصف الأول فقط — هذا خطأ تماماً!",
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
    right={{
      sticker: "exclamation",
      title: "الحقيقة الحتمية ✓",
      body: "يُطبق التعديل على 100% من صفوف الجدول دفعة واحدة بلا استثناء!",
      accent: "#D97706",
      bg: "#FEF3C7",
    }}
  />
);

export const Scene04SafeWhereQuotesBeat = ({ frame, fps, startSec = 35.35, endSec = 49.95, inline = false }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    left={{
      sticker: "check_mark",
      title: "استهداف دقيق بشرط WHERE ✓",
      body: <Ltr accent="#059669">WHERE ID = 1  |  WHERE Adress = 'Giza'</Ltr>,
      accent: "#059669",
      bg: "#D1FAE5",
    }}
    right={{
      sticker: "writing_hand",
      title: "قاعدة التنصيص المفرد ' '",
      body: "القيم النصية والتواريخ داخل WHERE توضع دائماً بين علامتي تنصيص مفردتين!",
      accent: "#4F46E5",
      bg: "#EEF2FF",
    }}
  />
);

// =========================================================================
// SCENE 05 STORY BEATS (11 Comparison Operators & Ex8)
// =========================================================================

export const Scene05OpsIntroBeat = ({ frame, fps, endSec = 8.15 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    left={{
      sticker: "balance_scale",
      title: "6 علامات مقارنة أساسية",
      body: <Ltr accent="#4F46E5">= , &lt;&gt; / != , &gt; , &lt; , &gt;= , &lt;=</Ltr>,
      accent: "#4F46E5",
      bg: "#EEF2FF",
    }}
    right={{
      sticker: "target",
      title: "5 معاملات متخصصة",
      body: <Ltr accent="#0284C7">BETWEEN , LIKE , IN , IS NULL , IS NOT NULL</Ltr>,
      accent: "#0284C7",
      bg: "#E0F2FE",
    }}
    bottomNote="إجمالي 11 أداة قوية بعد جملة WHERE لتحديد الصفوف بدقة!"
    bottomAccent="#059669"
    bottomSticker="sparkles"
  />
);

export const Scene05BasicOpsDemoBeat = ({ frame, fps, startSec = 7.9, endSec = 23.8, inline = false }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 14, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  const isNeq = frame >= Math.round(11.6 * fps) && frame < Math.round(18.3 * fps);
  const isRange = frame >= Math.round(18.3 * fps);

  return (
    <BeatLayer
      state={wrap}
      style={{
        ...(inline ? { width: "100%", flex: 1 } : { position: "absolute", inset: 0 }),
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 10,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard borderAccent="#4F46E555" bg="#EEF2FF" padding="12px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 9 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 14.2, fontWeight: 900, color: "#312E81" }}>
            معاينة العلامات الست الأساسية داخل جملة <Ltr accent="#4F46E5">WHERE</Ltr>
          </span>
          <AnimatedSticker name="balance_scale" size={36} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, fontFamily: FONT_MONO, fontSize: 12 }}>
          <div style={{ background: !isNeq && !isRange ? "#D1FAE5" : "#ECFDF5", border: `2px solid ${!isNeq && !isRange ? "#059669" : "#05966966"}`, borderRadius: 10, padding: "9px 8px", textAlign: "center" }}>
            <div style={{ fontWeight: 900, color: "#059669" }}>ID = 1</div>
            <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11.4, fontWeight: 800, color: "#065F46", marginTop: 2 }}>يساوي تماماً (=)</div>
          </div>
          <div style={{ background: isNeq ? "#FFE4E6" : "#FFF1F2", border: `2px solid ${isNeq ? "#DC2626" : "#DC262666"}`, borderRadius: 10, padding: "9px 8px", textAlign: "center" }}>
            <div style={{ fontWeight: 900, color: "#DC2626" }}>Dept &lt;&gt; 'HR' / !=</div>
            <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11.4, fontWeight: 800, color: "#991B1B", marginTop: 2 }}>زاويتان متقابلتان أو !=</div>
          </div>
          <div style={{ background: isRange ? "#E0F2FE" : "#F0F9FF", border: `2px solid ${isRange ? "#0284C7" : "#0284C766"}`, borderRadius: 10, padding: "9px 8px", textAlign: "center" }}>
            <div style={{ fontWeight: 900, color: "#0284C7" }}>&gt;, &lt;, &gt;=, &lt;=</div>
            <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11.4, fontWeight: 800, color: "#0369A1", marginTop: 2 }}>مقارنات الأرقام والتواريخ</div>
          </div>
        </div>
      </SurfaceCard>

      <SurfaceCard borderAccent="#05966955" bg="#FFFFFF" padding="12px 14px" style={{ direction: "rtl", display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <AnimatedSticker name="magnifying_glass" size={34} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
            <span style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: "#065F46" }}>
              محاكاة حية لجدول Employee: تصفية الصفوف بالشرط
            </span>
          </div>
          <CalmBadge label="WHERE Filter" accent="#059669" bg="#D1FAE5" />
        </div>
        <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "0.7fr 1fr 1.2fr 1.3fr", gap: 6, fontFamily: FONT_MONO, fontSize: 11.4, fontWeight: 900, textAlign: "center" }}>
          <div style={{ background: "#EEF2FF", color: "#4F46E5", borderRadius: 8, padding: "5px 4px" }}>ID</div>
          <div style={{ background: "#EEF2FF", color: "#4F46E5", borderRadius: 8, padding: "5px 4px" }}>Dept</div>
          <div style={{ background: "#EEF2FF", color: "#4F46E5", borderRadius: 8, padding: "5px 4px" }}>Age</div>
          <div style={{ background: "#EEF2FF", color: "#4F46E5", borderRadius: 8, padding: "5px 4px" }}>Condition Match</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          {[
            { c: ["1 · Ahmed", "IT", "Age = 32", "Dept <> 'HR' & >= 30 ✓"], bg: "#D1FAE5", bd: "#059669" },
            { c: ["2 · Mona", "HR", "Age = 26", "Dept <> 'HR' ✗ (مستبعد)"], bg: "#FFE4E6", bd: "#DC2626" },
            { c: ["3 · Khaled", "Sales", "Age = 35", "Age >= 30 ✓ (تعديل الراتب)"], bg: "#E0F2FE", bd: "#0284C7" },
          ].map((row) => (
            <div key={row.c[0]} dir="ltr" style={{ display: "grid", gridTemplateColumns: "0.7fr 1fr 1.2fr 1.3fr", gap: 6, fontFamily: FONT_AR, fontSize: 11.5, fontWeight: 800, textAlign: "center" }}>
              {row.c.map((cell, ci) => (
                <div key={ci} style={{ background: row.bg, border: `1.5px solid ${row.bd}66`, borderRadius: 8, padding: "6px 5px", color: LIGHT_THEME.textPrimary }}>
                  {cell}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ background: "#FEF3C7", border: "1.5px dashed #D97706", borderRadius: 9, padding: "6px 10px", textAlign: "center", fontFamily: FONT_AR, fontSize: 12.2, fontWeight: 900, color: "#92400E" }}>
          النتيجة: العلامات الست تحدد بدقة أي صف يدخل في <Ltr accent="#D97706">UPDATE / DELETE</Ltr>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene05SpecialOpsPreviewBeat = ({ frame, fps, startSec = 23.5, endSec = 39.25, inline = false }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 14, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  const items = [
    { op: "BETWEEN", ex: "2000 AND 5000", desc: "نطاق بين قيمتين", from: 26.78, to: 29.24, col: "#4F46E5", bg: "#EEF2FF" },
    { op: "LIKE", ex: "'A%' / '%A%'", desc: "كلمات متشابهة", from: 29.24, to: 31.96, col: "#0284C7", bg: "#E0F2FE" },
    { op: "IN", ex: "(1, 7, 9)", desc: "اختيار من قائمة", from: 31.96, to: 33.92, col: "#059669", bg: "#D1FAE5" },
    { op: "IS NULL", ex: "Salary IS NULL", desc: "حقل فارغ", from: 33.92, to: 36.04, col: "#D97706", bg: "#FEF3C7" },
    { op: "IS NOT NULL", ex: "Salary IS NOT NULL", desc: "يحتوي قيمة", from: 36.04, to: 39.14, col: "#DC2626", bg: "#FFE4E6" },
  ];

  return (
    <BeatLayer
      state={wrap}
      style={{
        ...(inline ? { width: "100%", flex: 1 } : { position: "absolute", inset: 0 }),
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <SurfaceCard borderAccent="#0284C755" bg="#FFFFFF" padding="11px 13px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: "#0369A1" }}>
            المعاملات الخمسة المتخصصة (الأداة النشطة تتوهج مع الشرح)
          </span>
          <AnimatedSticker name="target" size={32} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6, textAlign: "center" }}>
          {items.map((it) => {
            const active = frame >= Math.round(it.from * fps) && frame <= Math.round(it.to * fps);
            return (
              <div
                key={it.op}
                style={{
                  background: it.bg,
                  border: `2px solid ${active ? it.col : `${it.col}55`}`,
                  borderRadius: 10,
                  padding: "7px 4px",
                  transform: active ? "scale(1.04)" : "scale(1)",
                  boxShadow: active ? `0 8px 16px -4px ${it.col}44` : undefined,
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 10.6, fontWeight: 900, color: it.col }}>{it.op}</div>
                <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 10.6, fontWeight: 800, color: LIGHT_THEME.textPrimary, marginTop: 2 }}>{it.desc}</div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 9.5, fontWeight: 700, color: LIGHT_THEME.textSecondary, marginTop: 2 }}>{it.ex}</div>
              </div>
            );
          })}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene05Ex8ResultBeat = ({ frame, fps, startSec = 39.0, endSec = 44.85, inline = false }) => (
  <RichMiniTableBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="نتيجة المثال الثامن (Ex8): WHERE Age >= 30"
    badge="Age >= 30 ➔ 5000"
    accent="#059669"
    sticker="check_mark"
    dir="ltr"
    headers={["FullName", "Age", "Old Salary", "New Salary"]}
    rows={[
      { cells: ["Khaled", "35 (>=30 ✓)", "3800", "5000 ✓"], enterSec: startSec, bg: "#D1FAE5", accent: "#059669" },
      { cells: ["Nadia", "30 (>=30 ✓)", "3200", "5000 ✓"], enterSec: startSec + 0.35, bg: "#E0F2FE", accent: "#0284C7" },
      { cells: ["Ahmed", "25 (<30 ✗)", "3000", "3000 (بلا تغيير)"], enterSec: startSec + 0.7, bg: "#FEF3C7", accent: "#D97706" },
    ]}
  />
);

// =========================================================================
// SCENE 06 STORY BEATS (BETWEEN Slider, 110.0/100 Integer Trap, IN 5 Rules)
// =========================================================================

export const Scene06BetweenIntroBeat = ({ frame, fps, endSec = 10.3 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    left={{
      sticker: "chart_up",
      title: "BETWEEN Low AND High",
      body: "نطاق رقمي شامل للطرفين مثل: رواتب بين 2000 و 5000 (زيادة 10%).",
      accent: "#4F46E5",
      bg: "#EEF2FF",
    }}
    right={{
      sticker: "target",
      title: "IN (v1, v2, v3)",
      body: "استهداف قيم منفصلة محددة مثل أرقام الموظفين (1, 7, 9) بأي ترتيب.",
      accent: "#0284C7",
      bg: "#E0F2FE",
    }}
    bottomNote="معاملان يختصران عشرات الشروط المتكررة بسطر أنيق واحد!"
    bottomAccent="#059669"
    bottomSticker="sparkles"
  />
);

export const Scene06RangeSliderBeat = ({ frame, fps, startSec = 10.0, endSec = 21.3, inline = false }) => (
  <RichMiniTableBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="محاكاة النطاق الشامل (Ex9): BETWEEN 2000 AND 5000"
    badge="Low=2000 | High=5000"
    accent="#4F46E5"
    sticker="chart_up"
    dir="ltr"
    headers={["Employee", "Salary", "In Range?", "After +10%"]}
    activeRowIdx={1}
    rows={[
      { cells: ["Ali", "1500", "أقل من 2000 ✗", "1500 (مستبعد)"], enterSec: startSec, bg: "#FFE4E6", accent: "#DC2626" },
      { cells: ["Mona", "3000", "2000..5000 ✓", "3300 (+10% ✓)"], enterSec: startSec + 0.45, bg: "#D1FAE5", accent: "#059669" },
      { cells: ["Tarek", "6500", "أكبر من 5000 ✗", "6500 (مستبعد)"], enterSec: startSec + 0.9, bg: "#FEF3C7", accent: "#D97706" },
    ]}
  />
);

export const Scene06IntDivTrapBeat = ({ frame, fps, startSec = 21.0, endSec = 37.25, inline = false }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    left={{
      sticker: "warning",
      title: "فخ الكتاب: Salary * 110 / 100 ✗",
      body: "في SQL Server قسمة عدد صحيح 110/100 تعطي 1 فقط ← الراتب لا يزيد أبداً!",
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
    right={{
      sticker: "check_mark",
      title: "الحل الصحيح: 110.0 / 100 أو 1.10 ✓",
      body: "وجود .0 يجبر SQL Server على القسمة العشرية فتطبق الزيادة 10% بدقة!",
      accent: "#059669",
      bg: "#D1FAE5",
    }}
  />
);

export const Scene06InMatcherBeat = ({ frame, fps, startSec = 36.95, endSec = 44.05, inline = false }) => (
  <RichMiniTableBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="المثال العاشر (Ex10): اختبار القائمة ID IN (1, 7, 9)"
    badge="Set Match"
    accent="#0284C7"
    sticker="target"
    dir="ltr"
    headers={["ID", "Status with IN (1, 7, 9)", "Result"]}
    rows={[
      { cells: ["1", "موجود في القائمة ✓", "Salary = 4000"], enterSec: startSec, bg: "#D1FAE5", accent: "#059669" },
      { cells: ["4", "غير موجود ✗", "بلا تعديل (يستهدفه NOT IN)"], enterSec: startSec + 0.35, bg: "#FFE4E6", accent: "#DC2626" },
      { cells: ["7 , 9", "موجودان في القائمة ✓", "Salary = 4000"], enterSec: startSec + 0.7, bg: "#E0F2FE", accent: "#0284C7" },
    ]}
  />
);

export const Scene06InFiveRulesBeat = ({ frame, fps, startSec = 43.75, endSec = 53.75, inline = false }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 9 });
  if (!wrap.visible) return null;
  const chips = [
    { t: "1. أقواس ( )", col: "#4F46E5", bg: "#EEF2FF" },
    { t: "2. فاصلة , بين القيم", col: "#0284C7", bg: "#E0F2FE" },
    { t: "3. بأي ترتيب", col: "#059669", bg: "#D1FAE5" },
    { t: "4. تنصيص ' ' للنص والتاريخ", col: "#D97706", bg: "#FEF3C7" },
    { t: "5. NOT IN للعكس", col: "#DC2626", bg: "#FFE4E6" },
  ];

  return (
    <BeatLayer
      state={wrap}
      style={{
        ...(inline ? { width: "100%", flex: 1 } : { position: "absolute", inset: 0 }),
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <SurfaceCard borderAccent="#0284C755" bg="#FFFFFF" padding="10px 12px" style={{ direction: "rtl" }}>
        <div style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: "#0369A1", marginBottom: 7, textAlign: "center" }}>
          القواعد الخمس لمعامل <Ltr accent="#0284C7">IN / NOT IN</Ltr> في الامتحان:
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6, textAlign: "center" }}>
          {chips.map((c) => (
            <div
              key={c.t}
              style={{
                background: c.bg,
                border: `1.5px solid ${c.col}`,
                borderRadius: 10,
                padding: "8px 5px",
                fontFamily: FONT_AR,
                fontSize: 11.4,
                fontWeight: 900,
                color: c.col,
              }}
            >
              {c.t}
            </div>
          ))}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 07 STORY BEATS (LIKE Wildcards % vs _)
// =========================================================================

export const Scene07LikeIntroBeat = ({ frame, fps, endSec = 8.55 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    left={{
      sticker: "cross_mark",
      title: "لا تستخدم = مع الأنماط ✗",
      body: "كتابة FullName = 'A%' تبحث حرفياً عن كلمة A% ولن تجد أحداً!",
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
    right={{
      sticker: "magnifying_glass",
      title: "استخدم LIKE مع % و _ ✓",
      body: "تسمح لك بالبحث في الأعمدة النصية عن البداية أو الوسط أو النهاية.",
      accent: "#0284C7",
      bg: "#E0F2FE",
    }}
    bottomNote="المثال الحادي عشر (Ex11): 3 أنماط أساسية + الفرق بين % و _"
    bottomAccent="#4F46E5"
    bottomSticker="lightbulb"
  />
);

export const Scene07PatternMatchBeat = ({ frame, fps, stage = "starts", startSec, endSec, inline = false }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 14, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  const cfg = {
    starts: {
      title: "تفكيك النمط LIKE 'A%' — يبدأ بحرف A",
      badge: "Starts with A",
      accent: "#4F46E5",
      bg: "#EEF2FF",
      parts: [
        { k: "A", d: "أول حرف ثابت", col: "#4F46E5", bg: "#EDE9FE" },
        { k: "%", d: "أي عدد من الأحرف بعده", col: "#0284C7", bg: "#E0F2FE" },
        { k: "LIKE", d: "بدل = للبحث النصي", col: "#059669", bg: "#D1FAE5" },
      ],
      rows: [
        { cells: ["[A]hmed", "الحرف الأول A ✓", "مقبول (Match)"], bg: "#D1FAE5", accent: "#059669" },
        { cells: ["[A]li / [A]mr", "الحرف الأول A ✓", "مقبول (Match)"], bg: "#E0F2FE", accent: "#0284C7" },
        { cells: ["Mona", "يبدأ بـ M ✗", "مستبعد"], bg: "#FFE4E6", accent: "#DC2626" },
      ],
    },
    contains: {
      title: "تفكيك النمط LIKE '%A%' — يحتوي A في أي موضع",
      badge: "Contains A",
      accent: "#0284C7",
      bg: "#E0F2FE",
      parts: [
        { k: "% قبل", d: "أي أحرف بالبداية", col: "#0284C7", bg: "#EEF2FF" },
        { k: "A", d: "موجود بأي موضع", col: "#059669", bg: "#D1FAE5" },
        { k: "% بعد", d: "أي أحرف بالنهاية", col: "#7C3AED", bg: "#EDE9FE" },
      ],
      rows: [
        { cells: ["S[a]m[a]", "يحتوي A بالوسط والنهاية ✓", "مقبول (Match)"], bg: "#D1FAE5", accent: "#059669" },
        { cells: ["T[a]rek / Om[a]r", "يحتوي A داخل الاسم ✓", "مقبول (Match)"], bg: "#E0F2FE", accent: "#0284C7" },
        { cells: ["Zein", "لا يحتوي A مطلقاً ✗", "مستبعد"], bg: "#FFE4E6", accent: "#DC2626" },
      ],
    },
    ends: {
      title: "تفكيك النمط LIKE '%A' — ينتهي بحرف A",
      badge: "Ends with A",
      accent: "#059669",
      bg: "#D1FAE5",
      parts: [
        { k: "% قبل", d: "أي أحرف بالبداية", col: "#4F46E5", bg: "#EEF2FF" },
        { k: "A", d: "آخر حرف ثابت", col: "#059669", bg: "#D1FAE5" },
        { k: "0+", d: "حتى لو بدون أحرف قبلها", col: "#D97706", bg: "#FEF3C7" },
      ],
      rows: [
        { cells: ["Mon[a]", "ينتهي بحرف A ✓", "مقبول (Match)"], bg: "#D1FAE5", accent: "#059669" },
        { cells: ["Sar[a] / Lail[a]", "ينتهي بحرف A ✓", "مقبول (Match)"], bg: "#E0F2FE", accent: "#0284C7" },
        { cells: ["Ahmed", "ينتهي بـ d ✗", "مستبعد"], bg: "#FFE4E6", accent: "#DC2626" },
      ],
    },
  }[stage];

  return (
    <BeatLayer
      state={wrap}
      style={{
        ...(inline ? { width: "100%", flex: 1 } : { position: "absolute", inset: 0 }),
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 10,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard borderAccent={`${cfg.accent}55`} bg={cfg.bg} padding="11px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <AnimatedSticker name="magnifying_glass" size={34} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
            <span style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{cfg.title}</span>
          </div>
          <CalmBadge label={cfg.badge} accent={cfg.accent} bg="#FFFFFF" />
        </div>
        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, textAlign: "center" }}>
          {cfg.parts.map((pt) => (
            <div key={pt.k} style={{ background: pt.bg, border: `1.5px solid ${pt.col}66`, borderRadius: 10, padding: "8px 6px" }}>
              <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 13.5, fontWeight: 900, color: pt.col }}>{pt.k}</div>
              <div style={{ fontFamily: FONT_AR, fontSize: 11.4, fontWeight: 800, color: LIGHT_THEME.textPrimary, marginTop: 2 }}>{pt.d}</div>
            </div>
          ))}
        </div>
      </SurfaceCard>

      <SurfaceCard borderAccent={`${cfg.accent}55`} bg="#FFFFFF" padding="11px 14px" style={{ direction: "rtl", display: "flex", flexDirection: "column", gap: 7 }}>
        <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr 1fr", gap: 6, fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 900, textAlign: "center" }}>
          <div style={{ background: "#EEF2FF", color: "#4F46E5", borderRadius: 8, padding: "5px 6px" }}>FullName</div>
          <div style={{ background: "#EEF2FF", color: "#4F46E5", borderRadius: 8, padding: "5px 6px" }}>Pattern Analysis</div>
          <div style={{ background: "#EEF2FF", color: "#4F46E5", borderRadius: 8, padding: "5px 6px" }}>Filter Result</div>
        </div>
        {cfg.rows.map((r) => (
          <div key={r.cells[0]} dir="ltr" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr 1fr", gap: 6, fontFamily: FONT_AR, fontSize: 11.8, fontWeight: 800, textAlign: "center" }}>
            {r.cells.map((cell, ci) => (
              <div key={ci} style={{ background: r.bg, border: `1.5px solid ${r.accent}66`, borderRadius: 8, padding: "6px 6px", color: LIGHT_THEME.textPrimary }}>
                {cell}
              </div>
            ))}
          </div>
        ))}
        <div style={{ background: "#FEF3C7", border: "1.5px dashed #D97706", borderRadius: 9, padding: "6px 10px", textAlign: "center", fontFamily: FONT_AR, fontSize: 12, fontWeight: 900, color: "#92400E" }}>
          قاعدة Ex11: نستخدم <Ltr accent="#4F46E5">LIKE</Ltr> مع الأنماط النصية ولا نستخدم <Ltr accent="#DC2626">=</Ltr> مطلقاً!
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene07UnderscoreSideBeat = ({ frame, fps, startSec = 26.76, endSec = 34.92 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="question_mark"
    title="الرمز الثاني: _"
    accent="#DC2626"
    bg="#FFE4E6"
    pills={[
      { label: "يمثل حرفاً واحداً فقط!", col: "#DC2626", bg: "#FFFFFF", enterSec: startSec },
      { label: "عكس % متعددة الأحرف", col: "#991B1B", bg: "#FEF3C7", enterSec: startSec + 0.4 },
    ]}
  />
);

export const Scene07WildcardTesterBeat = ({ frame, fps, startSec = 26.65, endSec = 38.75, inline = false }) => (
  <RichMiniTableBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="مختبر الامتحان: الفرق القاتل بين % و _"
    badge="% vs _"
    accent="#4F46E5"
    sticker="balance_scale"
    dir="ltr"
    headers={["Pattern", "Wildcard Rule", "Test Strings"]}
    rows={[
      { cells: ["'A%'", "0 أو أكثر من أي أحرف", "A ✓ · Ali ✓ · Ahmed ✓"], enterSec: startSec, bg: "#EEF2FF", accent: "#4F46E5" },
      { cells: ["'A_'", "حرف واحد فقط غير محدد", "Al ✓ (حرفان) · Ahmed ✗ (5 أحرف!)"], enterSec: 34.82, bg: "#FFE4E6", accent: "#DC2626" },
    ]}
  />
);

// =========================================================================
// SCENE 08 STORY BEATS (NULL vs 0 vs ' ' Memory Cells & IS NULL Filter)
// =========================================================================

export const Scene08NullQuestionBeat = ({ frame, fps, endSec = 7.18 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="question_mark"
    headerTitle="السؤال الامتحاني الشهير: ما هي القيمة NULL؟"
    headerSub="احذر الخلط بينها وبين الرقم صفر (0) أو المسافة النصية (' ')!"
    accent="#DC2626"
    bg="#FFE4E6"
    tiles={[
      { sticker: "coin", title: "الرقم 0", sub: "قيمة رقمية حقيقية", col: "#0284C7", bg: "#E0F2FE", enterSec: 0.35 },
      { sticker: "writing_hand", title: "المسافة ' '", sub: "حرف نصي مسجل (Space)", col: "#D97706", bg: "#FEF3C7", enterSec: 0.85 },
      { sticker: "stop_sign", title: "القيمة NULL", sub: "لا بيانات مطلقاً!", col: "#DC2626", bg: "#FFE4E6", enterSec: 1.35 },
    ]}
  />
);

export const Scene08MemoryCellsBeat = ({ frame, fps, startSec = 6.9, endSec = 14.6, inline = false }) => (
  <RichMiniTableBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="فحص الذاكرة الداخلية للجدول: 0 مقابل ' ' مقابل NULL"
    badge="Storage Proof"
    accent="#DC2626"
    sticker="monocle"
    dir="ltr"
    headers={["Stored Value", "Type / Meaning", "Equals NULL?"]}
    rows={[
      { cells: ["0", "قيمة رقمية مسجلة (صفر)", "لا يساوي NULL ✗"], enterSec: startSec, bg: "#E0F2FE", accent: "#0284C7" },
      { cells: ["' ' (Space)", "حرف مسافة مخزن فعلياً", "لا يساوي NULL ✗"], enterSec: startSec + 0.4, bg: "#FEF3C7", accent: "#D97706" },
      { cells: ["NULL", "حقل خالٍ غير معرف أصلاً", "يُختبر بـ IS NULL ✓"], enterSec: startSec + 0.8, bg: "#FFE4E6", accent: "#DC2626" },
    ]}
  />
);

export const Scene08IsNullFilterBeat = ({ frame, fps, startSec = 14.3, endSec = 22.55, inline = false }) => (
  <RichMiniTableBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="تنفيذ WHERE Salary IS NULL — تحديث غير المسجل فقط!"
    badge="IS NULL ✓"
    accent="#059669"
    sticker="check_mark"
    dir="ltr"
    headers={["Emp", "Before Salary", "After SET Salary = 1000"]}
    activeRowIdx={0}
    rows={[
      { cells: ["Salma", "NULL (بلا راتب)", "1000 ✓ تم التحديث"], enterSec: startSec, bg: "#D1FAE5", accent: "#059669" },
      { cells: ["Karim", "0 (راتب صفر)", "0 (لم يتأثر — ليس NULL!)"], enterSec: startSec + 0.4, bg: "#E0F2FE", accent: "#0284C7" },
    ]}
  />
);

export const Scene08IsNotNullFilterBeat = ({ frame, fps, startSec = 22.25, endSec = 29.38, inline = false }) => (
  <RichMiniTableBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="عكس الشرط: WHERE Salary IS NOT NULL"
    badge="IS NOT NULL"
    accent="#0284C7"
    sticker="magnifying_glass"
    dir="ltr"
    headers={["Emp", "Salary", "Returned by IS NOT NULL?"]}
    rows={[
      { cells: ["Ahmed / Karim", "3000 / 0", "✓ تحتوي قيمة فعلية (تُعرض)"], enterSec: startSec, bg: "#D1FAE5", accent: "#059669" },
      { cells: ["NewJoiner", "NULL", "✗ قيمة خالية (تُستبعد)"], enterSec: startSec + 0.4, bg: "#FFE4E6", accent: "#DC2626" },
    ]}
  />
);

export const Scene08EqualsNullTrapBeat = ({ frame, fps, startSec = 29.1, endSec = 35.35, inline = false }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    left={{
      sticker: "cross_mark",
      title: "✗ WHERE Salary = NULL",
      body: "خطأ شائع بالامتحان! المقارنة بـ = مع NULL تفشل دائماً ولا ترجع أي صف!",
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
    right={{
      sticker: "check_mark",
      title: "✓ WHERE Salary IS NULL",
      body: "الطريقة الصحيحة الوحيدة لاختبار القيم الخالية هي IS NULL / IS NOT NULL!",
      accent: "#059669",
      bg: "#D1FAE5",
    }}
  />
);

// =========================================================================
// SCENE 09 STORY BEATS (AND, OR, NOT Logical Gates + Ex12–Ex17)
// =========================================================================

export const Scene09LogicIntroBeat = ({ frame, fps, endSec = 6.68 }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    title="دمج أكثر من شرط داخل WHERE بالمعاملات المنطقية الثلاثة"
    accent="#4F46E5"
    bg="#EEF2FF"
    steps={[
      { sticker: "linked_paperclips", title: "AND (تقاطع)", sub: "تحقق جميع الشروط معاً", col: "#4F46E5", enterSec: 0.35 },
      { sticker: "sparkles", title: "OR (اتحاد)", sub: "يكفي شرط واحد فقط", col: "#059669", enterSec: 0.85 },
      { sticker: "warning", title: "NOT (نفي)", sub: "يعكس النتيجة المنطقية", col: "#DC2626", enterSec: 1.35 },
    ]}
    bottomNote="الأمثلة 12 – 17 توضح استخدام كل معامل عملياً!"
    bottomSticker="laptop"
  />
);

export const Scene09GateSideBeat = ({ frame, fps, which = "or", startSec, endSec }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker={which === "or" ? "sparkles" : "warning"}
    title={which === "or" ? "المعامل OR" : "المعامل NOT"}
    accent={which === "or" ? "#059669" : "#DC2626"}
    bg={which === "or" ? "#ECFDF5" : "#FFE4E6"}
    pills={[
      {
        label: which === "or" ? "اتحاد: يكفي شرط واحد" : "نفي: عكس الشرط",
        col: which === "or" ? "#059669" : "#DC2626",
        bg: "#FFFFFF",
        enterSec: startSec,
      },
    ]}
  />
);

export const Scene09AndTruthBeat = ({ frame, fps, startSec = 6.45, endSec = 11.45, inline = false }) => (
  <RichMiniTableBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="بوابة AND: تضييق النطاق (يشترط تحقق كل الشروط معاً)"
    badge="C1 ∧ C2"
    accent="#4F46E5"
    sticker="linked_paperclips"
    dir="ltr"
    headers={["Condition 1", "Condition 2", "AND Result"]}
    rows={[
      { cells: ["True ✓", "True ✓", "True ✓ (يُحدث الصف)"], enterSec: startSec, bg: "#D1FAE5", accent: "#059669" },
      { cells: ["True ✓", "False ✗", "False ✗ (يُستبعد)"], enterSec: startSec + 0.4, bg: "#FFE4E6", accent: "#DC2626" },
    ]}
  />
);

export const Scene09AndExamplesBeat = ({ frame, fps, startSec = 11.2, endSec = 27.32, inline = false }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="أمثلة AND (تضييق النطاق بتحقق الشرطين معاً):"
    accent="#4F46E5"
    bg="#EEF2FF"
    steps={[
      {
        sticker: "target",
        title: "Ex12: شرطان معاً",
        sub: "Salary IS NULL AND Age > 30",
        col: "#4F46E5",
        enterSec: startSec,
        activeFrom: 11.32,
        activeTo: 17.82,
      },
      {
        sticker: "writing_hand",
        title: "Ex13: سارة ناصر",
        sub: "تحديث الراتب والقسم معاً",
        col: "#0284C7",
        enterSec: startSec + 0.4,
        activeFrom: 17.82,
        activeTo: 22.62,
      },
      {
        sticker: "chart_up",
        title: "Ex14: تاريخ الالتحاق",
        sub: "زيادة رواتب الملتحقين بعد تاريخ محدد",
        col: "#059669",
        enterSec: startSec + 0.8,
        activeFrom: 22.62,
        activeTo: 27.2,
      },
    ]}
  />
);

export const Scene09OrMergeBeat = ({ frame, fps, startSec = 27.05, endSec = 37.9, inline = false }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    left={{
      sticker: "package_box",
      title: "Dept = 'Sales' ∪ 'Marketing'",
      body: "OR توسّع النطاق: يكفي انتماء الموظف لأي من القسمين!",
      accent: "#0284C7",
      bg: "#E0F2FE",
    }}
    right={{
      sticker: "check_mark",
      title: "➔ توحيد إلى 'Business'",
      body: "Ex15 & Ex16: دمج موظفي المبيعات والتسويق في قسم الأعمال.",
      accent: "#059669",
      bg: "#D1FAE5",
    }}
  />
);

export const Scene09NotFlipBeat = ({ frame, fps, startSec = 37.65, endSec = 46.95, inline = false }) => (
  <RichMiniTableBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="المثال السابع عشر (Ex17): تأثير NOT Age < 30"
    badge="Age >= 30 ✓"
    accent="#DC2626"
    sticker="warning"
    dir="ltr"
    headers={["Age", "Age < 30?", "NOT (Age < 30)", "Bonus = 500?"]}
    rows={[
      { cells: ["25", "True", "False ✗", "لا يحصل على مكافأة"], enterSec: startSec, bg: "#FFE4E6", accent: "#DC2626" },
      { cells: ["30 / 35", "False", "True ✓", "Bonus = 500 ✓ (30 فأكثر)"], enterSec: startSec + 0.45, bg: "#D1FAE5", accent: "#059669" },
    ]}
  />
);

// =========================================================================
// SCENE 10 STORY BEATS (Precedence Pyramid & Silent Parentheses Bug Ex18)
// =========================================================================

export const Scene10DangerIntroBeat = ({ frame, fps, endSec = 8.7 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="police_light"
    headerTitle="تحذير: أخطر جزء في الفصل الرابع وهدف مفضل للامتحانات!"
    headerSub="قواعد أسبقية المعاملات عند غياب الأقواس — وكيف يقلب قوس واحد المعنى بصمت"
    accent="#DC2626"
    bg="#FFE4E6"
    tiles={[
      { sticker: "brain", title: "ترتيب صارم", sub: "المقارنة ← NOT ← AND ← OR", col: "#4F46E5", bg: "#EEF2FF", enterSec: 0.35 },
      { sticker: "star", title: "الأقواس ( ) أولاً", sub: "تكسر وتعيد ترتيب الأولويات", col: "#7C3AED", bg: "#EDE9FE", enterSec: 0.85 },
      { sticker: "warning", title: "خطأ منطقي صامت", sub: "0 Syntax Error — بيانات خطأ!", col: "#DC2626", bg: "#FFE4E6", enterSec: 1.35 },
    ]}
    footerIcon="exclamation"
    footerText="ركز في المثال الثامن عشر (Ex18) جيداً!"
  />
);

export const Scene10OrderPreviewBeat = ({ frame, fps, startSec = 8.4, endSec = 24.55, inline = false }) => {
  const parensTime = frame >= Math.round(20.02 * fps);
  return (
    <RichStepFlowBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      inline={inline}
      title={parensTime ? "👑 الأقواس ( ) تدخل القمة وتكسر الترتيب الافتراضي!" : "كيف ينفذ محرك SQL الشروط بدون أقواس:"}
      accent={parensTime ? "#7C3AED" : "#0284C7"}
      bg={parensTime ? "#EDE9FE" : "#E0F2FE"}
      steps={[
        { sticker: "balance_scale", title: "1. المقارنة", sub: "=, >, <, IS NULL", col: "#0284C7", enterSec: startSec, activeFrom: 11.88, activeTo: 14.02 },
        { sticker: "stop_sign", title: "2. NOT", sub: "النفي المنطقي", col: "#DC2626", enterSec: startSec + 0.35, activeFrom: 14.02, activeTo: 15.4 },
        { sticker: "linked_paperclips", title: "3. AND", sub: "قبل OR دائماً", col: "#059669", enterSec: startSec + 0.7, activeFrom: 15.4, activeTo: 17.18 },
        { sticker: "sparkles", title: "4. OR", sub: "الأخيرة دائماً", col: "#D97706", enterSec: startSec + 1.05, activeFrom: 17.18, activeTo: 20.02 },
      ]}
      bottomNote={parensTime ? "الأقواس ( ) تملك الأولوية القصوى رقم 0!" : "احفظ الترتيب بالضبط: المقارنة ➔ NOT ➔ AND ➔ OR"}
      bottomSticker={parensTime ? "star" : "lightbulb"}
    />
  );
};

export const Scene10EvalStepsBeat = ({ frame, fps, startSec = 24.3, endSec = 35.4, inline = false }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="تتبع تنفيذ المثال 18 الصحيح: (NOT Age < 30 OR FullName = 'Ahmed') AND SALARY IS NULL"
    accent="#059669"
    bg="#ECFDF5"
    steps={[
      { sticker: "stop_sign", title: "1. NOT داخل ()", sub: "NOT Age < 30", col: "#DC2626", enterSec: startSec, activeFrom: 31.82, activeTo: 32.88 },
      { sticker: "sparkles", title: "2. OR داخل ()", sub: "أو اسمه أحمد", col: "#0284C7", enterSec: startSec + 0.35, activeFrom: 32.88, activeTo: 34.5 },
      { sticker: "check_mark", title: "3. AND بالخارج", sub: "وراتبه NULL", col: "#059669", enterSec: startSec + 0.7, activeFrom: 34.5, activeTo: 35.26 },
    ]}
  />
);

export const Scene10SilentBugAlertBeat = ({ frame, fps, startSec = 35.15, endSec = 50.35, inline = false }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    left={{
      sticker: "check_mark",
      title: "نحوياً (Syntax): كلاهما صحيح ✓",
      body: "لن يظهر لك SQL Server أي رسالة Syntax Error عند إخراج NOT خارج القوسين!",
      accent: "#D97706",
      bg: "#FEF3C7",
    }}
    right={{
      sticker: "warning",
      title: "النتيجة: فساد بيانات صامت ✗",
      body: "ينفي الشرطين معاً (ليس < 30 ولا اسمه أحمد) ويحدث صفوفاً خاطئة بصمت تام!",
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
  />
);

// =========================================================================
// SCENE 11 STORY BEATS (DELETE Syntax, Wipe Trap, Ex19/20, vs UPDATE)
// =========================================================================

export const Scene11DeleteSyntaxBeat = ({ frame, fps, endSec = 11.5 }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    title="الأمر الثالث في DML: أمر الحذف DELETE"
    accent="#DC2626"
    bg="#FFE4E6"
    steps={[
      { sticker: "cross_mark", title: "1. DELETE FROM", sub: "بدء جملة الحذف", col: "#DC2626", enterSec: 0.35, activeFrom: 7.28, activeTo: 8.32 },
      { sticker: "books", title: "2. اسم الجدول", sub: "مثل Employee", col: "#4F46E5", enterSec: 0.85, activeFrom: 8.32, activeTo: 9.64 },
      { sticker: "target", title: "3. WHERE الشرط", sub: "لتحديد السجل بدقة!", col: "#059669", enterSec: 1.35, activeFrom: 9.64, activeTo: 11.36 },
    ]}
    bottomNote="DELETE يحذف صفاً أو أكثر من الجدول دون هدم هيكل الجدول!"
    bottomSticker="lightbulb"
  />
);

export const Scene11DeleteNoWhereBeat = ({ frame, fps, startSec = 11.2, endSec = 21.0, inline = false }) => (
  <RichMiniTableBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="تحذير DELETE FROM Employee بدون WHERE!"
    badge="WIPES ALL ROWS!"
    accent="#DC2626"
    sticker="stop_sign"
    dir="ltr"
    headers={["ID", "FullName", "Result without WHERE"]}
    rows={[
      { cells: ["1", "Ahmed", "ممسوح بالكامل ✕"], enterSec: startSec, bg: "#FFE4E6", accent: "#DC2626" },
      { cells: ["2", "Mona", "ممسوح بالكامل ✕"], enterSec: startSec + 0.35, bg: "#FFE4E6", accent: "#DC2626" },
      { cells: ["103", "Sami", "ممسوح بالكامل ✕ (الجدول فارغ تماماً!)"], enterSec: startSec + 0.7, bg: "#FFE4E6", accent: "#DC2626" },
    ]}
  />
);

export const Scene11Ex19Ex20TableBeat = ({ frame, fps, startSec = 20.75, endSec = 34.6, inline = false }) => {
  const isEx20 = frame >= Math.round(25.18 * fps);
  return (
    <RichMiniTableBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      inline={inline}
      title={isEx20 ? "المثال 20: أسبقية NOT قبل AND مع DELETE" : "المثال 19: حذف موظف محدد بشرط WHERE ID = 103"}
      badge={isEx20 ? "Ex20: NOT قبل AND" : "Ex19: ID = 103"}
      accent={isEx20 ? "#7C3AED" : "#059669"}
      sticker={isEx20 ? "brain" : "target"}
      dir="ltr"
      headers={["ID", "Department", "Salary", "Deleted?"]}
      rows={[
        { cells: ["103", "Sales", "4500", "✓ محذوف في Ex19"], enterSec: startSec, bg: "#FEF3C7", accent: "#D97706" },
        { cells: ["108", "IT (NOT HR ✓)", "2500 (<3000 ✓)", "✓ محذوف في Ex20"], enterSec: 25.18, bg: "#FFE4E6", accent: "#DC2626" },
        { cells: ["109", "HR (NOT HR ✗)", "2200", "✗ محمي (لا يُحذف)"], enterSec: 25.6, bg: "#D1FAE5", accent: "#059669" },
      ]}
    />
  );
};

export const Scene11UpdateVsDeleteVisualBeat = ({ frame, fps, startSec = 34.3, endSec = 54.6, inline = false }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    left={{
      sticker: "pencil",
      title: "UPDATE: تعديل داخل الصف",
      body: "يبقي الصف موجوداً ويغيّر قيم أعمدته — وبدون WHERE يعدّل الجدول كله!",
      accent: "#0284C7",
      bg: "#E0F2FE",
    }}
    right={{
      sticker: "cross_mark",
      title: "DELETE: إزالة الصف كاملاً",
      body: "يزيل الصف بالكامل دون هدم الجدول — وبدون WHERE يمسح كل الصفوف!",
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
  />
);

// =========================================================================
// SCENE 12 STORY BEATS (Eng. Amira SSMS Lab, USE/INSERT/SELECT, Phone VARCHAR)
// =========================================================================

export const Scene12AmiraLabRoadmapBeat = ({ frame, fps, endSec = 15.85 }) => {
  const wrap = getBeatState(frame, fps, 0.2, endSec, { enterDistance: 16, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  const tiles = [
    { sticker: "books", title: "1. بناء القاعدة", sub: "من 5 إلى 7 جداول", col: "#4F46E5", bg: "#EEF2FF", enterSec: 0.35, from: 4.2, to: 9.2 },
    { sticker: "writing_hand", title: "2. تنفيذ 15 INSERT", sub: "إدخال بيانات حقيقية", col: "#059669", bg: "#D1FAE5", enterSec: 0.85, from: 9.2, to: 12.48 },
    { sticker: "rocket", title: "3. التحضير لـ UPDATE", sub: "والإرسال على الإيميل", col: "#0284C7", bg: "#E0F2FE", enterSec: 1.35, from: 12.48, to: 15.7 },
  ];

  return (
    <BeatLayer
      state={wrap}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 11,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent="#05966955"
        bg="#ECFDF5"
        padding="12px 15px"
        style={{ direction: "rtl", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}
      >
        <div style={{ fontFamily: FONT_AR }}>
          <div style={{ fontSize: 16, fontWeight: 900, color: "#065F46" }}>
            ربط الفصل الرابع بتكليف السكشن للمهندسة أميرة
          </div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: "#047857", marginTop: 2 }}>
            خطوات تسليم مشروعك العملي على SQL Server Management Studio
          </div>
        </div>
        <AnimatedSticker name="laptop" size={46} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
      </SurfaceCard>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 9 }}>
        {tiles.map((t) => {
          const tSt = getBeatState(frame, fps, t.enterSec, endSec, { enterDistance: 12, exitFrames: 8 });
          const entered = tSt.visible;
          const isActive = frame >= Math.round(t.from * fps) && frame <= Math.round(t.to * fps);
          return (
            <div
              key={t.title}
              style={{
                opacity: entered ? tSt.opacity : 0.25,
                transform: entered
                  ? `translateY(${tSt.translateY.toFixed(2)}px) scale(${(isActive ? 1.03 : tSt.scale).toFixed(4)})`
                  : "scale(0.95)",
              }}
            >
              <SurfaceCard
                borderAccent={isActive ? t.col : `${t.col}55`}
                bg={t.bg}
                padding="12px 9px"
                style={{
                  direction: "rtl",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 6,
                  fontFamily: FONT_AR,
                  boxShadow: isActive ? `0 10px 22px -6px ${t.col}40` : undefined,
                }}
              >
                <AnimatedSticker name={t.sticker} size={46} delay={tSt.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
                <div style={{ fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{t.title}</div>
                <div style={{ fontSize: 11.6, fontWeight: 700, color: t.col }}>{t.sub}</div>
              </SurfaceCard>
            </div>
          );
        })}
      </div>

      <SurfaceCard
        borderAccent="#05966966"
        bg="#D1FAE5"
        padding="9px 14px"
        style={{ direction: "rtl", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
      >
        <AnimatedSticker name="check_mark" size={30} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        <span style={{ fontFamily: FONT_AR, fontSize: 13.2, fontWeight: 900, color: "#065F46" }}>
          لقطة شاشة المعمل (2026-11-15): تطبيق عملي داخل SSMS!
        </span>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene12SsmsStepsBeat = ({ frame, fps, startSec = 15.55, endSec = 29.1, inline = false }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="تسلسل التنفيذ داخل SQL Server Management Studio (SSMS):"
    accent="#0284C7"
    bg="#E0F2FE"
    steps={[
      { sticker: "optical_disk", title: "1. USE DB", sub: "اختيار قاعدة البيانات", col: "#4F46E5", enterSec: startSec, activeFrom: 19.78, activeTo: 23.16 },
      { sticker: "writing_hand", title: "2. INSERT INTO", sub: "تحديد الأعمدة و ' '", col: "#059669", enterSec: startSec + 0.4, activeFrom: 23.16, activeTo: 28.94 },
      { sticker: "magnifying_glass", title: "3. SELECT *", sub: "عرض وتأكد من الصفوف", col: "#0284C7", enterSec: startSec + 0.8, activeFrom: 28.94, activeTo: 29.1 },
    ]}
  />
);

export const Scene12PhoneTypeLessonBeat = ({ frame, fps, startSec = 28.8, endSec = 48.85, inline = false }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    left={{
      sticker: "cross_mark",
      title: "✗ رقم الهاتف كـ INT (بدون ' ')",
      body: "01000000000 يُحفظ 1000000000 — يحذف النظام الصفر على اليسار فوراً!",
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
    right={{
      sticker: "check_mark",
      title: "✓ الهاتف كـ VARCHAR بين ' '",
      body: "'01000000000' يحفظ الصفر على اليسار كاملاً كما في لقطة المعمل!",
      accent: "#059669",
      bg: "#D1FAE5",
    }}
  />
);

// =========================================================================
// SCENE 13 STORY BEATS (5 Chapter 4 Review Questions & Visual Answer Flashcards)
// =========================================================================

export const Scene13ReviewIntroBeat = ({ frame, fps, endSec = 6.05 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="books"
    headerTitle="مراجعة أسئلة نهاية الفصل الرابع الخمسة (صفحة 16)"
    headerSub="الربط السريع بين كل سؤال والمثال العملي المطابق له قبل الاختبار"
    accent="#4F46E5"
    bg="#EEF2FF"
    tiles={[
      { sticker: "warning", title: "WHERE & Precedence", sub: "مثال 6 ومثال 18", col: "#DC2626", bg: "#FFE4E6", enterSec: 0.35 },
      { sticker: "linked_paperclips", title: "AND vs OR", sub: "مثال 12 / 15", col: "#0284C7", bg: "#E0F2FE", enterSec: 0.85 },
      { sticker: "balance_scale", title: "DML & DELETE", sub: "شكل 4-1 ومثال 19/20", col: "#059669", bg: "#D1FAE5", enterSec: 1.35 },
    ]}
  />
);

export const Scene13AnswerFlashcardBeat = ({ frame, fps, stage = "q1", startSec, endSec, inline = false }) => {
  if (stage === "q1") {
    const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 14, exitFrames: 9 });
    if (!wrap.visible) return null;
    const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

    return (
      <BeatLayer
        state={wrap}
        style={{
          ...(inline ? { width: "100%", flex: 1 } : { position: "absolute", inset: 0 }),
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 10,
          pointerEvents: "none",
        }}
      >
        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <SurfaceCard
            borderAccent="#059669"
            bg="#D1FAE5"
            padding="12px 12px"
            style={{
              direction: "rtl",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 6,
              fontFamily: FONT_AR,
            }}
          >
            <AnimatedSticker name="check_mark" size={44} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
            <div style={{ fontSize: 14, fontWeight: 900, color: "#059669" }}>مع WHERE ✓ تعديل صف محدد فقط</div>
            <div style={{ fontSize: 12.2, fontWeight: 700, color: "#065F46", lineHeight: 1.45 }}>
              <Ltr accent="#059669">WHERE ID = 1</Ltr> يحصر <Ltr accent="#0284C7">UPDATE / DELETE</Ltr> في السجل المستهدف بأمان تام.
            </div>
          </SurfaceCard>

          <SurfaceCard
            borderAccent="#DC2626"
            bg="#FFE4E6"
            padding="12px 12px"
            style={{
              direction: "rtl",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 6,
              fontFamily: FONT_AR,
            }}
          >
            <AnimatedSticker name="police_light" size={44} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
            <div style={{ fontSize: 14, fontWeight: 900, color: "#DC2626" }}>بدون WHERE ✗ تدمير الجدول كاملاً</div>
            <div style={{ fontSize: 12.2, fontWeight: 700, color: "#991B1B", lineHeight: 1.45 }}>
              غياب الشرط يطبق التعديل أو الحذف على 100% من صفوف الجدول دفعة واحدة!
            </div>
          </SurfaceCard>
        </div>

        <SurfaceCard borderAccent="#DC262655" bg="#FFFFFF" padding="11px 14px" style={{ direction: "rtl", display: "flex", flexDirection: "column", gap: 7 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <AnimatedSticker name="warning" size={32} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
              <span style={{ fontFamily: FONT_AR, fontSize: 13.6, fontWeight: 900, color: "#991B1B" }}>
                مقارنة أثر التنفيذ على جدول Employee (مثال 6)
              </span>
            </div>
            <CalmBadge label="WHERE Safety" accent="#DC2626" bg="#FFE4E6" />
          </div>
          <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "0.7fr 1.1fr 1.2fr", gap: 6, fontFamily: FONT_MONO, fontSize: 11.4, fontWeight: 900, textAlign: "center" }}>
            <div style={{ background: "#EEF2FF", color: "#4F46E5", borderRadius: 8, padding: "5px" }}>Row</div>
            <div style={{ background: "#D1FAE5", color: "#059669", borderRadius: 8, padding: "5px" }}>With WHERE ID=1 ✓</div>
            <div style={{ background: "#FFE4E6", color: "#DC2626", borderRadius: 8, padding: "5px" }}>Without WHERE ✗</div>
          </div>
          {[
            { row: "1 · Ahmed", safe: "Ahmed ➔ 4500 ✓", unsafe: "UnKnown / Jeddah ✗", sBg: "#D1FAE5", uBg: "#FFE4E6" },
            { row: "2 · Mona", safe: "Mona (سليم 100%)", unsafe: "UnKnown / Jeddah ✗", sBg: "#E0F2FE", uBg: "#FFE4E6" },
            { row: "3 · Omar", safe: "Omar (سليم 100%)", unsafe: "UnKnown / Jeddah ✗", sBg: "#E0F2FE", uBg: "#FFE4E6" },
          ].map((r) => (
            <div key={r.row} dir="ltr" style={{ display: "grid", gridTemplateColumns: "0.7fr 1.1fr 1.2fr", gap: 6, fontFamily: FONT_AR, fontSize: 11.6, fontWeight: 800, textAlign: "center" }}>
              <div style={{ background: "#EEF2FF", border: "1.5px solid #4F46E555", borderRadius: 8, padding: "6px 5px", color: LIGHT_THEME.textPrimary }}>{r.row}</div>
              <div style={{ background: r.sBg, border: "1.5px solid #05966966", borderRadius: 8, padding: "6px 5px", color: "#065F46" }}>{r.safe}</div>
              <div style={{ background: r.uBg, border: "1.5px solid #DC262666", borderRadius: 8, padding: "6px 5px", color: "#991B1B" }}>{r.unsafe}</div>
            </div>
          ))}
        </SurfaceCard>
      </BeatLayer>
    );
  }

  const cards = {
    q2: {
      sticker: "linked_paperclips",
      title: "إجابة س2 (مثال 12 / 15): AND مقابل OR",
      accent: "#0284C7",
      bg: "#E0F2FE",
      left: "AND (تضييق النطاق): تشترط تحقق جميع الشروط معاً (تقاطع).",
      right: "OR (توسيع النطاق): يكفي تحقق شرط واحد فقط (اتحاد).",
    },
    q3: {
      sticker: "brain",
      title: "إجابة س3 (مثال 18): أسبقية المعاملات والخطأ الصامت",
      accent: "#7C3AED",
      bg: "#EDE9FE",
      left: "الترتيب: () ➔ المقارنة ➔ NOT ➔ AND ➔ OR.",
      right: "نقل قوس لا يظهر Syntax Error بل يعدّل بيانات خاطئة بصمت!",
    },
    q4: {
      sticker: "zap",
      title: "إجابة س4 (شكل 4-1): لماذا نحتاج لغة DML؟",
      accent: "#059669",
      bg: "#D1FAE5",
      left: "بدون DML: تبقى الجداول مجرد مستودعات صماء جامدة.",
      right: "مع DML: إضافة (INSERT) وتعديل (UPDATE) وحذف (DELETE) حية!",
    },
    q5: {
      sticker: "balance_scale",
      title: "إجابة س5 (مثال 19/20): المقارنة بين UPDATE و DELETE",
      accent: "#4F46E5",
      bg: "#EEF2FF",
      left: "UPDATE يعدّل قيماً داخل صف قائم · DELETE يزيل الصف كاملاً.",
      right: "كلاهما DML ويعتمد على WHERE — وإجاباتها كاملة في النوت بوك!",
    },
  };
  const c = cards[stage];
  return (
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      inline={inline}
      left={{ sticker: c.sticker, title: c.title, body: c.left, accent: c.accent, bg: c.bg }}
      right={{ sticker: "check_mark", title: "الخلاصة الامتحانية ✓", body: c.right, accent: "#059669", bg: "#ECFDF5" }}
    />
  );
};

// =========================================================================
// SCENE 14 STORY BEATS (100% Completion Celebration & Quiz Launch)
// =========================================================================

export const Scene14CelebrationGridBeat = ({ frame, fps, endSec = 6.45 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="party_popper"
    headerTitle="ألف مبروك! أتممت المنهج كاملاً بنسبة 100%!"
    headerSub="رحلة متكاملة من المفاهيم و ERD حتى DDL و DML ومشروع السكشن"
    accent="#059669"
    bg="#ECFDF5"
    tiles={[
      { sticker: "gold_medal", title: "الفصل 1 & 2", sub: "ERD + SQL الوصفية", col: "#D97706", bg: "#FEF3C7", enterSec: 0.35 },
      { sticker: "gear", title: "الفصل 3 (DDL)", sub: "الجداول والقيود الستة", col: "#4F46E5", bg: "#EEF2FF", enterSec: 0.8 },
      { sticker: "trophy", title: "الفصل 4 (DML)", sub: "المعالجة + مشروع SSMS", col: "#059669", bg: "#D1FAE5", enterSec: 1.25 },
    ]}
    footerIcon="confetti_ball"
    footerText="100% تغطية شاملة لكل محاضرات وسكاشن مادة قواعد البيانات!"
  />
);

export const Scene14NotesAndSectionsBeat = ({ frame, fps, startSec = 6.15, endSec = 10.0, inline = false }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    left={{
      sticker: "books",
      title: "الفصول الأربعة كاملة ✓",
      body: "تغطية 100% للمنهج النظري والعملي بدون أي نقص.",
      accent: "#4F46E5",
      bg: "#EEF2FF",
    }}
    right={{
      sticker: "graduation_cap",
      title: "المحاضرات والسكاشن ✓",
      body: "كل مذكرات المحاضرة وتكليفات المعمل مدمجة معك خطوة بخطوة.",
      accent: "#059669",
      bg: "#D1FAE5",
    }}
  />
);

export const Scene14TrapsNotebookBeat = ({ frame, fps, startSec = 9.75, endSec = 14.78, inline = false }) => (
  <RichMiniTableBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="جدول فخاخ بنك الأسئلة في نهاية النوت بوك (راجعها دائماً!)"
    badge="Notebook Traps"
    accent="#DC2626"
    sticker="warning"
    dir="ltr"
    headers={["Trap", "Wrong ✗", "Exam-Safe ✓"]}
    rows={[
      { cells: ["WHERE", "نسيانها مع UPDATE/DELETE", "تحديد الصفوف بوضوح"], enterSec: startSec, bg: "#FFE4E6", accent: "#DC2626" },
      { cells: ["Precedence", "NOT (A OR B) بالخطأ", "() ➔ المقارنة ➔ NOT ➔ AND ➔ OR"], enterSec: startSec + 0.35, bg: "#FEF3C7", accent: "#D97706" },
      { cells: ["Types & Math", "110/100 أو INT phone", "110.0/100 و VARCHAR '010...'"], enterSec: startSec + 0.7, bg: "#D1FAE5", accent: "#059669" },
    ]}
  />
);

export const Scene14Project15InsertsBeat = ({ frame, fps, startSec = 14.5, endSec = 17.88, inline = false }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="واجبك العملي في المشروع على SSMS:"
    accent="#0284C7"
    bg="#E0F2FE"
    steps={[
      { sticker: "books", title: "5–7 جداول", sub: "هيكل القاعدة", col: "#4F46E5", enterSec: startSec },
      { sticker: "writing_hand", title: "15 أمر INSERT", sub: "تعبئة البيانات", col: "#059669", enterSec: startSec + 0.35 },
      { sticker: "laptop", title: "تشغيل SELECT *", sub: "مراجعة النتائج", col: "#0284C7", enterSec: startSec + 0.7 },
    ]}
  />
);

export const Scene14QuizCountdownLaunchBeat = ({ frame, fps, startSec = 17.6, endSec = 22.32, inline = false }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    left={{
      sticker: "target",
      title: "14 سؤالاً تفاعلياً في انتظارك!",
      body: "صح أم خطأ · اختيار من متعدد · تطبيق عملي على DML والأسبقية.",
      accent: "#7C3AED",
      bg: "#EDE9FE",
    }}
    right={{
      sticker: "rocket",
      title: "انطلق لاختبار جاهزيتك الآن!",
      body: "أثبت إتقانك الكامل واحصل على الدرجة النهائية في المادة!",
      accent: "#059669",
      bg: "#D1FAE5",
    }}
  />
);
