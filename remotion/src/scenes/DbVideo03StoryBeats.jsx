import React from "react";
import {
  AnimatedSticker,
  BeatLayer,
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
// SCENE 01 STORY BEATS (Welcome DDL, PK Exam Paper Cue, Step-by-Step)
// =========================================================================

export const Scene01WelcomeDdlBeat = ({ frame, fps, endSec = 14.52 }) => {
  const wrap = getBeatState(frame, fps, 0.2, endSec, { enterDistance: 16, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  const tiles = [
    {
      sticker: "gear",
      title: "الفصل الثالث: DDL",
      sub: "لغة تعريف وبناء الهياكل",
      col: "#4F46E5",
      bg: "#EEF2FF",
      enterSec: 0.35,
      activeFrom: 4.84,
      activeTo: 9.88,
    },
    {
      sticker: "lightbulb",
      title: "تركات المحاضرة",
      sub: "دمج كل الأسرار العملية",
      col: "#0284C7",
      bg: "#E0F2FE",
      enterSec: 0.85,
      activeFrom: 9.88,
      activeTo: 12.9,
    },
    {
      sticker: "trophy",
      title: "سؤال الفاينال",
      sub: "مضمون 100% في الامتحان",
      col: "#059669",
      bg: "#D1FAE5",
      enterSec: 1.35,
      activeFrom: 1.78,
      activeTo: 4.84,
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
        borderAccent="#4F46E566"
        bg="#EEF2FF"
        padding="16px 18px"
        style={{
          direction: "rtl",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ fontFamily: FONT_AR, flex: 1 }}>
          <div style={{ fontSize: 19, fontWeight: 900, color: "#1E1B4B" }}>
            أهلاً بكم في الفيديو الثالث — الأهم عملياً للفاينال!
          </div>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: "#4338CA", marginTop: 4 }}>
            شرح شامل للفصل الثالث <Ltr accent="#4F46E5">SQL DDL</Ltr> + كل تركات المحاضرة خطوة بخطوة
          </div>
        </div>
        <AnimatedSticker
          name="rocket"
          size={62}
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
          const isActive = frame >= Math.round(t.activeFrom * fps) && frame <= Math.round(t.activeTo * fps);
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
                  size={50}
                  delay={tSt.startFrame}
                  exitFrame={endF}
                  exitDuration={7}
                  loop
                  entrance="pop"
                />
                <div style={{ fontSize: 14, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{t.title}</div>
                <div style={{ fontSize: 11.8, fontWeight: 700, color: t.col }}>{t.sub}</div>
              </SurfaceCard>
            </div>
          );
        })}
      </div>

      <SurfaceCard
        borderAccent="#0284C766"
        bg="#0F172A"
        padding="11px 16px"
        style={{
          direction: "rtl",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <AnimatedSticker name="laptop" size={34} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          <span style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: "#E0F2FE" }}>
            من الصفر حتى إتقان سؤال الفاينال العملي
          </span>
        </div>
        <span dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 12.5, fontWeight: 800, color: "#34D399" }}>
          CREATE DATABASE Hyper1;
        </span>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene01PkExamCueBeat = ({ frame, fps, startSec = 14.4, endSec = 27.2 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 14, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  const pkMode = frame >= Math.round(22.14 * fps);

  return (
    <BeatLayer
      state={wrap}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent={pkMode ? "#4F46E5" : "#0284C766"}
        bg={pkMode ? "#EEF2FF" : "#E0F2FE"}
        padding="13px 15px"
        style={{
          direction: "rtl",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 12,
          boxShadow: pkMode ? "0 12px 26px -8px rgba(79,70,229,0.28)" : undefined,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <div style={{ fontFamily: FONT_AR }}>
            <div style={{ fontSize: 15.5, fontWeight: 900, color: "#1E1B4B" }}>
              {pkMode ? "كيف تميّز المفتاح الأساسي في ورقة الفاينال؟" : "شكل الجداول المرسومة في ورقة امتحان الفاينال"}
            </div>
            <div style={{ fontSize: 12.8, fontWeight: 700, color: "#0369A1", marginTop: 3 }}>
              ابحث عن العمود الذي تحته خط أو بجانبه <Ltr accent="#4F46E5">PK / PRIMARY KEY</Ltr>
            </div>
          </div>
          <AnimatedSticker
            name={pkMode ? "locked" : "magnifying_glass"}
            size={46}
            delay={wrap.startFrame}
            exitFrame={endF}
            exitDuration={7}
            loop
            entrance="pop"
          />
        </div>

        <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div style={{ background: "#FFFFFF", border: "2px solid #4F46E5", borderRadius: 12, padding: "11px 12px", textAlign: "center" }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 14.5, fontWeight: 900, color: "#312E81", textDecoration: "underline" }}>
              Emp_ID
            </div>
            <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 12.2, fontWeight: 800, color: "#4F46E5", marginTop: 4 }}>
              ١. عمود تحته خط في الرسمة
            </div>
          </div>
          <div style={{ background: "#ECFDF5", border: "2px solid #059669", borderRadius: 12, padding: "11px 12px", textAlign: "center" }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 14.5, fontWeight: 900, color: "#065F46" }}>
              Prod_ID [PK]
            </div>
            <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 12.2, fontWeight: 800, color: "#059669", marginTop: 4 }}>
              ٢. أو بجانبه علامة PK / PRIMARY KEY
            </div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene01StepStartBeat = ({ frame, fps, startSec = 43.22, endSec = 46.2, inline = false }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="هيا نبدأ من الصفر خطوة بخطوة نحو الـ 100%"
    accent="#4F46E5"
    bg="#EEF2FF"
    steps={[
      { sticker: "optical_disk", title: "1. القاعدة", sub: "CREATE / DROP", col: "#4F46E5", enterSec: startSec },
      { sticker: "bar_chart", title: "2. الأنواع", sub: "INT / NVARCHAR", col: "#0284C7", enterSec: startSec + 0.35 },
      { sticker: "locked", title: "3. القيود", sub: "PK / FK / CHECK", col: "#059669", enterSec: startSec + 0.7 },
    ]}
  />
);

// =========================================================================
// SCENE 02 STORY BEATS (Blueprint vs Furniture, 3 Goals, Top-Down Pyramid)
// =========================================================================

export const Scene02BlueprintGoalsBeat = ({ frame, fps, endSec = 21.85 }) => {
  const wrap = getBeatState(frame, fps, 0.2, endSec, { enterDistance: 16, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  const goals = [
    {
      num: "١",
      sticker: "gear",
      title: "إنشاء الهيكل",
      sub: "تحديد الجداول والأعمدة",
      col: "#4F46E5",
      bg: "#EEF2FF",
      enterSec: 0.45,
      from: 15.0,
      to: 16.32,
    },
    {
      num: "٢",
      sticker: "locked",
      title: "ضمان السلامة",
      sub: "القيود ومنع الأخطاء",
      col: "#059669",
      bg: "#D1FAE5",
      enterSec: 0.9,
      from: 16.32,
      to: 18.82,
    },
    {
      num: "٣",
      sticker: "pencil",
      title: "إدارة الكائنات",
      sub: "التعديل والحذف",
      col: "#D97706",
      bg: "#FEF3C7",
      enterSec: 1.35,
      from: 18.82,
      to: 21.68,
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
        gap: 11,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent="#0284C766"
        bg="#E0F2FE"
        padding="14px 16px"
        style={{ direction: "rtl", display: "flex", flexDirection: "column", gap: 9 }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <div style={{ fontFamily: FONT_AR }}>
            <div style={{ fontSize: 16, fontWeight: 900, color: "#0369A1" }}>
              تشبيه المبنى: ما الذي تديره لغة <Ltr accent="#0284C7">DDL</Ltr>؟
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: LIGHT_THEME.textSecondary, marginTop: 2 }}>
              تهتم بالهيكل الهندسي نفسه، لا بالبيانات التي بداخله
            </div>
          </div>
          <AnimatedSticker name="house" size={50} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, fontFamily: FONT_AR }}>
          <div style={{ background: "#FFFFFF", border: "2px solid #0284C7", borderRadius: 12, padding: "9px 11px", textAlign: "center" }}>
            <div style={{ fontSize: 13.5, fontWeight: 900, color: "#0284C7" }}>✓ مخطط المبنى (DDL)</div>
            <div style={{ fontSize: 11.8, fontWeight: 700, color: LIGHT_THEME.textPrimary, marginTop: 2 }}>
              بناء وتعديل وحذف الجدران والأعمدة
            </div>
          </div>
          <div style={{ background: "#FFE4E6", border: "1.5px solid #DC262666", borderRadius: 12, padding: "9px 11px", textAlign: "center" }}>
            <div style={{ fontSize: 13.5, fontWeight: 900, color: "#DC2626" }}>✗ الأثاث بالداخل (DML)</div>
            <div style={{ fontSize: 11.8, fontWeight: 700, color: "#991B1B", marginTop: 2 }}>
              الصفوف والسجلات داخل الجداول
            </div>
          </div>
        </div>
      </SurfaceCard>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 9 }}>
        {goals.map((g) => {
          const gSt = getBeatState(frame, fps, g.enterSec, endSec, { enterDistance: 12, exitFrames: 8 });
          const entered = gSt.visible;
          const active = frame >= Math.round(g.from * fps) && frame <= Math.round(g.to * fps);
          return (
            <div
              key={g.num}
              style={{
                opacity: entered ? gSt.opacity : 0.25,
                transform: entered
                  ? `translateY(${gSt.translateY.toFixed(2)}px) scale(${(active ? 1.03 : gSt.scale).toFixed(4)})`
                  : "scale(0.95)",
              }}
            >
              <SurfaceCard
                borderAccent={active ? g.col : `${g.col}55`}
                bg={g.bg}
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
                  boxShadow: active ? `0 10px 20px -6px ${g.col}44, 0 0 0 2px ${g.col}28` : undefined,
                }}
              >
                <AnimatedSticker name={g.sticker} size={46} delay={gSt.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
                <div style={{ fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
                  {g.num}. {g.title}
                </div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: g.col }}>{g.sub}</div>
              </SurfaceCard>
            </div>
          );
        })}
      </div>
    </BeatLayer>
  );
};

