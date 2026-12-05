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
  Cpu,
  Filter,
  ListChecks,
  Lock,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { FONT_CAIRO, LIGHT_AD_THEME } from "./automationAdTheme";
import {
  AnimatedCounter,
  AnimatedCursor,
  BiDiBadge,
  BreathingFloat,
  CameraRig,
  GlideCard,
  KineticArabicLine,
  LightAdShell,
  ShineSweep,
  SubtleSfx,
} from "./automationAdComponents";
import timings from "../timings.json";

const C = LIGHT_AD_THEME.colors;
const TOTAL_SCENES = 5;

const FALLBACK_DURATIONS = {
  scene1: 294,
  scene2: 565,
  scene3: 426,
  scene4: 383,
  scene5: 217,
};

const getSceneDur = (key) => {
  const s = timings && timings.scenes && timings.scenes[key];
  return s && typeof s.duration === "number" ? s.duration : FALLBACK_DURATIONS[key];
};

// =========================================================================
// SCENE 1 (HOOK): 4 Voice-Synced Beats (~9.8s)
// =========================================================================
const TypingDots = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
      {[0, 1, 2].map((i) => {
        const y = Math.sin(frame * 0.32 + i * 1.1) * 2.5;
        return (
          <span
            key={i}
            style={{
              width: 6,
              height: 6,
              borderRadius: 999,
              background: C.textMuted,
              transform: `translate3d(0, ${y}px, 0)`,
            }}
          />
        );
      })}
    </div>
  );
};

