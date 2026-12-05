import React from "react";
import {
  Audio,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { Circle, Polygon } from "@remotion/shapes";
import {
  ArrowLeft,
  BellRing,
  CalendarClock,
  CheckCircle2,
  Clock,
  ListChecks,
  Mail,
  MessageCircle,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Wallet,
  X,
} from "lucide-react";
import { FONT_CAIRO, LIGHT_AD_THEME } from "./automationAdTheme";
import {
  BiDiBadge,
  BreathingFloat,
  GlideCard,
  KineticArabicLine,
  LightAdShell,
  SubtleSfx,
} from "./automationAdComponents";
import timings from "../timings.json";

const C = LIGHT_AD_THEME.colors;
const TOTAL_SCENES = 5;

const FALLBACK_DURATIONS = {
  scene1: 300,
  scene2: 520,
  scene3: 390,
  scene4: 340,
  scene5: 250,
};

const getSceneDur = (key) => {
  const s = timings && timings.scenes && timings.scenes[key];
  return s && typeof s.duration === "number" ? s.duration : FALLBACK_DURATIONS[key];
};

// =========================================================================
// SCENE 1 (HOOK): Old dull "رد تلقائي محفوظ" crossed out -> Bold Kinetic Hook
// =========================================================================
const OldAutoReplyCard = ({ strikeStart = 32, morphStart = 64 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const strikeProg = interpolate(frame, [strikeStart, strikeStart + 16], [0, 1], {
    easing: Easing.bezier(...LIGHT_AD_THEME.bezier.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const morphP = spring({
    frame: Math.max(0, frame - morphStart),
    fps,
    config: LIGHT_AD_THEME.spring.standard,
  });
  const cardScale = interpolate(morphP, [0, 1], [1, 0.9]);
  const cardY = interpolate(morphP, [0, 1], [0, -10]);
  const cardOpacity = interpolate(morphP, [0, 1], [1, 0.62], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isStruck = frame >= strikeStart;

  return (
    <GlideCard fromSide="right" delay={4} distance={48}>
      <div
        dir="rtl"
        style={{
          position: "relative",
          background: isStruck ? "#F1F5F9" : C.cardBg,
          border: `2px solid ${isStruck ? C.dangerBorder : C.borderStrong}`,
          borderRadius: 22,
          padding: "22px 24px",
          boxShadow: "0 10px 26px rgba(15, 23, 42, 0.06)",
          transform: `translate3d(0, ${cardY}px, 0) scale(${cardScale})`,
          opacity: cardOpacity,
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: isStruck ? C.dangerSoft : C.cardSubtle,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {isStruck ? <X size={26} color={C.danger} /> : <MessageCircle size={26} color={C.textMuted} />}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontFamily: FONT_CAIRO, fontSize: 22, fontWeight: 800, color: C.textSecondary }}>
                رد تلقائي محفوظ
              </span>
              <span style={{ fontFamily: FONT_CAIRO, fontSize: 15, fontWeight: 500, color: C.textMuted }}>
                "أهلاً بك! تم استلام رسالتك..." — بدون متابعة أو ترتيب
              </span>
            </div>
          </div>
          <BiDiBadge color={C.textMuted} bg={C.cardSubtle} border={C.border} style={{ fontSize: 13 }}>
            Bot 1.0
          </BiDiBadge>
        </div>

        {isStruck && (
          <svg
            viewBox="0 0 620 96"
            preserveAspectRatio="none"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
          >
            <line
              x1="28"
              y1="48"
              x2={28 + 564 * strikeProg}
              y2="48"
              stroke={C.danger}
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>
    </GlideCard>
  );
};

const Scene1Hook = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heroMorph = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: LIGHT_AD_THEME.spring.bouncy,
  });
  const heroScale = interpolate(heroMorph, [0, 1], [0.88, 1]);
  const heroTy = interpolate(heroMorph, [0, 1], [32, 0]);
  const heroOp = interpolate(heroMorph, [0, 0.35, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <LightAdShell badge="الحقيقة الكاملة" accentColor={C.indigo} sceneNum={1} totalScenes={TOTAL_SCENES}>
      <div
        dir="rtl"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 24,
        }}
      >
        <OldAutoReplyCard strikeStart={34} morphStart={64} />

        <div
          style={{
            opacity: heroOp,
            transform: `translate3d(0, ${heroTy}px, 0) scale(${heroScale})`,
          }}
        >
          <BreathingFloat amplitude={0.014} periodFrames={64}>
            <div
              style={{
                background: C.cardBg,
                border: `2px solid ${C.indigoBorder}`,
                borderRadius: 28,
                padding: "32px 26px",
                boxShadow: "0 18px 40px rgba(79, 70, 229, 0.12)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 18,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: C.emeraldSoft,
                  color: C.emeraldText,
                  border: `1.5px solid ${C.emeraldBorder}`,
                  borderRadius: 999,
                  padding: "6px 16px",
                  fontFamily: FONT_CAIRO,
                  fontSize: 16,
                  fontWeight: 800,
                }}
              >
                <Sparkles size={18} color={C.emerald} />
                <span>النظام الذكي المتكامل</span>
              </div>

              <KineticArabicLine
                text="الأتمتة الحقيقية أكبر من مجرد رد"
                delay={68}
                stepFrames={3}
                highlightWord="أكبر"
                highlightColor={C.indigo}
                fontSize={42}
                fontWeight={800}
              />

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                  flexWrap: "wrap",
                  marginTop: 4,
                }}
              >
                {["فرز الطلبات", "جدول مهام تلقائي", "تنبيهات ذكية"].map((tag) => (
                  <span
                    key={tag}
                    style={{
                      background: C.indigoSoft,
                      color: C.indigoText,
                      border: `1px solid ${C.indigoBorder}`,
                      borderRadius: 12,
                      padding: "7px 14px",
                      fontFamily: FONT_CAIRO,
                      fontSize: 15,
                      fontWeight: 700,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </BreathingFloat>
        </div>
      </div>

      <Audio src={staticFile("audio/scene1.wav")} volume={1} />
      <SubtleSfx file="whoosh.wav" atFrame={4} volume={LIGHT_AD_THEME.sfxVolume.whoosh} sceneDuration={duration} />
      <SubtleSfx file="pop.wav" atFrame={34} volume={LIGHT_AD_THEME.sfxVolume.pop} sceneDuration={duration} />
      <SubtleSfx file="chime.wav" atFrame={66} volume={LIGHT_AD_THEME.sfxVolume.chime} sceneDuration={duration} />
    </LightAdShell>
  );
};

// =========================================================================
// SCENE 2 (CHAOS -> ORGANIZED BOARD): Messy chats snap into Task Board
// =========================================================================
const CHAOS_BUBBLES = [
  { id: "c1", fromSide: "right", icon: Mail, color: C.indigo, title: "إيميل عميل جديد", sub: "ali.dev@gmail.com" },
  { id: "c2", fromSide: "left", icon: Wallet, color: C.emerald, title: "تحويل فودافون كاش", sub: "350 EGP · صورة إيصال" },
  { id: "c3", fromSide: "right", icon: MessageCircle, color: C.amber, title: "الطلب لسه متفعلش؟", sub: "وسط 240 شات مفتوح" },
];

const TASK_ROWS = [
  { id: "r1", client: "أحمد محمود", service: "اشتراك شهري", status: "جاهز للتفعيل", tone: "emerald" },
  { id: "r2", client: "سارة خالد", service: "تجديد باقة", status: "قيد الانتظار", tone: "amber" },
  { id: "r3", client: "كريم حسن", service: "خدمة رقمية", status: "تم التسليم", tone: "indigo" },
];

const ChaosBubbleCard = ({ item, index, snapFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const Icon = item.icon;

  const snapP = spring({
    frame: Math.max(0, frame - snapFrame),
    fps,
    config: LIGHT_AD_THEME.spring.snappy,
  });
  const op = interpolate(snapP, [0, 0.65, 1], [1, 0.25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ty = interpolate(snapP, [0, 1], [0, 36]);
  const sc = interpolate(snapP, [0, 1], [1, 0.86]);

  if (frame >= snapFrame + 22) return null;

  return (
    <GlideCard fromSide={item.fromSide} delay={6 + index * 6} distance={54}>
      <div
        dir="rtl"
        style={{
          background: C.cardBg,
          border: `1.5px solid ${C.borderStrong}`,
          borderRadius: 18,
          padding: "13px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          opacity: op,
          transform: `translate3d(0, ${ty}px, 0) scale(${sc})`,
          boxShadow: "0 8px 20px rgba(15, 23, 42, 0.05)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: `${item.color}16`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Icon size={20} color={item.color} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ fontFamily: FONT_CAIRO, fontSize: 17, fontWeight: 800, color: C.textPrimary }}>
              {item.title}
            </span>
            <span style={{ fontFamily: FONT_CAIRO, fontSize: 13.5, fontWeight: 500, color: C.textMuted }}>
              {item.sub}
            </span>
          </div>
        </div>
        <Clock size={18} color={C.textMuted} />
      </div>
    </GlideCard>
  );
};

const TaskBoardRow = ({ row, index, boardStart }) => {
  const pillStyle =
    row.tone === "emerald"
      ? { color: C.emeraldText, bg: C.emeraldSoft, border: C.emeraldBorder }
      : row.tone === "amber"
      ? { color: C.amberText, bg: C.amberSoft, border: C.amberBorder }
      : { color: C.indigoText, bg: C.indigoSoft, border: C.indigoBorder };

  return (
    <GlideCard fromSide={index % 2 === 0 ? "right" : "left"} delay={boardStart + 6 + index * 5} distance={36}>
      <div
        dir="rtl"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: C.cardSubtle,
          border: `1px solid ${C.border}`,
          borderRadius: 14,
          padding: "12px 14px",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <span style={{ fontFamily: FONT_CAIRO, fontSize: 16.5, fontWeight: 800, color: C.textPrimary }}>
            {row.client}
          </span>
          <span style={{ fontFamily: FONT_CAIRO, fontSize: 13.5, fontWeight: 500, color: C.textSecondary }}>
            {row.service}
          </span>
        </div>
        <span
          style={{
            background: pillStyle.bg,
            color: pillStyle.color,
            border: `1.5px solid ${pillStyle.border}`,
            borderRadius: 999,
            padding: "5px 12px",
            fontFamily: FONT_CAIRO,
            fontSize: 13.5,
            fontWeight: 800,
            flexShrink: 0,
          }}
        >
          {row.status}
        </span>
      </div>
    </GlideCard>
  );
};

const Scene2ChaosToBoard = ({ duration }) => {
  const snapFrame = Math.min(138, Math.round(duration * 0.36));
  const boardStart = snapFrame + 14;

  return (
    <LightAdShell badge="تنظيم الطلبات والمهام" accentColor={C.emerald} sceneNum={2} totalScenes={TOTAL_SCENES}>
      <div dir="rtl" style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16, paddingTop: 6 }}>
        <KineticArabicLine
          text="من زحمة الشاتات لجدول مهام منظم"
          delay={4}
          stepFrames={3}
          highlightWord="منظم"
          highlightColor={C.emerald}
          fontSize={31}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {CHAOS_BUBBLES.map((item, idx) => (
            <ChaosBubbleCard key={item.id} item={item} index={idx} snapFrame={snapFrame} />
          ))}
        </div>

        <GlideCard fromSide="up" delay={boardStart} distance={42} preset="bouncy">
          <BreathingFloat amplitude={0.01} periodFrames={70}>
            <div
              dir="rtl"
              style={{
                background: C.cardBg,
                border: `2px solid ${C.emeraldBorder}`,
                borderRadius: 24,
                padding: "18px 18px",
                boxShadow: "0 16px 34px rgba(16, 185, 129, 0.10)",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: C.emeraldSoft,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ListChecks size={20} color={C.emerald} />
                  </div>
                  <span style={{ fontFamily: FONT_CAIRO, fontSize: 18, fontWeight: 800, color: C.textPrimary }}>
                    جدول المهام التلقائي
                  </span>
                </div>
                <BiDiBadge color={C.emeraldText} bg={C.emeraldSoft} border={C.emeraldBorder} style={{ fontSize: 12.5 }}>
                  Google Sheet Sync
                </BiDiBadge>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                {TASK_ROWS.map((row, idx) => (
                  <TaskBoardRow key={row.id} row={row} index={idx} boardStart={boardStart} />
                ))}
              </div>
            </div>
          </BreathingFloat>
        </GlideCard>
      </div>

      <Sequence from={6} durationInFrames={Math.max(10, duration - 6)}>
        <Audio src={staticFile("audio/scene2.wav")} volume={1} />
      </Sequence>
      <SubtleSfx file="whoosh.wav" atFrame={6} volume={LIGHT_AD_THEME.sfxVolume.whoosh} sceneDuration={duration} />
      <SubtleSfx file="pop.wav" atFrame={12} volume={LIGHT_AD_THEME.sfxVolume.pop} sceneDuration={duration} />
      <SubtleSfx file="pop.wav" atFrame={18} volume={LIGHT_AD_THEME.sfxVolume.pop} sceneDuration={duration} />
      <SubtleSfx file="chime.wav" atFrame={boardStart} volume={LIGHT_AD_THEME.sfxVolume.chime} sceneDuration={duration} />
    </LightAdShell>
  );
};

// =========================================================================
// SCENE 3 (SMART ALERTS & SCHEDULE): Notification toast + Checklist ticking off
// =========================================================================
const CHECKLIST_ITEMS = [
  { id: "t1", title: "تفعيل اشتراك العميل المميز", time: "10:15 AM", triggerOffset: 54 },
  { id: "t2", title: "مراجعة تحويل فودافون كاش المؤكد", time: "10:30 AM", triggerOffset: 84 },
  { id: "t3", title: "تسليم بيانات الحساب بضغطة واحدة", time: "10:45 AM", triggerOffset: 114 },
];

const PriorityChecklistRow = ({ item, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isTicked = frame >= item.triggerOffset;
  const tickP = spring({
    frame: Math.max(0, frame - item.triggerOffset),
    fps,
    config: LIGHT_AD_THEME.spring.bouncy,
  });
  const checkScale = isTicked ? interpolate(tickP, [0, 1], [0.7, 1]) : 1;

  return (
    <GlideCard fromSide="right" delay={26 + index * 6} distance={40}>
      <div
        dir="rtl"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          background: isTicked ? C.emeraldSoft : C.cardBg,
          border: `1.5px solid ${isTicked ? C.emeraldBorder : C.border}`,
          borderRadius: 18,
          padding: "16px 18px",
          boxShadow: "0 6px 18px rgba(15, 23, 42, 0.04)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ transform: `scale(${checkScale})`, display: "flex", alignItems: "center" }}>
            <CheckCircle2 size={26} color={isTicked ? C.emerald : C.borderStrong} />
          </div>
          <span
            style={{
              fontFamily: FONT_CAIRO,
              fontSize: 17.5,
              fontWeight: 700,
              color: isTicked ? C.emeraldText : C.textPrimary,
            }}
          >
            {item.title}
          </span>
        </div>
        <BiDiBadge
          color={isTicked ? C.emeraldText : C.textMuted}
          bg={isTicked ? "#FFFFFF" : C.cardSubtle}
          border={isTicked ? C.emeraldBorder : C.border}
          style={{ fontSize: 13 }}
        >
          {item.time}
        </BiDiBadge>
      </div>
    </GlideCard>
  );
};

const Scene3AlertsSchedule = ({ duration }) => (
  <LightAdShell badge="أولويات وتنبيهات ذكية" accentColor={C.indigo} sceneNum={3} totalScenes={TOTAL_SCENES}>
    <div dir="rtl" style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20, paddingTop: 10 }}>
      <KineticArabicLine
        text="تدخل تنفّذ وتسلّم في ثانية"
        delay={4}
        stepFrames={3}
        highlightWord="ثانية"
        highlightColor={C.indigo}
        fontSize={34}
      />

      <GlideCard fromSide="down" delay={10} distance={38} preset="bouncy">
        <BreathingFloat amplitude={0.012} periodFrames={60}>
          <div
            dir="rtl"
            style={{
              background: C.cardBg,
              border: `2px solid ${C.indigoBorder}`,
              borderRadius: 22,
              padding: "18px 20px",
              boxShadow: "0 16px 32px rgba(79, 70, 229, 0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: C.indigoSoft,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <BellRing size={24} color={C.indigo} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <span style={{ fontFamily: FONT_CAIRO, fontSize: 18, fontWeight: 800, color: C.indigoText }}>
                  طلب جاهز للتفعيل: إيميل + تحويل مؤكد
                </span>
                <span style={{ fontFamily: FONT_CAIRO, fontSize: 14.5, fontWeight: 500, color: C.textSecondary }}>
                  تمت مطابقة الإيصال والبيانات تلقائياً — جاهز لتدخلك الآن
                </span>
              </div>
            </div>
            <BiDiBadge color={C.emeraldText} bg={C.emeraldSoft} border={C.emeraldBorder} style={{ fontSize: 13 }}>
              الآن
            </BiDiBadge>
          </div>
        </BreathingFloat>
      </GlideCard>

      <div
        dir="rtl"
        style={{
          background: C.cardBg,
          border: `1.5px solid ${C.border}`,
          borderRadius: 24,
          padding: "20px 18px",
          display: "flex",
          flexDirection: "column",
          gap: 14,
          boxShadow: "0 10px 24px rgba(15, 23, 42, 0.05)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <CalendarClock size={22} color={C.indigo} />
            <span style={{ fontFamily: FONT_CAIRO, fontSize: 19, fontWeight: 800, color: C.textPrimary }}>
              جدول الأولويات والمواعيد اليومي
            </span>
          </div>
          <BiDiBadge style={{ fontSize: 13 }}>3 / 3</BiDiBadge>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {CHECKLIST_ITEMS.map((item, idx) => (
            <PriorityChecklistRow key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </div>

    <Sequence from={6} durationInFrames={Math.max(10, duration - 6)}>
      <Audio src={staticFile("audio/scene3.wav")} volume={1} />
    </Sequence>
    <SubtleSfx file="whoosh.wav" atFrame={8} volume={LIGHT_AD_THEME.sfxVolume.whoosh} sceneDuration={duration} />
    <SubtleSfx file="tick.wav" atFrame={54} volume={LIGHT_AD_THEME.sfxVolume.tick} sceneDuration={duration} />
    <SubtleSfx file="tick.wav" atFrame={84} volume={LIGHT_AD_THEME.sfxVolume.tick} sceneDuration={duration} />
    <SubtleSfx file="chime.wav" atFrame={114} volume={LIGHT_AD_THEME.sfxVolume.chime} sceneDuration={duration} />
  </LightAdShell>
);

// =========================================================================
// SCENE 4 (SIDE-LINE SAFETY & CONTROL): Dual phones + manual takeover toggle
// =========================================================================
const ManualControlSwitch = ({ switchFrame = 92 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - switchFrame),
    fps,
    config: LIGHT_AD_THEME.spring.bouncy,
  });

  const knobX = interpolate(p, [0, 1], [0, -30]);
  const isManual = frame >= switchFrame;

  return (
    <GlideCard fromSide="up" delay={30} distance={32}>
      <div
        dir="rtl"
        style={{
          background: C.cardBg,
          border: `2px solid ${isManual ? C.emeraldBorder : C.indigoBorder}`,
          borderRadius: 22,
          padding: "20px 22px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          boxShadow: "0 12px 28px rgba(15, 23, 42, 0.06)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: isManual ? C.emeraldSoft : C.indigoSoft,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <SlidersHorizontal size={22} color={isManual ? C.emerald : C.indigo} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ fontFamily: FONT_CAIRO, fontSize: 19, fontWeight: 800, color: C.textPrimary }}>
              التحكم كامل في إيدك
            </span>
            <span style={{ fontFamily: FONT_CAIRO, fontSize: 14, fontWeight: 500, color: C.textSecondary }}>
              {isManual ? "تم تفعيل الرد اليدوي الفوري بنقرة واحدة" : "وضع الأتمتة الذكي يعمل الآن — جاهز للتدخل"}
            </span>
          </div>
        </div>

        <div
          style={{
            width: 68,
            height: 36,
            borderRadius: 999,
            background: isManual ? C.emerald : C.indigo,
            padding: 4,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            flexShrink: 0,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 999,
              background: "#FFFFFF",
              transform: `translate3d(${knobX}px, 0, 0)`,
              boxShadow: "0 2px 6px rgba(15, 23, 42, 0.2)",
            }}
          />
        </div>
      </div>
    </GlideCard>
  );
};

const Scene4SafetyControl = ({ duration }) => (
  <LightAdShell badge="أمان كامل وتحكم بشري" accentColor={C.emerald} sceneNum={4} totalScenes={TOTAL_SCENES}>
    <div dir="rtl" style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20, paddingTop: 12 }}>
      <KineticArabicLine
        text="رقمك الأساسي في أمان تام"
        delay={4}
        stepFrames={3}
        highlightWord="أمان"
        highlightColor={C.emerald}
        fontSize={34}
      />

      <div style={{ display: "flex", gap: 16, alignItems: "stretch" }}>
        <GlideCard fromSide="right" delay={12} distance={64} style={{ flex: 1 }}>
          <BreathingFloat amplitude={0.015} periodFrames={56} style={{ height: "100%" }}>
            <div
              dir="rtl"
              style={{
                height: "100%",
                boxSizing: "border-box",
                background: C.cardBg,
                border: `2px solid ${C.emeraldBorder}`,
                borderRadius: 24,
                padding: "24px 18px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: 14,
                boxShadow: "0 14px 30px rgba(16, 185, 129, 0.10)",
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 20,
                  background: C.emeraldSoft,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ShieldCheck size={38} color={C.emerald} />
              </div>
              <span style={{ fontFamily: FONT_CAIRO, fontSize: 21, fontWeight: 800, color: C.textPrimary }}>
                رقمك الأساسي
              </span>
              <span style={{ fontFamily: FONT_CAIRO, fontSize: 15, fontWeight: 500, color: C.textSecondary, lineHeight: 1.5 }}>
                معزول ومؤمّن بالكامل بدون أي ربط أو مخاطرة
              </span>
              <BiDiBadge color={C.emeraldText} bg={C.emeraldSoft} border={C.emeraldBorder} style={{ fontSize: 13 }}>
                100% Protected
              </BiDiBadge>
            </div>
          </BreathingFloat>
        </GlideCard>

        <GlideCard fromSide="left" delay={18} distance={64} style={{ flex: 1 }}>
          <BreathingFloat amplitude={0.015} periodFrames={62} style={{ height: "100%" }}>
            <div
              dir="rtl"
              style={{
                height: "100%",
                boxSizing: "border-box",
                background: C.cardBg,
                border: `2px solid ${C.indigoBorder}`,
                borderRadius: 24,
                padding: "24px 18px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: 14,
                boxShadow: "0 14px 30px rgba(79, 70, 229, 0.10)",
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 20,
                  background: C.indigoSoft,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Smartphone size={36} color={C.indigo} />
              </div>
              <span style={{ fontFamily: FONT_CAIRO, fontSize: 21, fontWeight: 800, color: C.textPrimary }}>
                خط جانبي للنظام
              </span>
              <span style={{ fontFamily: FONT_CAIRO, fontSize: 15, fontWeight: 500, color: C.textSecondary, lineHeight: 1.5 }}>
                يدير الطلبات والتنبيهات بسلاسة على مدار الساعة
              </span>
              <BiDiBadge color={C.indigoText} bg={C.indigoSoft} border={C.indigoBorder} style={{ fontSize: 13 }}>
                Dedicated Line
              </BiDiBadge>
            </div>
          </BreathingFloat>
        </GlideCard>
      </div>

      <ManualControlSwitch switchFrame={92} />
    </div>

    <Sequence from={6} durationInFrames={Math.max(10, duration - 6)}>
      <Audio src={staticFile("audio/scene4.wav")} volume={1} />
    </Sequence>
    <SubtleSfx file="whoosh.wav" atFrame={12} volume={LIGHT_AD_THEME.sfxVolume.whoosh} sceneDuration={duration} />
    <SubtleSfx file="pop.wav" atFrame={92} volume={LIGHT_AD_THEME.sfxVolume.pop} sceneDuration={duration} />
  </LightAdShell>
);

// =========================================================================
// SCENE 5 (CLOSING CTA): Layered Light Card + Animated Geometric Accents
// =========================================================================
const Scene5ClosingCta = ({ duration }) => {
  const frame = useCurrentFrame();
  const shapeRot = (frame * 0.4) % 360;

  return (
    <LightAdShell
      badge="ابدأ التطوير الآن"
      accentColor={C.indigo}
      sceneNum={5}
      totalScenes={TOTAL_SCENES}
      enableExit={false}
    >
      <div
        dir="rtl"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <GlideCard fromSide="up" delay={6} distance={40} preset="bouncy" style={{ width: "100%" }}>
          <div
            dir="rtl"
            style={{
              position: "relative",
              background: C.cardBg,
              border: `2px solid ${C.indigoBorder}`,
              borderRadius: 30,
              padding: "40px 28px",
              boxShadow: "0 20px 48px rgba(79, 70, 229, 0.13)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 24,
              overflow: "hidden",
            }}
          >
            <div style={{ position: "absolute", top: -26, left: -26, opacity: 0.2, pointerEvents: "none" }}>
              <Circle radius={56} fill={C.emeraldSoft} stroke={C.emerald} strokeWidth={2} />
            </div>
            <div
              style={{
                position: "absolute",
                bottom: -24,
                right: -24,
                opacity: 0.18,
                pointerEvents: "none",
                transform: `rotate(${shapeRot}deg)`,
              }}
            >
              <Polygon points={6} radius={52} cornerRadius={8} fill={C.indigoSoft} stroke={C.indigo} strokeWidth={2} />
            </div>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: C.indigoSoft,
                color: C.indigoText,
                border: `1.5px solid ${C.indigoBorder}`,
                borderRadius: 999,
                padding: "7px 18px",
                fontFamily: FONT_CAIRO,
                fontSize: 16,
                fontWeight: 800,
              }}
            >
              <Sparkles size={18} color={C.indigo} />
              <span>نظام مخصص لطبيعة شغلك</span>
            </div>

            <KineticArabicLine
              text="نظّم شغلك.. وفّر وقتك.. وركّز في النمو"
              delay={12}
              stepFrames={3}
              highlightWord="النمو"
              highlightColor={C.emerald}
              fontSize={38}
              fontWeight={800}
            />

            <GlideCard fromSide="up" delay={26} distance={24} preset="bouncy" style={{ width: "100%", maxWidth: 440 }}>
              <BreathingFloat amplitude={0.02} periodFrames={52}>
                <div
                  dir="rtl"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 12,
                    background: C.emerald,
                    color: "#FFFFFF",
                    borderRadius: 999,
                    padding: "20px 30px",
                    fontFamily: FONT_CAIRO,
                    fontSize: 26,
                    fontWeight: 800,
                    boxShadow: "0 14px 32px rgba(16, 185, 129, 0.30)",
                  }}
                >
                  <span>تواصل معنا للتعاون</span>
                  <ArrowLeft size={26} color="#FFFFFF" />
                </div>
              </BreathingFloat>
            </GlideCard>
          </div>
        </GlideCard>
      </div>

      <Sequence from={6} durationInFrames={Math.max(10, duration - 6)}>
        <Audio src={staticFile("audio/scene5.wav")} volume={1} />
      </Sequence>
      <SubtleSfx file="chime.wav" atFrame={10} volume={LIGHT_AD_THEME.sfxVolume.chime} sceneDuration={duration} />
    </LightAdShell>
  );
};

// =========================================================================
// ROOT COMPOSITION: TransitionSeries with slide / wipe + springTiming
// =========================================================================
export const AutomationAdEg = () => {
  const transitionFrames = (timings && timings.transitionFrames) || 10;
  const s1 = getSceneDur("scene1");
  const s2 = getSceneDur("scene2");
  const s3 = getSceneDur("scene3");
  const s4 = getSceneDur("scene4");
  const s5 = getSceneDur("scene5");

  const tTiming = springTiming({
    config: { damping: 200 },
    durationInFrames: transitionFrames,
  });

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={s1}>
        <Scene1Hook duration={s1} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-left" })} timing={tTiming} />

      <TransitionSeries.Sequence durationInFrames={s2}>
        <Scene2ChaosToBoard duration={s2} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={tTiming} />

      <TransitionSeries.Sequence durationInFrames={s3}>
        <Scene3AlertsSchedule duration={s3} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={tTiming} />

      <TransitionSeries.Sequence durationInFrames={s4}>
        <Scene4SafetyControl duration={s4} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={tTiming} />

      <TransitionSeries.Sequence durationInFrames={s5}>
        <Scene5ClosingCta duration={s5} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
