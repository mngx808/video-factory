import React from "react";
import { interpolate } from "remotion";
import {
  Num, Pill, Enter, Words, SceneTitle,
  W, H, FPS, AR, MONO, clamp, lerp, pop, cycleFor
} from "../lib/InvestmentStyleBaseFull";
import {
  FormulaBox, NumberStep, RuleBox, ComparisonTable, BulletList,
  HighlightNumber, TwoColumn, TimelineStep, TrapAlert, GoldenRule, ExamTip
} from "../slides/SlideContent";

const wrap = { display: "flex", flexDirection: "column", gap: 22, alignItems: "center" };

const Scene1Intro = ({ f, theme }) => (
  <div dir="rtl" style={wrap}>
    <SceneTitle text="المدخل: خريطة الحلقة الأولى" f={f} at={0} style={{ color: theme.ink }} />
    <BulletList
      items={[
        "هدفنا: فهم عميق من الجذور وليس حفظاً مؤقتاً",
        "أربع خطوات ثابتة في كل حلقة",
        "أربع ركائز: الدخل، الاستهلاك، الادخار، الاستثمار",
        "القاعدة الذهبية للقرار المالي + لماذا الأصول المالية؟"
      ]}
      f={f} at={15}
      accent={theme.accent}
    />
    <GoldenRule
      content="افهم الفكرة، ثم القانون، ثم حل المسائل رقماً برقماً، ثم تريكة الامتحان."
      f={f} at={55}
      accent={theme.accent}
    />
  </div>
);

const Scene1Methodology = ({ f, theme }) => (
  <div dir="rtl" style={wrap}>
    <SceneTitle text="المنهجية: أربع خطوات ثابتة" f={f} at={0} style={{ color: theme.ink }} />
    <TimelineStep
      step="1"
      title="فهم الفكرة بمثال حياتي"
      desc="نبدأ بمثال واقعي واضح من حياتنا اليومية."
      f={f} at={10}
      accent={theme.accent}
      totalSteps={4}
    />
    <TimelineStep
      step="2"
      title="القانون لفظياً وبالرموز"
      desc="نكتب القانون بالعربي ثم بالرموز الرياضية المعتمدة في المحاضرة."
      f={f} at={30}
      accent={theme.accent}
      totalSteps={4}
    />
    <TimelineStep
      step="3"
      title="حل المسائل رقماً برقماً"
      desc="مسائل السكاشن والامتحان دون أي اختصار، وكل كسر على حدة."
      f={f} at={55}
      accent={theme.accent}
      totalSteps={4}
    />
    <TimelineStep
      step="4"
      title="تريكة أو قاعدة ذهبية"
      desc="قاعدة تنفعك في الصح والخطأ والاختيار من متعدد."
      f={f} at={80}
      accent={theme.accent}
      totalSteps={4}
    />
    <ExamTip
      title="لماذا هذه المنهجية؟"
      content="تضمن الدرجة الكاملة في السؤال العملي والنظري معاً."
      f={f} at={105}
      accent={theme.accent}
    />
  </div>
);

const Scene1FourPillars = ({ f, theme }) => (
  <div dir="rtl" style={wrap}>
    <SceneTitle text="الركائز الأربع للاستثمار" f={f} at={0} style={{ color: theme.ink }} />
    <ComparisonTable
      headers={["الركيزة", "التعريف", "الرمز", "الدور"]}
      rows={[
        ["الدخل", "كل الموارد والتدفقات الاقتصادية", "Y", "الأساس"],
        ["الاستهلاك", "تغطية الاحتياجات اليومية", "C", "الاستخدام الأول"],
        ["الادخار", "احتفاظ بجزء من الدخل", "S", "الاحتياطي"],
        ["الاستثمار", "توظيف الأموال لزيادة رأس المال", "I", "التنمية"]
      ]}
      f={f}
      at={15}
      accent={theme.accent}
    />
    <FormulaBox formula="Y = C + S + I" f={f} at={55} />
    <RuleBox
      title="العلاقة الأساسية"
      content="الدخل يساوي الاستهلاك زائد الادخار زائد الاستثمار. هذه البوابة الضرورية قبل دراسة الأدوات المالية."
      f={f}
      at={80}
      accent={theme.accent}
    />
  </div>
);

