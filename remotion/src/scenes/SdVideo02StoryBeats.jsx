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
// SCENE 01 STORY BEATS (Intro, Two-Stage Bridge, Human Side, Compiler Flow)
// =========================================================================

export const Scene01WelcomeBeat = ({ frame, fps, endSec = 16.44 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="graduation_cap"
    headerTitle="أهلاً بكم في الفيديو الثاني · الفصل الثاني!"
    headerSub={
      <>
        مراجعة شاملة للخوارزميات وخرائط تدفق العمليات (<Ltr accent="#4F46E5">Algorithms &amp; Flowcharts</Ltr>)
      </>
    }
    accent="#4F46E5"
    bg="#EEF2FF"
    tiles={[
      {
        sticker: "books",
        title: "مراجعة الفيديو الأول",
        sub: "أنواع اللغات ومراحل الحل",
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: 0.25,
      },
      {
        sticker: "brain",
        title: "الخوارزميات المرتبة",
        sub: "خطوات منطقية قبل الكود",
        col: "#0284C7",
        bg: "#E0F2FE",
        enterSec: 0.43,
      },
      {
        sticker: "target",
        title: "خرائط التدفق القياسية",
        sub: "9 رموز و 5 أمثلة تطبيقية",
        col: "#059669",
        bg: "#D1FAE5",
        enterSec: 0.61,
      },
    ]}
    footerIcon="sparkles"
    footerText="في الفصل الثاني: نغوص في التخطيط المنطقي وحل المشكلات بلغة عالية المستوى"
  />
);

export const Scene01TwoStagesBridgeBeat = ({ frame, fps, startSec = 16.14, endSec = 23.86 }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    title="شكل (1-2) ص 13: مرحلتان متكاملتان لحل أي مشكلة بلغة عالية المستوى"
    accent="#4F46E5"
    bg="#EEF2FF"
    steps={[
      {
        sticker: "brain",
        title: "1. دور الإنسان",
        sub: "تخطيط وخوارزمية وكود مصدري",
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: startSec,
      },
      {
        sticker: "laptop",
        title: "لغة عالية المستوى",
        sub: <Ltr accent="#0284C7">Source Program</Ltr>,
        col: "#0284C7",
        bg: "#E0F2FE",
        enterSec: startSec + 0.35,
      },
      {
        sticker: "gear",
        title: "2. دور الحاسب",
        sub: "ترجمة وفحص وتنفيذ",
        col: "#059669",
        bg: "#D1FAE5",
        enterSec: startSec + 0.7,
      },
      {
        sticker: "check_mark",
        title: "النتائج النهائية",
        sub: <Ltr accent="#059669">Output</Ltr>,
        col: "#059669",
        bg: "#CCFBF1",
        enterSec: startSec + 1.05,
      },
    ]}
    bottomNote="التصميم والمنطق بيد الإنسان أولاً، ثم الترجمة والتنفيذ الآلي بيد الحاسب!"
    bottomSticker="lightbulb"
  />
);

export const Scene01HumanSideBeat = ({ frame, fps, startSec = 23.74, endSec = 34.56 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="brain"
    secondSticker="pencil"
    title="دور المبرمج قبل التشغيل"
    accent="#4F46E5"
    bg="#E0E7FF"
    pills={[
      { label: "1. تحديد المشكلة بوضوح", col: "#312E81", bg: "#EEF2FF", enterSec: startSec + 0.2 },
      { label: "2. تحليل مدخلات ومخرجات", col: "#0369A1", bg: "#E0F2FE", enterSec: 28.02 },
      { label: "3. وضع الخوارزمية والخريطة", col: "#6D28D9", bg: "#EDE9FE", enterSec: 29.58 },
      { label: "4. كتابة البرنامج المصدري", col: "#065F46", bg: "#D1FAE5", enterSec: 31.12 },
    ]}
  />
);

export const Scene01HumanDetailBeat = ({ frame, fps, startSec = 23.56, endSec = 34.60 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    left={{
      sticker: "writing_hand",
      title: "التصميم والتخطيط البشري",
      body: "فهم المشكلة وتحليل عناصرها ورسم الخريطة قبل لمس لوحة المفاتيح.",
      accent: "#4F46E5",
      bg: "#E0E7FF",
    }}
    right={{
      sticker: "laptop",
      title: "البرنامج المصدري",
      body: (
        <>
          كتابة الكود بلغة عالية المستوى مثل <Ltr accent="#0284C7">Python</Ltr> وإدخاله للحاسب.
        </>
      ),
      accent: "#0284C7",
      bg: "#E0F2FE",
    }}
    bottomNote="الخطوات 1 إلى 4 مسؤولية الإنسان بالكامل!"
    bottomAccent="#4F46E5"
    bottomSticker="target"
  />
);

export const Scene01CompilerPipelineBeat = ({ frame, fps, startSec = 34.30, endSec = 45.78 }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    title="المرحلة الثانية: كيف يحوّل الحاسب برنامجك المصدري إلى نتائج؟"
    accent="#059669"
    bg="#D1FAE5"
    steps={[
      {
        sticker: "gear",
        title: "5. الترجمة للآلة",
        sub: <Ltr accent="#059669">Compiler / Interpreter</Ltr>,
        col: "#059669",
        bg: "#D1FAE5",
        enterSec: startSec + 0.15,
      },
      {
        sticker: "warning",
        title: "6. هدف أو أخطاء",
        sub: "البرنامج الهدف أو قائمة أخطاء",
        col: "#D97706",
        bg: "#FEF3C7",
        enterSec: 38.92,
      },
      {
        sticker: "magnifying_glass",
        title: "7. فحص المعطيات",
        sub: "التأكد من سلامة البيانات",
        col: "#0284C7",
        bg: "#E0F2FE",
        enterSec: 41.66,
      },
      {
        sticker: "trophy",
        title: "8. التنفيذ والنتائج",
        sub: "إصدار المخرجات النهائية",
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: 43.18,
      },
    ]}
    bottomNote="الإنسان يخطط والحاسب يترجم ويفحص وينفّذ!"
    bottomSticker="check_mark"
  />
);

// =========================================================================
// SCENE 02 STORY BEATS (Al-Khwarizmi Origin, IPO Plan, Temperature Trace)
// =========================================================================

export const Scene02AlkhwarizmiBeat = ({ frame, fps, endSec = 19.58 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="books"
    headerTitle={
      <>
        أصل كلمة <Ltr accent="#0284C7">Algorithm</Ltr> وتعريفها العلمي
      </>
    }
    headerSub="اشتق الغربيون التسمية من اسم عالم الرياضيات العربي الكبير محمد بن موسى الخوارزمي"
    accent="#0284C7"
    bg="#E0F2FE"
    tiles={[
      {
        sticker: "graduation_cap",
        title: "عالم عربي رائد",
        sub: "محمد بن موسى الخوارزمي",
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: 0.25,
      },
      {
        sticker: "gear",
        title: "عمليات حسابية ومنطقية",
        sub: "خطوات وتعليمات مرتبة",
        col: "#0284C7",
        bg: "#E0F2FE",
        enterSec: 0.43,
      },
      {
        sticker: "check_mark",
        title: "تسلسل تتابعي منظم",
        sub: "خطوة بعد خطوة بلا قفز",
        col: "#059669",
        bg: "#D1FAE5",
        enterSec: 0.61,
      },
    ]}
    footerIcon="lightbulb"
    footerText="الخوارزمية: خطوات مرتبة لتنفيذ عمليات حسابية أو منطقية بشكل تتابعي متسلسل"
  />
);

export const Scene02InputProcessOutputBeat = ({ frame, fps, startSec = 19.28, endSec = 26.88 }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    title="انتبه: الخوارزمية ليست مجرد معادلة رياضية — بل خطة من 3 أركان"
    accent="#0284C7"
    bg="#E0F2FE"
    steps={[
      {
        sticker: "books",
        title: "1. الإدخال",
        sub: <Ltr accent="#0284C7">Input</Ltr>,
        col: "#0284C7",
        bg: "#E0F2FE",
        enterSec: startSec + 0.1,
      },
      {
        sticker: "gear",
        title: "2. الحساب",
        sub: <Ltr accent="#4F46E5">Process</Ltr>,
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: startSec + 0.4,
      },
      {
        sticker: "printer",
        title: "3. الإخراج",
        sub: <Ltr accent="#059669">Output</Ltr>,
        col: "#059669",
        bg: "#D1FAE5",
        enterSec: startSec + 0.7,
      },
    ]}
    bottomNote="تشمل الخطة الشاملة قراءة البيانات، المعالجة، وطباعة النتائج!"
    bottomSticker="target"
  />
);

export const Scene02TempTraceBeat = ({ frame, fps, startSec = 26.58, endSec = 43.68 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 14, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#4F46E5" bg="#EEF2FF" padding="11px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: "#312E81" }}>
            تتبع حي لمثال المتوسط: <Ltr accent="#4F46E5">T1=24, T2=28, T3=32</Ltr>
          </span>
          <AnimatedSticker name="bar_chart" size={32} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, textAlign: "center", fontFamily: FONT_AR }}>
          <div style={{ background: "#E0F2FE", border: "1.5px solid #0284C7", borderRadius: 10, padding: "7px 8px" }}>
            <div style={{ fontSize: 11.8, fontWeight: 900, color: "#0369A1" }}>الإدخال (خطوة 2)</div>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.8, fontWeight: 900, color: "#0F172A", marginTop: 2 }}>
              24, 28, 32
            </div>
          </div>
          <div style={{ background: "#FEF3C7", border: "1.5px solid #D97706", borderRadius: 10, padding: "7px 8px" }}>
            <div style={{ fontSize: 11.8, fontWeight: 900, color: "#92400E" }}>الحساب (خطوة 3)</div>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.8, fontWeight: 900, color: "#0F172A", marginTop: 2 }}>
              84 / 3 = 28
            </div>
          </div>
          <div style={{ background: "#D1FAE5", border: "1.5px solid #059669", borderRadius: 10, padding: "7px 8px" }}>
            <div style={{ fontSize: 11.8, fontWeight: 900, color: "#065F46" }}>الإخراج (خطوة 4)</div>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.8, fontWeight: 900, color: "#065F46", marginTop: 2 }}>
              Print AV = 28 ✓
            </div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 03 STORY BEATS (Flowchart Definition + Live Symbol Spotlights)
