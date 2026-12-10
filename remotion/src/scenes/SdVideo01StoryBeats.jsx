import React from "react";
import {
  AnimatedSticker,
  BeatLayer,
  FONT_AR,
  FONT_MONO,
  LIGHT_THEME,
  Ltr,
  RichCodeVisualBeat,
  RichCompareDemoBeat,
  RichSidePanelBeat,
  RichStepFlowBeat,
  RichStoryGridBeat,
  SurfaceCard,
  getBeatState,
  getExitMotion,
} from "../lib";

// =========================================================================
// SCENE 01 STORY BEATS (Program Definition, Strict Order, Syntax vs Semantics)
// =========================================================================

export const Scene01WelcomeBeat = ({ frame, fps, endSec = 12.78 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="graduation_cap"
    headerTitle="أهلاً بكم في الفيديو الأول · تصميم برامج الحاسب الآلي"
    headerSub="مراجعة شاملة لشعبة نظم معلومات الأعمال — الفصل الأول (ص 2–12)"
    accent="#4F46E5"
    bg="#E0E7FF"
    tiles={[
      {
        sticker: "books",
        title: "الكتاب والمحاضرة",
        sub: "مبادئ البرمجة كاملة",
        col: "#4F46E5",
        bg: "#E0E7FF",
        enterSec: 0.3,
      },
      {
        sticker: "laptop",
        title: "تطبيقات يومية",
        sub: "من الهاتف إلى البنوك",
        col: "#0284C7",
        bg: "#E0F2FE",
        enterSec: 0.48,
      },
      {
        sticker: "target",
        title: "بنك الأسئلة",
        sub: <>150 سؤالاً + <Ltr accent="#059669">Quiz</Ltr></>,
        col: "#059669",
        bg: "#D1FAE5",
        enterSec: 0.66,
      },
    ]}
    footerIcon="sparkles"
    footerText="كيف يترجم المبرمج أفكار البشر إلى تعليمات ينفذها الحاسب بدقة؟"
  />
);

export const Scene01ProgramStepsBeat = ({ frame, fps, startSec = 12.48, endSec = 22.44 }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    title="كيف يصيغ المبرمج برنامجاً جديداً لحل مشكلة؟"
    accent="#4F46E5"
    bg="#E0E7FF"
    steps={[
      { sticker: "brain", title: "1. تحديد المشكلة", sub: "فهم المهمة المطلوبة", col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec },
      { sticker: "pencil", title: "2. صياغة التعليمات", sub: "توجيه دقيق للحاسب", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 0.2 },
      { sticker: "check_mark", title: "3. تحقيق الهدف", sub: "حل مشكلة أو مهمة", col: "#059669", bg: "#D1FAE5", enterSec: startSec + 0.4 },
    ]}
    bottomNote="البرنامج = مجموعة من التعليمات الدقيقة الموجهة إلى الحاسب الآلي!"
    bottomSticker="lightbulb"
  />
);

export const Scene01StrictOrderBeat = ({ frame, fps, startSec = 22.14, endSec = 35.26 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 14, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  const langActive = frame >= Math.round(31.7 * fps);

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent={langActive ? "#0284C7" : "#4F46E5"} bg={langActive ? "#E0F2FE" : "#EEF2FF"} padding="12px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 14.2, fontWeight: 900, color: langActive ? "#0369A1" : "#312E81" }}>
            {langActive
              ? "ولكي نتخاطب مع الحاسب: نستخدم لغة البرمجة كجسر مشترك!"
              : "قاعدة التنفيذ: الحاسب ينفذ التعليمات بنفس الترتيب دون أي خروج عنه"}
          </span>
          <AnimatedSticker name={langActive ? "handshake" : "gear"} size={34} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, fontFamily: FONT_AR, textAlign: "center" }}>
          <div style={{ background: "#E0E7FF", border: "1.5px solid #4F46E5", borderRadius: 10, padding: "8px 7px" }}>
            <div style={{ fontSize: 12.8, fontWeight: 900, color: "#312E81" }}>الخطوة 1: إدخال</div>
            <div style={{ fontSize: 11.4, fontWeight: 700, color: "#4F46E5", marginTop: 2 }}>قراءة البيانات أولاً</div>
          </div>
          <div style={{ background: "#FEF3C7", border: "1.5px solid #D97706", borderRadius: 10, padding: "8px 7px" }}>
            <div style={{ fontSize: 12.8, fontWeight: 900, color: "#92400E" }}>الخطوة 2: معالجة</div>
            <div style={{ fontSize: 11.4, fontWeight: 700, color: "#B45309", marginTop: 2 }}>ترتيب صارم خطوة بخطوة</div>
          </div>
          <div style={{ background: "#D1FAE5", border: "1.5px solid #059669", borderRadius: 10, padding: "8px 7px" }}>
            <div style={{ fontSize: 12.8, fontWeight: 900, color: "#065F46" }}>الخطوة 3: نتيجة</div>
            <div style={{ fontSize: 11.4, fontWeight: 700, color: "#059669", marginTop: 2 }}>مخرجات مضمونة</div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene01SyntaxSideBeat = ({ frame, fps, startSec = 35.15, endSec = 39.72 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="pencil"
    secondSticker="magnifying_glass"
    title={<>مفهوم <Ltr accent="#4F46E5">Syntax</Ltr></>}
    accent="#4F46E5"
    bg="#E0E7FF"
    pills={[
      { label: "الأقواس وعلامات الترقيم", col: "#4F46E5", bg: "#EEF2FF", enterSec: startSec },
      { label: "يكتشفه المترجم أولاً", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 0.2 },
    ]}
  />
);

export const Scene01SyntaxVsSemanticsDemoBeat = ({ frame, fps, startSec = 34.96, endSec = 41.62 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 8 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#4F46E5" bg="#EEF2FF" padding="10px 13px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 7 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: "#312E81" }}>
            مثال تطبيقي: الفرق بين <Ltr accent="#4F46E5">Syntax</Ltr> و <Ltr accent="#059669">Semantics</Ltr>
          </span>
          <AnimatedSticker name="lightbulb" size={30} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
          <div dir="ltr" style={{ background: "#0F172A", border: "1.5px solid #4F46E5", borderRadius: 11, padding: "8px 10px" }}>
            <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11.8, fontWeight: 900, color: "#A5B4FC", marginBottom: 3 }}>
              <Ltr accent="#4F46E5" bg="#1E1B4B">Syntax</Ltr> شكل صحيح
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: "#34D399", fontWeight: 700 }}>print("BIS") ✓</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: "#FB7185", fontWeight: 700 }}>PRINT BIS ✗</div>
          </div>
          <div dir="ltr" style={{ background: "#0F172A", border: "1.5px solid #059669", borderRadius: 11, padding: "8px 10px" }}>
            <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11.8, fontWeight: 900, color: "#6EE7B7", marginBottom: 3 }}>
              <Ltr accent="#059669" bg="#064E3B">Semantics</Ltr> المعنى الفعلي
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: "#34D399", fontWeight: 700 }}>total = a + b ✓</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: "#FBBF24", fontWeight: 700 }}>total = a - b (معنى خطأ)</div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene01HumanToMachineBridgeBeat = ({ frame, fps, startSec = 41.32, endSec = 48.05 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  const steps = [
    { title: "1. يفهمها الإنسان", sub: "مفردات واضحة", col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec },
    { title: "2. يترجمها الحاسب", sub: "تعليمات دقيقة", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 0.18 },
    { title: "3. نتائج مطلوبة", sub: "تنفيذ منضبط", col: "#059669", bg: "#D1FAE5", enterSec: startSec + 0.36 },
  ];

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard bg="#D1FAE5" borderAccent="#059669" padding="7px 10px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 5 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 12.2, fontWeight: 900, color: "#065F46" }}>
            جسر التخاطب الكامل بين الإنسان والحاسب
          </span>
          <AnimatedSticker name="rocket" size={22} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 7 }}>
          {steps.map((s) => {
            const st = getBeatState(frame, fps, s.enterSec, endSec, { enterDistance: 8, exitFrames: 7 });
            if (!st.visible) return null;
            return (
              <BeatLayer key={s.title} state={st}>
                <div style={{ background: s.bg, border: `1.5px solid ${s.col}55`, borderRadius: 8, padding: "5px 7px", textAlign: "center" }}>
                  <div style={{ fontFamily: FONT_AR, fontSize: 11.4, fontWeight: 900, color: s.col, lineHeight: 1.25 }}>{s.title}</div>
                  <div style={{ fontFamily: FONT_AR, fontSize: 10.2, fontWeight: 700, color: LIGHT_THEME.textSecondary, marginTop: 1.5, lineHeight: 1.2 }}>{s.sub}</div>
                </div>
              </BeatLayer>
            );
          })}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 02 STORY BEATS (5 Classification Axes Map + Live Axis Spotlight)
// =========================================================================

