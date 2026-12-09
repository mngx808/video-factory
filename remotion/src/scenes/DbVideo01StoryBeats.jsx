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
