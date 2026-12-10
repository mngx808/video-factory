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
  RichSidePanelBeat,
  RichStepFlowBeat,
  RichStoryGridBeat,
  SurfaceCard,
  getBeatState,
} from "../lib";

// =========================================================================
// SHARED HELPERS (all timings come from sd_video3_full_cues.json)
// Beat chain rule: first beat enters at its cue (<= 0.4s), every next beat starts
// 0.18s before its enter cue, and the previous beat ends 0.12s after that enter cue.
// The last beat stays visible until (scene end - 0.15s).
// =========================================================================
const INDIGO = { col: "#4F46E5", bg: "#EEF2FF" };
const INDIGO2 = { col: "#4F46E5", bg: "#E0E7FF" };
const SKY = { col: "#0284C7", bg: "#E0F2FE" };
const GREEN = { col: "#059669", bg: "#D1FAE5" };
const AMBER = { col: "#D97706", bg: "#FEF3C7" };
const VIOLET = { col: "#7C3AED", bg: "#EDE9FE" };
const ROSE = { col: "#E11D48", bg: "#FFE4E6" };
const TEAL = { col: "#0D9488", bg: "#CCFBF1" };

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

const pill = (label, c, enterSec) => ({ label, col: c.col, bg: c.bg, enterSec });

// =========================================================================
// SCENE 01: PYTHON INTRO, USES, 6 BENEFITS, PLATFORMS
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
        headerTitle="أهلاً بكم في الفيديو الثالث · الفصلان 3 و 4"
        headerSub="مقدمة بايثون وقواعد كتابة الكود مع ملخص المحاضرتين الثالثة والخامسة"
        accent="#4F46E5"
        bg="#EEF2FF"
        tiles={[
          tile("books", "الفصل الثالث", "مقدمة بايثون ومكتباتها", INDIGO2, sub(beats[0], 0)),
          tile("laptop", "الفصل الرابع", "التشغيل وقواعد الكود", SKY, sub(beats[0], 1)),
          tile("brain", "المحاضرتان 3 و 5", "ملخصان داعمان", VIOLET, sub(beats[0], 2)),
        ]}
        footerIcon="sparkles"
        footerText="بايثون: لغة عالية المستوى ومفسّرة ومفتوحة المصدر"
      />
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        headerSticker="rocket"
        headerTitle="أين تُستخدم بايثون على نطاق واسع؟"
        headerSub="تطبيقات الشبكة والبرامج والبيانات والتعلم الآلي"
        accent="#0284C7"
        bg="#E0F2FE"
        tiles={[
          tile("laptop", "تطبيقات الشبكة", "مواقع وخوادم", SKY, sub(beats[1], 0)),
          tile("gear", "تطوير البرامج", "أدوات وتطبيقات", INDIGO2, sub(beats[1], 1)),
          tile("bar_chart", "علم البيانات", "تحليل وتصوّر", GREEN, sub(beats[1], 2)),
          tile("brain", "التعلم الآلي", "تنبؤ وتصنيف", VIOLET, sub(beats[1], 3)),
        ]}
        footerIcon="star"
        footerText="لغة واحدة تغطي مجالات عملية متعددة"
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "lightbulb",
          title: "بناء بسيط يشبه الإنجليزية",
          body: "كود سهل القراءة والفهم من أول نظرة.",
          accent: "#4F46E5",
          bg: "#E0E7FF",
        }}
        right={{
          sticker: "zap",
          title: "إنتاجية عالية بكود أقل",
          body: (
            <>
              أسطر أقل مقارنة بـ <Ltr accent="#0284C7">C++</Ltr> و <Ltr accent="#0284C7">Java</Ltr> لنفس المهمة.
            </>
          ),
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
        bottomNote="سبع فوائد رئيسية تجعل المطورين يفضلونها"
        bottomAccent="#4F46E5"
        bottomSticker="star"
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w3.startSec}
        endSec={w3.endSec}
        title="قابلة للنقل عبر أنظمة التشغيل"
        accent="#059669"
        bg="#D1FAE5"
        steps={[
          tile("laptop", <Ltr accent="#0284C7">Windows</Ltr>, <Ltr accent="#0284C7">Supported</Ltr>, SKY, sub(beats[3], 0)),
          tile("optical_disk", <Ltr accent="#4F46E5">macOS</Ltr>, <Ltr accent="#4F46E5">Supported</Ltr>, INDIGO2, sub(beats[3], 1)),
          tile("gear", <Ltr accent="#059669">Linux</Ltr>, <Ltr accent="#059669">Supported</Ltr>, GREEN, sub(beats[3], 2)),
          tile("locked", <Ltr accent="#7C3AED">Unix</Ltr>, <Ltr accent="#7C3AED">Supported</Ltr>, VIOLET, sub(beats[3], 3)),
        ]}
        bottomNote="اكتب الكود مرة واحدة ونفّذه على أي نظام"
        bottomSticker="check_mark"
      />
    </>
  );
};