export const Scene02TopDownPyramidBeat = ({
  frame,
  fps,
  startSec = 21.68,
  endSec = 40.02,
  dbSec = 29.56,
  tablesSec = 33.18,
  tabSec = 35.64,
  inline = false,
}) => {
  const stageIdx =
    frame >= Math.round(tabSec * fps)
      ? 2
      : frame >= Math.round(tablesSec * fps)
        ? 1
        : frame >= Math.round(dbSec * fps)
          ? 0
          : -1;

  return (
    <RichStepFlowBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      inline={inline}
      title="مسار Top-Down: من المظلة الكبيرة إلى حفظ الصفوف"
      accent="#059669"
      bg="#ECFDF5"
      activeStepIdx={stageIdx}
      steps={[
        { sticker: "optical_disk", title: "1. المظلة: Database", sub: "CREATE DATABASE", col: "#4F46E5", enterSec: startSec },
        { sticker: "bar_chart", title: "2. الجداول والأنواع", sub: "Tables & Columns", col: "#0284C7", enterSec: startSec + 0.45 },
        { sticker: "check_mark", title: "3. حفظ بـ Tab", sub: "حفظ تلقائي للبيانات", col: "#059669", enterSec: startSec + 0.9 },
      ]}
      bottomNote="نبدأ بالوعاء الأكبر ثم الجداول والأعمدة، وتُحفظ البيانات تلقائياً عند Tab!"
      bottomSticker="zap"
    />
  );
};

export const Scene02EditorDemoBeat = ({ frame, fps, startSec = 39.84, endSec = 46.8, inline = false }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    left={{
      sticker: "laptop",
      title: "تمييز الأوامر بالأزرق",
      body: "الأوامر الصحيحة مثل CREATE DATABASE تتلون بالأزرق تلقائياً داخل المحرر.",
      accent: "#0284C7",
      bg: "#E0F2FE",
    }}
    right={{
      sticker: "check_mark",
      title: <Ltr accent="#059669">CREATE = create</Ltr>,
      body: "لغة SQL غير حساسة لحالة الأحرف (Case-Insensitive) في الأوامر والأسماء.",
      accent: "#059669",
      bg: "#D1FAE5",
    }}
  />
);

// =========================================================================
// SCENE 03 STORY BEATS (Naming Intro, 4 Rule Spotlights, Arabic Pitfall)
// =========================================================================

export const Scene03NamingIntroBeat = ({ frame, fps, endSec = 6.18 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="warning"
    headerTitle="4 قواعد إلزامية قبل تسمية أي قاعدة أو جدول أو عمود"
    headerSub="أي مخالفة تجعل SQL Server يرفض تنفيذ الكود فوراً"
    accent="#DC2626"
    bg="#FFE4E6"
    tiles={[
      { sticker: "stop_sign", title: "لا يبدأ برقم", sub: "5x ممنوع", col: "#DC2626", bg: "#FFE4E6", enterSec: 0.3 },
      { sticker: "locked", title: "لا كلمات محجوزة", sub: "CREATE / INT", col: "#D97706", bg: "#FEF3C7", enterSec: 0.7 },
      { sticker: "linked_paperclips", title: "لا مسافات فارغة", sub: "استخدم _ فقط", col: "#4F46E5", bg: "#EEF2FF", enterSec: 1.1 },
    ]}
    footerIcon="exclamation"
    footerText="الحد الأقصى 255 حرفاً — وسمِّ بالإنجليزية لتفادي أخطاء العربية!"
  />
);

export const Scene03RuleSpotlightBeat = ({ frame, fps, stage = "digit", startSec, endSec, inline = false }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 8 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  if (stage === "digit") {
    return (
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        inline={inline}
        left={{
          sticker: "cross_mark",
          title: <Ltr accent="#DC2626">5x — مرفوض</Ltr>,
          body: "لا يجوز بدء اسم الجدول أو العمود برقم في SQL Server أبداً!",
          accent: "#DC2626",
          bg: "#FFE4E6",
        }}
        right={{
          sticker: "check_mark",
          title: <Ltr accent="#059669">x5 / Hyper1 — صحيح</Ltr>,
          body: "البدء بحرف ثم وضع الرقم في الوسط أو النهاية مقبول 100%.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        bottomNote="القاعدة ١: الرقم ممنوع في بداية الاسم فقط!"
        bottomAccent="#DC2626"
        bottomSticker="warning"
      />
    );
  }

  if (stage === "reserved") {
    return (
      <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
        <SurfaceCard borderAccent="#D97706" bg="#FEF3C7" padding="14px 16px" style={{ direction: "rtl", display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: FONT_AR, fontSize: 15, fontWeight: 900, color: "#92400E" }}>
              القاعدة ٢: كلمات محجوزة ممنوع استخدامها كأسماء
            </span>
            <AnimatedSticker name="stop_sign" size={40} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          </div>
          <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, fontFamily: FONT_MONO, fontSize: 12.5 }}>
            {["CREATE", "DATABASE", "INT", "TABLE"].map((kw) => (
              <div key={kw} style={{ background: "#FFE4E6", border: "1.5px solid #DC2626", borderRadius: 10, padding: "8px 6px", textAlign: "center", fontWeight: 900, color: "#991B1B" }}>
                ✗ {kw}
              </div>
            ))}
          </div>
          <div style={{ background: "#D1FAE5", border: "1.5px solid #059669", borderRadius: 10, padding: "7px 12px", textAlign: "center", fontFamily: FONT_AR, fontSize: 12.8, fontWeight: 900, color: "#065F46" }}>
            ✓ البديل الآمن: سمِّ بأسماء معبرة مثل <Ltr accent="#059669">Employees</Ltr> أو <Ltr accent="#059669">Products</Ltr>
          </div>
        </SurfaceCard>
      </BeatLayer>
    );
  }

  if (stage === "space") {
    return (
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        inline={inline}
        left={{
          sticker: "cross_mark",
          title: <Ltr accent="#DC2626">Person ID — مسافة</Ltr>,
          body: "المسافة الفارغة تكسر الاسم وتسبب خطأ ترجمة فوري في SQL.",
          accent: "#DC2626",
          bg: "#FFE4E6",
        }}
        right={{
          sticker: "linked_paperclips",
          title: <Ltr accent="#4F46E5">Person_ID / PersonID</Ltr>,
          body: "اكتب الكلمة كتلة واحدة أو اربطها بشرطة سفلية (_) بأمان.",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
        bottomNote="القاعدة ٣: استبدل كل مسافة بشرطة سفلية _"
        bottomAccent="#4F46E5"
        bottomSticker="check_mark"
      />
    );
  }

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#059669" bg="#D1FAE5" padding="15px 16px" style={{ direction: "rtl", display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 15, fontWeight: 900, color: "#065F46" }}>
            القاعدة ٤: الحد الأقصى لطول الاسم 255 حرفاً
          </span>
          <AnimatedSticker name="bar_chart" size={40} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div dir="ltr" style={{ background: "#FFFFFF", border: "1.5px solid #059669", borderRadius: 12, padding: "10px 12px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 12, fontWeight: 900, color: "#065F46", marginBottom: 6 }}>
            <span>1 char</span>
            <span>&lt;= 255 chars ✓</span>
          </div>
          <div style={{ height: 14, borderRadius: 999, background: "#E2E8F0", overflow: "hidden" }}>
            <div style={{ width: "86%", height: "100%", background: "#059669", borderRadius: 999 }} />
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene03ArabicPitfallBeat = ({ frame, fps, startSec = 33.42, endSec = 41.2 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 8 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#059669" bg="#ECFDF5" padding="12px 15px" style={{ direction: "rtl", display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 14.2, fontWeight: 900, color: "#065F46" }}>
            مثال عملي: لماذا نتجنب التسمية بالعربية داخل الكود؟
          </span>
          <AnimatedSticker name="lightbulb" size={34} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, fontFamily: FONT_AR, textAlign: "center" }}>
          <div style={{ background: "#FFE4E6", border: "1.5px solid #DC2626", borderRadius: 10, padding: "8px 10px" }}>
            <div style={{ fontSize: 13, fontWeight: 900, color: "#DC2626" }}>✗ الطالبة ≠ الطالبه | أحمد ≠ احمد</div>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: "#991B1B", marginTop: 2 }}>خطأ حرف واحد يوقف الاستعلام!</div>
          </div>
          <div style={{ background: "#D1FAE5", border: "1.5px solid #059669", borderRadius: 10, padding: "8px 10px" }}>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 900, color: "#065F46" }}>✓ Student_Name</div>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: "#065F46", marginTop: 2 }}>واضح وخالٍ من أخطاء الهمزات</div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 04 STORY BEATS (Exam Inference Intro + Byte/Decimal/Date Spotlights)