const Scene2IncomeDefinition = ({ f, theme }) => (
  <div dir="rtl" style={wrap}>
    <SceneTitle text="تعريف الدخل: مثال الراتب" f={f} at={0} style={{ color: theme.ink }} />
    <HighlightNumber
      label="مثال عملي: راتب شهري"
      value="10,000"
      unit="جنيه"
      f={f}
      at={10}
      accent={theme.accent}
    />
    <RuleBox
      title="تعريف الدخل"
      content="كل الموارد والنقود والتدفقات الاقتصادية التي يحصل عليها الفرد أو المنشأة خلال فترة زمنية محددة، من العمل أو النشاط التجاري أو عوائد الاستثمارات السابقة."
      f={f}
      at={35}
      accent={theme.accent}
    />
    <NumberStep label="مصادر الدخل:" value="3 رئيسية" f={f} at={65} accent={theme.accent} />
    <BulletList
      items={["العمل والوظيفة (راتب، أجر)", "النشاط التجاري والمهني", "عوائد الاستثمارات (أرباح، فوائد، إيجارات)"]}
      f={f}
      at={80}
      accent={theme.accent}
    />
    <FormulaBox formula="Y = C + S + I  →  Y = C + فائض الدخل" f={f} at={105} />
  </div>
);

const Scene2ConsumptionBehavior = ({ f, theme }) => (
  <div dir="rtl" style={wrap}>
    <SceneTitle text="سلوك الاستهلاك: التريكة الأساسية" f={f} at={0} style={{ color: theme.ink }} />
    <TrapAlert
      title="علاقة طردية لكن بسرعات مختلفة"
      content="كلما زاد الدخل زاد الاستهلاك، لكن الاستهلاك لا يزيد بنفس سرعة زيادة الدخل. بعد حد الكفاية يهدأ معدل نمو الاستهلاك."
      f={f}
      at={15}
      accent={theme.accent}
    />
    <ComparisonTable
      headers={["الدخل", "الاستهلاك", "النسبة", "ملاحظة"]}
      rows={[
        ["10,000", "8,000", "80%", "بداية"],
        ["20,000", "14,000", "70%", "معدل أبطأ"],
        ["50,000", "25,000", "50%", "حد الكفاية"]
      ]}
      f={f}
      at={45}
      accent={theme.accent}
    />
    <GoldenRule
      content="في الامتحان: العلاقة طردية لكن المعدل متناقص. الاستهلاك لا يزيد بنفس سرعة زيادة الدخل."
      f={f}
      at={85}
      accent={theme.accent}
    />
  </div>
);

const Scene2SurplusFormula = ({ f, theme }) => (
  <div dir="rtl" style={wrap}>
    <SceneTitle text="قانون فائض الدخل" f={f} at={0} style={{ color: theme.ink }} />
    <FormulaBox formula="فائض الدخل = الدخل − إجمالي النفقات والالتزامات" f={f} at={10} />
    <HighlightNumber label="الدخل" value="10,000" unit="جنيه" f={f} at={35} accent={theme.accent} />
    <HighlightNumber label="إجمالي النفقات" value="7,000" unit="جنيه" f={f} at={50} accent={theme.alt} />
    <HighlightNumber label="فائض الدخل (النتيجة)" value="3,000" unit="جنيه" f={f} at={65} accent={theme.accent} />
    <ExamTip
      title="في الامتحان"
      content="احفظ المعادلة: الدخل ناقص النفقات يساوي الفائض. وهذا الفائض هو نقطة انطلاق رحلتك مع الادخار والاستثمار."
      f={f}
      at={85}
      accent={theme.accent}
    />
  </div>
);

const Scene2SurplusImportance = ({ f, theme }) => (
  <div dir="rtl" style={wrap}>
    <SceneTitle text="لماذا الفائض مهم؟" f={f} at={0} style={{ color: theme.ink }} />
    <TrapAlert
      title="بدون فائض لا يوجد ادخار ولا استثمار"
      content="الفائض هو الفجوة بين ما تكسبه وما تنفقه بالضرورة."
      f={f}
      at={15}
      accent={theme.accent}
    />
    <BulletList
      items={[
        "تقليل النفقات يزيد الفجوة",
        "زيادة الدخل تزيد الفجوة",
        "كلما زادت الفجوة زادت قدرتك على الاستثمار"
      ]}
      f={f}
      at={45}
      accent={theme.accent}
    />
    <ExamTip
      title="في الامتحان"
      content="أي مسألة عن فائض الدخل: اكتب القانون أولاً، ثم عوّض بالأرقام خطوة بخطوة."
      f={f}
      at={80}
      accent={theme.accent}
    />
  </div>
);

