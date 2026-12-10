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
  RichStepFlowBeat,
  RichStoryGridBeat,
  SurfaceCard,
  getBeatState,
} from "../lib";

const INDIGO = { col: "#4F46E5", bg: "#EEF2FF" };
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
// SCENE 01: VARIABLES IN MEMORY + IMMUTABLE VS MUTABLE
// =========================================================================
export const Scene01Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  const w3 = win(beats, 3, endSec);
  return (
    <>
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        headerSticker="graduation_cap"
        headerTitle="الفيديو الرابع · الفصل الخامس + د. هيثم + السكاشن 1 و 2"
        headerSub="فهم الذاكرة وتصنيف أنواع البيانات السبعة في بايثون"
        accent="#4F46E5"
        bg="#EEF2FF"
        tiles={[
          tile("books", "الكتاب ص 38–53", "الفصل الخامس كاملاً", INDIGO2, sub(beats[0], 0)),
          tile("laptop", "محاضرة د. هيثم", "تنبيهات complex و set", SKY, sub(beats[0], 1)),
          tile("pencil", "سكشن 1 و 2", "تصويب أخطاء الورقة", AMBER, sub(beats[0], 2)),
        ]}
        footerIcon="sparkles"
        footerText="المتغير = مكان محجوز في الذاكرة تختلف مساحته حسب النوع"
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        title="كيف يخزن بايثون المتغير في الذاكرة؟"
        accent="#0284C7"
        bg="#E0F2FE"
        steps={[
          tile("package_box", "اسم المتغير", "مرجع في الذاكرة", INDIGO2, sub(beats[1], 0)),
          tile("gear", "تحديد النوع", "حجز مساحة مناسبة", SKY, sub(beats[1], 1)),
          tile("balance_scale", "حكم التعديل", <Ltr accent="#059669">Immutable / Mutable</Ltr>, GREEN, w1.startSec + 1.2),
        ]}
        bottomNote="أهم قاعدة في الفصل: هل التعديل ينشئ مكاناً جديداً أم يعدّل نفس المكان؟"
        bottomSticker="lightbulb"
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "locked",
          title: <>قيمة قديمة <Ltr accent="#4F46E5">x = 5</Ltr></>,
          body: "المكان القديم في الذاكرة ثابت لا يتغير محتواه.",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
        right={{
          sticker: "plus_sign",
          title: <>قيمة جديدة <Ltr accent="#0284C7">x = 9</Ltr></>,
          body: "ينشئ بايثون مكاناً جديداً ويوجه الاسم x إليه!",
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
        bottomNote="Immutable: int · float · complex · bool · str · tuple · frozenset"
        bottomAccent="#4F46E5"
        bottomSticker="sparkles"
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w3.startSec}
        endSec={w3.endSec}
        left={{
          sticker: "hammer_wrench",
          title: <>تعديل مباشر <Ltr accent="#059669">Mutable</Ltr></>,
          body: "نضيف أو نبدل العنصر في نفس عنوان الذاكرة مباشرة.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        right={{
          sticker: "package_box",
          title: "أمثلته القياسية",
          body: <Ltr accent="#059669">list [] · set {"{}"} · dict {"{k:v}"} · bytearray</Ltr>,
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
        bottomNote="تُحفظ القائمة الثابتة والمتغيرة بدقة لأسئلة الصح والخطأ!"
        bottomAccent="#059669"
        bottomSticker="check_mark"
      />
    </>
  );
};

// =========================================================================
// SCENE 02: STRINGS & POSITIVE / NEGATIVE INDEXING
// =========================================================================
export const Scene02Beats = ({ frame, fps, beats, endSec }) => {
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
        headerSticker="writing_hand"
        headerTitle="طرق تعريف النصوص (Strings — Immutable)"
        headerSub="أول نوع غير قابل للتغيير من ص 39"
        accent="#4F46E5"
        bg="#EEF2FF"
        tiles={[
          tile("pencil", "تنصيص مفرد", <Ltr accent="#4F46E5">'python'</Ltr>, INDIGO2, sub(beats[0], 0)),
          tile("speech_bubble", "تنصيص مزدوج", <Ltr accent="#0284C7">"python"</Ltr>, SKY, sub(beats[0], 1)),
          tile("books", "متعدد الأسطر", <Ltr accent="#7C3AED">"""line 1..."""</Ltr>, VIOLET, sub(beats[0], 2)),
        ]}
        footerIcon="check_mark"
        footerText={"أي نص يُحاط بـ '' أو \"\" أو \"\"\" وله فهرس لكل حرف"}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        title="الفهرسة العادية (من اليسار ← 0..5)"
        accent="#059669"
        bg="#D1FAE5"
        steps={[
          tile("target", "أول حرف (p)", <Ltr accent="#059669">x[0]</Ltr>, GREEN, sub(beats[1], 0)),
          tile("magnifying_glass", "الوسط (t, h)", <Ltr accent="#0284C7">x[2], x[3]</Ltr>, SKY, sub(beats[1], 1)),
          tile("star", "آخر حرف (n)", <Ltr accent="#4F46E5">x[5]</Ltr>, INDIGO2, sub(beats[1], 2)),
        ]}
        bottomNote="ابدأ العد من الصفر 0 دائماً من أقصى اليسار"
        bottomSticker="zap"
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "star",
          title: <>من اليمين: <Ltr accent="#DC2626">x[-1]</Ltr></>,
          body: "يعطيك آخر حرف فوراً (n) مهما كان طول النص.",
          accent: "#DC2626",
          bg: "#FEE2E2",
        }}
        right={{
          sticker: "target",
          title: <>البداية عكسياً: <Ltr accent="#4F46E5">x[-6]</Ltr></>,
          body: "نرجع من -1 لليمين حتى -6 لأول حرف في كلمة python (p).",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
        bottomNote="في كل اختبار: x[0] = 'p' و x[-1] = 'n'"
        bottomAccent="#DC2626"
        bottomSticker="exclamation"
      />
    </>
  );
};

// =========================================================================
// SCENE 03: SLICING RULE (START INCLUDED, END EXCLUDED)
// =========================================================================
export const Scene03Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  const w3 = win(beats, 3, endSec);
  return (
    <>
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        left={{
          sticker: "scissors",
          title: <>صيغة الاقتطاع <Ltr accent="#0284C7">[start : end]</Ltr></>,
          body: "نضع نقطتين متعامدتين (:) بين فهرس البداية وفهرس النهاية.",
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
        right={{
          sticker: "sparkles",
          title: "اقتطاع مدى كامل",
          body: "ينشئ بايثون نصاً فرعياً جديداً دون تعديل النص الأصلي.",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "check_mark",
          title: "البداية (start) مشمولة ✓",
          body: "ندخل الحرف عند فهرس البداية دائماً في النتيجة.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        right={{
          sticker: "cross_mark",
          title: "النهاية (end) غير مشمولة ✗",
          body: "نتوقف قبل فهرس النهاية مباشرة ولا نأخذه أبداً!",
          accent: "#DC2626",
          bg: "#FEE2E2",
        }}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        title="تتبع x[2:5] و x[:3] على كلمة python"
        accent="#4F46E5"
        bg="#EEF2FF"
        steps={[
          tile("scissors", <Ltr accent="#4F46E5">x[2:5]</Ltr>, "الفهارس 2 و 3 و 4 فقط ← tho", INDIGO2, sub(beats[2], 0)),
          tile("cross_mark", "الحرف الخامس (n)", "يُستبعد لأن النهاية 5 خارج المدى", ROSE, sub(beats[2], 1)),
          tile("rocket", <Ltr accent="#0284C7">x[:3]</Ltr>, "من الصفر 0,1,2 ← pyt", SKY, sub(beats[2], 2)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w3.startSec}
        endSec={w3.endSec}
        left={{
          sticker: "target",
          title: <Ltr accent="#D97706">x[-2:] ← "on"</Ltr>,
          body: "يبدأ من الموقع -2 حتى آخر حرف في النهاية.",
          accent: "#D97706",
          bg: "#FEF3C7",
        }}
        right={{
          sticker: "linked_paperclips",
          title: <Ltr accent="#7C3AED">x[:-2] + x[-2:]</Ltr>,
          body: "دمج البداية مع النهاية يرجع النص كاملاً: python!",
          accent: "#7C3AED",
          bg: "#EDE9FE",
        }}
      />
    </>
  );
};

// =========================================================================
// SCENE 04: NUMERIC TYPES & ARITHMETIC OPS
// =========================================================================
export const Scene04Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  const w3 = win(beats, 3, endSec);
  return (
    <>
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        title="الأنواع الرقمية الثلاثة في بايثون (ص 41)"
        accent="#4F46E5"
        bg="#EEF2FF"
        steps={[
          tile("plus_sign", <Ltr accent="#4F46E5">int</Ltr>, "صحيح بلا كسر: 2 و -5", INDIGO2, sub(beats[0], 0)),
          tile("chart_up", <Ltr accent="#0284C7">float</Ltr>, "عشري بفاصلة: 20.65", SKY, sub(beats[0], 1)),
          tile("brain", <Ltr accent="#7C3AED">complex</Ltr>, "مركب بـ j: 85 + 25j", VIOLET, sub(beats[0], 2)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "exclamation",
          title: <>قاعدة القسمة <Ltr accent="#0284C7">10 / 5</Ltr></>,
          body: "تعطي عدداً عشرياً (float) دائماً في بايثون 3: 2.0",
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
        right={{
          sticker: "lightbulb",
          title: "فخ شائع في الامتحان",
          body: "حتى لو قسّمت 10 على 5 بدون باقٍ الناتج 2.0 وليس 2!",
          accent: "#D97706",
          bg: "#FEF3C7",
        }}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        title="باقي القسمة % والأس ** والأقواس ()"
        accent="#059669"
        bg="#D1FAE5"
        steps={[
          tile("gear", <Ltr accent="#059669">17 % 3 = 2</Ltr>, "باقي القسمة المطولة Modulo", GREEN, sub(beats[2], 0)),
          tile("rocket", <Ltr accent="#4F46E5">2 ** 2 = 4</Ltr>, "الأس (Exponent)", INDIGO2, sub(beats[2], 1)),
          tile("locked", <Ltr accent="#D97706">( ... )</Ltr>, "الأولوية للأقواس أولاً", AMBER, sub(beats[2], 2)),
        ]}
      />
      <RichCodeVisualBeat
        frame={frame}
        fps={fps}
        startSec={w3.startSec}
        endSec={w3.endSec}
        title="ضرب النص برقم يكرره (String Repetition)"
        codeText={'print("*" * 10)'}
        outputTitle="المخرج"
        outputText="********** (تتكرر النجمة 10 مرات متصلة)"
        sticker="sparkles"
        accent="#7C3AED"
      />
    </>
  );
};

// =========================================================================
// SCENE 05: CASTING, ERRATA & RANDOM.RANDRANGE
// =========================================================================
export const Scene05Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  const w3 = win(beats, 3, endSec);
  return (
    <>
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        title="دوال التحويل الأربع (Casting Functions)"
        accent="#0284C7"
        bg="#E0F2FE"
        steps={[
          tile("gear", <Ltr accent="#4F46E5">int()</Ltr>, "لصحيح (يحذف الكسر)", INDIGO2, sub(beats[0], 0)),
          tile("chart_up", <Ltr accent="#0284C7">float()</Ltr>, "لعدد عشري", SKY, sub(beats[0], 1)),
          tile("sparkles", <Ltr accent="#059669">str() / complex()</Ltr>, "لنص أو مركب", GREEN, sub(beats[0], 2)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "scissors",
          title: <Ltr accent="#059669">int(5.9) ← 5</Ltr>,
          body: "تحذف الكسر العشري مباشرة بدون تقريب إلى 6!",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        right={{
          sticker: "warning",
          title: "أخطاء الورقة اليدوية",
          body: "(5,9) تنشئ tuple، و int(5-9) تطرح فتخرج -4!",
          accent: "#DC2626",
          bg: "#FEE2E2",
        }}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "police_light",
          title: "تنبيه د. هيثم الأحمر 🚨",
          body: "ممنوع تحويل العدد المركب (complex) إلى int أو float أبداً!",
          accent: "#DC2626",
          bg: "#FEE2E2",
        }}
        right={{
          sticker: "stop_sign",
          title: <Ltr accent="#DC2626">int(4 + 6j)</Ltr>,
          body: "يطلق فوراً TypeError: int() argument cannot be complex.",
          accent: "#B91C1C",
          bg: "#FEF2F2",
        }}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w3.startSec}
        endSec={w3.endSec}
        title="توليد رقم عشوائي بمكتبة random"
        accent="#7C3AED"
        bg="#EDE9FE"
        steps={[
          tile("package_box", <Ltr accent="#4F46E5">import random</Ltr>, "استدعِ المكتبة أولاً", INDIGO2, sub(beats[3], 0)),
          tile("magic_wand", <Ltr accent="#7C3AED">randrange(1, 10)</Ltr>, "الدالة القياسية", VIOLET, sub(beats[3], 1)),
          tile("target", "الأرقام 1..9 فقط", "النهاية 10 غير مشمولة!", AMBER, sub(beats[3], 2)),
        ]}
      />
    </>
  );
};

// =========================================================================
// SCENE 06: BOOLEANS & 7 FALSE CASES
// =========================================================================
export const Scene06Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  return (
    <>
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        left={{
          sticker: "balance_scale",
          title: "من المقارنات",
          body: <><Ltr accent="#059669">10 &gt; 9 ← True</Ltr> و <Ltr accent="#DC2626">10 &lt; 9 ← False</Ltr></>,
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
        right={{
          sticker: "check_mark",
          title: <>من دالة <Ltr accent="#4F46E5">bool()</Ltr></>,
          body: "أي قيمة غير فارغة أو غير صفرية تعيد True تلقائياً.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        title="ملخص الحالات السبع التي تعيد False (احفظها)"
        accent="#DC2626"
        bg="#FEE2E2"
        steps={[
          tile("package_box", "هياكل فارغة", <Ltr accent="#DC2626">() · [] · {"{}"}</Ltr>, ROSE, sub(beats[1], 0)),
          tile("wastebasket", "صفر ونص فارغ", <Ltr accent="#DC2626">0 · ""</Ltr>, AMBER, sub(beats[1], 1)),
          tile("stop_sign", "كلمات فارغة", <Ltr accent="#DC2626">False · None</Ltr>, VIOLET, sub(beats[1], 2)),
        ]}
        bottomNote="أي قيمة غير هذه السبع تعطي True دائماً في bool()"
        bottomSticker="warning"
      />
    </>
  );
};

// =========================================================================
// SCENE 07: LIST VS TUPLE
// =========================================================================
export const Scene07Beats = ({ frame, fps, beats, endSec }) => {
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
          sticker: "hammer_wrench",
          title: <Ltr accent="#4F46E5">List [ ] · مرنة</Ltr>,
          body: "مرتبة ومفهرسة وتقبل التعديل والحذف والإضافة (Mutable).",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
        right={{
          sticker: "locked",
          title: <Ltr accent="#0284C7">Tuple ( ) · ثابتة</Ltr>,
          body: "مرتبة ومفهرسة لكنها ثابتة لا تقبل التعديل أو الإضافة (Immutable).",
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
          sticker: "pencil",
          title: <Ltr accent="#059669">mylist[2] = "SQL"</Ltr>,
          body: "تبديل مباشر للعنصر الثالث مكان C++ في نفس القائمة.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        right={{
          sticker: "cross_mark",
          title: "محاولة تعديل Tuple",
          body: "تطلق فوراً TypeError لأن الصفوف ثابتة.",
          accent: "#DC2626",
          bg: "#FEE2E2",
        }}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        title="الدوال الثلاث الأساسية للقائمة"
        accent="#4F46E5"
        bg="#EEF2FF"
        steps={[
          tile("bar_chart", <Ltr accent="#4F46E5">len(mylist)</Ltr>, "حساب عدد العناصر", INDIGO2, sub(beats[2], 0)),
          tile("plus_sign", <Ltr accent="#059669">append("C#")</Ltr>, "إضافة في النهاية (حتى لفارغة [])", GREEN, sub(beats[2], 1)),
          tile("target", <Ltr accent="#0284C7">insert(1, "Go")</Ltr>, "إدراج في فهرس محدد", SKY, sub(beats[2], 2)),
        ]}
      />
    </>
  );
};

// =========================================================================
// SCENE 08: 5 HELPER FUNCTIONS
// =========================================================================
export const Scene08Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  const w3 = win(beats, 3, endSec);
  return (
    <>
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        headerSticker="books"
        headerTitle="5 دوال مساعدة سريعة من ملخص السكاشن"
        accent="#0284C7"
        bg="#E0F2FE"
        tiles={[
          tile("bar_chart", <Ltr accent="#4F46E5">len · max · min</Ltr>, "الطول والأكبر والأصغر", INDIGO2, sub(beats[0], 0)),
          tile("plus_sign", <Ltr accent="#059669">sum</Ltr>, "مجموع الأرقام", GREEN, sub(beats[0], 1)),
          tile("chart_up", <Ltr accent="#D97706">sorted</Ltr>, "ترتيب تصاعدي في نسخة جديدة", AMBER, sub(beats[0], 1)),
        ]}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        title="نتائج len و max و min"
        accent="#4F46E5"
        bg="#EEF2FF"
        steps={[
          tile("pencil", <Ltr accent="#4F46E5">len("Good")</Ltr>, "4 أحرف", INDIGO2, sub(beats[1], 0)),
          tile("chart_up", <Ltr accent="#059669">max(nums)</Ltr>, "أكبر قيمة = 50", GREEN, sub(beats[1], 1)),
          tile("target", <Ltr accent="#0284C7">min(nums)</Ltr>, "أصغر قيمة = 10", SKY, sub(beats[1], 2)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "plus_sign",
          title: <Ltr accent="#059669">sum([2, 5, 3]) ← 10</Ltr>,
          body: "تجمع كل العناصر الرقمية في القائمة.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        right={{
          sticker: "sparkles",
          title: <Ltr accent="#4F46E5">sorted(nums)</Ltr>,
          body: "تعيد [10, 20, 50] دون تخريب ترتيب القائمة الأصلية.",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w3.startSec}
        endSec={w3.endSec}
        left={{
          sticker: "warning",
          title: <>خطأ الورقة: <Ltr accent="#DC2626">Len / Sum</Ltr></>,
          body: "كتابة أول حرف كبير تسبب NameError فوراً في بايثون!",
          accent: "#DC2626",
          bg: "#FEE2E2",
        }}
        right={{
          sticker: "check_mark",
          title: "الصيغة الصحيحة ✓",
          body: <Ltr accent="#059669">len() · max() · min() · sum() · sorted()</Ltr>,
          accent: "#059669",
          bg: "#D1FAE5",
        }}
      />
    </>
  );
};

// =========================================================================
// SCENE 09: SETS & UNHASHABLE LIST TRAP
// =========================================================================
export const Scene09Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  const w3 = win(beats, 3, endSec);
  return (
    <>
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        headerSticker="stop_sign"
        headerTitle="3 خصائص ذهبية للمجموعة Set { }"
        accent="#D97706"
        bg="#FEF3C7"
        tiles={[
          tile("interrobang", "غير مرتبة", "لا تملك index: s[0] = خطأ", AMBER, sub(beats[0], 0)),
          tile("scissors", "تمنع التكرار", "تحذف المتكرر تلقائياً", GREEN, sub(beats[0], 1)),
          tile("locked", "عناصر ثابتة فقط", "ترفض list و dict بداخلها", ROSE, sub(beats[0], 1)),
        ]}
        footerIcon="zap"
        footerText="ليست لها سعة ثابتة وتكتب بأقواس متعرجة { }"
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "cross_mark",
          title: <>بلا فهرس: <Ltr accent="#DC2626">s[0]</Ltr></>,
          body: "لأن المجموعة غير مرتبة يطلق بايثون TypeError.",
          accent: "#DC2626",
          bg: "#FEE2E2",
        }}
        right={{
          sticker: "check_mark",
          title: <Ltr accent="#059669">len({"{1,2,5,3,2,4,3}"}) = 5</Ltr>,
          body: "يحتفظ بالـ 5 أرقام الفريدة فقط {1,2,3,4,5}.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        bottomNote="سؤال متكرر بالامتحان: len(s) يحسب العناصر بدون تكرار!"
        bottomAccent="#059669"
        bottomSticker="target"
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "check_mark",
          title: "مقبول داخل set ✓",
          body: "النصوص والأرقام والـ tuple لأنها غير قابلة للتغيير (Hashable).",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        right={{
          sticker: "police_light",
          title: "مرفوض بـ TypeError ✗",
          body: "وضع [list] داخل set يطلق: unhashable type: 'list'.",
          accent: "#DC2626",
          bg: "#FEE2E2",
        }}
      />
      <RichCodeVisualBeat
        frame={frame}
        fps={fps}
        startSec={w3.startSec}
        endSec={w3.endSec}
        title="ملاحظة دقيقة حول طباعة الأرقام الصغيرة"
        codeText={"s = {1, 2, 5, 3, 2, 4, 3};  print(s)"}
        outputTitle="التفسير"
        outputText="{1, 2, 3, 4, 5} تبدو مرتبة أحياناً، لكن المجموعة تظل غير مرتبة برمجياً"
        sticker="lightbulb"
        accent="#4F46E5"
      />
    </>
  );
};

// =========================================================================
// SCENE 10: SET METHODS, POP() CORRECTION & FROZENSET
// =========================================================================
export const Scene10Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  const w3 = win(beats, 3, endSec);
  return (
    <>
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        title="فحص وإضافة ودمج في set"
        accent="#4F46E5"
        bg="#EEF2FF"
        steps={[
          tile("magnifying_glass", <Ltr accent="#4F46E5">in · len</Ltr>, "اختبار العضوية والطول", INDIGO2, sub(beats[0], 0)),
          tile("plus_sign", <Ltr accent="#059669">add(30)</Ltr>, "إضافة عنصر واحد", GREEN, sub(beats[0], 1)),
          tile("linked_paperclips", <Ltr accent="#0284C7">union / update</Ltr>, "دمج أو تحديث بلا تكرار", SKY, sub(beats[0], 2)),
        ]}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        title="أوامر الحذف الثلاثة في المجموعات"
        accent="#DC2626"
        bg="#FEE2E2"
        steps={[
          tile("warning", <Ltr accent="#D97706">remove(20)</Ltr>, "تطلق KeyError لو العنصر مفقود", AMBER, sub(beats[1], 0)),
          tile("wastebasket", <Ltr accent="#0284C7">s.clear()</Ltr>, "تفرّغ لـ set() والمتغير يبقى", SKY, sub(beats[1], 1)),
          tile("bomb", <Ltr accent="#DC2626">del s</Ltr>, "تحذف المتغير ← NameError بعده", ROSE, sub(beats[1], 2)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "exclamation",
          title: <>تصويب <Ltr accent="#0284C7">s.pop()</Ltr></>,
          body: "المجموعة غير مرتبة؛ لذلك تحذف عنصراً عشوائياً لا آخر عنصر!",
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
        right={{
          sticker: "target",
          title: "قاعدة الامتحان",
          body: "لا تعتمد على أن pop() في set ستحذف العنصر الأخير!",
          accent: "#D97706",
          bg: "#FEF3C7",
        }}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w3.startSec}
        endSec={w3.endSec}
        left={{
          sticker: "snowflake",
          title: <Ltr accent="#0284C7">frozenset([1, 2])</Ltr>,
          body: "مجموعة مجمدة ثابتة تصلح كمفتاح للقاموس لأنها لا تتغير.",
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
        right={{
          sticker: "stop_sign",
          title: "محاولة add / remove",
          body: "تطلق فوراً AttributeError لأن دوال التعديل غير موجودة أصلاً!",
          accent: "#DC2626",
          bg: "#FEE2E2",
        }}
      />
    </>
  );
};

// =========================================================================
// SCENE 11: DICTIONARIES ANATOMY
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
          sticker: "package_box",
          title: <>الهيكل الخامس <Ltr accent="#059669">dict {"{ }"}</Ltr></>,
          body: "أقواس متعرجة مع نقطتين (:) لربط كل مفتاح بقيمته.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        right={{
          sticker: "linked_paperclips",
          title: <Ltr accent="#4F46E5">key : value</Ltr>,
          body: "بدل الفهرس الرقمي نصل للبيانات باسم المفتاح مباشرة.",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
      />
      <RichCodeVisualBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        title="كيف نحسب len(cars)؟"
        codeText={'cars = {"brand": "BMW", "year": "1964"}\nprint(len(cars))'}
        outputTitle="النتيجة"
        outputText="2 (كل زوج key:value يُحسب عنصراً واحداً)"
        sticker="bar_chart"
        accent="#059669"
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "locked",
          title: "شروط المفاتيح (Keys)",
          body: (
            <>
              فريدة لا تتكرر و <Ltr accent="#DC2626">Immutable</Ltr> مثل <Ltr accent="#DC2626">str · int · tuple · frozenset</Ltr>.
            </>
          ),
          accent: "#DC2626",
          bg: "#FEE2E2",
        }}
        right={{
          sticker: "sparkles",
          title: "حرية القيم (Values)",
          body: "تتكرر بحرية وتقبل أي نوع بيانات حتى القوائم والقواميس!",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
      />
    </>
  );
};

// =========================================================================
// SCENE 12: DICT OPS (GET, UPDATE, POP, POPITEM, IN)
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
        title="قراءة وتحديث عناصر القاموس"
        accent="#4F46E5"
        bg="#EEF2FF"
        steps={[
          tile("magnifying_glass", <Ltr accent="#4F46E5">[] · get(2)</Ltr>, "قراءة القيمة بالمفتاح", INDIGO2, sub(beats[0], 0)),
          tile("books", <Ltr accent="#0284C7">keys() · values()</Ltr>, "عرض كل المفاتيح أو القيم", SKY, sub(beats[0], 1)),
          tile("pencil", <Ltr accent="#059669">update()</Ltr>, "تعديل موجود أو إضافة جديد", GREEN, sub(beats[0], 2)),
        ]}
      />
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        headerTitle="طرق الحذف الأربع في dict"
        accent="#DC2626"
        bg="#FEE2E2"
        tiles={[
          tile("scissors", <Ltr accent="#D97706">pop(2)</Ltr>, "تحذف وتُرجع قيمة المفتاح", AMBER, sub(beats[1], 0)),
          tile("package_box", <Ltr accent="#7C3AED">popitem()</Ltr>, "تحذف وتُرجع زوجاً كاملاً", VIOLET, sub(beats[1], 1)),
          tile("wastebasket", <Ltr accent="#DC2626">clear() / del</Ltr>, "تفريغ لـ {} أو حذف نهائي", ROSE, sub(beats[1], 2)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "cross_mark",
          title: <Ltr accent="#DC2626">"one" in nums ← False</Ltr>,
          body: "المعامل in لا يبحث في القيم (Values) أبداً!",
          accent: "#DC2626",
          bg: "#FEE2E2",
        }}
        right={{
          sticker: "check_mark",
          title: <Ltr accent="#059669">1 in nums ← True</Ltr>,
          body: "قاعدة ذهبية: in يفحص المفاتيح (Keys) فقط!",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
      />
    </>
  );
};

// =========================================================================
// SCENE 13: NESTED DICTS & DICT() CONSTRUCTOR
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
          sticker: "package_box",
          title: "القاموس المتداخل (Nested)",
          body: "قاموس كبير رئيسي يضم بداخله قواميس فرعية كاملة.",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
        right={{
          sticker: "pencil",
          title: "الطريقة 1 (مباشرة)",
          body: "كتابة القواميس الفرعية مباشرة داخل {} في سطر أو عدة أسطر.",
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        title="الطريقة 2: قواميس فرعية مستقلة ثم التجميع"
        accent="#059669"
        bg="#D1FAE5"
        steps={[
          tile("package_box", <Ltr accent="#4F46E5">intnum = {"{...}"}</Ltr>, "أرقام صحيحة", INDIGO2, sub(beats[1], 0)),
          tile("package_box", <Ltr accent="#0284C7">floatnum / complexnum</Ltr>, "عشرية ومركبة", SKY, sub(beats[1], 1)),
          tile("linked_paperclips", <Ltr accent="#059669">nums = {"{...}"}</Ltr>, "تجميعها في قاموس واحد", GREEN, sub(beats[1], 2)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "magic_wand",
          title: <>الباني <Ltr accent="#7C3AED">dict()</Ltr></>,
          body: "نحذف علامتي التنصيص عن المفاتيح ونستبدل (:) بـ (=)!",
          accent: "#7C3AED",
          bg: "#EDE9FE",
        }}
        right={{
          sticker: "check_mark",
          title: "المخرج المعتاد",
          body: <Ltr accent="#059669">{"{'name': 'ahmed', 'age': '25'}"}</Ltr>,
          accent: "#059669",
          bg: "#D1FAE5",
        }}
      />
    </>
  );
};

// =========================================================================
// SCENE 14: GOLDEN 5-STRUCTURE COMPARISON
// =========================================================================
export const Scene14Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  const w2 = win(beats, 2, endSec);
  const w3 = win(beats, 3, endSec);
  return (
    <>
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        headerSticker="trophy"
        headerTitle="أهم لوحة للمقارنة في الفاينال (الفصل الخامس)"
        accent="#4F46E5"
        bg="#EEF2FF"
        tiles={[
          tile("hammer_wrench", <Ltr accent="#4F46E5">list []</Ltr>, "مرتب · قابل للتغيير", INDIGO2, sub(beats[0], 0)),
          tile("stop_sign", <Ltr accent="#059669">set / frozenset</Ltr>, "غير مرتب · بلا تكرار", GREEN, sub(beats[0], 1)),
          tile("locked", <Ltr accent="#7C3AED">dict {"{k:v}"}</Ltr>, "أزواج مفتاح : قيمة", VIOLET, sub(beats[0], 1)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "hammer_wrench",
          title: <Ltr accent="#4F46E5">list [ ] · مرن</Ltr>,
          body: "مرتب، يقبل التكرار، يُعدّل بـ [] و append و insert.",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }}
        right={{
          sticker: "locked",
          title: <Ltr accent="#0284C7">tuple ( ) · ثابت</Ltr>,
          body: "مرتب، يقبل التكرار، لكنه Immutable لا يقبل أي تعديل.",
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "zap",
          title: <Ltr accent="#059669">set {"{ }"}</Ltr>,
          body: "غير مرتب، بلا فهرس، يمنع التكرار، يرفض list، يقبل add.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        right={{
          sticker: "snowflake",
          title: <Ltr accent="#D97706">frozenset</Ltr>,
          body: "نسخة مجمدة لا تقبل الإضافة أو الحذف وتصلح كمفتاح قاموس.",
          accent: "#D97706",
          bg: "#FEF3C7",
        }}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w3.startSec}
        endSec={w3.endSec}
        left={{
          sticker: "locked",
          title: <>مفاتيح <Ltr accent="#7C3AED">dict</Ltr></>,
          body: "فريدة لا تتكرر و Immutable (نصوص، أرقام، tuple، frozenset).",
          accent: "#7C3AED",
          bg: "#EDE9FE",
        }}
        right={{
          sticker: "sparkles",
          title: <>قيم <Ltr accent="#059669">dict</Ltr></>,
          body: "مرنة جداً: تتكرر وتقبل القوائم والقواميس وقابلة للتعديل.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
      />
    </>
  );
};

// =========================================================================
// SCENE 15: RECAP & ROADMAP TO VIDEO 5
// =========================================================================
export const Scene15Beats = ({ frame, fps, beats, endSec }) => {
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
        headerSticker="gold_medal"
        headerTitle="تغطية 100% للفصل الخامس بالكامل"
        accent="#059669"
        bg="#D1FAE5"
        tiles={[
          tile("books", "الكتاب كامل", "ص 38–53 بالأمثلة", GREEN, sub(beats[0], 0)),
          tile("brain", "محاضرة د. هيثم", "قاعدة complex و set", INDIGO2, sub(beats[0], 1)),
          tile("check_mark", "سكاشن 1 و 2", "جميع التصويبات اليدوية", SKY, sub(beats[0], 1)),
        ]}
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        title="الفيديو الخامس والأخير: التطبيق البرمجي المتكامل"
        accent="#4F46E5"
        bg="#EEF2FF"
        steps={[
          tile("balance_scale", "الشروط والحلقات", <Ltr accent="#4F46E5">if · for · while</Ltr>, INDIGO2, sub(beats[1], 0)),
          tile("gear", "الدوال والشيتات", <Ltr accent="#0284C7">def · return</Ltr>, SKY, sub(beats[1], 1)),
          tile("laptop", "مشاريع GUI", <Ltr accent="#D97706">Tkinter</Ltr>, AMBER, sub(beats[1], 1)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "rocket",
          title: "جاهز للـ 14 سؤالاً؟",
          body: "أسئلة صح وخطأ، اختيار، وتتبّع أكواد دقيقة من الامتحان!",
          accent: "#7C3AED",
          bg: "#EDE9FE",
        }}
        right={{
          sticker: "alarm_clock",
          title: "عدّاد 4 ثوانٍ",
          body: "توقّع المخرج بدقة (خاصة Slicing و in و pop) قبل ظهور الحل!",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
      />
    </>
  );
};

// =========================================================================
// QUIZ INTRO & QUIZ QUESTION BOTTOM BEATS
// =========================================================================
export const Scene16QuizIntroBottomBeat = ({ frame, fps, introFrames }) => {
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
            بنك الفصل الخامس: النصوص، التحويل، <Ltr accent="#4F46E5">list · tuple · set · frozenset · dict</Ltr>
          </span>
        </div>
        <CalmBadge label="14 سؤالاً" accent="#7C3AED" bg="#EDE9FE" />
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene16QuizQuestionBottomBeat = ({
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
                ? `سؤال ${questionId}: ممتاز! ثبّت هذه القاعدة الامتحانية في ذهنك`
                : `سؤال ${questionId}: تتبع القيم خطوة بخطوة قبل انتهاء مؤقت 4 ثوانٍ`}
            </span>
          </div>
          <CalmBadge
            label={isRevealed ? "✓ تم الحل" : "اختيار / تتبع"}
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
                {isRevealed ? "تم تثبيت المعلومة بنجاح ✓" : "مراجعة سريعة للفصل الخامس · ركّز قبل الكشف"}
              </div>
              <div style={{ fontSize: 12.2, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>
                {isRevealed
                  ? "تذكّر الفرق بين الثابت Immutable والقابل للتغيير Mutable"
                  : "انتبه لفخاخ complex و list داخل set و in في القاموس و randrange"}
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
            <div style={{ fontSize: 12, fontWeight: 900, color: "#312E81" }}>النصوص والاقتطاع</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#4F46E5" }}>start ✓ · end ✗</div>
          </div>
          <div style={{ background: "#E0F2FE", border: "1.5px solid #0284C7", borderRadius: 10, padding: "7px 8px" }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: "#0369A1" }}>الهياكل الخمسة</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#0284C7" }}>list · tuple · set · dict</div>
          </div>
          <div style={{ background: "#FEF3C7", border: "1.5px solid #D97706", borderRadius: 10, padding: "7px 8px" }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: "#92400E" }}>فخاخ الفاينال</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#B45309" }}>complex · in · pop</div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};
