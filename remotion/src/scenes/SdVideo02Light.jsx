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

const TOTAL_SCENES = 15;
const LESSON_LABEL = "تصميم البرامج · فيديو ٢";
const FOOTER_LABEL = "BIS Level 3 · Software Design Video 02 · Ch2 Algorithms & Flowcharts (v4_modern_light 4:5)";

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
// SCENE 01: HUMAN ROLE VS COMPUTER ROLE (FIG 2-1, P. 13)
// =========================================================================
const Scene01HumanVsComputer = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const humanSteps = [
    { num: 1, label: "تحديد المشكلة وفهم المطلوب" },
    { num: 2, label: "تحليل عناصر المشكلة (مدخلات / مخرجات)" },
    { num: 3, label: "وضع الخوارزمية وخريطة التدفق" },
    { num: 4, label: "كتابة البرنامج المصدري وإدخاله للحاسب" },
  ];
  const computerSteps = [
    { num: 5, label: "الترجمة إلى لغة الآلة (Compiler / Interpreter)" },
    { num: 6, label: "إنتاج البرنامج الهدف أو قائمة الأخطاء" },
    { num: 7, label: "فحص المعطيات والتأكد من سلامتها" },
    { num: 8, label: "التنفيذ الفعلي وإصدار النتائج النهائية" },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="الفصل الثاني: دور الإنسان ودور الحاسب"
      sceneNum={1}
      from={from}
      audioFile="audio/scene1.wav"
    >
      <HeroHeader
        mood="hook_excited"
        badge="الفيديو الثاني · شكل (1-2) ص 13"
        title="من يفعل ماذا في حل المشكلة؟"
        subtitle="مرحلتان متكاملتان: التخطيط والتصميم بيد الإنسان، والترجمة والتنفيذ بيد الحاسب."
      />

      <div dir="rtl" style={{ display: "flex", gap: 11, alignItems: "stretch" }}>
        <SpringReveal delay={4} direction="up" distance={14} style={{ flex: 1 }}>
          <SurfaceCard borderAccent="#4F46E588" bg="#EEF2FF" padding="11px 12px" style={{ height: "100%", boxSizing: "border-box" }}>
            <div style={{ fontFamily: FONT_AR, fontSize: 15, fontWeight: 900, color: "#312E81", marginBottom: 7 }}>
              {"👨‍💻 المرحلة الأولى: دور الإنسان"}
            </div>
            <StepChecklist steps={humanSteps} activeIdx={beat < 2 ? beat : -1} accent="#4F46E5" startFrame={4} stepFrames={5} />
          </SurfaceCard>
        </SpringReveal>

        <SpringReveal delay={12} direction="up" distance={14} style={{ flex: 1 }}>
          <SurfaceCard borderAccent="#05966988" bg="#ECFDF5" padding="11px 12px" style={{ height: "100%", boxSizing: "border-box" }}>
            <div style={{ fontFamily: FONT_AR, fontSize: 15, fontWeight: 900, color: "#065F46", marginBottom: 7 }}>
              {"💻 المرحلة الثانية: دور الحاسب"}
            </div>
            <StepChecklist steps={computerSteps} activeIdx={beat >= 2 ? beat - 2 : -1} accent="#059669" startFrame={10} stepFrames={5} />
          </SurfaceCard>
        </SpringReveal>
      </div>

      <SmartCaption
        text="الإنسان يخطط والحاسب ينفّذ"
        keyword="الحاسب ينفّذ"
        accent="#4F46E5"
        badge="!"
        delay={18}
        bottom={46}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 02: ALGORITHMS & AVERAGE TEMPERATURE EXAMPLE
// =========================================================================
const Scene02AlgorithmsIntro = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 5);
  const steps = [
    { num: 1, label: "ابدأ (Start)" },
    { num: 2, label: <>اقرأ درجات الحرارة الثلاث <Ltr accent="#0284C7">T1, T2, T3</Ltr></> },
    { num: 3, label: <>احسب المتوسط <Ltr accent="#4F46E5">{"AV = (T1 + T2 + T3) / 3"}</Ltr></> },
    { num: 4, label: <>اطبع النتيجة <Ltr accent="#059669">Print AV</Ltr></> },
    { num: 5, label: "توقف (Stop)" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="مفهوم الخوارزميات وأصل التسمية"
      sceneNum={2}
      from={from}
      audioFile="audio/scene2.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="نسبةً إلى العالم محمد بن موسى الخوارزمي"
        title="ما هي الخوارزمية (Algorithm)؟"
        subtitle="مجموعة خطوات مرتبة لتنفيذ عمليات حسابية أو منطقية بشكل تتابعي متسلسل ومنظم."
      />

      <CalloutBanner
        icon="🧭"
        title="الخوارزمية خطة شاملة (إدخال + حساب + إخراج) وليست مجرد معادلة رياضية."
        pill={<Ltr accent="#0284C7">Algorithm</Ltr>}
        accent="#0284C7"
        bg="#F0F9FF"
        delay={6}
      />

      <SurfaceCard borderAccent="#4F46E555" bg="#FFFFFF" padding="11px 14px" style={{ fontFamily: FONT_AR }}>
        <div style={{ fontSize: 15, fontWeight: 900, color: "#312E81", marginBottom: 7 }}>
          مثال تطبيقي: حساب متوسط 3 درجات حرارة
        </div>
        <StepChecklist steps={steps} activeIdx={beat} accent="#4F46E5" startFrame={8} stepFrames={5} />
      </SurfaceCard>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 03: 9 STANDARD FLOWCHART SYMBOLS (SVG GRID)
// =========================================================================
const FlowchartShapeIcon = ({ shape, color }) => {
  if (shape === "oval") {
    return (
      <svg width="64" height="30" viewBox="0 0 64 30">
        <rect x="4" y="4" width="56" height="22" rx="11" fill={`${color}18`} stroke={color} strokeWidth="2.4" />
      </svg>
    );
  }
  if (shape === "parallelogram") {
    return (
      <svg width="64" height="30" viewBox="0 0 64 30">
        <polygon points="14,4 58,4 50,26 6,26" fill={`${color}18`} stroke={color} strokeWidth="2.4" />
      </svg>
    );
  }
  if (shape === "rect") {
    return (
      <svg width="64" height="30" viewBox="0 0 64 30">
        <rect x="6" y="4" width="52" height="22" rx="3" fill={`${color}18`} stroke={color} strokeWidth="2.4" />
      </svg>
    );
  }
  if (shape === "diamond") {
    return (
      <svg width="64" height="30" viewBox="0 0 64 30">
        <polygon points="32,2 58,15 32,28 6,15" fill={`${color}18`} stroke={color} strokeWidth="2.4" />
      </svg>
    );
  }
  if (shape === "hexagon") {
    return (
      <svg width="64" height="30" viewBox="0 0 64 30">
        <polygon points="16,4 48,4 58,15 48,26 16,26 6,15" fill={`${color}18`} stroke={color} strokeWidth="2.4" />
      </svg>
    );
  }
  if (shape === "subroutine") {
    return (
      <svg width="64" height="30" viewBox="0 0 64 30">
        <rect x="6" y="4" width="52" height="22" fill={`${color}18`} stroke={color} strokeWidth="2.4" />
        <line x1="14" y1="4" x2="14" y2="26" stroke={color} strokeWidth="2.2" />
        <line x1="50" y1="4" x2="50" y2="26" stroke={color} strokeWidth="2.2" />
      </svg>
    );
  }
  if (shape === "arrow") {
    return (
      <svg width="64" height="30" viewBox="0 0 64 30">
        <line x1="8" y1="15" x2="48" y2="15" stroke={color} strokeWidth="2.8" />
        <polygon points="46,9 58,15 46,21" fill={color} />
      </svg>
    );
  }
  if (shape === "connector") {
    return (
      <svg width="64" height="30" viewBox="0 0 64 30">
        <circle cx="32" cy="15" r="10" fill={`${color}18`} stroke={color} strokeWidth="2.4" />
      </svg>
    );
  }
  return (
    <svg width="64" height="30" viewBox="0 0 64 30">
      <line x1="10" y1="15" x2="26" y2="15" stroke={color} strokeWidth="2" strokeDasharray="3 3" />
      <path d="M 38 4 L 28 4 L 28 26 L 38 26" fill="none" stroke={color} strokeWidth="2.4" />
    </svg>
  );
};

const Scene03NineSymbols = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 3);
  const shapes = [
    { shape: "oval", ar: "البيضوي (الطرفي)", en: "Terminal", use: "البداية والنهاية", col: "#4F46E5" },
    { shape: "parallelogram", ar: "متوازي الأضلاع", en: "Input/Output", use: "الإدخال والإخراج", col: "#0284C7" },
    { shape: "rect", ar: "المستطيل", en: "Process", use: "العمليات والتخزين", col: "#059669" },
    { shape: "diamond", ar: "المعين", en: "Decision", use: "اتخاذ القرار والاختيار", col: "#D97706" },
    { shape: "hexagon", ar: "السداسي", en: "Loop / Prep", use: "التكرار والدوران", col: "#7C3AED" },
    { shape: "subroutine", ar: "مستطيل بخطين", en: "Subroutine", use: "استدعاء برنامج فرعي", col: "#0D9488" },
    { shape: "arrow", ar: "السهم", en: "Flow Line", use: "اتجاه سير البرنامج", col: "#2563EB" },
    { shape: "connector", ar: "الدائرة الصغيرة", en: "Connector", use: "نقطة توصيل وربط", col: "#DC2626" },
    { shape: "comment", ar: "قوس متقطع", en: "Annotation", use: "كتابة التعليقات", col: "#64748B" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="الرموز التسعة القياسية لخرائط التدفق"
      sceneNum={3}
      from={from}
      audioFile="audio/scene3.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="جدول الرموز القياسية ص 14"
        title="9 أشكال هندسية يتفق عليها جميع المبرمجين"
        subtitle="لكل شكل دلالة محددة تماماً في الإدخال، المعالجة، القرار، الربط، أو التعليق."
      />

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 9 }}>
        {shapes.map((s, idx) => {
          const active = Math.floor(idx / 3) === beat;
          return (
            <SpringReveal key={idx} delay={3 + idx * 2} direction="up" distance={10}>
              <SurfaceCard
                padding="8px 8px"
                borderAccent={active ? s.col : `${s.col}44`}
                bg={active ? `${s.col}10` : "#FFFFFF"}
                style={{ textAlign: "center", fontFamily: FONT_AR }}
              >
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 4 }}>
                  <FlowchartShapeIcon shape={s.shape} color={s.col} />
                </div>
                <div style={{ fontSize: 13, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{s.ar}</div>
                <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 10.5, fontWeight: 700, color: s.col, marginBottom: 2 }}>
                  {s.en}
                </div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{s.use}</div>
              </SurfaceCard>
            </SpringReveal>
          );
        })}
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 04: 5 BENEFITS OF FLOWCHARTS
// =========================================================================
const Scene04FiveBenefits = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 5);
  const benefits = [
    { num: 1, title: "صورة متكاملة للحل", desc: "رؤية شاملة لخطوات البرنامج من البداية حتى النهاية.", col: "#4F46E5" },
    { num: 2, title: "تشخيص الأخطاء المنطقية", desc: "سهولة كشف الخلل المنطقي قبل كتابة الكود الفعلي.", col: "#059669" },
    { num: 3, title: "سهولة إدخال التعديلات", desc: "تحديث أي جزء بسرعة دون إعادة دراسة المشكلة كاملة.", col: "#0284C7" },
    { num: 4, title: "ضرورية مع كثرة التفرعات", desc: "تنظيم الاحتمالات المتعددة التي يصعب تتبعها ذهنياً.", col: "#D97706" },
    { num: 5, title: "مرجع مستقبلي جاهز", desc: "توثيق يساعد في حل مشكلات مشابهة مستقبلاً.", col: "#7C3AED" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="أهمية خرائط التدفق"
      sceneNum={4}
      from={from}
      audioFile="audio/scene4.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="فوائد الخرائط الخمس (ص 14–15)"
        title="لماذا نرسم خريطة التدفق قبل كتابة الكود؟"
        subtitle="خمس فوائد تجعل المخطط الانسيابي أداة المبرمج الأساسية قبل التنفيذ."
      />

      <StaggerList
        items={benefits}
        startFrame={4}
        stepFrames={6}
        gap={8}
        renderItem={(b, idx) => {
          const active = beat === idx;
          return (
            <SurfaceCard
              padding="9px 13px"
              borderAccent={active ? b.col : `${b.col}40`}
              bg={active ? `${b.col}10` : "#FFFFFF"}
              style={{ display: "flex", alignItems: "center", gap: 11, fontFamily: FONT_AR }}
            >
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 10,
                  background: active ? b.col : `${b.col}1A`,
                  color: active ? "#FFFFFF" : b.col,
                  fontWeight: 900,
                  fontSize: 15,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {b.num}
              </div>
              <div>
                <div style={{ fontSize: 14.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{b.title}</div>
                <div style={{ fontSize: 12.8, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{b.desc}</div>
              </div>
            </SurfaceCard>
          );
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 05: SYSTEM FLOWCHART VS PROGRAM FLOWCHART
// =========================================================================
const Scene05SystemVsProgram = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const programTypes = [
    { icon: "➡️", title: "تتابع بسيط", sub: "Simple Sequential", color: "#4F46E5" },
    { icon: "🔀", title: "شكل متفرع", sub: "Branched", color: "#0284C7" },
    { icon: "🔁", title: "دوران واحد", sub: "Simple-Loop", color: "#059669" },
    { icon: "🔄", title: "دورانات متعددة", sub: "Multi-Loop", color: "#7C3AED" },
  ];

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="أنواع خرائط التدفق"
      sceneNum={5}
      from={from}
      audioFile="audio/scene5.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="التمييز الأهم في الامتحانات (ص 15)"
        title="خرائط تدفق النظم vs خرائط تدفق البرامج"
        subtitle="الفرق بين أنظمة التحكم الهندسية بالمصانع وتسلسل المنطق البرمجي."
      />

      <SplitCompare
        delay={4}
        left={{
          badge: "خرائط تدفق النظم",
          title: <Ltr accent="#D97706">System Flowchart</Ltr>,
          accent: "#D97706",
          bg: "#FFFBEB",
          items: [
            "تصميم الأجهزة الهندسية وأنظمة التحكم الذاتي بالمصانع.",
            "أمثلة: إشارات المرور، عوامة الخزانات، أبراج تقطير البترول، والغسالات.",
            "توضح موقع كل مرحلة وربط النظام بالأنظمة الأخرى وصيانته.",
          ],
        }}
        right={{
          badge: "خرائط تدفق البرامج",
          title: <Ltr accent="#4F46E5">Program Flowchart</Ltr>,
          accent: "#4F46E5",
          bg: "#EEF2FF",
          items: [
            "توضح العلاقات المنطقية لخطوات حل مسألة برمجية محددة.",
            "تمثّل الخوارزمية قبل تحويلها لكود بايثون أو غيره.",
            "تنقسم إلى 4 أنواع رئيسية موضحة أدناه.",
          ],
        }}
      />

      <PipelineNodesDiagram nodes={programTypes} activeIndex={beat} accent="#4F46E5" />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 06: 9 DRAWING GUIDELINES & ARROW RULES (EXAM TRAPS)
// =========================================================================
const Scene06ArrowRules = ({ from }) => {
  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="إرشادات رسم خرائط التدفق التسع"
      sceneNum={6}
      from={from}
      audioFile="audio/scene6.wav"
    >
      <HeroHeader
        mood="warning_pitfall"
        badge="قواعد الأسهم الحرجة في الصح والخطأ (ص 16)"
        title="كم سهماً يدخل ويخرج من كل رمز؟"
        subtitle="الاتجاه الطبيعي: من اليسار لليمين ومن أعلى لأسفل، وبداية واحدة تؤدي للنهاية."
      />

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
        <SpringReveal delay={4} direction="up" distance={12}>
          <SurfaceCard borderAccent="#059669" bg="#ECFDF5" padding="11px 10px" style={{ textAlign: "center", fontFamily: FONT_AR }}>
            <svg width="100" height="72" viewBox="0 0 100 72">
              <line x1="50" y1="2" x2="50" y2="18" stroke="#059669" strokeWidth="2.4" />
              <polygon points="46,16 54,16 50,22" fill="#059669" />
              <rect x="20" y="23" width="60" height="24" rx="4" fill="#FFFFFF" stroke="#059669" strokeWidth="2.4" />
              <line x1="50" y1="47" x2="50" y2="64" stroke="#059669" strokeWidth="2.4" />
              <polygon points="46,62 54,62 50,69" fill="#059669" />
            </svg>
            <div style={{ fontSize: 14, fontWeight: 900, color: "#065F46" }}>رمز المعالجة</div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{"يخرج منه خط واحد فقط"}</div>
          </SurfaceCard>
        </SpringReveal>

        <SpringReveal delay={10} direction="up" distance={12}>
          <SurfaceCard borderAccent="#DC2626" bg="#FEF2F2" padding="11px 10px" style={{ textAlign: "center", fontFamily: FONT_AR }}>
            <svg width="100" height="72" viewBox="0 0 100 72">
              <line x1="50" y1="2" x2="50" y2="15" stroke="#059669" strokeWidth="2.4" />
              <polygon points="46,13 54,13 50,19" fill="#059669" />
              <polygon points="50,20 76,36 50,52 24,36" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.4" />
              <line x1="24" y1="36" x2="8" y2="36" stroke="#DC2626" strokeWidth="2.2" />
              <line x1="76" y1="36" x2="92" y2="36" stroke="#DC2626" strokeWidth="2.2" />
              <line x1="50" y1="52" x2="50" y2="67" stroke="#DC2626" strokeWidth="2.2" />
            </svg>
            <div style={{ fontSize: 14, fontWeight: 900, color: "#991B1B" }}>رمز القرار (هام!)</div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{"يدخل 1 فقط، ويخرج 2+"}</div>
          </SurfaceCard>
        </SpringReveal>

        <SpringReveal delay={16} direction="up" distance={12}>
          <SurfaceCard borderAccent="#4F46E5" bg="#EEF2FF" padding="11px 10px" style={{ textAlign: "center", fontFamily: FONT_AR }}>
            <svg width="100" height="72" viewBox="0 0 100 72">
              <rect x="22" y="10" width="56" height="22" rx="11" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2.4" />
              <text x="50" y="25" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="700" fill="#4F46E5">Start</text>
              <line x1="50" y1="32" x2="50" y2="56" stroke="#4F46E5" strokeWidth="2.4" />
              <polygon points="46,54 54,54 50,62" fill="#4F46E5" />
            </svg>
            <div style={{ fontSize: 14, fontWeight: 900, color: "#312E81" }}>الرمز الطرفي</div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{"خط 1 فقط (داخل أو خارج)"}</div>
          </SurfaceCard>
        </SpringReveal>
      </div>

      <CalloutBanner
        icon="⚠️"
        title="فخ متكرر: رمز القرار يدخل إليه خط واحد فقط (وليس خطين!) وتُختبر الخريطة بمدخلات معروفة مسبقاً."
        accent="#DC2626"
        bg="#FEF2F2"
        delay={20}
      />

      <SmartCaption
        text="القرار: خط داخل، خطان+ خارج"
        keyword="خط داخل"
        accent="#DC2626"
        badge="!"
        delay={22}
        bottom={46}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 07: PROS & CONS + PSEUDO-CODE & DESK TRACING
// =========================================================================
const Scene07ProsConsAndTerms = ({ from }) => {
  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="المميزات والعيوب + المصطلحات المكملة"
      sceneNum={7}
      from={from}
      audioFile="audio/scene7.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="الكتاب ص 16–17 + ملف أسئلة الفصل الثاني"
        title="6 مميزات و 4 عيوب لخرائط التدفق"
        subtitle="مع أهم مصطلحين في أسئلة الفصل: Pseudo-code و Desk Tracing."
      />

      <SplitCompare
        delay={4}
        left={{
          badge: "المميزات الست ✓",
          title: "نقاط القوة",
          accent: "#059669",
          bg: "#ECFDF5",
          items: [
            "1. الاتصال الجيد · 2. التحليل الفعال",
            "3. التوثيق الصحيح · 4. التكويد الكفء",
            "5. تصحيح الأخطاء · 6. كفاءة الصيانة",
          ],
        }}
        right={{
          badge: "العيوب الأربعة !",
          title: "عند تعقد المشكلة",
          accent: "#D97706",
          bg: "#FFFBEB",
          items: [
            "1. الأسلوب المعقد عند كبر المشروع",
            "2. صعوبة التعديلات وإعادة الرسم",
            "3. مشقة النسخ · 4. كثرة التفاصيل",
          ],
        }}
      />

      <SplitCompare
        delay={14}
        left={{
          badge: "وصف شبه مكتوب",
          title: <Ltr accent="#4F46E5">Pseudo-code</Ltr>,
          accent: "#4F46E5",
          bg: "#EEF2FF",
          items: ["تمثيل الخوارزمية بصياغة قريبة من لغات البرمجة دون التزام حرفي بقواعدها."],
        }}
        right={{
          badge: "اختبار يدوي",
          title: <Ltr accent="#7C3AED">Desk Tracing</Ltr>,
          accent: "#7C3AED",
          bg: "#F5F3FF",
          items: ["تتبع الخوارزمية يدوياً ببيانات تجريبية على الورق قبل كتابة الكود."],
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 08: EXAMPLE 1 — GIZA INSTITUTE PARTY (1000 STUDENTS, 48% TRAP)
// =========================================================================
const Scene08PartyExample = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const steps = [
    { num: "x", label: <>إجمالي الحضور: <Ltr accent="#4F46E5">{"x = 1000 * 0.70 = 700"}</Ltr> طالب وطالبة</> },
    { num: "y", label: <>عدد الأولاد الحاضرين: <Ltr accent="#0284C7">{"y = 700 * 0.60 = 420"}</Ltr> ولداً</> },
    { num: "z", label: <>عدد البنات الحاضرات: <Ltr accent="#059669">{"z = 700 - 420 = 280"}</Ltr> بنتاً ✓</> },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="المثال التطبيقي 1: مسألة الحفل"
      sceneNum={8}
      from={from}
      audioFile="audio/scene8.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="مثال الكتاب ص 17 · معهد الجيزة العالي (1000 طالب)"
        title="كم عدد البنات اللاتي حضرن الحفل؟"
        subtitle="حضر 70% من الإجمالي، وكان 60% من الحضور أولاداً؛ انتبه للبيان المشتت!"
      />

      <CalloutBanner
        icon="🚫"
        title="بيان غير مؤثر يُهمل تماماً: نسبة البنات بالمعهد 48% لا تدخل في الحساب!"
        pill={<Ltr accent="#DC2626">{"48% X"}</Ltr>}
        accent="#DC2626"
        bg="#FEF2F2"
        delay={4}
      />

      <StepChecklist steps={steps} activeIdx={beat} accent="#059669" startFrame={8} stepFrames={8} />

      <CalloutBanner
        icon="⚠️"
        title="الترتيب المنطقي إلزامي: لا يُحسب y قبل x، ولا يُحسب z قبل x و y."
        accent="#4F46E5"
        bg="#EEF2FF"
        delay={24}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 09: EXAMPLE 2 — DIVISION OF TWO NUMBERS & ZERO CHECK (FIG 2-2)
// =========================================================================
const Scene09DivisionFlowchart = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);

  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="المثال التطبيقي 2: القسمة على صفر"
      sceneNum={9}
      from={from}
      audioFile="audio/scene9.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="شكل (2-2) ص 18 + صورة العرض التقديمي"
        title="خريطة قسمة رقمين مع فحص المقام"
        subtitle="نقرأ الرقمين أولاً ثم نفحص هل المقام يساوي صفراً؛ لاحظ: بداية واحدة ونهايتان."
      />

      <SurfaceCard borderAccent="#0284C755" bg="#FFFFFF" padding="10px 12px">
        <svg viewBox="0 0 600 315" style={{ width: "100%", height: 295, display: "block" }}>
          {/* Start */}
          <rect x="235" y="6" width="130" height="34" rx="17" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.4" />
          <text x="300" y="28" textAnchor="middle" fontFamily={FONT_MONO} fontSize="14" fontWeight="700" fill="#312E81">Start</text>
          <line x1="300" y1="40" x2="300" y2="56" stroke="#4F46E5" strokeWidth="2.2" />
          <polygon points="295,54 305,54 300,62" fill="#4F46E5" />

          {/* Read number1 & number2 */}
          <polygon points="210,64 410,64 390,98 190,98" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2.4" />
          <text x="300" y="86" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="700" fill="#0369A1">
            Read number1, number2
          </text>
          <line x1="300" y1="98" x2="300" y2="116" stroke="#0284C7" strokeWidth="2.2" />
          <polygon points="295,114 305,114 300,122" fill="#0284C7" />

          {/* Decision */}
          <polygon
            points="300,124 410,164 300,204 190,164"
            fill={beat >= 1 ? "#FEF3C7" : "#FFFBEB"}
            stroke="#D97706"
            strokeWidth="2.8"
          />
          <text x="300" y="168" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13.5" fontWeight="700" fill="#92400E">
            {"Is number2 = 0?"}
          </text>

          {/* Left branch YES */}
          <line x1="190" y1="164" x2="105" y2="164" stroke="#DC2626" strokeWidth="2.4" />
          <line x1="105" y1="164" x2="105" y2="200" stroke="#DC2626" strokeWidth="2.4" />
          <polygon points="100,198 110,198 105,206" fill="#DC2626" />
          <text x="148" y="156" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill="#DC2626">Yes</text>

          <polygon points="25,208 195,208 180,246 10,246" fill={beat === 2 ? "#FEE2E2" : "#FEF2F2"} stroke="#DC2626" strokeWidth="2.2" />
          <text x="103" y="232" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.2" fontWeight="700" fill="#991B1B">
            {"Print \"Impossible\""}
          </text>
          <line x1="103" y1="246" x2="103" y2="268" stroke="#DC2626" strokeWidth="2.2" />
          <polygon points="98,266 108,266 103,274" fill="#DC2626" />
          <rect x="48" y="275" width="110" height="30" rx="15" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.2" />
          <text x="103" y="295" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="700" fill="#991B1B">End (1)</text>

          {/* Right branch NO */}
          <line x1="410" y1="164" x2="495" y2="164" stroke="#059669" strokeWidth="2.4" />
          <line x1="495" y1="164" x2="495" y2="188" stroke="#059669" strokeWidth="2.4" />
          <polygon points="490,186 500,186 495,194" fill="#059669" />
          <text x="452" y="156" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill="#059669">No</text>

          <rect x="398" y="195" width="194" height="32" rx="4" fill={beat === 3 ? "#D1FAE5" : "#ECFDF5"} stroke="#059669" strokeWidth="2.2" />
          <text x="495" y="216" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="700" fill="#065F46">
            {"Result = num1 / num2"}
          </text>
          <line x1="495" y1="227" x2="495" y2="242" stroke="#059669" strokeWidth="2.2" />
          <polygon points="490,240 500,240 495,248" fill="#059669" />

          <polygon points="415,249 585,249 570,275 400,275" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
          <text x="493" y="266" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="700" fill="#065F46">Output Result</text>
          <line x1="493" y1="275" x2="493" y2="282" stroke="#059669" strokeWidth="2.2" />

          <rect x="438" y="282" width="110" height="28" rx="14" fill="#D1FAE5" stroke="#059669" strokeWidth="2.2" />
          <text x="493" y="301" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="700" fill="#065F46">End (2)</text>
        </svg>
      </SurfaceCard>

      <SmartCaption
        text="بداية واحدة ونهايتان عند التفرع"
        keyword="ونهايتان"
        accent="#0284C7"
        badge="✓"
        delay={16}
        bottom={46}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 10: EXAMPLE 3 — SUM 1..100 SINGLE LOOP (FIG 2-3)
// =========================================================================
const Scene10SumLoopFlowchart = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 4);
  const traceRows = [
    { iter: "قبل الحلقة", n: "0", sum: "0", cond: "—" },
    { iter: "الدورة 1", n: "1", sum: "1", cond: "N = 100? No" },
    { iter: "الدورة 2", n: "2", sum: "3", cond: "N = 100? No" },
    { iter: "الدورة 3", n: "3", sum: "6", cond: "N = 100? No" },
    { iter: "الدورة 100", n: "100", sum: "5050", cond: "N = 100? Yes ✓" },
  ];

  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="المثال التطبيقي 3: مجموع 1 إلى 100"
      sceneNum={10}
      from={from}
      audioFile="audio/scene10.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="خريطة الدوران الواحد · شكل (3-2) ص 19"
        title="جمع الأعداد الطبيعية من 1 إلى 100"
        subtitle="تهيئة Sum = 0 و N = 0، ثم تكرار الزيادة والجمع حتى يصل N إلى 100."
      />

      <div dir="rtl" style={{ display: "flex", gap: 11, alignItems: "stretch" }}>
        <SurfaceCard borderAccent="#0284C755" bg="#FFFFFF" padding="8px 10px" style={{ flex: 1.05 }}>
          <svg viewBox="0 0 280 280" style={{ width: "100%", height: 262, display: "block" }}>
            <rect x="85" y="4" width="110" height="28" rx="14" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.2" />
            <text x="140" y="22" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="700" fill="#312E81">Start</text>
            <line x1="140" y1="32" x2="140" y2="46" stroke="#4F46E5" strokeWidth="2" />

            <rect x="65" y="47" width="150" height="30" rx="4" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2.2" />
            <text x="140" y="66" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="700" fill="#0369A1">Sum = 0, N = 0</text>
            <line x1="140" y1="77" x2="140" y2="92" stroke="#0284C7" strokeWidth="2" />

            {/* Loop entry dot */}
            <circle cx="140" cy="92" r="3.5" fill="#0284C7" />

            <rect x="75" y="99" width="130" height="28" rx="4" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
            <text x="140" y="117" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="700" fill="#065F46">N = N + 1</text>
            <line x1="140" y1="127" x2="140" y2="140" stroke="#059669" strokeWidth="2" />

            <rect x="65" y="141" width="150" height="28" rx="4" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
            <text x="140" y="159" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="700" fill="#065F46">Sum = Sum + N</text>
            <line x1="140" y1="169" x2="140" y2="181" stroke="#059669" strokeWidth="2" />

            <polygon points="140,182 208,207 140,232 72,207" fill="#FFFBEB" stroke="#D97706" strokeWidth="2.4" />
            <text x="140" y="211" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="700" fill="#92400E">{"N = 100?"}</text>

            {/* Loop back NO */}
            <path d="M 72 207 L 24 207 L 24 92 L 136 92" fill="none" stroke="#0284C7" strokeWidth="2.6" strokeDasharray="5 3" />
            <polygon points="132,88 139,92 132,96" fill="#0284C7" />
            <text x="44" y="198" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="900" fill="#0284C7">No</text>

            {/* Exit YES */}
            <line x1="140" y1="232" x2="140" y2="246" stroke="#059669" strokeWidth="2.2" />
            <text x="158" y="243" fontFamily={FONT_MONO} fontSize="11" fontWeight="900" fill="#059669">Yes</text>

            <polygon points="78,247 212,247 202,272 68,272" fill="#D1FAE5" stroke="#059669" strokeWidth="2.2" />
            <text x="140" y="264" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="700" fill="#065F46">Print Sum (5050)</text>
          </svg>
        </SurfaceCard>

        <SurfaceCard borderAccent="#4F46E555" bg="#FFFFFF" padding="10px 11px" style={{ flex: 1, fontFamily: FONT_AR }}>
          <div style={{ fontSize: 14, fontWeight: 900, color: "#312E81", marginBottom: 7 }}>
            جدول التتبع اليدوي (Desk Tracing)
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {traceRows.map((r, idx) => {
              const active = beat === Math.min(3, idx);
              return (
                <div
                  key={idx}
                  style={{
                    background: idx === 4 ? "#ECFDF5" : active ? "#EEF2FF" : "#F8FAFC",
                    border: `1.5px solid ${idx === 4 ? "#059669" : active ? "#4F46E5" : "#E2E8F0"}`,
                    borderRadius: 10,
                    padding: "6px 9px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
                    <span>{r.iter}</span>
                    <Ltr accent={idx === 4 ? "#059669" : "#4F46E5"}>{`N=${r.n}, Sum=${r.sum}`}</Ltr>
                  </div>
                  <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 700, color: idx === 4 ? "#047857" : LIGHT_THEME.textMuted, marginTop: 2 }}>
                    {r.cond}
                  </div>
                </div>
              );
            })}
          </div>
        </SurfaceCard>
      </div>
    </SceneShell>
  );
};

// =========================================================================
// SCENE 11: EXAMPLE 4 — MAX OF THREE NUMBERS A, B, C (FIG 2-4)
// =========================================================================
const Scene11MaxThreeNumbers = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 3);
  return (
    <SceneShell
      mood="concept_thinking"
      sectionTitle="المثال التطبيقي 4: أكبر 3 أرقام"
      sceneNum={11}
      from={from}
      audioFile="audio/scene11.wav"
    >
      <HeroHeader
        mood="concept_thinking"
        badge="خريطة متفرعة · شكل (4-2) ص 20"
        title="إيجاد الرقم الأكبر بين A و B و C"
        subtitle="ثلاثة قرارات متداخلة تقارن رقمين في كل خطوة حتى تلتقي جميع المسارات عند End."
      />

      <SurfaceCard borderAccent="#4F46E555" bg="#FFFFFF" padding="10px 12px">
        <svg viewBox="0 0 600 265" style={{ width: "100%", height: 245, display: "block" }}>
          <rect x="240" y="4" width="120" height="28" rx="14" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.2" />
          <text x="300" y="22" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="700" fill="#312E81">Read A, B, C</text>
          <line x1="300" y1="32" x2="300" y2="48" stroke="#4F46E5" strokeWidth="2" />

          {/* Decision 1: A > B */}
          <polygon points="300,50 375,78 300,106 225,78" fill="#FFFBEB" stroke="#D97706" strokeWidth="2.4" />
          <text x="300" y="83" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="700" fill="#92400E">{"Is A > B?"}</text>

          {/* Yes -> A > C */}
          <line x1="225" y1="78" x2="145" y2="78" stroke="#059669" strokeWidth="2.2" />
          <line x1="145" y1="78" x2="145" y2="108" stroke="#059669" strokeWidth="2.2" />
          <text x="184" y="71" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="900" fill="#059669">Yes</text>

          <polygon points="145,110 218,136 145,162 72,136" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2.2" />
          <text x="145" y="140" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="700" fill="#0369A1">{"Is A > C?"}</text>

          <line x1="72" y1="136" x2="48" y2="136" stroke="#059669" strokeWidth="2" />
          <line x1="48" y1="136" x2="48" y2="178" stroke="#059669" strokeWidth="2" />
          <rect x="14" y="180" width="76" height="28" rx="4" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="52" y="198" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="700" fill="#065F46">Print A</text>

          <line x1="218" y1="136" x2="240" y2="136" stroke="#DC2626" strokeWidth="2" />
          <line x1="240" y1="136" x2="240" y2="178" stroke="#DC2626" strokeWidth="2" />
          <rect x="200" y="180" width="80" height="28" rx="4" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="240" y="198" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="700" fill="#065F46">Print C</text>

          {/* No -> B > C */}
          <line x1="375" y1="78" x2="455" y2="78" stroke="#DC2626" strokeWidth="2.2" />
          <line x1="455" y1="78" x2="455" y2="108" stroke="#DC2626" strokeWidth="2.2" />
          <text x="415" y="71" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="900" fill="#DC2626">No</text>

          <polygon points="455,110 528,136 455,162 382,136" fill={beat >= 1 ? "#EDE9FE" : "#F5F3FF"} stroke="#7C3AED" strokeWidth="2.4" />
          <text x="455" y="140" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="700" fill="#5B21B6">{"Is B > C?"}</text>

          <line x1="382" y1="136" x2="360" y2="136" stroke="#059669" strokeWidth="2" />
          <line x1="360" y1="136" x2="360" y2="178" stroke="#059669" strokeWidth="2" />
          <rect x="320" y="180" width="80" height="28" rx="4" fill={beat === 2 ? "#D1FAE5" : "#ECFDF5"} stroke="#059669" strokeWidth="2.2" />
          <text x="360" y="198" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="700" fill="#065F46">Print B</text>

          <line x1="528" y1="136" x2="552" y2="136" stroke="#DC2626" strokeWidth="2" />
          <line x1="552" y1="136" x2="552" y2="178" stroke="#DC2626" strokeWidth="2" />
          <rect x="512" y="180" width="80" height="28" rx="4" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="552" y="198" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="700" fill="#065F46">Print C</text>

          {/* Merge to End */}
          <line x1="52" y1="208" x2="52" y2="232" stroke="#64748B" strokeWidth="1.8" />
          <line x1="240" y1="208" x2="240" y2="232" stroke="#64748B" strokeWidth="1.8" />
          <line x1="360" y1="208" x2="360" y2="232" stroke="#64748B" strokeWidth="1.8" />
          <line x1="552" y1="208" x2="552" y2="232" stroke="#64748B" strokeWidth="1.8" />
          <line x1="52" y1="232" x2="552" y2="232" stroke="#64748B" strokeWidth="1.8" />
          <rect x="250" y="236" width="100" height="26" rx="13" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.2" />
          <text x="300" y="253" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="700" fill="#312E81">End</text>
        </svg>
      </SurfaceCard>

      <CalloutBanner
        icon="🔢"
        title="تجربة سريعة: A=10, B=25, C=18 ← هل 10 أكبر من 25؟ (لا) ← هل 25 أكبر من 18؟ (نعم) ← Print B"
        accent="#7C3AED"
        bg="#F5F3FF"
        delay={14}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 12: EXAMPLE 5 — LAMP TROUBLESHOOTING (FIG 2-5)
// =========================================================================
const Scene12LampFlowchart = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 3);
  return (
    <SceneShell
      mood="aha_surprised"
      sectionTitle="المثال التطبيقي 5: معالجة عدم عمل اللمبة"
      sceneNum={12}
      from={from}
      audioFile="audio/scene12.wav"
    >
      <HeroHeader
        mood="aha_surprised"
        badge="خرائط الحياة اليومية · شكل (5-2) ص 21"
        title="خريطة تدفق إصلاح لمبة لا تعمل"
        subtitle="تُثبت أن خرائط التدفق تنظم أي تسلسل منطقي للقرارات خارج الحسابات الرياضية."
      />

      <SurfaceCard borderAccent="#D9770655" bg="#FFFFFF" padding="10px 12px">
        <svg viewBox="0 0 600 275" style={{ width: "100%", height: 258, display: "block" }}>
          <rect x="210" y="6" width="180" height="32" rx="16" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2.4" />
          <text x="300" y="27" textAnchor="middle" fontFamily={FONT_AR} fontSize="14" fontWeight="900" fill="#991B1B">اللمبة لا تعمل</text>
          <line x1="300" y1="38" x2="300" y2="56" stroke="#DC2626" strokeWidth="2.2" />

          {/* Decision 1: Plugged in? */}
          <polygon points="300,58 410,92 300,126 190,92" fill={beat === 0 ? "#FEF3C7" : "#FFFBEB"} stroke="#D97706" strokeWidth="2.4" />
          <text x="300" y="96" textAnchor="middle" fontFamily={FONT_AR} fontSize="13.5" fontWeight="900" fill="#92400E">هل اللمبة موصلة بالفيشة؟</text>

          {/* NO -> Plug in */}
          <line x1="190" y1="92" x2="95" y2="92" stroke="#DC2626" strokeWidth="2.2" />
          <line x1="95" y1="92" x2="95" y2="128" stroke="#DC2626" strokeWidth="2.2" />
          <text x="145" y="84" textAnchor="middle" fontFamily={FONT_AR} fontSize="13" fontWeight="900" fill="#DC2626">لا</text>
          <rect x="18" y="130" width="154" height="36" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
          <text x="95" y="153" textAnchor="middle" fontFamily={FONT_AR} fontSize="13.5" fontWeight="900" fill="#065F46">وصّل اللمبة بالفيشة</text>

          {/* YES -> Burned out? */}
          <line x1="410" y1="92" x2="465" y2="92" stroke="#059669" strokeWidth="2.2" />
          <line x1="465" y1="92" x2="465" y2="128" stroke="#059669" strokeWidth="2.2" />
          <text x="438" y="84" textAnchor="middle" fontFamily={FONT_AR} fontSize="13" fontWeight="900" fill="#059669">نعم</text>

          <polygon points="465,130 572,164 465,198 358,164" fill={beat >= 1 ? "#E0F2FE" : "#F0F9FF"} stroke="#0284C7" strokeWidth="2.4" />
          <text x="465" y="168" textAnchor="middle" fontFamily={FONT_AR} fontSize="13.5" fontWeight="900" fill="#0369A1">هل اللمبة محترقة؟</text>

          {/* YES -> Replace */}
          <line x1="358" y1="164" x2="295" y2="164" stroke="#059669" strokeWidth="2.2" />
          <line x1="295" y1="164" x2="295" y2="215" stroke="#059669" strokeWidth="2.2" />
          <text x="328" y="156" textAnchor="middle" fontFamily={FONT_AR} fontSize="13" fontWeight="900" fill="#059669">نعم</text>
          <rect x="215" y="216" width="160" height="38" rx="8" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.2" />
          <text x="295" y="240" textAnchor="middle" fontFamily={FONT_AR} fontSize="13.5" fontWeight="900" fill="#312E81">استبدل اللمبة بأخرى</text>

          {/* NO -> Call electrician */}
          <line x1="465" y1="198" x2="465" y2="215" stroke="#DC2626" strokeWidth="2.2" />
          <text x="485" y="210" textAnchor="middle" fontFamily={FONT_AR} fontSize="13" fontWeight="900" fill="#DC2626">لا</text>
          <rect x="392" y="216" width="186" height="38" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="2.2" />
          <text x="485" y="240" textAnchor="middle" fontFamily={FONT_AR} fontSize="13" fontWeight="900" fill="#92400E">استدعِ فنياً كهربائياً</text>
        </svg>
      </SurfaceCard>

      <SmartCaption
        text="3 قرارات عملية تنهي العطل"
        keyword="قرارات عملية"
        accent="#059669"
        badge="✓"
        delay={14}
        bottom={46}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 13: EXAM TRAPS FROM CH2 QUESTION BANKS (185 QUESTIONS)
// =========================================================================
const Scene13ExamTraps = ({ from, duration }) => {
  const beat = useBeatIndex(duration, 6);
  const traps = [
    { trap: "إشارات المرور مثال على Program Flowchart", fix: "الصواب: مثال على System Flowchart", col: "#DC2626" },
    { trap: "المستطيل للإدخال والإخراج ومتوازي الأضلاع للعمليات", fix: "الصواب: العكس تماماً (المستطيل للمعالجة)", col: "#D97706" },
    { trap: "رمز القرار يدخل إليه خطان فأكثر", fix: "الصواب: يدخل 1 فقط ويخرج 2 فأكثر", col: "#4F46E5" },
    { trap: "استخدام 48% في مسألة حفل معهد الجيزة", fix: "الصواب: بيان غير مؤثر يُهمل (الناتج 280)", col: "#059669" },
    { trap: "ترتيب المعادلات في الخوارزمية اختياري", fix: "الصواب: الترتيب إلزامي (x ثم y ثم z)", col: "#0284C7" },
    { trap: "رسم الخريطة الصحيحة يمنع الأخطاء النحوية", fix: "الصواب: يكشف المنطقية فقط ولا يمنع Syntax Errors", col: "#7C3AED" },
  ];

  return (
    <SceneShell
      mood="warning_pitfall"
      sectionTitle="تريكات بنوك أسئلة الفصل الثاني (185 سؤالاً)"
      sceneNum={13}
      from={from}
      audioFile="audio/scene13.wav"
    >
      <HeroHeader
        mood="warning_pitfall"
        badge="ملف الأسئلة (35) + بنك الفصل الثاني (150)"
        title="أخطر 6 فخاخ امتحانية في الفصل الثاني"
        subtitle="احفظ التصويب الدقيق لكل فخ قبل الدخول إلى بنك الأسئلة التفاعلي."
      />

      <StaggerList
        items={traps}
        startFrame={3}
        stepFrames={5}
        gap={7}
        renderItem={(t, idx) => {
          const active = beat === idx;
          return (
            <SurfaceCard
              padding="8px 12px"
              borderAccent={active ? t.col : `${t.col}44`}
              bg={active ? `${t.col}10` : "#FFFFFF"}
              style={{ fontFamily: FONT_AR }}
            >
              <div style={{ fontSize: 12.8, fontWeight: 700, color: "#991B1B" }}>{"✗ الفخ: "}{t.trap}</div>
              <div style={{ fontSize: 13.4, fontWeight: 900, color: "#065F46", marginTop: 2 }}>{"✓ "}{t.fix}</div>
            </SurfaceCard>
          );
        }}
      />
    </SceneShell>
  );
};

// =========================================================================
// SCENE 14: OUTRO & TRANSITION TO VIDEO 3 (PYTHON)
// =========================================================================
const Scene14Outro = ({ from }) => {
  const milestones = [
    { num: 1, label: "دور الإنسان vs دور الحاسب وتعريف الخوارزمية ومثال الحرارة" },
    { num: 2, label: "الرموز التسعة القياسية وقواعد الأسهم الخارجة والداخلة" },
    { num: 3, label: "الفرق بين System Flowchart و Program Flowchart + Pseudo-code" },
    { num: 4, label: "الأمثلة الخمسة التطبيقية (الحفل، القسمة، 1..100، أكبر 3، اللمبة)" },
  ];

  return (
    <SceneShell
      mood="hook_excited"
      sectionTitle="خاتمة الفصل الثاني"
      sceneNum={14}
      from={from}
      audioFile="audio/scene14.wav"
    >
      <HeroHeader
        mood="hook_excited"
        badge="تمت تغطية الفصل الثاني كاملاً 100%"
        title="أنت الآن جاهز لتطبيق الخرائط وحل الأسئلة!"
        subtitle="الفيديو القادم: رحلة Python وتاريخها ومكتباتها وقواعد كتابة الكود (الفصلان 3 و 4)."
      />

      <StepChecklist steps={milestones} activeIdx={3} accent="#4F46E5" startFrame={4} stepFrames={6} />

      <CalloutBanner
        icon="🎯"
        title="استعد الآن لبنك الأسئلة التفاعلي (14 سؤالاً · مؤقت 4 ثوانٍ)"
        pill={<Ltr accent="#7C3AED">Quiz Time</Ltr>}
        accent="#7C3AED"
        bg="#F5F3FF"
        delay={20}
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
    q: <>صح أم خطأ: اشتُق مصطلح الخوارزمية <Ltr accent="#4F46E5">Algorithm</Ltr> من اسم عالم الرياضيات العربي محمد بن موسى الخوارزمي.</>,
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 0,
    takeaway: "الخوارزمية خطوات مرتبة لتنفيذ عمليات حسابية أو منطقية بشكل تتابعي منظم.",
  },
  {
    id: 2,
    q: "صح أم خطأ: يُستخدم رمز المستطيل في خرائط التدفق لعمليات الإدخال والإخراج مثل قراءة البيانات وطباعة النتائج.",
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: "المستطيل للمعالجة Process، بينما الإدخال والإخراج يُرمَز لهما بمتوازي الأضلاع.",
  },
  {
    id: 3,
    q: <>صح أم خطأ: رمز القرار <Ltr accent="#D97706">Decision</Ltr> يجب أن يدخل إليه خط اتجاه واحد فقط، ويخرج منه خطان على الأقل أو أكثر.</>,
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 0,
    takeaway: "قاعدة أساسية ص 16: القرار يدخله 1 ويخرج 2+، أما المعالجة فيخرج منها خط 1 فقط.",
  },
  {
    id: 4,
    q: <>صح أم خطأ: يُعد نظام التحكم في إشارات المرور مثالاً على خرائط تدفق البرامج <Ltr accent="#4F46E5">Program Flowchart</Ltr>.</>,
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: "إشارات المرور وعوامة الخزانات وأبراج التقطير أمثلة على System Flowchart.",
  },
  {
    id: 5,
    q: "صح أم خطأ: في مثال حفل معهد الجيزة العالي، يمكن حساب عدد البنات الحاضرات مباشرة باستخدام نسبة 48% دون بيانات الحضور.",
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: "نسبة 48% بيان غير مؤثر؛ الحضور 700 والأولاد 420 والبنات الحاضرات 280.",
  },
  {
    id: 6,
    q: "صح أم خطأ: ترتيب المعادلات في الخوارزمية يمكن أن يكون عشوائياً ما دامت المعادلات نفسها صحيحة رياضياً.",
    opts: [
      { k: "✓", t: "صح — العبارة صحيحة" },
      { k: "✗", t: "خطأ — العبارة غير صحيحة" },
    ],
    correct: 1,
    takeaway: "الترتيب المنطقي إلزامي؛ فلا يمكن حساب y قبل x ولا حساب z قبل x و y.",
  },
  {
    id: 7,
    q: "ما الرمز المستخدم عند تقسيم خريطة تدفق كبيرة إلى أجزاء أصغر وربطها معاً؟",
    opts: [
      { k: "أ", t: "المستطيل" },
      { k: "ب", t: "المعين" },
      { k: "ج", t: "دائرة الربط (Connector)" },
      { k: "د", t: "الشكل البيضوي" },
    ],
    correct: 2,
    takeaway: "الدائرة الصغيرة تربط أجزاء الخريطة المتفرعة لمنع تداخل الخطوط وتشابكها.",
  },
  {
    id: 8,
    q: <>أي مما يلي ليس من الأنواع الأربعة لخرائط تدفق البرامج <Ltr accent="#4F46E5">Program Flowchart</Ltr>:</>,
    opts: [
      { k: "أ", t: "التتابع البسيط (Simple Sequential)" },
      { k: "ب", t: "الخرائط المتفرعة (Branched)" },
      { k: "ج", t: "الدوران البسيط (Simple-Loop)" },
      { k: "د", t: "التكرار العشوائي (Random-Loop)" },
    ],
    correct: 3,
    takeaway: "الأنواع الأربعة: التتابع البسيط، المتفرع، الدوران الواحد، والدورانات المتعددة.",
  },
  {
    id: 9,
    q: "في خريطة تدفق قسمة رقمين، ما الترتيب الصحيح للخطوات قبل التفرع؟",
    opts: [
      { k: "أ", t: "إجراء القسمة ثم قراءة الرقمين ثم عرض الناتج" },
      { k: "ب", t: "قراءة الرقمين ثم فحص هل المقام يساوي صفراً" },
      { k: "ج", t: "طباعة الناتج ثم فحص الصفر" },
      { k: "د", t: "قسمة الرقم الأول على صفر مباشرة" },
    ],
    correct: 1,
    takeaway: "يجب فحص number2 = 0 أولاً لتجنب القسمة على الصفر غير المعرفة.",
  },
  {
    id: 10,
    q: "ما المصطلح الذي يُطلق على لغة الوصف شبه المكتوب القريبة من لغات البرمجة لتمثيل الخوارزميات؟",
    opts: [
      { k: "أ", t: "Bytecode" },
      { k: "ب", t: "Pseudo-code" },
      { k: "ج", t: "Connector" },
      { k: "د", t: "Flow Line" },
    ],
    correct: 1,
    takeaway: "Pseudo-code أسلوب لكتابة الخوارزميات بصياغة قريبة من لغات البرمجة.",
  },
  {
    id: 11,
    q: "أي من الخيارات التالية يُعد من عيوب خرائط التدفق حسب الكتاب ص 17؟",
    opts: [
      { k: "أ", t: "التوثيق الصحيح" },
      { k: "ب", t: "التكويد الكفء" },
      { k: "ج", t: "صعوبة إجراء التعديلات وإعادة الرسم" },
      { k: "د", t: "الاتصال الجيد" },
    ],
    correct: 2,
    takeaway: "العيوب الأربعة: الأسلوب المعقد، صعوبة التعديلات، مشقة النسخ، وكثرة التفاصيل.",
  },
  {
    id: 12,
    q: "في خريطة مجموع أول 100 رقم طبيعي، متى يخرج البرنامج من حلقة التكرار؟",
    opts: [
      { k: "أ", t: "عندما يكون N = 0" },
      { k: "ب", t: "عندما يصبح N = 100" },
      { k: "ج", t: "عندما يكون Sum = 0" },
      { k: "د", t: "بعد الدورة الأولى مباشرة" },
    ],
    correct: 1,
    takeaway: "يبدأ N من 0 ويزداد بـ 1 حتى 100 فتتحقق حالة Yes ويُطبع 5050.",
  },
  {
    id: 13,
    q: <>سؤال تحليلي: لماذا يُنصح باختبار الخريطة بمدخلات معروفة مخرجاً مسبقاً أو عبر <Ltr accent="#7C3AED">Desk Tracing</Ltr>؟</>,
    opts: [
      { k: "أ", t: "للتأكد من صحة التسلسل المنطقي وخلوها من الأخطاء المنطقية قبل البرمجة" },
      { k: "ب", t: "لأن اختبار الخريطة يحولها تلقائياً إلى ملف تنفيذي exe" },
    ],
    correct: 0,
    takeaway: "مقارنة المخرج الفعلي بالمتوقع تكشف أي خطأ في الشروط أو المعادلات مبكراً.",
  },
  {
    id: 14,
    q: <>سؤال تطبيقي: في خريطة أكبر 3 أرقام لـ <Ltr accent="#4F46E5">A=12, B=30, C=25</Ltr>، ما مسار القرارات والمخرج النهائي؟</>,
    opts: [
      { k: "أ", t: "A > B (NO) ← B > C (Yes) ← يطبع B ثم End" },
      { k: "ب", t: "A > B (Yes) ← A > C (Yes) ← يطبع A ثم End" },
    ],
    correct: 0,
    takeaway: "12 > 30 خطأ (NO)، فينتقل لاختبار 30 > 25 (Yes) ويطبع B.",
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
          badge="بنك الأسئلة التفاعلي · الفصل الثاني"
          title="14 سؤالاً متدرجاً في الخوارزميات وخرائط التدفق"
          subtitle="الرموز التسعة، قواعد الأسهم، System vs Program، والأمثلة التطبيقية الخمسة."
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
export const SdVideo02Light = () => {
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
        <Scene01HumanVsComputer from={s1.from} duration={s1.duration} />
      </Sequence>
      <Sequence from={s2.from} durationInFrames={s2.duration}>
        <Scene02AlgorithmsIntro from={s2.from} duration={s2.duration} />
      </Sequence>
      <Sequence from={s3.from} durationInFrames={s3.duration}>
        <Scene03NineSymbols from={s3.from} duration={s3.duration} />
      </Sequence>
      <Sequence from={s4.from} durationInFrames={s4.duration}>
        <Scene04FiveBenefits from={s4.from} duration={s4.duration} />
      </Sequence>
      <Sequence from={s5.from} durationInFrames={s5.duration}>
        <Scene05SystemVsProgram from={s5.from} duration={s5.duration} />
      </Sequence>
      <Sequence from={s6.from} durationInFrames={s6.duration}>
        <Scene06ArrowRules from={s6.from} />
      </Sequence>
      <Sequence from={s7.from} durationInFrames={s7.duration}>
        <Scene07ProsConsAndTerms from={s7.from} />
      </Sequence>
      <Sequence from={s8.from} durationInFrames={s8.duration}>
        <Scene08PartyExample from={s8.from} duration={s8.duration} />
      </Sequence>
      <Sequence from={s9.from} durationInFrames={s9.duration}>
        <Scene09DivisionFlowchart from={s9.from} duration={s9.duration} />
      </Sequence>
      <Sequence from={s10.from} durationInFrames={s10.duration}>
        <Scene10SumLoopFlowchart from={s10.from} duration={s10.duration} />
      </Sequence>
      <Sequence from={s11.from} durationInFrames={s11.duration}>
        <Scene11MaxThreeNumbers from={s11.from} duration={s11.duration} />
      </Sequence>
      <Sequence from={s12.from} durationInFrames={s12.duration}>
        <Scene12LampFlowchart from={s12.from} duration={s12.duration} />
      </Sequence>
      <Sequence from={s13.from} durationInFrames={s13.duration}>
        <Scene13ExamTraps from={s13.from} duration={s13.duration} />
      </Sequence>
      <Sequence from={s14.from} durationInFrames={s14.duration}>
        <Scene14Outro from={s14.from} />
      </Sequence>
      <Sequence from={qz.from} durationInFrames={qz.duration}>
        <SceneQuizBank cfg={qz} />
      </Sequence>
    </AbsoluteFill>
  );
};