const Scene3SavingVsInvestingConcept = ({ f, theme }) => (
  <div dir="rtl" style={wrap}>
    <SceneTitle text="ادخار أم استثمار؟ الفرق الجوهري" f={f} at={0} style={{ color: theme.ink }} />
    <TwoColumn
      left="الادخار: احتفاظ بجزء من الدخل وعدم إنفاقه للاحتفاظ بقيمته مستقبلاً. الهدف: احتياطي أمان للطوارئ والأهداف القريبة."
      right="الاستثمار: توظيف الأموال وتشغيلها في أصول مالية أو مشروعات إنتاجية لزيادة رأس المال وتنميته. الهدف: بناء ثروة طويلة الأجل."
      f={f}
      at={20}
      accent={theme.accent}
    />
    <GoldenRule
      content="الادخار يحمي السيولة اليوم، والاستثمار ينمي المال غداً."
      f={f}
      at={75}
      accent={theme.accent}
    />
  </div>
);

const Scene3Dimensions = ({ f, theme }) => (
  <div dir="rtl" style={wrap}>
    <SceneTitle text="الأوجه الثمانية للفرق" f={f} at={0} style={{ color: theme.ink }} />
    <ComparisonTable
      headers={["الوجه", "الادخار", "الاستثمار", "مفتاح الامتحان"]}
      rows={[
        ["المفهوم", "احتفاظ بالقيمة", "توظيف وتنمية", "احتفاظ vs تشغيل"],
        ["الهدف", "طوارئ وأهداف قريبة", "ثروة طويلة الأجل", "متى تحتاج المال؟"],
        ["المدة", "3 شهور - 3 سنوات", "أكثر من 3 سنوات", "≤3 ادخار، >3 استثمار"],
        ["السيولة", "عالية وسحب فوري", "متفاوتة حسب الأصل", "سيولة فورية = ادخار"],
        ["المخاطر", "قليلة جداً", "موجودة ومتفاوتة", "أمان = ادخار"],
        ["العائد", "محدود", "متوقع أعلى", "نمو حقيقي = استثمار"],
        ["التحوط الزمني", "يحمي السيولة الفورية", "يحمي الثروة عبر السنين", "الوقت يحدد القرار"],
        ["قرار الامتحان", "طوارئ ≤ 3 سنوات", "ثروة > 3 سنوات", "اسأل: متى أحتاج المال؟"]
      ]}
      f={f}
      at={15}
      accent={theme.accent}
    />
  </div>
);

const Scene4GoldenRule = ({ f, theme }) => (
  <div dir="rtl" style={wrap}>
    <SceneTitle text="القاعدة الذهبية: الهدف والمدة" f={f} at={0} style={{ color: theme.ink }} />
    <GoldenRule
      content="قرارك المالي يحدده الهدف والمدة الزمنية: طوارئ أو احتياج ≤ 3 سنوات = ادخار. بناء ثروة > 3 سنوات = استثمار."
      f={f}
      at={15}
      accent={theme.accent}
    />
    <TimelineStep
      step="1"
      title="3,000 جنيه شهرياً لمصاريف دراسية خلال 6 أشهر"
      desc="مدة قصيرة + سيولة فورية + أمان كامل → ادخار 100%"
      f={f}
      at={55}
      accent={theme.accent}
      totalSteps={2}
    />
    <TimelineStep
      step="2"
      title="نفس المبلغ لمشروع بعد 5-10 سنوات"
      desc="مدة طويلة + تتحمل تقلبات السوق قصيرة الأجل → استثمار"
      f={f}
      at={95}
      accent={theme.accent}
      totalSteps={2}
    />
  </div>
);