export const Scene02IntroBeat = ({ frame, fps, endSec = 14.24 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="books"
    headerTitle="تعدد لغات البرمجة ومعايير التصنيف المنهجية"
    headerSub="الكتاب المقرر ص 3 + محاضرة د. إيهاب صبري"
    accent="#0284C7"
    bg="#E0F2FE"
    tiles={[
      { sticker: "pencil", title: "قواعد وصياغة", sub: "لكل لغة هويتها", col: "#4F46E5", bg: "#E0E7FF", enterSec: 0.3 },
      { sticker: "target", title: "5 محاور رئيسية", sub: "خريطة شكل (1-1)", col: "#0284C7", bg: "#E0F2FE", enterSec: 0.48 },
      { sticker: "laptop", title: "تنوع المجالات", sub: "من الآلة إلى الويب", col: "#059669", bg: "#D1FAE5", enterSec: 0.66 },
    ]}
    footerIcon="lightbulb"
    footerText="أي لغة برمجة في المنهج تُحدد هويتها عبر المحاور الخمسة التالية!"
  />
);

export const Scene02AxisSpotlightBeat = ({ frame, fps, startSec = 13.94, endSec = 39.65 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  const stage =
    frame >= Math.round(34.68 * fps)
      ? "outro"
      : frame >= Math.round(28.9 * fps)
        ? "ax5"
        : frame >= Math.round(26.22 * fps)
          ? "ax4"
          : frame >= Math.round(22.42 * fps)
            ? "ax3"
            : frame >= Math.round(18.2 * fps)
              ? "ax2"
              : "ax1";

  const cfg = {
    ax1: {
      col: "#4F46E5",
      bg: "#E0E7FF",
      sticker: "gear",
      title: "المحور 1 · مستوى الترميز: مدى قرب اللغة من لغة الآلة",
      items: [
        { k: "منخفضة", v: "الآلة والتجميع", bg: "#FFE4E6", c: "#DC2626" },
        { k: "متوسطة", v: <Ltr accent="#D97706">C</Ltr>, bg: "#FEF3C7", c: "#D97706" },
        { k: "عالية", v: <Ltr accent="#059669">Python / Java</Ltr>, bg: "#D1FAE5", c: "#059669" },
      ],
    },
    ax2: {
      col: "#0284C7",
      bg: "#E0F2FE",
      sticker: "zap",
      title: "المحور 2 · معالجة التعليمات: كيف تتحول للغة الآلة؟",
      items: [
        { k: "مترجمة", v: <Ltr accent="#4F46E5">Compiled</Ltr>, bg: "#E0E7FF", c: "#4F46E5" },
        { k: "مفسّرة", v: <Ltr accent="#0284C7">Interpreted</Ltr>, bg: "#EEF2FF", c: "#0284C7" },
        { k: "هجينة", v: <Ltr accent="#059669">Hybrid / JIT</Ltr>, bg: "#D1FAE5", c: "#059669" },
      ],
    },
    ax3: {
      col: "#059669",
      bg: "#D1FAE5",
      sticker: "package_box",
      title: "المحور 3 · أسلوب هيكلة الكود وتنظيم المتغيرات",
      items: [
        { k: "وظيفية", v: <Ltr accent="#7C3AED">Functional</Ltr>, bg: "#EDE9FE", c: "#7C3AED" },
        { k: "إجرائية", v: <Ltr accent="#0284C7">Procedural</Ltr>, bg: "#E0F2FE", c: "#0284C7" },
        { k: "كائنية", v: <Ltr accent="#059669">OOP</Ltr>, bg: "#CCFBF1", c: "#059669" },
      ],
    },
    ax4: {
      col: "#D97706",
      bg: "#FEF3C7",
      sticker: "rocket",
      title: "المحور 4 · مجالات الاستخدام والنطاق",
      items: [
        { k: "عامة الغرض", v: <Ltr accent="#059669">General Purpose</Ltr>, bg: "#D1FAE5", c: "#059669" },
        { k: "خاصة الغرض", v: <Ltr accent="#D97706">DSL (Kotlin / SQL)</Ltr>, bg: "#FFE4E6", c: "#DC2626" },
        { k: "التطبيقات", v: "ويب · ذكاء · عتاد", bg: "#E0E7FF", c: "#4F46E5" },
      ],
    },
    ax5: {
      col: "#7C3AED",
      bg: "#EDE9FE",
      sticker: "writing_hand",
      title: "المحور 5 · طريقة كتابة الأكواد: نصية أم رسومية؟",
      items: [
        { k: "نصية", v: <Ltr accent="#4F46E5">Text-based</Ltr>, bg: "#E0E7FF", c: "#4F46E5" },
        { k: "مرئية", v: <Ltr accent="#7C3AED">Scratch / Blockly</Ltr>, bg: "#E0F2FE", c: "#0284C7" },
        { k: "صناعية", v: <Ltr accent="#059669">PLC: Ladder / FBD</Ltr>, bg: "#D1FAE5", c: "#059669" },
      ],
    },
    outro: {
      col: "#4F46E5",
      bg: "#E0E7FF",
      sticker: "sparkles",
      title: "خريطة المحاور الخمسة مكتملة — نبدأ التفصيل العملي الآن!",
      items: [
        { k: "المحاور 1–2", v: "المستويات والترجمة", bg: "#E0F2FE", c: "#0284C7" },
        { k: "المحور 3", v: "الأنماط والـ OOP", bg: "#D1FAE5", c: "#059669" },
        { k: "المحاور 4–5", v: "المجال والتمثيل", bg: "#FEF3C7", c: "#D97706" },
      ],
    },
  }[stage];

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent={cfg.col} bg={cfg.bg} padding="11px 13px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.6, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{cfg.title}</span>
          <AnimatedSticker key={cfg.sticker} name={cfg.sticker} size={34} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, textAlign: "center", fontFamily: FONT_AR }}>
          {cfg.items.map((it) => (
            <div key={it.k} style={{ background: it.bg, border: `1.5px solid ${it.c}`, borderRadius: 10, padding: "8px 6px" }}>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: LIGHT_THEME.textSecondary }}>{it.k}</div>
              <div style={{ fontSize: 12.2, fontWeight: 900, color: it.c, marginTop: 3 }}>{it.v}</div>
            </div>
          ))}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 03 STORY BEATS (Axis 1: Machine, Assembly, High-Level, Mid-Level C)
// =========================================================================

export const Scene03LevelSpectrumBeat = ({ frame, fps, endSec = 6.38 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    left={{
      sticker: "gear",
      title: "قريب من العتاد والآلة",
      body: <>أصفار وآحاد (<Ltr accent="#DC2626">0 / 1</Ltr>) — أسرع للمعالج وأصعب على الإنسان.</>,
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
    right={{
      sticker: "laptop",
      title: "قريب من صياغة البشر",
      body: <>تعابير إنجليزية مثل <Ltr accent="#059669">int num = 25 + 123;</Ltr> أسهل وأوضح.</>,
      accent: "#059669",
      bg: "#D1FAE5",
    }}
    bottomNote="معيار مستوى الترميز يقيس مدى قرب اللغة من العتاد أو من لغة البشر!"
    bottomAccent="#0284C7"
    bottomSticker="balance_scale"
  />
);

export const Scene03LevelDemoBeat = ({ frame, fps, stage = "machine", startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  if (stage === "machine") {
    const isCodeExample = frame >= Math.round(19.16 * fps);
    return (
      <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
        <SurfaceCard borderAccent="#DC2626" bg="#FFE4E6" padding="12px 14px" style={{ direction: "rtl" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontFamily: FONT_AR, fontSize: 14, fontWeight: 900, color: "#991B1B" }}>
              {isCodeExample
                ? <>مثال الكتاب (ص 4): جمع <Ltr accent="#DC2626">25 + 123</Ltr> بشفرة الآلة</>
                : "اللغة الأصيلة الوحيدة التي يفهمها المعالج مباشرة"}
            </span>
            <AnimatedSticker name="gear" size={34} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          </div>
          <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, fontFamily: FONT_MONO }}>
            <div style={{ background: "#0F172A", border: "1.5px solid #DC2626", borderRadius: 10, padding: "9px 10px" }}>
              <div style={{ color: "#FCA5A5", fontSize: 11.5, fontWeight: 800 }}>Instruction 1 (Load 123)</div>
              <div style={{ color: "#38BDF8", fontSize: 14, fontWeight: 900, marginTop: 3 }}>B82301 (Hex)</div>
              <div style={{ color: "#94A3B8", fontSize: 10.5, marginTop: 2 }}>10111000 00100011 00000001</div>
            </div>
            <div style={{ background: "#0F172A", border: "1.5px solid #D97706", borderRadius: 10, padding: "9px 10px" }}>
              <div style={{ color: "#FDE68A", fontSize: 11.5, fontWeight: 800 }}>Instruction 2 (Add 25)</div>
              <div style={{ color: "#34D399", fontSize: 14, fontWeight: 900, marginTop: 3 }}>052500 (Hex)</div>
              <div style={{ color: "#94A3B8", fontSize: 10.5, marginTop: 2 }}>00000101 00100101 00000000</div>
            </div>
          </div>
          <div style={{ marginTop: 8, background: "#FEF3C7", border: "1.5px solid #D97706", borderRadius: 9, padding: "6px 10px", textAlign: "center", fontFamily: FONT_AR, fontSize: 12.5, fontWeight: 900, color: "#92400E" }}>
            سلاسل رقمية ثنائية مباشرة بلا مترجم — لكنها صعبة جداً على البشر!
          </div>
        </SurfaceCard>
      </BeatLayer>
    );
  }

  if (stage === "assembly") {
    return (
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        title="لغة التجميع Assembly: رموز مختصرة تحتاج برنامج المجمّع"
        accent="#D97706"
        bg="#FEF3C7"
        steps={[
          { sticker: "pencil", title: <Ltr accent="#D97706">MOV AX, 123</Ltr>, sub: "رموز ذات مدلول", col: "#D97706", bg: "#FEF3C7", enterSec: startSec },
          { sticker: "gear", title: <Ltr accent="#4F46E5">Assembler</Ltr>, sub: "المجمّع للترجمة", col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec + 0.2 },
          { sticker: "warning", title: "بدون حلقات جاهزة", sub: "لا إدارة ذاكرة تلقائية", col: "#DC2626", bg: "#FFE4E6", enterSec: startSec + 0.4 },
        ]}
        bottomNote="سؤال متكرر: لغة التجميع منخفضة المستوى وليست عالية!"
        bottomSticker="exclamation"
      />
    );
  }

  if (stage === "high") {
    return (
      <RichCodeVisualBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        title="المستوى العالي: Python / Java / C++ — صياغة قريبة من الإنجليزية"
        codeText={"// نفس مثال جمع 25 + 123 بوضوح تام:\nint num = 25 + 123;\nif (num > 100) { process(num); }  // شروط وحلقات وإجرائيات"}
        outputTitle="المزايا"
        outputText="حلقات وشروط جاهزة + إجرائيات + إدارة تلقائية للذاكرة!"
        sticker="sparkles"
        accent="#059669"
      />
    );
  }

  return (
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      left={{
        sticker: "books",
        title: "هياكل اللغات العالية",
        body: "إجرائيات وحلقات وشروط منظمة تسهّل بناء الأنظمة.",
        accent: "#4F46E5",
        bg: "#E0E7FF",
      }}
      right={{
        sticker: "gear",
        title: "تحكم مباشر بالعتاد",
        body: <>إدارة الذاكرة والمؤشرات (<Ltr accent="#0284C7">Pointers</Ltr>) والتعامل مع العتاد الصلب.</>,
        accent: "#0284C7",
        bg: "#E0F2FE",
      }}
      bottomNote="لغة C متوسطة المستوى لأنها تجمع القوتين معاً!"
      bottomAccent="#4F46E5"
      bottomSticker="balance_scale"
    />
  );
};

// =========================================================================
// SCENE 04 STORY BEATS (Compiled vs Interpreted Execution Models)
// =========================================================================

export const Scene04IntroBeat = ({ frame, fps, endSec = 6.68 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    left={{
      sticker: "gear",
      title: <>المترجم (<Ltr accent="#4F46E5">Compiler</Ltr>)</>,
      body: "يمسح الكود كاملاً ويحسّنه وينتج ملفاً تنفيذياً قبل التشغيل.",
      accent: "#4F46E5",
      bg: "#E0E7FF",
    }}
    right={{
      sticker: "zap",
      title: <>المفسّر (<Ltr accent="#0284C7">Interpreter</Ltr>)</>,
      body: "يقرأ الكود وينفذه سطراً بسطر مثل المترجم الشفهي الفوري.",
      accent: "#0284C7",
      bg: "#E0F2FE",
    }}
    bottomNote="المحور الثاني: تصنيف اللغات عالية المستوى حسب طريقة تحويل الكود للآلة"
    bottomAccent="#059669"
    bottomSticker="target"
  />
);

export const Scene04CompilerSideBeat = ({ frame, fps, startSec = 6.56, endSec = 36.82 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="gear"
    secondSticker="check_mark"
    title={<>خصائص <Ltr accent="#4F46E5">Compiler</Ltr></>}
    accent="#4F46E5"
    bg="#E0E7FF"
    pills={[
      { label: "يمسح الكود كاملاً", col: "#4F46E5", bg: "#EEF2FF", enterSec: startSec },
      { label: <>ملف تنفيذي <Ltr accent="#059669">Hello.exe</Ltr></>, col: "#059669", bg: "#D1FAE5", enterSec: startSec + 8.0 },
      { label: "لا يعمل عند وجود خطأ نحو", col: "#DC2626", bg: "#FFE4E6", enterSec: startSec + 20.5 },
    ]}
  />
);

export const Scene04ExecutionVisualBeat = ({ frame, fps, stage = "compiled_langs", startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  if (stage === "compiled_langs") {
    return (
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        headerSticker="laptop"
        headerTitle="أمثلة اللغات المترجمة (Compiled Languages)"
        accent="#4F46E5"
        bg="#E0E7FF"
        tiles={[
          { sticker: "gear", title: <Ltr accent="#4F46E5">C / C++</Ltr>, sub: "الأنظمة والألعاب", col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec },
          { sticker: "rocket", title: <Ltr accent="#0284C7">Go / Swift</Ltr>, sub: "السحابة و iOS", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 0.2 },
          { sticker: "books", title: <Ltr accent="#059669">Fortran / COBOL</Ltr>, sub: "العلمية والمالية", col: "#059669", bg: "#D1FAE5", enterSec: startSec + 0.4 },
        ]}
      />
    );
  }

  if (stage === "compiler_pipe") {
    return (
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        title="آلية عمل المترجم Compiler وإنتاج الملف التنفيذي"
        accent="#4F46E5"
        bg="#E0E7FF"
        steps={[
          { sticker: "magnifying_glass", title: "1. مسح وتحليل", sub: "فحص الملف كاملاً", col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec },
          { sticker: "gear", title: "2. لغة وسطية + تحسين", sub: "Optimization", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 0.25 },
          { sticker: "rocket", title: <Ltr accent="#059669">Hello.exe</Ltr>, sub: "تنفيذ فائق السرعة", col: "#059669", bg: "#D1FAE5", enterSec: startSec + 0.5 },
        ]}
        bottomNote="يلتقط أخطاء الصياغة مسبقاً — ولا يشتغل البرنامج إذا بقي خطأ واحد!"
        bottomSticker="warning"
      />
    );
  }

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#0284C7" bg="#E0F2FE" padding="10px 13px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 7 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.6, fontWeight: 900, color: "#0369A1" }}>
            المفسّر (<Ltr accent="#0284C7">Interpreter</Ltr>): تنفيذ فوري سطراً بسطر كالمترجم الشفهي
          </span>
          <AnimatedSticker name="zap" size={30} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, textAlign: "center", fontFamily: FONT_AR }}>
          <div style={{ background: "#D1FAE5", border: "1.5px solid #059669", borderRadius: 10, padding: "7px 6px" }}>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 900, color: "#065F46" }}>Line 1 ✓</div>
            <div style={{ fontSize: 11.2, fontWeight: 800, color: "#059669", marginTop: 2 }}>يبدأ التشغيل أسرع</div>
          </div>
          <div style={{ background: "#E0E7FF", border: "1.5px solid #4F46E5", borderRadius: 10, padding: "7px 6px" }}>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 900, color: "#312E81" }}>Line 2 ✓</div>
            <div style={{ fontSize: 11.2, fontWeight: 800, color: "#4F46E5", marginTop: 2 }}>تسهُل عملية التعديل</div>
          </div>
          <div style={{ background: "#FFE4E6", border: "1.5px solid #DC2626", borderRadius: 10, padding: "7px 6px" }}>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 900, color: "#991B1B" }}>Line 3 ✗ Stop!</div>
            <div style={{ fontSize: 11.2, fontWeight: 800, color: "#DC2626", marginTop: 2 }}>يتوقف عند أول خطأ</div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 05 STORY BEATS (Hybrid JIT + Runtime Concept)