// =========================================================================
// SCENE 02: WEB, AUTOMATION (8 TASKS), DATA SCIENCE VS ML
// =========================================================================
export const Scene02Beats = ({ frame, fps, beats, endSec }) => {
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
        headerSticker="target"
        headerTitle="خمسة مجالات كبرى لاستخدام بايثون"
        headerSub="من الويب والأتمتة إلى البيانات وتطوير البرامج والاختبار"
        accent="#4F46E5"
        bg="#EEF2FF"
        tiles={[
          tile("rocket", "استخدامات عملية", "تطبيقات حقيقية", INDIGO2, sub(beats[0], 0)),
          tile("target", "خمسة مجالات", "كبرى ومتنوعة", SKY, sub(beats[0], 1)),
          tile("books", "للامتحان", "احفظها بالترتيب", AMBER, sub(beats[0], 2)),
        ]}
        footerIcon="sparkles"
        footerText="الويب · الأتمتة · البيانات · تطوير البرامج · الاختبار"
      />
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        headerSticker="laptop"
        headerTitle="تطوير الويب من جانب الخادم"
        headerSub="للتفاعل مع قواعد البيانات وحماية البيانات"
        accent="#0284C7"
        bg="#E0F2FE"
        tiles={[
          tile("package_box", "قواعد البيانات", "التفاعل مع الخادم", SKY, sub(beats[1], 0)),
          tile("locked", "حماية البيانات", "أمان التطبيقات", ROSE, sub(beats[1], 1)),
        ]}
        footerIcon="check_mark"
        footerText="المجال الأول: الويب من جانب الخادم (Server-Side)"
      />
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        accent="#059669"
        bg="#D1FAE5"
        tiles={[
          tile("pencil", "إعادة تسمية", "ملفات كثيرة دفعة واحدة", INDIGO2, sub(beats[2], 0)),
          tile("package_box", "تحويل نوع ملف", "من صيغة لأخرى", SKY, sub(beats[2], 1)),
          tile("magnifying_glass", "إزالة المكرر", "الكلمات المكررة", GREEN, sub(beats[2], 2)),
          tile("megaphone", "إرسال البريد", "الإلكتروني تلقائياً", AMBER, sub(beats[2], 3)),
          tile("bar_chart", "تحليل السجلات", "ملفات الـ Logs", VIOLET, sub(beats[2], 4)),
          tile("warning", "البحث عن الأخطاء", "في ملفات متعددة", ROSE, sub(beats[2], 5)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w3.startSec}
        endSec={w3.endSec}
        left={{
          sticker: "bar_chart",
          title: <Ltr accent="#4F46E5">Data Science</Ltr>,
          body: "تنظيف البيانات وعنونتها وتصوّرها بالمخططات لاستخراج المعرفة القيّمة.",
          accent: "#4F46E5",
          bg: "#E0E7FF",
        }}
        right={{
          sticker: "brain",
          title: <Ltr accent="#059669">Machine Learning</Ltr>,
          body: "تدريب الحاسوب على البيانات لإنتاج تنبؤات وتصنيفات دقيقة.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        bottomNote="الفرق الامتحاني: علم البيانات يستخرج المعرفة والتعلم الآلي يتنبأ"
        bottomAccent="#059669"
        bottomSticker="balance_scale"
      />
    </>
  );
};

// =========================================================================
// SCENE 03: SOFTWARE DEVELOPMENT, TESTING AND CI/CD
// =========================================================================
export const Scene03Beats = ({ frame, fps, beats, endSec }) => {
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
        headerSticker="gear"
        headerTitle="المجال الرابع: تطوير البرامج"
        headerSub="من فكرة المشروع إلى تطبيق متكامل"
        accent="#4F46E5"
        bg="#EEF2FF"
        tiles={[
          tile("pencil", "تتبع الأخطاء", "وإنشاء البرامج تلقائياً", INDIGO2, sub(beats[0], 0)),
          tile("rocket", "نماذج أولية", "وإدارة المشروعات", SKY, sub(beats[0], 1)),
          tile("laptop", "واجهات وألعاب", "سطح المكتب والألعاب", GREEN, sub(beats[0], 2)),
        ]}
        footerIcon="sparkles"
        footerText="بايثون تبني برامج بسيطة ومعقدة على حد سواء"
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "magnifying_glass",
          title: "النتائج الواقعية",
          body: "ما ينتجه البرنامج فعلياً عند تشغيله.",
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
        right={{
          sticker: "target",
          title: "النتائج المتوقعة",
          body: "ما يجب أن ينتجه البرنامج حسب المتطلبات.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        bottomNote="الاختبار الناجح = تطابق الواقعي مع المتوقع"
        bottomAccent="#059669"
        bottomSticker="check_mark"
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        title={
          <>
            التكامل المستمر <Ltr accent="#0284C7">CI/CD</Ltr> عند كل تعديل جديد
          </>
        }
        accent="#0284C7"
        bg="#E0F2FE"
        steps={[
          tile("pencil", "تعديل الكود", <Ltr accent="#4F46E5">Code Change</Ltr>, INDIGO2, sub(beats[2], 0)),
          tile("magnifying_glass", "أطر الاختبار", <Ltr accent="#0284C7">Unittest / Robot</Ltr>, SKY, sub(beats[2], 1)),
          tile("gear", "تشغيل تلقائي", <Ltr accent="#D97706">Travis CI / Jenkins</Ltr>, AMBER, sub(beats[2], 2)),
          tile("check_mark", "تقرير المطابقة", <Ltr accent="#059669">Actual vs Expected</Ltr>, GREEN, sub(beats[2], 3)),
        ]}
        bottomNote="تؤتمت الاختبارات (لا تمنعها!) فور كل تعديل"
        bottomSticker="alarm_clock"
      />
    </>
  );
};

// =========================================================================
// SCENE 04: PYTHON HISTORY AND FIVE FEATURES
// =========================================================================
export const Scene04Beats = ({ frame, fps, beats, endSec }) => {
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
        headerTitle="جيدو فان روسم (Guido van Rossum) · 1989"
        headerSub="بدأت بايثون كمشروع هواية في معهد CWI بهولندا"
        accent="#4F46E5"
        bg="#EEF2FF"
        tiles={[
          tile("brain", "المبرمج الهولندي", "جيدو فان روسم", INDIGO2, sub(beats[0], 0)),
          tile("house", "معهد CWI", "هولندا · مشروع هواية", SKY, sub(beats[0], 1)),
          tile("megaphone", "اسم مستوحى", "من برنامج كوميدي لـ BBC", AMBER, sub(beats[0], 2)),
        ]}
        footerIcon="rocket"
        footerText="من مشروع هواية إلى أشهر لغة برمجة حديثة"
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        title="الإصدارات المبكرة لبايثون"
        accent="#0284C7"
        bg="#E0F2FE"
        steps={[
          tile("rocket", "1991 · v0.9.0", "أول إصدار منشور", SKY, sub(beats[1], 0)),
          tile("star", "1994 · v1.0", <Ltr accent="#4F46E5">map · filter · reduce</Ltr>, INDIGO2, sub(beats[1], 1)),
        ]}
        bottomNote="الإصدار الأول عام 1994 أضاف دوال البرمجة الوظيفية"
        bottomSticker="lightbulb"
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "hourglass",
          title: (
            <>
              <Ltr accent="#D97706">Python 2</Ltr> · عام 2000
            </>
          ),
          body: (
            <>
              دعم <Ltr accent="#D97706">Unicode</Ltr> وانتهى آخر إصدار <Ltr accent="#D97706">2.7.18</Ltr> عام 2020.
            </>
          ),
          accent: "#D97706",
          bg: "#FEF3C7",
        }}
        right={{
          sticker: "rocket",
          title: (
            <>
              <Ltr accent="#059669">Python 3</Ltr> · عام 2008
            </>
          ),
          body: (
            <>
              أحدث إصدار مستقر مذكور بالكتاب: <Ltr accent="#059669">3.13</Ltr>.
            </>
          ),
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        bottomNote="الفرق بين الجيلين يتكرر في الأسئلة"
        bottomAccent="#4F46E5"
        bottomSticker="balance_scale"
      />
      <RichSidePanelBeat
        frame={frame}
        fps={fps}
        startSec={w3.startSec}
        endSec={w3.endSec}
        sticker="star"
        secondSticker="check_mark"
        title="الصفات الخمس الأساسية لبايثون"
        accent="#4F46E5"
        bg="#EEF2FF"
        pills={[
          pill(<>1. مفسّرة (<Ltr accent="#4F46E5">Interpreted</Ltr>): تنفيذ سطراً بسطر</>, INDIGO2, sub(beats[3], 0)),
          pill("2. سهلة الاستخدام وبسيطة القراءة", SKY, sub(beats[3], 1)),
          pill("3. المسافة البادئة بدل الأقواس المتعرجة", GREEN, sub(beats[3], 2)),
          pill(<>4. ديناميكية الكتابة (<Ltr accent="#D97706">Dynamically Typed</Ltr>)</>, AMBER, sub(beats[3], 3)),
          pill(<>5. عالية المستوى وموجهة بالكائنات (<Ltr accent="#7C3AED">OOP</Ltr>)</>, VIOLET, sub(beats[3], 4)),
        ]}
      />
    </>
  );
};

// =========================================================================
// SCENE 05: SIX FAMOUS LIBRARIES
// =========================================================================
export const Scene05Beats = ({ frame, fps, beats, endSec }) => {
  const w0 = win(beats, 0, endSec);
  const w1 = win(beats, 1, endSec);
  return (
    <>
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={w0.startSec}
        endSec={w0.endSec}
        headerSticker="books"
        headerTitle="أكثر من 137,000 مكتبة خارجية"
        headerSub="تضاف إلى المكتبة القياسية الأصلية"
        accent="#4F46E5"
        bg="#EEF2FF"
        tiles={[
          tile("star", "137,000+", "مكتبة خارجية", AMBER, sub(beats[0], 0)),
          tile("package_box", "مكتبة قياسية", "مضافة من الأصل", INDIGO2, sub(beats[0], 1)),
          tile("target", "6 أساسية", "في الكتاب ومحاضرة 3", GREEN, sub(beats[0], 2)),
        ]}
        footerIcon="megaphone"
        footerText="احفظ وظيفة كل مكتبة من الست للامتحان"
      />
      <RichSidePanelBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        sticker="bar_chart"
        secondSticker="magnifying_glass"
        title="وظيفة كل مكتبة بكلمات قليلة"
        accent="#0284C7"
        bg="#E0F2FE"
        pills={[
          pill(<><Ltr accent="#4F46E5">Matplotlib</Ltr> ← رسم ثنائي وثلاثي الأبعاد</>, INDIGO2, sub(beats[1], 0)),
          pill(<><Ltr accent="#0284C7">Pandas</Ltr> ← جداول وسلاسل زمنية</>, SKY, sub(beats[1], 1)),
          pill(<><Ltr accent="#059669">NumPy</Ltr> ← مصفوفات وجبر خطي</>, GREEN, sub(beats[1], 2)),
          pill(<><Ltr accent="#D97706">Requests</Ltr> ← طلبات <Ltr accent="#D97706">HTTP</Ltr></>, AMBER, sub(beats[1], 3)),
          pill(<><Ltr accent="#7C3AED">OpenCV</Ltr> ← صور وفيديو ورؤية حاسوبية</>, VIOLET, sub(beats[1], 4)),
          pill(<><Ltr accent="#E11D48">Keras</Ltr> ← شبكات عصبونية عميقة</>, ROSE, sub(beats[1], 5)),
        ]}
      />
    </>
  );
};

// =========================================================================
// SCENE 06: FRAMEWORKS (MODULE -> PACKAGE -> FRAMEWORK)
// =========================================================================
export const Scene06Beats = ({ frame, fps, beats, endSec }) => {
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
        title="إطار العمل مجموعة من الحزم والوحدات"
        accent="#4F46E5"
        bg="#EEF2FF"
        steps={[
          tile("package_box", <><Ltr accent="#4F46E5">Module</Ltr> الوحدة</>, "مجموعة رموز مرتبطة", INDIGO2, sub(beats[0], 0)),
          tile("linked_paperclips", <><Ltr accent="#0284C7">Package</Ltr> الحزمة</>, "مجموعة وحدات", SKY, sub(beats[0], 1)),
          tile("gear", <><Ltr accent="#059669">Framework</Ltr> الإطار</>, "مجموعة حزم ووحدات", GREEN, sub(beats[0], 2)),
        ]}
        bottomNote="الوحدة ← الحزمة ← الإطار"
        bottomSticker="lightbulb"
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "house",
          title: "الإطار الشامل",
          body: (
            <>
              <Ltr accent="#4F46E5">Full-Stack</Ltr>: يضم كل ما يحتاجه تطبيق كبير.
            </>
          ),
          accent: "#4F46E5",
          bg: "#E0E7FF",
        }}
        right={{
          sticker: "zap",
          title: "الإطار الصغير",
          body: (
            <>
              <Ltr accent="#059669">Micro-Framework</Ltr>: حد أدنى مع ملحقات اختيارية.
            </>
          ),
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        bottomNote="تنقسم الأطر إلى نوعين"
        bottomAccent="#4F46E5"
        bottomSticker="balance_scale"
      />
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        accent="#4F46E5"
        bg="#EEF2FF"
        tiles={[
          tile("house", <Ltr accent="#4F46E5">Django</Ltr>, "شامل للتطبيقات الكبيرة", INDIGO2, sub(beats[2], 0)),
          tile("zap", <Ltr accent="#059669">Flask</Ltr>, "صغير ومرن", GREEN, sub(beats[2], 1)),
          tile("rocket", <Ltr accent="#D97706">TurboGears</Ltr>, "سريع بمحركات قواعد", AMBER, sub(beats[2], 2)),
        ]}
        footerIcon="target"
        footerText="لكل مشروع الإطار المناسب لحجمه"
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w3.startSec}
        endSec={w3.endSec}
        left={{
          sticker: "brain",
          title: <Ltr accent="#7C3AED">Apache MXNet</Ltr>,
          body: (
            <>
              يدعم عدة لغات ومعالجة اللغة الطبيعية <Ltr accent="#7C3AED">NLP</Ltr>.
            </>
          ),
          accent: "#7C3AED",
          bg: "#EDE9FE",
        }}
        right={{
          sticker: "rocket",
          title: <Ltr accent="#E11D48">PyTorch</Ltr>,
          body: (
            <>
              مبني على <Ltr accent="#E11D48">Torch</Ltr> للرؤية والروبوتات على <Ltr accent="#E11D48">CPU</Ltr> و <Ltr accent="#E11D48">GPU</Ltr>.
            </>
          ),
          accent: "#E11D48",
          bg: "#FFE4E6",
        }}
        bottomNote="أطر التعلم العميق في بايثون"
        bottomAccent="#7C3AED"
        bottomSticker="sparkles"
      />
    </>
  );
};

// =========================================================================
// SCENE 07: IDES, SDK, BOTO3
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
        title={
          <>
            ما هي بيئة التطوير المتكاملة <Ltr accent="#4F46E5">IDE</Ltr>؟
          </>
        }
        accent="#4F46E5"
        bg="#EEF2FF"
        steps={[
          tile("pencil", "كتابة الكود", "محرر نصوص ذكي", INDIGO2, sub(beats[0], 0)),
          tile("writing_hand", "تحريره", "تعديل سريع", SKY, sub(beats[0], 1)),
          tile("magnifying_glass", "اختباره", "تشغيل مباشر", GREEN, sub(beats[0], 2)),
          tile("check_mark", "تصحيحه", "كشف الأخطاء", AMBER, sub(beats[0], 3)),
        ]}
        bottomNote="كل أدوات البرمجة في مكان واحد"
        bottomSticker="gear"
      />
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        accent="#0284C7"
        bg="#E0F2FE"
        tiles={[
          tile("rocket", <Ltr accent="#059669">PyCharm</Ltr>, "مجانية واحترافية", GREEN, sub(beats[1], 0)),
          tile("graduation_cap", <Ltr accent="#4F46E5">IDLE</Ltr>, "مثبتة افتراضياً", INDIGO2, sub(beats[1], 1)),
          tile("magnifying_glass", <Ltr accent="#E11D48">Spyder</Ltr>, "للعلماء والمحللين", ROSE, sub(beats[1], 2)),
          tile("pencil", <Ltr accent="#0284C7">Atom</Ltr>, "محرر من GitHub", SKY, sub(beats[1], 3)),
          tile("package_box", <Ltr accent="#D97706">Anaconda</Ltr>, "مكتبات علمية جاهزة", AMBER, sub(beats[1], 4)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "gear",
          title: <Ltr accent="#7C3AED">Client</Ltr>,
          body: "واجهة برمجة منخفضة المستوى قريبة من خدمة AWS.",
          accent: "#7C3AED",
          bg: "#EDE9FE",
        }}
        right={{
          sticker: "package_box",
          title: <Ltr accent="#0D9488">Resource</Ltr>,
          body: "واجهة كائنية عالية المستوى أسهل في الاستخدام.",
          accent: "#0D9488",
          bg: "#CCFBF1",
        }}
        bottomNote={
          <>
            <Ltr accent="#7C3AED">Boto3</Ltr> هي حزمة <Ltr accent="#7C3AED">AWS SDK</Ltr> لبايثون
          </>
        }
        bottomAccent="#7C3AED"
        bottomSticker="rocket"
      />
    </>
  );
};