const Scene4DecisionExamples = ({ f, theme }) => (
  <div dir="rtl" style={wrap}>
    <SceneTitle text="حالات امتحانية شائعة" f={f} at={0} style={{ color: theme.ink }} />
    <ComparisonTable
      headers={["الحالة", "القرار", "السبب"]}
      rows={[
        ["شراء سيارة بعد سنة", "ادخار", "مدة قصيرة وهدف قريب"],
        ["تقاعد مريح بعد 20 سنة", "استثمار", "مدة طويلة ونمو مطلوب"],
        ["صندوق طوارئ للعائلة", "ادخار", "سيولة فورية وأمان"],
        ["تعليم الأبناء بعد 10 سنوات", "استثمار", "نمو طويل الأجل"]
      ]}
      f={f}
      at={15}
      accent={theme.accent}
    />
    <ExamTip
      title="المفتاح دائماً"
      content="اسأل نفسك: متى سأحتاج المال؟ وهل أتحمل خسارة مؤقتة؟"
      f={f}
      at={70}
      accent={theme.accent}
    />
  </div>
);

const Scene5FinancialVsPhysical = ({ f, theme }) => (
  <div dir="rtl" style={wrap}>
    <SceneTitle text="أصول مالية vs أصول مادية" f={f} at={0} style={{ color: theme.ink }} />
    <TwoColumn
      left="أصول مادية ملموسة: عقارات، شقق، أراضي، آلات."
      right="أصول مالية: أسهم، سندات، أذون خزانة."
      f={f}
      at={10}
      accent={theme.accent}
    />
    <ComparisonTable
      headers={["الميزة", "المادي (عقار)", "المالي (أسهم/سندات)"]}
      rows={[
        ["التجزئة", "لا تتجزأ (لا تبيع غرفة)", "قابل للقسمة لسهم واحد"],
        ["فترة الاحتفاظ", "سنوات طويلة", "أيام إلى شهور"],
        ["السيولة", "شهور للعثور على مشترٍ", "بورصة خلال ثوانٍ"],
        ["المعلومات", "تقديرات وسطاء غير شفافة", "إفصاح إلزامي وأسعار لحظية"]
      ]}
      f={f}
      at={35}
      accent={theme.accent}
    />
    <GoldenRule
      content="لماذا يتفوق المستثمرون في الأصول المالية؟ أربع مزايا: التجزئة، قصر الفترة، السيولة، المعلومات."
      f={f}
      at={85}
      accent={theme.accent}
    />
  </div>
);

const Scene5AssetAdvantagesDetail = ({ f, theme }) => (
  <div dir="rtl" style={wrap}>
    <SceneTitle text="تفصيل المزايا الأربع للامتحان" f={f} at={0} style={{ color: theme.ink }} />
    <BulletList
      items={[
        "التجزئة: الأصل المالي قابل للقسمة لوحدات صغيرة جداً، والمادي لا يتجزأ.",
        "فترة الاحتفاظ: الأسهم بأيام لشهور، والعقارات بسنوات.",
        "السيولة: البورصة سوق ثانوي منظم فوري، والعقار لا يملك سوقاً منظماً.",
        "المعلومات: إفصاح إلزامي للشركات المدرجة، والعقار تقديرات وسطاء."
      ]}
      f={f}
      at={15}
      accent={theme.accent}
    />
    <RuleBox
      title="الخلاصة"
      content="هذه المزايا الأربع تجعل الأصول المالية القلب النابض للاستثمار الحديث."
      f={f}
      at={75}
      accent={theme.accent}
    />
    <ExamTip
      title="مثال سريع"
      content="شقة بمليون جنيه لا تبيع غرفة منها، أما السهم فتبيع عشرة أسهم بالضبط."
      f={f}
      at={100}
      accent={theme.accent}
    />
  </div>
);

export const EP1_SCENE_COMPONENTS = {
  scene1_intro: Scene1Intro,
  scene1_methodology: Scene1Methodology,
  scene1_four_pillars: Scene1FourPillars,
  scene2_income_definition: Scene2IncomeDefinition,
  scene2_consumption_behavior: Scene2ConsumptionBehavior,
  scene2_surplus_formula: Scene2SurplusFormula,
  scene2_surplus_importance: Scene2SurplusImportance,
  scene3_saving_vs_investing_concept: Scene3SavingVsInvestingConcept,
  scene3_saving_vs_investing_dimensions: Scene3Dimensions,
  scene4_golden_rule: Scene4GoldenRule,
  scene4_decision_examples: Scene4DecisionExamples,
  scene5_financial_vs_physical_assets: Scene5FinancialVsPhysical,
  scene5_asset_advantages_detail: Scene5AssetAdvantagesDetail,
};

