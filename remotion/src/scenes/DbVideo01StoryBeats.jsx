import React from "react";
import {
  AnimatedSticker,
  LIGHT_THEME,
  FONT_AR,
  FONT_MONO,
  SurfaceCard,
  Ltr,
  getBeatState,
} from "../lib";

/**
 * Wrapper that renders a temporary Story Beat strictly inside [startSec, endSec],
 * animating in with spring motion and cleanly exiting/unmounting before the
 * next permanent card arrives (guarantees Zero-Overlap).
 */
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
// SCENE 01 STORY BEATS (fills empty canvas zones 00:00 -> 00:30.8)
// =========================================================================

/**
 * Beat 1A (0.2s -> 7.6s): Welcome & Course Intro stickers filling the empty
 * stage below Header right before the Flow Diagram enters at 7.8s.
 */
export const Scene01WelcomeBeat = ({ frame, fps }) => {
  const wrap = getBeatState(frame, fps, 0.2, 7.6, { exitFrames: 10 });
  if (!wrap.visible) return null;

  const tile1 = getBeatState(frame, fps, 1.8, 7.6, { enterDistance: 18, exitFrames: 9 });
  const tile2 = getBeatState(frame, fps, 4.1, 7.6, { enterDistance: 18, exitFrames: 9 });
  const tile3 = getBeatState(frame, fps, 5.7, 7.6, { enterDistance: 18, exitFrames: 9 });

  const tiles = [
    {
      st: tile1,
      sticker: "books",
      title: "المراجعة الشاملة",
      sub: "تغطية 100% للمنهج",
      accent: "#4F46E5",
      bg: "#EEF2FF",
    },
    {
      st: tile2,
      sticker: "optical_disk",
      title: "قواعد البيانات",
      sub: "الفصل الأول · المفاهيم و ERD",
      accent: "#0284C7",
      bg: "#F0F9FF",
    },
    {
      st: tile3,
      sticker: "graduation_cap",
      title: "نظم معلومات الأعمال",
      sub: "شعبة BIS · الفرقة الثالثة",
      accent: "#059669",
      bg: "#ECFDF5",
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
        justifyContent: "center",
        gap: 16,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent="#4F46E544"
        bg="#FFFFFF"
        padding="20px 22px"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
          textAlign: "center",
        }}
      >
        <AnimatedSticker
          name="wave"
          size={84}
          delay={Math.round(0.2 * fps)}
          exitFrame={Math.round(7.3 * fps)}
          exitDuration={8}
          loop
          entrance="pop"
        />
        <div dir="rtl" style={{ fontFamily: FONT_AR }}>
          <div style={{ fontSize: 23, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
            أهلاً بكم في الفيديو الأول!
          </div>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: "#4F46E5", marginTop: 4 }}>
            رحلة سريعة ومنظمة لإتقان أساسيات قواعد البيانات والامتحان
          </div>
        </div>
      </SurfaceCard>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 11 }}>
        {tiles.map((t) => (
          <BeatLayer key={t.title} state={t.st}>
            <SurfaceCard
              borderAccent={`${t.accent}55`}
              bg={t.bg}
              padding="14px 10px"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: 7,
                height: "100%",
                boxSizing: "border-box",
              }}
            >
              <AnimatedSticker
                name={t.sticker}
                size={62}
                delay={t.st.startFrame}
                exitFrame={Math.round(7.3 * fps)}
                exitDuration={8}
                loop
                entrance="pop"
              />
              <div style={{ fontFamily: FONT_AR, fontSize: 15, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
                {t.title}
              </div>
              <div style={{ fontFamily: FONT_AR, fontSize: 12, fontWeight: 700, color: t.accent }}>
                {t.sub}
              </div>
            </SurfaceCard>
          </BeatLayer>
        ))}
      </div>
    </BeatLayer>
  );
};

/**
 * Beat 1B (8.0s -> 19.5s): Real-World Data Apps showcase (Phone Apps, Banks, Universities)
 * + Data Artery Pulse + Compare Tease filling the lower half right before Compare Cards enter at 19.8s.
 */
export const Scene01AppsBeat = ({ frame, fps }) => {
  const wrap = getBeatState(frame, fps, 8.0, 19.5, { exitFrames: 10 });
  if (!wrap.visible) return null;

  const appCard = getBeatState(frame, fps, 9.0, 19.5, { enterDistance: 18, exitFrames: 9 });
  const bankCard = getBeatState(frame, fps, 11.3, 19.5, { enterDistance: 18, exitFrames: 9 });
  const uniCard = getBeatState(frame, fps, 12.0, 19.5, { enterDistance: 18, exitFrames: 9 });
  const arteryBeat = getBeatState(frame, fps, 13.8, 16.4, { enterDistance: 14, exitFrames: 7 });
  const compareTease = getBeatState(frame, fps, 16.4, 19.5, { enterDistance: 14, exitFrames: 8 });

  const items = [
    {
      st: appCard,
      sticker: "laptop",
      title: "تطبيقات الهاتف",
      sub: "تطبيقاتك اليومية",
      accent: "#4F46E5",
      bg: "#EEF2FF",
    },
    {
      st: bankCard,
      sticker: "coin",
      title: "البنوك والمصارف",
      sub: "حسابات ومعاملات",
      accent: "#D97706",
      bg: "#FFFBEB",
    },
    {
      st: uniCard,
      sticker: "graduation_cap",
      title: "الجامعات والطلاب",
      sub: "مقررات ونتائج",
      accent: "#059669",
      bg: "#ECFDF5",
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
        justifyContent: "flex-start",
        gap: 11,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent="#4F46E538"
        bg="#FFFFFF"
        padding="10px 14px"
        style={{
          direction: "rtl",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: FONT_AR }}>
          <AnimatedSticker
            name="globe_africa"
            size={44}
            delay={Math.round(8.0 * fps)}
            exitFrame={Math.round(19.2 * fps)}
            exitDuration={8}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
          <div>
            <div style={{ fontSize: 15, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
              في عالم اليوم: أين نستخدم قواعد البيانات؟
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: LIGHT_THEME.textMuted }}>
              كل نظام رقمي حولك يعتمد على شريان واحد هو البيانات
            </div>
          </div>
        </div>
      </SurfaceCard>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
        {items.map((it) => (
          <BeatLayer key={it.title} state={it.st}>
            <SurfaceCard
              borderAccent={`${it.accent}55`}
              bg={it.bg}
              padding="12px 10px"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: 6,
              }}
            >
              <AnimatedSticker
                name={it.sticker}
                size={62}
                delay={it.st.startFrame}
                exitFrame={Math.round(19.2 * fps)}
                exitDuration={8}
                loop
                entrance="pop"
              />
              <div style={{ fontFamily: FONT_AR, fontSize: 14.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
                {it.title}
              </div>
              <div style={{ fontFamily: FONT_AR, fontSize: 12, fontWeight: 700, color: it.accent }}>
                {it.sub}
              </div>
            </SurfaceCard>
          </BeatLayer>
        ))}
      </div>

      <div style={{ position: "relative", minHeight: 62 }}>
        <BeatLayer state={arteryBeat} style={{ position: "absolute", inset: 0 }}>
          <SurfaceCard
            borderAccent="#4F46E5"
            bg="#EEF2FF"
            padding="9px 14px"
            style={{ direction: "rtl", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}
          >
            <AnimatedSticker
              name="zap"
              size={40}
              delay={arteryBeat.startFrame}
              exitFrame={Math.round(16.1 * fps)}
              exitDuration={6}
              loop
              entrance="pop"
            />
            <span dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 15, fontWeight: 900, color: "#1E1B4B" }}>
              كلها تعتمد على شريان واحد هو: البيانات <Ltr accent="#4F46E5">Data</Ltr>
            </span>
          </SurfaceCard>
        </BeatLayer>

        <BeatLayer state={compareTease} style={{ position: "absolute", inset: 0 }}>
          <SurfaceCard
            borderAccent="#0284C7"
            bg="#F0F9FF"
            padding="9px 14px"
            style={{ direction: "rtl", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}
          >
            <AnimatedSticker
              name="balance_scale"
              size={42}
              delay={compareTease.startFrame}
              exitFrame={Math.round(19.2 * fps)}
              exitDuration={7}
              loop
              entrance="pop"
            />
            <span dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 15, fontWeight: 900, color: "#0369A1" }}>
              لكن أولاً: ما الفرق بين البيانات الخام والمعلومات؟
            </span>
          </SurfaceCard>
        </BeatLayer>
      </div>
    </BeatLayer>
  );
};

/**
 * Beat 1C (19.8s -> 24.45s): Raw Data sticker illustration occupying the empty
 * LEFT compare column while only Data card is revealed on the right, exiting
 * right before the Information card arrives at 24.6s.
 */
export const Scene01RawDataSideBeat = ({ frame, fps }) => {
  const st = getBeatState(frame, fps, 19.8, 24.45, { enterDistance: 18, exitFrames: 8 });
  if (!st.visible) return null;

  return (
    <BeatLayer
      state={st}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent="#4F46E555"
        bg="#FFFFFF"
        padding="13px 14px"
        style={{
          height: "100%",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <AnimatedSticker
            name="package_box"
            size={62}
            delay={st.startFrame}
            exitFrame={Math.round(24.15 * fps)}
            exitDuration={7}
            loop
            entrance="pop"
          />
          <AnimatedSticker
            name="question_mark"
            size={38}
            delay={Math.round(21.2 * fps)}
            exitFrame={Math.round(24.15 * fps)}
            exitDuration={7}
            loop
            entrance="pop"
          />
        </div>
        <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 14.5, fontWeight: 900, color: "#4F46E5" }}>
          مادة خام قبل المعالجة
        </div>
        <div dir="ltr" style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
          {["92", "Ahmed", "010...", "BIS"].map((tok) => (
            <span
              key={tok}
              style={{
                fontFamily: FONT_MONO,
                fontSize: 12,
                fontWeight: 800,
                background: "#EEF2FF",
                color: "#3730A3",
                border: "1px dashed #6366F1",
                borderRadius: 8,
                padding: "3px 8px",
              }}
            >
              {tok}
            </span>
          ))}
        </div>
        <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 12, fontWeight: 700, color: LIGHT_THEME.textMuted }}>
          أرقام وكلمات منفردة لا تعطي قراراً وحدها
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

