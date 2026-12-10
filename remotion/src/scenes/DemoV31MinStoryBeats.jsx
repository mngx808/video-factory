import React from "react";
import {
  AnimatedSticker,
  BeatLayer,
  CalmBadge,
  FONT_AR,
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
// SCENE 01 STORY BEATS
// =========================================================================

export const Scene01AppsBeat = ({ frame, fps, endSec }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.15}
    endSec={endSec}
    headerSticker="electric_plug"
    headerTitle="كل تطبيقاتك تتصل بالسيرفر لحظياً"
    headerSub="هاتفك يطلب البيانات من السيرفر ولا يخزنها كلها محلياً"
    accent="#4F46E5"
    bg="#EEF2FF"
    tiles={[
      {
        sticker: "money_wings",
        title: "تطبيق البنك",
        sub: "رصيد فوري",
        col: "#059669",
        bg: "#ECFDF5",
        enterSec: 1.1,
      },
      {
        sticker: "delivery_truck",
        title: "تطبيق التوصيل",
        sub: "تتبع الطلب",
        col: "#0284C7",
        bg: "#F0F9FF",
        enterSec: 2.1,
      },
      {
        sticker: "cloud",
        title: "تطبيق الطقس",
        sub: "تحديث حي",
        col: "#7C3AED",
        bg: "#F5F3FF",
        enterSec: 3.0,
      },
    ]}
    footerIcon="zap"
    footerText="الجسر السريع بين التطبيق والسيرفر هو الـ API"
  />
);

export const Scene01FlowBottomBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, {
    enterDistance: 16,
    exitFrames: 8,
  });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  const cards = [
    {
      sticker: "rocket",
      title: "طلب العميل (Request)",
      body: "يرسل التطبيق طلباً محدداً عبر رابط الـ API دون تحميل كل قاعدة البيانات.",
      accent: "#4F46E5",
      bg: "#E0E7FF",
    },
    {
      sticker: "package_box",
      title: "رد السيرفر (Response)",
      body: "يعالج السيرفر الطلب ويرجع بيانات منظمة بصيغة JSON فوراً.",
      accent: "#059669",
      bg: "#D1FAE5",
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
        justifyContent: "space-between",
        gap: 10,
        pointerEvents: "none",
      }}
    >
      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, flex: 1 }}>
        {cards.map((c) => (
          <SurfaceCard
            key={c.title}
            borderAccent={`${c.accent}66`}
            bg={c.bg}
            padding="14px 12px"
            style={{
              direction: "rtl",
              height: "100%",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              gap: 8,
              fontFamily: FONT_AR,
            }}
          >
            <AnimatedSticker
              name={c.sticker}
              size={52}
              delay={wrap.startFrame}
              exitFrame={endF}
              exitDuration={6}
              loop
              entrance="pop"
            />
            <div style={{ fontSize: 15, fontWeight: 900, color: c.accent }}>{c.title}</div>
            <div style={{ fontSize: 12.8, fontWeight: 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.45 }}>
              {c.body}
            </div>
          </SurfaceCard>
        ))}
      </div>

      <SurfaceCard
        borderAccent="#0284C766"
        bg="#E0F2FE"
        padding="9px 14px"
        style={{
          direction: "rtl",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
        }}
      >
        <AnimatedSticker
          name="locked"
          size={28}
          delay={wrap.startFrame}
          exitFrame={endF}
          exitDuration={6}
          loop
          entrance="pop"
        />
        <span style={{ fontFamily: FONT_AR, fontSize: 13.2, fontWeight: 900, color: "#0369A1" }}>
          التواصل يتم في أجزاء من الثانية دون كشف قاعدة البيانات
        </span>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene01RequestSideBeat = ({ frame, fps, startSec, endSec }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="sparkles"
    title="خصائص الرد الذكي"
    accent="#059669"
    bg="#D1FAE5"
    pills={[
      { label: "بروتوكول HTTPS آمن", col: "#4F46E5", enterSec: startSec },
      { label: "صيغة JSON خفيفة", col: "#059669", enterSec: startSec + 0.5 },
      { label: "استجابة فورية", col: "#0284C7", enterSec: startSec + 1.0 },
    ]}
  />
);