// =========================================================================

export const Scene05HybridIntroBeat = ({ frame, fps, endSec = 5.1 }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    title="النوع الثالث: اللغات الهجينة تجمع مزايا المترجمة والمفسّرة"
    accent="#0284C7"
    bg="#E0F2FE"
    steps={[
      { sticker: "gear", title: "سرعة المترجم", sub: "ترجمة لـ Bytecode", col: "#4F46E5", bg: "#E0E7FF", enterSec: 0.3 },
      { sticker: "zap", title: "مرونة المفسّر", sub: <>تحسين <Ltr accent="#D97706">JIT</Ltr> فوري</>, col: "#D97706", bg: "#FEF3C7", enterSec: 0.48 },
      { sticker: "check_mark", title: "أخطاء أقل", sub: "توازن في الأداء", col: "#059669", bg: "#D1FAE5", enterSec: 0.66 },
    ]}
    bottomNote="أشهر الأمثلة: Java · C# · F# · Visual Basic · Erlang"
    bottomSticker="laptop"
  />
);

export const Scene05HybridLangsBeat = ({ frame, fps, startSec = 4.8, endSec = 11.76 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    headerSticker="laptop"
    headerTitle="أشهر اللغات الهجينة في المنهج والامتحان"
    accent="#4F46E5"
    bg="#E0E7FF"
    tiles={[
      { sticker: "fire", title: <Ltr accent="#4F46E5">Java</Ltr>, sub: "نموذج Bytecode الأشهر", col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec },
      { sticker: "zap", title: <Ltr accent="#0284C7">C# · F# · VB</Ltr>, sub: "بيئة .NET الهجينة", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 0.2 },
      { sticker: "sparkles", title: <Ltr accent="#059669">Erlang</Ltr>, sub: "الأنظمة المتزامنة", col: "#059669", bg: "#D1FAE5", enterSec: startSec + 0.4 },
    ]}
    footerIcon="target"
    footerText="تعمل في مرحلتين: ترجمة أولية إلى Bytecode ثم تشغيل عبر JIT!"
  />
);

export const Scene05JitPipelineBeat = ({ frame, fps, startSec = 11.46, endSec = 26.3 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    left={{
      sticker: "package_box",
      title: <>1. لغة وسيطة (<Ltr accent="#0284C7">Bytecode</Ltr>)</>,
      body: "تترجم الشفرة أولاً إلى لغة وسيطة مستقلة عن نوع المعالج.",
      accent: "#0284C7",
      bg: "#E0F2FE",
    }}
    right={{
      sticker: "zap",
      title: <>2. المفسّر الفوري (<Ltr accent="#D97706">JIT</Ltr>)</>,
      body: <>يحسّن الكود بناءً على المعالج المستهدف (<Ltr accent="#059669">CPU</Ltr>) بسرعة وأخطاء أقل!</>,
      accent: "#D97706",
      bg: "#FEF3C7",
    }}
    bottomNote="مثال Java: كود المصدر ← Bytecode ← JIT Compiler ← المعالج"
    bottomAccent="#059669"
    bottomSticker="rocket"
  />
);

export const Scene05RuntimeDefinitionBeat = ({ frame, fps, startSec = 26.0, endSec = 35.14 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    headerSticker="alarm_clock"
    headerTitle={<>مفهوم امتحاني حاسم: زمن التنفيذ (<Ltr accent="#4F46E5">Runtime</Ltr>)</>}
    headerSub="الزمن الحقيقي لتنفيذ التعليمات البرمجية فعلياً على الحاسب الآلي"
    accent="#4F46E5"
    bg="#E0E7FF"
    tiles={[
      { sticker: "gear", title: "Compile Time", sub: "وقت الترجمة والتنقيح", col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec },
      { sticker: "rocket", title: "Runtime", sub: "وقت التنفيذ الفعلي", col: "#059669", bg: "#D1FAE5", enterSec: startSec + 0.2 },
    ]}
    footerIcon="lightbulb"
    footerText="قارن بدقة: متى يبدأ Runtime في المترجمة مقابل المفسّرة؟"
  />
);

export const Scene05CompiledRuntimeSideBeat = ({ frame, fps, startSec = 35.02, endSec = 44.1 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="check_mark"
    title={<>ميزة <Ltr accent="#059669">Compiled</Ltr></>}
    accent="#059669"
    bg="#D1FAE5"
    pills={[
      { label: "تنقيح كامل قبل التشغيل", col: "#059669", bg: "#CCFBF1", enterSec: startSec },
      { label: "أخطاء تشغيل أقل!", col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec + 0.3 },
    ]}
  />
);

export const Scene05RuntimeTimelineBeat = ({ frame, fps, stage = "compiled", startSec, endSec }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    left={{
      sticker: "check_mark",
      title: <>المترجمة (<Ltr accent="#059669">Compiled</Ltr>)</>,
      body: "ينتهي التنقيح والترجمة أولاً، ثم يبدأ Runtime ← أخطاء تشغيل أقل!",
      accent: "#059669",
      bg: stage === "compiled" ? "#D1FAE5" : "#CCFBF1",
    }}
    right={{
      sticker: "hourglass",
      title: <>المفسّرة (<Ltr accent="#D97706">Interpreted</Ltr>)</>,
      body: "زمن التنفيذ = نفس زمن قراءة وتفسير الكود سطراً بسطر.",
      accent: "#D97706",
      bg: stage === "interpreted" ? "#FEF3C7" : "#EDE9FE",
    }}
  />
);

// =========================================================================
// SCENE 06 STORY BEATS (Functional vs Procedural Programming)
// =========================================================================

export const Scene06ParadigmIntroBeat = ({ frame, fps, endSec = 4.96 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    left={{
      sticker: "sparkles",
      title: <>الوظيفية (<Ltr accent="#7C3AED">Functional</Ltr>)</>,
      body: <>تعتمد على الدوال التعاودية <Ltr accent="#7C3AED">Recursion</Ltr> دون حلقات تقليدية.</>,
      accent: "#7C3AED",
      bg: "#EDE9FE",
    }}
    right={{
      sticker: "gear",
      title: <>الإجرائية (<Ltr accent="#0284C7">Procedural</Ltr>)</>,
      body: "إجرائيات تُستدعى بأي موضع مع التسلسل والحلقات والشروط.",
      accent: "#0284C7",
      bg: "#E0F2FE",
    }}
    bottomNote="المحور الثالث: أسلوب هيكلة الكود وتنظيم المتغيرات والإجرائيات"
    bottomAccent="#059669"
    bottomSticker="target"
  />
);

export const Scene06FunctionalSideBeat = ({ frame, fps, startSec = 4.84, endSec = 28.86 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="sparkles"
    secondSticker="rocket"
    title={<>مزايا <Ltr accent="#7C3AED">Functional</Ltr></>}
    accent="#7C3AED"
    bg="#EDE9FE"
    pills={[
      { label: "دوال تقبل وسطاء وتعيد قيماً", col: "#7C3AED", bg: "#E0E7FF", enterSec: startSec },
      { label: <>تعتمد على <Ltr accent="#0284C7">Recursion</Ltr></>, col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 6.0 },
      { label: "تتفوق في البرمجة المتوازية", col: "#059669", bg: "#D1FAE5", enterSec: startSec + 14.0 },
    ]}
  />
);

export const Scene06RecursionVisualBeat = ({ frame, fps, startSec = 4.66, endSec = 7.6 }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    title="كيف تعمل البرمجة الوظيفية دون حلقات تقليدية؟"
    accent="#7C3AED"
    bg="#EDE9FE"
    steps={[
      { sticker: "pencil", title: "وسطاء (Args)", sub: "مدخلات نقية", col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec },
      { sticker: "gear", title: "دالة تعاودية", sub: "Recursion ↻", col: "#7C3AED", bg: "#EDE9FE", enterSec: startSec + 0.25 },
      { sticker: "check_mark", title: "قيمة عائدة", sub: "بلا ثغرات تقريباً", col: "#059669", bg: "#D1FAE5", enterSec: startSec + 0.5 },
    ]}
  />
);

export const Scene06BottomComparisonBeat = ({ frame, fps, stage = "functional", startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  const isFunc = stage === "functional";

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent={isFunc ? "#7C3AED" : "#0284C7"} bg={isFunc ? "#EDE9FE" : "#E0F2FE"} padding="10px 13px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 7 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.6, fontWeight: 900, color: isFunc ? "#5B21B6" : "#0369A1" }}>
            {isFunc
              ? <>هيكلة الوظيفية (<Ltr accent="#7C3AED">F# · Haskell · Erlang · Elixir · Common Lisp</Ltr>)</>
              : <>هيكلة الإجرائية (<Ltr accent="#0284C7">C · Pascal · Fortran · BASIC</Ltr>)</>}
          </span>
          <AnimatedSticker name={isFunc ? "sparkles" : "gear"} size={30} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, textAlign: "center", fontFamily: FONT_AR }}>
          {isFunc ? (
            <>
              <div style={{ background: "#E0E7FF", border: "1.5px solid #4F46E5", borderRadius: 10, padding: "7px 6px" }}>
                <div style={{ fontSize: 12, fontWeight: 900, color: "#312E81" }}>✗ لا حلقات تقليدية</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#4F46E5" }}>دوال تعاودية بدلاً منها</div>
              </div>
              <div style={{ background: "#D1FAE5", border: "1.5px solid #059669", borderRadius: 10, padding: "7px 6px" }}>
                <div style={{ fontSize: 12, fontWeight: 900, color: "#065F46" }}>✓ تكاد تخلو من الثغرات</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#059669" }}>بيانات غير متبدلة</div>
              </div>
              <div style={{ background: "#E0F2FE", border: "1.5px solid #0284C7", borderRadius: 10, padding: "7px 6px" }}>
                <div style={{ fontSize: 12, fontWeight: 900, color: "#0369A1" }}>⚡ البرمجة المتوازية</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#0284C7" }}>تفوق في تعدد الأنوية</div>
              </div>
            </>
          ) : (
            <>
              <div style={{ background: "#E0E7FF", border: "1.5px solid #4F46E5", borderRadius: 10, padding: "7px 6px" }}>
                <div style={{ fontSize: 12, fontWeight: 900, color: "#312E81" }}>1. التسلسل Sequence</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#4F46E5" }}>تنفيذ منظم متتابع</div>
              </div>
              <div style={{ background: "#FEF3C7", border: "1.5px solid #D97706", borderRadius: 10, padding: "7px 6px" }}>
                <div style={{ fontSize: 12, fontWeight: 900, color: "#92400E" }}>2. الحلقات والشروط</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#D97706" }}>سماح كامل بالتحكم</div>
              </div>
              <div style={{ background: "#D1FAE5", border: "1.5px solid #059669", borderRadius: 10, padding: "7px 6px" }}>
                <div style={{ fontSize: 12, fontWeight: 900, color: "#065F46" }}>3. استدعاء بأي موضع</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#059669" }}>تقسيم المهام لإجرائيات</div>
              </div>
            </>
          )}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 07 STORY BEATS (OOP: Encapsulation, Inheritance, Polymorphism)
// =========================================================================

export const Scene07OopLanguagesBeat = ({ frame, fps, endSec = 13.88 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="package_box"
    headerTitle={<>النمط الثالث: البرمجة كائنية التوجه (<Ltr accent="#4F46E5">OOP</Ltr>)</>}
    headerSub="النمط المنتشر بقوة في تطوير الأنظمة الحديثة والتطبيقات الكبرى"
    accent="#4F46E5"
    bg="#E0E7FF"
    tiles={[
      { sticker: "laptop", title: <Ltr accent="#4F46E5">Python · Java</Ltr>, sub: "الويب والمؤسسات", col: "#4F46E5", bg: "#E0E7FF", enterSec: 0.3 },
      { sticker: "gear", title: <Ltr accent="#0284C7">C++ · C#</Ltr>, sub: "الأنظمة والألعاب", col: "#0284C7", bg: "#E0F2FE", enterSec: 0.46 },
      { sticker: "rocket", title: <Ltr accent="#059669">Ruby · Swift</Ltr>, sub: "تطبيقات حديثة", col: "#059669", bg: "#D1FAE5", enterSec: 0.62 },
    ]}
    footerIcon="sparkles"
    footerText="الفكرة الأساسية: كل شيء في الطبيعة كائن مستقل له صفات ووظائف!"
  />
);

export const Scene07EncapsulationBeat = ({ frame, fps, startSec = 13.58, endSec = 31.1 }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    title="تغليف الكائن (Encapsulation): جمع الصفات والعمليات في وحدة مستقلة"
    accent="#4F46E5"
    bg="#E0E7FF"
    steps={[
      { sticker: "books", title: "المتغيرات والثوابت", sub: "صفات الكائن", col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec },
      { sticker: "gear", title: "العمليات والدوال", sub: "وظائف الكائن", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 0.25 },
      { sticker: "package_box", title: "وحدة كائن قابلة لإعادة الاستخدام", sub: "Object Capsule", col: "#059669", bg: "#D1FAE5", enterSec: startSec + 0.5 },
    ]}
    bottomNote="الكائن يجمع الصفات والوظائف معاً لسهولة إعادة الاستخدام في الأنظمة الكبيرة!"
    bottomSticker="check_mark"
  />
);

export const Scene07InheritanceSideBeat = ({ frame, fps, startSec = 30.98, endSec = 44.16 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="linked_paperclips"
    title={<>مفهوم <Ltr accent="#4F46E5">Inheritance</Ltr></>}
    accent="#4F46E5"
    bg="#E0E7FF"
    pills={[
      { label: "أب: مركبات (محرك + هيكل)", col: "#4F46E5", bg: "#EEF2FF", enterSec: startSec },
      { label: "أبناء: سيارة + زورق", col: "#059669", bg: "#D1FAE5", enterSec: startSec + 0.35 },
    ]}
  />
);

export const Scene07OopVisualDemoBeat = ({ frame, fps, stage = "inheritance", startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  const isInh = stage === "inheritance";

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent={isInh ? "#4F46E5" : "#059669"} bg={isInh ? "#E0E7FF" : "#D1FAE5"} padding="10px 13px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 7 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.6, fontWeight: 900, color: isInh ? "#312E81" : "#065F46" }}>
            {isInh
              ? <>مثال الوراثة (<Ltr accent="#4F46E5">Inheritance</Ltr>): كائن الأب «مركبات» يورّث صفاته للأبناء</>
              : <>مثال تعدد الأشكال (<Ltr accent="#059669">Polymorphism</Ltr>): نفس الدالة «التحرك()» بتطبيق مختلف</>}
          </span>
          <AnimatedSticker name={isInh ? "linked_paperclips" : "sparkles"} size={30} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isInh ? "repeat(3, 1fr)" : "1fr 1fr", gap: 8, textAlign: "center", fontFamily: FONT_AR }}>
          {isInh ? (
            <>
              <div style={{ background: "#FEF3C7", border: "1.5px solid #D97706", borderRadius: 10, padding: "7px 6px" }}>
                <div style={{ fontSize: 12.2, fontWeight: 900, color: "#92400E" }}>الأب: مركبات</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#B45309" }}>المحرك + الهيكل</div>
              </div>
              <div style={{ background: "#E0F2FE", border: "1.5px solid #0284C7", borderRadius: 10, padding: "7px 6px" }}>
                <div style={{ fontSize: 12.2, fontWeight: 900, color: "#0369A1" }}>الابن: سيارة 🚗</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#0284C7" }}>ترث + عجلات خاصة</div>
              </div>
              <div style={{ background: "#D1FAE5", border: "1.5px solid #059669", borderRadius: 10, padding: "7px 6px" }}>
                <div style={{ fontSize: 12.2, fontWeight: 900, color: "#065F46" }}>الابن: زورق ⛵</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#059669" }}>يرث + شراع خاص</div>
              </div>
            </>
          ) : (
            <>
              <div style={{ background: "#E0E7FF", border: "1.5px solid #4F46E5", borderRadius: 10, padding: "7px 8px" }}>
                <div style={{ fontSize: 12.4, fontWeight: 900, color: "#312E81" }}>القط 🐈 ← التحرك()</div>
                <div style={{ fontSize: 11.4, fontWeight: 700, color: "#4F46E5" }}>يمشي على اليابسة</div>
              </div>
              <div style={{ background: "#E0F2FE", border: "1.5px solid #0284C7", borderRadius: 10, padding: "7px 8px" }}>
                <div style={{ fontSize: 12.4, fontWeight: 900, color: "#0369A1" }}>السمكة 🐟 ← التحرك()</div>
                <div style={{ fontSize: 11.4, fontWeight: 700, color: "#0284C7" }}>تسبح في الماء</div>
              </div>
            </>
          )}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 08 STORY BEATS (Domain Scope + Hardware Boards + Visual Blocks)
// =========================================================================

export const Scene08Axes45IntroBeat = ({ frame, fps, endSec = 5.98 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    left={{
      sticker: "rocket",
      title: "محور 4: مجال الاستخدام",
      body: <>عامة الغرض (<Ltr accent="#059669">General</Ltr>) مقابل خاصة الغرض (<Ltr accent="#D97706">DSL</Ltr>).</>,
      accent: "#059669",
      bg: "#D1FAE5",
    }}
    right={{
      sticker: "writing_hand",
      title: "محور 5: طريقة كتابة الأكواد",
      body: <>نصوص برمجية (<Ltr accent="#4F46E5">Text</Ltr>) مقابل كتل رسومية (<Ltr accent="#7C3AED">Visual</Ltr>).</>,
      accent: "#7C3AED",
      bg: "#EDE9FE",
    }}
    bottomNote="المحوران الرابع والخامس من كتاب تصميم البرامج (ص 9–10)"
    bottomAccent="#0284C7"
    bottomSticker="books"
  />
);

export const Scene08GeneralSideBeat = ({ frame, fps, startSec = 5.86, endSec = 22.68 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="gear"
    secondSticker="rocket"
    title="اللوحات الإلكترونية"
    accent="#059669"
    bg="#D1FAE5"
    pills={[
      { label: <><Ltr accent="#0284C7">Arduino</Ltr>: C / C++ / Java</>, col: "#0284C7", bg: "#E0F2FE", enterSec: startSec },
      { label: <><Ltr accent="#059669">Raspberry Pi</Ltr>: Python</>, col: "#059669", bg: "#CCFBF1", enterSec: startSec + 8.0 },
    ]}
  />
);

export const Scene08HardwareDomainsBeat = ({ frame, fps, startSec = 5.68, endSec = 22.72 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    headerSticker="laptop"
    headerTitle="تطبيقات اللغات عامة الغرض (الويب · الذكاء · الروبوتات · اللوحات)"
    accent="#059669"
    bg="#D1FAE5"
    tiles={[
      { sticker: "rocket", title: "الويب والذكاء", sub: <Ltr accent="#4F46E5">Python · Java · Ruby</Ltr>, col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec },
      { sticker: "gear", title: <Ltr accent="#0284C7">Arduino</Ltr>, sub: <Ltr accent="#0284C7">C · C++ · Java</Ltr>, col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 0.3 },
      { sticker: "optical_disk", title: <Ltr accent="#059669">Raspberry Pi</Ltr>, sub: <Ltr accent="#059669">Python · Scratch</Ltr>, col: "#059669", bg: "#D1FAE5", enterSec: startSec + 0.6 },
    ]}
    footerIcon="target"
    footerText="سؤال امتحاني ثابت: تمييز لغات Arduino عن Raspberry Pi!"
  />
);

export const Scene08DslDomainsBeat = ({ frame, fps, startSec = 22.42, endSec = 39.9 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    headerSticker="target"
    headerTitle={<>لغات خاصة الغرض (<Ltr accent="#D97706">DSL</Ltr>): مصممة لنظام أو مهمة محددة بكفاءة أعلى</>}
    accent="#D97706"
    bg="#FEF3C7"
    tiles={[
      { sticker: "laptop", title: "الهواتف", sub: <Ltr accent="#059669">Kotlin / Swift / Obj-C</Ltr>, col: "#059669", bg: "#D1FAE5", enterSec: startSec },
      { sticker: "house", title: "خادم الويب", sub: <Ltr accent="#4F46E5">PHP / ASP.Net</Ltr>, col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec + 0.3 },
      { sticker: "bar_chart", title: "القواعد والعتاد", sub: <Ltr accent="#D97706">SQL / Verilog</Ltr>, col: "#D97706", bg: "#FEF3C7", enterSec: startSec + 0.6 },
    ]}
    footerIcon="check_mark"
    footerText="كل لغة DSL تركز على مجالها فتنجزه بكفاءة فائقة!"
  />
);

export const Scene08VisualBlocksBeat = ({ frame, fps, startSec = 39.6, endSec = 59.0 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    left={{
      sticker: "package_box",
      title: <>كتل مرئية (<Ltr accent="#7C3AED">Scratch · Blockly · Alice</Ltr>)</>,
      body: "سحب وإفلات وربط الكتل كالمكعبات لبناء منطق البرنامج بلا أخطاء إملائية.",
      accent: "#7C3AED",
      bg: "#EDE9FE",
    }}
    right={{
      sticker: "gear",
      title: <>متحكمات صناعية (<Ltr accent="#0284C7">PLC</Ltr>)</>,
      body: <>لغتا <Ltr accent="#0284C7">Ladder</Ltr> و <Ltr accent="#0284C7">FBD</Ltr> لبرمجة المتحكمات المنطقية القابلة للبرمجة.</>,
      accent: "#0284C7",
      bg: "#E0F2FE",
    }}
  />
);

// =========================================================================
// SCENE 09 STORY BEATS (Stages 1-3: Car Budget, Milk Algorithm, Flowchart)
// =========================================================================

export const Scene09PlanningIntroBeat = ({ frame, fps, endSec = 6.54 }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    title="6 مراحل مرتبة لبناء برنامج صحيح — التفكير المنطقي يسبق الكود!"
    accent="#059669"
    bg="#D1FAE5"
    steps={[
      { sticker: "magnifying_glass", title: "1. تحليل المشكلة", sub: "المعطيات والهدف", col: "#4F46E5", bg: "#E0E7FF", enterSec: 0.3 },
      { sticker: "brain", title: "2. الخوارزمية", sub: "خطة الحل المرتبة", col: "#059669", bg: "#D1FAE5", enterSec: 0.48 },
      { sticker: "bar_chart", title: "3. مخطط الانسياب", sub: "Flowchart بصري", col: "#0284C7", bg: "#E0F2FE", enterSec: 0.66 },
    ]}
    bottomNote="لا تكتب سطر كود واحداً قبل إتمام مراحل التخطيط الثلاث الأولى!"
    bottomSticker="warning"
  />
);

export const Scene09StageExampleBeat = ({ frame, fps, stage = "car", startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  if (stage === "car") {
    return (
      <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
        <SurfaceCard borderAccent="#4F46E5" bg="#E0E7FF" padding="11px 14px" style={{ direction: "rtl" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontFamily: FONT_AR, fontSize: 13.8, fontWeight: 900, color: "#312E81" }}>
              مثال الكتاب للمرحلة 1 (تحديد المشكلة): حساب عجز شراء سيارة
            </span>
            <AnimatedSticker name="coin" size={34} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 9, textAlign: "center", fontFamily: FONT_AR }}>
            <div style={{ background: "#E0F2FE", border: "1.5px solid #0284C7", borderRadius: 10, padding: "8px 6px" }}>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: "#0369A1" }}>المعطيات (المتاح)</div>
              <div style={{ fontSize: 14.5, fontWeight: 900, color: "#0284C7", marginTop: 2 }}>300 ألف جنيه</div>
            </div>
            <div style={{ background: "#FEF3C7", border: "1.5px solid #D97706", borderRadius: 10, padding: "8px 6px" }}>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: "#92400E" }}>الهدف (سعر السيارة)</div>
              <div style={{ fontSize: 14.5, fontWeight: 900, color: "#D97706", marginTop: 2 }}>700 ألف جنيه</div>
            </div>
            <div style={{ background: "#FFE4E6", border: "1.5px solid #DC2626", borderRadius: 10, padding: "8px 6px" }}>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: "#991B1B" }}>النتيجة (العجز)</div>
              <div style={{ fontSize: 14.5, fontWeight: 900, color: "#DC2626", marginTop: 2 }}>400 ألف جنيه</div>
            </div>
          </div>
        </SurfaceCard>
      </BeatLayer>
    );
  }

  if (stage === "milk") {
    return (
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        title="خوارزمية صب كوب اللبن (نسبة إلى العالم العربي الخوارزمي)"
        accent="#059669"
        bg="#D1FAE5"
        steps={[
          { sticker: "house", title: "1. افتح الثلاجة", sub: "أخرج الكرتونة", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec },
          { sticker: "question_mark", title: "2. هل الكرتونة فارغة؟", sub: "معالجة الاستثناء!", col: "#D97706", bg: "#FEF3C7", enterSec: startSec + 0.25 },
          { sticker: "check_mark", title: "3. صب كوب اللبن", sub: "خطوات محدودة كاملة", col: "#059669", bg: "#D1FAE5", enterSec: startSec + 0.5 },
        ]}
      />
    );
  }

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#0284C7" bg="#E0F2FE" padding="10px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 7 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.6, fontWeight: 900, color: "#0369A1" }}>
            المرحلة 3: مخطط الانسياب (<Ltr accent="#0284C7">Flowchart</Ltr>) — تمثيل المنطق بأشكال قياسية
          </span>
          <AnimatedSticker name="bar_chart" size={30} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 9, textAlign: "center", fontFamily: FONT_AR }}>
          <div style={{ background: "#E0E7FF", border: "1.5px solid #4F46E5", borderRadius: 20, padding: "7px 8px" }}>
            <div style={{ fontSize: 12.2, fontWeight: 900, color: "#312E81" }}>⬭ البداية / النهاية</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#4F46E5" }}>Start / End</div>
          </div>
          <div style={{ background: "#D1FAE5", border: "1.5px solid #059669", borderRadius: 8, padding: "7px 8px" }}>
            <div style={{ fontSize: 12.2, fontWeight: 900, color: "#065F46" }}>▭ معالجة</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#059669" }}>Process Step</div>
          </div>
          <div style={{ background: "#FEF3C7", border: "1.5px solid #D97706", borderRadius: 12, padding: "7px 8px" }}>
            <div style={{ fontSize: 12.2, fontWeight: 900, color: "#92400E" }}>◇ قرار شرطي</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#D97706" }}>Yes / No Branch</div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 10 STORY BEATS (Stages 4-6: Coding, Debugging, Documentation + Erratum)
// =========================================================================

export const Scene10StageVisualBeat = ({ frame, fps, stage = "coding", startSec, endSec }) => {
  if (stage === "coding") {
    return (
      <RichCodeVisualBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        title="المرحلة 4: تحويل التصميم ومخطط الانسياب إلى كود بلغة Python"
        codeText={"car_price = 700000\nsaved_money = 300000\ndeficit = car_price - saved_money\nprint(\"Deficit:\", deficit)"}
        outputTitle="التشغيل"
        outputText="تحويل التصميم لكود ثم ترجمته أو تفسيره ← Deficit: 400000"
        sticker="laptop"
        accent="#4F46E5"
      />
    );
  }

  if (stage === "debugging") {
    return (
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        left={{
          sticker: "warning",
          title: <>العلل (<Ltr accent="#DC2626">Bugs</Ltr>)</>,
          body: "الأخطاء البرمجية التي تظهر أثناء اختبار البرنامج وتمنع سلامته.",
          accent: "#DC2626",
          bg: "#FFE4E6",
        }}
        right={{
          sticker: "magnifying_glass",
          title: <>التنقيح (<Ltr accent="#059669">Debugging</Ltr>)</>,
          body: "عملية اكتشاف الأخطاء وإصلاحها بدقة قبل تسليم البرنامج.",
          accent: "#059669",
          bg: "#D1FAE5",
        }}
        bottomNote="المرحلة 5 من أهم المراحل لضمان خلو البرنامج من العلل (Bugs)!"
        bottomAccent="#4F46E5"
        bottomSticker="check_mark"
      />
    );
  }

  if (stage === "docs") {
    return (
      <RichCompareDemoBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        left={{
          sticker: "books",
          title: "ملفات المساعدة (Help Files)",
          body: "تشرح كيفية استخدام البرنامج ووظيفة كل جزء للمستخدمين والمطورين.",
          accent: "#0284C7",
          bg: "#E0F2FE",
        }}
        right={{
          sticker: "pencil",
          title: "التعليقات الداخلية (# Comments)",
          body: "تحفظ جهد الصيانة والتطوير مستقبلاً رغم إغفال كثير من المبرمجين عنها!",
          accent: "#4F46E5",
          bg: "#E0E7FF",
        }}
        bottomNote="المرحلة 6: توثيق البرنامج Documentation — أساسي للصيانة المستقبلية!"
        bottomAccent="#059669"
        bottomSticker="lightbulb"
      />
    );
  }

  return (
    <RichCompareDemoBeat
      frame={frame}
      fps={fps}
      startSec={startSec}
      endSec={endSec}
      left={{
        sticker: "cross_mark",
        title: "✗ خطأ مطبعي بالإنفوجرافيك",
        body: "المربع 6 كرّر سهواً عنوان (تحليل المشكلة) بدلاً من المرحلة السادسة!",
        accent: "#DC2626",
        bg: "#FFE4E6",
      }}
      right={{
        sticker: "check_mark",
        title: "✓ الصحيح في الكتاب (ص 11)",
        body: <>المرحلة السادسة هي التوثيق (<Ltr accent="#059669">Documentation</Ltr>).</>,
        accent: "#059669",
        bg: "#D1FAE5",
      }}
    />
  );
};

// =========================================================================
// SCENE 11 STORY BEATS (Error Types: Syntax, Logical, Runtime)
// =========================================================================

export const Scene11ErrorsIntroBeat = ({ frame, fps, endSec = 4.92 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="warning"
    headerTitle="أنواع الأخطاء البرمجية الثلاثة في المنهج وبنك الأسئلة"
    headerSub="كيف يكتشف النظام الخطأ؟ وأي نوع هو الأخطر على الإطلاق؟"
    accent="#DC2626"
    bg="#FFE4E6"
    tiles={[
      { sticker: "stop_sign", title: <Ltr accent="#D97706">Syntax Errors</Ltr>, sub: "مخالفة قواعد اللغة", col: "#D97706", bg: "#FEF3C7", enterSec: 0.3 },
      { sticker: "fire", title: <Ltr accent="#DC2626">Logical Errors</Ltr>, sub: "الأخطر! نتائج خاطئة", col: "#DC2626", bg: "#FFE4E6", enterSec: 0.46 },
      { sticker: "exclamation", title: <Ltr accent="#7C3AED">Runtime Errors</Ltr>, sub: "تحدث أثناء التشغيل", col: "#7C3AED", bg: "#EDE9FE", enterSec: 0.62 },
    ]}
    footerIcon="target"
    footerText="انتبه: الخطأ المنطقي لا يوقف البرنامج وقد يخدعك بنتائج خاطئة!"
  />
);

export const Scene11SyntaxRuleBeat = ({ frame, fps, startSec = 4.62, endSec = 11.7 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    left={{
      sticker: "stop_sign",
      title: <>1. الأخطاء النحوية (<Ltr accent="#D97706">Syntax</Ltr>)</>,
      body: "تنتج عن مخالفة قواعد كتابة اللغة (أحرف كبيرة، أقواس أو تنصيص مفقود).",
      accent: "#D97706",
      bg: "#FEF3C7",
    }}
    right={{
      sticker: "magnifying_glass",
      title: "المترجم يلتقطها دائماً",
      body: "يكتشفها المترجم أو المفسّر فوراً ولا يعمل البرنامج قبل إصلاحها.",
      accent: "#4F46E5",
      bg: "#E0E7FF",
    }}
  />
);

export const Scene11SyntaxFixBeat = ({ frame, fps, startSec = 11.4, endSec = 19.06 }) => (
  <RichCompareDemoBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    left={{
      sticker: "cross_mark",
      title: <Ltr accent="#DC2626">PRINT HELLO</Ltr>,
      body: <>خطأ في ص 12: أحرف كبيرة وبلا أقواس أو تنصيص ← <Ltr accent="#DC2626">NameError</Ltr></>,
      accent: "#DC2626",
      bg: "#FFE4E6",
    }}
    right={{
      sticker: "check_mark",
      title: <Ltr accent="#059669">print("Hello")</Ltr>,
      body: "بايثون حساسة للأحرف: حروف صغيرة + أقواس + علامتي تنصيص ✓",
      accent: "#059669",
      bg: "#D1FAE5",
    }}
  />
);

export const Scene11SyntaxSideBeat = ({ frame, fps, startSec = 18.94, endSec = 25.14 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="stop_sign"
    title="ضمان اكتشاف Syntax"
    accent="#D97706"
    bg="#FEF3C7"
    pills={[
      { label: "لا يعمل قبل الإصلاح", col: "#DC2626", bg: "#FFE4E6", enterSec: startSec },
      { label: "القادم: الخطأ المنطقي الأخطر!", col: "#7C3AED", bg: "#EDE9FE", enterSec: startSec + 2.0 },
    ]}
  />
);

export const Scene11ErrorDangerBeat = ({ frame, fps, stage = "syntax_stop", startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  if (stage === "syntax_stop") {
    return (
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        title="لماذا لا نخاف من الأخطاء النحوية كثيراً؟"
        accent="#D97706"
        bg="#FEF3C7"
        steps={[
          { sticker: "magnifying_glass", title: "1. فحص تلقائي", sub: "المترجم/المفسر", col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec },
          { sticker: "stop_sign", title: "2. إيقاف فوري", sub: "رسالة خطأ واضحة", col: "#D97706", bg: "#FEF3C7", enterSec: startSec + 0.25 },
          { sticker: "check_mark", title: "3. إصلاح مباشر", sub: "قبل العمل الفعلي", col: "#059669", bg: "#D1FAE5", enterSec: startSec + 0.5 },
        ]}
      />
    );
  }

  if (stage === "logical_trap") {
    return (
      <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
        <SurfaceCard borderAccent="#DC2626" bg="#FFE4E6" padding="9px 13px" style={{ direction: "rtl" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontFamily: FONT_AR, fontSize: 13.4, fontWeight: 900, color: "#991B1B" }}>
              لماذا الخطأ المنطقي (<Ltr accent="#DC2626">Logical</Ltr>) هو أخطر الأنواع؟
            </span>
            <AnimatedSticker name="fire" size={28} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, textAlign: "center", fontFamily: FONT_AR }}>
            <div style={{ background: "#D1FAE5", border: "1.5px solid #059669", borderRadius: 9, padding: "6px 8px" }}>
              <div style={{ fontSize: 11.8, fontWeight: 900, color: "#065F46" }}>المطلوب: الجمع (+)</div>
              <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 900, color: "#059669" }}>100 + 25 = 125 ✓</div>
            </div>
            <div style={{ background: "#FEF3C7", border: "1.5px solid #D97706", borderRadius: 9, padding: "6px 8px" }}>
              <div style={{ fontSize: 11.8, fontWeight: 900, color: "#92400E" }}>الخطأ الصامت: الطرح (-)</div>
              <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 900, color: "#DC2626" }}>100 - 25 = 75 (بلا رسالة خطأ!)</div>
            </div>
          </div>
        </SurfaceCard>
      </BeatLayer>
    );
  }

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#7C3AED" bg="#EDE9FE" padding="9px 13px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.4, fontWeight: 900, color: "#5B21B6" }}>
            تفسير الإنفوجرافيك: أخطاء وقت التشغيل (<Ltr accent="#7C3AED">Runtime Errors</Ltr>)
          </span>
          <AnimatedSticker name="exclamation" size={28} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, textAlign: "center", fontFamily: FONT_AR }}>
          <div style={{ background: "#FFE4E6", border: "1.5px solid #DC2626", borderRadius: 9, padding: "6px 8px" }}>
            <div style={{ fontSize: 11.8, fontWeight: 900, color: "#991B1B" }}>القسمة على صفر (÷ 0)</div>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.2, fontWeight: 900, color: "#DC2626" }}>ZeroDivisionError</div>
          </div>
          <div style={{ background: "#E0F2FE", border: "1.5px solid #0284C7", borderRadius: 9, padding: "6px 8px" }}>
            <div style={{ fontSize: 11.8, fontWeight: 900, color: "#0369A1" }}>فتح ملف غير موجود</div>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 11.2, fontWeight: 900, color: "#0284C7" }}>FileNotFoundError</div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 12 STORY BEATS (Lecture 1 + 13-Page Summary Integration & Errata)
// =========================================================================

export const Scene12SourcesSyncBeat = ({ frame, fps, endSec = 12.78 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="books"
    headerTitle="تكامل كامل بين مصادر الفصل الأول الثلاثة"
    headerSub="الكتاب المقرر + محاضرة د. إيهاب صبري (14 شريحة) + الملخص (13 صفحة)"
    accent="#059669"
    bg="#D1FAE5"
    tiles={[
      { sticker: "books", title: "الكتاب المقرر", sub: "الهيكل والأمثلة", col: "#4F46E5", bg: "#E0E7FF", enterSec: 0.3 },
      { sticker: "graduation_cap", title: "المحاضرة (14 شريحة)", sub: "مقارنات الامتحان", col: "#0284C7", bg: "#E0F2FE", enterSec: 0.48 },
      { sticker: "check_mark", title: "الملخص (13 صفحة)", sub: "مراجعة + تصحيح علمي", col: "#059669", bg: "#D1FAE5", enterSec: 0.66 },
    ]}
    footerIcon="sparkles"
    footerText="تطابق 100% في المفاهيم مع إضافات وتصحيحات حاسمة للامتحان!"
  />
);

export const Scene12LectureDetailBeat = ({ frame, fps, stage = "exec_recap", startSec, endSec }) => {
  if (stage === "exec_recap") {
    return (
      <RichStepFlowBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        title="تأكيدات شرائح المحاضرة الأولى للامتحان"
        accent="#059669"
        bg="#D1FAE5"
        steps={[
          { sticker: "gear", title: "لغة الآلة", sub: "مباشرة بلا مترجم", col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec },
          { sticker: "pencil", title: "التجميع", sub: <Ltr accent="#D97706">Assembler</Ltr>, col: "#D97706", bg: "#FEF3C7", enterSec: startSec + 0.25 },
          { sticker: "zap", title: "الهجينة", sub: <Ltr accent="#0284C7">JIT</Ltr>, col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 0.5 },
          { sticker: "stop_sign", title: "المفسّرة", sub: "تتوقف عند أول خطأ", col: "#DC2626", bg: "#FFE4E6", enterSec: startSec + 0.75 },
        ]}
      />
    );
  }

  if (stage === "dsl_extra") {
    return (
      <RichStoryGridBeat
        frame={frame}
        fps={fps}
        startSec={startSec}
        endSec={endSec}
        headerSticker="laptop"
        headerTitle={<>أمثلة المحاضرة الإضافية للغات خاصة الغرض (<Ltr accent="#0284C7">DSL</Ltr>)</>}
        accent="#0284C7"
        bg="#E0F2FE"
        tiles={[
          { sticker: "bar_chart", title: <Ltr accent="#4F46E5">SQL</Ltr>, sub: "قواعد البيانات", col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec },
          { sticker: "sparkles", title: <Ltr accent="#0284C7">HTML & CSS</Ltr>, sub: "تصميم صفحات الويب", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 0.25 },
          { sticker: "gear", title: <Ltr accent="#059669">Verilog</Ltr>, sub: "تصميم العتاد الصلب", col: "#059669", bg: "#D1FAE5", enterSec: startSec + 0.5 },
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
      left={{
        sticker: "warning",
        title: <>هفوة الملخص حول <Ltr accent="#DC2626">C++</Ltr></>,
        body: "وردت C++ في العمودين سهواً بشريحة مقارنة المستويات في الملخص!",
        accent: "#DC2626",
        bg: "#FFE4E6",
      }}
      right={{
        sticker: "check_mark",
        title: "التصنيف العلمي الدقيق",
        body: "C++ لغة عالية المستوى ذات قدرات تحكم متوسطة بالذاكرة.",
        accent: "#059669",
        bg: "#D1FAE5",
      }}
    />
  );
};

// =========================================================================
// SCENE 13 STORY BEATS (150-Question Bank Breakdown & Trap Decoder)
// =========================================================================

export const Scene13BankBreakdownBeat = ({ frame, fps, endSec = 11.64 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="police_light"
    headerTitle="خريطة بنك أسئلة الفصل الأول (150 سؤالاً معتمداً)"
    headerSub="تعرف على توزيع الأسئلة وأهم التريكات المتكررة بالامتحانات"
    accent="#DC2626"
    bg="#FFE4E6"
    tiles={[
      { sticker: "check_mark", title: "100 سؤال", sub: "صح أم خطأ (T/F)", col: "#059669", bg: "#D1FAE5", enterSec: 0.3 },
      { sticker: "target", title: "40 سؤالاً", sub: "اختيار من متعدد", col: "#4F46E5", bg: "#E0E7FF", enterSec: 0.48 },
      { sticker: "writing_hand", title: "10 أسئلة", sub: "أسئلة مقالية", col: "#D97706", bg: "#FEF3C7", enterSec: 0.66 },
    ]}
    footerIcon="fire"
    footerText="التركيز الآن على أعلى 5 فخاخ وتريكات تتكرر في الامتحان!"
  />
);

export const Scene13TrapVerdictBeat = ({ frame, fps, startSec = 11.34, endSec = 44.3 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  const stage =
    frame >= Math.round(38.38 * fps)
      ? "t5"
      : frame >= Math.round(27.96 * fps)
        ? "t4"
        : frame >= Math.round(21.9 * fps)
          ? "t3"
          : frame >= Math.round(16.5 * fps)
            ? "t2"
            : "t1";

  const cfg = {
    t1: {
      col: "#059669",
      bg: "#D1FAE5",
      sticker: "rocket",
      title: "تريكة 1: هل البرمجة تقتصر على تصميم الألعاب فقط؟",
      wrong: "✗ خطأ: البرمجة للألعاب فقط",
      right: "✓ الصحيح: الويب والذكاء والروبوتات والقواعد",
    },
    t2: {
      col: "#D97706",
      bg: "#FEF3C7",
      sticker: "warning",
      title: <>تريكة 2: تصنيف لغة التجميع (<Ltr accent="#D97706">Assembly</Ltr>)</>,
      wrong: "✗ خطأ: أقرب للإنسان من Python و Java",
      right: "✓ الصحيح: منخفضة المستوى (أقرب للآلة)",
    },
    t3: {
      col: "#0284C7",
      bg: "#E0F2FE",
      sticker: "zap",
      title: "تريكة 3: المفسّر مقابل المترجم",
      wrong: "المفسّر: يقرأ وينفذ سطراً بسطر",
      right: "المترجم: يحوّل الكود كاملاً قبل التنفيذ",
    },
    t4: {
      col: "#4F46E5",
      bg: "#E0E7FF",
      sticker: "brain",
      title: "تريكة 4: ترتيب مراحل الحل واختيار لغة البرمجة",
      wrong: "1. تحليل المشكلة ← يسبق الخوارزمية",
      right: "2. اختيار اللغة ← بعد التصميم وحسب المشكلة",
    },
    t5: {
      col: "#DC2626",
      bg: "#FFE4E6",
      sticker: "fire",
      title: "تريكة 5: أيهما أخطر؟ النحوية أم المنطقية؟",
      wrong: "النحوية: يكتشفها المترجم تلقائياً",
      right: "✓ المنطقية أخطر: الحاسب لا يكتشفها تلقائياً!",
    },
  }[stage];

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent={cfg.col} bg={cfg.bg} padding="9px 13px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.4, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{cfg.title}</span>
          <AnimatedSticker key={cfg.sticker} name={cfg.sticker} size={30} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, textAlign: "center", fontFamily: FONT_AR }}>
          <div style={{ background: "#FFE4E6", border: "1.5px solid #DC2626", borderRadius: 9, padding: "6px 8px", fontSize: 12, fontWeight: 800, color: "#991B1B" }}>
            {cfg.wrong}
          </div>
          <div style={{ background: "#CCFBF1", border: "1.5px solid #059669", borderRadius: 9, padding: "6px 8px", fontSize: 12, fontWeight: 900, color: "#065F46" }}>
            {cfg.right}
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 14 STORY BEATS (Chapter 1 Complete & Roadmap to Video 02)
// =========================================================================

export const Scene14CelebrationBeat = ({ frame, fps, endSec = 6.62 }) => (
  <RichStoryGridBeat
    frame={frame}
    fps={fps}
    startSec={0.2}
    endSec={endSec}
    headerSticker="party_popper"
    headerTitle="تهانينا! اكتملت تغطية الفصل الأول 100%"
    headerSub="من الكتاب المقرر + المحاضرة المصورة + الملخص + بنك الأسئلة"
    accent="#4F46E5"
    bg="#E0E7FF"
    tiles={[
      { sticker: "gold_medal", title: "5 محاور تصنيف", sub: "من الآلة إلى الـ OOP", col: "#D97706", bg: "#FEF3C7", enterSec: 0.3 },
      { sticker: "check_mark", title: "6 مراحل للحل", sub: "بالترتيب مع التوثيق", col: "#059669", bg: "#D1FAE5", enterSec: 0.48 },
      { sticker: "warning", title: "3 أنواع أخطاء", sub: "نحوية · منطقية · تشغيل", col: "#DC2626", bg: "#FFE4E6", enterSec: 0.66 },
    ]}
    footerIcon="trophy"
    footerText="الآن راجع خطة الفيديو القادم ثم استعد لاختبار الـ 14 سؤالاً!"
  />
);

export const Scene14RecapSideBeat = ({ frame, fps, startSec = 6.5, endSec = 16.42 }) => (
  <RichSidePanelBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    sticker="gold_medal"
    secondSticker="check_mark"
    title="ركائز الفصل الأول"
    accent="#059669"
    bg="#D1FAE5"
    pills={[
      { label: "5 محاور لتصنيف اللغات", col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec },
      { label: "6 مراحل حل المشكلة بالترتيب", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 2.5 },
      { label: "3 أنواع أخطاء برمجية", col: "#DC2626", bg: "#FFE4E6", enterSec: startSec + 5.0 },
    ]}
  />
);

export const Scene14ChecklistFooterBeat = ({ frame, fps, startSec = 6.32, endSec = 16.46 }) => (
  <RichStepFlowBeat
    frame={frame}
    fps={fps}
    startSec={startSec}
    endSec={endSec}
    title="تذكّر دائماً هذه القواعد الثلاث قبل الامتحان"
    accent="#059669"
    bg="#D1FAE5"
    steps={[
      { sticker: "books", title: "5 محاور", sub: "هوية كل لغة", col: "#4F46E5", bg: "#E0E7FF", enterSec: startSec },
      { sticker: "pencil", title: "6 مراحل", sub: "قبل الكود وبعده", col: "#0284C7", bg: "#E0F2FE", enterSec: startSec + 0.3 },
      { sticker: "warning", title: "3 أخطاء", sub: "المنطقي الأخطر", col: "#DC2626", bg: "#FFE4E6", enterSec: startSec + 0.6 },
    ]}
  />
);

export const Scene14NextVideoAndQuizBeat = ({ frame, fps, startSec = 16.16, endSec = 31.1 }) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 12, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  const isQuizReady = frame >= Math.round(26.76 * fps);

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent={isQuizReady ? "#7C3AED" : "#4F46E5"} bg={isQuizReady ? "#EDE9FE" : "#E0E7FF"} padding="11px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: FONT_AR }}>
            <AnimatedSticker
              name={isQuizReady ? "target" : "rocket"}
              key={isQuizReady ? "qz" : "v2"}
              size={44}
              delay={wrap.startFrame}
              exitFrame={endF}
              exitDuration={7}
              loop
              entrance="pop"
              style={{ flexShrink: 0 }}
            />
            <div>
              <div style={{ fontSize: 15, fontWeight: 900, color: isQuizReady ? "#5B21B6" : "#312E81" }}>
                {isQuizReady
                  ? "حان وقت التحدي: 14 سؤالاً تفاعلياً مع عدّاد 4 ثوانٍ!"
                  : "الفيديو القادم (فيديو ٢): الخوارزميات وخرائط التدفق"}
              </div>
              <div style={{ fontSize: 12.6, fontWeight: 700, color: LIGHT_THEME.textSecondary, marginTop: 2 }}>
                {isQuizReady
                  ? "اختبر إتقانك في التصنيف، المترجم والمفسر، مراحل الحل، والأخطاء"
                  : <>9 رموز <Ltr accent="#4F46E5">Flowcharts</Ltr> + <Ltr accent="#0284C7">Pseudo-code</Ltr> + 5 مسائل تطبيقية كاملة</>}
              </div>
            </div>
          </div>
          <AnimatedSticker name="sparkles" size={34} delay={wrap.startFrame + 4} exitFrame={endF} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 15 QUIZ STORY BEATS (Anti-DEAD_BOTTOM Visual Summary Anchors)
// =========================================================================

export const Scene15QuizIntroBottomBeat = ({ frame, fps, introFrames = 643 }) => {
  const exit = getExitMotion(frame, introFrames, { exitFrames: 10, leadEnd: 1, slideY: -16, scaleTo: 0.95 });
  const wrap = getBeatState(frame, fps, 0.25, introFrames / fps - 0.15, { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, introFrames - 10);

  return (
    <div
      style={{
        position: "absolute",
        left: 34,
        right: 34,
        bottom: 70,
        pointerEvents: "none",
        opacity: wrap.opacity * exit.opacity,
        transform: `translateY(${(wrap.translateY + exit.translateY).toFixed(2)}px) scale(${(wrap.scale * exit.scale).toFixed(4)})`,
      }}
    >
      <SurfaceCard borderAccent="#7C3AED" bg="#EDE9FE" padding="10px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 7 }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: "#5B21B6" }}>
            محاور اختبار الفصل الأول (14 سؤالاً شاملاً للكتاب والملخص وبنك الأسئلة)
          </span>
          <AnimatedSticker name="trophy" size={32} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 7, textAlign: "center", fontFamily: FONT_AR }}>
          <div style={{ background: "#E0E7FF", border: "1.5px solid #4F46E5", borderRadius: 9, padding: "6px 5px", fontSize: 11.8, fontWeight: 900, color: "#312E81" }}>
            5 محاور تصنيف
          </div>
          <div style={{ background: "#E0F2FE", border: "1.5px solid #0284C7", borderRadius: 9, padding: "6px 5px", fontSize: 11.8, fontWeight: 900, color: "#0369A1" }}>
            مترجم vs مفسّر
          </div>
          <div style={{ background: "#D1FAE5", border: "1.5px solid #059669", borderRadius: 9, padding: "6px 5px", fontSize: 11.8, fontWeight: 900, color: "#065F46" }}>
            6 مراحل للحل
          </div>
          <div style={{ background: "#FEF3C7", border: "1.5px solid #D97706", borderRadius: 9, padding: "6px 5px", fontSize: 11.8, fontWeight: 900, color: "#92400E" }}>
            3 أنواع أخطاء
          </div>
        </div>
      </SurfaceCard>
    </div>
  );
};

export const Scene15QuizQuestionBottomBeat = ({ frame, item, qFrames, cdFrames, dur }) => {
  const revealFrame = qFrames + cdFrames;
  const totalDur = dur || qFrames + cdFrames + 144;
  const exit = getExitMotion(frame, totalDur, { exitFrames: 8, leadEnd: 1, slideY: -10, scaleTo: 0.97 });
  const isCompact = (item.opts || []).length > 2;
  const isRevealed = frame >= revealFrame;

  const anchorTags = [
    { label: "1. لغة الآلة 0/1 مباشرة", bg: "#E0E7FF", col: "#4F46E5" },
    { label: "2. المفسّر: سطراً بسطر", bg: "#E0F2FE", col: "#0284C7" },
    { label: "3. التخطيط يسبق الكود", bg: "#D1FAE5", col: "#059669" },
    { label: "4. المنطقي أخطر الأخطاء", bg: "#FEF3C7", col: "#D97706" },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: 34,
        right: 34,
        bottom: 70,
        pointerEvents: "none",
        opacity: exit.opacity,
        transform: `translateY(${exit.translateY.toFixed(2)}px) scale(${exit.scale.toFixed(4)})`,
      }}
    >
      {isCompact ? (
        <SurfaceCard
          borderAccent={isRevealed ? "#059669" : "#7C3AED"}
          bg={isRevealed ? "#D1FAE5" : "#EDE9FE"}
          padding="8px 13px"
          style={{ direction: "rtl" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: FONT_AR }}>
              <AnimatedSticker
                name={isRevealed ? "trophy" : "lightbulb"}
                size={30}
                delay={2}
                exitFrame={Math.max(12, totalDur - 10)}
                exitDuration={7}
                loop
                entrance="pop"
              />
              <span style={{ fontSize: 13, fontWeight: 900, color: isRevealed ? "#065F46" : "#5B21B6" }}>
                {isRevealed
                  ? `السؤال ${item.id} من 14: قاعدة امتحانية مثبتة ✓`
                  : `تحدّي السؤال ${item.id} من 14: قارن الخيارات بدقة قبل الصفر!`}
              </span>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <span style={{ background: "#E0E7FF", border: "1.5px solid #4F46E5", color: "#312E81", borderRadius: 8, padding: "3px 8px", fontFamily: FONT_AR, fontSize: 11.2, fontWeight: 900 }}>
                الفصل الأول
              </span>
              <span style={{ background: "#FEF3C7", border: "1.5px solid #D97706", color: "#92400E", borderRadius: 8, padding: "3px 8px", fontFamily: FONT_AR, fontSize: 11.2, fontWeight: 900 }}>
                بنك 150 سؤالاً
              </span>
            </div>
          </div>
        </SurfaceCard>
      ) : (
        <SurfaceCard
          borderAccent={isRevealed ? "#059669" : "#4F46E5"}
          bg={isRevealed ? "#D1FAE5" : "#E0E7FF"}
          padding="12px 14px"
          style={{ direction: "rtl", display: "flex", flexDirection: "column", gap: 9 }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: FONT_AR }}>
              <AnimatedSticker
                name={isRevealed ? "trophy" : "target"}
                size={38}
                delay={2}
                exitFrame={Math.max(12, totalDur - 10)}
                exitDuration={7}
                loop
                entrance="pop"
              />
              <div>
                <div style={{ fontSize: 14.5, fontWeight: 900, color: isRevealed ? "#065F46" : "#312E81" }}>
                  {isRevealed
                    ? `السؤال ${item.id}: تم تثبيت القاعدة بنجاح!`
                    : `السؤال ${item.id} من 14 · مراجعة مفاهيم الفصل الأول`}
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>
                  {isRevealed
                    ? "ربط القاعدة الذهبية بخريطة الفصل الأول يضمن الدرجة الكاملة"
                    : "تذكّر التصنيف العلمي والمصطلحات الدقيقة قبل انتهاء العدّاد"}
                </div>
              </div>
            </div>
            <AnimatedSticker
              name={isRevealed ? "sparkles" : "books"}
              size={34}
              delay={4}
              exitFrame={Math.max(12, totalDur - 10)}
              exitDuration={7}
              loop
              entrance="pop"
            />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, fontFamily: FONT_AR }}>
            {anchorTags.map((tag) => (
              <div
                key={tag.label}
                style={{
                  background: tag.bg,
                  border: `1.5px solid ${tag.col}`,
                  color: tag.col,
                  borderRadius: 9,
                  padding: "6px 8px",
                  fontSize: 12,
                  fontWeight: 900,
                  textAlign: "center",
                }}
              >
                {tag.label}
              </div>
            ))}
          </div>
        </SurfaceCard>
      )}
    </div>
  );
};
