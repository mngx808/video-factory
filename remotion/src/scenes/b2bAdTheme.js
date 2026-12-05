/**
 * Unified Design Tokens & A/B-Testable Variant Props for Arabic B2B Ad
 * Harmonized from: remotion-best-practices + remotion-motion-graphics + ad-creative-video
 * Canvas: 1080x1350 (4:5) @ 24fps | Pre-bundled CairoLocal + BiDi-isolated LTR tokens
 */

export const AD_THEME = {
  format: {
    width: 1080,
    height: 1350,
    fps: 24,
    aspectRatio: "4:5",
  },
  safeZone: {
    top: 112,
    bottom: 148, // Strictly clears bottom 10% (135px) of 4:5 Meta/LinkedIn Feed
    horizontal: 64,
  },
  colors: {
    baseBg: "#060B16",
    baseBgAlt: "#0B1326",
    surface: "#0F1A2E",
    surfaceElevated: "#14223B",
    border: "#1E2E4A",
    borderStrong: "#2B4166",
    // ONE hero color rule: Emerald Growth directs the eye
    hero: "#10B981",
    heroSoft: "rgba(16, 185, 129, 0.14)",
    heroBorder: "rgba(16, 185, 129, 0.42)",
    heroGlow: "0 0 56px rgba(16, 185, 129, 0.34), 0 0 110px rgba(16, 185, 129, 0.16)",
    // Secondary technical accent & problem state
    accent: "#38BDF8",
    accentSoft: "rgba(56, 189, 248, 0.14)",
    danger: "#F43F5E",
    dangerSoft: "rgba(244, 63, 94, 0.13)",
    dangerBorder: "rgba(244, 63, 94, 0.42)",
    textPrimary: "#F8FAFC",
    textSecondary: "#CBD5E1",
    textMuted: "#64748B",
  },
  fonts: {
    arabic: '"CairoLocal", sans-serif',
    mono: '"Liberation Mono", "DejaVu Sans Mono", monospace',
  },
  spring: {
    snappy: { damping: 16, stiffness: 240, mass: 0.7 },
    standard: { damping: 15, stiffness: 185, mass: 0.8 },
    heavy: { damping: 18, stiffness: 135, mass: 0.95 },
    bouncy: { damping: 12, stiffness: 190, mass: 0.8 },
  },
  bezier: {
    easeOutExpo: [0.16, 1, 0.3, 1],
    easeInExpo: [0.7, 0, 0.84, 0],
    easeInOutCubic: [0.65, 0, 0.35, 1],
  },
};

export const DEFAULT_B2B_AD_VARIANT = {
  brandNameAr: "مِحور",
  brandNameEn: "Mihwar AI",
  topTagline: "أتمتة الأعمال الذكية",
  hook: {
    badge: "تنبيه تشغيلي",
    hoursLost: 18,
    hoursUnit: "ساعة / أسبوعياً",
    headline: "هل تعلم أن فريقك يخسر 18 ساعة أسبوعياً في مهام يدوية متكررة؟",
    highlightWord: "18",
    subline: "تكلفة خفية تستنزف المبيعات ووقت الفريق كل أسبوع",
    gaugeLabel: "وقت مهدر",
    anchor: "وقت فريقك أغلى من النسخ اليدوي",
  },
  agitate: {
    badge: "أين تضيع الساعات؟",
    headline: "ثلاث فجوات تبطئ نمو مبيعاتك يومياً",
    highlightWord: "تبطئ",
    pains: [
      {
        id: "inbox",
        title: "ردود متأخرة على العملاء",
        detail: "طلبات الواتساب والبريد تنتظر ساعات قبل الرد الأول",
        metric: "+4.5 س",
      },
      {
        id: "sheets",
        title: "ملفات وجداول متفرقة",
        detail: "نسخ يدوي مستمر بين الفواتير وجداول الإكسل",
        metric: "6 أنظمة",
      },
      {
        id: "deals",
        title: "فرص بيع تضيع بصمت",
        detail: "عميل محتمل يشتري من المنافس قبل متابعة فريقك",
        metric: "-31%",
      },
    ],
    leakLabel: "مؤشر تسرب فرص البيع",
    leakValue: "فرص مهدرة أسبوعياً",
    anchor: "كل تأخير يرفع تكلفة الاستحواذ",
  },
  solution: {
    badge: "الحل الموحد",
    headline: "نقدم لك مِحور — منظومة الأتمتة الذكية لشركتك",
    highlightWord: "مِحور",
    subline: "نظام واحد يربط المبيعات والفواتير وخدمة العملاء تلقائياً",
    modules: [
      { id: "crm", title: "المبيعات والعملاء", code: "CRM Sync" },
      { id: "billing", title: "الفواتير والعروض", code: "Auto Quotes" },
      { id: "support", title: "خدمة العملاء", code: "24/7 Triage" },
    ],
    anchor: "من التشتت اليدوي إلى التشغيل الذاتي",
  },
  mechanism: {
    badge: "كيف يعمل في ثوانٍ",
    headline: "من وصول الطلب إلى عرض السعر دون تدخل بشري",
    highlightWord: "ثوانٍ",
    nodes: [
      { id: "in", title: "استلام الطلب", sub: "WhatsApp / Web" },
      { id: "ai", title: "تحليل مِحور", sub: "AI Engine" },
      { id: "out", title: "تنفيذ فوري", sub: "CRM + Quote" },
    ],
    steps: [
      { label: "قراءة تفاصيل العميل وتصنيف الأولوية", time: "0.4s" },
      { label: "تحديث بطاقة العميل داخل نظام CRM", time: "1.2s" },
      { label: "إرسال عرض السعر والمتابعة التلقائية", time: "2.8s" },
    ],
    anchor: "استجابة فورية في أقل من 3 ثوانٍ",
  },
  proof: {
    badge: "نتائج موثقة خلال 14 يوماً",
    headline: "أرقام حقيقية ترفع إنتاجية فريقك ومبيعاتك",
    highlightWord: "أرقام",
    kpis: [
      { id: "manual", prefix: "-", value: 78, suffix: "%", label: "تقليل العمل اليدوي" },
      { id: "sales", prefix: "+", value: 64, suffix: "%", label: "سرعة إغلاق الصفقات" },
      { id: "roi", prefix: "", value: 14, suffix: " يوماً", label: "لرؤية العائد الكامل" },
    ],
    compareBeforeLabel: "قبل مِحور (عمل يدوي)",
    compareBeforeValue: "18 ساعة / أسبوع",
    compareAfterLabel: "بعد مِحور (أتمتة ذكية)",
    compareAfterValue: "3.9 ساعات / أسبوع",
    trustBadge: "موثوق من +120 شركة في الخليج والشرق الأوسط",
    anchor: "أداء قابل للقياس من الأسبوع الأول",
  },
  cta: {
    badge: "ابدأ التحول اليوم",
    // Hook -> CTA message-match: 18 hours lost -> 18 hours reclaimed
    headline: "استرجع 18 ساعة أسبوعياً لفريقك الآن",
    highlightWord: "18",
    subline: "جلسة تشخيص وأتمتة مجانية مخصصة لسير عمل شركتك",
    buttonText: "احجز جلسة أتمتة مجانية",
    url: "mihwar.ai/demo",
    trustNote: "تجهيز كامل خلال 48 ساعة · بدون تعقيد تقني",
  },
};