const CapabilityChip = ({ icon: Icon, label, index, startFrame }) => (
  <GlideCard fromSide="up" delay={startFrame + index * 5} distance={22} preset="bouncy" style={{ flex: 1 }}>
    <div
      dir="rtl"
      style={{
        background: C.cardBg,
        border: `1.5px solid ${C.indigoBorder}`,
        borderRadius: 16,
        padding: "12px 10px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 7,
        boxShadow: "0 8px 20px rgba(79, 70, 229, 0.08)",
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: C.indigoSoft,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon size={18} color={C.indigo} />
      </div>
      <span style={{ fontFamily: FONT_CAIRO, fontSize: 14, fontWeight: 800, color: C.textPrimary, textAlign: "center" }}>
        {label}
      </span>
    </div>
  </GlideCard>
);

const Scene1Hook = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b2 = Math.round(duration * 0.26); // ~76f: cursor strikes old bot
  const b3 = Math.round(duration * 0.48); // ~141f: hero command card + split bar
  const b4 = Math.round(duration * 0.76); // ~223f: 3 capability modules fan out

  const strikeProg = interpolate(frame, [b2 + 4, b2 + 18], [0, 1], {
    easing: Easing.bezier(...LIGHT_AD_THEME.bezier.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const morphP = spring({
    frame: Math.max(0, frame - (b2 + 20)),
    fps,
    config: LIGHT_AD_THEME.spring.standard,
  });
  const oldScale = interpolate(morphP, [0, 1], [1, 0.88]);
  const oldRot = interpolate(morphP, [0, 1], [0, -1.6]);
  const oldOp = interpolate(morphP, [0, 1], [1, 0.68], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const splitProg = interpolate(frame, [b3 + 12, b3 + 42], [0, 1], {
    easing: Easing.bezier(...LIGHT_AD_THEME.bezier.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dashOffset = -(frame * 2.2) % 24;
  const isStruck = frame >= b2 + 4;

  const cameraKeyframes = [
    { f: 0, scale: 1.0, x: 0, y: 12, tiltX: 0, tiltY: 0 },
    { f: b2, scale: 1.04, x: 0, y: 24, tiltX: 1, tiltY: 0 },
    { f: b3, scale: 1.07, x: 0, y: -14, tiltX: 0, tiltY: 0 },
    { f: b4, scale: 1.01, x: 0, y: 0, tiltX: 0, tiltY: 0 },
  ];

  const beats = [
    { from: 0, to: b2, text: "مش مجرد رد محفوظ وخلاص", highlight: "محفوظ", color: C.danger },
    { from: b2, to: b3, text: "الرد ده 10% بس من الأتمتة", highlight: "10%", color: C.indigo },
    { from: b3, to: b4, text: "الأتمتة الحقيقية أكبر بكتير", highlight: "أكبر", color: C.emerald },
    { from: b4, to: duration, text: "فرز + جدول مهام + تنبيهات", highlight: "تنبيهات", color: C.indigo },
  ];

  return (
    <LightAdShell badge="الحقيقة الكاملة" accentColor={C.indigo} sceneNum={1} totalScenes={TOTAL_SCENES} beats={beats}>
      <CameraRig keyframes={cameraKeyframes}>
        <div dir="rtl" style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
          {/* Beat 1: Incoming WhatsApp bubble */}
          <GlideCard fromSide="right" delay={2} distance={48}>
            <div
              style={{
                alignSelf: "flex-start",
                background: C.emeraldSoft,
                border: `1.5px solid ${C.emeraldBorder}`,
                borderRadius: "18px 18px 4px 18px",
                padding: "10px 16px",
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <MessageCircle size={18} color={C.emerald} />
              <span style={{ fontFamily: FONT_CAIRO, fontSize: 15, fontWeight: 700, color: C.emeraldText }}>
                ممكن تفاصيل الاشتراك وطريقة الدفع؟
              </span>
              <TypingDots />
            </div>
          </GlideCard>

          {/* Beat 1 -> 2: Old Bot Card -> Crossed out */}
          <GlideCard fromSide="left" delay={10} distance={44}>
            <div
              style={{
                position: "relative",
                background: isStruck ? C.cardSubtle : C.cardBg,
                border: `2px solid ${isStruck ? C.dangerBorder : C.borderStrong}`,
                borderRadius: 20,
                padding: "16px 20px",
                boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
                transform: `scale(${oldScale}) rotate(${oldRot}deg)`,
                opacity: oldOp,
                overflow: "hidden",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 12,
                      background: isStruck ? C.dangerSoft : C.cardSubtle,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {isStruck ? <X size={22} color={C.danger} /> : <MessageCircle size={22} color={C.textMuted} />}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <span style={{ fontFamily: FONT_CAIRO, fontSize: 20, fontWeight: 800, color: C.textSecondary }}>
                      رد تلقائي محفوظ
                    </span>
                    <span style={{ fontFamily: FONT_CAIRO, fontSize: 13.5, fontWeight: 500, color: C.textMuted }}>
                      تفكير قديم — رسالة ثابتة بدون تنظيم أو متابعة
                    </span>
                  </div>
                </div>
                <BiDiBadge
                  color={isStruck ? C.danger : C.textMuted}
                  bg={isStruck ? C.dangerSoft : C.cardSubtle}
                  border={isStruck ? C.dangerBorder : C.border}
                  style={{ fontSize: 13 }}
                >
                  {isStruck ? "10% فقط" : "تفكير قديم"}
                </BiDiBadge>
              </div>

              {isStruck && (
                <svg
                  viewBox="0 0 640 84"
                  preserveAspectRatio="none"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
                >
                  <line
                    x1="24"
                    y1="70"
                    x2={24 + 592 * strikeProg}
                    y2="14"
                    stroke={C.danger}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </div>
          </GlideCard>

          {/* Beat 3: Command Card + 10% vs 90% split bar */}
          <GlideCard fromSide="up" delay={b3} distance={34} preset="bouncy">
            <BreathingFloat amplitude={0.012} periodFrames={58}>
              <div
                style={{
                  position: "relative",
                  background: C.cardBg,
                  border: `2px solid ${C.indigoBorder}`,
                  borderRadius: 24,
                  padding: "22px 22px",
                  boxShadow: "0 18px 38px rgba(79, 70, 229, 0.12)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <ShineSweep triggerFrame={b3 + 12} durationFrames={22} borderRadius={24} />
                <KineticArabicLine
                  text="الأتمتة الحقيقية أكبر من مجرد رد"
                  delay={b3 + 2}
                  stepFrames={3}
                  highlightWord="أكبر"
                  highlightColor={C.indigo}
                  fontSize={34}
                  fontWeight={800}
                />

                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, fontWeight: 800 }}>
                    <span style={{ color: C.emeraldText }}>90% تنظيم وفرز وتشغيل ذكي</span>
                    <span style={{ color: C.textMuted }}>10% رد</span>
                  </div>
                  <div style={{ height: 12, borderRadius: 999, background: C.cardSubtle, overflow: "hidden", display: "flex" }}>
                    <div style={{ width: `${90 * splitProg}%`, height: "100%", background: C.emerald }} />
                    <div style={{ width: `${10 * splitProg}%`, height: "100%", background: C.borderStrong }} />
                  </div>
                </div>
              </div>
            </BreathingFloat>
          </GlideCard>

          {/* Beat 4: 3 Capability Modules + Animated SVG Connector */}
          {frame >= b4 - 6 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <svg width="100%" height="18" viewBox="0 0 640 18" style={{ display: "block" }}>
                <path
                  d="M 108 16 Q 320 2 532 16"
                  fill="none"
                  stroke={C.indigo}
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeDashoffset={dashOffset}
                />
                <circle cx="320" cy="7" r="4.5" fill={C.emerald} />
              </svg>
              <div style={{ display: "flex", gap: 12 }}>
                <CapabilityChip icon={Filter} label="فرز الطلبات" index={0} startFrame={b4} />
                <CapabilityChip icon={ListChecks} label="جدول مهام" index={1} startFrame={b4} />
                <CapabilityChip icon={BellRing} label="تنبيهات فورية" index={2} startFrame={b4} />
              </div>
            </div>
          )}
        </div>
      </CameraRig>

      <AnimatedCursor
        waypoints={[
          { f: b2 - 14, x: 560, y: 310 },
          { f: b2 + 2, x: 340, y: 245 },
          { f: b2 + 22, x: 340, y: 245 },
        ]}
        clickFrames={[b2 + 2]}
        rippleColor={C.danger}
        enterFrame={b2 - 14}
        exitFrame={b2 + 26}
      />

      <Audio src={staticFile("audio/scene1.wav")} volume={1} />
      <SubtleSfx file="whoosh.wav" atFrame={4} volume={LIGHT_AD_THEME.sfxVolume.whoosh} sceneDuration={duration} />
      <SubtleSfx file="pop.wav" atFrame={b2 + 2} volume={LIGHT_AD_THEME.sfxVolume.pop} sceneDuration={duration} />
      <SubtleSfx file="chime.wav" atFrame={b3 + 4} volume={LIGHT_AD_THEME.sfxVolume.chime} sceneDuration={duration} />
      <SubtleSfx file="tick.wav" atFrame={b4 + 2} volume={LIGHT_AD_THEME.sfxVolume.tick} sceneDuration={duration} />
    </LightAdShell>
  );
};

// =========================================================================
// SCENE 2 (CHAOS -> ORGANIZED SHEET): 5 Voice-Synced Beats (~18.8s)
// =========================================================================
const CHAOS_STORM = [
  { id: "q1", fromSide: "right", tilt: -2.2, icon: Mail, color: C.indigo, title: "مين بعت الإيميل؟", sub: "client.pro@gmail.com" },
  { id: "q2", fromSide: "left", tilt: 2.0, icon: Wallet, color: C.emerald, title: "مين حوّل فودافون كاش؟", sub: "350 EGP · صورة إيصال" },
  { id: "q3", fromSide: "right", tilt: -1.6, icon: MessageCircle, color: C.amber, title: "إيه الطلبات اللي لسه متفعلتش؟", sub: "رسالة وسط 240 شات" },
  { id: "q4", fromSide: "left", tilt: 1.8, icon: CalendarClock, color: C.danger, title: "ميعاد تسليم متأخر!", sub: "طلب بدون متابعة من ساعتين" },
];

const SHEET_ROWS = [
  { id: "r1", client: "أحمد محمود", service: "اشتراك سنوي", status: "جاهز للتفعيل", tone: "emerald" },
  { id: "r2", client: "سارة خالد", service: "تجديد باقة", status: "قيد الانتظار", tone: "amber" },
  { id: "r3", client: "كريم حسن", service: "خدمة رقمية", status: "تم التسليم", tone: "indigo" },
  { id: "r4", client: "ندى طارق", service: "تفعيل فوري", status: "مؤكد بالكامل", tone: "emerald" },
];

const ChaosStormCard = ({ item, index, startFrame, collapseFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const collapseP = spring({
    frame: Math.max(0, frame - collapseFrame),
    fps,
    config: LIGHT_AD_THEME.spring.snappy,
  });
  const pullY = interpolate(collapseP, [0, 1], [0, 75 - index * 22]);
  const sc = interpolate(collapseP, [0, 1], [1, 0.72]);
  const rot = interpolate(collapseP, [0, 1], [item.tilt, 0]);
  const op = interpolate(collapseP, [0, 0.65, 1], [1, 0.3, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (frame >= collapseFrame + 22) return null;
  const Icon = item.icon;

  return (
    <GlideCard fromSide={item.fromSide} delay={startFrame + index * 12} distance={60}>
      <div
        style={{
          background: C.cardBg,
          border: `1.5px solid ${C.borderStrong}`,
          borderRadius: 16,
          padding: "11px 14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          opacity: op,
          transform: `translate3d(0, ${pullY}px, 0) scale(${sc}) rotate(${rot}deg)`,
          boxShadow: "0 8px 20px rgba(15, 23, 42, 0.06)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: `${item.color}18`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Icon size={18} color={item.color} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <span style={{ fontFamily: FONT_CAIRO, fontSize: 15.5, fontWeight: 800, color: C.textPrimary }}>
              {item.title}
            </span>
            <span style={{ fontFamily: FONT_CAIRO, fontSize: 12.5, fontWeight: 500, color: C.textMuted }}>
              {item.sub}
            </span>
          </div>
        </div>
        <BiDiBadge color={item.color} bg={`${item.color}14`} border={`${item.color}44`} style={{ fontSize: 12 }}>
          غير مرتب
        </BiDiBadge>
      </div>
    </GlideCard>
  );
};

const SheetRowItem = ({ row, index, boardStart, highlightFrame }) => {
  const frame = useCurrentFrame();
  const isRowHighlighted = index === 0 && frame >= highlightFrame;

  const pillStyle =
    row.tone === "emerald"
      ? { color: C.emeraldText, bg: C.emeraldSoft, border: C.emeraldBorder }
      : row.tone === "amber"
      ? { color: C.amberText, bg: C.amberSoft, border: C.amberBorder }
      : { color: C.indigoText, bg: C.indigoSoft, border: C.indigoBorder };

  return (
    <GlideCard fromSide={index % 2 === 0 ? "right" : "left"} delay={boardStart + 6 + index * 5} distance={34}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: isRowHighlighted ? C.emeraldSoft : C.cardSubtle,
          border: `1.5px solid ${isRowHighlighted ? C.emerald : C.border}`,
          borderRadius: 13,
          padding: "10px 13px",
          gap: 8,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <span style={{ fontFamily: FONT_CAIRO, fontSize: 15.5, fontWeight: 800, color: C.textPrimary }}>
            {row.client}
          </span>
          <span style={{ fontFamily: FONT_CAIRO, fontSize: 12.5, fontWeight: 500, color: C.textSecondary }}>
            {row.service}
          </span>
        </div>
        <span
          style={{
            background: pillStyle.bg,
            color: pillStyle.color,
            border: `1.5px solid ${pillStyle.border}`,
            borderRadius: 999,
            padding: "4px 11px",
            fontFamily: FONT_CAIRO,
            fontSize: 13,
            fontWeight: 800,
          }}
        >
          {row.status}
        </span>
      </div>
    </GlideCard>
  );
};

const Scene2ChaosToBoard = ({ duration }) => {
  const frame = useCurrentFrame();
  const b2 = Math.round(duration * 0.18); // ~102f: 4 chaos questions glide in
  const b3 = Math.round(duration * 0.44); // ~248f: engine suction
  const b4 = Math.round(duration * 0.58); // ~328f: Google Sheet unfolds
  const b5 = Math.round(duration * 0.80); // ~452f: cursor click + 100% organized

  const dashOffset = -(frame * 2.5) % 24;
  const orgProg = interpolate(frame, [b5 + 6, b5 + 36], [0, 100], {
    easing: Easing.bezier(...LIGHT_AD_THEME.bezier.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cameraKeyframes = [
    { f: 0, scale: 1.0, x: 0, y: 0 },
    { f: b2, scale: 1.04, x: 0, y: 10 },
    { f: b3, scale: 1.08, x: 0, y: 0 },
    { f: b4, scale: 1.0, x: 0, y: 0 },
    { f: b5, scale: 1.06, x: 0, y: -14 },
  ];

  const beats = [
    { from: 0, to: b2, text: "التوهان بين مئات الشاتات", highlight: "الشاتات", color: C.danger },
    { from: b2, to: b3, text: "إيميلات + فودافون كاش + متابعة", highlight: "كاش", color: C.indigo },
    { from: b3, to: b4, text: "الأتمتة بتجمع كل ده", highlight: "بتجمع", color: C.emerald },
    { from: b4, to: b5, text: "جدول مهام واضح ومرتب", highlight: "جدول", color: C.emerald },
    { from: b5, to: duration, text: "0 طلبات ضايعة · مواعيد مظبوطة", highlight: "مظبوطة", color: C.indigo },
  ];

  return (
    <LightAdShell badge="تنظيم الطلبات والمهام" accentColor={C.emerald} sceneNum={2} totalScenes={TOTAL_SCENES} beats={beats}>
      <CameraRig keyframes={cameraKeyframes}>
        <div dir="rtl" style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12, paddingTop: 4 }}>
          {/* Beat 1: Counter alert banner */}
          <GlideCard fromSide="down" delay={2} distance={26}>
            <div
              style={{
                background: frame >= b4 ? C.emeraldSoft : C.dangerSoft,
                border: `1.5px solid ${frame >= b4 ? C.emeraldBorder : C.dangerBorder}`,
                borderRadius: 16,
                padding: "10px 16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span style={{ fontFamily: FONT_CAIRO, fontSize: 16, fontWeight: 800, color: frame >= b4 ? C.emeraldText : C.danger }}>
                {frame >= b4 ? "تم فرز وترتيب كل المحادثات تلقائياً" : "فوضى الرسائل اليومية بدون نظام"}
              </span>
              {frame >= b4 ? (
                <BiDiBadge color={C.emeraldText} bg="#FFFFFF" border={C.emeraldBorder} style={{ fontSize: 14 }}>
                  0 ضايع
                </BiDiBadge>
              ) : (
                <AnimatedCounter from={0} to={247} startFrame={6} durationFrames={32} prefix="+" suffix=" شات" color={C.danger} fontSize={20} />
              )}
            </div>
          </GlideCard>

          {/* Beat 2: Chaos storm collapsing at b3 */}
          {frame < b3 + 22 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {CHAOS_STORM.map((item, idx) => (
                <ChaosStormCard key={item.id} item={item} index={idx} startFrame={b2} collapseFrame={b3} />
              ))}
            </div>
          )}

          {/* Beat 3: Smart Engine suction arcs */}
          {frame >= b3 - 8 && frame < b4 + 14 && (
            <GlideCard fromSide="up" delay={b3 - 6} distance={22} preset="bouncy">
              <div
                style={{
                  background: C.indigoSoft,
                  border: `2px solid ${C.indigoBorder}`,
                  borderRadius: 20,
                  padding: "14px 18px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <svg width="100%" height="26" viewBox="0 0 600 26">
                  <path d="M 60 4 Q 180 22 300 22" fill="none" stroke={C.emerald} strokeWidth="3" strokeDasharray="6 6" strokeDashoffset={dashOffset} />
                  <path d="M 540 4 Q 420 22 300 22" fill="none" stroke={C.indigo} strokeWidth="3" strokeDasharray="6 6" strokeDashoffset={dashOffset} />
                  <circle cx="300" cy="20" r="5" fill={C.emerald} />
                </svg>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Cpu size={22} color={C.indigo} />
                  <span style={{ fontFamily: FONT_CAIRO, fontSize: 17.5, fontWeight: 800, color: C.indigoText }}>
                    محرك الأتمتة الذكي يفرز ويصنّف الآن...
                  </span>
                </div>
              </div>
            </GlideCard>
          )}

          {/* Beat 4 -> 5: Sleek Google Sheet / Task Board */}
          {frame >= b4 - 6 && (
            <GlideCard fromSide="up" delay={b4} distance={38} preset="bouncy">
              <BreathingFloat amplitude={0.01} periodFrames={66}>
                <div
                  style={{
                    position: "relative",
                    background: C.cardBg,
                    border: `2px solid ${C.emeraldBorder}`,
                    borderRadius: 22,
                    padding: "16px 16px",
                    boxShadow: "0 16px 36px rgba(16, 185, 129, 0.12)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <ShineSweep triggerFrame={b5 + 14} durationFrames={22} borderRadius={22} />

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 10,
                          background: C.emeraldSoft,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <ListChecks size={19} color={C.emerald} />
                      </div>
                      <span style={{ fontFamily: FONT_CAIRO, fontSize: 17.5, fontWeight: 800, color: C.textPrimary }}>
                        جدول المهام التلقائي
                      </span>
                    </div>
                    <BiDiBadge color={C.emeraldText} bg={C.emeraldSoft} border={C.emeraldBorder} style={{ fontSize: 12.5 }}>
                      Google Sheet · Live
                    </BiDiBadge>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {SHEET_ROWS.map((row, idx) => (
                      <SheetRowItem key={row.id} row={row} index={idx} boardStart={b4} highlightFrame={b5 + 6} />
                    ))}
                  </div>

                  {frame >= b5 && (
                    <div style={{ display: "flex", flexDirection: "column", gap: 5, marginTop: 4 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, fontWeight: 800 }}>
                        <span style={{ color: C.emeraldText }}>اكتمال الترتيب التلقائي</span>
                        <BiDiBadge color={C.emeraldText} bg={C.emeraldSoft} border={C.emeraldBorder} style={{ fontSize: 12.5 }}>
                          {`${Math.round(orgProg)}%`}
                        </BiDiBadge>
                      </div>
                      <div style={{ height: 9, borderRadius: 999, background: C.cardSubtle, overflow: "hidden" }}>
                        <div style={{ width: `${orgProg}%`, height: "100%", background: C.emerald, borderRadius: 999 }} />
                      </div>
                    </div>
                  )}
                </div>
              </BreathingFloat>
            </GlideCard>
          )}
        </div>
      </CameraRig>

      <AnimatedCursor
        waypoints={[
          { f: b5 - 12, x: 540, y: 490 },
          { f: b5 + 4, x: 220, y: 270 },
          { f: b5 + 24, x: 220, y: 270 },
        ]}
        clickFrames={[b5 + 6]}
        rippleColor={C.emerald}
        enterFrame={b5 - 12}
        exitFrame={b5 + 40}
      />

      <Sequence from={6} durationInFrames={Math.max(10, duration - 6)}>
        <Audio src={staticFile("audio/scene2.wav")} volume={1} />
      </Sequence>
      <SubtleSfx file="whoosh.wav" atFrame={6} volume={LIGHT_AD_THEME.sfxVolume.whoosh} sceneDuration={duration} />
      <SubtleSfx file="pop.wav" atFrame={b2} volume={LIGHT_AD_THEME.sfxVolume.pop} sceneDuration={duration} />
      <SubtleSfx file="pop.wav" atFrame={b2 + 24} volume={LIGHT_AD_THEME.sfxVolume.pop} sceneDuration={duration} />
      <SubtleSfx file="whoosh.wav" atFrame={b3} volume={LIGHT_AD_THEME.sfxVolume.whoosh} sceneDuration={duration} />
      <SubtleSfx file="chime.wav" atFrame={b4 + 4} volume={LIGHT_AD_THEME.sfxVolume.chime} sceneDuration={duration} />
      <SubtleSfx file="tick.wav" atFrame={b5 + 6} volume={LIGHT_AD_THEME.sfxVolume.tick} sceneDuration={duration} />
    </LightAdShell>
  );
};

// =========================================================================
// SCENE 3 (ALERTS & SCHEDULE): 4 Voice-Synced Beats (~14.2s)
// =========================================================================
const PRIORITY_TASKS = [
  { id: "p1", title: "تفعيل اشتراك العميل المميز", time: "10:15 AM" },
  { id: "p2", title: "مراجعة تحويل فودافون كاش المؤكد", time: "10:30 AM" },
  { id: "p3", title: "تسليم بيانات الحساب بضغطة واحدة", time: "10:45 AM" },
];

const PriorityRow = ({ item, index, startFrame, tickFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isDone = frame >= tickFrame;
  const p = spring({
    frame: Math.max(0, frame - tickFrame),
    fps,
    config: LIGHT_AD_THEME.spring.bouncy,
  });
  const checkScale = isDone ? interpolate(p, [0, 1], [0.7, 1]) : 1;

  return (
    <GlideCard fromSide="right" delay={startFrame + index * 6} distance={36}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          background: isDone ? C.emeraldSoft : C.cardSubtle,
          border: `1.5px solid ${isDone ? C.emeraldBorder : C.border}`,
          borderRadius: 15,
          padding: "12px 14px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ transform: `scale(${checkScale})`, display: "flex" }}>
            <CheckCircle2 size={23} color={isDone ? C.emerald : C.borderStrong} />
          </div>
          <span
            style={{
              fontFamily: FONT_CAIRO,
              fontSize: 16,
              fontWeight: 800,
              color: isDone ? C.emeraldText : C.textPrimary,
            }}
          >
            {item.title}
          </span>
        </div>
        <BiDiBadge
          color={isDone ? C.emeraldText : C.textMuted}
          bg="#FFFFFF"
          border={isDone ? C.emeraldBorder : C.border}
          style={{ fontSize: 12.5 }}
        >
          {item.time}
        </BiDiBadge>
      </div>
    </GlideCard>
  );
};

const Scene3AlertsSchedule = ({ duration }) => {
  const frame = useCurrentFrame();
  const b2 = Math.round(duration * 0.24); // ~102f: Toast notification pops
  const b3 = Math.round(duration * 0.48); // ~204f: Cursor ticks 3 tasks
  const b4 = Math.round(duration * 0.78); // ~332f: Delivered in 3s payoff

  const t1 = b3 + 12;
  const t2 = b3 + 42;
  const t3 = b3 + 72;

  const doneCount = (frame >= t1 ? 1 : 0) + (frame >= t2 ? 1 : 0) + (frame >= t3 ? 1 : 0);
  const bellTilt = frame >= b2 && frame <= b2 + 24 ? Math.sin(frame * 1.1) * 12 : 0;

  const cameraKeyframes = [
    { f: 0, scale: 1.0, x: 0, y: 0 },
    { f: b2, scale: 1.06, x: 0, y: 24 },
    { f: b3, scale: 1.02, x: 0, y: -12 },
    { f: b4, scale: 1.05, x: 0, y: -20 },
  ];

  const beats = [
    { from: 0, to: b2, text: "فرز ذكي للطلبات الجاهزة فقط", highlight: "الجاهزة", color: C.emerald },
    { from: b2, to: b3, text: "تنبيه فوري للي محتاج تدخلك", highlight: "تنبيه", color: C.indigo },
    { from: b3, to: b4, text: "أولويات ومواعيد شغلك مرتبة", highlight: "أولويات", color: C.emerald },
    { from: b4, to: duration, text: "تدخل تنفّذ وتسلّم في ثانية", highlight: "ثانية", color: C.indigo },
  ];

  return (
    <LightAdShell badge="أولويات وتنبيهات ذكية" accentColor={C.indigo} sceneNum={3} totalScenes={TOTAL_SCENES} beats={beats}>
      <CameraRig keyframes={cameraKeyframes}>
        <div dir="rtl" style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14, paddingTop: 6 }}>
          {/* Beat 1: Auto-Filter Funnel Pill */}
          <GlideCard fromSide="right" delay={4} distance={36}>
            <div
              style={{
                background: C.cardBg,
                border: `1.5px solid ${C.border}`,
                borderRadius: 18,
                padding: "11px 16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                boxShadow: "0 8px 20px rgba(15, 23, 42, 0.04)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <Filter size={19} color={C.indigo} />
                <span style={{ fontFamily: FONT_CAIRO, fontSize: 15, fontWeight: 700, color: C.textMuted }}>
                  تصفية تلقائية: 48 رسالة عادية
                </span>
              </div>
              <BiDiBadge color={C.emeraldText} bg={C.emeraldSoft} border={C.emeraldBorder} style={{ fontSize: 13 }}>
                3 جاهز للتنفيذ
              </BiDiBadge>
            </div>
          </GlideCard>

          {/* Beat 2: Notification Toast */}
          <GlideCard fromSide="down" delay={b2 - 14} distance={36} preset="bouncy">
            <BreathingFloat amplitude={0.011} periodFrames={56}>
              <div
                style={{
                  position: "relative",
                  background: C.cardBg,
                  border: `2px solid ${C.indigoBorder}`,
                  borderRadius: 22,
                  padding: "16px 18px",
                  boxShadow: "0 16px 34px rgba(79, 70, 229, 0.12)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <ShineSweep triggerFrame={b2 + 8} durationFrames={20} borderRadius={22} />
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 13,
                        background: C.indigoSoft,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transform: `rotate(${bellTilt}deg)`,
                      }}
                    >
                      <BellRing size={22} color={C.indigo} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                      <span style={{ fontFamily: FONT_CAIRO, fontSize: 17, fontWeight: 800, color: C.indigoText }}>
                        طلب جاهز للتفعيل: إيميل + تحويل مؤكد
                      </span>
                      <span style={{ fontFamily: FONT_CAIRO, fontSize: 13.5, fontWeight: 500, color: C.textSecondary }}>
                        محتاج تدخلك فقط — كل البيانات جاهزة قدامك
                      </span>
                    </div>
                  </div>
                  <BiDiBadge color={C.emeraldText} bg={C.emeraldSoft} border={C.emeraldBorder} style={{ fontSize: 12.5 }}>
                    الآن
                  </BiDiBadge>
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  <BiDiBadge color={C.indigoText} bg={C.indigoSoft} border={C.indigoBorder} style={{ fontSize: 12 }}>
                    Email Verified ✓
                  </BiDiBadge>
                  <BiDiBadge color={C.emeraldText} bg={C.emeraldSoft} border={C.emeraldBorder} style={{ fontSize: 12 }}>
                    Vodafone Cash ✓
                  </BiDiBadge>
                </div>
              </div>
            </BreathingFloat>
          </GlideCard>

          {/* Beat 3: Priority Checklist */}
          <GlideCard fromSide="up" delay={b3 - 26} distance={30}>
            <div
              style={{
                background: C.cardBg,
                border: `1.5px solid ${C.border}`,
                borderRadius: 22,
                padding: "16px 16px",
                display: "flex",
                flexDirection: "column",
                gap: 10,
                boxShadow: "0 10px 24px rgba(15, 23, 42, 0.05)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <CalendarClock size={20} color={C.indigo} />
                  <span style={{ fontFamily: FONT_CAIRO, fontSize: 17.5, fontWeight: 800, color: C.textPrimary }}>
                    أولويات ومواعيد اليوم
                  </span>
                </div>
                <BiDiBadge color={C.emeraldText} bg={C.emeraldSoft} border={C.emeraldBorder} style={{ fontSize: 13 }}>
                  {`${doneCount} / 3`}
                </BiDiBadge>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                <PriorityRow item={PRIORITY_TASKS[0]} index={0} startFrame={b3 - 18} tickFrame={t1} />
                <PriorityRow item={PRIORITY_TASKS[1]} index={1} startFrame={b3 - 18} tickFrame={t2} />
                <PriorityRow item={PRIORITY_TASKS[2]} index={2} startFrame={b3 - 18} tickFrame={t3} />
              </div>
            </div>
          </GlideCard>

          {/* Beat 4: Payoff Banner */}
          {frame >= b4 - 4 && (
            <GlideCard fromSide="up" delay={b4} distance={20} preset="bouncy">
              <div
                style={{
                  position: "relative",
                  background: C.emerald,
                  color: "#FFFFFF",
                  borderRadius: 16,
                  padding: "12px 18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  fontFamily: FONT_CAIRO,
                  fontSize: 17.5,
                  fontWeight: 800,
                  boxShadow: "0 10px 24px rgba(16, 185, 129, 0.25)",
                }}
              >
                <ShineSweep triggerFrame={b4 + 6} durationFrames={20} borderRadius={16} />
                <Zap size={20} color="#FFFFFF" />
                <span>تم التنفيذ والتسليم في 3 ثوانٍ</span>
              </div>
            </GlideCard>
          )}
        </div>
      </CameraRig>

      <AnimatedCursor
        waypoints={[
          { f: t1 - 12, x: 180, y: 470 },
          { f: t1, x: 565, y: 425 },
          { f: t2, x: 565, y: 492 },
          { f: t3, x: 565, y: 558 },
          { f: t3 + 18, x: 565, y: 558 },
        ]}
        clickFrames={[t1, t2, t3]}
        rippleColor={C.emerald}
        enterFrame={t1 - 12}
        exitFrame={t3 + 22}
      />

      <Sequence from={6} durationInFrames={Math.max(10, duration - 6)}>
        <Audio src={staticFile("audio/scene3.wav")} volume={1} />
      </Sequence>
      <SubtleSfx file="whoosh.wav" atFrame={6} volume={LIGHT_AD_THEME.sfxVolume.whoosh} sceneDuration={duration} />
      <SubtleSfx file="pop.wav" atFrame={b2} volume={LIGHT_AD_THEME.sfxVolume.pop} sceneDuration={duration} />
      <SubtleSfx file="tick.wav" atFrame={t1} volume={LIGHT_AD_THEME.sfxVolume.tick} sceneDuration={duration} />
      <SubtleSfx file="tick.wav" atFrame={t2} volume={LIGHT_AD_THEME.sfxVolume.tick} sceneDuration={duration} />
      <SubtleSfx file="tick.wav" atFrame={t3} volume={LIGHT_AD_THEME.sfxVolume.tick} sceneDuration={duration} />
      <SubtleSfx file="chime.wav" atFrame={b4 + 2} volume={LIGHT_AD_THEME.sfxVolume.chime} sceneDuration={duration} />
    </LightAdShell>
  );
};

// =========================================================================
// SCENE 4 (SIDE-LINE SAFETY & HUMAN CONTROL): 4 Voice-Synced Beats (~12.8s)
// =========================================================================
const SecurityBadge = ({ label, index, startFrame }) => (
  <GlideCard fromSide="up" delay={startFrame + index * 5} distance={16} style={{ flex: 1 }}>
    <div
      style={{
        background: C.emeraldSoft,
        border: `1px solid ${C.emeraldBorder}`,
        borderRadius: 12,
        padding: "8px 6px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 5,
        fontFamily: FONT_CAIRO,
        fontSize: 13,
        fontWeight: 800,
        color: C.emeraldText,
      }}
    >
      <Lock size={14} color={C.emerald} />
      <span>{label}</span>
    </div>
  </GlideCard>
);

const Scene4SafetyControl = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b2 = Math.round(duration * 0.30); // ~115f: 3 protection badges stagger in
  const b3 = Math.round(duration * 0.52); // ~199f: cursor flips manual control switch
  const b4 = Math.round(duration * 0.80); // ~306f: instant takeover confirmation

  const clickSwitchFrame = b3 + 22;
  const swP = spring({
    frame: Math.max(0, frame - clickSwitchFrame),
    fps,
    config: LIGHT_AD_THEME.spring.bouncy,
  });
  const knobX = interpolate(swP, [0, 1], [0, -30]);
  const isManual = frame >= clickSwitchFrame;

  const shieldPulse = 1 + 0.04 * Math.sin(frame * 0.16);

  const cameraKeyframes = [
    { f: 0, scale: 1.0, x: 0, y: 0 },
    { f: b2, scale: 1.05, x: 0, y: 18 },
    { f: b3, scale: 1.04, x: 0, y: -22 },
    { f: b4, scale: 1.0, x: 0, y: 0 },
  ];

  const beats = [
    { from: 0, to: b2, text: "خط جانبي مخصص للنظام", highlight: "جانبي", color: C.indigo },
    { from: b2, to: b3, text: "رقمك الأساسي بدون أي مخاطرة", highlight: "الأساسي", color: C.emerald },
    { from: b3, to: b4, text: "تتدخل وترد بنفسك في ثانية", highlight: "بنفسك", color: C.emerald },
    { from: b4, to: duration, text: "التحكم كامل في إيدك دائماً", highlight: "كامل", color: C.indigo },
  ];

  return (
    <LightAdShell badge="أمان كامل وتحكم بشري" accentColor={C.emerald} sceneNum={4} totalScenes={TOTAL_SCENES} beats={beats}>
      <CameraRig keyframes={cameraKeyframes}>
        <div dir="rtl" style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14, paddingTop: 6 }}>
          <KineticArabicLine
            text="رقمك الأساسي في أمان تام"
            delay={4}
            stepFrames={3}
            highlightWord="أمان"
            highlightColor={C.emerald}
            fontSize={32}
          />

          {/* Beat 1: Dual Phones with Isolation Barrier */}
          <div style={{ display: "flex", gap: 12, alignItems: "stretch" }}>
            <GlideCard fromSide="right" delay={10} distance={56} style={{ flex: 1 }}>
              <BreathingFloat amplitude={0.013} periodFrames={54} style={{ height: "100%" }}>
                <div
                  style={{
                    height: "100%",
                    boxSizing: "border-box",
                    background: C.cardBg,
                    border: `2px solid ${C.emeraldBorder}`,
                    borderRadius: 22,
                    padding: "18px 14px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    gap: 10,
                    boxShadow: "0 12px 28px rgba(16, 185, 129, 0.10)",
                  }}
                >
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 18,
                      background: C.emeraldSoft,
                      border: `1.5px solid ${C.emeraldBorder}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transform: `scale(${shieldPulse})`,
                    }}
                  >
                    <ShieldCheck size={34} color={C.emerald} />
                  </div>
                  <span style={{ fontFamily: FONT_CAIRO, fontSize: 19, fontWeight: 800, color: C.textPrimary }}>
                    رقمك الأساسي
                  </span>
                  <span style={{ fontFamily: FONT_CAIRO, fontSize: 13.5, fontWeight: 500, color: C.textSecondary, lineHeight: 1.45 }}>
                    معزول ومؤمّن بالكامل بدون ربط أو مخاطرة
                  </span>
                  <BiDiBadge color={C.emeraldText} bg={C.emeraldSoft} border={C.emeraldBorder} style={{ fontSize: 12.5 }}>
                    100% Protected
                  </BiDiBadge>
                </div>
              </BreathingFloat>
            </GlideCard>

            <GlideCard fromSide="left" delay={16} distance={56} style={{ flex: 1 }}>
              <BreathingFloat amplitude={0.013} periodFrames={60} style={{ height: "100%" }}>
                <div
                  style={{
                    height: "100%",
                    boxSizing: "border-box",
                    background: C.cardBg,
                    border: `2px solid ${C.indigoBorder}`,
                    borderRadius: 22,
                    padding: "18px 14px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    gap: 10,
                    boxShadow: "0 12px 28px rgba(79, 70, 229, 0.10)",
                  }}
                >
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 18,
                      background: C.indigoSoft,
                      border: `1.5px solid ${C.indigoBorder}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Smartphone size={32} color={C.indigo} />
                  </div>
                  <span style={{ fontFamily: FONT_CAIRO, fontSize: 19, fontWeight: 800, color: C.textPrimary }}>
                    خط جانبي للنظام
                  </span>
                  <span style={{ fontFamily: FONT_CAIRO, fontSize: 13.5, fontWeight: 500, color: C.textSecondary, lineHeight: 1.45 }}>
                    يدير الفرز والطلبات والتنبيهات 24 ساعة
                  </span>
                  <BiDiBadge color={C.indigoText} bg={C.indigoSoft} border={C.indigoBorder} style={{ fontSize: 12.5 }}>
                    Dedicated Line
                  </BiDiBadge>
                </div>
              </BreathingFloat>
            </GlideCard>
          </div>

          {/* Beat 2: 3 Security Badges */}
          {frame >= b2 - 8 && (
            <div style={{ display: "flex", gap: 10 }}>
              <SecurityBadge label="عزل 100%" index={0} startFrame={b2} />
              <SecurityBadge label="بدون حظر" index={1} startFrame={b2} />
              <SecurityBadge label="استقرار تام" index={2} startFrame={b2} />
            </div>
          )}

          {/* Beat 3 -> 4: Manual Takeover Toggle + Live Reply Input */}
          <GlideCard fromSide="up" delay={b3 - 14} distance={30}>
            <div
              style={{
                position: "relative",
                background: C.cardBg,
                border: `2px solid ${isManual ? C.emeraldBorder : C.indigoBorder}`,
                borderRadius: 22,
                padding: "16px 18px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                boxShadow: "0 12px 28px rgba(15, 23, 42, 0.06)",
              }}
            >
              <ShineSweep triggerFrame={b4} durationFrames={20} borderRadius={22} />

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      background: isManual ? C.emeraldSoft : C.indigoSoft,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <SlidersHorizontal size={20} color={isManual ? C.emerald : C.indigo} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <span style={{ fontFamily: FONT_CAIRO, fontSize: 18, fontWeight: 800, color: C.textPrimary }}>
                      التحكم كامل في إيدك
                    </span>
                    <span style={{ fontFamily: FONT_CAIRO, fontSize: 13.5, fontWeight: 500, color: C.textSecondary }}>
                      {isManual ? "تم التحويل للرد اليدوي الفوري بنجاح ✓" : "النظام التلقائي يعمل الآن — تدخل في أي لحظة"}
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
                      boxShadow: "0 2px 6px rgba(15, 23, 42, 0.22)",
                    }}
                  />
                </div>
              </div>

              {isManual && (
                <GlideCard fromSide="up" delay={clickSwitchFrame + 4} distance={14}>
                  <div
                    style={{
                      background: C.emeraldSoft,
                      border: `1px solid ${C.emeraldBorder}`,
                      borderRadius: 14,
                      padding: "10px 14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ fontFamily: FONT_CAIRO, fontSize: 14, fontWeight: 700, color: C.emeraldText }}>
                      أهلاً يا فندم! تم تفعيل طلبك فوراً...
                    </span>
                    <Send size={17} color={C.emerald} />
                  </div>
                </GlideCard>
              )}
            </div>
          </GlideCard>
        </div>
      </CameraRig>

      <AnimatedCursor
        waypoints={[
          { f: clickSwitchFrame - 16, x: 260, y: 430 },
          { f: clickSwitchFrame, x: 88, y: 545 },
          { f: clickSwitchFrame + 20, x: 88, y: 545 },
        ]}
        clickFrames={[clickSwitchFrame]}
        rippleColor={C.emerald}
        enterFrame={clickSwitchFrame - 16}
        exitFrame={clickSwitchFrame + 28}
      />

      <Sequence from={6} durationInFrames={Math.max(10, duration - 6)}>
        <Audio src={staticFile("audio/scene4.wav")} volume={1} />
      </Sequence>
      <SubtleSfx file="whoosh.wav" atFrame={10} volume={LIGHT_AD_THEME.sfxVolume.whoosh} sceneDuration={duration} />
      <SubtleSfx file="tick.wav" atFrame={b2 + 4} volume={LIGHT_AD_THEME.sfxVolume.tick} sceneDuration={duration} />
      <SubtleSfx file="pop.wav" atFrame={clickSwitchFrame} volume={LIGHT_AD_THEME.sfxVolume.pop} sceneDuration={duration} />
      <SubtleSfx file="chime.wav" atFrame={b4} volume={LIGHT_AD_THEME.sfxVolume.chime} sceneDuration={duration} />
    </LightAdShell>
  );
};

// =========================================================================
// SCENE 5 (CLOSING CTA): 3 High-Energy Beats (~7.2s)
// =========================================================================
const TrustChip = ({ label, index, startFrame }) => (
  <GlideCard fromSide="up" delay={startFrame + index * 5} distance={16}>
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        background: C.indigoSoft,
        color: C.indigoText,
        border: `1px solid ${C.indigoBorder}`,
        borderRadius: 999,
        padding: "7px 14px",
        fontFamily: FONT_CAIRO,
        fontSize: 14,
        fontWeight: 800,
      }}
    >
      <CheckCircle2 size={15} color={C.emerald} />
      <span>{label}</span>
    </span>
  </GlideCard>
);

const Scene5ClosingCta = ({ duration }) => {
  const frame = useCurrentFrame();
  const shapeRot = (frame * 0.45) % 360;

  const b2 = Math.round(duration * 0.36); // ~78f: CTA pill springs + ShineSweep
  const b3 = Math.round(duration * 0.72); // ~156f: 3 trust chips stagger in
  const underlineW = interpolate(frame, [38, 64], [0, 100], {
    easing: Easing.bezier(...LIGHT_AD_THEME.bezier.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cameraKeyframes = [
    { f: 0, scale: 0.98, x: 0, y: 8 },
    { f: b2, scale: 1.03, x: 0, y: 0 },
    { f: duration, scale: 1.0, x: 0, y: 0 },
  ];

  const beats = [
    { from: 0, to: b2, text: "نظّم شغلك ووفّر وقتك", highlight: "وقتك", color: C.indigo },
    { from: b2, to: duration, text: "خلينا نظبط النظام لشغلك", highlight: "لشغلك", color: C.emerald },
  ];

  return (
    <LightAdShell
      badge="ابدأ التطوير الآن"
      accentColor={C.indigo}
      sceneNum={5}
      totalScenes={TOTAL_SCENES}
      enableExit={false}
      beats={beats}
    >
      <CameraRig keyframes={cameraKeyframes}>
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
          <GlideCard fromSide="up" delay={4} distance={38} preset="bouncy" style={{ width: "100%" }}>
            <div
              style={{
                position: "relative",
                background: C.cardBg,
                border: `2px solid ${C.indigoBorder}`,
                borderRadius: 30,
                padding: "32px 24px",
                boxShadow: "0 20px 48px rgba(79, 70, 229, 0.13)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: 20,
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
                  padding: "6px 16px",
                  fontFamily: FONT_CAIRO,
                  fontSize: 15,
                  fontWeight: 800,
                }}
              >
                <Sparkles size={17} color={C.indigo} />
                <span>نظام مخصص لطبيعة شغلك</span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <KineticArabicLine
                  text="نظّم شغلك.. وفّر وقتك.. وركّز في النمو"
                  delay={8}
                  stepFrames={3}
                  highlightWord="النمو"
                  highlightColor={C.emerald}
                  fontSize={36}
                  fontWeight={800}
                />
                <div style={{ width: 140, height: 5, borderRadius: 999, background: C.cardSubtle, overflow: "hidden" }}>
                  <div style={{ width: `${underlineW}%`, height: "100%", background: C.emerald, borderRadius: 999 }} />
                </div>
              </div>

              <GlideCard fromSide="up" delay={b2} distance={24} preset="bouncy" style={{ width: "100%", maxWidth: 440 }}>
                <BreathingFloat amplitude={0.02} periodFrames={50}>
                  <div
                    style={{
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 12,
                      background: C.emerald,
                      color: "#FFFFFF",
                      borderRadius: 999,
                      padding: "18px 28px",
                      fontFamily: FONT_CAIRO,
                      fontSize: 25,
                      fontWeight: 800,
                      boxShadow: "0 14px 32px rgba(16, 185, 129, 0.30)",
                    }}
                  >
                    <ShineSweep triggerFrame={b2 + 12} durationFrames={22} borderRadius={999} />
                    <span>تواصل معنا للتعاون</span>
                    <ArrowLeft size={25} color="#FFFFFF" />
                  </div>
                </BreathingFloat>
              </GlideCard>

              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
                <TrustChip label="تنظيم مهام" index={0} startFrame={b3} />
                <TrustChip label="أمان رقمك" index={1} startFrame={b3} />
                <TrustChip label="تسليم سريع" index={2} startFrame={b3} />
              </div>
            </div>
          </GlideCard>
        </div>
      </CameraRig>

      <AnimatedCursor
        waypoints={[
          { f: b2 - 8, x: 520, y: 630 },
          { f: b2 + 14, x: 350, y: 515 },
          { f: b2 + 34, x: 350, y: 515 },
        ]}
        clickFrames={[b2 + 14]}
        rippleColor={C.indigo}
        enterFrame={b2 - 8}
        exitFrame={b2 + 40}
      />

      <Sequence from={6} durationInFrames={Math.max(10, duration - 6)}>
        <Audio src={staticFile("audio/scene5.wav")} volume={1} />
      </Sequence>
      <SubtleSfx file="whoosh.wav" atFrame={8} volume={LIGHT_AD_THEME.sfxVolume.whoosh} sceneDuration={duration} />
      <SubtleSfx file="pop.wav" atFrame={b2 + 14} volume={LIGHT_AD_THEME.sfxVolume.pop} sceneDuration={duration} />
      <SubtleSfx file="chime.wav" atFrame={b2 + 16} volume={LIGHT_AD_THEME.sfxVolume.chime} sceneDuration={duration} />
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
