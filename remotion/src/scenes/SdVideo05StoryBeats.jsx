import React from "react";
import {
  AnimatedSticker,
  BeatLayer,
  CalmBadge,
  FONT_AR,
  LIGHT_THEME,
  Ltr,
  RichCodeVisualBeat,
  RichCompareDemoBeat,
  RichStepFlowBeat,
  RichStoryGridBeat,
  SurfaceCard,
  getBeatState,
} from "../lib";

const INDIGO2 = { col: "#4F46E5", bg: "#E0E7FF" };
const SKY = { col: "#0284C7", bg: "#E0F2FE" };
const GREEN = { col: "#059669", bg: "#D1FAE5" };
const AMBER = { col: "#D97706", bg: "#FEF3C7" };
const VIOLET = { col: "#7C3AED", bg: "#EDE9FE" };
const ROSE = { col: "#DC2626", bg: "#FEE2E2" };

const win = (beats, i, endSec) => ({
  startSec: beats[i].enterSec,
  endSec: i === beats.length - 1 ? endSec : beats[i + 1].enterSec,
});

const sub = (beat, j) => (beat.subs && beat.subs[j] !== undefined ? beat.subs[j] : beat.enterSec);

const tile = (sticker, title, subText, c, enterSec) => ({
  sticker,
  title,
  sub: subText,
  col: c.col,
  bg: c.bg,
  enterSec,
});

