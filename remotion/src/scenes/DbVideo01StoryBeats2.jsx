import React from "react";
import {
  AnimatedSticker,
  LIGHT_THEME,
  FONT_AR,
  FONT_MONO,
  SurfaceCard,
  Ltr,
  getBeatState,
  getExitMotion,
} from "../lib";

const BeatLayer = ({ state, style = {}, children }) => {
  if (!state || !state.visible) return null;
  return (
    <div
      style={{
        opacity: state.opacity,
        transform: `translateY(${state.translateY.toFixed(2)}px) scale(${state.scale.toFixed(4)})`,
        transformOrigin: "center center",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// =========================================================================
// SCENE 08 STORY BEATS (4 Organizational Pillars & DB Team Roles)
// =========================================================================

export const Scene08PillarsStoryBeat = ({ frame, fps, endSec, pillarTimes = [6.5, 13.4, 15.3, 18.6] }) => {
  const wrap = getBeatState(frame, fps, 0.2, Math.max(2.0, endSec), { exitFrames: 9 });
  if (!wrap.visible) return null;

  const [t1, t2, t3, t4] = pillarTimes;
  const stage =
    frame >= Math.round(t4 * fps)
      ? 4
      : frame >= Math.round(t3 * fps)
        ? 3
        : frame >= Math.round(t2 * fps)
          ? 2
          : frame >= Math.round(t1 * fps)
            ? 1
            : 0;

  const metaList = [
    {
      s1: "question_mark",
      s2: "handshake",
      title: "هل نجاح قاعدة البيانات يعتمد على البرمجيات وحدها؟",
      sub: "لا — يعتمد على تكامل ٤ عناصر تنظيمية مترابطة!",
      col: "#4F46E5",
      bg: "#EEF2FF",
    },
    {
      s1: "books",
      s2: "target",
      title: "١. إدارة البيانات (Data Administration)",
      sub: "تضع الاستراتيجيات والسياسات وقاموس البيانات على مستوى المنظمة",
      col: "#4F46E5",
      bg: "#EEF2FF",
    },
    {
      s1: "pencil",
      s2: "gear",
      title: "٢. منهجية النمذجة والتصميم",
      sub: "القواعد والرسوم المنهجية لبناء المخطط قبل البرمجة",
      col: "#0284C7",
      bg: "#F0F9FF",
    },
    {
      s1: "laptop",
      s2: "hammer_wrench",
      title: "٣. التكنولوجيا والأجهزة والبرمجيات",
      sub: "أجهزة الخوادم + فئات البرمجيات الأربع الأساسية",
      col: "#059669",
      bg: "#ECFDF5",
    },
    {
      s1: "graduation_cap",
      s2: "nerd",
      title: "٤. العنصر البشري وفريق العمل",
      sub: "توزيع الأدوار بدقة بين الـ DBA والمصمم والمبرمج والمستخدم",
      col: "#7C3AED",
      bg: "#F5F3FF",
    },
  ];
  const m = metaList[stage];

  return (
    <BeatLayer
      state={wrap}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent={m.col}
        bg={m.bg}
        padding="22px 22px"
        style={{
          direction: "rtl",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <AnimatedSticker key={m.s1} name={m.s1} size={66} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
          <AnimatedSticker key={m.s2} name={m.s2} size={62} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ fontFamily: FONT_AR }}>
          <div style={{ fontSize: 19, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{m.title}</div>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: m.col, marginTop: 4 }}>{m.sub}</div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene08DbaSpotlightBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.5, endSec), { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;

  const missions = [
    { sticker: "locked", title: "الأمان والصلاحيات", sub: "منع الوصول غير المصرح وحماية الجداول", col: "#DC2626", bg: "#FEF2F2", d: 0.0 },
    { sticker: "police_light", title: "مراقبة الأداء والنسخ", sub: "متابعة الاختناقات والنسخ الاحتياطي", col: "#EA580C", bg: "#FFF7ED", d: 0.5 },
    { sticker: "gear", title: "الأجهزة والبرمجيات", sub: "تحديد مواصفات السيرفرات ونظام التشغيل", col: "#7C3AED", bg: "#F5F3FF", d: 1.0 },
  ];

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#DC2626" bg="#FEF2F2" padding="12px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <div style={{ fontFamily: FONT_AR, fontSize: 15, fontWeight: 900, color: "#991B1B" }}>
            مهام مدير قواعد البيانات (<Ltr accent="#DC2626">DBA</Ltr>): ٣ مسؤوليات حاسمة
          </div>
          <AnimatedSticker name="locked" size={34} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 9 }}>
          {missions.map((m) => {
            const st = getBeatState(frame, fps, startSec + m.d, Math.max(startSec + m.d + 0.8, endSec - 0.1), { enterDistance: 10, exitFrames: 6 });
            return (
              <div
                key={m.title}
                style={{
                  opacity: st.visible ? st.opacity : 0.25,
                  transform: `translateY(${(st.visible ? st.translateY : 8).toFixed(2)}px)`,
                  background: "#FFFFFF",
                  border: `1.5px solid ${m.col}44`,
                  borderRadius: 12,
                  padding: "11px 10px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 6,
                  fontFamily: FONT_AR,
                }}
              >
                <AnimatedSticker name={m.sticker} size={44} delay={Math.round((startSec + m.d) * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={6} loop entrance="pop" />
                <div style={{ fontSize: 13, fontWeight: 900, color: m.col }}>{m.title}</div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.35 }}>{m.sub}</div>
              </div>
            );
          })}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene08DesignerSpotlightBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.5, endSec), { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;

  const missions = [
    { sticker: "pencil", title: "التراكيب المنطقية", sub: "تحديد الجداول والحقول دون كود تنفيذي", col: "#0284C7", bg: "#F0F9FF", d: 0.0 },
    { sticker: "target", title: "المخططات (ERD)", sub: "رسم الكيانات والعلاقات والدرجات", col: "#4F46E5", bg: "#EEF2FF", d: 0.5 },
    { sticker: "sparkles", title: "شاشات التخاطب", sub: "تصميم قنوات التفاعل وتدفق الاستعلامات", col: "#0D9488", bg: "#F0FDFA", d: 1.0 },
  ];

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#0284C7" bg="#F0F9FF" padding="12px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <div style={{ fontFamily: FONT_AR, fontSize: 15, fontWeight: 900, color: "#0369A1" }}>
            مصمم القاعدة: هندسة البيانات والمخططات قبل كتابة سطر كود
          </div>
          <AnimatedSticker name="pencil" size={34} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 9 }}>
          {missions.map((m) => {
            const st = getBeatState(frame, fps, startSec + m.d, Math.max(startSec + m.d + 0.8, endSec - 0.1), { enterDistance: 10, exitFrames: 6 });
            return (
              <div
                key={m.title}
                style={{
                  opacity: st.visible ? st.opacity : 0.25,
                  transform: `translateY(${(st.visible ? st.translateY : 8).toFixed(2)}px)`,
                  background: "#FFFFFF",
                  border: `1.5px solid ${m.col}44`,
                  borderRadius: 12,
                  padding: "11px 10px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 6,
                  fontFamily: FONT_AR,
                }}
              >
                <AnimatedSticker name={m.sticker} size={44} delay={Math.round((startSec + m.d) * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={6} loop entrance="pop" />
                <div style={{ fontSize: 13, fontWeight: 900, color: m.col }}>{m.title}</div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.35 }}>{m.sub}</div>
              </div>
            );
          })}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene08ProgrammerStripBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.5, endSec), { enterDistance: 12, exitFrames: 7 });
  if (!wrap.visible) return null;

  const missions = [
    { sticker: "laptop", title: "كتابة وتنفيذ البرامج", sub: "ترجمة المتطلبات إلى تطبيقات فعلية", col: "#059669", d: 0.0 },
    { sticker: "writing_hand", title: "شاشات الإدخال", sub: "واجهات سهلة لإدخال البيانات بدقة", col: "#0284C7", d: 0.5 },
    { sticker: "printer", title: "التقارير والطباعة", sub: "إخراج النتائج والجداول لصنّاع القرار", col: "#7C3AED", d: 1.0 },
  ];

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#059669" bg="#ECFDF5" padding="11px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <div style={{ fontFamily: FONT_AR, fontSize: 15, fontWeight: 900, color: "#065F46" }}>
            مبرمج القاعدة: تحويل التصميم إلى شاشات وبرامج وتقارير عملية
          </div>
          <AnimatedSticker name="laptop" size={32} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={6} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8 }}>
          {missions.map((m) => {
            const st = getBeatState(frame, fps, startSec + m.d, Math.max(startSec + m.d + 0.8, endSec - 0.1), { enterDistance: 10, exitFrames: 6 });
            return (
              <div
                key={m.title}
                style={{
                  opacity: st.visible ? st.opacity : 0.25,
                  transform: `translateY(${(st.visible ? st.translateY : 8).toFixed(2)}px)`,
                  background: "#FFFFFF",
                  border: `1.5px solid ${m.col}44`,
                  borderRadius: 12,
                  padding: "9px 10px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 4,
                  fontFamily: FONT_AR,
                }}
              >
                <AnimatedSticker name={m.sticker} size={40} delay={Math.round((startSec + m.d) * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={6} loop entrance="pop" />
                <div style={{ fontSize: 12.5, fontWeight: 900, color: m.col }}>{m.title}</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.35 }}>{m.sub}</div>
              </div>
            );
          })}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene08EndUserStripBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.5, endSec), { enterDistance: 12, exitFrames: 7 });
  if (!wrap.visible) return null;

  const userTypes = [
    { sticker: "books", title: "مستخدم عادي (Naive User)", sub: "يستخدم شاشات جاهزة ويحتاج تدريباً وإرشاداً", col: "#7C3AED", bg: "#EDE9FE", d: 0.0 },
    { sticker: "laptop", title: "مستخدم خبير (Sophisticated)", sub: "يكتب استعلامات متقدمة ويتعامل مع أدوات التحليل", col: "#4F46E5", bg: "#E0E7FF", d: 0.35 },
  ];

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#7C3AED" bg="#F5F3FF" padding="11px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {userTypes.map((u) => {
            const st = getBeatState(frame, fps, startSec + u.d, Math.max(startSec + u.d + 0.8, endSec - 0.1), { enterDistance: 10, exitFrames: 6 });
            return (
              <div
                key={u.title}
                style={{
                  opacity: st.visible ? st.opacity : 0.35,
                  transform: `translateY(${(st.visible ? st.translateY : 6).toFixed(2)}px)`,
                  background: u.bg,
                  border: `1.5px solid ${u.col}55`,
                  borderRadius: 12,
                  padding: "10px 12px",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  fontFamily: FONT_AR,
                }}
              >
                <AnimatedSticker name={u.sticker} size={44} delay={Math.round((startSec + u.d) * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={6} loop entrance="pop" style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 900, color: u.col }}>{u.title}</div>
                  <div style={{ fontSize: 11.8, fontWeight: 700, color: LIGHT_THEME.textPrimary, marginTop: 2 }}>{u.sub}</div>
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
// SCENE 09 STORY BEATS (Pros, Cons & Information Banks)
// =========================================================================

export const Scene09QuestionBeat = ({ frame, fps, endSec }) => {
  const wrap = getBeatState(frame, fps, 0.2, Math.max(1.5, endSec), { exitFrames: 8 });
  if (!wrap.visible) return null;
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#4F46E555" bg="#FFFFFF" padding="24px 26px" style={{ direction: "rtl", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <AnimatedSticker name="question_mark" size={70} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
          <AnimatedSticker name="money_wings" size={68} delay={Math.round(1.2 * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ fontFamily: FONT_AR }}>
          <div style={{ fontSize: 21, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>لماذا تتحمل المؤسسات تكلفة نظم الـ DBMS؟</div>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: "#059669", marginTop: 4 }}>لأنها تحقق ٦ مزايا كبرى مقابل ٣ تحديات!</div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene09ProsSideBeat = ({ frame, fps, startSec, endSec, proItemTimes = [7.7, 10.6, 12.1, 14.1, 15.4, 17.4] }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.5, endSec), { enterDistance: 16, exitFrames: 8 });
  if (!wrap.visible) return null;

  const chips = [
    "١. إزالة التكرار",
    "٢. استقلالية البيانات",
    "٣. استرداد سريع",
    "٤. تحسين الأمن",
    "٥. ربط البيانات",
    "٦. تنميط البيانات",
  ];

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <SurfaceCard
        borderAccent="#05966955"
        bg="#FFFFFF"
        padding="12px 12px"
        style={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <AnimatedSticker name="thumbs_up" size={44} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
          <span dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 14, fontWeight: 900, color: "#065F46" }}>المزايا الست تُفتح الآن:</span>
        </div>
        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, width: "100%" }}>
          {chips.map((lbl, idx) => {
            const cSt = getBeatState(frame, fps, proItemTimes[idx] ?? startSec + idx * 1.5, endSec, { enterDistance: 8, exitFrames: 6 });
            if (!cSt.visible) return <div key={lbl} />;
            return (
              <BeatLayer key={lbl} state={cSt}>
                <div style={{ background: "#ECFDF5", border: "1.5px solid #10B981", borderRadius: 9, padding: "5px 6px", fontFamily: FONT_AR, fontSize: 11.8, fontWeight: 900, color: "#047857", textAlign: "center" }}>
                  ✓ {lbl}
                </div>
              </BeatLayer>
            );
          })}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene09ProsBottomBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.5, endSec), { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;

  const pros = [
    { sticker: "check_mark", title: "١. تقليل التكرار", sub: "تخزين كل بيان مرة واحدة فقط", col: "#059669", bg: "#ECFDF5", d: 0.0 },
    { sticker: "locked", title: "٢. الأمان والصلاحيات", sub: "حماية متعددة المستويات للمستخدمين", col: "#0284C7", bg: "#F0F9FF", d: 0.8 },
    { sticker: "zap", title: "٣. سهولة التحديث", sub: "تعديل فوري ينعكس لكل المستخدمين", col: "#4F46E5", bg: "#EEF2FF", d: 1.6 },
    { sticker: "balance_scale", title: "٤. دقة واتساق أعلى", sub: "منع التضارب عبر قيود التكامل", col: "#D97706", bg: "#FFFBEB", d: 2.4 },
    { sticker: "gear", title: "٥. استقلالية البيانات", sub: "فصل البرامج عن بنية التخزين", col: "#7C3AED", bg: "#F5F3FF", d: 3.2 },
    { sticker: "books", title: "٦. معايير موحدة", sub: "تطبيق قواعد المؤسسة مركزياً", col: "#0F766E", bg: "#F0FDFA", d: 4.0 },
  ];

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 9, pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#059669" bg="#ECFDF5" padding="10px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <div style={{ fontFamily: FONT_AR, fontSize: 15, fontWeight: 900, color: "#065F46" }}>
            ٦ مكاسب عملية لبيئة قواعد البيانات المؤسسية
          </div>
          <AnimatedSticker name="sparkles" size={34} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8 }}>
          {pros.map((item) => {
            const st = getBeatState(frame, fps, startSec + item.d, Math.max(startSec + item.d + 0.8, endSec - 0.1), { enterDistance: 10, exitFrames: 6 });
            return (
              <div
                key={item.title}
                style={{
                  opacity: st.visible ? st.opacity : 0.18,
                  transform: `translateY(${(st.visible ? st.translateY : 8).toFixed(2)}px)`,
                  background: item.bg,
                  border: `1.5px solid ${item.col}33`,
                  borderRadius: 12,
                  padding: "8px 10px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: FONT_AR,
                }}
              >
                <AnimatedSticker name={item.sticker} size={32} delay={Math.round((startSec + item.d) * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={6} loop entrance="pop" style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 12.5, fontWeight: 900, color: item.col }}>{item.title}</div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: LIGHT_THEME.textSecondary, marginTop: 1 }}>{item.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene09ConsBottomBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.5, endSec), { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;

  const challenges = [
    { sticker: "money_wings", title: "التكلفة وتعقيد البرمجيات", sub: "رخص وأنظمة DBMS متقدمة تتطلب استثماراً مالياً", col: "#DC2626", bg: "#FEF2F2", d: 0.2 },
    { sticker: "brain", title: "الحاجة لكوادر مؤهلة", sub: "يتطلب وجود DBA ومصمم ومبرمج متخصصين", col: "#D97706", bg: "#FFFBEB", d: 1.5 },
    { sticker: "laptop", title: "موارد أجهزة ضخمة", sub: "سيرفرات وذاكرة ومساحات تخزين عالية الأداء", col: "#7C3AED", bg: "#F5F3FF", d: 2.8 },
  ];

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 8, pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#DC2626" bg="#FFF1F2" padding="10px 14px" style={{ direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: FONT_AR }}>
            <AnimatedSticker name="warning" size={34} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
            <div style={{ fontSize: 15, fontWeight: 900, color: "#991B1B" }}>
              مقابل ذلك — ٣ تحديات واقعية للتطبيق المؤسسي:
            </div>
          </div>
          <AnimatedSticker name="hourglass" size={32} delay={Math.round((startSec + 0.6) * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8 }}>
          {challenges.map((c) => {
            const st = getBeatState(frame, fps, startSec + c.d, Math.max(startSec + c.d + 0.8, endSec - 0.1), { enterDistance: 10, exitFrames: 6 });
            return (
              <div
                key={c.title}
                style={{
                  opacity: st.visible ? st.opacity : 0.18,
                  transform: `translateY(${(st.visible ? st.translateY : 8).toFixed(2)}px)`,
                  background: c.bg,
                  border: `1.5px solid ${c.col}40`,
                  borderRadius: 12,
                  padding: "10px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 6,
                  fontFamily: FONT_AR,
                }}
              >
                <AnimatedSticker name={c.sticker} size={42} delay={Math.round((startSec + c.d) * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={6} loop entrance="pop" />
                <div style={{ fontSize: 13, fontWeight: 900, color: c.col }}>{c.title}</div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.4 }}>{c.sub}</div>
              </div>
            );
          })}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 10 STORY BEATS (Distance Learning Case Study)
// =========================================================================

export const Scene10IntroBeat = ({ frame, fps, endSec }) => {
  const wrap = getBeatState(frame, fps, 0.2, Math.max(1.5, endSec), { exitFrames: 8 });
  if (!wrap.visible) return null;
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#05966955" bg="#FFFFFF" padding="24px 26px" style={{ direction: "rtl", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <AnimatedSticker name="graduation_cap" size={70} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
          <AnimatedSticker name="laptop" size={68} delay={Math.round(2.5 * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
          <AnimatedSticker name="rocket" size={64} delay={Math.round(5.5 * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ fontFamily: FONT_AR }}>
          <div style={{ fontSize: 21, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>دراسة حالة تطبيقية: نظام التعليم عن بُعد</div>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: "#059669", marginTop: 4 }}>من الفكرة النظري ← ٦ كيانات ← ١٢ علاقة ← مخطط <Ltr accent="#059669">ERD</Ltr> متكامل</div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene10EntitiesBottomBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.2, endSec), { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", pointerEvents: "none" }}>
      <SurfaceCard
        borderAccent="#4F46E5"
        bg="#EEF2FF"
        padding="16px 18px"
        style={{ direction: "rtl", width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: FONT_AR }}>
          <AnimatedSticker name="books" size={54} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 16, fontWeight: 900, color: "#312E81" }}>الخطوة ١: تحديد الكينونات الستة الرئيسية للنظام</div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: "#4F46E5" }}>الطالب · الأستاذ · المقرر · المحاضرة · الحاسوب · المدير</div>
          </div>
        </div>
        <AnimatedSticker name="check_mark" size={44} delay={Math.round((startSec + 6.8) * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop={false} entrance="pop" style={{ flexShrink: 0 }} />
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene10TypesBottomBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.2, endSec), { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <SurfaceCard
        borderAccent="#0284C7"
        bg="#F0F9FF"
        padding="8px 14px"
        style={{ direction: "rtl", height: "100%", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: FONT_AR }}>
          <AnimatedSticker name="gear" size={38} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
          <span style={{ fontSize: 13.8, fontWeight: 900, color: "#0369A1" }}>
            الخطوة ٢: توصيف نوع بيانات كل عمود (عدد صحيح · نص · تاريخ · منطقي · عشري)
          </span>
        </div>
        <AnimatedSticker name="writing_hand" size={36} delay={Math.round((startSec + 3.5) * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 11 STORY BEATS (Dr. Amira University ERD — Exam Problem)
// =========================================================================

export const Scene11ExamAlertBeat = ({ frame, fps, endSec }) => {
  const wrap = getBeatState(frame, fps, 0.2, Math.max(1.5, endSec), { exitFrames: 8 });
  if (!wrap.visible) return null;
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#DC2626" bg="#FEF2F2" padding="24px 26px" style={{ direction: "rtl", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <AnimatedSticker name="megaphone" size={70} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
          <AnimatedSticker name="fire" size={70} delay={Math.round(4.0 * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
          <AnimatedSticker name="star" size={64} delay={Math.round(5.5 * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ fontFamily: FONT_AR }}>
          <div style={{ fontSize: 21, fontWeight: 900, color: "#991B1B" }}>المسألة التطبيقية الأهم للامتحان!</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#DC2626", marginTop: 4 }}>من سكشن م. أميرة — بتأكيد د. بسمة على أهميتها العالية</div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene11BuildStepBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.2, endSec), { enterDistance: 12, exitFrames: 8 });
  if (!wrap.visible) return null;

  const step = frame >= Math.round(38.5 * fps) ? 3 : frame >= Math.round(31.2 * fps) ? 2 : 1;
  const steps = [
    { id: 1, label: "١. قراءة المعطيات", icon: "books", col: "#0284C7", bg: "#F0F9FF", desc: "استخراج الكيانات الأساسية من النص: الطلاب · الأقسام · الدكاترة · المواد" },
    { id: 2, label: "٢. الكيانات والمفاتيح", icon: "writing_hand", col: "#D97706", bg: "#FFFBEB", desc: "رسم ٤ مستطيلات للكيانات ووضع خط واضح تحت المفتاح الأساسي لكل كيان" },
    { id: 3, label: "٣. تصنيف الصفات", icon: "sparkles", col: "#7C3AED", bg: "#F5F3FF", desc: "تمييز الصفة المركبة (العنوان: شارع/مدينة) والمتعددة (الهاتف بيضوي مزدوج)" },
    { id: 4, label: "٤. جاهز للعلاقات", icon: "target", col: "#059669", bg: "#ECFDF5", desc: "المرحلة التالية: ربط المعينات بين الكيانات وتحديد درجات (1:M / M:M)" },
  ];
  const active = steps[step - 1];

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 8, pointerEvents: "none" }}>
      <div style={{ direction: "rtl", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 7 }}>
        {steps.map((s) => {
          const isCur = s.id === step;
          const isDone = s.id < step;
          return (
            <div
              key={s.id}
              style={{
                borderRadius: 11,
                padding: "6px 8px",
                background: isCur ? s.bg : isDone ? "#ECFDF5" : "#F8FAFC",
                border: `2px solid ${isCur ? s.col : isDone ? "#86EFAC" : LIGHT_THEME.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 5,
                fontFamily: FONT_AR,
                fontSize: 11.5,
                fontWeight: isCur ? 900 : 700,
                color: isCur ? s.col : isDone ? "#166534" : LIGHT_THEME.textSecondary,
                boxShadow: isCur ? "0 4px 12px rgba(15, 23, 42, 0.08)" : "none",
              }}
            >
              <span>{isDone ? "✓" : s.label.split(".")[0]}</span>
              <span>{s.label.split(". ")[1]}</span>
            </div>
          );
        })}
      </div>
      <SurfaceCard
        borderAccent={active.col}
        bg={active.bg}
        padding="10px 14px"
        style={{ direction: "rtl", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 11, fontFamily: FONT_AR }}>
          <AnimatedSticker key={active.icon} name={active.icon} size={46} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 14.5, fontWeight: 900, color: active.col }}>{active.label}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: LIGHT_THEME.textPrimary, marginTop: 2 }}>{active.desc}</div>
          </div>
        </div>
        <AnimatedSticker name="target" size={38} delay={Math.round((startSec + 0.5) * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 12 STORY BEATS (Dr. Basma Sheet Q1-Q10)
// =========================================================================

export const Scene12IntroBeat = ({ frame, fps, endSec }) => {
  const wrap = getBeatState(frame, fps, 0.2, Math.max(1.5, endSec), { exitFrames: 8 });
  if (!wrap.visible) return null;
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#0284C755" bg="#FFFFFF" padding="24px 26px" style={{ direction: "rtl", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <AnimatedSticker name="magnifying_glass" size={70} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
          <AnimatedSticker name="books" size={68} delay={Math.round(3.0 * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ fontFamily: FONT_AR }}>
          <div style={{ fontSize: 21, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>ربط المراجعة بشيت الدكتورة بسمة</div>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: "#0284C7", marginTop: 4 }}>حل أبرز أفكار أسئلة نهاية الفصل الأول</div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene12Q1VisualBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.5, endSec), { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;
  const tiles = [
    { sticker: "eyes", role: "المستخدم النهائي", ans: "المستوى الخارجي", col: "#4F46E5", bg: "#EEF2FF", d: 0.0 },
    { sticker: "pencil", role: "مصمم القاعدة", ans: "المستوى المفاهيمي", col: "#0284C7", bg: "#F0F9FF", d: 1.6 },
    { sticker: "optical_disk", role: "نظام التشغيل والتخزين", ans: "المستوى الداخلي", col: "#059669", bg: "#ECFDF5", d: 3.2 },
  ];
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#4F46E5" bg="#F8FAFC" padding="12px 14px" style={{ direction: "rtl", width: "100%" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <div style={{ fontFamily: FONT_AR, fontSize: 15, fontWeight: 900, color: "#312E81" }}>
            تطابق الأدوار الثلاثة مع مستويات ANSI-SPARC
          </div>
          <AnimatedSticker name="magnifying_glass" size={34} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
        </div>
        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          {tiles.map((t) => {
            const tSt = getBeatState(frame, fps, startSec + t.d, endSec, { enterDistance: 10, exitFrames: 7 });
            return (
              <div
                key={t.role}
                style={{
                  opacity: tSt.visible ? tSt.opacity : 0.25,
                  transform: `translateY(${(tSt.visible ? tSt.translateY : 8).toFixed(2)}px)`,
                  background: t.bg,
                  border: `1.8px solid ${t.col}`,
                  borderRadius: 12,
                  padding: "12px 10px",
                  textAlign: "center",
                  fontFamily: FONT_AR,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <AnimatedSticker name={t.sticker} size={48} delay={Math.round((startSec + t.d) * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
                <div style={{ fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{t.role}</div>
                <div style={{ fontSize: 13, fontWeight: 900, color: t.col }}>← {t.ans}</div>
              </div>
            );
          })}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene12Q2VisualBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.5, endSec), { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;
  const ex2St = getBeatState(frame, fps, startSec + 1.8, Math.max(startSec + 2.5, endSec - 0.1), { enterDistance: 10, exitFrames: 6 });
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#0284C7" bg="#F0F9FF" padding="12px 14px" style={{ direction: "rtl", width: "100%" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 9 }}>
          <div style={{ fontFamily: FONT_AR, fontSize: 15, fontWeight: 900, color: "#0369A1" }}>
            أمثلة علاقة دائرية (Recursive) من واقع الجامعة
          </div>
          <AnimatedSticker name="linked_paperclips" size={34} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontFamily: FONT_AR }}>
          <div style={{ background: "#FFFFFF", border: "1.5px solid #BAE6FD", borderRadius: 12, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10 }}>
            <AnimatedSticker name="graduation_cap" size={44} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 900, color: "#0284C7" }}>الطالب ↻ الطالب</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>طالب يرشد طالباً مستجداً</div>
            </div>
          </div>
          <div
            style={{
              opacity: ex2St.visible ? ex2St.opacity : 0.28,
              transform: `translateY(${(ex2St.visible ? ex2St.translateY : 8).toFixed(2)}px)`,
              background: "#FFFFFF",
              border: "1.5px solid #BAE6FD",
              borderRadius: 12,
              padding: "10px 12px",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <AnimatedSticker name="books" size={44} delay={Math.round((startSec + 1.8) * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 900, color: "#4F46E5" }}>المقرر ↻ المقرر</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>المادة ومتطلبها السابق</div>
            </div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene12Q3VisualBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.5, endSec), { enterDistance: 12, exitFrames: 8 });
  if (!wrap.visible) return null;
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#059669" bg="#ECFDF5" padding="11px 14px" style={{ direction: "rtl", width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <AnimatedSticker name="target" size={44} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
        <svg viewBox="0 0 360 66" style={{ flex: 1, height: 60, direction: "ltr" }}>
          <rect x="8" y="16" width="90" height="34" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="2.4" />
          <text x="53" y="38" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13" fontWeight="900" fill="#065F46">الطالب</text>
          <line x1="98" y1="33" x2="146" y2="33" stroke="#059669" strokeWidth="2.5" />
          <text x="122" y="25" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="12" fontWeight="900" fill="#059669">1 / M</text>
          <polygon points="180,8 214,33 180,58 146,33" fill="#D1FAE5" stroke="#059669" strokeWidth="2.4" />
          <text x="180" y="37" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="12" fontWeight="900" fill="#065F46">يسجل</text>
          <line x1="214" y1="33" x2="262" y2="33" stroke="#059669" strokeWidth="2.5" />
          <text x="238" y="25" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="12" fontWeight="900" fill="#059669">M</text>
          <rect x="262" y="16" width="90" height="34" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="2.4" />
          <text x="307" y="38" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13" fontWeight="900" fill="#065F46">المادة</text>
        </svg>
        <AnimatedSticker name="sparkles" size={40} delay={Math.round((startSec + 1.0) * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 13 STORY BEATS (3 Core Essay Comparisons Q11-Q16)
// =========================================================================

export const Scene13IntroBeat = ({ frame, fps, endSec }) => {
  const wrap = getBeatState(frame, fps, 0.2, Math.max(1.5, endSec), { exitFrames: 8 });
  if (!wrap.visible) return null;
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#4F46E555" bg="#FFFFFF" padding="24px 26px" style={{ direction: "rtl", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <AnimatedSticker name="monocle" size={70} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
          <AnimatedSticker name="balance_scale" size={70} delay={Math.round(1.5 * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ fontFamily: FONT_AR }}>
          <div style={{ fontSize: 21, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>ركّز على ٣ مقارنات محورية تحسم المقالي</div>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: "#4F46E5", marginTop: 4 }}>كلمات المفتاح الامتحانية لكل مقارنة</div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene13Comp1VisualBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.5, endSec), { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", pointerEvents: "none" }}>
      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, width: "100%" }}>
        <SurfaceCard borderAccent="#64748B66" bg="#F8FAFC" padding="14px 12px" style={{ textAlign: "center", fontFamily: FONT_AR }}>
          <AnimatedSticker name="house" size={50} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
          <div style={{ fontSize: 15, fontWeight: 900, color: "#334155", marginTop: 4 }}>الهرمي (شجرة 1:M)</div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: "#DC2626" }}>ضعيف المرونة قديماً</div>
        </SurfaceCard>
        <SurfaceCard borderAccent="#4F46E5" bg="#EEF2FF" padding="14px 12px" style={{ textAlign: "center", fontFamily: FONT_AR }}>
          <AnimatedSticker name="bar_chart" size={50} delay={Math.round((startSec + 2.0) * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
          <div style={{ fontSize: 15, fontWeight: 900, color: "#1E1B4B", marginTop: 4 }}>العلائقي (جداول مرنة)</div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: "#059669" }}>عالي المرونة وشائع حديثاً</div>
        </SurfaceCard>
      </div>
    </BeatLayer>
  );
};

export const Scene13Comp2VisualBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.5, endSec), { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", pointerEvents: "none" }}>
      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, width: "100%" }}>
        <SurfaceCard borderAccent="#7C3AED" bg="#F5F3FF" padding="13px 12px" style={{ textAlign: "center", fontFamily: FONT_AR, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <AnimatedSticker name="camera" size={40} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
            <AnimatedSticker name="musical_notes" size={36} delay={wrap.startFrame + 6} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          </div>
          <div style={{ fontSize: 14.2, fontWeight: 900, color: "#5B21B6" }}>الموجهة للكائنات (OODB)</div>
          <div style={{ fontSize: 12, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>صوت · صورة · بيانات دائرية</div>
        </SurfaceCard>
        <SurfaceCard borderAccent="#0284C7" bg="#F0F9FF" padding="13px 12px" style={{ textAlign: "center", fontFamily: FONT_AR, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
          <AnimatedSticker name="bar_chart" size={44} delay={wrap.startFrame + 4} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          <div style={{ fontSize: 14.2, fontWeight: 900, color: "#0369A1" }}>العلائقية (Relational)</div>
          <div style={{ fontSize: 12, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>جداول مهيكلة واستعلامات SQL</div>
        </SurfaceCard>
      </div>
    </BeatLayer>
  );
};

export const Scene13Comp3VisualBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.0, endSec), { enterDistance: 12, exitFrames: 7 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", pointerEvents: "none" }}>
      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 9, width: "100%" }}>
        {[
          { icon: "brain", title: "إدارة البيانات", sub: "سياسات وقاموس", col: "#4F46E5", bg: "#EEF2FF" },
          { icon: "locked", title: "مدير القاعدة DBA", sub: "أمان وصلاحيات وأداء", col: "#DC2626", bg: "#FEF2F2" },
          { icon: "pencil", title: "مصمم القاعدة", sub: "تراكيب وشاشات", col: "#0284C7", bg: "#F0F9FF" },
        ].map((r) => (
          <SurfaceCard key={r.title} borderAccent={r.col} bg={r.bg} padding="10px 8px" style={{ textAlign: "center", fontFamily: FONT_AR, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <AnimatedSticker name={r.icon} size={38} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
            <div style={{ fontSize: 12.8, fontWeight: 900, color: r.col }}>{r.title}</div>
            <div style={{ fontSize: 11.2, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{r.sub}</div>
          </SurfaceCard>
        ))}
      </div>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 14 STORY BEATS (Chapter 1 Complete & SQL Transition)
// =========================================================================

export const Scene14CelebrationBeat = ({ frame, fps, endSec }) => {
  const wrap = getBeatState(frame, fps, 0.2, Math.max(1.5, endSec), { exitFrames: 8 });
  if (!wrap.visible) return null;
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", pointerEvents: "none" }}>
      <SurfaceCard
        borderAccent="#4F46E5"
        bg="#EEF2FF"
        padding="18px 20px"
        style={{ direction: "rtl", width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: FONT_AR }}>
          <AnimatedSticker name="party_popper" size={56} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 17, fontWeight: 900, color: "#1E1B4B" }}>إنجاز ١٠٠٪ من الفصل الأول بنجاح!</div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: "#4F46E5" }}>تم تثبيت كل المفاهيم والرموز والعلاقات والحالات العملية</div>
          </div>
        </div>
        <AnimatedSticker name="hundred" size={48} delay={Math.round(1.5 * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene14PillarsProgressBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.0, endSec), { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#059669" bg="#ECFDF5" padding="14px 16px" style={{ direction: "rtl", width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: FONT_AR }}>
          <AnimatedSticker name="trophy" size={50} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 15.5, fontWeight: 900, color: "#065F46" }}>اكتملت الركائز الأربع للفصل الأول بنجاح!</div>
            <div style={{ fontSize: 12.8, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>مفاهيم ← ERD ← أنواع DBMS ومسألة الجامعة ← شيت د. بسمة</div>
          </div>
        </div>
        <AnimatedSticker name="check_mark" size={42} delay={wrap.startFrame + 6} exitFrame={endF} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene14SqlPreviewBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.5, endSec), { enterDistance: 16, exitFrames: 9 });
  if (!wrap.visible) return null;

  const isQuizReady = frame >= Math.round(19.5 * fps);
  return (
    <BeatLayer state={wrap} style={{ display: "flex", alignItems: "center", flex: 1, pointerEvents: "none" }}>
      <SurfaceCard
        borderAccent={isQuizReady ? "#7C3AED" : "#0284C7"}
        bg={isQuizReady ? "#F5F3FF" : "#F0F9FF"}
        padding="16px 18px"
        style={{ direction: "rtl", width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: FONT_AR }}>
          <AnimatedSticker
            name={isQuizReady ? "target" : "rocket"}
            key={isQuizReady ? "qz" : "sql"}
            size={54}
            delay={wrap.startFrame}
            exitFrame={Math.max(12, wrap.endFrame - 6)}
            exitDuration={7}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
          <div>
            <div style={{ fontSize: 16.5, fontWeight: 900, color: isQuizReady ? "#5B21B6" : "#0369A1" }}>
              {isQuizReady ? "استعد الآن لبنك الأسئلة التفاعلي (١٤ سؤالاً)!" : "المحطة القادمة — الفصل الثاني: لغة SQL"}
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: LIGHT_THEME.textSecondary, marginTop: 2 }}>
              {isQuizReady ? "اختبر فهمك مع عدّاد ٤ ثوانٍ لكل سؤال قبل كشف الحل" : "تاريخ SQL · إصداراتها · وأقسامها الأربعة (DDL · DML · DCL · TCL)"}
            </div>
          </div>
        </div>
        <AnimatedSticker name="sparkles" size={44} delay={Math.round((startSec + 1.0) * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 15 STORY BEAT: ANIMATED QUIZ INTRO OVERLAY CARDS (21.7s)
// =========================================================================

export const Scene15QuizIntroBeat = ({ frame, fps, durationFrames = 650, cues }) => {
  const exit = getExitMotion(frame, durationFrames, { exitFrames: 10, leadEnd: 1, slideY: -16, scaleTo: 0.95 });
  const badgeSt = getBeatState(frame, fps, cues.countBadge.enterSec, durationFrames / fps - 0.1, { enterDistance: 14, exitFrames: 8 });
  const c1 = getBeatState(frame, fps, cues.catTrueFalse.enterSec, durationFrames / fps - 0.1, { enterDistance: 16, exitFrames: 8 });
  const c2 = getBeatState(frame, fps, cues.catMcq.enterSec, durationFrames / fps - 0.1, { enterDistance: 16, exitFrames: 8 });
  const c3 = getBeatState(frame, fps, cues.catPractical.enterSec, durationFrames / fps - 0.1, { enterDistance: 16, exitFrames: 8 });
  const timerSt = getBeatState(frame, fps, cues.timerBanner.enterSec, durationFrames / fps - 0.1, { enterDistance: 14, exitFrames: 8 });
  const readySt = getBeatState(frame, fps, cues.readyCta.enterSec, durationFrames / fps - 0.1, { enterDistance: 12, exitFrames: 6 });

  const cats = [
    { st: c1, icon: "check_mark", title: "صح أم خطأ", sub: "٥ أسئلة سريعة", col: "#059669", bg: "#ECFDF5" },
    { st: c2, icon: "target", title: "اختيار من متعدد", sub: "٧ أسئلة مفاهيمية", col: "#7C3AED", bg: "#F5F3FF" },
    { st: c3, icon: "pencil", title: "مسائل عملية", sub: "ERD و PK/FK", col: "#0284C7", bg: "#F0F9FF" },
  ];

  return (
    <div
      dir="rtl"
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 11,
        opacity: exit.opacity,
        transform: `translateY(${exit.translateY.toFixed(2)}px) scale(${exit.scale.toFixed(4)})`,
      }}
    >
      {badgeSt.visible && (
        <BeatLayer state={badgeSt} style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ background: "#7C3AED", color: "#FFFFFF", borderRadius: 999, padding: "5px 18px", fontFamily: FONT_AR, fontSize: 15, fontWeight: 900 }}>
            🎯 ١٤ سؤالاً متدرجاً لتثبيت الفصل الأول
          </div>
        </BeatLayer>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 9 }}>
        {cats.map((c) =>
          c.st.visible ? (
            <BeatLayer key={c.title} state={c.st}>
              <SurfaceCard borderAccent={c.col} bg={c.bg} padding="11px 8px" style={{ textAlign: "center", fontFamily: FONT_AR, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <AnimatedSticker name={c.icon} size={44} delay={c.st.startFrame} exitFrame={durationFrames - 10} exitDuration={8} loop entrance="pop" />
                <div style={{ fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{c.title}</div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: c.col }}>{c.sub}</div>
              </SurfaceCard>
            </BeatLayer>
          ) : (
            <div key={c.title} />
          )
        )}
      </div>

      {timerSt.visible && (
        <BeatLayer state={timerSt}>
          <SurfaceCard borderAccent="#D97706" bg="#FFFBEB" padding="9px 14px" style={{ direction: "rtl", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <AnimatedSticker name="alarm_clock" size={38} delay={timerSt.startFrame} exitFrame={durationFrames - 10} exitDuration={8} loop entrance="pop" />
            <span style={{ fontFamily: FONT_AR, fontSize: 14, fontWeight: 900, color: "#92400E" }}>
              {readySt.visible ? "🚀 استعد... لنبدأ بالسؤال الأول الآن!" : "ومع كل سؤال عدّاد ٤ ثوانٍ لتختار إجابتك قبل كشف الحل"}
            </span>
          </SurfaceCard>
        </BeatLayer>
      )}
    </div>
  );
};