// =========================================================================

export const Scene04InferIntroBeat = ({ frame, fps, endSec = 10.0 }) => (
  <RichMiniTableBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    title="في الفاينال: الجدول مرسوم بدون Data Types — استنتجها من القيم!"
    badge="استنتاج عملي"
    accent="#0284C7"
    sticker="magnifying_glass"
    dir="ltr"
    headers={["Status", "Stud_ID", "National_ID", "GPA", "BirthDate"]}
    activeColIdx={frame >= 210 ? 4 : frame >= 150 ? 3 : frame >= 90 ? 2 : frame >= 45 ? 1 : 0}
    rows={[
      { cells: ["1", "240001", "30101011234567", "3.85", "2005-04-12"], enterSec: 0.35, bg: "#E0F2FE" },
      { cells: ["BIT ?", "INT ?", "BIGINT ?", "DECIMAL ?", "DATE ?"], enterSec: 1.0, bg: "#EEF2FF", accent: "#4F46E5" },
    ]}
    note="لاحظ شكل كل قيمة: رقم صغير، 14 رقماً، كسر عشري، أم تاريخ!"
  />
);

export const Scene04TypeSpotlightBeat = ({ frame, fps, stage = "bit", startSec, endSec, inline = false }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 8 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  if (stage === "bit") {
    return (
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        inline={inline}
        left={{
          sticker: "check_mark",
          title: <Ltr accent="#059669">BIT — 1 bit فقط ✓</Ltr>,
          body: "مثالي للقيم الثنائية (0 أو 1) مثل متزوج/أعزب أو نشط/موقوف.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        right={{
          sticker: "warning",
          title: <Ltr accent="#DC2626">BIGINT — 8 Bytes ✗</Ltr>,
          body: "حذارِ تعريف عمود 0/1 كـ BIGINT لأنه يهدر 64 بت في كل صف!",
          accent: "#DC2626",
          bg: "#FFE4E6",
        }}
        bottomNote="قاعدة الذاكرة: اختر أصغر نوع يناسب القيمة دون هدر"
        bottomAccent="#DC2626"
        bottomSticker="zap"
      />
    );
  }

  if (stage === "int_bigint") {
    return (
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        inline={inline}
        left={{
          sticker: "target",
          title: <Ltr accent="#4F46E5">INT · القياسي</Ltr>,
          body: "لأكواد الطلاب والموظفين والأعمار مثل 240001 أو 105.",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
        right={{
          sticker: "bar_chart",
          title: <Ltr accent="#0284C7">BIGINT · للأرقام الضخمة</Ltr>,
          body: "للرقم القومي (14 رقماً) وأرقام الباركود التي تتجاوز حدود INT.",
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
        bottomNote="الرقم القومي 14 رقماً لا يدخل في INT ← استخدم BIGINT!"
        bottomAccent="#0284C7"
        bottomSticker="lightbulb"
      />
    );
  }

  if (stage === "decimal") {
    return (
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        inline={inline}
        left={{
          sticker: "cross_mark",
          title: <Ltr accent="#DC2626">INT ✗ يرفض 91.5</Ltr>,
          body: "لو عرّفت الدرجة كـ INT وأدخلت 91.5 سيفقد الكسر أو يرفضه النظام!",
          accent: "#DC2626",
          bg: "#FFE4E6",
        }}
        right={{
          sticker: "coin",
          title: <Ltr accent="#059669">DECIMAL / MONEY ✓</Ltr>,
          body: "نختار DECIMAL أو NUMERIC أو MONEY أو FLOAT للمعدل والأسعار والرواتب.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        bottomNote="الكسور العشرية والعملات تستدعي DECIMAL(10,2) أو MONEY!"
        bottomAccent="#059669"
        bottomSticker="check_mark"
      />
    );
  }

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#7C3AED" bg="#EDE9FE" padding="11px 14px" style={{ direction: "rtl", display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 14, fontWeight: 900, color: "#5B21B6" }}>
            أنواع التواريخ والأوقات في SQL Server
          </span>
          <AnimatedSticker name="alarm_clock" size={34} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, fontFamily: FONT_MONO, fontSize: 11.5, textAlign: "center" }}>
          <div style={{ background: "#FFFFFF", border: "1.5px solid #4F46E5", borderRadius: 10, padding: "7px 6px" }}>
            <div style={{ fontWeight: 900, color: "#4F46E5" }}>DATE</div>
            <div style={{ color: "#334155", marginTop: 2 }}>2026-12-01</div>
          </div>
          <div style={{ background: "#FFFFFF", border: "1.5px solid #0284C7", borderRadius: 10, padding: "7px 6px" }}>
            <div style={{ fontWeight: 900, color: "#0284C7" }}>TIME</div>
            <div style={{ color: "#334155", marginTop: 2 }}>14:30:00</div>
          </div>
          <div style={{ background: "#D1FAE5", border: "1.5px solid #059669", borderRadius: 10, padding: "7px 6px" }}>
            <div style={{ fontWeight: 900, color: "#065F46" }}>DATETIME2 ⚡</div>
            <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11, fontWeight: 900, color: "#059669", marginTop: 2 }}>الأدق والأحدث</div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 05 STORY BEATS (Arabic N-Prefix, Bus Seats, 4 Traps Summary)
// =========================================================================

export const Scene05ArabicUnicodeBeat = ({ frame, fps, endSec = 15.75, unicodeSec = 6.96, qmarkSec = 11.9 }) => {
  const wrap = getBeatState(frame, fps, 0.2, endSec, { enterDistance: 14, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  const highlightN = frame >= Math.round(unicodeSec * fps);
  const highlightQmark = frame >= Math.round(qmarkSec * fps);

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
      <SurfaceCard borderAccent="#4F46E555" bg="#EEF2FF" padding="14px 16px" style={{ direction: "rtl", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
        <div style={{ fontFamily: FONT_AR }}>
          <div style={{ fontSize: 17, fontWeight: 900, color: "#1E1B4B" }}>
            كيف نخزن النصوص العربية دون تحولها إلى علامات استفهام؟
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#4338CA", marginTop: 3 }}>
            السر في حرف <Ltr accent="#4F46E5">N</Ltr> (Unicode) قبل <Ltr accent="#4F46E5">CHAR / VARCHAR</Ltr>
          </div>
        </div>
        <AnimatedSticker name="lightbulb" size={50} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
      </SurfaceCard>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11 }}>
        <SurfaceCard
          borderAccent={highlightQmark ? "#DC2626" : "#DC262666"}
          bg="#FFE4E6"
          padding="14px 12px"
          style={{
            direction: "rtl",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            boxShadow: highlightQmark ? "0 12px 24px -6px rgba(220,38,38,0.38)" : undefined,
          }}
        >
          <AnimatedSticker name="cross_mark" size={46} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          <Ltr accent="#DC2626">VARCHAR(50) — إنجليزي فقط</Ltr>
          <div style={{ background: "#0F172A", color: "#FB7185", borderRadius: 10, padding: "8px 14px", fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900 }}>
            ???? ????
          </div>
          <div style={{ fontFamily: FONT_AR, fontSize: 12.2, fontWeight: 800, color: "#991B1B" }}>
            بدون حرف N تظهر الأسماء العربية علامات استفهام!
          </div>
        </SurfaceCard>

        <SurfaceCard
          borderAccent={highlightN ? "#059669" : "#05966966"}
          bg="#D1FAE5"
          padding="14px 12px"
          style={{
            direction: "rtl",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            boxShadow: highlightN ? "0 12px 24px -6px rgba(5,150,105,0.38)" : undefined,
          }}
        >
          <AnimatedSticker name="check_mark" size={46} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          <Ltr accent="#059669">NVARCHAR(50) — يدعم العربية ✓</Ltr>
          <div style={{ background: "#0F172A", color: "#34D399", borderRadius: 10, padding: "8px 14px", fontFamily: FONT_AR, fontSize: 17, fontWeight: 900 }}>
            أحمد محمد
          </div>
          <div style={{ fontFamily: FONT_AR, fontSize: 12.2, fontWeight: 800, color: "#065F46" }}>
            إضافة حرف N تحفظ اللغة العربية 100% بسلام!
          </div>
        </SurfaceCard>
      </div>
    </BeatLayer>
  );
};

export const Scene05BusSeatsBeat = ({ frame, fps, startSec = 15.62, endSec = 33.56 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 8 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  const isVarcharPhase = frame >= Math.round(27.22 * fps);

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard
        borderAccent={isVarcharPhase ? "#059669" : "#0284C7"}
        bg={isVarcharPhase ? "#ECFDF5" : "#E0F2FE"}
        padding="14px 16px"
        style={{ direction: "rtl", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 11 }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <div style={{ fontFamily: FONT_AR }}>
            <div style={{ fontSize: 16, fontWeight: 900, color: isVarcharPhase ? "#065F46" : "#0369A1" }}>
              تشبيه أتوبيس الكمسري: كلمة من 4 حروف في مساحة 50!
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: LIGHT_THEME.textSecondary, marginTop: 2 }}>
              {isVarcharPhase
                ? "VARCHAR يحجز قدر الحروف الأربعة فقط ويوفر الذاكرة ✓"
                : "CHAR(50) يحجز 50 مقعداً بالكامل حتى لو ركب 4 ركاب فقط!"}
            </div>
          </div>
          <AnimatedSticker name={isVarcharPhase ? "thumbs_up" : "zap"} size={44} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>

        <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 6 }}>
          {Array.from({ length: 20 }).map((_, idx) => {
            const used = idx < 4;
            return (
              <div
                key={idx}
                style={{
                  height: 28,
                  borderRadius: 7,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_MONO,
                  fontSize: 11,
                  fontWeight: 900,
                  background: used ? "#059669" : isVarcharPhase ? "#E2E8F0" : "#FCA5A5",
                  color: used ? "#FFFFFF" : isVarcharPhase ? "#94A3B8" : "#991B1B",
                  border: `1.5px solid ${used ? "#047857" : isVarcharPhase ? "#CBD5E1" : "#DC2626"}`,
                  opacity: isVarcharPhase && !used ? 0.35 : 1,
                }}
              >
                {used ? ["S", "a", "m", "y"][idx] : isVarcharPhase ? "—" : "∅"}
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#FFFFFF", borderRadius: 10, padding: "8px 12px", border: "1.5px solid #CBD5E1", fontFamily: FONT_AR, fontSize: 12.5, fontWeight: 900 }}>
          <span style={{ color: "#DC2626" }}>CHAR(50): 50 مقعداً محجوزاً دائماً</span>
          <span style={{ color: "#059669" }}>VARCHAR(50): 4 مقاعد فقط (توفير 92%!)</span>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene05TrapsSummaryBeat = ({ frame, fps, startSec = 42.8, endSec = 49.6, inline = false }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="ملخص تركات الفاينال الأربع في Data Types"
    accent="#4F46E5"
    bg="#EEF2FF"
    steps={[
      { sticker: "writing_hand", title: "NVARCHAR", sub: "للأسماء العربية", col: "#4F46E5", enterSec: startSec },
      { sticker: "alarm_clock", title: "DATE", sub: "لحساب العمر", col: "#0284C7", enterSec: startSec + 0.3 },
      { sticker: "coin", title: "DECIMAL", sub: "لجمع الرواتب", col: "#059669", enterSec: startSec + 0.6 },
      { sticker: "zap", title: "INT (+1)", sub: "للترقيم التلقائي", col: "#D97706", enterSec: startSec + 0.9 },
    ]}
  />
);

// =========================================================================
// SCENE 06 STORY BEATS (DB Commands Visuals: CREATE, DROP, BACKUP DIFF)
// =========================================================================

export const Scene06DdlStartBeat = ({ frame, fps, endSec = 3.45 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="laptop"
    headerTitle="نبدأ الآن كتابة أكواد DDL الفعلية على قاعدة البيانات"
    accent="#059669"
    bg="#ECFDF5"
    tiles={[
      { sticker: "optical_disk", title: "CREATE DATABASE", sub: "إنشاء Hyper1 / TestDB", col: "#4F46E5", bg: "#EEF2FF", enterSec: 0.3 },
      { sticker: "warning", title: "DROP DATABASE", sub: "حذف نهائي من السيرفر", col: "#DC2626", bg: "#FFE4E6", enterSec: 0.6 },
      { sticker: "locked", title: "BACKUP DATABASE", sub: "نسخة كاملة أو تفاضلية", col: "#059669", bg: "#D1FAE5", enterSec: 0.9 },
    ]}
  />
);

export const Scene06DbCommandVisualBeat = ({ frame, fps, stage = "create", startSec, endSec, inline = false }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 8 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  if (stage === "create") {
    return (
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        inline={inline}
        left={{
          sticker: "optical_disk",
          title: <Ltr accent="#4F46E5">TestDB · Hyper1</Ltr>,
          body: "نكتب CREATE DATABASE ثم اسم القاعدة مثل TestDB في الكتاب أو Hyper1 بالفاينال.",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
        right={{
          sticker: "exclamation",
          title: "لا تنسَ الفاصلة المنقوطة ;",
          body: "إنهاء كل أمر بـ (;) قاعدة أساسية لترجمة الكود بنجاح في SSMS.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
      />
    );
  }

  if (stage === "drop") {
    return (
      <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
        <SurfaceCard borderAccent="#DC2626" bg="#FFE4E6" padding="14px 16px" style={{ direction: "rtl", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
          <div style={{ fontFamily: FONT_AR, flex: 1 }}>
            <div style={{ fontSize: 16, fontWeight: 900, color: "#991B1B" }}>
              تحذير Ex2: <Ltr accent="#DC2626">DROP DATABASE Hyper1;</Ltr>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#7F1D1D", marginTop: 4 }}>
              يحذف قاعدة البيانات بالكامل من السيرفر — تأكد دائماً من الاسم بدقة قبل التنفيذ!
            </div>
          </div>
          <AnimatedSticker name="warning" size={54} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </SurfaceCard>
      </BeatLayer>
    );
  }

  const diffActive = frame >= Math.round(35.26 * fps);
  return (
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      inline={inline}
      left={{
        sticker: "optical_disk",
        title: "النسخ الكامل (Full)",
        body: "يحفظ القاعدة 100% في 'D:\\backups\\testDB.bak' عبر TO DISK.",
        accent: "#0284C7",
        bg: "#E0F2FE",
      }}
      right={{
        sticker: "zap",
        title: "التفاضلي (WITH DIFFERENTIAL)",
        body: diffActive ? "يحفظ التغييرات الأخيرة فقط منذ آخر نسخة كاملة — أسرع وأخف!" : "إضافة WITH DIFFERENTIAL تختصر الوقت والمساحة.",
        accent: "#059669",
        bg: diffActive ? "#D1FAE5" : "#ECFDF5",
      }}
    />
  );
};

// =========================================================================
// SCENE 07 STORY BEATS (Table Intro, Column Syntax Formula, NOT NULL)
// =========================================================================

export const Scene07TableIntroBeat = ({ frame, fps, endSec = 2.15 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="writing_hand"
    headerTitle="بناء الجداول CREATE TABLE ونسخها بـ AS SELECT"
    accent="#0284C7"
    bg="#E0F2FE"
    tiles={[
      { sticker: "pencil", title: "1. اسم العمود", sub: "PersonID", col: "#4F46E5", bg: "#EEF2FF", enterSec: 0.25 },
      { sticker: "bar_chart", title: "2. النوع", sub: "int / varchar", col: "#0284C7", bg: "#E0F2FE", enterSec: 0.55 },
      { sticker: "locked", title: "3. القيد", sub: "NOT NULL", col: "#059669", bg: "#D1FAE5", enterSec: 0.85 },
    ]}
  />
);

export const Scene07SyntaxFormulaBeat = ({
  frame,
  fps,
  startSec = 2.0,
  endSec = 19.98,
  nameSec = 9.8,
  typeSec = 11.24,
  constraintSec = 12.18,
  commaSec = 13.72,
  semiSec = 17.06,
  inline = false,
}) => {
  const stepIdx =
    frame >= Math.round(constraintSec * fps)
      ? 2
      : frame >= Math.round(typeSec * fps)
        ? 1
        : frame >= Math.round(nameSec * fps)
          ? 0
          : -1;
  const showSemi = frame >= Math.round(semiSec * fps);
  const showComma = frame >= Math.round(commaSec * fps);

  return (
    <RichStepFlowBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      inline={inline}
      title="الترتيب الثابت لتعريف كل عمود داخل CREATE TABLE"
      accent="#0284C7"
      bg="#E0F2FE"
      activeStepIdx={stepIdx}
      steps={[
        { sticker: "pencil", title: "١. اسم العمود", sub: "PersonID", col: "#4F46E5", enterSec: startSec },
        { sticker: "bar_chart", title: "٢. نوع البيانات", sub: "int / varchar(255)", col: "#0284C7", enterSec: startSec + 0.4 },
        { sticker: "locked", title: "٣. القيد (إن وجد)", sub: "NOT NULL", col: "#059669", enterSec: startSec + 0.8 },
      ]}
      bottomNote={
        showSemi
          ? "لا تنسَ إغلاق القوس بالفاصلة المنقوطة ); في نهاية الجدول!"
          : showComma
            ? "نفصل بين كل عمود وآخر بفاصلة عادية (,)"
            : "نفتح القوسين ( ) ونرتب الأعمدة بهذا التسلسل الثابت"
      }
      bottomSticker={showSemi ? "check_mark" : "sparkles"}
    />
  );
};

export const Scene07NotNullPersonsBeat = ({ frame, fps, startSec = 19.8, endSec = 38.5, notNullSec = 28.86, inline = false }) => {
  const isNotNull = frame >= Math.round(notNullSec * fps);
  return (
    <RichMiniTableBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      inline={inline}
      title={isNotNull ? "المثال الخامس: تطبيق قيد الإلزام NOT NULL في Persons" : "تنسيق الكود: سطر واحد أو عدة أسطر للتنظيم"}
      badge={isNotNull ? "Ex5 · NOT NULL" : "Compiler Read"}
      accent={isNotNull ? "#DC2626" : "#4F46E5"}
      sticker={isNotNull ? "locked" : "laptop"}
      dir="ltr"
      headers={["PersonID", "LastName", "FirstName", "Age"]}
      activeColIdx={isNotNull ? 3 : -1}
      rows={[
        { cells: ["int", "varchar(255)", "varchar(255)", "int"], enterSec: startSec, bg: "#EEF2FF" },
        {
          cells: ["NOT NULL ✓", "NOT NULL ✓", "NOT NULL ✓", "اختياري (NULL)"],
          enterSec: startSec + 0.5,
          bg: isNotNull ? "#FFE4E6" : "#F8FAFC",
          accent: isNotNull ? "#DC2626" : "#4F46E5",
        },
      ]}
      note={
        isNotNull
          ? "أجبرنا النظام على الرقم والاسم الأول والأخير، وتركنا العمر اختيارياً بدون NOT NULL!"
          : "المترجم يقرأ الكود متصلاً — تعدد الأسطر للقراءة والتنظيم فقط ✓"
      }
    />
  );
};

// =========================================================================
// SCENE 08 STORY BEATS (DROP vs TRUNCATE vs DELETE Impact Visuals)
// =========================================================================

export const Scene08CompareHookBeat = ({ frame, fps, endSec = 7.58 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="police_light"
    headerTitle="أهم مقارنة في الفصل الثالث وأكبر فخ في المذكرات!"
    headerSub="ثلاثة أوامر للحذف — كل أمر يختلف كلياً في الأثر والعائلة"
    accent="#DC2626"
    bg="#FFE4E6"
    tiles={[
      { sticker: "fire", title: "1. DROP TABLE", sub: "أمر DDL · هدم شامل", col: "#DC2626", bg: "#FFE4E6", enterSec: 0.35 },
      { sticker: "zap", title: "2. TRUNCATE", sub: "أمر DDL · تصفير سريع", col: "#D97706", bg: "#FEF3C7", enterSec: 0.75 },
      { sticker: "pencil", title: "3. DELETE", sub: "أمر DML · حذف بشرط", col: "#059669", bg: "#D1FAE5", enterSec: 1.15 },
    ]}
    footerIcon="exclamation"
    footerText="انتبه لتصحيح خطأ الكراسة الخطير حول جملة WHERE!"
  />
);

export const Scene08TableImpactBeat = ({ frame, fps, stage = "drop", startSec, endSec, inline = false }) => {
  if (stage === "drop") {
    return (
      <RichMiniTableBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        inline={inline}
        title="أثر DROP TABLE Shippers; على قاعدة البيانات"
        badge="DDL · هدم كامل ✗"
        accent="#DC2626"
        sticker="warning"
        dir="ltr"
        headers={["ShipperID (محذوف)", "ShipperName (محذوف)", "Phone (محذوف)"]}
        rows={[
          { cells: ["✗ تم حذف الهيكل", "✗ تم حذف الأعمدة", "✗ تم حذف البيانات نهائياً"], enterSec: startSec, bg: "#FFE4E6", accent: "#DC2626" },
        ]}
        note="DROP TABLE يقتل الجدول بالكامل ولا يبقى له أي أثر في القاعدة!"
      />
    );
  }

  if (stage === "truncate") {
    return (
      <RichMiniTableBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        inline={inline}
        title="أثر TRUNCATE TABLE Shippers; (إبقاء الهيكل وتصفير الصفوف)"
        badge="DDL · الأسرع ⚡"
        accent="#D97706"
        sticker="zap"
        dir="ltr"
        headers={["ShipperID ✓ قائم", "ShipperName ✓ قائم", "Phone ✓ قائم"]}
        rows={[
          { cells: ["— مُفرّغ —", "— مُفرّغ —", "— مُفرّغ —"], enterSec: startSec, bg: "#FEF3C7", accent: "#D97706" },
        ]}
        note="يمسح كل الصفوف دفعة واحدة بدون تسجيل كل صف في Transaction Log!"
      />
    );
  }

  if (stage === "erratum") {
    return (
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        inline={inline}
        left={{
          sticker: "cross_mark",
          title: <Ltr accent="#DC2626">TRUNCATE ... WHERE ✗</Ltr>,
          body: "خطأ فادح في الكراسة! TRUNCATE لا يقبل جملة WHERE نهائياً.",
          accent: "#DC2626",
          bg: "#FFE4E6",
        }}
        right={{
          sticker: "check_mark",
          title: <Ltr accent="#059669">DELETE ... WHERE ✓</Ltr>,
          body: "شرط WHERE للتصفية يخص أمر DELETE (عائلة DML) فقط!",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
      />
    );
  }

  return (
    <RichMiniTableBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      inline={inline}
      title="أثر DELETE FROM Customers WHERE CustID = 102;"
      badge="DML · حذف انتقائي ✓"
      accent="#059669"
      sticker="check_mark"
      dir="ltr"
      headers={["CustID ✓", "Name ✓", "Action"]}
      activeRowIdx={1}
      rows={[
        { cells: ["101", "أحمد علي", "✓ باقٍ كما هو"], enterSec: startSec, bg: "#D1FAE5" },
        { cells: ["102", "كريم عادل", "✗ حُذف فقط بشرط WHERE"], enterSec: startSec + 0.35, bg: "#FFE4E6", accent: "#DC2626" },
      ]}
      note="الأمر الغلبان يحذف صفوفاً محددة فقط دون هدم هيكل الجدول!"
    />
  );
};

// =========================================================================
// SCENE 09 STORY BEATS (ALTER TABLE Intro + Live Schema Mutations)
// =========================================================================

export const Scene09AlterIntroBeat = ({ frame, fps, endSec = 10.3 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="pencil"
    headerTitle="تعديل هيكل جدول قائم بأمر ALTER TABLE"
    headerSub="نستخدمه عند نسيان عمود أو الرغبة في تعديل الأعمدة الموجودة"
    accent="#0284C7"
    bg="#E0F2FE"
    tiles={[
      { sticker: "sparkles", title: "1. ADD", sub: "إضافة عمود جديد", col: "#059669", bg: "#D1FAE5", enterSec: 0.35 },
      { sticker: "cross_mark", title: "2. DROP COLUMN", sub: "حذف عمود (بلا نوع)", col: "#DC2626", bg: "#FFE4E6", enterSec: 0.7 },
      { sticker: "writing_hand", title: "3. RENAME", sub: "تغيير اسم العمود", col: "#4F46E5", bg: "#EEF2FF", enterSec: 1.05 },
      { sticker: "gear", title: "4. ALTER / MODIFY", sub: "تعديل نوع البيانات", col: "#D97706", bg: "#FEF3C7", enterSec: 1.4 },
    ]}
  />
);

export const Scene09SchemaMutationBeat = ({ frame, fps, stage = "add", startSec, endSec, inline = false }) => {
  if (stage === "add") {
    return (
      <RichMiniTableBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        inline={inline}
        title="معاينة Ex8: إضافة عمود Email أو BirthDate إلى Customers"
        badge="ALTER TABLE ADD"
        accent="#059669"
        sticker="sparkles"
        dir="ltr"
        headers={["Cust_ID", "FullName", "+ Email varchar(255)"]}
        activeColIdx={2}
        rows={[
          { cells: ["101", "سارة حسن", "NEW COLUMN ✓"], enterSec: startSec, bg: "#D1FAE5", accent: "#059669" },
        ]}
        note="في SQL Server نكتب ADD ثم اسم العمود ونوعه مباشرة!"
      />
    );
  }

  if (stage === "drop") {
    return (
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        inline={inline}
        left={{
          sticker: "check_mark",
          title: <Ltr accent="#059669">DROP COLUMN Email; ✓</Ltr>,
          body: "في الحذف نذكر اسم العمود فقط دون كتابة نوع البيانات!",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        right={{
          sticker: "cross_mark",
          title: <Ltr accent="#DC2626">DROP COLUMN Email varchar; ✗</Ltr>,
          body: "إضافة varchar عند DROP COLUMN خطأ شائع يرفضه النظام.",
          accent: "#DC2626",
          bg: "#FFE4E6",
        }}
      />
    );
  }

  if (stage === "rename") {
    return (
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        inline={inline}
        title="العملية ٣: إعادة تسمية عمود داخل الجدول"
        accent="#4F46E5"
        bg="#EEF2FF"
        steps={[
          { sticker: "pencil", title: "old_name", sub: "الاسم القديم", col: "#DC2626", enterSec: startSec },
          { sticker: "zap", title: "RENAME COLUMN ... TO", sub: "كلمة الربط", col: "#4F46E5", enterSec: startSec + 0.35 },
          { sticker: "check_mark", title: "new_name", sub: "الاسم الجديد ✓", col: "#059669", enterSec: startSec + 0.7 },
        ]}
      />
    );
  }

  return (
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      inline={inline}
      left={{
        sticker: "laptop",
        title: "SQL Server",
        body: <Ltr accent="#0284C7">ALTER TABLE t ALTER COLUMN col new_type;</Ltr>,
        accent: "#0284C7",
        bg: "#E0F2FE",
      }}
      right={{
        sticker: "gear",
        title: "MySQL & Oracle",
        body: <Ltr accent="#D97706">ALTER TABLE t MODIFY COLUMN col new_type;</Ltr>,
        accent: "#D97706",
        bg: "#FEF3C7",
      }}
    />
  );
};

// =========================================================================
// SCENE 10 STORY BEATS (Constraints Placement + NOT NULL Form + UNIQUE)
// =========================================================================

export const Scene10ConstraintsPlacementBeat = ({
  frame,
  fps,
  endSec = 13.12,
  orderSec = 3.6,
  alterSec = 7.52,
  levelSec = 9.3,
}) => {
  const activeIdx =
    frame >= Math.round(levelSec * fps)
      ? 2
      : frame >= Math.round(alterSec * fps)
        ? 1
        : frame >= Math.round(orderSec * fps)
          ? 0
          : -1;

  return (
    <RichStepFlowBeat
      frame={frame}
      fps={fps}
      startSec={0.2}
      endSec={endSec}
      title="أين وكيف تُكتب قيود سلامة البيانات (SQL Constraints)؟"
      accent="#4F46E5"
      bg="#EEF2FF"
      activeStepIdx={activeIdx}
      steps={[
        { sticker: "writing_hand", title: "١. اسم العمود ثم النوع", sub: "ID int", col: "#4F46E5", enterSec: 0.35 },
        { sticker: "locked", title: "٢. القيد ثالثاً", sub: "NOT NULL / UNIQUE", col: "#059669", enterSec: 0.75 },
        { sticker: "gear", title: "٣. أو بـ ALTER TABLE", sub: "على عمود أو جدول", col: "#0284C7", enterSec: 1.15 },
      ]}
      bottomNote="القيود تضمن دقة البيانات — على مستوى العمود (Column) أو الجدول (Table)"
      bottomSticker="check_mark"
    />
  );
};

export const Scene10ValidationVisualBeat = ({ frame, fps, stage = "not_null", startSec, endSec, inline = false }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 8 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  if (stage === "not_null") {
    return (
      <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
        <SurfaceCard borderAccent="#DC2626" bg="#FFE4E6" padding="12px 15px" style={{ direction: "rtl", display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: FONT_AR, fontSize: 14.5, fontWeight: 900, color: "#991B1B" }}>
              تشبيه NOT NULL: سؤال الامتحان الإجباري (* Required)
            </span>
            <AnimatedSticker name="stop_sign" size={34} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 10, fontFamily: FONT_AR, alignItems: "center" }}>
            <div style={{ background: "#FFFFFF", border: "1.5px solid #DC2626", borderRadius: 10, padding: "8px 11px" }}>
              <div style={{ fontSize: 12, fontWeight: 900, color: "#DC2626" }}>* الاسم الأول (NOT NULL): [ فارغ ]</div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: "#991B1B", marginTop: 2 }}>✗ يمنع الضغط على "التالي" قبل الإجابة!</div>
            </div>
            <div dir="ltr" style={{ background: "#0F172A", borderRadius: 10, padding: "8px 10px", textAlign: "center", fontFamily: FONT_MONO, fontSize: 11.2, fontWeight: 800, color: "#38BDF8" }}>
              ALTER COLUMN Age int NOT NULL;
            </div>
          </div>
        </SurfaceCard>
      </BeatLayer>
    );
  }

  return (
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      inline={inline}
      left={{
        sticker: "check_mark",
        title: "عدة قيود UNIQUE مسموحة ✓",
        body: "يمكن جعل الهاتف والبريد UNIQUE معاً، بخلاف PRIMARY KEY الواحد فقط!",
        accent: "#059669",
        bg: "#D1FAE5",
      }}
      right={{
        sticker: "warning",
        title: <Ltr accent="#D97706">DROP INDEX UC_Person;</Ltr>,
        body: "لحذف قيد UNIQUE مسمى نستخدم DROP INDEX متبوعاً باسم القيد.",
        accent: "#D97706",
        bg: "#FEF3C7",
      }}
    />
  );
};

// =========================================================================
// SCENE 11 STORY BEATS (PK Formula, Method 2 Side, Student Leader Analogy)
// =========================================================================

export const Scene11PkFormulaBeat = ({ frame, fps, endSec = 17.64, noRepeatSec = 7.54, methodsPreviewSec = 12.66 }) => {
  const wrap = getBeatState(frame, fps, 0.2, endSec, { enterDistance: 16, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  const noRepeat = frame >= Math.round(noRepeatSec * fps);
  const methodsMode = frame >= Math.round(methodsPreviewSec * fps);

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
      <SurfaceCard borderAccent="#4F46E5" bg="#EEF2FF" padding="16px 18px" style={{ direction: "rtl", display: "flex", flexDirection: "column", gap: 11 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <div style={{ fontFamily: FONT_AR }}>
            <div style={{ fontSize: 17.5, fontWeight: 900, color: "#1E1B4B" }}>
              المعادلة الذهبية للمفتاح الأساسي <Ltr accent="#4F46E5">PRIMARY KEY</Ltr>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#4338CA", marginTop: 3 }}>
              يجمع صفتين تلقائياً — فلا تضطر لتكرار <Ltr accent="#059669">NOT NULL</Ltr> بجانبه!
            </div>
          </div>
          <AnimatedSticker name="gold_medal" size={50} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr auto 1fr", gap: 8, alignItems: "center", textAlign: "center" }}>
          <SurfaceCard borderAccent="#059669" bg="#D1FAE5" padding="11px 8px">
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 13.5, fontWeight: 900, color: "#065F46" }}>UNIQUE</div>
            <div style={{ fontFamily: FONT_AR, fontSize: 11.5, fontWeight: 800, color: "#059669", marginTop: 2 }}>ممنوع التكرار</div>
          </SurfaceCard>
          <span style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: "#4F46E5" }}>+</span>
          <SurfaceCard borderAccent="#DC2626" bg="#FFE4E6" padding="11px 8px">
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 13.5, fontWeight: 900, color: "#991B1B" }}>NOT NULL</div>
            <div style={{ fontFamily: FONT_AR, fontSize: 11.5, fontWeight: 800, color: "#DC2626", marginTop: 2 }}>ممنوع الفراغ</div>
          </SurfaceCard>
          <span style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: "#4F46E5" }}>=</span>
          <SurfaceCard borderAccent="#4F46E5" bg="#4F46E5" padding="11px 8px">
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 13.5, fontWeight: 900, color: "#FFFFFF" }}>PRIMARY KEY</div>
            <div style={{ fontFamily: FONT_AR, fontSize: 11.5, fontWeight: 800, color: "#E0E7FF", marginTop: 2 }}>واحد بالجدول</div>
          </SurfaceCard>
        </div>
      </SurfaceCard>

      <SurfaceCard
        borderAccent={methodsMode ? "#0284C7" : "#059669"}
        bg={methodsMode ? "#E0F2FE" : "#ECFDF5"}
        padding="12px 16px"
        style={{ direction: "rtl", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <AnimatedSticker name={methodsMode ? "pencil" : "check_mark"} size={38} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          <span style={{ fontFamily: FONT_AR, fontSize: 14, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
            {methodsMode
              ? "طريقتان صحيحتان في CREATE TABLE: على نفس السطر أو في سطر مستقل بالأسفل"
              : noRepeat
                ? "لست مضطراً لتكرار NOT NULL إذا كتبت PRIMARY KEY بجانب العمود ✓"
                : "المفتاح الأساسي يضمن فرادة كل صف تلقائياً"}
          </span>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene11Method2SideBeat = ({ frame, fps, startSec = 17.52, endSec = 20.34 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="hourglass"
    title="الطريقة الثانية قادمة..."
    accent="#059669"
    bg="#ECFDF5"
    pills={[{ label: "في سطر مستقل بنهاية الجدول", col: "#059669", bg: "#FFFFFF", enterSec: startSec }]}
  />
);

export const Scene11StudentLeaderBeat = ({ frame, fps, startSec = 20.22, endSec = 32.64, inline = false }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="قاعدة الطريقة الثانية: عرّف العمود أولاً قبل تعيينه PK بالأسفل!"
    accent="#059669"
    bg="#ECFDF5"
    steps={[
      { sticker: "graduation_cap", title: "١. تسجيل الطالب أولاً", sub: "ID int NOT NULL (في الأعلى)", col: "#0284C7", enterSec: startSec },
      { sticker: "gold_medal", title: "٢. تعيينه أميناً للفرقة", sub: "PRIMARY KEY (ID) بالأسفل", col: "#059669", enterSec: startSec + 0.5 },
    ]}
    bottomNote="تشبيه المحاضرة: لا يصح تعيين طالب أميناً للفرقة قبل تسجيله طالباً!"
    bottomSticker="lightbulb"
  />
);

export const Scene11CompositeFooterBeat = ({ frame, fps, startSec = 32.52, endSec = 48.9, inline = false }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    left={{
      sticker: "linked_paperclips",
      title: "المفتاح المركب (Ex16)",
      body: <Ltr accent="#4F46E5">CONSTRAINT PK_Person PRIMARY KEY (ID, LastName)</Ltr>,
      accent: "#4F46E5",
      bg: "#EEF2FF",
    }}
    right={{
      sticker: "gear",
      title: "التعديل والحذف (Ex17–19)",
      body: <Ltr accent="#DC2626">ALTER TABLE ... ADD / DROP CONSTRAINT PK_Person</Ltr>,
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
  />
);

// =========================================================================
// SCENE 12 STORY BEATS (FK Intro, Child Side, Referential Guard)
// =========================================================================

export const Scene12FkIntroBeat = ({ frame, fps, endSec = 9.1 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    left={{
      sticker: "linked_paperclips",
      title: "ربط جدولين بإحكام",
      body: "يربط المفتاح الأجنبي عموداً في جدول فرعي بمفتاح أساسي في جدول مرجعي.",
      accent: "#0284C7",
      bg: "#E0F2FE",
    }}
    right={{
      sticker: "locked",
      title: "منع تدمير الروابط",
      body: "يرفض النظام إضافة سجل فرعي لا يرتبط بسجل حقيقي في الجدول الرئيسي.",
      accent: "#059669",
      bg: "#D1FAE5",
    }}
    bottomNote="أشهر مثال بالمنهج: ربط جدول الطلبات Orders بجدول الأشخاص Persons"
    bottomAccent="#4F46E5"
    bottomSticker="target"
  />
);

export const Scene12ChildSideBeat = ({ frame, fps, startSec = 8.98, endSec = 16.26 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="package_box"
    title="الجدول الفرعي (Child)"
    accent="#059669"
    bg="#ECFDF5"
    pills={[{ label: "سيستقبل المفتاح الأجنبي FK", col: "#059669", bg: "#FFFFFF", enterSec: startSec }]}
  />
);

export const Scene12ReferentialGuardBeat = ({ frame, fps, stage = "roles", startSec, endSec, inline = false }) => {
  if (stage === "roles") {
    return (
      <RichMiniTableBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        inline={inline}
        title="العلاقة بين الجدول المرجعي Persons والفرعي Orders"
        badge="Parent ↔ Child"
        accent="#0284C7"
        sticker="linked_paperclips"
        dir="ltr"
        headers={["Persons.PersonID (PK)", "LastName", "Orders.OrderID", "Orders.PersonID (FK)"]}
        rows={[
          { cells: ["101", "أحمد", "#501", "101 ✓ متطابق"], enterSec: startSec, bg: "#D1FAE5" },
          { cells: ["102", "سارة", "#502", "102 ✓ متطابق"], enterSec: startSec + 0.45, bg: "#E0F2FE" },
        ]}
        note="المفتاح الأجنبي في Orders يشير إلى المفتاح الأساسي في Persons!"
      />
    );
  }

  const alterPhase = frame >= Math.round(36.98 * fps);
  return (
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      inline={inline}
      left={{
        sticker: "stop_sign",
        title: "طلب لشخص غير موجود ✗",
        body: "إدخال PersonID = 999 في Orders مرفوض فوراً لأنه غير مسجل في Persons!",
        accent: "#DC2626",
        bg: "#FFE4E6",
      }}
      right={{
        sticker: alterPhase ? "gear" : "check_mark",
        title: alterPhase ? "إضافة وحذف FK لاحقاً" : "حماية كاملة للروابط ✓",
        body: alterPhase ? <Ltr accent="#4F46E5">ADD FOREIGN KEY / DROP CONSTRAINT</Ltr> : "طلب #501 لـ PersonID = 101 مقبول ومرتبط بالمرجع.",
        accent: "#059669",
        bg: "#D1FAE5",
      }}
    />
  );
};

// =========================================================================
// SCENE 13 STORY BEATS (CHECK Gate, DEFAULT Nationality Form & Lifecycle)
// =========================================================================

export const Scene13CheckIntroBeat = ({ frame, fps, endSec = 6.94 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    left={{
      sticker: "check_mark",
      title: "٥. قيد التحقق CHECK",
      body: "يفحص القيمة المدخلة قبل حفظها للتأكد من مطابقتها لشرط منطقي.",
      accent: "#7C3AED",
      bg: "#EDE9FE",
    }}
    right={{
      sticker: "sparkles",
      title: "٦. القيد الافتراضي DEFAULT",
      body: "يضع قيمة تلقائية جاهزة في العمود إذا تركه المستخدم فارغاً.",
      accent: "#059669",
      bg: "#D1FAE5",
    }}
    bottomNote="شاهد الكود الحقيقي وأمثلة المحاضرة لـ CHECK و DEFAULT!"
    bottomAccent="#7C3AED"
    bottomSticker="laptop"
  />
);

export const Scene13CheckGateBeat = ({ frame, fps, startSec = 6.82, endSec = 15.08, inline = false }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    left={{
      sticker: "check_mark",
      title: <Ltr accent="#059669">Age = 21 &amp; Sandnes ✓</Ltr>,
      body: "يحقق شرط CHECK (Age >= 18) والشرط المركب المسمى CHK_Person!",
      accent: "#059669",
      bg: "#D1FAE5",
    }}
    right={{
      sticker: "cross_mark",
      title: <Ltr accent="#DC2626">Age = 15 ✗ مرفوض</Ltr>,
      body: "أصغر من 18 عاماً ← يرفض النظام إدخال الصف فوراً!",
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
  />
);

export const Scene13DefaultFormBeat = ({ frame, fps, startSec = 14.94, endSec = 31.96, inline = false }) => (
  <RichMiniTableBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="مثال المحاضرة: القيمة الافتراضية لعمود الجنسية (DEFAULT)"
    badge="Auto-Fill ⚡"
    accent="#059669"
    sticker="sparkles"
    dir="rtl"
    headers={["الطالب", "الإدخال اليدوي", "قيمة الجنسية المحفوظة"]}
    activeRowIdx={0}
    rows={[
      { cells: ["طالب المعهد (الأغلبية)", "لم يدخل قيمة", "N'مصري' تلقائياً ✓"], enterSec: startSec, bg: "#D1FAE5", accent: "#059669" },
      { cells: ["الطالب الوافد", "نعدّلها يدوياً", "السعودية / السودان ..."], enterSec: startSec + 0.45, bg: "#E0F2FE", accent: "#0284C7" },
    ]}
    note="وضع DEFAULT N'مصري' يوفر الوقت ولا نغيّره إلا للطالب الوافد!"
  />
);

export const Scene13DefaultOpsBeat = ({ frame, fps, startSec = 31.8, endSec = 42.1, inline = false }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="إدارة قيد DEFAULT: إنشاء ← تعديل ← حذف"
    accent="#7C3AED"
    bg="#EDE9FE"
    steps={[
      { sticker: "sparkles", title: "عند الإنشاء", sub: "DEFAULT 'Cairo'", col: "#059669", enterSec: startSec },
      { sticker: "pencil", title: "التعديل لاحقاً", sub: "SET / ADD DEFAULT FOR", col: "#4F46E5", enterSec: startSec + 0.35 },
      { sticker: "cross_mark", title: "الحذف", sub: "DROP DEFAULT", col: "#DC2626", enterSec: startSec + 0.7 },
    ]}
  />
);

// =========================================================================
// SCENE 14 STORY BEATS (Index Speedup, Single/Multi Col, Unique & Drop)
// =========================================================================

export const Scene14IndexSpeedupBeat = ({ frame, fps, endSec = 12.66 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    left={{
      sticker: "hourglass",
      title: "بدون فهرس (Full Scan)",
      body: "يمر النظام على ملايين الصفوف واحداً تلو الآخر ← استرجاع بطيء في الجداول الضخمة.",
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
    right={{
      sticker: "zap",
      title: "مع الفهرس (CREATE INDEX)",
      body: "يسرّع استرداد البيانات فوراً ولا يراه المستخدمون مباشرة في الواجهة.",
      accent: "#059669",
      bg: "#D1FAE5",
    }}
    bottomNote="الفهارس كائنات خلفية ذكية لتسريع البحث والاستعلامات!"
    bottomAccent="#0284C7"
    bottomSticker="magnifying_glass"
  />
);

export const Scene14IndexColumnsBeat = ({ frame, fps, startSec = 12.54, endSec = 24.76, inline = false }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    left={{
      sticker: "magnifying_glass",
      title: "Ex25: فهرس على عمود واحد",
      body: <Ltr accent="#0284C7">ON Persons (LastName)</Ltr>,
      accent: "#0284C7",
      bg: "#E0F2FE",
    }}
    right={{
      sticker: "bar_chart",
      title: "Ex26: فهرس متعدد الأعمدة",
      body: <Ltr accent="#4F46E5">ON Persons (LastName, FirstName)</Ltr>,
      accent: "#4F46E5",
      bg: "#EEF2FF",
    }}
    bottomNote="الفهرس العادي CREATE INDEX يسمح بالقيم المكررة!"
    bottomAccent="#0284C7"
    bottomSticker="check_mark"
  />
);

export const Scene14UniqueDropIndexBeat = ({ frame, fps, startSec = 24.6, endSec = 43.4, inline = false }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    left={{
      sticker: "locked",
      title: "CREATE UNIQUE INDEX",
      body: "إضافة كلمة UNIQUE تجعل الفهرس يمنع القيم المكررة في العمود!",
      accent: "#059669",
      bg: "#D1FAE5",
    }}
    right={{
      sticker: "gear",
      title: "DROP INDEX (SQL Server vs MySQL)",
      body: "SQL Server: DROP INDEX Persons.idx | MySQL: ALTER TABLE ... DROP INDEX idx",
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
  />
);

// =========================================================================
// SCENE 15 STORY BEATS (Final Exam Problem Specs, Live 5-Column Mapper, Bridge)
// =========================================================================

export const Scene15ExamBlueprintBeat = ({ frame, fps, endSec = 7.98 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="trophy"
    headerTitle="السؤال الثالث من الفصل الثالث (نموذج سؤال الفاينال العملي)"
    headerSub="المطلوب: إنشاء جدول Products متكامل الأنواع والقيود"
    accent="#059669"
    bg="#D1FAE5"
    tiles={[
      { sticker: "locked", title: "ProductID", sub: "عدد صحيح · PK · NOT NULL", col: "#4F46E5", bg: "#EEF2FF", enterSec: 0.35 },
      { sticker: "writing_hand", title: "ProductName", sub: "نص عربي 100 · NOT NULL", col: "#0284C7", bg: "#E0F2FE", enterSec: 0.8 },
      { sticker: "coin", title: "Price & Date", sub: "DECIMAL(10,2) + GETDATE()", col: "#059669", bg: "#D1FAE5", enterSec: 1.25 },
    ]}
    footerIcon="rocket"
    footerText="لنبني الآن جملة CREATE TABLE كاملة في SSMS!"
  />
);

export const Scene15ProductsMapperBeat = ({
  frame,
  fps,
  startSec = 7.84,
  endSec = 27.78,
  col1Sec = 8.56,
  col2Sec = 12.46,
  col3Sec = 16.62,
  col4Sec = 18.6,
  col5Sec = 23.5,
  inline = false,
}) => {
  const activeCol =
    frame >= Math.round(col5Sec * fps)
      ? 4
      : frame >= Math.round(col4Sec * fps)
        ? 3
        : frame >= Math.round(col3Sec * fps)
          ? 2
          : frame >= Math.round(col2Sec * fps)
            ? 1
            : frame >= Math.round(col1Sec * fps)
              ? 0
              : -1;

  return (
    <RichMiniTableBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      inline={inline}
      title="تفكيك أعمدة جدول Products من نص السؤال إلى SQL"
      badge="Live Exam Mapping"
      accent="#059669"
      sticker="target"
      dir="ltr"
      headers={["ProductID", "ProductName", "SupplierID", "Price", "DateAdded"]}
      activeColIdx={activeCol}
      rows={[
        { cells: ["INT", "NVARCHAR(100)", "INT", "DECIMAL(10,2)", "DATE"], enterSec: startSec, bg: "#E0F2FE" },
        { cells: ["PK NOT NULL", "NOT NULL", "—", "CHECK (>0)", "DEFAULT GETDATE()"], enterSec: startSec + 0.4, bg: "#D1FAE5", accent: "#059669" },
      ]}
      note="كل وصف في السؤال تحول إلى نوع بيانات + قيد مضبوط في جملة واحدة!"
    />
  );
};

export const Scene15QuizNextBridgeBeat = ({ frame, fps, startSec = 27.64, endSec = 40.3, inline = false }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    inline={inline}
    title="أتممنا الفصل الثالث DDL! خطوتك التالية:"
    accent="#7C3AED"
    bg="#EDE9FE"
    steps={[
      { sticker: "check_mark", title: "جدول Products", sub: "جاهز 100%", col: "#059669", enterSec: startSec },
      { sticker: "target", title: "بنك الأسئلة", sub: "14 سؤالاً تفاعلياً ↓", col: "#7C3AED", enterSec: startSec + 0.4 },
      { sticker: "rocket", title: "الفيديو الرابع", sub: "لغة معالجة البيانات DML", col: "#0284C7", enterSec: startSec + 0.8 },
    ]}
  />
);