// =========================================================================
// SCENE 08: INSTALL, PATH, PYTHON SHELL FIRST PROGRAM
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
        title={
          <>
            تثبيت <Ltr accent="#4F46E5">Python</Ltr> على <Ltr accent="#0284C7">Windows</Ltr>
          </>
        }
        accent="#4F46E5"
        bg="#EEF2FF"
        steps={[
          tile("rocket", "التثبيت", "من الموقع الرسمي", INDIGO2, sub(beats[0], 0)),
          tile("check_mark", "Add to PATH", "تفعيل الخيار", GREEN, sub(beats[0], 1)),
          tile("warning", "إن نسيت ذلك", "أضفه يدوياً", AMBER, sub(beats[0], 2)),
          tile("gear", <Ltr accent="#0284C7">sysdm.cpl</Ltr>, "متغيرات البيئة", SKY, sub(beats[0], 3)),
        ]}
        bottomNote="خيار PATH يجعل أمر python يعمل من أي مكان"
        bottomSticker="lightbulb"
      />
      <RichSidePanelBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        sticker="laptop"
        secondSticker="check_mark"
        title="التحقق من نجاح التثبيت"
        accent="#4F46E5"
        bg="#E0E7FF"
        pills={[
          pill(<>1. اكتب <Ltr accent="#4F46E5">python --version</Ltr> في موجه الأوامر</>, INDIGO, sub(beats[1], 0)),
          pill(<>2. تفتح نافذة <Ltr accent="#0284C7">Python Shell</Ltr> بعلامة <Ltr accent="#0284C7">{">>>"}</Ltr></>, SKY, sub(beats[1], 1)),
          pill(<>3. <Ltr accent="#059669">print</Ltr> ثم <Ltr accent="#059669">Enter</Ltr> فتظهر عبارة الترحيب فوراً</>, GREEN, sub(beats[1], 2)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "check_mark",
          title: "لا فاصلة منقوطة",
          body: <>لا تحتاج <Ltr accent="#059669">;</Ltr> في نهاية السطر.</>,
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        right={{
          sticker: "warning",
          title: "المسافات بدقة",
          body: "تحسب بايثون المسافات بدقة شديدة.",
          accent: "#D97706",
          bg: "#FEF3C7",
        }}
        bottomNote="قاعدتان مهمتان يجب تذكرهما"
        bottomAccent="#D97706"
        bottomSticker="exclamation"
      />
    </>
  );
};

// =========================================================================
// SCENE 09: RUNNING .PY / .PYW FILES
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
        title="من سطر في Shell إلى ملف برنامج كامل"
        accent="#4F46E5"
        bg="#EEF2FF"
        steps={[
          tile("laptop", "سطر واحد", "في Shell التفاعلي", SKY, sub(beats[0], 0)),
          tile("package_box", "ملف كامل", "برنامج محفوظ", INDIGO2, sub(beats[0], 1)),
          tile("graduation_cap", <Ltr accent="#059669">IDLE</Ltr>, "بيئة التطوير", GREEN, sub(beats[0], 2)),
          tile("pencil", <Ltr accent="#D97706">File → New</Ltr>, "أو Ctrl+N", AMBER, sub(beats[0], 3)),
        ]}
        bottomNote="الفصل الرابع: حفظ البرنامج وتشغيله"
        bottomSticker="target"
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "check_mark",
          title: <Ltr accent="#059669">Python</Ltr>,
          body: (
            <>
              <Ltr accent="#059669">print</Ltr> مباشرة دون أقواس رئيسية أو دالة <Ltr accent="#059669">main()</Ltr>.
            </>
          ),
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        right={{
          sticker: "cross_mark",
          title: (
            <>
              <Ltr accent="#E11D48">C</Ltr> و <Ltr accent="#E11D48">Java</Ltr>
            </>
          ),
          body: "تتطلب دالة رئيسية وأقواساً معقدة قبل أي طباعة.",
          accent: "#E11D48",
          bg: "#FFE4E6",
        }}
        bottomNote="بداية أبسط للمبتدئين مع بايثون"
        bottomAccent="#059669"
        bottomSticker="thumbs_up"
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        title="حفظ الملف وتشغيله بطريقتين"
        accent="#0284C7"
        bg="#E0F2FE"
        steps={[
          tile("pencil", <Ltr accent="#4F46E5">.py</Ltr>, "امتداد عادي", INDIGO2, sub(beats[2], 0)),
          tile("writing_hand", <Ltr accent="#7C3AED">.pyw</Ltr>, "بدون نافذة أوامر", VIOLET, sub(beats[2], 1)),
          tile("rocket", <Ltr accent="#059669">F5</Ltr>, "أو قائمة Run", GREEN, sub(beats[2], 2)),
          tile("laptop", <Ltr accent="#0284C7">PowerShell</Ltr>, "python اسم الملف", SKY, sub(beats[2], 3)),
        ]}
        bottomNote="نفس الملف يعمل من IDLE ومن موجه الأوامر"
        bottomSticker="check_mark"
      />
    </>
  );
};