// =========================================================================

export const Scene03FlowchartIntroBeat = ({ frame, fps, endSec = 16.14 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="target"
    headerTitle={
      <>
        ما هي خريطة التدفق (<Ltr accent="#0284C7">Flowchart</Ltr>) أو مخطط الانسياب؟
      </>
    }
    headerSub="تمثيل بياني يعتمد على الرسم لتوضيح تسلسل العمليات اللازمة لحل مسألة"
    accent="#0284C7"
    bg="#E0F2FE"
    tiles={[
      {
        sticker: "pencil",
        title: "تمثيل بياني مرئي",
        sub: "أوضح من السرد النصي",
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: 0.25,
      },
      {
        sticker: "handshake",
        title: "لغة موحدة للمبرمجين",
        sub: "يفهمها الجميع بنفس المعنى",
        col: "#0284C7",
        bg: "#E0F2FE",
        enterSec: 0.43,
      },
      {
        sticker: "books",
        title: "9 رموز قياسية ثابتة",
        sub: "يجب حفظها ودلالتها بدقة",
        col: "#059669",
        bg: "#D1FAE5",
        enterSec: 0.61,
      },
    ]}
    footerIcon="star"
    footerText="جدول ص 14: 9 أشكال هندسية يتفق عليها جميع المبرمجين عالمياً"
  />
);

export const Scene03SymbolSpotlightBeat = ({ frame, fps, startSec = 15.84, endSec = 36.84 }) => (
  <>
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={19.44}
      left={{
        sticker: "rocket",
        title: (
          <>
            الشكل البيضوي (<Ltr accent="#4F46E5">Terminal</Ltr>)
          </>
        ),
        body: (
          <>
            يرمز لبداية (<Ltr accent="#4F46E5">Start</Ltr>) أو نهاية (<Ltr accent="#4F46E5">End</Ltr>) خريطة التدفق.
          </>
        ),
        accent: "#4F46E5",
        bg: "#E0E7FF",
      }}
      right={{
        sticker: "check_mark",
        title: "مثال الاستخدام القياسي",
        body: (
          <>
            نضع داخل الشكل كلمة <Ltr accent="#059669">Start</Ltr> في الأعلى و <Ltr accent="#059669">End</Ltr> في الأسفل.
          </>
        ),
        accent: "#059669",
        bg: "#D1FAE5",
      }}
      bottomNote="الرمز 1 من 9: الطرفي يحدد نقطة الانطلاق والتوقف بدقة!"
      bottomAccent="#4F46E5"
      bottomSticker="target"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={19.14}
      endSec={22.40}
      left={{
        sticker: "books",
        title: (
          <>
            متوازي الأضلاع (<Ltr accent="#0284C7">Input/Output</Ltr>)
          </>
        ),
        body: (
          <>
            يُستخدم لعمليات القراءة (<Ltr accent="#0284C7">Read</Ltr>) والطباعة (<Ltr accent="#0284C7">Print</Ltr>).
          </>
        ),
        accent: "#0284C7",
        bg: "#E0F2FE",
      }}
      right={{
        sticker: "printer",
        title: "أمثلة شائعة",
        body: (
          <>
            <Ltr accent="#0284C7">Read A, B</Ltr> أو <Ltr accent="#059669">Output Result</Ltr>.
          </>
        ),
        accent: "#059669",
        bg: "#CCFBF1",
      }}
      bottomNote="الرمز 2 من 9: لا تخلط بين متوازي الأضلاع (إدخال/إخراج) والمستطيل!"
      bottomAccent="#0284C7"
      bottomSticker="warning"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={22.10}
      endSec={25.84}
      left={{
        sticker: "gear",
        title: (
          <>
            المستطيل (<Ltr accent="#059669">Process</Ltr>)
          </>
        ),
        body: "يُخصص للعمليات الحسابية وتعيين القيم والتخزين بالذاكرة.",
        accent: "#059669",
        bg: "#D1FAE5",
      }}
      right={{
        sticker: "pencil",
        title: "أمثلة المعالجة",
        body: (
          <>
            <Ltr accent="#059669">Sum = Sum + N</Ltr> أو <Ltr accent="#059669">x = 1000 * 0.7</Ltr>.
          </>
        ),
        accent: "#4F46E5",
        bg: "#E0E7FF",
      }}
      bottomNote="الرمز 3 من 9: المستطيل للمعالجة والعمليات الحسابية فقط!"
      bottomAccent="#059669"
      bottomSticker="check_mark"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={25.54}
      endSec={29.12}
      left={{
        sticker: "question_mark",
        title: (
          <>
            المعين (<Ltr accent="#D97706">Decision</Ltr>)
          </>
        ),
        body: (
          <>
            لاتخاذ القرار والمقارنة المنطقية بمسارين (<Ltr accent="#059669">Yes</Ltr> / <Ltr accent="#DC2626">No</Ltr>).
          </>
        ),
        accent: "#D97706",
        bg: "#FEF3C7",
      }}
      right={{
        sticker: "balance_scale",
        title: "سؤال الشرط",
        body: (
          <>
            <Ltr accent="#D97706">Is number2 = 0?</Ltr> أو <Ltr accent="#D97706">{"Is A > B?"}</Ltr>
          </>
        ),
        accent: "#4F46E5",
        bg: "#EEF2FF",
      }}
      bottomNote="الرمز 4 من 9: رمز القرار يتفرع منه مساران أو أكثر!"
      bottomAccent="#D97706"
      bottomSticker="lightbulb"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={28.82}
      endSec={31.94}
      left={{
        sticker: "zap",
        title: (
          <>
            الشكل السداسي (<Ltr accent="#7C3AED">Loop / Prep</Ltr>)
          </>
        ),
        body: "يستخدم للتهيئة أو الدوران والتكرار الحلقي داخل البرنامج.",
        accent: "#7C3AED",
        bg: "#EDE9FE",
      }}
      right={{
        sticker: "hourglass",
        title: "متى يظهر؟",
        body: "عند وجود عداد تكرار أو شروط تحضير الحلقة التكرارية.",
        accent: "#4F46E5",
        bg: "#E0E7FF",
      }}
      bottomNote="الرمز 5 من 9: الشكل السداسي للتكرار والدوران"
      bottomAccent="#7C3AED"
      bottomSticker="sparkles"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={31.64}
      endSec={endSec}
      left={{
        sticker: "package_box",
        title: (
          <>
            مستطيل بخطين (<Ltr accent="#0D9488">Subroutine</Ltr>)
          </>
        ),
        body: "لاستدعاء برنامج فرعي أو دالة جاهزة معرفة مسبقاً.",
        accent: "#0D9488",
        bg: "#CCFBF1",
      }}
      right={{
        sticker: "gear",
        title: "فائدة التجزئة",
        body: "تجنب تكرار رسم خطوات البرنامج الفرعي داخل الخريطة الكبيرة.",
        accent: "#0284C7",
        bg: "#E0F2FE",
      }}
      bottomNote="الرمز 6 من 9: المستطيل ذو الخطين الجانبيين للبرامج الفرعية"
      bottomAccent="#0D9488"
      bottomSticker="check_mark"
    />
  </>
);

export const Scene03SymbolsSummaryStrip = ({ frame, fps, startSec = 36.54, endSec = 48.02 }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    title="الرموز التوجيهية والتوضيحية الثلاثة الأخيرة (7 – 9)"
    accent="#2563EB"
    bg="#E0E7FF"
    steps={[
      {
        sticker: "rocket",
        title: "7. السهم",
        sub: <Ltr accent="#2563EB">Flow Line · اتجاه السير</Ltr>,
        col: "#2563EB",
        bg: "#E0E7FF",
        enterSec: 36.72,
      },
      {
        sticker: "linked_paperclips",
        title: "8. الدائرة الصغيرة",
        sub: <Ltr accent="#DC2626">Connector · ربط الأجزاء</Ltr>,
        col: "#DC2626",
        bg: "#FFE4E6",
        enterSec: 39.38,
      },
      {
        sticker: "writing_hand",
        title: "9. قوس متقطع",
        sub: <Ltr accent="#4F46E5">Annotation · تعليقات</Ltr>,
        col: "#4F46E5",
        bg: "#EDE9FE",
        enterSec: 42.68,
      },
    ]}
    bottomNote="احفظ الأشكال التسعة ودلالاتها — تأتي مباشرة في الصح والخطأ والاختيار!"
    bottomSticker="trophy"
  />
);

// =========================================================================
// SCENE 04 STORY BEATS (Why Flowchart? + 5 Progressive Benefit Demos)
// =========================================================================

export const Scene04WhyFlowchartBeat = ({ frame, fps, endSec = 9.24 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="lightbulb"
    headerTitle="لماذا نرسم خريطة التدفق قبل كتابة الكود مباشرة؟"
    headerSub="يوضح الكتاب خمس فوائد رئيسية تجعل التخطيط بالرسم أداة المبرمج الأولى"
    accent="#059669"
    bg="#D1FAE5"
    tiles={[
      {
        sticker: "question_mark",
        title: "الكتابة المباشرة عشوائية",
        sub: "تزيد احتمالات الخلل المنطقي",
        col: "#DC2626",
        bg: "#FFE4E6",
        enterSec: 0.25,
      },
      {
        sticker: "brain",
        title: "رؤية ذهنية متكاملة",
        sub: "من البداية حتى النهاية",
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: 0.43,
      },
      {
        sticker: "gold_medal",
        title: "5 فوائد رئيسية (ص 14–15)",
        sub: "أساسية في أسئلة الفهم",
        col: "#059669",
        bg: "#D1FAE5",
        enterSec: 0.61,
      },
    ]}
    footerIcon="zap"
    footerText="التسلسل المنطقي في الرسم يكشف الأخطاء قبل كتابة سطر كود واحد!"
  />
);

export const Scene04BenefitDemoBeat = ({ frame, fps, startSec = 8.94, endSec = 39.02 }) => (
  <>
    <RichStepFlowBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={15.28}
      title="الفائدة 1: صورة متكاملة لخطوات الحل في ذهن المبرمج"
      accent="#4F46E5"
      bg="#EEF2FF"
      steps={[
        { sticker: "rocket", title: "البداية", sub: "وضوح المدخلات", col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec },
        { sticker: "gear", title: "الخطوات الوسطى", sub: "ترتيب العمليات", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 0.5 },
        { sticker: "check_mark", title: "النهاية", sub: "المخرج المطلوب", col: "#059669", bg: "#D1FAE5", enterSec: startSec + 1.0 },
      ]}
      bottomNote="ترى خريطة الحل كاملة من البداية للنهاية دفعة واحدة!"
      bottomSticker="eyes"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={14.98}
      endSec={21.48}
      left={{
        sticker: "magnifying_glass",
        title: "تشخيص الأخطاء المنطقية ✓",
        body: "تعتمد على التسلسل المنطقي فتكشف الشرط المعكوس أو المعادلة الناقصة فوراً.",
        accent: "#059669",
        bg: "#D1FAE5",
      }}
      right={{
        sticker: "warning",
        title: "قبل كتابة الكود الفعلي",
        body: "تصحح المسار على الورق قبل إضاعة ساعات في تعديل الشفرة البرمجية.",
        accent: "#D97706",
        bg: "#FEF3C7",
      }}
      bottomNote="الفائدة 2: كشف الأخطاء المنطقية مبكراً بفضل التسلسل المنطقي"
      bottomAccent="#059669"
      bottomSticker="target"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={21.18}
      endSec={27.72}
      left={{
        sticker: "pencil",
        title: "تعديل جزئي سريع ✓",
        body: "حدّث كتلة واحدة أو شرطاً محدداً داخل الخريطة بسلاسة.",
        accent: "#0284C7",
        bg: "#E0F2FE",
      }}
      right={{
        sticker: "cross_mark",
        title: "لا حاجة لإعادة الدراسة",
        body: "لست مضطراً لدراسة المشكلة كلها من الصفر عند طلب تعديل جديد.",
        accent: "#4F46E5",
        bg: "#E0E7FF",
      }}
      bottomNote="الفائدة 3: تيسّر إدخال التعديلات في أي جزء بسرعة!"
      bottomAccent="#0284C7"
      bottomSticker="zap"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={27.42}
      endSec={34.08}
      left={{
        sticker: "brain",
        title: "حدود التتبع الذهني",
        body: "عند تعدد الشروط والتفرعات يصعب على العقل تتبع كل المسارات ذهنياً.",
        accent: "#DC2626",
        bg: "#FFE4E6",
      }}
      right={{
        sticker: "linked_paperclips",
        title: "تنظيم التفرعات ✓",
        body: "الخريطة تضبط كل احتمال نعم/لا حتى لا يسقط أي مسار سهواً.",
        accent: "#D97706",
        bg: "#FEF3C7",
      }}
      bottomNote="الفائدة 4: ضرورية جداً مع كثرة الاحتمالات والتفرعات"
      bottomAccent="#D97706"
      bottomSticker="exclamation"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={33.78}
      endSec={endSec}
      left={{
        sticker: "books",
        title: "توثيق ومرجع مستقبلي ✓",
        body: "تصبح الخريطة مرجعاً جاهزاً لك أو لزملائك في مشكلات مشابهة.",
        accent: "#7C3AED",
        bg: "#EDE9FE",
      }}
      right={{
        sticker: "trophy",
        title: "إعادة الاستخدام",
        body: "يوفر الوقت والمجهود في المشاريع القادمة دون البدء من الصفر.",
        accent: "#059669",
        bg: "#D1FAE5",
      }}
      bottomNote="الفائدة 5: مرجع مستقبلي جاهز لحل مشكلات مشابهة!"
      bottomAccent="#7C3AED"
      bottomSticker="star"
    />
  </>
);

// =========================================================================
// SCENE 05 STORY BEATS (System vs Program Flowchart + 4 Program Subtypes)
// =========================================================================

export const Scene05TwoTypesIntroBeat = ({ frame, fps, endSec = 3.44 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    left={{
      sticker: "gear",
      title: (
        <>
          1. خرائط تدفق النظم (<Ltr accent="#D97706">System</Ltr>)
        </>
      ),
      body: "الأجهزة الهندسية وأنظمة التحكم الذاتي بالمصانع والمرور.",
      accent: "#D97706",
      bg: "#FEF3C7",
    }}
    right={{
      sticker: "laptop",
      title: (
        <>
          2. خرائط تدفق البرامج (<Ltr accent="#4F46E5">Program</Ltr>)
        </>
      ),
      body: "العلاقات المنطقية لخطوات حل مسألة برمجية محددة.",
      accent: "#4F46E5",
      bg: "#E0E7FF",
    }}
    bottomNote="التمييز الأهم في الامتحانات (ص 15): فرّق بدقة بين النوعين!"
    bottomAccent="#4F46E5"
    bottomSticker="police_light"
  />
);

export const Scene05SystemExamplesSideBeat = ({ frame, fps, startSec = 3.32, endSec = 27.60 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="gear"
    secondSticker="warning"
    title={
      <>
        أمثلة <Ltr accent="#D97706">System Flowchart</Ltr>
      </>
    }
    accent="#D97706"
    bg="#FEF3C7"
    pills={[
      { label: "عوامة خزانات المياه", col: "#0369A1", bg: "#E0F2FE", enterSec: 13.10 },
      { label: "إشارات المرور (سؤال ثابت!)", col: "#B91C1C", bg: "#FFE4E6", enterSec: 15.10 },
      { label: "أبراج تقطير البترول", col: "#92400E", bg: "#FEF3C7", enterSec: 18.44 },
      { label: "الغسالات الأوتوماتيك", col: "#065F46", bg: "#D1FAE5", enterSec: 20.12 },
    ]}
  />
);

export const Scene05SystemRealWorldBeat = ({ frame, fps, startSec = 3.14, endSec = 27.64 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    headerSticker="police_light"
    headerTitle={
      <>
        تطبيقات <Ltr accent="#D97706">SYSTEM FLOW CHART</Ltr> — تحكم هندسي وذاتي بالمصانع
      </>
    }
    accent="#D97706"
    bg="#FEF3C7"
    tiles={[
      {
        sticker: "warning",
        title: "إشارات المرور",
        sub: "مثال System لا Program!",
        col: "#DC2626",
        bg: "#FFE4E6",
        enterSec: startSec + 0.15,
      },
      {
        sticker: "house",
        title: "عوامة الخزانات والغسالات",
        sub: "تحكم ذاتي بمستوى المياه",
        col: "#0284C7",
        bg: "#E0F2FE",
        enterSec: startSec + 0.45,
      },
      {
        sticker: "fire",
        title: "أبراج تقطير البترول",
        sub: "ضبط الضغط والحرارة والصيانة",
        col: "#D97706",
        bg: "#FEF3C7",
        enterSec: startSec + 0.75,
      },
    ]}
    footerIcon="exclamation"
    footerText="توضح موقع ووظيفة كل مرحلة وربط النظام بالأنظمة الأخرى وصيانته!"
  />
);

export const Scene05ProgramBridgeBeat = ({ frame, fps, startSec = 27.34, endSec = 37.08 }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    title={
      <>
        النوع الثاني: <Ltr accent="#4F46E5">PROGRAM FLOW CHART</Ltr> — تمثيل منطق البرنامج
      </>
    }
    accent="#4F46E5"
    bg="#E0E7FF"
    steps={[
      {
        sticker: "brain",
        title: "1. الخوارزمية",
        sub: "خطوات الحل المرتبة",
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: startSec + 0.1,
      },
      {
        sticker: "pencil",
        title: "2. خريطة البرنامج",
        sub: "العلاقات المنطقية",
        col: "#0284C7",
        bg: "#E0F2FE",
        enterSec: startSec + 0.5,
      },
      {
        sticker: "laptop",
        title: "3. كود البرمجة",
        sub: (
          <>
            مثل <Ltr accent="#059669">Python</Ltr> وغيره
          </>
        ),
        col: "#059669",
        bg: "#D1FAE5",
        enterSec: startSec + 0.9,
      },
    ]}
    bottomNote="تمثل الخوارزمية بصرياً قبل تحويلها إلى شفرة برمجية!"
    bottomSticker="sparkles"
  />
);

export const Scene05FourPatternsFooterBeat = ({ frame, fps, startSec = 36.78, endSec = 47.55 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  const items = [
    { t: "1. تتابع بسيط", en: "Simple Sequential", bg: "#E0E7FF", col: "#4F46E5", enter: 39.22 },
    { t: "2. شكل متفرع", en: "Branched", bg: "#E0F2FE", col: "#0284C7", enter: 40.98 },
    { t: "3. دوران واحد", en: "Simple-Loop", bg: "#D1FAE5", col: "#059669", enter: 43.06 },
    { t: "4. دورانات متعددة", en: "Multi-Loop", bg: "#EDE9FE", col: "#7C3AED", enter: 44.88 },
  ];

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#4F46E5" bg="#EEF2FF" padding="10px 13px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 7 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: "#312E81" }}>
            الأنواع الأربعة لخرائط تدفق البرامج (<Ltr accent="#4F46E5">Program Flowchart</Ltr>)
          </span>
          <AnimatedSticker name="target" size={30} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 7, textAlign: "center", fontFamily: FONT_AR }}>
          {items.map((it) => {
            const active = frame >= Math.round(it.enter * fps);
            return (
              <div
                key={it.en}
                style={{
                  background: it.bg,
                  border: `1.8px solid ${active ? it.col : `${it.col}55`}`,
                  borderRadius: 10,
                  padding: "7px 6px",
                }}
              >
                <div style={{ fontSize: 12.2, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{it.t}</div>
                <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 10, fontWeight: 800, color: it.col, marginTop: 2 }}>
                  {it.en}
                </div>
              </div>
            );
          })}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 06 STORY BEATS (9 Guidelines + Arrow Rules Trap Demos)
// =========================================================================

export const Scene06DirectionRulesBeat = ({ frame, fps, endSec = 15.74 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="police_light"
    headerTitle="الإرشادات التسع الإلزامية عند رسم خرائط التدفق (ص 16)"
    headerSub="موضع متكرر جداً في أسئلة الصح والخطأ!"
    accent="#DC2626"
    bg="#FFE4E6"
    tiles={[
      {
        sticker: "sparkles",
        title: "نظيفة وسهلة التتبع",
        sub: "دون تقاطع خطوط عشوائي",
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: 0.25,
      },
      {
        sticker: "rocket",
        title: "من اليسار لليمين",
        sub: "الاتجاه الطبيعي للعمليات",
        col: "#0284C7",
        bg: "#E0F2FE",
        enterSec: 0.43,
      },
      {
        sticker: "target",
        title: "من أعلى إلى أسفل",
        sub: "تسلسل منطقي واضح",
        col: "#059669",
        bg: "#D1FAE5",
        enterSec: 0.61,
      },
    ]}
    footerIcon="exclamation"
    footerText="ترقّب الآن: قاعدة عدد الأسهم الداخلة والخارجة لكل رمز!"
  />
);

export const Scene06GridSideFillerBeat = ({ frame, fps, variant = "decision", startSec, endSec }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker={variant === "decision" ? "warning" : "target"}
    secondSticker={variant === "decision" ? "police_light" : "check_mark"}
    title={variant === "decision" ? "فخ رمز القرار قادم!" : "قاعدة الرمز الطرفي"}
    accent={variant === "decision" ? "#DC2626" : "#4F46E5"}
    bg={variant === "decision" ? "#FFE4E6" : "#E0E7FF"}
    pills={
      variant === "decision"
        ? [
            { label: "يدخل إليه خط واحد فقط", col: "#DC2626", bg: "#FEF3C7", enterSec: startSec + 0.2 },
            { label: "يخرج منه خطان فأكثر", col: "#059669", bg: "#D1FAE5", enterSec: startSec + 0.6 },
          ]
        : [
            { label: "Start: خط خارج فقط", col: "#4F46E5", bg: "#EEF2FF", enterSec: startSec + 0.2 },
            { label: "End: خط داخل فقط", col: "#059669", bg: "#D1FAE5", enterSec: startSec + 0.6 },
          ]
    }
  />
);

export const Scene06ArrowTrapDemoBeat = ({ frame, fps, startSec = 15.44, endSec = 35.64 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    left={{
      sticker: "check_mark",
      title: (
        <>
          الصحيح (<Ltr accent="#059669">Decision</Ltr>) ✓
        </>
      ),
      body: "يدخل إليه خط اتجاه واحد فقط، ويخرج منه خطان على الأقل (نعم / لا).",
      accent: "#059669",
      bg: "#D1FAE5",
    }}
    right={{
      sticker: "cross_mark",
      title: "الفخ المتكرر في الامتحان ✗",
      body: "الزعم بأن رمز القرار يدخل إليه خطان فأكثر — عبارة خاطئة تماماً!",
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
    bottomNote={
      <>
        المعالجة (<Ltr accent="#059669">Process</Ltr>): خط 1 خارج | الطرفي (<Ltr accent="#4F46E5">Terminal</Ltr>): خط 1 فقط!
      </>
    }
    bottomAccent="#DC2626"
    bottomSticker="police_light"
  />
);

export const Scene06NineRulesBottomBeat = ({ frame, fps, startSec = 35.34, endSec = 47.02 }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    title="الإرشادات الختامية الثلاث (التقسيم والاكتمال والاختبار)"
    accent="#4F46E5"
    bg="#E0E7FF"
    steps={[
      {
        sticker: "linked_paperclips",
        title: "7. دائرة الربط",
        sub: (
          <>
            عند كبر الخريطة نربطها بـ <Ltr accent="#DC2626">Connector</Ltr>
          </>
        ),
        col: "#DC2626",
        bg: "#FFE4E6",
        enterSec: 35.52,
      },
      {
        sticker: "check_mark",
        title: "8. بداية واحدة",
        sub: "تقود بوضوح إلى النهاية",
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: 39.26,
      },
      {
        sticker: "magnifying_glass",
        title: "9. اختبار مسبق",
        sub: "بمدخلات معروفة مخرجاتها",
        col: "#059669",
        bg: "#D1FAE5",
        enterSec: 42.98,
      },
    ]}
    bottomNote="القرار: خط داخل واحد، وخطان+ خارجان!"
    bottomSticker="warning"
  />
);

// =========================================================================
// SCENE 07 STORY BEATS (Pros & Cons + Pseudo-code & Desk Tracing)
// =========================================================================

export const Scene07ProsSideBeat = ({ frame, fps, startSec = 0.25, endSec = 13.20 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="thumbs_up"
    secondSticker="sparkles"
    title="ست ميزات ذهبية (ص 16)"
    accent="#059669"
    bg="#D1FAE5"
    pills={[
      { label: "اتصال جيد + تحليل فعال", col: "#065F46", bg: "#CCFBF1", enterSec: 3.58 },
      { label: "توثيق صحيح + تكويد كفء", col: "#0369A1", bg: "#E0F2FE", enterSec: 6.42 },
      { label: "تصحيح أخطاء + كفاءة صيانة", col: "#312E81", bg: "#E0E7FF", enterSec: 9.16 },
    ]}
  />
);

export const Scene07ProsVisualBeat = ({ frame, fps, startSec = 0.2, endSec = 13.24 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    headerSticker="star"
    headerTitle="لماذا يمدح الكتاب خرائط التدفق؟"
    accent="#059669"
    bg="#D1FAE5"
    tiles={[
      {
        sticker: "handshake",
        title: "اتصال وتحليل",
        sub: "تواصل سهل بين المبرمجين",
        col: "#059669",
        bg: "#D1FAE5",
        enterSec: 0.35,
      },
      {
        sticker: "books",
        title: "توثيق وتكويد",
        sub: "مرجع منظم لكتابة الشفرة",
        col: "#0284C7",
        bg: "#E0F2FE",
        enterSec: 0.55,
      },
      {
        sticker: "gear",
        title: "تصحيح وصيانة",
        sub: "تطوير وإصلاح سريع",
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: 0.75,
      },
    ]}
  />
);

export const Scene07ConsSpotlightBeat = ({ frame, fps, startSec = 12.94, endSec = 28.82 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    left={{
      sticker: "warning",
      title: "التعقيد عند كبر المشروع",
      body: "1. أسلوب معقد وكثير التفاصيل · 2. صعوبة التعديل وإعادة الرسم بالكامل.",
      accent: "#D97706",
      bg: "#FEF3C7",
    }}
    right={{
      sticker: "hourglass",
      title: "مشقة النسخ والتفاصيل",
      body: "3. مشقة نسخ الأشكال المتكررة · 4. كثرة التفاصيل تُصعّب قراءة اللوحة.",
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
    bottomNote="عند تعقد المشكلات ظهرت بدائل نصية مرنة مثل Pseudo-code!"
    bottomAccent="#D97706"
    bottomSticker="balance_scale"
  />
);

export const Scene07PseudoSideBeat = ({ frame, fps, startSec = 28.70, endSec = 36.86 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="writing_hand"
    secondSticker="pencil"
    title={
      <>
        وصف شبه مكتوب <Ltr accent="#4F46E5">Pseudo-code</Ltr>
      </>
    }
    accent="#4F46E5"
    bg="#E0E7FF"
    pills={[
      { label: "صياغة قريبة من لغات البرمجة", col: "#312E81", bg: "#EEF2FF", enterSec: startSec + 0.2 },
      { label: "بدون التزام حرفي بقواعد اللغة", col: "#6D28D9", bg: "#EDE9FE", enterSec: startSec + 1.0 },
    ]}
  />
);

export const Scene07TermsDemoBeat = ({ frame, fps, startSec = 28.52, endSec = 45.42 }) => (
  <RichCodeVisualBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    title={
      <>
        مثال <Ltr accent="#34D399">Pseudo-code</Ltr> + اختبار <Ltr accent="#34D399">Desk Tracing</Ltr> الورقي
      </>
    }
    codeText={"READ T1, T2, T3\nSET AV = (T1 + T2 + T3) / 3\nIF AV >= 25 THEN PRINT \"Warm\" ELSE PRINT \"Cool\""}
    outputTitle="Desk Tracing"
    outputText="تجربة يدوية على الورق بقيم (20, 30, 40) -> AV = 30 -> Warm ✓"
    sticker="monocle"
    accent="#4F46E5"
  />
);

// =========================================================================
// SCENE 08 STORY BEATS (Giza Institute Party 1000 Students, 48% Trap)
// =========================================================================

export const Scene08ProblemSetupBeat = ({ frame, fps, endSec = 19.68 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="graduation_cap"
    headerTitle="المثال التطبيقي 1 (ص 17): مسألة حفل معهد الجيزة العالي"
    headerSub="اقرأ المعطيات الأربعة بدقة واستعد لاكتشاف البيان المشتت!"
    accent="#4F46E5"
    bg="#EEF2FF"
    tiles={[
      {
        sticker: "books",
        title: "1000 طالب وطالبة",
        sub: "إجمالي طلاب المعهد",
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: 0.25,
      },
      {
        sticker: "question_mark",
        title: "48% نسبة البنات",
        sub: "معطى بالمعهد كله (انتبه!)",
        col: "#DC2626",
        bg: "#FFE4E6",
        enterSec: 0.43,
      },
      {
        sticker: "eyes",
        title: "70% حضروا الحفل",
        sub: "و 60% من الحضور أولاد",
        col: "#059669",
        bg: "#D1FAE5",
        enterSec: 0.61,
      },
    ]}
    footerIcon="target"
    footerText="المطلوب: حساب عدد البنات اللاتي حضرن الحفل (بترتيب منطقي إلزامي)"
  />
);

export const Scene08TrapAndOrderBeat = ({ frame, fps, startSec = 19.38, endSec = 29.78 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    left={{
      sticker: "stop_sign",
      title: (
        <>
          فخ الـ <Ltr accent="#DC2626">48%</Ltr> يُهمل تماماً!
        </>
      ),
      body: "نسبة البنات بالمعهد كله بيان غير مؤثر ولا يدخل في أي معادلة لحساب الحاضرين.",
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
    right={{
      sticker: "check_mark",
      title: (
        <>
          الترتيب الإلزامي: <Ltr accent="#059669">x ← y ← z</Ltr>
        </>
      ),
      body: (
        <>
          لا يمكن حساب <Ltr accent="#0284C7">y</Ltr> قبل <Ltr accent="#4F46E5">x</Ltr>، ولا حساب <Ltr accent="#059669">z</Ltr> قبل معرفة <Ltr accent="#4F46E5">x</Ltr> و <Ltr accent="#0284C7">y</Ltr>.
        </>
      ),
      accent: "#059669",
      bg: "#D1FAE5",
    }}
    bottomNote="سؤال امتحان متكرر: ترتيب المعادلات في الخوارزمية إلزامي وليس عشوائياً!"
    bottomAccent="#4F46E5"
    bottomSticker="police_light"
  />
);

export const Scene08PartyCalcBeat = ({ frame, fps, startSec = 29.48, endSec = 50.28 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 14, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  const yShow = frame >= Math.round(35.66 * fps);
  const zShow = frame >= Math.round(42.02 * fps);

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#059669" bg="#D1FAE5" padding="11px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: "#065F46" }}>
            التتبع العددي الإلزامي للحل (<Ltr accent="#059669">1000 → 700 → 420 → 280</Ltr>)
          </span>
          <AnimatedSticker name="bar_chart" size={32} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, textAlign: "center", fontFamily: FONT_AR }}>
          <div style={{ background: "#E0E7FF", border: "1.8px solid #4F46E5", borderRadius: 10, padding: "8px 6px" }}>
            <div style={{ fontSize: 11.8, fontWeight: 900, color: "#312E81" }}>1. إجمالي الحضور</div>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 12.2, fontWeight: 900, color: "#4F46E5", marginTop: 2 }}>
              x = 700
            </div>
          </div>
          <div
            style={{
              background: yShow ? "#E0F2FE" : "#FEF3C7",
              border: `1.8px solid ${yShow ? "#0284C7" : "#D97706"}`,
              borderRadius: 10,
              padding: "8px 6px",
            }}
          >
            <div style={{ fontSize: 11.8, fontWeight: 900, color: "#0369A1" }}>2. الأولاد الحاضرون</div>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 12.2, fontWeight: 900, color: "#0284C7", marginTop: 2 }}>
              {yShow ? "y = 420" : "y = x * 60%"}
            </div>
          </div>
          <div
            style={{
              background: zShow ? "#CCFBF1" : "#EDE9FE",
              border: `1.8px solid ${zShow ? "#059669" : "#7C3AED"}`,
              borderRadius: 10,
              padding: "8px 6px",
            }}
          >
            <div style={{ fontSize: 11.8, fontWeight: 900, color: "#065F46" }}>3. البنات الحاضرات ✓</div>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 12.2, fontWeight: 900, color: "#059669", marginTop: 2 }}>
              {zShow ? "z = 280 ✓" : "z = x - y"}
            </div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 09 STORY BEATS (Division of Two Numbers & Zero Check Flowchart)
// =========================================================================

export const Scene09IntroBeat = ({ frame, fps, endSec = 6.70 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="gear"
    headerTitle="المثال التطبيقي 2: خريطة قسمة رقمين وفحص المقام (ص 18)"
    headerSub="لماذا لا نقسم مباشرة بمجرد قراءة الرقمين؟"
    accent="#0284C7"
    bg="#E0F2FE"
    tiles={[
      {
        sticker: "books",
        title: "قراءة الرقمين",
        sub: <Ltr accent="#0284C7">number1, number2</Ltr>,
        col: "#0284C7",
        bg: "#E0F2FE",
        enterSec: 0.25,
      },
      {
        sticker: "warning",
        title: "حماية من القسمة على صفر",
        sub: <Ltr accent="#DC2626">Is number2 = 0?</Ltr>,
        col: "#DC2626",
        bg: "#FFE4E6",
        enterSec: 0.43,
      },
      {
        sticker: "target",
        title: "تفرّع بنهايتين",
        sub: (
          <>
            <Ltr accent="#4F46E5">Start</Ltr> واحدة و <Ltr accent="#059669">End 1 / End 2</Ltr>
          </>
        ),
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: 0.61,
      },
    ]}
    footerIcon="lightbulb"
    footerText="متابعة خطوات الخريطة من الأعلى للأسفل لحظة بلحظة!"
  />
);

export const Scene09BranchDemoBeat = ({ frame, fps, startSec = 6.40, endSec = 49.95 }) => (
  <>
    <RichStepFlowBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={16.12}
      title="الخطوتان الأوليان: البداية ثم قراءة الرقمين بمتوازي الأضلاع"
      accent="#0284C7"
      bg="#E0F2FE"
      steps={[
        { sticker: "rocket", title: "1. البداية", sub: <Ltr accent="#4F46E5">Start (بيضوي)</Ltr>, col: "#4F46E5", bg: "#E0E7FF", enterSec: 6.58 },
        { sticker: "books", title: "2. قراءة الأول", sub: <Ltr accent="#0284C7">Read number1</Ltr>, col: "#0284C7", bg: "#E0F2FE", enterSec: 8.70 },
        { sticker: "pencil", title: "3. قراءة الثاني", sub: <Ltr accent="#059669">Read number2</Ltr>, col: "#059669", bg: "#D1FAE5", enterSec: 12.20 },
      ]}
      bottomNote="نقرأ المدخلات أولاً داخل متوازي الأضلاع قبل أي عملية حسابية!"
      bottomSticker="check_mark"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={15.82}
      endSec={26.10}
      left={{
        sticker: "warning",
        title: "خطر القسمة المباشرة!",
        body: "قد تكون قيمة المقام (الرقم الثاني) تساوي صفراً فتتعطل العملية رياضياً.",
        accent: "#DC2626",
        bg: "#FFE4E6",
      }}
      right={{
        sticker: "question_mark",
        title: (
          <>
            نضع رمز القرار (<Ltr accent="#D97706">Diamond</Ltr>)
          </>
        ),
        body: (
          <>
            نسأل أولاً: هل <Ltr accent="#D97706">number2 = 0</Ltr>؟ ليخرج منه مساران.
          </>
        ),
        accent: "#D97706",
        bg: "#FEF3C7",
      }}
      bottomNote="فحص الشرط قبل القسمة قاعدة برمجية ذهبية!"
      bottomAccent="#D97706"
      bottomSticker="police_light"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={25.80}
      endSec={33.54}
      left={{
        sticker: "cross_mark",
        title: (
          <>
            مسار <Ltr accent="#DC2626">Yes</Ltr> (المقام = 0)
          </>
        ),
        body: (
          <>
            تجربة: <Ltr accent="#DC2626">15 / 0</Ltr> ← يتجه لمتوازي الأضلاع <Ltr accent="#DC2626">Print "Impossible"</Ltr>.
          </>
        ),
        accent: "#DC2626",
        bg: "#FFE4E6",
      }}
      right={{
        sticker: "stop_sign",
        title: (
          <>
            النهاية الأولى <Ltr accent="#991B1B">End (1)</Ltr>
          </>
        ),
        body: "يتوقف المسار الأول عند الشكل البيضوي الأول بعد التحذير.",
        accent: "#991B1B",
        bg: "#FEF3C7",
      }}
      bottomNote="عند تحقق الشرط Yes لا تُنفذ عملية القسمة إطلاقاً!"
      bottomAccent="#DC2626"
      bottomSticker="warning"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={33.24}
      endSec={44.70}
      left={{
        sticker: "gear",
        title: (
          <>
            مسار <Ltr accent="#059669">No</Ltr> (المقام ≠ 0)
          </>
        ),
        body: (
          <>
            تجربة: <Ltr accent="#059669">20 / 4</Ltr> ← مستطيل العملية يحسب <Ltr accent="#059669">Result = 5</Ltr>.
          </>
        ),
        accent: "#059669",
        bg: "#D1FAE5",
      }}
      right={{
        sticker: "printer",
        title: (
          <>
            طباعة ثم <Ltr accent="#059669">End (2)</Ltr>
          </>
        ),
        body: (
          <>
            متوازي أضلاع <Ltr accent="#0284C7">Output Result</Ltr> ثم يصل للنهاية الثانية.
          </>
        ),
        accent: "#0284C7",
        bg: "#E0F2FE",
      }}
      bottomNote="لاحظ تتابع الأشكال: مستطيل حساب ← متوازي إخراج ← بيضوي نهاية!"
      bottomAccent="#059669"
      bottomSticker="check_mark"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={44.40}
      endSec={endSec}
      left={{
        sticker: "rocket",
        title: (
          <>
            بداية واحدة فقط (<Ltr accent="#4F46E5">Start</Ltr>)
          </>
        ),
        body: "تبدأ الخريطة من نقطة دخول وحيدة تضمن انضباط تدفق العمليات.",
        accent: "#4F46E5",
        bg: "#E0E7FF",
      }}
      right={{
        sticker: "check_mark",
        title: (
          <>
            نهايتان عند التفرع (<Ltr accent="#059669">End 1 &amp; 2</Ltr>)
          </>
        ),
        body: "يجوز أن تنتهي الخريطة بأكثر من رمز End عند وجود مسارين مستقلين.",
        accent: "#059669",
        bg: "#D1FAE5",
      }}
      bottomNote="خلاصة شكل (2-2): بداية واحدة ونهايتان عند التفرع!"
      bottomAccent="#0284C7"
      bottomSticker="trophy"
    />
  </>
);

// =========================================================================
// SCENE 10 STORY BEATS (Sum 1..100 Single Loop & Desk Tracing)
// =========================================================================

export const Scene10LoopIntroBeat = ({ frame, fps, endSec = 6.98 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="chart_up"
    headerTitle="المثال التطبيقي 3: خريطة الدوران الواحد — مجموع 1 إلى 100 (ص 19)"
    headerSub="كيف تجمع 100 رقم باستخدام عداد واحد وحلقة تكرار؟"
    accent="#059669"
    bg="#D1FAE5"
    tiles={[
      {
        sticker: "gear",
        title: "التهيئة بالصفر",
        sub: <Ltr accent="#0284C7">Sum = 0, N = 0</Ltr>,
        col: "#0284C7",
        bg: "#E0F2FE",
        enterSec: 0.25,
      },
      {
        sticker: "zap",
        title: "حلقة الدوران الواحد",
        sub: <Ltr accent="#059669">Simple-Loop</Ltr>,
        col: "#059669",
        bg: "#D1FAE5",
        enterSec: 0.43,
      },
      {
        sticker: "trophy",
        title: "الناتج النهائي 5050",
        sub: <Ltr accent="#4F46E5">عند N = 100</Ltr>,
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: 0.61,
      },
    ]}
    footerIcon="target"
    footerText="تابع الخريطة مع جدول التتبع اليدوي Desk Tracing خطوة بخطوة!"
  />
);

export const Scene10LoopTraceStripBeat = ({ frame, fps, startSec = 6.68, endSec = 46.05 }) => (
  <>
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={18.16}
      left={{
        sticker: "gear",
        title: (
          <>
            التهيئة: <Ltr accent="#0284C7">Sum = 0, N = 0</Ltr>
          </>
        ),
        body: "نصفر المجموع والعداد داخل مستطيل قبل الدخول إلى حلقة الدوران.",
        accent: "#0284C7",
        bg: "#E0F2FE",
      }}
      right={{
        sticker: "pencil",
        title: "لماذا نبدأ بالصفر؟",
        body: "حتى لا تتراكم قيم عشوائية قديمة في الذاكرة أثناء الجمع المتكرر.",
        accent: "#4F46E5",
        bg: "#E0E7FF",
      }}
      bottomNote="بعد Start نهيئ Sum و N ثم ندخل حلقة الدوران!"
      bottomAccent="#0284C7"
      bottomSticker="lightbulb"
    />
    <RichStepFlowBeat
      frame={frame}
      fps={fps}
      startSec={17.86}
      endSec={28.96}
      title="داخل حلقة الدوران: زيادة العداد ثم التجميع ثم الشرط"
      accent="#059669"
      bg="#D1FAE5"
      steps={[
        { sticker: "zap", title: "1. زيادة العداد", sub: <Ltr accent="#059669">N = N + 1</Ltr>, col: "#059669", bg: "#D1FAE5", enterSec: 18.04 },
        { sticker: "chart_up", title: "2. الإضافة للمجموع", sub: <Ltr accent="#4F46E5">Sum = Sum + N</Ltr>, col: "#4F46E5", bg: "#E0E7FF", enterSec: 20.48 },
        { sticker: "question_mark", title: "3. فحص الشرط", sub: <Ltr accent="#D97706">{"N = 100?"}</Ltr>, col: "#D97706", bg: "#FEF3C7", enterSec: 23.94 },
      ]}
      bottomNote="في الدورة 1: N=1, Sum=1 | الدورة 2: N=2, Sum=3 | الدورة 3: N=3, Sum=6"
      bottomSticker="bar_chart"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={28.66}
      endSec={35.38}
      left={{
        sticker: "warning",
        title: (
          <>
            عندما تكون الإجابة <Ltr accent="#0284C7">No</Ltr>
          </>
        ),
        body: (
          <>
            يعود السهم للأعلى قبل خطوة <Ltr accent="#059669">N = N + 1</Ltr> (وليس قبل التهيئة!).
          </>
        ),
        accent: "#0284C7",
        bg: "#E0F2FE",
      }}
      right={{
        sticker: "cross_mark",
        title: "احذر خطأ الرجوع للتهيئة!",
        body: "لو عاد السهم قبل Sum=0 لصفر المجموع في كل دورة ولن ينتهي التكرار أبداً.",
        accent: "#DC2626",
        bg: "#FFE4E6",
      }}
      bottomNote="السهم المرتجع يتصل بعد مستطيل التهيئة وقبل N = N + 1"
      bottomAccent="#0284C7"
      bottomSticker="target"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={35.08}
      endSec={endSec}
      left={{
        sticker: "check_mark",
        title: (
          <>
            عندما يصبح <Ltr accent="#059669">N = 100 (Yes)</Ltr>
          </>
        ),
        body: "يخرج المسار من حلقة الدوران إلى متوازي أضلاع الطباعة.",
        accent: "#059669",
        bg: "#D1FAE5",
      }}
      right={{
        sticker: "trophy",
        title: (
          <>
            المخرج النهائي: <Ltr accent="#4F46E5">5050</Ltr>
          </>
        ),
        body: (
          <>
            يطبع <Ltr accent="#059669">Print Sum = 5050</Ltr> ثم يتوقف عند <Ltr accent="#4F46E5">End</Ltr>.
          </>
        ),
        accent: "#4F46E5",
        bg: "#E0E7FF",
      }}
      bottomNote="خمسة آلاف وخمسون هو مجموع الأعداد الطبيعية من 1 إلى 100!"
      bottomAccent="#059669"
      bottomSticker="party_popper"
    />
  </>
);

// =========================================================================
// SCENE 11 STORY BEATS (Max of Three Numbers A, B, C — Fig 2-4)
// =========================================================================

export const Scene11MaxIntroBeat = ({ frame, fps, endSec = 7.94 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="balance_scale"
    headerTitle={
      <>
        المثال التطبيقي 4: خريطة متفرعة لإيجاد أكبر 3 أرقام (<Ltr accent="#4F46E5">A, B, C</Ltr>)
      </>
    }
    headerSub="شكل (4-2) ص 20: كيف نصل للأكبر بثلاث مقارنات ثنائية متداخلة؟"
    accent="#4F46E5"
    bg="#EEF2FF"
    tiles={[
      {
        sticker: "books",
        title: "قراءة القيم الثلاث",
        sub: <Ltr accent="#4F46E5">Read A, B, C</Ltr>,
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: 0.25,
      },
      {
        sticker: "question_mark",
        title: "3 قرارات متداخلة",
        sub: "مقارنة رقمين في كل معين",
        col: "#D97706",
        bg: "#FEF3C7",
        enterSec: 0.43,
      },
      {
        sticker: "target",
        title: "نهاية موحدة End",
        sub: "تلتقي جميع المسارات الأربعة",
        col: "#059669",
        bg: "#D1FAE5",
        enterSec: 0.61,
      },
    ]}
    footerIcon="lightbulb"
    footerText="تفرّع ذكي يستبعد الرقم الأصغر في كل خطوة حتى يطبع الأكبر!"
  />
);

export const Scene11DryRunBeat = ({ frame, fps, startSec = 7.64, endSec = 43.72 }) => (
  <>
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={15.84}
      left={{
        sticker: "books",
        title: (
          <>
            1. قراءة <Ltr accent="#4F46E5">A, B, C</Ltr>
          </>
        ),
        body: (
          <>
            تجربة حية بالقيم: <Ltr accent="#4F46E5">A=10, B=25, C=18</Ltr> داخل متوازي الأضلاع.
          </>
        ),
        accent: "#4F46E5",
        bg: "#E0E7FF",
      }}
      right={{
        sticker: "question_mark",
        title: (
          <>
            2. القرار الأول <Ltr accent="#D97706">{"Is A > B?"}</Ltr>
          </>
        ),
        body: (
          <>
            هل <Ltr accent="#D97706">{"10 > 25"}</Ltr>؟ الإجابة تحدد أي رقم يُستبعد أولاً!
          </>
        ),
        accent: "#D97706",
        bg: "#FEF3C7",
      }}
      bottomNote="نبدأ دائماً بالمقارنة الأولى بين A و B"
      bottomAccent="#4F46E5"
      bottomSticker="target"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={15.54}
      endSec={26.06}
      left={{
        sticker: "check_mark",
        title: (
          <>
            لو كان <Ltr accent="#0284C7">{"A > B (Yes)"}</Ltr>
          </>
        ),
        body: (
          <>
            نستبعد <Ltr accent="#DC2626">B</Ltr> نهائياً، ونقارن في القرار الثاني <Ltr accent="#0284C7">{"Is A > C?"}</Ltr>
          </>
        ),
        accent: "#0284C7",
        bg: "#E0F2FE",
      }}
      right={{
        sticker: "printer",
        title: (
          <>
            النتيجة في فرع <Ltr accent="#059669">Yes</Ltr>
          </>
        ),
        body: (
          <>
            إن كان <Ltr accent="#059669">{"A > C"}</Ltr> نطبع <Ltr accent="#059669">A</Ltr>، وإلا نطبع <Ltr accent="#059669">C</Ltr>.
          </>
        ),
        accent: "#059669",
        bg: "#D1FAE5",
      }}
      bottomNote="استبعاد الخاسر يقلص المقارنة لرقمين فقط!"
      bottomAccent="#0284C7"
      bottomSticker="zap"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={25.76}
      endSec={40.50}
      left={{
        sticker: "magnifying_glass",
        title: (
          <>
            فرع <Ltr accent="#7C3AED">No (B ≥ A)</Ltr> — تجربتنا!
          </>
        ),
        body: (
          <>
            <Ltr accent="#DC2626">{"10 > 25"}</Ltr> خطأ (<Ltr accent="#DC2626">No</Ltr>) ← نستبعد <Ltr accent="#DC2626">A</Ltr> ونختبر <Ltr accent="#7C3AED">{"Is B > C?"}</Ltr>
          </>
        ),
        accent: "#7C3AED",
        bg: "#EDE9FE",
      }}
      right={{
        sticker: "trophy",
        title: (
          <>
            القرار الثالث: <Ltr accent="#059669">{"25 > 18 (Yes)"}</Ltr>
          </>
        ),
        body: (
          <>
            نعم <Ltr accent="#059669">B</Ltr> أكبر من <Ltr accent="#059669">C</Ltr> ← يطبع <Ltr accent="#059669">Print B</Ltr> (وإلا يطبع <Ltr accent="#0284C7">C</Ltr>)!
          </>
        ),
        accent: "#059669",
        bg: "#D1FAE5",
      }}
      bottomNote="تجربة سريعة: A=10, B=25, C=18 ← Print B ✓"
      bottomAccent="#7C3AED"
      bottomSticker="check_mark"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={40.20}
      endSec={endSec}
      left={{
        sticker: "linked_paperclips",
        title: "التقاء المسارات الأربعة",
        body: (
          <>
            كل مخارج الطباعة (<Ltr accent="#059669">Print A / B / C</Ltr>) تجتمع معاً.
          </>
        ),
        accent: "#4F46E5",
        bg: "#E0E7FF",
      }}
      right={{
        sticker: "check_mark",
        title: (
          <>
            نهاية واحدة <Ltr accent="#059669">End</Ltr>
          </>
        ),
        body: "تلتقي جميع المسارات المتفرعة عند رمز النهاية الوحيد بالأسفل.",
        accent: "#059669",
        bg: "#D1FAE5",
      }}
      bottomNote="عكس المثال 2: هنا تفرعت 4 مسارات والتقت في End واحدة!"
      bottomAccent="#4F46E5"
      bottomSticker="star"
    />
  </>
);

// =========================================================================
// SCENE 12 STORY BEATS (Daily Life Decision — Lamp Troubleshooting)
// =========================================================================

export const Scene12DailyIntroBeat = ({ frame, fps, endSec = 6.30 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="lightbulb"
    headerTitle="المثال التطبيقي 5: خريطة إصلاح لمبة لا تعمل (ص 21)"
    headerSub="خرائط التدفق ليست للحسابات الرياضية فقط — بل لقرارات الحياة اليومية!"
    accent="#D97706"
    bg="#FEF3C7"
    tiles={[
      {
        sticker: "warning",
        title: "حالة العطل",
        sub: "اللمبة لا تعمل",
        col: "#DC2626",
        bg: "#FFE4E6",
        enterSec: 0.25,
      },
      {
        sticker: "question_mark",
        title: "تسلسل قرارات منطقي",
        sub: "فحص الفيشة ثم الاحتراق",
        col: "#D97706",
        bg: "#FEF3C7",
        enterSec: 0.43,
      },
      {
        sticker: "check_mark",
        title: "3 حلول عملية",
        sub: "توصيل · استبدال · فني",
        col: "#059669",
        bg: "#D1FAE5",
        enterSec: 0.61,
      },
    ]}
    footerIcon="sparkles"
    footerText="تُثبت أن خرائط التدفق تنظم أي تسلسل منطقي خارج الحسابات!"
  />
);

export const Scene12LampStepsBeat = ({ frame, fps, startSec = 6.00, endSec = 36.68 }) => (
  <>
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={16.48}
      left={{
        sticker: "question_mark",
        title: "القرار 1: هل اللمبة موصلة بالفيشة؟",
        body: "نبدأ بأبسط سبب محتمل لعطل اللمبة قبل افتراض تلفها.",
        accent: "#D97706",
        bg: "#FEF3C7",
      }}
      right={{
        sticker: "zap",
        title: "إذا كانت الإجابة (لا)",
        body: "الحل الفوري: وصّل اللمبة بالفيشة وتنتهي المشكلة فوراً!",
        accent: "#059669",
        bg: "#D1FAE5",
      }}
      bottomNote="تسلسل الفحص المنطقي يبدأ بالتحقق من توصيل الكهرباء"
      bottomAccent="#D97706"
      bottomSticker="lightbulb"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={16.18}
      endSec={25.04}
      left={{
        sticker: "magnifying_glass",
        title: "القرار 2: هل اللمبة محترقة؟",
        body: "إذا كانت موصلة بالفيشة (نعم)، نفحص فتيل اللمبة نفسه.",
        accent: "#0284C7",
        bg: "#E0F2FE",
      }}
      right={{
        sticker: "sparkles",
        title: "إذا كانت الإجابة (نعم)",
        body: "الحل الثاني: استبدل اللمبة بأخرى جديدة سليمة.",
        accent: "#4F46E5",
        bg: "#E0E7FF",
      }}
      bottomNote="كل تفرّع يغلق احتمالاً محدداً حتى نصل للسبب الحقيقي"
      bottomAccent="#0284C7"
      bottomSticker="check_mark"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={24.74}
      endSec={29.26}
      left={{
        sticker: "warning",
        title: "إذا لم تكن محترقة (لا)",
        body: "الفيشة موصلة واللمبة سليمة، إذن العطل في الدائرة الكهربائية!",
        accent: "#D97706",
        bg: "#FEF3C7",
      }}
      right={{
        sticker: "gear",
        title: "الحل الثالث: استدعِ فنياً",
        body: "نستدعي فنياً كهربائياً متخصصاً لفحص الدائرة والأسلاك.",
        accent: "#DC2626",
        bg: "#FFE4E6",
      }}
      bottomNote="القرار الأخير يحمي المستخدم عند أعطال التوصيلات الداخلية"
      bottomAccent="#D97706"
      bottomSticker="police_light"
    />
    <RichStepFlowBeat
      frame={frame}
      fps={fps}
      startSec={28.96}
      endSec={endSec}
      title="الدرس الأهم من شكل (5-2): خرائط التدفق تنظم أي تسلسل منطقي للقرارات"
      accent="#059669"
      bg="#D1FAE5"
      steps={[
        { sticker: "zap", title: "1. لا ← وصّل", sub: "حل فوري بالفيشة", col: "#059669", bg: "#D1FAE5", enterSec: 29.05 },
        { sticker: "lightbulb", title: "2. نعم ← استبدل", sub: "لمبة جديدة", col: "#4F46E5", bg: "#E0E7FF", enterSec: 29.5 },
        { sticker: "gear", title: "3. لا ← فني", sub: "فحص الدائرة", col: "#D97706", bg: "#FEF3C7", enterSec: 29.95 },
      ]}
    />
  </>
);

// =========================================================================
// SCENE 13 STORY BEATS (185 Questions Bank — 6 Exam Traps Spotlights)
// =========================================================================

export const Scene13BankIntroBeat = ({ frame, fps, endSec = 10.08 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="police_light"
    headerTitle="خزان أسئلة الفصل الثاني: 185 سؤالاً امتحانيّاً!"
    headerSub="ملف الأسئلة (35 سؤالاً) + بنك الفصل الثاني (150 سؤالاً)"
    accent="#DC2626"
    bg="#FFE4E6"
    tiles={[
      {
        sticker: "books",
        title: "ملف أسئلة الفصل",
        sub: "35 سؤالاً مركزاً",
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: 0.25,
      },
      {
        sticker: "target",
        title: "بنك الفصل الثاني",
        sub: "150 سؤالاً شاملاً",
        col: "#0284C7",
        bg: "#E0F2FE",
        enterSec: 0.43,
      },
      {
        sticker: "warning",
        title: "أخطر 6 فخاخ",
        sub: "احفظ تصويبها قبل الكويز",
        col: "#DC2626",
        bg: "#FFE4E6",
        enterSec: 0.61,
      },
    ]}
    footerIcon="fire"
    footerText="نستعرض الآن أشهر أخطاء الطلاب وتصويبها الدقيق!"
  />
);

export const Scene13TrapSpotlightBeat = ({ frame, fps, startSec = 9.78, endSec = 52.08 }) => (
  <>
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={20.18}
      left={{
        sticker: "cross_mark",
        title: (
          <>
            فخ: إشارات المرور = <Ltr accent="#DC2626">Program</Ltr> ✗
          </>
        ),
        body: "خدعة شهيرة تخلط بين البرامج البرمجية وأنظمة التحكم الهندسية!",
        accent: "#DC2626",
        bg: "#FFE4E6",
      }}
      right={{
        sticker: "check_mark",
        title: (
          <>
            الصواب: <Ltr accent="#059669">SYSTEM FLOW CHART</Ltr> ✓
          </>
        ),
        body: "إشارات المرور وعوامة الخزانات والغسالات كلها خرائط تدفق النظم.",
        accent: "#059669",
        bg: "#D1FAE5",
      }}
      bottomNote="احفظها: المرور + المصانع + الأجهزة الهندسية = System Flowchart!"
      bottomAccent="#DC2626"
      bottomSticker="police_light"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={19.88}
      endSec={33.72}
      left={{
        sticker: "warning",
        title: (
          <>
            فخ مثال الحفل: الترتيب &amp; <Ltr accent="#D97706">48%</Ltr>
          </>
        ),
        body: (
          <>
            <Ltr accent="#D97706">y</Ltr> يعتمد على <Ltr accent="#4F46E5">x</Ltr> و <Ltr accent="#059669">z</Ltr> يعتمد على كليهما؛ و <Ltr accent="#DC2626">48%</Ltr> بيان غير مؤثر!
          </>
        ),
        accent: "#D97706",
        bg: "#FEF3C7",
      }}
      right={{
        sticker: "check_mark",
        title: (
          <>
            الصواب: <Ltr accent="#059669">x → y → z = 280</Ltr> ✓
          </>
        ),
        body: "ترتيب المعادلات إلزامي 100% ولا يجوز تغييره عشوائياً.",
        accent: "#059669",
        bg: "#D1FAE5",
      }}
      bottomNote="لا y قبل x ولا z قبل x و y — وأهمل 48% تماماً!"
      bottomAccent="#0284C7"
      bottomSticker="target"
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={33.42}
      endSec={37.14}
      left={{
        sticker: "gear",
        title: "المستطيل = المعالجة فقط ✓",
        body: "للعمليات الحسابية وتعيين القيم والتخزين.",
        accent: "#059669",
        bg: "#D1FAE5",
      }}
      right={{
        sticker: "books",
        title: "متوازي الأضلاع = الإدخال/الإخراج ✓",
        body: "لقراءة البيانات وطباعة المخرجات (عكسهما خطأ!).",
        accent: "#0284C7",
        bg: "#E0F2FE",
      }}
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={36.84}
      endSec={45.82}
      left={{
        sticker: "cross_mark",
        title: "فخ: القرار يدخله خطان ✗",
        body: "عبارة مضللة متكررة في أسئلة الصح والخطأ بالبنك.",
        accent: "#DC2626",
        bg: "#FFE4E6",
      }}
      right={{
        sticker: "check_mark",
        title: "الصواب: 1 داخل ← 2+ خارج ✓",
        body: "رمز القرار يدخل إليه خط واحد فقط ويخرج منه خطان فأكثر!",
        accent: "#4F46E5",
        bg: "#E0E7FF",
      }}
    />
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={45.52}
      endSec={endSec}
      left={{
        sticker: "check_mark",
        title: "تمنع الأخطاء المنطقية ✓",
        body: "الخريطة الصحيحة تضمن سلامة التسلسل والمنطق قبل التكويد.",
        accent: "#059669",
        bg: "#D1FAE5",
      }}
      right={{
        sticker: "warning",
        title: (
          <>
            لا تمنع <Ltr accent="#7C3AED">Syntax Errors</Ltr> !
          </>
        ),
        body: "الأخطاء النحوية عند كتابة الكود لاحقاً لا تمنعها الخريطة.",
        accent: "#7C3AED",
        bg: "#EDE9FE",
      }}
    />
  </>
);

// =========================================================================
// SCENE 14 STORY BEATS (Outro Celebration, Review, Video 3 Python Teaser)
// =========================================================================

export const Scene14CelebrationBeat = ({ frame, fps, endSec = 6.12 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="party_popper"
    headerTitle="تمت تغطية الفصل الثاني كاملاً بنسبة 100%!"
    headerSub="أمثلة الكتاب، القواعد التسع، المميزات والعيوب، و 185 سؤالاً"
    accent="#4F46E5"
    bg="#EEF2FF"
    tiles={[
      {
        sticker: "gold_medal",
        title: "9 رموز و 9 قواعد",
        sub: "حفظ تام لأشكال التدفق",
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: 0.25,
      },
      {
        sticker: "trophy",
        title: "5 أمثلة محلولة",
        sub: "من الحفل حتى اللمبة",
        col: "#059669",
        bg: "#D1FAE5",
        enterSec: 0.43,
      },
      {
        sticker: "sparkles",
        title: "جاهز للدرجة النهائية",
        sub: "حماية كاملة من الفخاخ",
        col: "#7C3AED",
        bg: "#EDE9FE",
        enterSec: 0.61,
      },
    ]}
    footerIcon="check_mark"
    footerText="أربع محطات رئيسية لخصت الفصل الثاني في متناول يدك الآن!"
  />
);

export const Scene14ReviewHandBeat = ({ frame, fps, startSec = 5.82, endSec = 14.20 }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    title="وصفة الدرجة النهائية قبل الامتحان: تتبع الخرائط بيدك مرة واحدة!"
    accent="#4F46E5"
    bg="#E0E7FF"
    steps={[
      { sticker: "target", title: "1. الرموز التسعة", sub: "شكل كل رمز ودلالته", col: "#4F46E5", bg: "#E0E7FF", enterSec: 6.00 },
      { sticker: "warning", title: "2. قواعد الأسهم", sub: "1 داخل / 2+ خارج للقرار", col: "#DC2626", bg: "#FFE4E6", enterSec: 7.50 },
      { sticker: "writing_hand", title: "3. تتبع يدوي", sub: "ارسم الخرائط الـ 5 بيدك", col: "#059669", bg: "#D1FAE5", enterSec: 9.20 },
    ]}
    bottomNote="التطبيق العملي بالورقة والقلم يضمن الدرجة النهائية 100%!"
    bottomSticker="gold_medal"
  />
);

export const Scene14PythonPreviewBeat = ({ frame, fps, startSec = 13.90, endSec = 26.52 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    headerSticker="rocket"
    headerTitle={
      <>
        المحطة القادمة (فيديو 3): رحلة لغة <Ltr accent="#0284C7">Python</Ltr> — الفصلان 3 و 4
      </>
    }
    accent="#0284C7"
    bg="#E0F2FE"
    tiles={[
      {
        sticker: "books",
        title: "تاريخها ومكتباتها",
        sub: (
          <>
            لماذا تسيطر <Ltr accent="#0284C7">Python</Ltr>؟
          </>
        ),
        col: "#0284C7",
        bg: "#E0F2FE",
        enterSec: 14.15,
      },
      {
        sticker: "gear",
        title: "آلية عمل المفسر",
        sub: <Ltr accent="#4F46E5">Interpreter</Ltr>,
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: 19.82,
      },
      {
        sticker: "laptop",
        title: "قواعد الكود الاحترافي",
        sub: "الفصلان الثالث والرابع",
        col: "#059669",
        bg: "#D1FAE5",
        enterSec: 24.12,
      },
    ]}
  />
);

export const Scene14QuizReadyBeat = ({ frame, fps, startSec = 26.22, endSec = 30.28 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 8 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", pointerEvents: "none" }}>
      <SurfaceCard
        borderAccent="#7C3AED"
        bg="#EDE9FE"
        padding="11px 15px"
        style={{
          direction: "rtl",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 11, fontFamily: FONT_AR }}>
          <AnimatedSticker name="target" size={44} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 15, fontWeight: 900, color: "#5B21B6" }}>
              ابدأ الآن حل بنك الأسئلة التفاعلي (14 سؤالاً)
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>
              أسئلة صح وخطأ واختيار وتطبيق عملي مع مؤقت 4 ثوانٍ لكل سؤال!
            </div>
          </div>
        </div>
        <AnimatedSticker name="alarm_clock" size={40} delay={wrap.startFrame + 3} exitFrame={endF} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 15 QUIZ BANK BOTTOM BEATS (Guaranteed >= 25% BotFill on Intro & Q1)
// =========================================================================

export const Scene15QuizIntroBottomBeat = ({ frame, fps, introFrames = 618 }) => {
  const endSec = introFrames / fps - 0.15;
  const wrap = getBeatState(frame, fps, 0.25, endSec, { enterDistance: 14, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  return (
    <BeatLayer
      state={wrap}
      style={{
        position: "absolute",
        left: 34,
        right: 34,
        bottom: 74,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent="#7C3AED"
        bg="#EDE9FE"
        padding="10px 14px"
        style={{
          direction: "rtl",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 10,
          alignItems: "center",
          fontFamily: FONT_AR,
        }}
      >
        <div
          style={{
            background: "#D1FAE5",
            border: "1.5px solid #059669",
            borderRadius: 12,
            padding: "8px 11px",
            display: "flex",
            alignItems: "center",
            gap: 9,
          }}
        >
          <AnimatedSticker name="books" size={34} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 12.8, fontWeight: 900, color: "#065F46" }}>تغطية 100% للفصل الثاني</div>
            <div style={{ fontSize: 11.4, fontWeight: 700, color: "#047857" }}>خوارزميات · رموز · 5 أمثلة</div>
          </div>
        </div>
        <div
          style={{
            background: "#FEF3C7",
            border: "1.5px solid #D97706",
            borderRadius: 12,
            padding: "8px 11px",
            display: "flex",
            alignItems: "center",
            gap: 9,
          }}
        >
          <AnimatedSticker name="trophy" size={34} delay={wrap.startFrame + 4} exitFrame={endF} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 12.8, fontWeight: 900, color: "#92400E" }}>تحدي 4 ثوانٍ لكل سؤال</div>
            <div style={{ fontSize: 11.4, fontWeight: 700, color: "#B45309" }}>تثبيت فوري للحل الصحيح ✓</div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene15QuizQuestionBottomBeat = ({
  frame,
  fps,
  qFrames,
  cdFrames,
  dur,
  optionCount = 2,
  questionId = 1,
}) => {
  const endSec = dur / fps - 0.12;
  const wrap = getBeatState(frame, fps, 0.25, endSec, { enterDistance: 12, exitFrames: 8 });
  if (!wrap.visible) return null;

  const revealFrame = qFrames + cdFrames;
  const isRevealed = frame >= revealFrame;
  const isCompact = optionCount > 2;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  if (isCompact) {
    return (
      <BeatLayer
        state={wrap}
        style={{
          position: "absolute",
          left: 34,
          right: 34,
          bottom: 72,
          pointerEvents: "none",
        }}
      >
        <SurfaceCard
          borderAccent={isRevealed ? "#059669" : "#7C3AED"}
          bg={isRevealed ? "#D1FAE5" : "#EDE9FE"}
          padding="8px 14px"
          style={{
            direction: "rtl",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            fontFamily: FONT_AR,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <AnimatedSticker
              name={isRevealed ? "trophy" : "target"}
              size={34}
              delay={wrap.startFrame}
              exitFrame={endF}
              exitDuration={7}
              loop
              entrance="pop"
              style={{ flexShrink: 0 }}
            />
            <span style={{ fontSize: 13, fontWeight: 900, color: isRevealed ? "#065F46" : "#5B21B6" }}>
              {isRevealed
                ? `سؤال ${questionId}: أحسنت! راجع القاعدة المثبتة أعلاه قبل السؤال التالي`
                : `سؤال ${questionId}: استبعد الخيارات الخاطئة قبل انتهاء مؤقت 4 ثوانٍ`}
            </span>
          </div>
          <CalmBadge
            label={isRevealed ? "✓ تم الحل" : "اختيار متعدد"}
            accent={isRevealed ? "#059669" : "#7C3AED"}
            bg="#FFFFFF"
          />
        </SurfaceCard>
      </BeatLayer>
    );
  }

  return (
    <BeatLayer
      state={wrap}
      style={{
        position: "absolute",
        left: 34,
        right: 34,
        bottom: 74,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent={isRevealed ? "#059669" : "#7C3AED"}
        bg={isRevealed ? "#D1FAE5" : "#EDE9FE"}
        padding="12px 15px"
        style={{
          direction: "rtl",
          display: "flex",
          flexDirection: "column",
          gap: 9,
          fontFamily: FONT_AR,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <AnimatedSticker
              name={isRevealed ? "gold_medal" : "lightbulb"}
              size={40}
              delay={wrap.startFrame}
              exitFrame={endF}
              exitDuration={7}
              loop
              entrance="pop"
              style={{ flexShrink: 0 }}
            />
            <div>
              <div style={{ fontSize: 14.2, fontWeight: 900, color: isRevealed ? "#065F46" : "#5B21B6" }}>
                {isRevealed ? "تم تثبيت المعلومة الامتحانية بنجاح ✓" : "مراجعة سريعة للفصل الثاني · ركّز قبل الكشف"}
              </div>
              <div style={{ fontSize: 12.2, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>
                {isRevealed
                  ? "اربط هذه الإجابة بالقاعدة الذهبية في خرائط التدفق"
                  : "اقرأ العبارة بدقة وانتبه لكلمات الفخاخ (المستطيل / متوازي الأضلاع / القرار)"}
              </div>
            </div>
          </div>
          <CalmBadge
            label={isRevealed ? "تم الكشف ✓" : `سؤال ${questionId} / 14`}
            accent={isRevealed ? "#059669" : "#7C3AED"}
            bg="#FFFFFF"
          />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, textAlign: "center" }}>
          <div style={{ background: "#E0E7FF", border: "1.5px solid #4F46E5", borderRadius: 10, padding: "7px 8px" }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: "#312E81" }}>الخوارزمية</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#4F46E5" }}>خطوات مرتبة شاملة</div>
          </div>
          <div style={{ background: "#E0F2FE", border: "1.5px solid #0284C7", borderRadius: 10, padding: "7px 8px" }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: "#0369A1" }}>الرموز والأسهم</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#0284C7" }}>9 أشكال قياسية</div>
          </div>
          <div style={{ background: "#FEF3C7", border: "1.5px solid #D97706", borderRadius: 10, padding: "7px 8px" }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: "#92400E" }}>الأمثلة الـ 5</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#B45309" }}>الحفل · القسمة · 5050</div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};