// =========================================================================
// SCENE 01: CONTROL FLOW & PRACTICAL EXAM ROADMAP
// =========================================================================
export const Scene01Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  return (
    <>
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        headerSticker="rocket"
        headerTitle="مرحباً بكم في الفيديو الخامس والأخير"
        headerSub="التطبيق البرمجي المتكامل والسكاشن 3–5 ومشاريع Tkinter"
        accent="#4F46E5"
        bg="#EEF2FF"
        tiles={[
          tile("check_mark", "النظري والخرائط", "الفيديوهات 1–2 ✓", GREEN, sub(beats[0], 0)),
          tile("books", "هياكل البيانات", "الفيديوهات 3–4 ✓", SKY, sub(beats[0], 1)),
          tile("laptop", "التطبيق العملي", "فيديو 5: تتبع الأكواد", INDIGO2, sub(beats[0], 2)),
        ]}
        footerIcon="sparkles"
        footerText="اليوم نركز على الجزء الأهم بالامتحان: تتبع الأكواد حرفياً!"
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        title="أربعة محاور عملية رئيسية في هذه الحلقة"
        accent="#0284C7"
        bg="#E0F2FE"
        steps={[
          tile("balance_scale", "الشروط", <Ltr accent="#4F46E5">if · elif · else</Ltr>, INDIGO2, sub(beats[1], 0)),
          tile("gear", "الحلقات والدوال", <Ltr accent="#0284C7">for · while · def</Ltr>, SKY, sub(beats[1], 1)),
          tile("laptop", "مشاريع GUI", <Ltr accent="#D97706">Tkinter Canvas</Ltr>, AMBER, sub(beats[1], 2)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "police_light",
          title: "تحذير د. هيثم",
          body: "أصغر خطأ في النقطتين (:) أو (==) يغيّر المخرج أو يوقف الكود!",
          accent: "#DC2626",
          bg: "#FEE2E2",
        }}
        right={{
          sticker: "magnifying_glass",
          title: "حساسية الأحرف والإزاحة",
          body: "راقب 4 مسافات البادئة وتطابق الحروف الصغيرة والكبيرة دائماً.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
      />
    </>
  );
};

// =========================================================================
// SCENE 02: IF / ELIF / ELSE & 3 STRICT SYNTAX RULES
// =========================================================================
export const Scene02Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  return (
    <>
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        left={{
          sticker: "balance_scale",
          title: <>الشرط <Ltr accent="#059669">True</Ltr></>,
          body: "تختبر الجملة الشرطية تعبيراً منطقياً وتنفّذ البلوك التابع له فقط.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        right={{
          sticker: "target",
          title: <>الخروج عند أول تطابق</>,
          body: "بمجرد تحقق أول شرط صحيح يتوقف بايثون عن اختبار الباقي!",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        title="القواعد الثلاث الصارمة لصياغة الشروط"
        accent="#DC2626"
        bg="#FEE2E2"
        steps={[
          tile("exclamation", "1. النقطتان (:)", "نهاية سطر if و elif و else", ROSE, sub(beats[1], 0)),
          tile("balance_scale", "2. علامة (==)", "للمقارنة بدل (=) للتعيين", AMBER, sub(beats[1], 1)),
          tile("gear", "3. أربع مسافات", "إزاحة إلزامية لأوامر الشرط", GREEN, sub(beats[1], 2)),
        ]}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        title="تتبع score = 75 خطوة بخطوة"
        accent="#059669"
        bg="#D1FAE5"
        steps={[
          tile("cross_mark", ">= 90 / >= 80", "كلاهما False (يتجاوزهما)", ROSE, sub(beats[2], 0)),
          tile("check_mark", ">= 70 ← Match!", "يتحقق أولاً (75 >= 70)", GREEN, sub(beats[2], 1)),
          tile("trophy", "يطبع Grade : C", "ويخرج من السلسلة فوراً", INDIGO2, sub(beats[2], 2)),
        ]}
      />
    </>
  );
};

// =========================================================================
// SCENE 03: NESTED IF TRACE (DR. MOHAMED ABO EL-HAMAD)
// =========================================================================
export const Scene03Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  return (
    <>
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        left={{
          sticker: "graduation_cap",
          title: "سؤال د. محمد أبو الحمد",
          body: "تدريب مهم على الشروط المتداخلة (if داخل if).",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
        right={{
          sticker: "target",
          title: <Ltr accent="#0284C7">x = 5 , y = 10</Ltr>,
          body: "ابدأ باختبار الشرط الخارجي أولاً ثم انتقل للداخلي.",
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        title="تتبع الشرط الخارجي"
        accent="#0284C7"
        bg="#E0F2FE"
        steps={[
          tile("magnifying_glass", <Ltr accent="#0284C7">x &lt; 10 ?</Ltr>, "هل 5 أصغر من 10؟", SKY, sub(beats[1], 0)),
          tile("check_mark", "النتيجة True!", "ندخل للبلوك الداخلي", GREEN, sub(beats[1], 1)),
          tile("stop_sign", "إهمال else", "نتجاهل else الخارجي تماماً", AMBER, sub(beats[1], 2)),
        ]}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        title="تتبع الشرط الداخلي والنتيجة النهائية"
        accent="#059669"
        bg="#D1FAE5"
        steps={[
          tile("magnifying_glass", <Ltr accent="#059669">y &gt; 5 ?</Ltr>, "هل 10 أكبر من 5؟", SKY, sub(beats[2], 0)),
          tile("check_mark", "الداخلي True!", "يتحقق الشرط الثاني", GREEN, sub(beats[2], 1)),
          tile("trophy", 'يطبع "Yes"', "الاختيار الصحيح: أ (Choice A)", INDIGO2, sub(beats[2], 2)),
        ]}
      />
    </>
  );
};

// =========================================================================
// SCENE 04: ENG. MARIAM TOUSSON SHEET (PARTS 1 & 2)
// =========================================================================
export const Scene04Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  return (
    <>
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        title="الجزء 1: القوائم المتوازية لستة طلاب"
        accent="#4F46E5"
        bg="#EEF2FF"
        steps={[
          tile("books", "students [ ]", "قائمة أسماء الـ 6 طلاب", INDIGO2, sub(beats[0], 0)),
          tile("bar_chart", "grades [ ]", "قائمة الدرجات المقابلة", SKY, sub(beats[0], 1)),
          tile("check_mark", <Ltr accent="#059669">len(students) = 6</Ltr>, "حساب عدد الطلاب", GREEN, sub(beats[0], 2)),
        ]}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        title="الجزء 2: التحويل من نص str إلى int"
        accent="#0284C7"
        bg="#E0F2FE"
        steps={[
          tile("pencil", <Ltr accent="#D97706">s = "100"</Ltr>, "type(s) -> <class 'str'>", AMBER, sub(beats[1], 0)),
          tile("magic_wand", <Ltr accent="#0284C7">n = int(s)</Ltr>, "type(n) -> <class 'int'>", SKY, sub(beats[1], 1)),
          tile("plus_sign", <Ltr accent="#059669">n + 20 = 120</Ltr>, "نجمع بعد التحويل!", GREEN, sub(beats[1], 2)),
        ]}
      />
    </>
  );
};

// =========================================================================
// SCENE 05: GRADING LADDER & TOP STUDENT BONUS
// =========================================================================
export const Scene05Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  return (
    <>
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        title="سلم التقديرات المتدرج (الجزء 3)"
        accent="#4F46E5"
        bg="#EEF2FF"
        steps={[
          tile("gold_medal", ">=85 / >=75", "ممتاز · جيد جداً", GREEN, sub(beats[0], 0)),
          tile("star", ">=65 / >=50", "جيد · مقبول", SKY, sub(beats[0], 1)),
          tile("warning", "< 50", "راسب (Fail)", ROSE, sub(beats[0], 2)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "target",
          title: "فكرة سؤال Bonus",
          body: "المطلوب استخراج أعلى درجة واسم الطالب الحاصل عليها.",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
        right={{
          sticker: "lightbulb",
          title: <>الافتراض الأولي</>,
          body: <><Ltr accent="#0284C7">top_grade = grades[0]</Ltr> و <Ltr accent="#0284C7">top_name = students[0]</Ltr>.</>,
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        title="التحديث المتزامن داخل حلقة for"
        accent="#059669"
        bg="#D1FAE5"
        steps={[
          tile("magnifying_glass", "مقارنة كل طالب", <Ltr accent="#0284C7">grades[i] &gt; top_grade</Ltr>, SKY, sub(beats[2], 0)),
          tile("hammer_wrench", "تحديث المتغيرين معاً", "تحديث الاسم والدرجة", AMBER, sub(beats[2], 1)),
          tile("trophy", "Omar · 95", "أعلى طالب في الدفعة!", GREEN, sub(beats[2], 2)),
        ]}
      />
    </>
  );
};

// =========================================================================
// SCENE 06: FOR LOOP WITH RANGE(), LISTS & STRINGS
// =========================================================================
export const Scene06Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  return (
    <>
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        left={{
          sticker: "gear",
          title: "وظيفة حلقة for",
          body: "تكرار أمر عدد مرات محدد أو المرور على عناصر متسلسلة.",
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
        right={{
          sticker: "check_mark",
          title: <Ltr accent="#059669">range(5) ← 0..4</Ltr>,
          body: "تبدأ من الصفر وتكرر 5 مرات (0, 1, 2, 3, 4).",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "target",
          title: <Ltr accent="#4F46E5">range(1, 9)</Ltr>,
          body: "يبدأ من 1 ويتوقف قبل 9 مباشرة!",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
        right={{
          sticker: "stop_sign",
          title: "يطبع 1 إلى 8 فقط",
          body: "النهاية (stop = 9) غير مشمولة في range() أبداً!",
          accent: "#D97706",
          bg: "#FEF3C7",
        }}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "books",
          title: "على قائمة (List)",
          body: '["Reading", "Coding"] يطبع كل عنصر بدوره.',
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
        right={{
          sticker: "pencil",
          title: 'على نص ("Computer")',
          body: "يمر حرفاً حرفاً ويطبع C ثم o ثم m ... كل حرف بسطر!",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
      />
    </>
  );
};

// =========================================================================
// SCENE 07: WHILE LOOP & INFINITE LOOP INDENTATION TRAP
// =========================================================================
export const Scene07Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  return (
    <>
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        title="آلية عمل حلقة while السليمة (1..5)"
        accent="#059669"
        bg="#D1FAE5"
        steps={[
          tile("target", <Ltr accent="#4F46E5">i = 1</Ltr>, "قيمة البداية للعداد", INDIGO2, sub(beats[0], 0)),
          tile("magnifying_glass", <Ltr accent="#0284C7">while i &lt; 6:</Ltr>, "الشرط طالما i < 6", SKY, sub(beats[0], 1)),
          tile("plus_sign", <Ltr accent="#059669">i += 1 (داخلها)</Ltr>, "زيادة العداد للتوقف", GREEN, sub(beats[0], 2)),
        ]}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        title="فخ الورقة المصورة لسكشن 4 (Infinite Loop!)"
        accent="#DC2626"
        bg="#FEE2E2"
        steps={[
          tile("warning", "خارج المسافة البادئة", "كُتب i += 1 بمحاذاة while!", ROSE, sub(beats[1], 0)),
          tile("locked", "تبقى i = 1 للأبد", "الزيادة لا تُنفّذ داخل التكرار", AMBER, sub(beats[1], 1)),
          tile("bomb", "حلقة لا نهائية!", "يطبع 1 باستمرار ولا يتوقف", ROSE, sub(beats[1], 2)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "check_mark",
          title: "الحل: 4 مسافات داخل while",
          body: "تتغير i من 1 إلى 6 فيتوقف الشرط عند 5 بأمان.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        right={{
          sticker: "eyes",
          title: "في سؤال الامتحان",
          body: "افحص عمود محاذاة i += 1 قبل اختيار النتيجة!",
          accent: "#D97706",
          bg: "#FEF3C7",
        }}
      />
    </>
  );
};

// =========================================================================
// SCENE 08: SECTION 5 ASSIGNMENT SOLUTIONS (4 QUESTIONS)
// =========================================================================
export const Scene08Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  return (
    <>
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        title="السؤال 1: طباعة الأرقام من 1 إلى 5"
        accent="#4F46E5"
        bg="#EEF2FF"
        steps={[
          tile("pencil", "المطلوب 1..5", "حلقة for بأرقام متتالية", INDIGO2, sub(beats[0], 0)),
          tile("gear", <Ltr accent="#0284C7">range(1, 6)</Ltr>, "نضع النهاية 6", SKY, sub(beats[0], 1)),
          tile("check_mark", "1 2 3 4 5 ✓", "لأن 6 غير مشمولة!", GREEN, sub(beats[0], 2)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "books",
          title: "Q2: قائمة 3 مواد",
          body: 'subjects = ["IS", "CS", "Math"] وتطبع كل مادة بـ for.',
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
        right={{
          sticker: "writing_hand",
          title: 'Q3: أحرف "Python"',
          body: 'for ch in "Python": print(ch) يطبع P ثم y ثم t ...',
          accent: "#7C3AED",
          bg: "#EDE9FE",
        }}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        title="Q4: طباعة 1..8 بحلقة while"
        accent="#059669"
        bg="#D1FAE5"
        steps={[
          tile("target", <Ltr accent="#4F46E5">i = 1</Ltr>, "نبدأ بواحد", INDIGO2, sub(beats[2], 0)),
          tile("balance_scale", <Ltr accent="#0284C7">while i &lt;= 8:</Ltr>, "يساوي 8 مشمولة", SKY, sub(beats[2], 1)),
          tile("check_mark", <Ltr accent="#059669">i += 1 (داخلها)</Ltr>, "يطبع 1 إلى 8 بنجاح", GREEN, sub(beats[2], 2)),
        ]}
      />
    </>
  );
};

// =========================================================================
// SCENE 09: FUNCTIONS (DEF & CALLING) + SELF-CALL ERRATA
// =========================================================================
export const Scene09Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  return (
    <>
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        title="تركيب تعريف الدالة في بايثون (سكشن 5)"
        accent="#0284C7"
        bg="#E0F2FE"
        steps={[
          tile("magic_wand", <Ltr accent="#4F46E5">def</Ltr>, "كلمة التعريف المحجوزة", INDIGO2, sub(beats[0], 0)),
          tile("pencil", <Ltr accent="#0284C7">say_hello()</Ltr>, "الاسم والأقواس", SKY, sub(beats[0], 1)),
          tile("exclamation", "النقطتان (:)", "ثم جسم الدالة بـ 4 مسافات", AMBER, sub(beats[0], 2)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "rocket",
          title: "النداء الخارجي",
          body: "التعريف وحده لا يطبع شيئاً؛ استدعها بـ say_hello() دون إزاحة!",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        right={{
          sticker: "package_box",
          title: <>تمرير معامل <Ltr accent="#4F46E5">name</Ltr></>,
          body: "نرسل القيمة عند الاستدعاء: greet('Ahmed').",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        title="تصويب خطأين من ورقة السكشن 5"
        accent="#DC2626"
        bg="#FEE2E2"
        steps={[
          tile("cross_mark", "النداء داخل def", "يمنع تنفيذها من الخارج", ROSE, sub(beats[2], 0)),
          tile("warning", '"hello" + name', "تطبع helloAhmed بلا مسافة!", AMBER, sub(beats[2], 1)),
          tile("check_mark", 'print("hello", name)', "الفاصلة تترك مسافة تلقائياً ✓", GREEN, sub(beats[2], 2)),
        ]}
      />
    </>
  );
};

// =========================================================================
// SCENE 10: RETURN & CALCULATE_PRICE ERRATA
// =========================================================================
export const Scene10Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  return (
    <>
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        title="دالة تعيد قيمة عبر return"
        accent="#059669"
        bg="#D1FAE5"
        steps={[
          tile("pencil", <Ltr accent="#059669">return a + b</Ltr>, "تكتب بحروف صغيرة دائماً", GREEN, sub(beats[0], 0)),
          tile("gear", <Ltr accent="#4F46E5">x = add(5, 3)</Ltr>, "تُرجع 8 وتخزنها في x", INDIGO2, sub(beats[0], 1)),
          tile("sparkles", <Ltr accent="#0284C7">print(x * 2) -&gt; 16</Ltr>, "نستثمر القيمة المعادة", SKY, sub(beats[0], 2)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "police_light",
          title: "خطأ 1: C مقابل c",
          body: "تعريف Calculate_Price ثم نداء calculate_Price = NameError!",
          accent: "#DC2626",
          bg: "#FEE2E2",
        }}
        right={{
          sticker: "warning",
          title: "خطأ 2: Tax مقابل Tex",
          body: "اختلاف حرف واحد في اسم المعامل داخل المعادلة يطلق NameError!",
          accent: "#D97706",
          bg: "#FEF3C7",
        }}
      />
      <RichCodeVisualBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        title="الكود الصحيح المتطابق الأحرف"
        codeText={"def calculate_price(price, tax): return price + tax\nprint(calculate_price(100, 14))"}
        outputTitle="النتيجة"
        outputText="114 بدقة دون أي SyntaxError أو NameError ✓"
        sticker="check_mark"
        accent="#059669"
      />
    </>
  );
};

// =========================================================================
// SCENE 11: PROJECT 1 - DIGITALCLOCK (TKINTER)
// =========================================================================
export const Scene11Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  return (
    <>
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        left={{
          sticker: "graduation_cap",
          title: "مشاريع م. هند شحوت",
          body: "تطبيقان عمليان جاهزان بواجهة بايثون القياسية Tkinter.",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
        right={{
          sticker: "alarm_clock",
          title: <Ltr accent="#0284C7">DigitalClock GUI</Ltr>,
          body: "ساعة رقمية تفاعلية تعرض الوقت والأيام وتغير الألوان.",
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        title="الأجزاء الثلاثة في الساعة الرقمية"
        accent="#4F46E5"
        bg="#EEF2FF"
        steps={[
          tile("books", <Ltr accent="#4F46E5">DAYS dict</Ltr>, "ترجمة الأيام للعربية", INDIGO2, sub(beats[1], 0)),
          tile("alarm_clock", "زر 12h / 24h", "تبديل صيغة strftime()", GREEN, sub(beats[1], 1)),
          tile("sparkles", <Ltr accent="#0284C7">COLORS list</Ltr>, "تغيير لون الخط بضغطة", SKY, sub(beats[1], 2)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "check_mark",
          title: <Ltr accent="#059669">after(1000, ...)</Ltr>,
          body: "تجدول التحديث كل ثانية (1000ms) وتبقي الأزرار شغالة!",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        right={{
          sticker: "cross_mark",
          title: <Ltr accent="#DC2626">time.sleep(1) / while</Ltr>,
          body: "ممنوعان في Tkinter لأنهما يجمدان نافذة البرنامج!",
          accent: "#DC2626",
          bg: "#FEE2E2",
        }}
      />
    </>
  );
};

// =========================================================================
// SCENE 12: PROJECT 2 - PAINTAPP (TK.CANVAS) & 50 PROJECTS
// =========================================================================
export const Scene12Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  return (
    <>
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        title="أحداث الماوس الثلاثة مع tk.Canvas"
        accent="#0284C7"
        bg="#E0F2FE"
        steps={[
          tile("target", "الضغط (Press)", "بدء نقطة الخط الجديد", INDIGO2, sub(beats[0], 0)),
          tile("pencil", "السحب (Motion)", "رسم خطوط متصلة", SKY, sub(beats[0], 1)),
          tile("check_mark", "الرفع (Release)", "حفظ الخط في strokes", GREEN, sub(beats[0], 2)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "hammer_wrench",
          title: <>التراجع <Ltr accent="#D97706">Undo ← strokes.pop()</Ltr></>,
          body: "كل خط مرسوم يُحفظ كقائمة معرفات ليسهل حذف آخر خط بالترتيب العكسي.",
          accent: "#D97706",
          bg: "#FEF3C7",
        }}
        right={{
          sticker: "sparkles",
          title: "أدوات مساعدة كاملة",
          body: "تغيير اللون + الممحاة + حفظ اللوحة بامتداد (.ps).",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
      />
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        headerSticker="rocket"
        headerTitle="قائمة الـ 50 فكرة مشروع متدرجة للطلبة"
        accent="#059669"
        bg="#D1FAE5"
        tiles={[
          tile("bar_chart", "أدوات حسابية", "الحاسبة ومحول العملات", GREEN, sub(beats[2], 0)),
          tile("question_mark", "تطبيقات تفاعلية", "بنك الأسئلة ومؤشر BMI", SKY, sub(beats[2], 1)),
          tile("trophy", "ألعاب منطقية", "لعبة XO وساعة الإيقاف", AMBER, sub(beats[2], 1)),
        ]}
      />
    </>
  );
};

// =========================================================================
// SCENE 13: 5 GOLDEN FINAL EXAM TIPS (CH 1-5)
// =========================================================================
export const Scene13Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  return (
    <>
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        left={{
          sticker: "pencil",
          title: "1. أحرف صغيرة Lowercase",
          body: "تأكد من كتابة print, int, len, sum, return بحروف صغيرة!",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
        right={{
          sticker: "exclamation",
          title: "2. النقطتان و 4 مسافات",
          body: "راجع (:) والإزاحة في كل if و for و while و def.",
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "target",
          title: "3. قاعدة المدى [start:end]",
          body: "في Slicing و range() و randrange() البداية ✓ والنهاية ✗.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        right={{
          sticker: "stop_sign",
          title: "4. فخاخ الأنواع",
          body: "ممنوع تحويل complex لـ int، وممنوع وضع [list] داخل {set}.",
          accent: "#DC2626",
          bg: "#FEE2E2",
        }}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        title="5. مراجعة النظري من الفصول 1–4"
        accent="#7C3AED"
        bg="#EDE9FE"
        steps={[
          tile("books", "المحاور الـ 5", "لتصنيف لغات البرمجة", VIOLET, sub(beats[2], 0)),
          tile("target", "الرموز الـ 9", "لخرائط التدفق Flowchart", INDIGO2, sub(beats[2], 0)),
          tile("gear", <Ltr accent="#059669">.py ← .pyc ← VM</Ltr>, "مسار عمل المفسّر", GREEN, sub(beats[2], 1)),
        ]}
      />
    </>
  );
};

// =========================================================================
// SCENE 14: 100% COURSE COMPLETE & QUIZ LAUNCH
// =========================================================================
export const Scene14Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  return (
    <>
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        headerSticker="trophy"
        headerTitle="إتمام المنهج كاملاً 58 / 58 ملفاً"
        accent="#059669"
        bg="#D1FAE5"
        tiles={[
          tile("books", "الكتاب الرئيسي", "الفصول 1–5 بالكامل", GREEN, sub(beats[0], 0)),
          tile("graduation_cap", "كل المحاضرات", "والسكاشن وبنوك الأسئلة", INDIGO2, sub(beats[0], 1)),
          tile("laptop", "المشاريع العملية", "DigitalClock + PaintApp", SKY, sub(beats[0], 1)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "writing_hand",
          title: "حلّ الأمثلة بيدك",
          body: "راجع النوت بوك الشامل وطبق تتبع الأكواد خطوة بخطوة.",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
        right={{
          sticker: "gold_medal",
          title: "الاختبار الخامس والأخير",
          body: "14 سؤال تتبع وتطبيق بمؤقت 4 ثوانٍ — بالتوفيق والامتياز!",
          accent: "#D97706",
          bg: "#FEF3C7",
        }}
      />
    </>
  );
};

// =========================================================================
// QUIZ INTRO & QUIZ QUESTION BOTTOM BEATS (SCENE 15)
// =========================================================================
export const Scene15QuizIntroBottomBeat = ({ frame, fps, introFrames }) => {
  const endSec = introFrames / fps - 0.12;
  const st = getBeatState(frame, fps, 0.3, endSec, { enterDistance: 12, exitFrames: 8 });
  if (!st.visible) return null;
  const endF = Math.max(st.startFrame + 8, st.endFrame - 6);

  return (
    <BeatLayer
      state={st}
      style={{
        position: "absolute",
        left: 34,
        right: 34,
        bottom: 66,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent="#7C3AED66"
        bg="#FFFFFF"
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
          <AnimatedSticker name="fire" size={32} delay={st.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          <span style={{ fontSize: 13, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
            البنك الأخير: <Ltr accent="#4F46E5">if/elif · for/while · def/return · Tkinter</Ltr>
          </span>
        </div>
        <CalmBadge label="14 سؤالاً" accent="#7C3AED" bg="#EDE9FE" />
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
                ? `سؤال ${questionId}: أحسنت! تتبّعت المنطق والصياغة بدقة 100%`
                : `سؤال ${questionId}: راقب النقطتين (:) والإزاحة وحدود range() قبل العدّاد`}
            </span>
          </div>
          <CalmBadge
            label={isRevealed ? "✓ تم الحل" : "تتبع الكود"}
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
                {isRevealed ? "ممتاز! المعلومة مثبتة للامتحان ✓" : "مراجعة التطبيق العملي · انتبه للصياغة"}
              </div>
              <div style={{ fontSize: 12.2, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>
                {isRevealed
                  ? "تذكّر حساسية الأحرف وجمع النصوص والمحاذاة في كل سؤال تتبع"
                  : "افحص مطابقة الحروف (Tax vs Tex · C vs c) واكتشف الـ NameError"}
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
            <div style={{ fontSize: 12, fontWeight: 900, color: "#312E81" }}>الشروط والحلقات</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#4F46E5" }}>if · for · while</div>
          </div>
          <div style={{ background: "#E0F2FE", border: "1.5px solid #0284C7", borderRadius: 10, padding: "7px 8px" }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: "#0369A1" }}>الدوال و return</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#0284C7" }}>حساسية الأحرف</div>
          </div>
          <div style={{ background: "#FEF3C7", border: "1.5px solid #D97706", borderRadius: 10, padding: "7px 8px" }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: "#92400E" }}>مشاريع Tkinter</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#B45309" }}>after() · pop()</div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};