// =========================================================================
// SCENE 10: INTERPRETER ARCHITECTURE (FIG 4-1)
// =========================================================================
export const Scene10Beats = ({ frame, fps, beats, endSec }) => {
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
        headerSticker="gear"
        headerTitle="آلية تشغيل ملف بايثون داخل الحاسوب"
        headerSub="شكل (1-4) ص 32 ومذكرة المحاضرة الخامسة"
        accent="#4F46E5"
        bg="#EEF2FF"
        tiles={[
          tile("magnifying_glass", "شكل (1-4)", "في الكتاب ص 32", SKY, sub(beats[0], 0)),
          tile("brain", "المحاضرة 5", "ملخص آلية التشغيل", VIOLET, sub(beats[0], 1)),
          tile("target", "4 مصطلحات", "تحفظ بالترتيب", GREEN, sub(beats[0], 2)),
        ]}
        footerIcon="exclamation"
        footerText="ترتيب المصطلحات الأربعة موضع سؤال امتحاني"
      />
      <RichCodeVisualBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        title="من .py إلى .pyc"
        codeText={"Test.py   (Source Code)\n   ↓ Compiler\nTest.pyc  (Byte Code)\n   ↓ Virtual Machine\nOperating System → Output"}
        outputTitle="النتيجة"
        outputText="برنامج ينفّذه نظام التشغيل"
        sticker="laptop"
        accent="#059669"
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        title="الآلة الافتراضية تنفّذ البرنامج على أي نظام"
        accent="#059669"
        bg="#D1FAE5"
        steps={[
          tile("laptop", "ويندوز", <Ltr accent="#0284C7">Windows</Ltr>, SKY, sub(beats[2], 0)),
          tile("gear", "لينكس", <Ltr accent="#059669">Linux</Ltr>, GREEN, sub(beats[2], 1)),
          tile("optical_disk", "ماك", <Ltr accent="#4F46E5">macOS</Ltr>, INDIGO2, sub(beats[2], 2)),
        ]}
        bottomNote="Byte Code ← VM ← نظام التشغيل"
        bottomSticker="check_mark"
      />
    </>
  );
};