export const Scene01BottomStripBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, {
    enterDistance: 10,
    exitFrames: 6,
  });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 5);

  return (
    <BeatLayer
      state={wrap}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent="#0284C7"
        bg="#E0F2FE"
        padding="9px 14px"
        style={{
          width: "100%",
          direction: "rtl",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          fontFamily: FONT_AR,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <AnimatedSticker
            name="lightbulb"
            size={30}
            delay={wrap.startFrame}
            exitFrame={endF}
            exitDuration={5}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
          <span style={{ fontSize: 13.2, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
            المستخدم يرى النتيجة النهائية بصيغة <Ltr accent="#0284C7" bg="#FFFFFF">JSON</Ltr> منظمة
          </span>
        </div>
        <CalmBadge label="Request → Response" accent="#FFFFFF" bg="#0284C7" />
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 02 STORY BEATS
// =========================================================================

export const Scene02IntroBeat = ({ frame, fps, endSec }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={0.15}
    endSec={endSec}
    title="كيف يفهم السيرفر ماذا تريد بالضبط؟"
    accent="#0284C7"
    bg="#F0F9FF"
    steps={[
      {
        sticker: "magnifying_glass",
        title: "اختر الأمر",
        sub: "HTTP Method",
        col: "#4F46E5",
        bg: "#EEF2FF",
        enterSec: 0.5,
      },
      {
        sticker: "rocket",
        title: "أرسل الطلب",
        sub: "API Endpoint",
        col: "#0284C7",
        bg: "#E0F2FE",
        enterSec: 1.8,
      },
      {
        sticker: "locked",
        title: "نفّذ بأمان",
        sub: "CRUD Action",
        col: "#059669",
        bg: "#ECFDF5",
        enterSec: 3.2,
      },
    ]}
    bottomNote="أربعة أوامر قياسية تحكم قراءة وإنشاء وتحديث وحذف البيانات"
    bottomSticker="sparkles"
  />
);

export const Scene02Cell1SideBeat = ({ frame, fps, startSec, endSec }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="lightbulb"
    title="أوامر الكتابة"
    accent="#059669"
    bg="#D1FAE5"
    pills={[
      { label: "POST للإنشاء", col: "#059669", enterSec: startSec },
      { label: "PUT للتحديث", col: "#D97706", enterSec: startSec + 0.5 },
      { label: "DELETE للحذف", col: "#DC2626", enterSec: startSec + 1.0 },
    ]}
  />
);

export const Scene02Row2Beat = ({ frame, fps, startSec, endSec }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    left={{
      sticker: "gear",
      title: "تعديل أو استبدال",
      body: "تحديث الحقول الموجودة بدقة عبر PUT.",
      accent: "#D97706",
      bg: "#FEF3C7",
    }}
    right={{
      sticker: "police_light",
      title: "حذف آمن ومقيّد",
      body: "إزالة السجل المطلوب فقط عبر DELETE.",
      accent: "#DC2626",
      bg: "#FEE2E2",
    }}
  />
);

export const Scene02Cell3SideBeat = ({ frame, fps, startSec, endSec }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="locked"
    title="صلاحية التنفيذ"
    accent="#DC2626"
    bg="#FEE2E2"
    pills={[
      { label: "تحقق من الهوية", col: "#DC2626", enterSec: startSec },
      { label: "حذف سجل محدد", col: "#4F46E5", enterSec: startSec + 0.5 },
    ]}
  />
);

export const Scene02BottomStripBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, {
    enterDistance: 10,
    exitFrames: 6,
  });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 5);

  return (
    <BeatLayer
      state={wrap}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent="#4F46E5"
        bg="#E0E7FF"
        padding="9px 14px"
        style={{
          width: "100%",
          direction: "rtl",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          fontFamily: FONT_AR,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <AnimatedSticker
            name="check_mark"
            size={30}
            delay={wrap.startFrame}
            exitFrame={endF}
            exitDuration={5}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
          <span style={{ fontSize: 13.2, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
            عمليات <Ltr accent="#4F46E5" bg="#FFFFFF">CRUD</Ltr> الأربع تحكم أي واجهة برمجية
          </span>
        </div>
        <CalmBadge label="GET · POST · PUT · DELETE" accent="#FFFFFF" bg="#4F46E5" />
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 03 STORY BEATS
// =========================================================================

export const Scene03StatusTableBeat = ({ frame, fps, endSec }) => (
  <RichMiniTableBeat
    frame={frame}
    fps={fps}
    startSec={0.15}
    endSec={endSec}
    title="مكتبة requests ورموز استجابة HTTP"
    badge="Python HTTP"
    accent="#059669"
    sticker="bar_chart"
    dir="rtl"
    headers={["رمز الحالة", "المعنى", "الدلالة في التطبيق"]}
    rows={[
      {
        enterSec: 0.3,
        accent: "#059669",
        cells: [<Ltr accent="#059669">200 OK</Ltr>, "نجاح الطلب", "البيانات عادت بنجاح"],
      },
      {
        enterSec: 0.9,
        accent: "#0284C7",
        cells: [<Ltr accent="#0284C7">201 Created</Ltr>, "تم الإنشاء", "حفظ سجل جديد"],
      },
      {
        enterSec: 1.5,
        accent: "#DC2626",
        cells: [<Ltr accent="#DC2626">404 Error</Ltr>, "غير موجود", "تحقق من المسار"],
      },
    ]}
    note="في بايثون نطلب البيانات بسطر واحد ونستخرجها فوراً كقاموس"
  />
);

export const Scene03BottomCompareBeat = ({ frame, fps, startSec, endSec }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    left={{
      sticker: "laptop",
      title: "سطر بايثون واحد",
      body: "requests.get() يتصل بالرابط ويجلب الرد.",
      accent: "#4F46E5",
      bg: "#E0E7FF",
    }}
    right={{
      sticker: "chart_up",
      title: "تحويل فوري لـ JSON",
      body: "response.json() يجهّز القاموس للعرض مباشرة.",
      accent: "#059669",
      bg: "#D1FAE5",
    }}
    bottomNote="استجابة سريعة برمز 200 OK في أجزاء من الثانية"
    bottomAccent="#059669"
    bottomSticker="zap"
  />
);

export const Scene03BottomStripBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, {
    enterDistance: 10,
    exitFrames: 6,
  });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 5);

  return (
    <BeatLayer
      state={wrap}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent="#059669"
        bg="#D1FAE5"
        padding="9px 14px"
        style={{
          width: "100%",
          direction: "rtl",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          fontFamily: FONT_AR,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <AnimatedSticker
            name="zap"
            size={30}
            delay={wrap.startFrame}
            exitFrame={endF}
            exitDuration={5}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
          <span style={{ fontSize: 13.2, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
            جاهز للعرض داخل التطبيق برمز <Ltr accent="#059669" bg="#FFFFFF">200 OK</Ltr>
          </span>
        </div>
        <CalmBadge label="Python dict" accent="#FFFFFF" bg="#059669" />
      </SurfaceCard>
    </BeatLayer>
  );
};