export const EP1_SLIDE_META = [
  { id: "scene1_intro", label: "المدخل", themeKey: "night" },
  { id: "scene1_methodology", label: "المنهجية", themeKey: "paper" },
  { id: "scene1_four_pillars", label: "الركائز الأربع", themeKey: "teal" },
  { id: "scene2_income_definition", label: "تعريف الدخل", themeKey: "coral" },
  { id: "scene2_consumption_behavior", label: "سلوك الاستهلاك", themeKey: "midnight" },
  { id: "scene2_surplus_formula", label: "قانون الفائض", themeKey: "plum" },
  { id: "scene2_surplus_importance", label: "أهمية الفائض", themeKey: "night" },
  { id: "scene3_saving_vs_investing_concept", label: "ادخار أم استثمار", themeKey: "paper" },
  { id: "scene3_saving_vs_investing_dimensions", label: "الأوجه الثمانية", themeKey: "teal" },
  { id: "scene4_golden_rule", label: "القاعدة الذهبية", themeKey: "coral" },
  { id: "scene4_decision_examples", label: "حالات امتحانية", themeKey: "midnight" },
  { id: "scene5_financial_vs_physical_assets", label: "مالية vs مادية", themeKey: "plum" },
  { id: "scene5_asset_advantages_detail", label: "تفصيل المزايا", themeKey: "night" },
];

export const EP1_QUIZ = [
  {
    q: "هل يزداد الاستهلاك دائماً بنفس سرعة زيادة الدخل؟",
    a: "خطأ. العلاقة طردية لكن الاستهلاك لا يزيد بنفس سرعة زيادة الدخل، وعند الدخل المرتفع يقل معدل الاستهلاك ويزيد الادخار.",
  },
  {
    q: "ما هي المدة الزمنية المعتادة للادخار مقارنة بالاستثمار؟",
    a: "الادخار قصير الأجل من 3 شهور إلى 3 سنوات، أما الاستثمار فغالباً أكثر من 3 سنوات.",
  },
  {
    q: "ما هي المعادلة الصحيحة لحساب فائض الدخل؟",
    a: "فائض الدخل = الدخل − إجمالي النفقات والالتزامات.",
  },
  {
    q: "أيهما أعلى في السيولة وأقل في المخاطر: الادخار أم الاستثمار؟",
    a: "الادخار أعلى سيولة وأقل مخاطرة.",
  },
  {
    q: "اذكر ميزتين للأصول المالية مقارنة بالأصول المادية.",
    a: "سهولة التجزئة وسرعة السيولة، بالإضافة لقصر فترة الاحتفاظ ووفرة المعلومات.",
  },
];

const QUIZ_SLIDE_BORDER = (theme) => `2px solid ${theme.accent}`;