/**
 * Beat 1D (24.7s -> 30.8s): Animated Processing -> Decision story strip filling
 * the empty bottom callout slot right before the Database CalloutBanner enters at 31.0s.
 */
export const Scene01DecisionBottomBeat = ({ frame, fps }) => {
  const st = getBeatState(frame, fps, 24.7, 30.85, { enterDistance: 16, exitFrames: 8 });
  if (!st.visible) return null;

  const showTarget = frame >= Math.round(28.2 * fps);

  return (
    <BeatLayer
      state={st}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent="#059669"
        bg="#ECFDF5"
        padding="8px 14px"
        style={{
          direction: "rtl",
          height: "100%",
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: FONT_AR }}>
          <AnimatedSticker
            name="gear"
            size={42}
            delay={st.startFrame}
            exitFrame={Math.round(30.55 * fps)}
            exitDuration={7}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
          <span style={{ fontSize: 14, fontWeight: 900, color: "#065F46" }}>
            {showTarget
              ? "بيانات معالجة ومنظمة ← قرار إداري ذكي ودقيق!"
              : "معالجة وتنظيم البيانات الخام لتحويلها إلى معنى مفيد..."}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
          <AnimatedSticker
            name="chart_up"
            size={40}
            delay={Math.round(26.5 * fps)}
            exitFrame={Math.round(30.55 * fps)}
            exitDuration={7}
            loop
            entrance="pop"
          />
          {showTarget && (
            <AnimatedSticker
              name="target"
              size={40}
              delay={Math.round(28.2 * fps)}
              exitFrame={Math.round(30.55 * fps)}
              exitDuration={7}
              loop
              entrance="pop"
            />
          )}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 02 STORY BEATS (fills huge empty lower 60% during 00:00.3 -> 00:24.2)
// =========================================================================

/**
 * Scene 02 Live Hierarchy Visual Builder:
 * - 0.3s -> 4.5s: Intro teaser with optical_disk + magnifying_glass stickers
 * - 4.6s -> 19.5s: Live Animated Mini-Table visually building Field (Column) -> Record (Row) -> Table (All Rows)
 * - 19.6s -> 24.2s: MS Access 5-objects teaser with laptop + books stickers
 * Cleanly unmounts at 24.25s BEFORE the 5 Access Object cards enter at 24.5s!
 */
export const Scene02HierarchyStoryBeat = ({ frame, fps }) => {
  const introSt = getBeatState(frame, fps, 0.3, 4.55, { enterDistance: 18, exitFrames: 8 });
  const tableSt = getBeatState(frame, fps, 4.6, 19.5, { enterDistance: 18, exitFrames: 9 });
  const accessTeaseSt = getBeatState(frame, fps, 19.6, 24.25, { enterDistance: 18, exitFrames: 9 });

  if (!introSt.visible && !tableSt.visible && !accessTeaseSt.visible) {
    return null;
  }

  const isFieldStep = frame >= Math.round(4.6 * fps) && frame < Math.round(10.2 * fps);
  const isRecordStep = frame >= Math.round(10.2 * fps) && frame < Math.round(15.1 * fps);
  const isTableStep = frame >= Math.round(15.1 * fps);

  const row1St = getBeatState(frame, fps, 10.2, 19.5, { enterDistance: 12, scaleFrom: 0.96, exitFrames: 8 });
  const row2St = getBeatState(frame, fps, 15.2, 19.5, { enterDistance: 12, scaleFrom: 0.96, exitFrames: 8 });
  const row3St = getBeatState(frame, fps, 16.0, 19.5, { enterDistance: 12, scaleFrom: 0.96, exitFrames: 8 });

  const stepMeta = isTableStep
    ? {
        sticker: "bar_chart",
        badge: "٣. الملف / الجدول (Table)",
        desc: "مجموعة السجلات المرتبطة معاً داخل جدول الطلاب",
        accent: "#059669",
        bg: "#ECFDF5",
      }
    : isRecordStep
      ? {
          sticker: "linked_paperclips",
          badge: "٢. السجل / الصف (Record)",
          desc: "صف واحد يجمع كل حقول طالب أو عنصر واحد",
          accent: "#4F46E5",
          bg: "#EEF2FF",
        }
      : {
          sticker: "writing_hand",
          badge: "١. الحقل / العمود (Field)",
          desc: "يمثل صفة واحدة فقط مثل الاسم أو رقم الهاتف",
          accent: "#0284C7",
          bg: "#F0F9FF",
        };

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      {/* 0.3s -> 4.55s: Intro teaser */}
      <BeatLayer
        state={introSt}
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <SurfaceCard
          borderAccent="#0284C755"
          bg="#FFFFFF"
          padding="24px 26px"
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            textAlign: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <AnimatedSticker
              name="optical_disk"
              size={72}
              delay={introSt.startFrame}
              exitFrame={Math.round(4.25 * fps)}
              exitDuration={7}
              loop
              entrance="pop"
            />
            <AnimatedSticker
              name="magnifying_glass"
              size={66}
              delay={Math.round(1.0 * fps)}
              exitFrame={Math.round(4.25 * fps)}
              exitDuration={7}
              loop
              entrance="pop"
            />
          </div>
          <div dir="rtl" style={{ fontFamily: FONT_AR }}>
            <div style={{ fontSize: 21, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
              كيف تُبنى قاعدة البيانات من الداخل؟
            </div>
            <div style={{ fontSize: 14.5, fontWeight: 700, color: "#0284C7", marginTop: 4 }}>
              شاهد التسلسل الهرمي يتحول من حقل ← سجل ← جدول كامل
            </div>
          </div>
        </SurfaceCard>
      </BeatLayer>

      {/* 4.6s -> 19.5s: Live Animated Mini-Table Builder */}
      <BeatLayer
        state={tableSt}
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          gap: 11,
        }}
      >
        <SurfaceCard
          borderAccent={stepMeta.accent}
          bg={stepMeta.bg}
          padding="11px 16px"
          style={{
            direction: "rtl",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: FONT_AR }}>
            <AnimatedSticker
              key={stepMeta.sticker}
              name={stepMeta.sticker}
              size={50}
              delay={
                isTableStep
                  ? Math.round(15.1 * fps)
                  : isRecordStep
                    ? Math.round(10.2 * fps)
                    : Math.round(4.6 * fps)
              }
              exitFrame={Math.round(19.2 * fps)}
              exitDuration={8}
              loop
              entrance="pop"
              style={{ flexShrink: 0 }}
            />
            <div>
              <div style={{ fontSize: 16, fontWeight: 900, color: stepMeta.accent }}>
                {stepMeta.badge}
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: LIGHT_THEME.textPrimary, marginTop: 2 }}>
                {stepMeta.desc}
              </div>
            </div>
          </div>
          {isTableStep && (
            <AnimatedSticker
              name="check_mark"
              size={42}
              delay={Math.round(16.2 * fps)}
              exitFrame={Math.round(19.2 * fps)}
              exitDuration={8}
              loop={false}
              entrance="pop"
              style={{ flexShrink: 0 }}
            />
          )}
        </SurfaceCard>

        <SurfaceCard
          borderAccent={isTableStep ? "#059669" : "#CBD5E1"}
          bg="#FFFFFF"
          padding="14px 16px"
          style={{
            boxShadow: isTableStep ? "0 12px 28px -6px rgba(5, 150, 105, 0.25), 0 0 0 2px rgba(5,150,105,0.22)" : undefined,
          }}
        >
          <div
            dir="rtl"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 10,
              fontFamily: FONT_AR,
            }}
          >
            <span style={{ fontSize: 14.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
              مثال عملي: جدول الطلاب <Ltr accent="#059669">Students Table</Ltr>
            </span>
            <span
              style={{
                background: `${stepMeta.accent}18`,
                color: stepMeta.accent,
                border: `1px solid ${stepMeta.accent}44`,
                borderRadius: 999,
                padding: "2px 10px",
                fontSize: 12,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              {isTableStep ? "ملف / جدول متكامل" : isRecordStep ? "صف كامل = سجل واحد" : "عمود = صفة واحدة"}
            </span>
          </div>

          <div
            dir="rtl"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.6fr 1.6fr",
              gap: 7,
              fontFamily: FONT_AR,
              textAlign: "center",
            }}
          >
            {/* Header Row */}
            {[
              { label: "الكود (ID)", hi: false },
              { label: "الاسم (Name)", hi: isFieldStep },
              { label: "رقم الهاتف (Phone)", hi: isFieldStep },
            ].map((col) => (
              <div
                key={col.label}
                style={{
                  background: col.hi ? "#0284C7" : "#F1F5F9",
                  color: col.hi ? "#FFFFFF" : "#334155",
                  border: `2px solid ${col.hi ? "#0369A1" : "#CBD5E1"}`,
                  borderRadius: 10,
                  padding: "9px 8px",
                  fontSize: 13.5,
                  fontWeight: 900,
                  boxShadow: col.hi ? "0 6px 14px -4px rgba(2,132,199,0.45)" : undefined,
                }}
              >
                {col.label}
              </div>
            ))}

            {/* Field-only preview ghost cells during 4.6 -> 10.2s */}
            {isFieldStep && (
              <>
                <div style={{ background: "#F8FAFC", border: "1.5px dashed #CBD5E1", borderRadius: 10, padding: "11px 8px", color: "#94A3B8", fontSize: 13, fontWeight: 700 }}>
                  101
                </div>
                <div style={{ background: "#E0F2FE", border: "2px solid #0284C7", borderRadius: 10, padding: "11px 8px", color: "#0369A1", fontSize: 14, fontWeight: 900 }}>
                  أحمد علي
                </div>
                <div style={{ background: "#E0F2FE", border: "2px solid #0284C7", borderRadius: 10, padding: "11px 8px", color: "#0369A1", fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800 }}>
                  010-1234-567
                </div>
              </>
            )}

            {/* Row 1 (enters at 10.2s when Record is spoken) */}
            {row1St.visible && (
              <div
                style={{
                  gridColumn: "1 / -1",
                  display: "grid",
                  gridTemplateColumns: "1fr 1.6fr 1.6fr",
                  gap: 7,
                  opacity: row1St.opacity,
                  transform: `translateY(${row1St.translateY.toFixed(1)}px) scale(${row1St.scale.toFixed(4)})`,
                  background: isRecordStep ? "#EEF2FF" : isTableStep ? "#ECFDF5" : "#FFFFFF",
                  border: `2px solid ${isRecordStep ? "#4F46E5" : isTableStep ? "#10B981" : "#E2E8F0"}`,
                  borderRadius: 12,
                  padding: "8px 6px",
                  boxShadow: isRecordStep ? "0 8px 18px -6px rgba(79,70,229,0.38)" : undefined,
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 13.5, fontWeight: 900, color: "#4F46E5" }}>101</span>
                <span style={{ fontSize: 14, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>أحمد علي</span>
                <span dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>010-1234-567</span>
              </div>
            )}

            {/* Row 2 & Row 3 (enter at 15.2s when Table is spoken) */}
            {row2St.visible && (
              <div
                style={{
                  gridColumn: "1 / -1",
                  display: "grid",
                  gridTemplateColumns: "1fr 1.6fr 1.6fr",
                  gap: 7,
                  opacity: row2St.opacity,
                  transform: `translateY(${row2St.translateY.toFixed(1)}px) scale(${row2St.scale.toFixed(4)})`,
                  background: "#ECFDF5",
                  border: "1.5px solid #10B98166",
                  borderRadius: 12,
                  padding: "8px 6px",
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 13.5, fontWeight: 900, color: "#059669" }}>102</span>
                <span style={{ fontSize: 14, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>سارة حسن</span>
                <span dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>011-9876-543</span>
              </div>
            )}

            {row3St.visible && (
              <div
                style={{
                  gridColumn: "1 / -1",
                  display: "grid",
                  gridTemplateColumns: "1fr 1.6fr 1.6fr",
                  gap: 7,
                  opacity: row3St.opacity,
                  transform: `translateY(${row3St.translateY.toFixed(1)}px) scale(${row3St.scale.toFixed(4)})`,
                  background: "#ECFDF5",
                  border: "1.5px solid #10B98166",
                  borderRadius: 12,
                  padding: "8px 6px",
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 13.5, fontWeight: 900, color: "#059669" }}>103</span>
                <span style={{ fontSize: 14, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>عمر طارق</span>
                <span dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>012-5558-899</span>
              </div>
            )}
          </div>
        </SurfaceCard>
      </BeatLayer>

      {/* 19.6s -> 24.25s: MS Access 5-Objects Teaser right before the 5 cards pop in at 24.5s */}
      <BeatLayer
        state={accessTeaseSt}
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <SurfaceCard
          borderAccent="#4F46E566"
          bg="#EEF2FF"
          padding="24px 26px"
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            textAlign: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <AnimatedSticker
              name="laptop"
              size={72}
              delay={accessTeaseSt.startFrame}
              exitFrame={Math.round(23.95 * fps)}
              exitDuration={7}
              loop
              entrance="pop"
            />
            <AnimatedSticker
              name="books"
              size={68}
              delay={Math.round(20.6 * fps)}
              exitFrame={Math.round(23.95 * fps)}
              exitDuration={7}
              loop
              entrance="pop"
            />
          </div>
          <div dir="rtl" style={{ fontFamily: FONT_AR }}>
            <div style={{ fontSize: 20, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
              في بيئات العمل مثل <Ltr accent="#4F46E5">MS Access</Ltr>
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#4F46E5", marginTop: 4 }}>
              نتعامل مع ٥ كائنات رئيسية لإدارة قاعدتك...
            </div>
          </div>
        </SurfaceCard>
      </BeatLayer>
    </div>
  );
};

/**
 * Scene 02 Lower Spotlight (24.5s -> 34.7s): fills the empty examCallout + dbmsCard space
 * while the 5 MS Access object cards pop in one-by-one, morphing a live micro-demo per spoken object
 * and exiting cleanly BEFORE examCallout enters at 35.0s.
 */
export const Scene02AccessSpotlightBeat = ({ frame, fps }) => {
  const wrap = getBeatState(frame, fps, 24.5, 34.7, { enterDistance: 16, exitFrames: 9 });
  if (!wrap.visible) return null;

  const isQueries = frame >= Math.round(26.55 * fps) && frame < Math.round(28.85 * fps);
  const isForms = frame >= Math.round(28.85 * fps) && frame < Math.round(30.75 * fps);
  const isReports = frame >= Math.round(30.75 * fps) && frame < Math.round(32.25 * fps);
  const isRelations = frame >= Math.round(32.25 * fps);

  const meta = isRelations
    ? {
        key: "rel",
        sticker: "linked_paperclips",
        title: "٥. العلاقات (Relations): ربط الجداول بمفاتيح مشتركة",
        pill: "PK ↔ FK",
        code: "Students.Dept_ID  ──(1:M)──▶  Departments.Dept_ID",
        accent: "#7C3AED",
        bg: "#F5F3FF",
      }
    : isReports
      ? {
          key: "rep",
          sticker: "printer",
          title: "٤. التقارير (Reports): تنسيق النتائج للطباعة",
          pill: "Print Ready",
          code: "كشف درجات الطلاب · الفصل الأول (PDF / طباعة)",
          accent: "#D97706",
          bg: "#FFFBEB",
        }
      : isForms
        ? {
            key: "frm",
            sticker: "writing_hand",
            title: "٣. النماذج (Forms): واجهات إدخال سهلة للمستخدم",
            pill: "Data Entry UI",
            code: "[ كود الطالب: 104 ]  [ الاسم: مريم ]  [ حفظ ✓ ]",
            accent: "#059669",
            bg: "#ECFDF5",
          }
        : isQueries
          ? {
              key: "qry",
              sticker: "magnifying_glass",
              title: "٢. الاستعلامات (Queries): البحث والتصفية الذكية",
              pill: "SQL Filter",
              code: "SELECT Name FROM Students WHERE GPA > 3.5;",
              accent: "#4F46E5",
              bg: "#EEF2FF",
            }
          : {
              key: "tbl",
              sticker: "bar_chart",
              title: "١. الجداول (Tables): وعاء تخزين البيانات في صفوف وأعمدة",
              pill: "Core Storage",
              code: "ID | Name | Dept | Phone   ←  أساس قاعدة البيانات",
              accent: "#0284C7",
              bg: "#F0F9FF",
            };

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
        borderAccent={meta.accent}
        bg={meta.bg}
        padding="16px 18px"
        style={{
          direction: "rtl",
          width: "100%",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: FONT_AR }}>
            <AnimatedSticker
              key={meta.key}
              name={meta.sticker}
              size={58}
              delay={wrap.startFrame}
              exitFrame={Math.round(34.4 * fps)}
              exitDuration={8}
              loop
              entrance="pop"
              style={{ flexShrink: 0 }}
            />
            <div style={{ fontSize: 16.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
              {meta.title}
            </div>
          </div>
          <span
            dir="ltr"
            style={{
              fontFamily: FONT_MONO,
              fontSize: 12,
              fontWeight: 900,
              color: "#FFFFFF",
              background: meta.accent,
              borderRadius: 999,
              padding: "4px 12px",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            {meta.pill}
          </span>
        </div>

        <div
          dir={isQueries || isRelations ? "ltr" : "rtl"}
          style={{
            background: "#FFFFFF",
            border: `1.5px dashed ${meta.accent}66`,
            borderRadius: 12,
            padding: "11px 14px",
            textAlign: "center",
            fontFamily: isQueries || isRelations ? FONT_MONO : FONT_AR,
            fontSize: 13.5,
            fontWeight: 800,
            color: meta.accent,
          }}
        >
          {meta.code}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 03 STORY BEATS (3-Level ANSI-SPARC Architecture)
// =========================================================================

/**
 * Beat 3A (0.2s -> 7.45s): Architecture Intro filling stage below Header
 * while narrator says: "لفهم كيف يعمل نظام إدارة قواعد البيانات من الداخل، قسم العلماء معماريته إلى ثلاثة مستويات رئيسية"
 */
export const Scene03IntroBeat = ({ frame, fps }) => {
  const wrap = getBeatState(frame, fps, 0.2, 7.45, { exitFrames: 9 });
  if (!wrap.visible) return null;

  const chip1 = getBeatState(frame, fps, 5.2, 7.45, { enterDistance: 12, exitFrames: 7 });
  const chip2 = getBeatState(frame, fps, 5.6, 7.45, { enterDistance: 12, exitFrames: 7 });
  const chip3 = getBeatState(frame, fps, 6.0, 7.45, { enterDistance: 12, exitFrames: 7 });

  return (
    <BeatLayer
      state={wrap}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 14,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent="#0284C755"
        bg="#FFFFFF"
        padding="22px 24px"
        style={{
          direction: "rtl",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <AnimatedSticker
            name="magnifying_glass"
            size={68}
            delay={wrap.startFrame}
            exitFrame={Math.round(7.15 * fps)}
            exitDuration={8}
            loop
            entrance="pop"
          />
          <AnimatedSticker
            name="gear"
            size={68}
            delay={Math.round(1.4 * fps)}
            exitFrame={Math.round(7.15 * fps)}
            exitDuration={8}
            loop
            entrance="pop"
          />
        </div>
        <div style={{ fontFamily: FONT_AR }}>
          <div style={{ fontSize: 21, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
            كيف يعمل نظام الـ <Ltr accent="#0284C7">DBMS</Ltr> من الداخل؟
          </div>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: "#0284C7", marginTop: 4 }}>
            قسّم العلماء معماريته إلى ٣ مستويات رئيسية لفصل الشاشة عن الأقراص
          </div>
        </div>
      </SurfaceCard>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
        {[
          { st: chip1, num: "01", label: "المستوى الخارجي", col: "#4F46E5", bg: "#EEF2FF" },
          { st: chip2, num: "02", label: "المستوى المفاهيمي", col: "#0284C7", bg: "#F0F9FF" },
          { st: chip3, num: "03", label: "المستوى الداخلي", col: "#059669", bg: "#ECFDF5" },
        ].map((c) => (
          <BeatLayer key={c.num} state={c.st}>
            <SurfaceCard
              borderAccent={c.col}
              bg={c.bg}
              padding="12px 10px"
              style={{ textAlign: "center", fontFamily: FONT_AR }}
            >
              <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 900, color: c.col }}>
                {c.num}
              </div>
              <div style={{ fontSize: 14.5, fontWeight: 900, color: LIGHT_THEME.textPrimary, marginTop: 3 }}>
                {c.label}
              </div>
            </SurfaceCard>
          </BeatLayer>
        ))}
      </div>
    </BeatLayer>
  );
};

/**
 * Beat 3B (7.8s -> 16.95s): External Level visual mockup occupying empty Layer 02+03 space
 * while External Level is spoken, exiting cleanly BEFORE Layer 02 enters at 17.2s.
 */
export const Scene03ExternalMockBeat = ({ frame, fps }) => {
  const wrap = getBeatState(frame, fps, 7.8, 17.05, { enterDistance: 18, exitFrames: 9 });
  if (!wrap.visible) return null;

  const t1 = getBeatState(frame, fps, 8.1, 17.05, { enterDistance: 12, exitFrames: 8 });
  const t2 = getBeatState(frame, fps, 10.2, 17.05, { enterDistance: 12, exitFrames: 8 });
  const t3 = getBeatState(frame, fps, 12.2, 17.05, { enterDistance: 12, exitFrames: 8 });
  const endF = Math.round(16.75 * fps);

  return (
    <BeatLayer
      state={wrap}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 11,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent="#4F46E566"
        bg="#EEF2FF"
        padding="14px 16px"
        style={{
          direction: "rtl",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: FONT_AR }}>
          <AnimatedSticker name="laptop" size={58} delay={wrap.startFrame} exitFrame={endF} exitDuration={8} loop entrance="pop" style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 16, fontWeight: 900, color: "#312E81" }}>
              ما يراه المستخدم والمبرمج يومياً (<Ltr accent="#4F46E5">View Level</Ltr>)
            </div>
            <div style={{ fontSize: 13.2, fontWeight: 700, color: "#4F46E5", marginTop: 2 }}>
              واجهات التطبيقات، شاشات الإدخال، وتقارير العرض دون تعقيد الأقراص
            </div>
          </div>
        </div>
        <AnimatedSticker name="eyes" size={48} delay={Math.round(9.5 * fps)} exitFrame={endF} exitDuration={8} loop entrance="pop" style={{ flexShrink: 0 }} />
      </SurfaceCard>

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 9 }}>
        {[
          { st: t1, sticker: "graduation_cap", title: "بوابة الطالب", sub: "عرض الدرجات والمقررات", col: "#4F46E5", bg: "#FFFFFF" },
          { st: t2, sticker: "writing_hand", title: "شاشة الموظف", sub: "نماذج إدخال البيانات", col: "#0284C7", bg: "#F0F9FF" },
          { st: t3, sticker: "bar_chart", title: "تقرير الإدارة", sub: "ملخصات واستعلامات", col: "#059669", bg: "#ECFDF5" },
        ].map((item) =>
          item.st.visible ? (
            <BeatLayer key={item.title} state={item.st}>
              <SurfaceCard
                borderAccent={`${item.col}55`}
                bg={item.bg}
                padding="12px 10px"
                style={{
                  direction: "rtl",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 6,
                  fontFamily: FONT_AR,
                }}
              >
                <AnimatedSticker name={item.sticker} size={44} delay={item.st.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
                <div style={{ fontSize: 13.8, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{item.title}</div>
                <div style={{ fontSize: 11.8, fontWeight: 700, color: item.col }}>{item.sub}</div>
              </SurfaceCard>
            </BeatLayer>
          ) : (
            <div key={item.title} />
          )
        )}
      </div>

      <SurfaceCard
        borderAccent="#4F46E544"
        bg="#FFFFFF"
        padding="9px 14px"
        style={{ direction: "rtl", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
      >
        <AnimatedSticker name="sparkles" size={28} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        <span style={{ fontFamily: FONT_AR, fontSize: 13.2, fontWeight: 900, color: "#4F46E5" }}>
          كل فئة مستخدمين ترى فقط الجزء الذي تحتاجه من البيانات
        </span>
      </SurfaceCard>
    </BeatLayer>
  );
};

/**
 * Beat 3C (17.3s -> 29.65s): Conceptual Level blueprint occupying empty Layer 03+Callout space,
 * lighting up Kiyanat / Sifat / Relations / Security chips as spoken, exiting BEFORE Layer 03 at 29.9s.
 */
export const Scene03ConceptualBlueprintBeat = ({ frame, fps }) => {
  const wrap = getBeatState(frame, fps, 17.3, 29.65, { enterDistance: 18, exitFrames: 9 });
  if (!wrap.visible) return null;

  const chips = [
    { label: "الكينونات", enter: 25.2, col: "#4F46E5", bg: "#EEF2FF" },
    { label: "والصفات", enter: 25.9, col: "#0284C7", bg: "#F0F9FF" },
    { label: "والعلاقات", enter: 26.5, col: "#059669", bg: "#ECFDF5" },
    { label: "السلامة والسرية 🔒", enter: 27.5, col: "#DC2626", bg: "#FEF2F2" },
  ];

  return (
    <BeatLayer
      state={wrap}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        gap: 10,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent="#0284C7"
        bg="#F0F9FF"
        padding="14px 18px"
        style={{
          direction: "rtl",
          display: "flex",
          flexDirection: "column",
          gap: 11,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11, fontFamily: FONT_AR }}>
            <AnimatedSticker
              name="pencil"
              size={50}
              delay={wrap.startFrame}
              exitFrame={Math.round(29.35 * fps)}
              exitDuration={8}
              loop
              entrance="pop"
              style={{ flexShrink: 0 }}
            />
            <div>
              <div style={{ fontSize: 15.5, fontWeight: 900, color: "#0369A1" }}>
                المرحلة الوسيطة — يصممها مصمم قاعدة البيانات
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>
                البنية المنطقية الكاملة وقواعد حماية البيانات:
              </div>
            </div>
          </div>
          <AnimatedSticker
            name="locked"
            size={44}
            delay={Math.round(27.5 * fps)}
            exitFrame={Math.round(29.35 * fps)}
            exitDuration={8}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </div>

        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {chips.map((ch) => {
            const cSt = getBeatState(frame, fps, ch.enter, 29.65, { enterDistance: 12, exitFrames: 8 });
            if (!cSt.visible) return <div key={ch.label} />;
            return (
              <BeatLayer key={ch.label} state={cSt}>
                <div
                  style={{
                    background: ch.bg,
                    border: `1.5px solid ${ch.col}`,
                    borderRadius: 10,
                    padding: "7px 6px",
                    textAlign: "center",
                    fontFamily: FONT_AR,
                    fontSize: 13,
                    fontWeight: 900,
                    color: ch.col,
                  }}
                >
                  {ch.label}
                </div>
              </BeatLayer>
            );
          })}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

/**
 * Beat 3D (30.0s -> 41.95s): Internal/Physical Storage Strip filling bottom Callout slot
 * while Physical Level (OS, disks, indexes) is spoken, exiting BEFORE independenceCallout at 42.2s.
 */
export const Scene03PhysicalStripBeat = ({ frame, fps }) => {
  const wrap = getBeatState(frame, fps, 30.0, 41.95, { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;

  return (
    <BeatLayer
      state={wrap}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent="#059669"
        bg="#ECFDF5"
        padding="9px 14px"
        style={{
          direction: "rtl",
          height: "100%",
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: FONT_AR }}>
          <AnimatedSticker
            name="optical_disk"
            size={40}
            delay={wrap.startFrame}
            exitFrame={Math.round(41.65 * fps)}
            exitDuration={7}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
          <span style={{ fontSize: 13.8, fontWeight: 900, color: "#065F46" }}>
            {frame >= Math.round(36.0 * fps)
              ? "عمليات رقمية ← أماكن تخزين فعلية وفهارس سريعة على الأقراص"
              : "الأقرب لنظام التشغيل وأقراص التخزين المادية"}
          </span>
        </div>
        <AnimatedSticker
          name="zap"
          size={36}
          delay={Math.round(36.0 * fps)}
          exitFrame={Math.round(41.65 * fps)}
          exitDuration={7}
          loop
          entrance="pop"
          style={{ flexShrink: 0 }}
        />
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 04 STORY BEATS (9 Official ERD Symbols)
// =========================================================================

/**
 * Beat 4A (0.2s -> 4.8s): Blueprint Intro filling stage below Header before Row 1 starts.
 */
export const Scene04BlueprintIntroBeat = ({ frame, fps }) => {
  const wrap = getBeatState(frame, fps, 0.2, 4.8, { exitFrames: 8 });
  if (!wrap.visible) return null;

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
        borderAccent="#7C3AED55"
        bg="#FFFFFF"
        padding="26px 28px"
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 14,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <AnimatedSticker
            name="pencil"
            size={76}
            delay={wrap.startFrame}
            exitFrame={Math.round(4.5 * fps)}
            exitDuration={7}
            loop
            entrance="pop"
          />
          <AnimatedSticker
            name="laptop"
            size={72}
            delay={Math.round(1.6 * fps)}
            exitFrame={Math.round(4.5 * fps)}
            exitDuration={7}
            loop
            entrance="pop"
          />
        </div>
        <div dir="rtl" style={{ fontFamily: FONT_AR }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
            قبل كتابة سطر كود واحد...
          </div>
          <div style={{ fontSize: 15.5, fontWeight: 700, color: "#7C3AED", marginTop: 5 }}>
            نرسم خريطة النظام كاملة باستخدام نموذج <Ltr accent="#7C3AED">ERD</Ltr>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

/**
 * Beat 4B (5.0s -> 30.15s): Entity Live Visual Builder filling Rows 2+3+Callout
 * while only Row 1 entities/relationships appear:
 * - 5.0 -> 8.0s: ERD Map Overview (3 building blocks preview)
 * - 8.0 -> 15.4s: Tangible (Student) vs Intangible (Course/Activity) entities
 * - 15.5 -> 21.8s: Strong Entity spotlight (Single Rectangle + PK)
 * - 22.0 -> 30.15s: Weak Entity spotlight (Double Rectangle Employee -> Dependents)
 */
export const Scene04EntityLiveBeat = ({ frame, fps }) => {
  const wrap = getBeatState(frame, fps, 5.0, 30.15, { enterDistance: 16, exitFrames: 9 });
  if (!wrap.visible) return null;

  const mapBeat = getBeatState(frame, fps, 5.0, 7.95, { enterDistance: 14, exitFrames: 7 });
  const kindBeat = getBeatState(frame, fps, 8.0, 15.45, { enterDistance: 14, exitFrames: 8 });
  const strongBeat = getBeatState(frame, fps, 15.5, 21.85, { enterDistance: 14, exitFrames: 8 });
  const weakBeat = getBeatState(frame, fps, 22.0, 30.15, { enterDistance: 14, exitFrames: 9 });

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <BeatLayer state={mapBeat} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center" }}>
        <SurfaceCard borderAccent="#0284C755" bg="#F0F9FF" padding="20px 22px" style={{ direction: "rtl", width: "100%", textAlign: "center", fontFamily: FONT_AR }}>
          <div style={{ fontSize: 19, fontWeight: 900, color: "#0369A1" }}>
            خريطة نموذج علاقات الكيانات (<Ltr accent="#0284C7">ERD</Ltr>)
          </div>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: LIGHT_THEME.textSecondary, marginTop: 6 }}>
            تتكون من ٣ لبنات أساسية: الكينونات (مستطيل) · العلاقات (معين) · الصفات (بيضوي)
          </div>
        </SurfaceCard>
      </BeatLayer>

      <BeatLayer state={kindBeat} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div dir="rtl" style={{ textAlign: "center", fontFamily: FONT_AR, fontSize: 16, fontWeight: 900, color: "#4F46E5" }}>
          الكينونة (Entity): أي شيء مادي أو معنوي نريد تخزين بياناته
        </div>
        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <SurfaceCard borderAccent="#4F46E5" bg="#EEF2FF" padding="16px 14px" style={{ textAlign: "center", fontFamily: FONT_AR }}>
            <AnimatedSticker name="graduation_cap" size={64} delay={kindBeat.startFrame} exitFrame={Math.round(15.15 * fps)} exitDuration={7} loop entrance="pop" />
            <div style={{ fontSize: 16.5, fontWeight: 900, color: "#1E1B4B", marginTop: 6 }}>كيان مادي ملموس</div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: "#4F46E5", marginTop: 3 }}>مثل: الطالب أو الموظف</div>
          </SurfaceCard>
          <SurfaceCard borderAccent="#0284C7" bg="#F0F9FF" padding="16px 14px" style={{ textAlign: "center", fontFamily: FONT_AR }}>
            <AnimatedSticker name="books" size={64} delay={Math.round(11.4 * fps)} exitFrame={Math.round(15.15 * fps)} exitDuration={7} loop entrance="pop" />
            <div style={{ fontSize: 16.5, fontWeight: 900, color: "#0C4A6E", marginTop: 6 }}>كيان معنوي أو نشاط</div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: "#0284C7", marginTop: 3 }}>مثل: الكورس أو التسجيل</div>
          </SurfaceCard>
        </div>
      </BeatLayer>

      <BeatLayer state={strongBeat} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center" }}>
        <SurfaceCard borderAccent="#4F46E5" bg="#EEF2FF" padding="20px 22px" style={{ direction: "rtl", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <AnimatedSticker name="muscle" size={56} delay={strongBeat.startFrame} exitFrame={Math.round(21.55 * fps)} exitDuration={7} loop entrance="pop" />
            <svg viewBox="0 0 220 56" style={{ width: 200, height: 52 }}>
              <rect x="10" y="6" width="200" height="44" rx="8" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="3.5" />
              <text x="110" y="34" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="16" fontWeight="900" fill="#1E1B4B">الطالب (مفتاح أساسي PK)</text>
            </svg>
            <AnimatedSticker name="locked" size={50} delay={Math.round(19.6 * fps)} exitFrame={Math.round(21.55 * fps)} exitDuration={7} loop entrance="pop" />
          </div>
          <div style={{ fontFamily: FONT_AR, fontSize: 15.5, fontWeight: 900, color: "#312E81" }}>
            مستطيل مفرد = كينونة قوية مستقلة بوجودها ولها مفتاح أساسي
          </div>
        </SurfaceCard>
      </BeatLayer>

      <BeatLayer state={weakBeat} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center" }}>
        <SurfaceCard borderAccent="#DC2626" bg="#FEF2F2" padding="18px 20px" style={{ direction: "rtl", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <AnimatedSticker name="house" size={56} delay={weakBeat.startFrame} exitFrame={Math.round(29.85 * fps)} exitDuration={8} loop entrance="pop" />
            <svg viewBox="0 0 380 62" style={{ width: 340, height: 56, direction: "ltr" }}>
              <rect x="6" y="10" width="122" height="42" rx="7" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2.5" />
              <text x="67" y="36" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13.5" fontWeight="900" fill="#1E1B4B">الموظف (قوية)</text>
              <line x1="128" y1="31" x2="210" y2="31" stroke="#DC2626" strokeWidth="2.8" strokeDasharray="5 4" />
              <polygon points="208,26 219,31 208,36" fill="#DC2626" />
              <rect x="220" y="6" width="154" height="50" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2.4" />
              <rect x="226" y="12" width="142" height="38" rx="5" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" />
              <text x="297" y="36" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13.5" fontWeight="900" fill="#991B1B">أبناء الموظفين</text>
            </svg>
            <AnimatedSticker name="linked_paperclips" size={50} delay={Math.round(27.0 * fps)} exitFrame={Math.round(29.85 * fps)} exitDuration={8} loop entrance="pop" />
          </div>
          <div style={{ fontFamily: FONT_AR, fontSize: 15.5, fontWeight: 900, color: "#991B1B" }}>
            مستطيل مزدوج = كينونة ضعيفة تعتمد في وجودها على كينونة قوية
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, width: "100%", fontFamily: FONT_AR }}>
            <div style={{ background: "#FFE4E6", border: "1.5px solid #FCA5A5", borderRadius: 11, padding: "10px 12px" }}>
              <div style={{ fontSize: 13.5, fontWeight: 900, color: "#991B1B" }}>شرط الوجود (Dependency)</div>
              <div style={{ fontSize: 12.2, fontWeight: 700, color: "#7F1D1D", marginTop: 2 }}>حذف الموظف يُنهي سجل أبنائه تلقائياً</div>
            </div>
            <div style={{ background: "#FFE4E6", border: "1.5px solid #FCA5A5", borderRadius: 11, padding: "10px 12px" }}>
              <div style={{ fontSize: 13.5, fontWeight: 900, color: "#991B1B" }}>المفتاح الجزئي (Partial Key)</div>
              <div style={{ fontSize: 12.2, fontWeight: 700, color: "#7F1D1D", marginTop: 2 }}>يحتاج مفتاح الكيان القوي لتمييز صفوفه</div>
            </div>
          </div>
          <div style={{ background: "#991B1B", color: "#FFFFFF", borderRadius: 999, padding: "5px 16px", fontFamily: FONT_AR, fontSize: 12.5, fontWeight: 900 }}>
            أمثلة امتحانية: الموظف ← الأبناء · الفاتورة ← تفاصيل الفاتورة
          </div>
        </SurfaceCard>
      </BeatLayer>
    </div>
  );
};

/**
 * Beat 4C (30.5s -> 41.1s): Attributes Intro & Spotlight occupying ONLY Row 3 while
 * Row 2 attributes/relations enter, exiting cleanly BEFORE Multi_Attr enters Row 3 at 41.4s.
 */
export const Scene04AttrIntroBeat = ({ frame, fps }) => {
  const wrap = getBeatState(frame, fps, 30.5, 41.1, { enterDistance: 16, exitFrames: 8 });
  if (!wrap.visible) return null;

  const isSimple = frame >= Math.round(35.1 * fps) && frame < Math.round(36.8 * fps);
  const isKey = frame >= Math.round(36.8 * fps);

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
        borderAccent={isKey ? "#B45309" : isSimple ? "#059669" : "#7C3AED"}
        bg={isKey ? "#FFFBEB" : isSimple ? "#ECFDF5" : "#F5F3FF"}
        padding="14px 18px"
        style={{
          direction: "rtl",
          width: "100%",
          height: "100%",
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 14,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: FONT_AR }}>
          <AnimatedSticker
            name={isKey ? "locked" : isSimple ? "sparkles" : "pencil"}
            key={isKey ? "key" : isSimple ? "smp" : "att"}
            size={54}
            delay={wrap.startFrame}
            exitFrame={Math.round(40.8 * fps)}
            exitDuration={7}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
          <div>
            <div style={{ fontSize: 16, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
              {isKey
                ? "الصفة المفتاحية: تحتها خط — لا تتكرر كالرقم القومي"
                : isSimple
                  ? "الصفة البسيطة: بيضوي مفرد كالعمر والاسم"
                  : "الصفات (Attributes) تُرسم بشكل بيضوي ولها ٥ أنواع!"}
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: isKey ? "#B45309" : isSimple ? "#059669" : "#7C3AED", marginTop: 2 }}>
              {isKey ? "تُميّز كل سجل في الكينونة بشكل فريد" : "بسيطة · مفتاحية · متعددة · مركبة · مشتقة"}
            </div>
          </div>
        </div>
        <svg viewBox="0 0 110 46" style={{ width: 92, height: 38, flexShrink: 0 }}>
          <ellipse cx="55" cy="23" rx="44" ry="17" fill="#FFFFFF" stroke={isKey ? "#B45309" : "#7C3AED"} strokeWidth="2.5" />
          <text
            x="55"
            y="27"
            textAnchor="middle"
            fontFamily="CairoLocal, sans-serif"
            fontSize="12"
            fontWeight="900"
            fill={isKey ? "#B45309" : "#7C3AED"}
            textDecoration={isKey ? "underline" : undefined}
          >
            {isKey ? "الرقم القومي" : "صفة"}
          </text>
        </svg>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 05 STORY BEATS (Primary Key vs Foreign Key)
// =========================================================================

export const Scene05IntroBeat = ({ frame, fps, endSec }) => {
  const wrap = getBeatState(frame, fps, 0.2, Math.max(1.5, endSec), { exitFrames: 8 });
  if (!wrap.visible) return null;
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
        borderAccent="#D9770666"
        bg="#FFFBEB"
        padding="22px 24px"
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
          <AnimatedSticker name="locked" size={66} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
          <AnimatedSticker name="balance_scale" size={66} delay={Math.round(0.8 * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ fontFamily: FONT_AR }}>
          <div style={{ fontSize: 20, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
            مقارنة امتحان ثابتة في أي جدول علائقي
          </div>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: "#B45309", marginTop: 4 }}>
            <Ltr accent="#D97706">Primary Key</Ltr> مقابل <Ltr accent="#0284C7">Foreign Key</Ltr>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene05PkSideBeat = ({ frame, fps, startSec, endSec, noDupSec, noNullSec, oneOnlySec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.2, endSec), { enterDistance: 16, exitFrames: 8 });
  if (!wrap.visible) return null;

  const chip1 = getBeatState(frame, fps, noDupSec ?? startSec + 3.0, endSec, { enterDistance: 10, exitFrames: 6 });
  const chip2 = getBeatState(frame, fps, noNullSec ?? startSec + 5.0, endSec, { enterDistance: 10, exitFrames: 6 });
  const chip3 = getBeatState(frame, fps, oneOnlySec ?? startSec + 7.5, endSec, { enterDistance: 10, exitFrames: 6 });

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <SurfaceCard
        borderAccent="#DC262655"
        bg="#FFFFFF"
        padding="13px 14px"
        style={{
          height: "100%",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <AnimatedSticker name="stop_sign" size={50} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
          <AnimatedSticker name="cross_mark" size={44} delay={Math.round((noDupSec ?? startSec + 3.0) * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
        </div>
        <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 14, fontWeight: 900, color: "#991B1B" }}>
          قواعد صرامة المفتاح الأساسي:
        </div>
        <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 6, width: "100%" }}>
          {[
            { st: chip1, txt: "✗ ممنوع تكرار القيمة", col: "#DC2626", bg: "#FEF2F2" },
            { st: chip2, txt: "✗ ممنوع تركه فارغاً (NULL)", col: "#B45309", bg: "#FFFBEB" },
            { st: chip3, txt: "1️⃣ واحد فقط في كل جدول", col: "#4F46E5", bg: "#EEF2FF" },
          ].map((c) =>
            c.st.visible ? (
              <BeatLayer key={c.txt} state={c.st}>
                <div style={{ background: c.bg, border: `1.5px solid ${c.col}66`, borderRadius: 10, padding: "5px 8px", fontFamily: FONT_AR, fontSize: 12.5, fontWeight: 900, color: c.col }}>
                  {c.txt}
                </div>
              </BeatLayer>
            ) : null
          )}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene05PkBottomDemoBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.2, endSec), { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  const r2 = getBeatState(frame, fps, startSec + 2.5, endSec, { enterDistance: 10, exitFrames: 7 });
  const r3 = getBeatState(frame, fps, startSec + 5.0, endSec, { enterDistance: 10, exitFrames: 7 });

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", pointerEvents: "none" }}>
      <SurfaceCard
        borderAccent="#D9770666"
        bg="#FFFBEB"
        padding="10px 14px"
        style={{ direction: "rtl", width: "100%", display: "flex", flexDirection: "column", gap: 6 }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <AnimatedSticker name="locked" size={32} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
            <span style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: "#92400E" }}>
              اختبار عملي على عمود <Ltr accent="#D97706">PK</Ltr> (Student_ID):
            </span>
          </div>
          <span style={{ fontFamily: FONT_AR, fontSize: 11.5, fontWeight: 900, background: "#FEF3C7", color: "#B45309", borderRadius: 999, padding: "2px 9px" }}>
            فريد + غير فارغ
          </span>
        </div>

        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, fontFamily: FONT_AR }}>
          <div style={{ background: "#ECFDF5", border: "1.5px solid #10B981", borderRadius: 9, padding: "6px 8px", textAlign: "center" }}>
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 900, color: "#059669" }}>101 · أحمد</div>
            <div style={{ fontSize: 11.2, fontWeight: 800, color: "#047857" }}>✓ مقبول وفريد</div>
          </div>
          {r2.visible ? (
            <BeatLayer state={r2}>
              <div style={{ background: "#FEF2F2", border: "1.5px solid #EF4444", borderRadius: 9, padding: "6px 8px", textAlign: "center" }}>
                <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 900, color: "#DC2626" }}>101 · سارة</div>
                <div style={{ fontSize: 11.2, fontWeight: 800, color: "#B91C1C" }}>✗ تكرار مرفوض</div>
              </div>
            </BeatLayer>
          ) : (
            <div />
          )}
          {r3.visible ? (
            <BeatLayer state={r3}>
              <div style={{ background: "#FEF2F2", border: "1.5px solid #EF4444", borderRadius: 9, padding: "6px 8px", textAlign: "center" }}>
                <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 900, color: "#DC2626" }}>NULL · كريم</div>
                <div style={{ fontSize: 11.2, fontWeight: 800, color: "#B91C1C" }}>✗ فارغ مرفوض</div>
              </div>
            </BeatLayer>
          ) : (
            <div />
          )}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene05IntegrityBottomBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.2, endSec), { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", pointerEvents: "none" }}>
      <SurfaceCard
        borderAccent="#0284C7"
        bg="#F0F9FF"
        padding="11px 14px"
        style={{
          direction: "rtl",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: FONT_AR }}>
          <AnimatedSticker name="linked_paperclips" size={44} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 14.5, fontWeight: 900, color: "#0369A1" }}>
              النزاهة الإشارية (<Ltr accent="#0284C7">FK</Ltr>): ربط كود القسم داخل جدول الطلاب
            </div>
            <div style={{ fontSize: 12.2, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>
              يُسمح بتكرار كود القسم للطلاب ويمكن وجود أكثر من مفتاح أجنبي بنفس الجدول ✓
            </div>
          </div>
        </div>
        <AnimatedSticker name="check_mark" size={40} delay={Math.round((startSec + 1.2) * fps)} exitFrame={endF} exitDuration={7} loop={false} entrance="pop" style={{ flexShrink: 0 }} />
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 06 STORY BEATS (Relationship Degrees & 4 Cardinalities)
// =========================================================================

export const Scene06DegreesVisualBeat = ({ frame, fps, endSec, degreeTimes = [6.0, 9.5, 11.8, 13.5] }) => {
  const wrap = getBeatState(frame, fps, 0.2, Math.max(2.0, endSec), { exitFrames: 9 });
  if (!wrap.visible) return null;

  const [t1, t2, t3, tN] = degreeTimes;
  const stage =
    frame >= Math.round(tN * fps)
      ? 4
      : frame >= Math.round(t3 * fps)
        ? 3
        : frame >= Math.round(t2 * fps)
          ? 2
          : frame >= Math.round(t1 * fps)
            ? 1
            : 0;

  const headline =
    stage === 4
      ? "الدرجة النونية (n-ary): تربط ن من الكينونات — وليس ن من العلاقات!"
      : stage === 3
        ? "العلاقة الثلاثية (Ternary): تربط ٣ كينونات معاً"
        : stage === 2
          ? "العلاقة الثنائية (Binary): تربط كينونتين (الأشهر)"
          : stage === 1
            ? "العلاقة الأحادية (Unary): تربط كينونة واحدة بنفسها"
            : "العلاقات هي الروابط المنطقية بين الجداول — ويُرمز لها بالمعين";

  const accent = stage === 4 ? "#DC2626" : stage === 3 ? "#059669" : stage === 2 ? "#4F46E5" : "#0284C7";
  const bg = stage === 4 ? "#FEF2F2" : stage === 3 ? "#ECFDF5" : stage === 2 ? "#EEF2FF" : "#F0F9FF";

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12, pointerEvents: "none" }}>
      <SurfaceCard borderAccent={accent} bg={bg} padding="18px 20px" style={{ direction: "rtl", display: "flex", flexDirection: "column", alignItems: "center", gap: 14, textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <AnimatedSticker name={stage === 4 ? "warning" : "linked_paperclips"} key={stage === 4 ? "w" : "l"} size={52} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
          <span style={{ fontFamily: FONT_AR, fontSize: 16.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{headline}</span>
        </div>

        <svg viewBox="0 0 460 110" style={{ width: "100%", maxWidth: 440, height: 105, direction: "ltr" }}>
          <polygon points="230,22 282,55 230,88 178,55" fill="#FFFFFF" stroke={accent} strokeWidth="3" />
          <text x="230" y="59" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13" fontWeight="900" fill={accent}>العلاقة (معين)</text>

          {stage === 1 && (
            <>
              <rect x="34" y="34" width="102" height="42" rx="8" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
              <text x="85" y="59" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13" fontWeight="900" fill="#0F172A">كينونة (١)</text>
              <path d="M 136 45 L 188 45 M 136 65 L 188 65" stroke={accent} strokeWidth="2.5" />
            </>
          )}
          {stage >= 2 && (
            <>
              <rect x="24" y="34" width="102" height="42" rx="8" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2.5" />
              <text x="75" y="59" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13" fontWeight="900" fill="#0F172A">كينونة A</text>
              <line x1="126" y1="55" x2="178" y2="55" stroke="#4F46E5" strokeWidth="2.5" />

              <rect x="334" y="34" width="102" height="42" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
              <text x="385" y="59" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13" fontWeight="900" fill="#0F172A">كينونة B</text>
              <line x1="282" y1="55" x2="334" y2="55" stroke="#0284C7" strokeWidth="2.5" />
            </>
          )}
          {stage >= 3 && (
            <>
              <rect x="180" y="92" width="100" height="18" rx="6" fill="#059669" />
              <text x="230" y="105" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="11" fontWeight="900" fill="#FFFFFF">
                {stage === 4 ? "+ كينونة N..." : "+ كينونة C"}
              </text>
            </>
          )}
        </svg>

        <div style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 800, color: accent }}>
          {stage === 4 ? "⚠️ تنبيه امتحان: تُقاس بعدد الكينونات المشاركة وليس بعدد العلاقات!" : "الدرجة = عدد الكينونات المتصلة بنفس المعين"}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene06OneToOneSideBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.2, endSec), { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <SurfaceCard
        borderAccent="#4F46E555"
        bg="#EEF2FF"
        padding="11px 12px"
        style={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, textAlign: "center" }}
      >
        <AnimatedSticker name="handshake" size={50} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
        <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: "#312E81" }}>
          مدير واحد ◄► قسم واحد
        </div>
        <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 12, fontWeight: 700, color: "#4F46E5" }}>
          أو مواطن واحد برقم وطني فريد
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene06CommonBottomBeat = ({ frame, fps, startSec, endSec, oneToMSec = 30.6 }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.2, endSec), { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  const isOneToMPhase = frame >= Math.round(oneToMSec * fps);

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 10, pointerEvents: "none" }}>
      <SurfaceCard
        borderAccent={isOneToMPhase ? "#0284C7" : "#4F46E5"}
        bg={isOneToMPhase ? "#F0F9FF" : "#EEF2FF"}
        padding="15px 16px"
        style={{ direction: "rtl", width: "100%", display: "flex", flexDirection: "column", gap: 11 }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: FONT_AR }}>
            <AnimatedSticker name={isOneToMPhase ? "chart_up" : "handshake"} key={isOneToMPhase ? "1m" : "11"} size={52} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 16, fontWeight: 900, color: isOneToMPhase ? "#0369A1" : "#312E81" }}>
                {isOneToMPhase ? (
                  <>علاقة واحد لمتعدد (<Ltr accent="#0284C7">1:M</Ltr>) هي الأكثر شيوعاً في قواعد البيانات!</>
                ) : (
                  <>علاقة واحد لواحد (<Ltr accent="#4F46E5">1:1</Ltr>): ارتباط فريد بين سجل وسجل</>
                )}
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>
                {isOneToMPhase ? "القسم الواحد يضم مجموعة موظفين، وكل موظف يتبع قسماً واحداً" : "مثل: المدير مع القسم، أو المواطن مع الرقم الوطني الفريد"}
              </div>
            </div>
          </div>
          <AnimatedSticker name="star" size={42} delay={wrap.startFrame + 4} exitFrame={endF} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
        </div>

        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, fontFamily: FONT_AR }}>
          <div style={{ background: "#FFFFFF", border: `1.5px solid ${isOneToMPhase ? "#0284C744" : "#4F46E544"}`, borderRadius: 11, padding: "10px 12px", textAlign: "center" }}>
            <div style={{ fontSize: 13.5, fontWeight: 900, color: isOneToMPhase ? "#0284C7" : "#4F46E5" }}>
              {isOneToMPhase ? "🏛️ القسم (1)" : "👔 المدير (1)"}
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, color: LIGHT_THEME.textSecondary, marginTop: 2 }}>
              {isOneToMPhase ? "سجل رئيسي واحد فقط" : "يدير قسماً واحداً فقط"}
            </div>
          </div>
          <div style={{ background: "#FFFFFF", border: `1.5px solid ${isOneToMPhase ? "#0284C744" : "#4F46E544"}`, borderRadius: 11, padding: "10px 12px", textAlign: "center" }}>
            <div style={{ fontSize: 13.5, fontWeight: 900, color: isOneToMPhase ? "#0284C7" : "#4F46E5" }}>
              {isOneToMPhase ? "👥 الموظفون (M)" : "🪪 المواطن ↔ الرقم الوطني"}
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, color: LIGHT_THEME.textSecondary, marginTop: 2 }}>
              {isOneToMPhase ? "سجلات متعددة مرتبطة بـ FK" : "لا يتكرر عند شخصين أبداً"}
            </div>
          </div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene06BreakMMBottomBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.2, endSec), { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", pointerEvents: "none" }}>
      <SurfaceCard
        borderAccent="#059669"
        bg="#ECFDF5"
        padding="14px 16px"
        style={{ direction: "rtl", width: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 11 }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: FONT_AR }}>
            <AnimatedSticker name="scissors" size={44} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 15, fontWeight: 900, color: "#065F46" }}>
                طريقة كسر علاقة <Ltr accent="#059669">M:M</Ltr> في التصميم العلائقي:
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>
                نستبدل الارتباط المباشر بكينونة مركبة (جدول وسيط) تحوّلها إلى علاقتي 1:M
              </div>
            </div>
          </div>
          <AnimatedSticker name="hammer_wrench" size={40} delay={Math.round((startSec + 0.5) * fps)} exitFrame={endF} exitDuration={7} loop entrance="pop" style={{ flexShrink: 0 }} />
        </div>

        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, fontFamily: FONT_AR }}>
          {[
            { icon: "chains", title: "١. علاقة M:M مباشرة", sub: "موظفون ↔ مشاريع", col: "#DC2626", bg: "#FEF2F2" },
            { icon: "broken_chain", title: "٢. كينونة وسيطة", sub: "جدول وسيط بالمنتصف", col: "#D97706", bg: "#FFFBEB" },
            { icon: "check_mark", title: "٣. علاقتان 1:M", sub: "جاهز للتنفيذ ✓", col: "#059669", bg: "#FFFFFF" },
          ].map((b) => (
            <div key={b.title} style={{ background: b.bg, border: `1.5px solid ${b.col}55`, borderRadius: 11, padding: "9px 8px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <AnimatedSticker name={b.icon} size={34} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
              <div style={{ fontSize: 12.5, fontWeight: 900, color: b.col }}>{b.title}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>{b.sub}</div>
            </div>
          ))}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene06MmSideBeat = ({ frame, fps, startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 1.5, endSec), { enterDistance: 14, exitFrames: 8 });
  if (!wrap.visible) return null;
  const isBreakPhase = frame >= Math.round((startSec + 6.5) * fps);
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <SurfaceCard
        borderAccent="#05966955"
        bg="#ECFDF5"
        padding="11px 12px"
        style={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, textAlign: "center" }}
      >
        <AnimatedSticker
          name={isBreakPhase ? "broken_chain" : "chains"}
          key={isBreakPhase ? "brk" : "chn"}
          size={48}
          delay={wrap.startFrame}
          exitFrame={Math.max(12, wrap.endFrame - 6)}
          exitDuration={7}
          loop
          entrance="pop"
        />
        <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 13, fontWeight: 900, color: "#064E3B" }}>
          {isBreakPhase ? "تحويل M:M ← علاقتي 1:M" : "موظفون ↔ مشاريع · طلاب ↔ مقررات"}
        </div>
        <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 11.8, fontWeight: 700, color: "#059669" }}>
          {isBreakPhase ? "عبر كينونة مركبة / جدول وسيط" : "علاقة متعدد لمتعدد تحتاج كسر"}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