// =========================================================================
// SCENE 11: CODING PRINCIPLES
// =========================================================================
export const Scene11Beats = ({ frame, fps, beats, endSec }) => {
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
        headerSticker="pencil"
        headerTitle="ستة مبادئ أساسية لكتابة الكود"
        headerSub="الفصل الرابع: قواعد الكتابة الصحيحة في بايثون"
        accent="#4F46E5"
        bg="#EEF2FF"
        tiles={[
          tile("magnifying_glass", "حساسية الأحرف", <Ltr accent="#4F46E5">note ≠ Note</Ltr>, INDIGO2, sub(beats[0], 0)),
          tile("writing_hand", "التسمية", <Ltr accent="#059669">snake_case</Ltr>, GREEN, sub(beats[0], 1)),
          tile("star", "التعليقات", <Ltr accent="#D97706"># و ;</Ltr>, AMBER, sub(beats[0], 2)),
        ]}
        footerIcon="sparkles"
        footerText="كود مرتب وواضح يسهل قراءته وصيانته"
      />
      <RichSidePanelBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        sticker="pencil"
        secondSticker="check_mark"
        title="المبادئ الخمسة الأولى بإيجاز"
        accent="#4F46E5"
        bg="#EEF2FF"
        pills={[
          pill(<>1. حساسة لحالة الأحرف: <Ltr accent="#4F46E5">note ≠ Note</Ltr></>, INDIGO2, sub(beats[1], 0)),
          pill(<>2. المتغيرات: <Ltr accent="#059669">total_score</Ltr> حروف صغيرة + شرطة سفلية</>, GREEN, sub(beats[1], 1)),
          pill(<>3. الكلاسات: <Ltr accent="#0284C7">FirstPythonClass</Ltr> بحرف كبير لكل كلمة</>, SKY, sub(beats[1], 2)),
          pill(<>4. التعليقات تبدأ بـ <Ltr accent="#D97706">#</Ltr> ولا تؤثر على التنفيذ</>, AMBER, sub(beats[1], 3)),
          pill(<>5. الفاصلة المنقوطة <Ltr accent="#7C3AED">;</Ltr> تفصل عدة أوامر</>, VIOLET, sub(beats[1], 4)),
        ]}
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "check_mark",
          title: "سطر واحد",
          body: <Ltr accent="#4F46E5">x = 1; y = 2; z = 3</Ltr>,
          accent: "#4F46E5",
          bg: "#E0E7FF",
        }}
        right={{
          sticker: "target",
          title: "ثلاثة أوامر",
          body: "تُنفَّذ بالترتيب نفسه كأنها على أسطر منفصلة.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        bottomNote="نفصل بين الأوامر بفاصلة منقوطة"
        bottomAccent="#4F46E5"
        bottomSticker="lightbulb"
      />
    </>
  );
};

// =========================================================================
// SCENE 12: LINE CONTINUATION
// =========================================================================
export const Scene12Beats = ({ frame, fps, beats, endSec }) => {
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
        headerSticker="magnifying_glass"
        headerTitle="تقسيم السطر البرمجي الطويل"
        headerSub="لسهولة القراءة نوزّع الأمر الطويل على عدة أسطر"
        accent="#059669"
        bg="#D1FAE5"
        tiles={[
          tile("magnifying_glass", "سهولة القراءة", "هدف التقسيم", GREEN, sub(beats[0], 0)),
          tile("pencil", "أمر طويل", "على عدة أسطر", INDIGO2, sub(beats[0], 1)),
        ]}
        footerIcon="lightbulb"
        footerText="طريقتان للتقسيم: الشرطة المعكوسة أو الأقواس"
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "warning",
          title: "عملية حسابية",
          body: (
            <>
              نضع <Ltr accent="#D97706">\</Ltr> في نهاية كل سطر لتخبر بايثون أن الأمر مستمر.
            </>
          ),
          accent: "#D97706",
          bg: "#FEF3C7",
        }}
        right={{
          sticker: "check_mark",
          title: "بيانات داخل أقواس",
          body: (
            <>
              <Ltr accent="#059669">[ ]</Ltr> <Ltr accent="#059669">( )</Ltr> <Ltr accent="#059669">{"{ }"}</Ltr> لا تحتاج الشرطة المعكوسة.
            </>
          ),
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        bottomNote="الحسابية تحتاج \ أما الأقواس فلا"
        bottomAccent="#4F46E5"
        bottomSticker="balance_scale"
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "package_box",
          title: "قائمة الفصول الأربعة",
          body: <Ltr accent="#0284C7">['Autumn', 'Winter', ...]</Ltr>,
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
        right={{
          sticker: "check_mark",
          title: "تقسيم مباشر",
          body: "على عدة أسطر دون علامة الباك سلاش.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        bottomNote="الأقواس تُغني عن الشرطة المائلة"
        bottomAccent="#059669"
        bottomSticker="star"
      />
    </>
  );
};

// =========================================================================
// SCENE 13: IDENTIFIERS AND RESERVED KEYWORDS
// =========================================================================
export const Scene13Beats = ({ frame, fps, beats, endSec }) => {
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
        headerSticker="magnifying_glass"
        headerTitle={
          <>
            المعرّف <Ltr accent="#4F46E5">Identifier</Ltr> اسم تعطيه لأي عنصر
          </>
        }
        headerSub="متغير أو دالة أو كلاس"
        accent="#4F46E5"
        bg="#EEF2FF"
        tiles={[
          tile("brain", "متغير", "اسم يخزن قيمة", INDIGO2, sub(beats[0], 0)),
          tile("gear", "دالة", "اسم لمجموعة أوامر", GREEN, sub(beats[0], 1)),
          tile("package_box", "كلاس", "اسم لقالب كائنات", AMBER, sub(beats[0], 2)),
        ]}
        footerIcon="sparkles"
        footerText="كل اسم تختاره يجب أن يلتزم بقواعد المعرّفات"
      />
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        title="ثلاث قواعد إلزامية لاختيار المعرّف"
        accent="#4F46E5"
        bg="#EEF2FF"
        steps={[
          tile("check_mark", "1. البداية", "حرف أو شرطة سفلية", GREEN, sub(beats[1], 0)),
          tile("stop_sign", "2. ممنوعات", <Ltr accent="#E11D48">True · False · None</Ltr>, ROSE, sub(beats[1], 1)),
          tile("warning", "3. إعادة الاستخدام", "الجديد يحل محل القديم", AMBER, sub(beats[1], 2)),
        ]}
        bottomNote="اسم واضح ومقبول = كود بلا أخطاء"
        bottomSticker="lightbulb"
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        left={{
          sticker: "books",
          title: "في جدول الكتاب",
          body: (
            <>
              <Ltr accent="#D97706">print</Ltr> و <Ltr accent="#D97706">exec</Ltr> مدرجتان حسب قوائم قديمة.
            </>
          ),
          accent: "#D97706",
          bg: "#FEF3C7",
        }}
        right={{
          sticker: "check_mark",
          title: <Ltr accent="#059669">Python 3</Ltr>,
          body: "دالتان مدمجتان وليستا كلمات محجوزة.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        bottomNote="مع ذلك تجنّب استخدامهما كأسماء متغيرات"
        bottomAccent="#D97706"
        bottomSticker="warning"
      />
    </>
  );
};

// =========================================================================
// SCENE 14: FORMATTING RULES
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
        headerSticker="pencil"
        headerTitle="ثماني قواعد لتنسيق الكود"
        headerSub="الفصل الرابع ومحاضرة 5: ترتيب الكود وتنظيمه"
        accent="#4F46E5"
        bg="#EEF2FF"
        tiles={[
          tile("package_box", "البلوك", "مجموعة أوامر متسلسلة", INDIGO2, sub(beats[0], 0)),
          tile("writing_hand", "المسافة البادئة", "تفصل البلوكات المتداخلة", GREEN, sub(beats[0], 1)),
        ]}
        footerIcon="star"
        footerText="مفهومان أساسيان تقوم عليهما بقية القواعد"
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "cross_mark",
          title: <Ltr accent="#E11D48">TAB</Ltr>,
          body: "ممنوع استخدام زر التاب العشوائي.",
          accent: "#E11D48",
          bg: "#FFE4E6",
        }}
        right={{
          sticker: "check_mark",
          title: "4 مسافات",
          body: "أربع مسافات فارغة عند كل مستوى تداخل.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        bottomNote="PyCharm يحوّل التاب إلى أربع مسافات"
        bottomAccent="#4F46E5"
        bottomSticker="lightbulb"
      />
      <RichSidePanelBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        sticker="writing_hand"
        title="قواعد الفراغات والتعليقات"
        accent="#0284C7"
        bg="#E0F2FE"
        pills={[
          pill("سطر فارغ بين الكلاس ودوالّه وبين البلوكات", INDIGO2, sub(beats[2], 0)),
          pill("مسافة حول عوامل الشرط والتحكم", GREEN, sub(beats[2], 1)),
          pill(<>كل سطر في التعليقات الطويلة يبدأ بـ <Ltr accent="#D97706">#</Ltr></>, AMBER, sub(beats[2], 2)),
        ]}
      />
      <RichSidePanelBeat
        frame={frame}
        fps={fps}
        startSec={w3.startSec}
        endSec={w3.endSec}
        sticker="target"
        title="مثال الكتاب: كلاس Test"
        accent="#7C3AED"
        bg="#EDE9FE"
        pills={[
          pill(<>كود الشرط داخل <Ltr accent="#7C3AED">class Test</Ltr></>, VIOLET, sub(beats[3], 0)),
          pill("ينزاح أربع مسافات إضافية عند التداخل", TEAL, sub(beats[3], 1)),
        ]}
      />
    </>
  );
};

// =========================================================================
// SCENE 15: RECAP + NEXT VIDEO
// =========================================================================
export const Scene15Beats = ({ frame, fps, beats, endSec }) => {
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
        headerTitle="بنك أسئلة الفصل الثالث · 30 سؤالاً"
        headerSub="تتكرر أفكار أساسية أحرص على تثبيتها"
        accent="#4F46E5"
        bg="#EEF2FF"
        tiles={[
          tile("books", "30 سؤالاً", "في بنك الفصل الثالث", INDIGO2, sub(beats[0], 0)),
          tile("brain", "أفكار متكررة", "أحرص على تثبيتها", VIOLET, sub(beats[0], 1)),
          tile("target", "تثبيت", "قبل الاختبار التفاعلي", GREEN, sub(beats[0], 2)),
        ]}
        footerIcon="sparkles"
        footerText="مراجعة سريعة قبل الاختبار التفاعلي"
      />
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={w1.startSec}
        endSec={w1.endSec}
        left={{
          sticker: "check_mark",
          title: "ديناميكية الكتابة",
          body: "لا تطلب إعلان نوع المتغير مسبقاً.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        right={{
          sticker: "writing_hand",
          title: "المسافة البادئة",
          body: "تُستخدم بدلاً من الأقواس المتعرجة.",
          accent: "#4F46E5",
          bg: "#E0E7FF",
        }}
        bottomNote="فكرتان تتكرران في أسئلة الفصل"
        bottomAccent="#4F46E5"
        bottomSticker="star"
      />
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={w2.startSec}
        endSec={w2.endSec}
        accent="#0284C7"
        bg="#E0F2FE"
        tiles={[
          tile("bar_chart", <Ltr accent="#4F46E5">Matplotlib</Ltr>, "الرسوم البيانية", INDIGO2, sub(beats[2], 0)),
          tile("megaphone", <Ltr accent="#D97706">Requests</Ltr>, "طلبات الويب", AMBER, sub(beats[2], 1)),
          tile("magnifying_glass", <Ltr accent="#0284C7">Pandas</Ltr>, "الجداول والسلاسل", SKY, sub(beats[2], 2)),
          tile("gear", <Ltr accent="#059669">CI/CD</Ltr>, "تؤتمت الاختبارات", GREEN, sub(beats[2], 3)),
        ]}
        footerIcon="check_mark"
        footerText="وبيئة IDLE مثبتة افتراضياً مع بايثون"
      />
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={w3.startSec}
        endSec={w3.endSec}
        accent="#7C3AED"
        bg="#EDE9FE"
        tiles={[
          tile("rocket", "الفيديو الرابع", "القادم", VIOLET, sub(beats[3], 0)),
          tile("package_box", "الفصل الخامس", "قلب المنهج العملي", INDIGO2, sub(beats[3], 1)),
          tile("bar_chart", "المتغيرات", "وهياكل البيانات", TEAL, sub(beats[3], 2)),
        ]}
        footerIcon="target"
        footerText="ابدأ الآن بالإجابة عن أسئلة الاختبار التفاعلي"
      />
    </>
  );
};

// =========================================================================
// SCENE 16: QUIZ INTRO + QUESTION BOTTOM BEATS
// =========================================================================
export const Scene16QuizIntroBottomBeat = ({ frame, fps, introFrames = 775 }) => {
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
            <div style={{ fontSize: 12.8, fontWeight: 900, color: "#065F46" }}>تغطية شاملة للفصلين 3 و 4</div>
            <div style={{ fontSize: 11.4, fontWeight: 700, color: "#047857" }}>تاريخ · مكتبات · مفسّر · تنسيق</div>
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
                {isRevealed ? "تم تثبيت المعلومة الامتحانية بنجاح ✓" : "مراجعة سريعة للفصلين 3 و 4 · ركّز قبل الكشف"}
              </div>
              <div style={{ fontSize: 12.2, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>
                {isRevealed
                  ? "اربط هذه الإجابة بالقاعدة الذهبية في بايثون"
                  : "اقرأ العبارة بدقة وانتبه لكلمات الفخاخ (ديناميكية · المسافة البادئة · المعرّفات)"}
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
            <div style={{ fontSize: 12, fontWeight: 900, color: "#312E81" }}>المفسّر</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#4F46E5" }}>.py ← .pyc ← VM</div>
          </div>
          <div style={{ background: "#E0F2FE", border: "1.5px solid #0284C7", borderRadius: 10, padding: "7px 8px" }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: "#0369A1" }}>المكتبات الست</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#0284C7" }}>لكل مكتبة وظيفة</div>
          </div>
          <div style={{ background: "#FEF3C7", border: "1.5px solid #D97706", borderRadius: 10, padding: "7px 8px" }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: "#92400E" }}>قواعد الكود</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#B45309" }}>79 حرفاً · 4 مسافات</div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};