export const Ep1QuizDeck = ({ f, theme, quiz }) => {
  const introFrames = quiz.introFrames || 150;
  const cdFrames = quiz.cdFrames || 120;
  const count = quiz.questionCount || EP1_QUIZ.length;

  if (f < introFrames) {
    return (
      <div dir="rtl" style={{ ...wrap, justifyContent: "center", minHeight: 640 }}>
        <SceneTitle text="اختبر فهمك: 5 أسئلة سريعة" f={f} at={0} style={{ color: theme.ink }} />
        <Pill color={theme.bg} bg={theme.accent} style={{ fontSize: 20, padding: "10px 22px" }}>
          <Num>4</Num> ثوانٍ لكل سؤال
        </Pill>
        <Words
          text="مراجعة تفاعلية لكل ما تعلمناه في الحلقة الأولى"
          f={f}
          at={20}
          style={{ fontSize: 22, color: theme.sub, textAlign: "center", fontWeight: 700 }}
        />
      </div>
    );
  }

  let cursor = introFrames;
  let active = null;
  for (let i = 0; i < count; i++) {
    const qF = quiz[`q${i + 1}Frames`] || 150;
    const aF = quiz[`a${i + 1}Frames`] || 200;
    const dur = qF + cdFrames + aF;
    if (f >= cursor && f < cursor + dur) {
      active = { idx: i, local: f - cursor, qF, aF, dur };
      break;
    }
    cursor += dur;
  }
  if (!active) return null;

  const item = EP1_QUIZ[active.idx] || EP1_QUIZ[0];
  const inCountdown = active.local >= active.qF && active.local < active.qF + cdFrames;
  const revealed = active.local >= active.qF + cdFrames;
  const cdLeft = Math.max(0, cdFrames - (active.local - active.qF));
  const cdSec = Math.ceil((cdLeft / cdFrames) * 4);
  const ring = interpolate(active.local - active.qF, [0, cdFrames], [0, 1], clamp);
  const themeCyc = cycleFor(theme);

  return (
    <div dir="rtl" style={wrap}>
      <SceneTitle
        text={`السؤال ${active.idx + 1} من ${count}`}
        f={active.local}
        at={0}
        style={{ color: theme.ink, fontSize: 30 }}
      />
      <Enter f={active.local} at={6} y={18} scale={0.96}>
        <div
          dir="rtl"
          style={{
            width: 620,
            background: theme.card,
            border: QUIZ_SLIDE_BORDER(theme),
            borderRadius: 20,
            padding: "26px 24px",
            textAlign: "center",
            fontFamily: AR,
            fontSize: 27,
            fontWeight: 900,
            lineHeight: 1.45,
            color: theme.ink,
          }}
        >
          {item.q}
        </div>
      </Enter>

      {inCountdown && (
        <Enter f={active.local} at={active.qF} y={12} scale={0.9}>
          <div dir="rtl" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 120,
                height: 120,
                borderRadius: "50%",
                background: `conic-gradient(${themeCyc[1]} ${(1 - ring) * 360}deg, ${theme.line} 0deg)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 94,
                  height: 94,
                  borderRadius: "50%",
                  background: theme.card,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: AR,
                  fontSize: 40,
                  fontWeight: 900,
                  color: theme.ink,
                }}
              >
                <Num>{cdSec}</Num>
              </div>
            </div>
            <div style={{ fontFamily: AR, fontSize: 20, fontWeight: 800, color: theme.sub }}>
              فكّر في الإجابة...
            </div>
          </div>
        </Enter>
      )}

      {revealed && (
        <Enter f={active.local} at={active.qF + cdFrames} y={18} scale={0.96}>
          <div
            dir="rtl"
            style={{
              width: 620,
              background: `${theme.accent}22`,
              border: `2px solid ${theme.accent}`,
              borderRadius: 20,
              padding: "22px 24px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: AR, fontSize: 19, fontWeight: 800, color: theme.accent, marginBottom: 8 }}>
              الإجابة الصحيحة
            </div>
            <div style={{ fontFamily: AR, fontSize: 23, fontWeight: 800, lineHeight: 1.55, color: theme.ink }}>
              {item.a}
            </div>
          </div>
        </Enter>
      )}
    </div>
  );
};

export const Ep1QuizOutro = ({ f, theme, quiz }) => (
  <div dir="rtl" style={wrap}>
    <SceneTitle text="أحسنت! انتهى الفصل الأول" f={f} at={0} style={{ color: theme.ink }} />
    <GoldenRule
      content="نلتقي في الحلقة الثانية: الأسواق المالية، أدواتها، وكفاءتها!"
      f={f}
      at={12}
      accent={theme.accent}
    />
  </div>
);

// Legacy aliases kept for older demo imports
export const Ep1Chapter1 = Scene1Intro;
export const Ep1Chapter2 = Scene1FourPillars;
export const Ep1Chapter3 = Scene2IncomeDefinition;
export const Ep1Chapter4 = Scene2ConsumptionBehavior;
export const Ep1Chapter5 = Scene2SurplusFormula;
export const Ep1Chapter6 = Scene3SavingVsInvestingConcept;
export const Ep1Chapter7 = Scene4GoldenRule;
export const Ep1Chapter8 = Scene5FinancialVsPhysical;
export const Ep1Quiz = ({ f, theme }) => (
  <Ep1QuizDeck f={f} theme={theme} quiz={{ introFrames: 0, cdFrames: 120, questionCount: 5 }} />
);