// =========================================================================
// SCENE 07 STORY BEATS (5 DBMS Types — Rich Visual Mini-Diagrams)
// =========================================================================

export const Scene07IntroBeat = ({ frame, fps, endSec }) => {
  const wrap = getBeatState(frame, fps, 0.2, Math.max(1.5, endSec), { exitFrames: 8 });
  if (!wrap.visible) return null;
  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#4F46E555" bg="#FFFFFF" padding="24px 26px" style={{ direction: "rtl", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <AnimatedSticker name="rocket" size={72} delay={wrap.startFrame} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
          <AnimatedSticker name="optical_disk" size={68} delay={Math.round(0.9 * fps)} exitFrame={Math.max(12, wrap.endFrame - 6)} exitDuration={7} loop entrance="pop" />
        </div>
        <div style={{ fontFamily: FONT_AR }}>
          <div style={{ fontSize: 21, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>تطورت قواعد البيانات عبر ٥ أنواع رئيسية</div>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: "#4F46E5", marginTop: 4 }}>من الهياكل الشجرية والشبكية إلى النظم العلائقية والشيئية</div>
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};

export const Scene07StageDemoBeat = ({ frame, fps, stage = "rel", startSec, endSec }) => {
  const wrap = getBeatState(frame, fps, startSec, Math.max(startSec + 0.8, endSec), { enterDistance: 14, exitFrames: 7 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 5);

  if (stage === "rel") {
    return (
      <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", pointerEvents: "none" }}>
        <SurfaceCard borderAccent="#4F46E5" bg="#EEF2FF" padding="14px 16px" style={{ direction: "rtl", width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: FONT_AR }}>
              <AnimatedSticker name="bar_chart" size={48} delay={wrap.startFrame} exitFrame={endF} exitDuration={6} loop entrance="pop" style={{ flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 15.5, fontWeight: 900, color: "#312E81" }}>النظم العلائقية: جداول ثنائية الأبعاد (صفوف × أعمدة)</div>
                <div style={{ fontSize: 12.8, fontWeight: 700, color: "#4F46E5" }}>الأسهل تصميماً والأعلى مرونة للاستعلامات الفورية ودمج البيانات</div>
              </div>
            </div>
            <AnimatedSticker name="sparkles" size={38} delay={wrap.startFrame + 4} exitFrame={endF} exitDuration={6} loop entrance="pop" style={{ flexShrink: 0 }} />
          </div>
          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6, fontFamily: FONT_AR, textAlign: "center" }}>
            <div style={{ background: "#4F46E5", color: "#FFFFFF", borderRadius: 8, padding: "5px 6px", fontSize: 12, fontWeight: 900 }}>الكود (ID)</div>
            <div style={{ background: "#4F46E5", color: "#FFFFFF", borderRadius: 8, padding: "5px 6px", fontSize: 12, fontWeight: 900 }}>اسم الطالب</div>
            <div style={{ background: "#4F46E5", color: "#FFFFFF", borderRadius: 8, padding: "5px 6px", fontSize: 12, fontWeight: 900 }}>التخصص</div>
            <div style={{ background: "#FFFFFF", border: "1.5px solid #4F46E544", borderRadius: 8, padding: "5px 6px", fontSize: 11.8, fontWeight: 700 }}>101</div>
            <div style={{ background: "#FFFFFF", border: "1.5px solid #4F46E544", borderRadius: 8, padding: "5px 6px", fontSize: 11.8, fontWeight: 700 }}>سارة محمد</div>
            <div style={{ background: "#FFFFFF", border: "1.5px solid #4F46E544", borderRadius: 8, padding: "5px 6px", fontSize: 11.8, fontWeight: 700 }}>BIS</div>
          </div>
        </SurfaceCard>
      </BeatLayer>
    );
  }

  if (stage === "hier") {
    return (
      <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", pointerEvents: "none" }}>
        <SurfaceCard borderAccent="#0284C7" bg="#F0F9FF" padding="14px 18px" style={{ direction: "rtl", width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: FONT_AR }}>
            <AnimatedSticker name="house" size={54} delay={wrap.startFrame} exitFrame={endF} exitDuration={6} loop entrance="pop" style={{ flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 15.5, fontWeight: 900, color: "#0369A1" }}>بنية شجرية هرمية: أب ← أبناء (<Ltr accent="#0284C7">1:M</Ltr> فقط)</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: LIGHT_THEME.textSecondary, marginTop: 2 }}>لكل ابن أب واحد فقط — ولا تدعم علاقات M:M مباشرة</div>
            </div>
          </div>
          <svg viewBox="0 0 160 80" style={{ width: 150, height: 74, flexShrink: 0 }}>
            <rect x="52" y="4" width="56" height="22" rx="6" fill="#0284C7" />
            <text x="80" y="18" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="10.5" fontWeight="900" fill="#FFFFFF">أب (Root)</text>
            <line x1="80" y1="26" x2="36" y2="48" stroke="#0284C7" strokeWidth="2.2" />
            <line x1="80" y1="26" x2="124" y2="48" stroke="#0284C7" strokeWidth="2.2" />
            <rect x="10" y="48" width="52" height="22" rx="5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
            <text x="36" y="62" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="10" fontWeight="900" fill="#0369A1">ابن 1</text>
            <rect x="98" y="48" width="52" height="22" rx="5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
            <text x="124" y="62" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="10" fontWeight="900" fill="#0369A1">ابن 2</text>
          </svg>
        </SurfaceCard>
      </BeatLayer>
    );
  }

  if (stage === "net") {
    return (
      <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", pointerEvents: "none" }}>
        <SurfaceCard borderAccent="#059669" bg="#ECFDF5" padding="14px 16px" style={{ direction: "rtl", width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: FONT_AR }}>
            <AnimatedSticker name="linked_paperclips" size={50} delay={wrap.startFrame} exitFrame={endF} exitDuration={6} loop entrance="pop" style={{ flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 15.5, fontWeight: 900, color: "#065F46" }}>النظم الشبكية: تدعم علاقات متعدد لمتعدد (<Ltr accent="#059669">M:M</Ltr>)</div>
              <div style={{ fontSize: 12.8, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>الأقدم تاريخياً — تشبك السجلات مثل الطلاب ↔ المساقات مباشرة</div>
            </div>
          </div>
          <svg viewBox="0 0 155 76" style={{ width: 145, height: 70, flexShrink: 0 }}>
            <rect x="8" y="6" width="50" height="22" rx="6" fill="#059669" />
            <text x="33" y="20" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="10" fontWeight="900" fill="#FFFFFF">طالب 1</text>
            <rect x="8" y="46" width="50" height="22" rx="6" fill="#059669" />
            <text x="33" y="60" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="10" fontWeight="900" fill="#FFFFFF">طالب 2</text>
            <line x1="58" y1="17" x2="96" y2="17" stroke="#059669" strokeWidth="2" />
            <line x1="58" y1="17" x2="96" y2="57" stroke="#059669" strokeWidth="2" />
            <line x1="58" y1="57" x2="96" y2="17" stroke="#059669" strokeWidth="2" />
            <line x1="58" y1="57" x2="96" y2="57" stroke="#059669" strokeWidth="2" />
            <rect x="96" y="6" width="50" height="22" rx="6" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
            <text x="121" y="20" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="10" fontWeight="900" fill="#065F46">مقرر A</text>
            <rect x="96" y="46" width="50" height="22" rx="6" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
            <text x="121" y="60" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="10" fontWeight="900" fill="#065F46">مقرر B</text>
          </svg>
        </SurfaceCard>
      </BeatLayer>
    );
  }

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", pointerEvents: "none" }}>
      <SurfaceCard borderAccent="#7C3AED" bg="#F5F3FF" padding="11px 14px" style={{ direction: "rtl", width: "100%", display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 14.2, fontWeight: 900, color: "#5B21B6" }}>
            الجيل الرابع الشيئية (<Ltr accent="#7C3AED">OODB</Ltr>): مثالية للوسائط والبيانات الدائرية
          </span>
          <AnimatedSticker name="sparkles" size={32} delay={wrap.startFrame} exitFrame={endF} exitDuration={6} loop entrance="pop" />
        </div>
        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 7, fontFamily: FONT_AR, textAlign: "center" }}>
          {[
            { st: "musical_notes", lbl: "الصوت" },
            { st: "camera", lbl: "الصور والفيديو" },
            { st: "laptop", lbl: "بيئة Java" },
            { st: "coin", lbl: "التجارة والمالية" },
          ].map((x) => (
            <div key={x.lbl} style={{ background: "#FFFFFF", border: "1.5px solid #7C3AED44", borderRadius: 9, padding: "6px 4px", display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
              <AnimatedSticker name={x.st} size={32} delay={wrap.startFrame} exitFrame={endF} exitDuration={6} loop entrance="pop" />
              <span style={{ fontSize: 11.2, fontWeight: 900, color: "#5B21B6" }}>{x.lbl}</span>
            </div>
          ))}
        </div>
      </SurfaceCard>
    </BeatLayer>
  );
};



