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
  FileSpreadsheet,
  Frown,
  HelpCircle,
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
  AnimatedCursor,
  BiDiBadge,
  BlueTicks,
  BreathingFloat,
  CameraRig,
  GlideCard,
  KineticArabicLine,
  LightAdShell,
  RealisticPhoneMockup,
  ShineSweep,
  SparkBurst,
  SubtleSfx,
  TypingDots,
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
// SCENE 1 (9.3s / 294f — HOOK): 3D Phone -> Strikeout -> Kinetic Slam + Orbit
// =========================================================================
const OrbitMiniBadge = ({ icon: Icon, label, index, startFrame }) => {
  const frame = useCurrentFrame();
  const dy = Math.sin(frame * 0.09 + index * 1.4) * 5;
  return (
    <GlideCard fromSide={index % 2 === 0 ? "right" : "left"} delay={startFrame + index * 5} distance={24} preset="bouncy" style={{ flex: 1 }}>
      <div
        style={{
          transform: `translate3d(0, ${dy}px, 0)`,
          background: C.cardBg,
          border: `1.5px solid ${C.indigoBorder}`,
          borderRadius: 16,
          padding: "11px 6px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          boxShadow: "0 8px 18px rgba(79, 70, 229, 0.08)",
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 10,
            background: index % 2 === 0 ? C.indigoSoft : C.emeraldSoft,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={18} color={index % 2 === 0 ? C.indigo : C.emerald} />
        </div>
        <span style={{ fontFamily: FONT_CAIRO, fontSize: 12.5, fontWeight: 800, color: C.textPrimary, textAlign: "center" }}>
          {label}
        </span>
      </div>
    </GlideCard>
  );
};

const Scene1Hook = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tStrike = 76; // 2.5s
  const tShatter = 132; // 4.4s
  const tHero = 165; // 5.5s

  const strikeProg = interpolate(frame, [tStrike, tStrike + 16], [0, 1], {
    easing: Easing.bezier(...LIGHT_AD_THEME.bezier.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shakeDecay = interpolate(frame, [tStrike, tStrike + 22], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shakeX = frame >= tStrike && frame <= tStrike + 22 ? Math.sin((frame - tStrike) * 1.5) * 6 * shakeDecay : 0;

  const shatterP = spring({
    frame: Math.max(0, frame - tShatter),
    fps,
    config: LIGHT_AD_THEME.spring.snappy,
  });
  const phoneOutX = interpolate(shatterP, [0, 1], [0, -520]);
  const phoneOutOp = interpolate(shatterP, [0, 0.75, 1], [1, 0.3, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const underlineW = interpolate(frame, [tHero + 18, tHero + 44], [0, 100], {
    easing: Easing.bezier(...LIGHT_AD_THEME.bezier.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cameraKeyframes = [
    { f: 0, scale: 1.0, x: 0, y: 8 },
    { f: tStrike, scale: 1.09, x: 0, y: -12 },
    { f: tHero, scale: 1.0, x: 0, y: 0 },
    { f: duration, scale: 1.03, x: 0, y: 0 },
  ];

  const beats = [
    { from: 0, to: tStrike, text: "رد محفوظ وخلاص؟", highlight: "محفوظ", color: C.danger },
    { from: tStrike, to: tHero, text: "ده مش أتمتة حقيقية!", highlight: "أتمتة", color: C.danger },
    { from: tHero, to: duration, text: "الأتمتة أكبر من مجرد رد", highlight: "أكبر", color: C.emerald },
  ];

  return (
    <LightAdShell badge="الحقيقة الكاملة" accentColor={C.indigo} sceneNum={1} totalScenes={TOTAL_SCENES} beats={beats}>
      <CameraRig keyframes={cameraKeyframes}>
        <div dir="rtl" style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 18 }}>
          {/* 0.0 - 5.5s: 3D Phone Mockup + WhatsApp Robotic Reply + Strikeout */}
          {frame < tHero + 4 && (
            <div
              style={{
                transform: `translate3d(${phoneOutX + shakeX}px, 0, 0)`,
                opacity: phoneOutOp,
              }}
            >
              <GlideCard fromSide="up" delay={2} distance={54}>
                <RealisticPhoneMockup
                  title="متجر الاشتراكات"
                  subtitle="يرد تلقائياً"
                  rotateY={-5}
                  rotateX={3}
                  maxWidth={470}
                >
                  {/* Customer message */}
                  <div
                    style={{
                      alignSelf: "flex-start",
                      background: C.waOutgoing,
                      borderRadius: "14px 14px 4px 14px",
                      padding: "10px 14px",
                      maxWidth: "84%",
                      boxShadow: "0 2px 6px rgba(15,23,42,0.06)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                    }}
                  >
                    <span dir="rtl" style={{ fontFamily: FONT_CAIRO, fontSize: 16, fontWeight: 700, color: C.textPrimary }}>
                      بكام <span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate" }}>ChatGPT Plus</span>؟
                    </span>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 4 }}>
                      <span style={{ fontSize: 11, color: C.textMuted }}>02:14 م</span>
                      <BlueTicks size={14} />
                    </div>
                  </div>

                  {/* Typing dots before bot reply */}
                  {frame >= 18 && frame < 36 && (
                    <div
                      style={{
                        alignSelf: "flex-end",
                        background: "#FFFFFF",
                        borderRadius: "14px 14px 14px 4px",
                        padding: "10px 16px",
                      }}
                    >
                      <TypingDots />
                    </div>
                  )}

                  {/* Dull robotic grey bubble + strikeout */}
                  {frame >= 36 && (
                    <GlideCard fromSide="left" delay={36} distance={30}>
                      <div
                        style={{
                          position: "relative",
                          alignSelf: "flex-end",
                          background: "#E2E8F0",
                          border: `1.5px solid ${frame >= tStrike ? C.danger : C.borderStrong}`,
                          borderRadius: "14px 14px 14px 4px",
                          padding: "12px 14px",
                          maxWidth: "90%",
                        }}
                      >
                        <span style={{ fontFamily: FONT_CAIRO, fontSize: 15.5, fontWeight: 700, color: C.textSecondary }}>
                          أهلاً بك، سنرد عليك قريباً
                        </span>

                        {frame >= tStrike && (
                          <svg
                            viewBox="0 0 320 56"
                            preserveAspectRatio="none"
                            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
                          >
                            <line
                              x1="12"
                              y1="44"
                              x2={12 + 296 * strikeProg}
                              y2="12"
                              stroke={C.danger}
                              strokeWidth="4.5"
                              strokeLinecap="round"
                            />
                          </svg>
                        )}
                      </div>
                    </GlideCard>
                  )}

                  {/* Frustrated customer badge -> "ده مش أتمتة!" stamp */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                    {frame >= 52 && (
                      <GlideCard fromSide="right" delay={52} distance={20}>
                        <div
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            background: C.amberSoft,
                            border: `1px solid ${C.amberBorder}`,
                            borderRadius: 999,
                            padding: "5px 12px",
                            fontFamily: FONT_CAIRO,
                            fontSize: 13,
                            fontWeight: 800,
                            color: C.amberText,
                          }}
                        >
                          <Frown size={16} color={C.amberText} />
                          <span>رد بارد.. العميل مشي!</span>
                        </div>
                      </GlideCard>
                    )}

                    {frame >= tStrike + 6 && (
                      <GlideCard fromSide="left" delay={tStrike + 6} distance={18} preset="bouncy">
                        <div
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 5,
                            background: C.danger,
                            color: "#FFFFFF",
                            borderRadius: 999,
                            padding: "6px 14px",
                            fontFamily: FONT_CAIRO,
                            fontSize: 14,
                            fontWeight: 800,
                            boxShadow: "0 8px 18px rgba(239, 68, 68, 0.30)",
                          }}
                        >
                          <X size={16} color="#FFFFFF" />
                          <span>ده مش أتمتة!</span>
                        </div>
                      </GlideCard>
                    )}
                  </div>
                </RealisticPhoneMockup>
              </GlideCard>
            </div>
          )}

          {/* 5.5 - 9.3s: Bold Kinetic Headline + Floating Orbiting Icons */}
          {frame >= tHero - 8 && (
            <GlideCard fromSide="up" delay={tHero} distance={36} preset="bouncy">
              <BreathingFloat amplitude={0.012} periodFrames={54}>
                <div
                  style={{
                    position: "relative",
                    background: C.cardBg,
                    border: `2px solid ${C.indigoBorder}`,
                    borderRadius: 28,
                    padding: "28px 22px",
                    boxShadow: "0 20px 44px rgba(79, 70, 229, 0.14)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 18,
                  }}
                >
                  <ShineSweep triggerFrame={tHero + 14} durationFrames={22} borderRadius={28} />
                  <SparkBurst triggerFrame={tHero + 6} color={C.emerald} accent={C.indigo} />

                  <BiDiBadge color={C.emeraldText} bg={C.emeraldSoft} border={C.emeraldBorder} style={{ fontSize: 14 }}>
                    Smart Business Automation
                  </BiDiBadge>

                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                    <KineticArabicLine
                      text="الأتمتة الحقيقية أكبر من مجرد رد"
                      delay={tHero + 2}
                      stepFrames={3}
                      highlightWord="أكبر"
                      highlightColor={C.indigo}
                      fontSize={38}
                      fontWeight={800}
                    />
                    <div style={{ width: 220, height: 6, borderRadius: 999, background: C.cardSubtle, overflow: "hidden" }}>
                      <div
                        style={{
                          width: `${underlineW}%`,
                          height: "100%",
                          borderRadius: 999,
                          background: `linear-gradient(90deg, ${C.emerald}, ${C.indigo})`,
                        }}
                      />
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 10, width: "100%", marginTop: 4 }}>
                    <OrbitMiniBadge icon={CalendarClock} label="مواعيدك" index={0} startFrame={tHero + 16} />
                    <OrbitMiniBadge icon={FileSpreadsheet} label="جدول مهام" index={1} startFrame={tHero + 16} />
                    <OrbitMiniBadge icon={BellRing} label="تنبيهات" index={2} startFrame={tHero + 16} />
                    <OrbitMiniBadge icon={ShieldCheck} label="أمان تام" index={3} startFrame={tHero + 16} />
                  </div>
                </div>
              </BreathingFloat>
            </GlideCard>
          )}
        </div>
      </CameraRig>

      <Audio src={staticFile("audio/scene1.wav")} volume={1} />
      <SubtleSfx file="whoosh.wav" atFrame={4} volume={LIGHT_AD_THEME.sfxVolume.whoosh} sceneDuration={duration} />
      <SubtleSfx file="pop.wav" atFrame={36} volume={LIGHT_AD_THEME.sfxVolume.pop} sceneDuration={duration} />
      <SubtleSfx file="pop.wav" atFrame={tStrike} volume={LIGHT_AD_THEME.sfxVolume.pop} sceneDuration={duration} />
      <SubtleSfx file="whoosh.wav" atFrame={tShatter} volume={LIGHT_AD_THEME.sfxVolume.whoosh} sceneDuration={duration} />
      <SubtleSfx file="chime.wav" atFrame={tHero + 2} volume={LIGHT_AD_THEME.sfxVolume.chime} sceneDuration={duration} />
    </LightAdShell>
  );
};

// =========================================================================
// SCENE 2 (18.4s / 565f — CHAOS -> SMART TASK BOARD, 5 DISTINCT BEATS)
// =========================================================================
const FLOOD_NOTIFS = [
  { id: "n1", delay: 10, sender: "أحمد علي", msg: "حولتلك فودافون كاش دلوقتي" },
  { id: "n2", delay: 24, sender: "سارة محمد", msg: "ده إيميلي للتفعيل: sara@..." },
  { id: "n3", delay: 38, sender: "كريم طارق", msg: "الحساب لسه متفعلش ليه؟" },
  { id: "n4", delay: 52, sender: "منى سامي", msg: "بعتلك الإيصال على الواتس" },
  { id: "n5", delay: 66, sender: "يوسف حسن", msg: "ممكن تجديد Claude Pro؟" },
];

const CHAOS_CALLOUTS = [
  { id: "c1", fromSide: "right", delay: 108, icon: Mail, color: C.indigo, text: "ده إيميلي: ahmed@...", tag: "إيميل تاه" },
  { id: "c2", fromSide: "left", delay: 126, icon: Wallet, color: C.vodafoneRed, text: "تم تحويل 450 ج.م", tag: "فودافون كاش" },
  { id: "c3", fromSide: "right", delay: 144, icon: MessageCircle, color: C.amberText, text: "الحساب لسه متفعلش؟", tag: "بدون متابعة" },
];

const TASK_BOARD_ROWS = [
  { id: "b1", client: "أحمد علي", plan: "ChatGPT Plus", paid: "450 ج.م", flipFrame: 375 },
  { id: "b2", client: "سارة محمد", plan: "Claude Pro", paid: "650 ج.م", flipFrame: 395 },
  { id: "b3", client: "كريم طارق", plan: "Google AI Pro", paid: "550 ج.م", flipFrame: 415 },
  { id: "b4", client: "منى سامي", plan: "ChatGPT Plus", paid: "450 ج.م", flipFrame: 435 },
];

const FloodNotifRow = ({ item }) => (
  <GlideCard fromSide="down" delay={item.delay} distance={22} preset="snappy">
    <div
      dir="rtl"
      style={{
        background: "#FFFFFF",
        border: `1px solid ${C.border}`,
        borderRadius: 12,
        padding: "8px 11px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 3px 10px rgba(15,23,42,0.06)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ width: 8, height: 8, borderRadius: 999, background: C.danger, flexShrink: 0 }} />
        <span style={{ fontFamily: FONT_CAIRO, fontSize: 13.5, fontWeight: 800, color: C.textPrimary }}>
          {item.sender}:
        </span>
        <span style={{ fontFamily: FONT_CAIRO, fontSize: 13, fontWeight: 500, color: C.textSecondary }}>
          {item.msg}
        </span>
      </div>
      <BiDiBadge color={C.danger} bg={C.dangerSoft} border={C.dangerBorder} style={{ fontSize: 11 }}>
        جديد
      </BiDiBadge>
    </div>
  </GlideCard>
);

const ChaosCalloutCard = ({ item, index, pullFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pullP = spring({
    frame: Math.max(0, frame - pullFrame),
    fps,
    config: LIGHT_AD_THEME.spring.snappy,
  });
  const pullY = interpolate(pullP, [0, 1], [0, 75 - index * 28]);
  const sc = interpolate(pullP, [0, 1], [1, 0.45]);
  const op = interpolate(pullP, [0, 0.7, 1], [1, 0.25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const qPulse = 1 + 0.1 * Math.sin(frame * 0.28 + index);

  if (frame >= pullFrame + 22) return null;
  const Icon = item.icon;

  return (
    <GlideCard fromSide={item.fromSide} delay={item.delay} distance={64}>
      <div
        dir="rtl"
        style={{
          background: C.cardBg,
          border: `1.5px solid ${C.borderStrong}`,
          borderRadius: 18,
          padding: "12px 15px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          opacity: op,
          transform: `translate3d(0, ${pullY}px, 0) scale(${sc})`,
          boxShadow: "0 10px 24px rgba(15, 23, 42, 0.07)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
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
            <span style={{ fontFamily: FONT_CAIRO, fontSize: 16, fontWeight: 800, color: C.textPrimary }}>
              {item.text}
            </span>
            <span style={{ fontFamily: FONT_CAIRO, fontSize: 12.5, fontWeight: 700, color: item.color }}>
              {item.tag}
            </span>
          </div>
        </div>
        <div style={{ transform: `scale(${qPulse})`, display: "flex" }}>
          <HelpCircle size={22} color={C.danger} />
        </div>
      </div>
    </GlideCard>
  );
};

const BoardTableRow = ({ row, index, boardStart }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isReady = frame >= row.flipFrame;
  const flipP = spring({
    frame: Math.max(0, frame - row.flipFrame),
    fps,
    config: LIGHT_AD_THEME.spring.bouncy,
  });
  const pillScale = isReady ? interpolate(flipP, [0, 1], [0.82, 1]) : 1;

  return (
    <GlideCard fromSide={index % 2 === 0 ? "right" : "left"} delay={boardStart + 6 + index * 5} distance={32}>
      <div
        dir="rtl"
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 1.25fr 0.85fr 1.15fr",
          alignItems: "center",
          gap: 6,
          background: isReady ? C.emeraldSoft : C.cardSubtle,
          border: `1.5px solid ${isReady ? C.emeraldBorder : C.border}`,
          borderRadius: 12,
          padding: "10px 10px",
          fontFamily: FONT_CAIRO,
          fontSize: 13.5,
          fontWeight: 700,
          color: C.textPrimary,
        }}
      >
        <span style={{ fontWeight: 800 }}>{row.client}</span>
        <span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate", fontSize: 12.5, color: C.indigoText, textAlign: "center" }}>
          {row.plan}
        </span>
        <span style={{ fontSize: 12.5, color: C.textSecondary, textAlign: "center" }}>{row.paid}</span>
        <div style={{ display: "flex", justifyContent: "flex-end", transform: `scale(${pillScale})` }}>
          <span
            style={{
              background: isReady ? C.emerald : C.amberSoft,
              color: isReady ? "#FFFFFF" : C.amberText,
              border: `1px solid ${isReady ? C.emerald : C.amberBorder}`,
              borderRadius: 999,
              padding: "3px 9px",
              fontSize: 12,
              fontWeight: 800,
            }}
          >
            {isReady ? "جاهز للتفعيل" : "قيد الانتظار"}
          </span>
        </div>
      </div>
    </GlideCard>
  );
};

const Scene2ChaosToBoard = ({ duration }) => {
  const frame = useCurrentFrame();

  const b2 = 105; // 3.5s: Split Chaos Callouts
  const b3 = 225; // 7.5s: Automation Funnel Moment
  const b4 = 330; // 11.0s: Live Google Sheet / Task Board
  const b5 = 465; // 15.5s: Payoff Counter

  const unreadVal = Math.round(
    interpolate(frame, [8, 86], [12, 99], {
      easing: Easing.bezier(...LIGHT_AD_THEME.bezier.easeOutExpo),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const unreadLabel = unreadVal >= 99 ? "99+" : String(unreadVal);

  const pulsePos = ((frame - b3) * 0.04) % 1;
  const checkSweepW = interpolate(frame, [b5 + 6, b5 + 32], [0, 100], {
    easing: Easing.bezier(...LIGHT_AD_THEME.bezier.easeOutExpo),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cameraKeyframes = [
    { f: 0, scale: 1.0, x: 0, y: 0 },
    { f: b2, scale: 1.07, x: 0, y: 6 },
    { f: b3, scale: 1.12, x: 0, y: 0 },
    { f: b4, scale: 1.0, x: 0, y: 0 },
    { f: b5, scale: 1.05, x: 0, y: -8 },
  ];

  const beats = [
    { from: 0, to: b2, text: "مئات الشاتات وإشعارات ما بتوقفش", highlight: "الشاتات", color: C.danger },
    { from: b2, to: b3, text: "مين بعت الإيميل؟ مين حوّل كاش؟", highlight: "كاش", color: C.vodafoneRed },
    { from: b3, to: b4, text: "الأتمتة بتسحب كل الفوضى دي", highlight: "بتسحب", color: C.indigo },
    { from: b4, to: b5, text: "جدول مهام أوتوماتيك بحالة كل طلب", highlight: "جدول", color: C.emerald },
    { from: b5, to: duration, text: "0% توهان — 100% تنظيم", highlight: "100%", color: C.emerald },
  ];

  return (
    <LightAdShell badge="من الفوضى للنظام" accentColor={C.emerald} sceneNum={2} totalScenes={TOTAL_SCENES} beats={beats}>
      <CameraRig keyframes={cameraKeyframes}>
        <div dir="rtl" style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          {/* Beat 1 (0.0-3.5s): Smartphone Message Flood + 12->99+ badge */}
          {frame < b2 + 12 && (
            <GlideCard fromSide="up" delay={2} distance={36}>
              <RealisticPhoneMockup
                title="واتساب الاشتراكات"
                subtitle="رسائل متراكمة"
                unreadCount={unreadLabel}
                rotateY={4}
                rotateX={2}
                maxWidth={500}
              >
                {FLOOD_NOTIFS.map((item) => (
                  <FloodNotifRow key={item.id} item={item} />
                ))}
              </RealisticPhoneMockup>
            </GlideCard>
          )}

          {/* Beat 2 & 3 (3.5-11.0s): Split Chaos Callouts + Funnel Suction */}
          {frame >= b2 && frame < b4 + 8 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              {CHAOS_CALLOUTS.map((item, idx) => (
                <ChaosCalloutCard key={item.id} item={item} index={idx} pullFrame={b3 + 16} />
              ))}

              {frame >= b3 && (
                <GlideCard fromSide="up" delay={b3} distance={24} preset="bouncy">
                  <div
                    style={{
                      background: C.indigoSoft,
                      border: `2px solid ${C.indigoBorder}`,
                      borderRadius: 22,
                      padding: "16px 18px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 8,
                      boxShadow: "0 14px 32px rgba(79, 70, 229, 0.14)",
                    }}
                  >
                    <svg width="100%" height="36" viewBox="0 0 600 36">
                      <path d="M 60 4 C 140 30, 220 30, 300 30" fill="none" stroke={C.indigo} strokeWidth="3" strokeDasharray="6 6" />
                      <path d="M 540 4 C 460 30, 380 30, 300 30" fill="none" stroke={C.emerald} strokeWidth="3" strokeDasharray="6 6" />
                      <circle cx={60 + 240 * pulsePos} cy={4 + 26 * Math.sin(pulsePos * Math.PI * 0.5)} r="6" fill={C.indigo} />
                      <circle cx={540 - 240 * pulsePos} cy={4 + 26 * Math.sin(pulsePos * Math.PI * 0.5)} r="6" fill={C.emerald} />
                    </svg>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Cpu size={24} color={C.indigo} />
                      <span style={{ fontFamily: FONT_CAIRO, fontSize: 19, fontWeight: 800, color: C.indigoText }}>
                        محرك الأتمتة الذكي — تجميع وفرز تلقائي
                      </span>
                    </div>
                  </div>
                </GlideCard>
              )}
            </div>
          )}

          {/* Beat 4 & 5 (11.0-18.4s): Google Sheet / Task Board + Payoff Pill */}
          {frame >= b4 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {frame >= b5 && (
                <GlideCard fromSide="right" delay={b5} distance={28} preset="bouncy">
                  <div style={{ display: "flex", justifyContent: "flex-start" }}>
                    <div
                      style={{
                        position: "relative",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 10,
                        background: C.emerald,
                        color: "#FFFFFF",
                        borderRadius: 999,
                        padding: "9px 20px",
                        fontFamily: FONT_CAIRO,
                        fontSize: 17,
                        fontWeight: 800,
                        boxShadow: "0 10px 24px rgba(16, 185, 129, 0.28)",
                      }}
                    >
                      <ShineSweep triggerFrame={b5 + 10} durationFrames={20} borderRadius={999} />
                      <CheckCircle2 size={20} color="#FFFFFF" />
                      <span>0% توهان — 100% تنظيم</span>
                    </div>
                  </div>
                </GlideCard>
              )}

              <GlideCard fromSide="up" delay={b4} distance={36} preset="bouncy">
                <div
                  style={{
                    position: "relative",
                    background: C.cardBg,
                    border: `2px solid ${C.emeraldBorder}`,
                    borderRadius: 22,
                    padding: "16px 14px",
                    boxShadow: "0 18px 38px rgba(16, 185, 129, 0.12)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <ShineSweep triggerFrame={b5 + 12} durationFrames={22} borderRadius={22} />

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <FileSpreadsheet size={20} color={C.emerald} />
                      <span style={{ fontFamily: FONT_CAIRO, fontSize: 17, fontWeight: 800, color: C.textPrimary }}>
                        جدول المهام التلقائي
                      </span>
                    </div>
                    <BiDiBadge color={C.emeraldText} bg={C.emeraldSoft} border={C.emeraldBorder} style={{ fontSize: 12 }}>
                      Google Sheet · Live
                    </BiDiBadge>
                  </div>

                  {/* Table Header */}
                  <div
                    dir="rtl"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1.1fr 1.25fr 0.85fr 1.15fr",
                      gap: 6,
                      padding: "6px 10px",
                      fontFamily: FONT_CAIRO,
                      fontSize: 12.5,
                      fontWeight: 800,
                      color: C.textMuted,
                      borderBottom: `1.5px solid ${C.border}`,
                    }}
                  >
                    <span>العميل</span>
                    <span style={{ textAlign: "center" }}>الباقة</span>
                    <span style={{ textAlign: "center" }}>التحويل</span>
                    <span style={{ textAlign: "left" }}>الحالة</span>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {TASK_BOARD_ROWS.map((row, idx) => (
                      <BoardTableRow key={row.id} row={row} index={idx} boardStart={b4} />
                    ))}
                  </div>

                  {frame >= b5 && (
                    <div style={{ height: 7, borderRadius: 999, background: C.cardSubtle, overflow: "hidden", marginTop: 2 }}>
                      <div style={{ width: `${checkSweepW}%`, height: "100%", background: C.emerald, borderRadius: 999 }} />
                    </div>
                  )}
                </div>
              </GlideCard>
            </div>
          )}
        </div>
      </CameraRig>

      <Sequence from={6} durationInFrames={Math.max(10, duration - 6)}>
        <Audio src={staticFile("audio/scene2.wav")} volume={1} />
      </Sequence>
      <SubtleSfx file="tick.wav" atFrame={12} volume={LIGHT_AD_THEME.sfxVolume.tick} sceneDuration={duration} />
      <SubtleSfx file="tick.wav" atFrame={38} volume={LIGHT_AD_THEME.sfxVolume.tick} sceneDuration={duration} />
      <SubtleSfx file="whoosh.wav" atFrame={b2} volume={LIGHT_AD_THEME.sfxVolume.whoosh} sceneDuration={duration} />
      <SubtleSfx file="whoosh.wav" atFrame={b3} volume={LIGHT_AD_THEME.sfxVolume.whoosh} sceneDuration={duration} />
      <SubtleSfx file="pop.wav" atFrame={375} volume={LIGHT_AD_THEME.sfxVolume.pop} sceneDuration={duration} />
      <SubtleSfx file="pop.wav" atFrame={395} volume={LIGHT_AD_THEME.sfxVolume.pop} sceneDuration={duration} />
      <SubtleSfx file="pop.wav" atFrame={415} volume={LIGHT_AD_THEME.sfxVolume.pop} sceneDuration={duration} />
      <SubtleSfx file="chime.wav" atFrame={b5} volume={LIGHT_AD_THEME.sfxVolume.chime} sceneDuration={duration} />
    </LightAdShell>
  );
};

// =========================================================================
// SCENE 3 (13.7s / 426f — SMART PRIORITIES & ALERTS, 4 DISTINCT BEATS)
// =========================================================================
const PRIORITY_ROWS = [
  { id: "p1", fromSide: "right", time: "02:00 م", task: "تفعيل ChatGPT", tag: "عاجل", clickFrame: 245 },
  { id: "p2", fromSide: "left", time: "02:15 م", task: "تسليم Claude Pro", tag: "جاهز", clickFrame: 280 },
  { id: "p3", fromSide: "right", time: "02:30 م", task: "متابعة عميل", tag: "جاهز", clickFrame: 9999 },
];

const PriorityTaskCard = ({ item, index, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isDone = frame >= item.clickFrame;
  const p = spring({
    frame: Math.max(0, frame - item.clickFrame),
    fps,
    config: LIGHT_AD_THEME.spring.bouncy,
  });
  const btnScale = isDone ? interpolate(p, [0, 1], [0.86, 1]) : 1;

  return (
    <GlideCard fromSide={item.fromSide} delay={startFrame + index * 10} distance={46}>
      <div
        dir="rtl"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
          background: isDone ? C.emeraldSoft : C.cardSubtle,
          border: `1.5px solid ${isDone ? C.emeraldBorder : C.border}`,
          borderRadius: 15,
          padding: "11px 12px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <CheckCircle2 size={21} color={isDone ? C.emerald : C.borderStrong} />
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ fontFamily: FONT_CAIRO, fontSize: 15, fontWeight: 800, color: isDone ? C.emeraldText : C.textPrimary }}>
              {item.time} · {item.task}
            </span>
            <span
              style={{
                alignSelf: "flex-start",
                fontFamily: FONT_CAIRO,
                fontSize: 11.5,
                fontWeight: 800,
                color: item.tag === "عاجل" ? C.danger : C.indigoText,
                background: item.tag === "عاجل" ? C.dangerSoft : C.indigoSoft,
                borderRadius: 999,
                padding: "1px 8px",
              }}
            >
              {item.tag}
            </span>
          </div>
        </div>

        <div
          style={{
            transform: `scale(${btnScale})`,
            background: isDone ? C.emerald : C.indigo,
            color: "#FFFFFF",
            borderRadius: 10,
            padding: "6px 12px",
            fontFamily: FONT_CAIRO,
            fontSize: 12.5,
            fontWeight: 800,
            flexShrink: 0,
          }}
        >
          {isDone ? "تم ✓" : "تم التنفيذ"}
        </div>
      </div>
    </GlideCard>
  );
};

const Scene3AlertsSchedule = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b1Drop = 52; // notification drops in beat 1
  const b2 = 105; // 3.5s: Daily Priority Board
  const b3 = 225; // 7.5s: Animated Cursor Action
  const b4 = 330; // 11.0s: Speed Highlight

  const clutterOutP = spring({
    frame: Math.max(0, frame - 34),
    fps,
    config: LIGHT_AD_THEME.spring.snappy,
  });
  const clutterX = interpolate(clutterOutP, [0, 1], [0, 520]);
  const clutterOp = interpolate(clutterOutP, [0, 0.7, 1], [1, 0.25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const progVal =
    frame < 245
      ? 30
      : frame < 280
      ? interpolate(frame, [245, 265], [30, 68], {
          easing: Easing.bezier(...LIGHT_AD_THEME.bezier.easeOutExpo),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(frame, [280, 305], [68, 100], {
          easing: Easing.bezier(...LIGHT_AD_THEME.bezier.easeOutExpo),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const bellTilt = frame >= b1Drop && frame <= b1Drop + 26 ? Math.sin(frame * 1.1) * 12 : 0;

  const cameraKeyframes = [
    { f: 0, scale: 1.0, x: 0, y: 0 },
    { f: b1Drop, scale: 1.06, x: 0, y: 18 },
    { f: b2, scale: 1.02, x: 0, y: 0 },
    { f: b3, scale: 1.08, x: -18, y: -14 },
    { f: b4, scale: 1.0, x: 0, y: 0 },
  ];

  const beats = [
    { from: 0, to: b2, text: "بدل التدوير.. تنبيه بالجاهز بس", highlight: "تنبيه", color: C.indigo },
    { from: b2, to: b3, text: "أولوياتك ومواعيد شغلك قدامك", highlight: "أولوياتك", color: C.indigo },
    { from: b3, to: b4, text: "ضغطة واحدة وتأكيد فوري", highlight: "واحدة", color: C.emerald },
    { from: b4, to: duration, text: "تدخل تنفّذ وتسلّم في ثانية", highlight: "ثانية", color: C.emerald },
  ];

  return (
    <LightAdShell badge="أولويات وتنبيهات ذكية" accentColor={C.indigo} sceneNum={3} totalScenes={TOTAL_SCENES} beats={beats}>
      <CameraRig keyframes={cameraKeyframes}>
        <div dir="rtl" style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 13 }}>
          {/* Beat 1a: Cluttered chat list sliding away */}
          {frame < b1Drop + 16 && (
            <div style={{ transform: `translate3d(${clutterX}px, 0, 0)`, opacity: clutterOp }}>
              <div
                style={{
                  background: C.cardSubtle,
                  border: `1.5px solid ${C.borderStrong}`,
                  borderRadius: 16,
                  padding: "12px 16px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontFamily: FONT_CAIRO, fontSize: 15, fontWeight: 700, color: C.textMuted }}>
                  تدوير يدوي وسط 180 محادثة...
                </span>
                <BiDiBadge color={C.danger} bg={C.dangerSoft} border={C.dangerBorder} style={{ fontSize: 12 }}>
                  تضييع وقت
                </BiDiBadge>
              </div>
            </div>
          )}

          {/* Beat 1b: Sleek Glass Notification Banner */}
          {frame >= b1Drop - 4 && (
            <GlideCard fromSide="down" delay={b1Drop} distance={34} preset="bouncy">
              <div
                style={{
                  background: "rgba(255, 255, 255, 0.94)",
                  border: `2px solid ${C.indigoBorder}`,
                  borderRadius: 20,
                  padding: "14px 16px",
                  boxShadow: "0 14px 32px rgba(79, 70, 229, 0.14)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 13,
                      background: C.indigoSoft,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transform: `rotate(${bellTilt}deg)`,
                    }}
                  >
                    <BellRing size={21} color={C.indigo} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <span style={{ fontFamily: FONT_CAIRO, fontSize: 16, fontWeight: 800, color: C.indigoText }}>
                      طلب جاهز للتفعيل • إيميل + تحويل مؤكد
                    </span>
                    <span style={{ fontFamily: FONT_CAIRO, fontSize: 12.5, fontWeight: 500, color: C.textSecondary }}>
                      تمت المراجعة تلقائياً — جاهز لتدخلك الآن
                    </span>
                  </div>
                </div>
                <BiDiBadge color={C.emeraldText} bg={C.emeraldSoft} border={C.emeraldBorder} style={{ fontSize: 12 }}>
                  الآن
                </BiDiBadge>
              </div>
            </GlideCard>
          )}

          {/* Beat 2 & 3: Daily Priority Board + Progress Bar */}
          {frame >= b2 - 8 && (
            <GlideCard fromSide="up" delay={b2} distance={30}>
              <div
                style={{
                  background: C.cardBg,
                  border: `1.5px solid ${C.border}`,
                  borderRadius: 22,
                  padding: "15px 15px",
                  boxShadow: "0 12px 28px rgba(15, 23, 42, 0.06)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <CalendarClock size={20} color={C.indigo} />
                    <span style={{ fontFamily: FONT_CAIRO, fontSize: 17, fontWeight: 800, color: C.textPrimary }}>
                      مواعيد وأولويات اليوم
                    </span>
                  </div>
                  <BiDiBadge color={C.emeraldText} bg={C.emeraldSoft} border={C.emeraldBorder} style={{ fontSize: 12.5 }}>
                    {`${Math.round(progVal)}%`}
                  </BiDiBadge>
                </div>

                <div style={{ height: 8, borderRadius: 999, background: C.cardSubtle, overflow: "hidden" }}>
                  <div style={{ width: `${progVal}%`, height: "100%", background: C.emerald, borderRadius: 999 }} />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {PRIORITY_ROWS.map((item, idx) => (
                    <PriorityTaskCard key={item.id} item={item} index={idx} startFrame={b2 + 8} />
                  ))}
                </div>
              </div>
            </GlideCard>
          )}

          {/* Beat 4: Speed Highlight Payoff */}
          {frame >= b4 && (
            <GlideCard fromSide="up" delay={b4} distance={22} preset="bouncy">
              <div
                style={{
                  position: "relative",
                  background: C.emerald,
                  color: "#FFFFFF",
                  borderRadius: 18,
                  padding: "13px 18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  fontFamily: FONT_CAIRO,
                  fontSize: 18.5,
                  fontWeight: 800,
                  boxShadow: "0 12px 26px rgba(16, 185, 129, 0.28)",
                }}
              >
                <ShineSweep triggerFrame={b4 + 8} durationFrames={20} borderRadius={18} />
                <SparkBurst triggerFrame={b4 + 4} color="#FFFFFF" accent={C.indigo} />
                <Zap size={21} color="#FFFFFF" />
                <span>تدخل تنفّذ وتسلّم في ثانية</span>
              </div>
            </GlideCard>
          )}
        </div>
      </CameraRig>

      <AnimatedCursor
        waypoints={[
          { f: b3, x: 240, y: 470 },
          { f: 245, x: 95, y: 392 },
          { f: 280, x: 95, y: 472 },
          { f: 306, x: 95, y: 472 },
        ]}
        clickFrames={[245, 280]}
        rippleColor={C.emerald}
        enterFrame={b3}
        exitFrame={315}
      />

      <Sequence from={6} durationInFrames={Math.max(10, duration - 6)}>
        <Audio src={staticFile("audio/scene3.wav")} volume={1} />
      </Sequence>
      <SubtleSfx file="whoosh.wav" atFrame={6} volume={LIGHT_AD_THEME.sfxVolume.whoosh} sceneDuration={duration} />
      <SubtleSfx file="chime.wav" atFrame={b1Drop} volume={LIGHT_AD_THEME.sfxVolume.chime} sceneDuration={duration} />
      <SubtleSfx file="pop.wav" atFrame={b2 + 8} volume={LIGHT_AD_THEME.sfxVolume.pop} sceneDuration={duration} />
      <SubtleSfx file="tick.wav" atFrame={245} volume={LIGHT_AD_THEME.sfxVolume.tick} sceneDuration={duration} />
      <SubtleSfx file="tick.wav" atFrame={280} volume={LIGHT_AD_THEME.sfxVolume.tick} sceneDuration={duration} />
      <SubtleSfx file="chime.wav" atFrame={b4 + 2} volume={LIGHT_AD_THEME.sfxVolume.chime} sceneDuration={duration} />
    </LightAdShell>
  );
};

// =========================================================================
// SCENE 4 (12.3s / 383f — SIDE-LINE SAFETY & HUMAN CONTROL, 4 BEATS)
// =========================================================================
const Scene4SafetyControl = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b2 = 105; // 3.5s: Side-Line Engine & Separation Wall
  const b3 = 210; // 7.0s: Live Human Takeover toggle
  const b4 = 315; // 10.5s: Control Stamp

  const clickSwitch = 245;
  const swP = spring({
    frame: Math.max(0, frame - clickSwitch),
    fps,
    config: LIGHT_AD_THEME.spring.bouncy,
  });
  const knobX = interpolate(swP, [0, 1], [0, -30]);
  const isManual = frame >= clickSwitch;

  const shieldPulse = 1 + 0.05 * Math.sin(frame * 0.16);
  const waveBar1 = 8 + 10 * Math.abs(Math.sin(frame * 0.25));
  const waveBar2 = 8 + 12 * Math.abs(Math.sin(frame * 0.25 + 1.1));
  const waveBar3 = 8 + 9 * Math.abs(Math.sin(frame * 0.25 + 2.2));

  const cameraKeyframes = [
    { f: 0, scale: 1.0, x: 0, y: 0 },
    { f: b2, scale: 1.03, x: 0, y: 8 },
    { f: b3, scale: 1.12, x: 0, y: -38 },
    { f: b4, scale: 1.02, x: 0, y: -12 },
  ];

  const beats = [
    { from: 0, to: b2, text: "رقمك الأساسي محمي 100%", highlight: "محمي", color: C.emerald },
    { from: b2, to: b3, text: "خط جانبي مخصص للنظام", highlight: "جانبي", color: C.indigo },
    { from: b3, to: b4, text: "تتدخل وترد بنفسك فوراً", highlight: "بنفسك", color: C.emerald },
    { from: b4, to: duration, text: "التحكم كامل في إيدك", highlight: "كامل", color: C.indigo },
  ];

  return (
    <LightAdShell badge="أمان كامل وتحكم بشري" accentColor={C.emerald} sceneNum={4} totalScenes={TOTAL_SCENES} beats={beats}>
      <CameraRig keyframes={cameraKeyframes}>
        <div dir="rtl" style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 13 }}>
          {/* Beat 1 & 2: Dual 3D Phones + Dashed Isolation Wall */}
          <div style={{ display: "flex", alignItems: "stretch", gap: 10 }}>
            {/* Right Phone: Main Protected Number */}
            <GlideCard fromSide="right" delay={4} distance={54} style={{ flex: 1 }}>
              <RealisticPhoneMockup
                title="رقمك الأساسي"
                subtitle="معزول تماماً"
                headerColor="#065F46"
                bodyBg="#ECFDF5"
                rotateY={-5}
                rotateX={2}
                borderColor={C.emerald}
              >
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, padding: "8px 0" }}>
                  <div
                    style={{
                      width: 58,
                      height: 58,
                      borderRadius: 999,
                      background: "#FFFFFF",
                      border: `2px solid ${C.emerald}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transform: `scale(${shieldPulse})`,
                      boxShadow: "0 0 0 6px rgba(16, 185, 129, 0.16)",
                    }}
                  >
                    <ShieldCheck size={32} color={C.emerald} />
                  </div>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      background: C.emerald,
                      color: "#FFFFFF",
                      borderRadius: 999,
                      padding: "4px 12px",
                      fontFamily: FONT_CAIRO,
                      fontSize: 12.5,
                      fontWeight: 800,
                    }}
                  >
                    <Lock size={13} color="#FFFFFF" />
                    <span>محمي 100%</span>
                  </div>
                </div>
              </RealisticPhoneMockup>
            </GlideCard>

            {/* Dashed Separation Wall */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4 }}>
              <div style={{ width: 2, flex: 1, borderRight: `2.5px dashed ${C.borderStrong}` }} />
              <span
                style={{
                  background: C.cardBg,
                  border: `1px solid ${C.borderStrong}`,
                  borderRadius: 8,
                  padding: "3px 5px",
                  fontFamily: FONT_CAIRO,
                  fontSize: 10.5,
                  fontWeight: 800,
                  color: C.textMuted,
                }}
              >
                عزل
              </span>
              <div style={{ width: 2, flex: 1, borderRight: `2.5px dashed ${C.borderStrong}` }} />
            </div>

            {/* Left Phone: Dedicated Side-Line Engine */}
            <GlideCard fromSide="left" delay={10} distance={54} style={{ flex: 1 }}>
              <RealisticPhoneMockup
                title="خط جانبي للنظام"
                subtitle="شغال أوتوماتيك"
                headerColor={C.indigoText}
                bodyBg="#EEF2FF"
                rotateY={5}
                rotateX={2}
                borderColor={C.indigo}
              >
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, padding: "8px 0" }}>
                  <div
                    style={{
                      width: 58,
                      height: 58,
                      borderRadius: 999,
                      background: "#FFFFFF",
                      border: `2px solid ${C.indigo}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Smartphone size={30} color={C.indigo} />
                  </div>
                  {/* Live animated message wave */}
                  <div style={{ display: "flex", alignItems: "center", gap: 4, height: 22 }}>
                    <div style={{ width: 5, height: waveBar1, borderRadius: 999, background: C.indigo }} />
                    <div style={{ width: 5, height: waveBar2, borderRadius: 999, background: C.emerald }} />
                    <div style={{ width: 5, height: waveBar3, borderRadius: 999, background: C.indigo }} />
                    <span style={{ fontFamily: FONT_CAIRO, fontSize: 12.5, fontWeight: 800, color: C.indigoText, marginRight: 4 }}>
                      شغال أوتوماتيك
                    </span>
                  </div>
                </div>
              </RealisticPhoneMockup>
            </GlideCard>
          </div>

          {/* Beat 3: Interactive Human Takeover Control Card */}
          {frame >= b3 - 12 && (
            <GlideCard fromSide="up" delay={b3 - 8} distance={28}>
              <div
                style={{
                  background: C.cardBg,
                  border: `2px solid ${isManual ? C.emeraldBorder : C.indigoBorder}`,
                  borderRadius: 20,
                  padding: "14px 16px",
                  boxShadow: "0 14px 30px rgba(15, 23, 42, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                    <SlidersHorizontal size={20} color={isManual ? C.emerald : C.indigo} />
                    <span style={{ fontFamily: FONT_CAIRO, fontSize: 16, fontWeight: 800, color: C.textPrimary }}>
                      {isManual ? "رد بشري مباشر" : "النظام شغال"}
                    </span>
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
                        boxShadow: "0 2px 6px rgba(15,23,42,0.22)",
                      }}
                    />
                  </div>
                </div>

                {isManual && (
                  <GlideCard fromSide="up" delay={clickSwitch + 4} distance={14}>
                    <div
                      style={{
                        background: C.waOutgoing,
                        border: `1px solid ${C.emeraldBorder}`,
                        borderRadius: 14,
                        padding: "9px 13px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <span style={{ fontFamily: FONT_CAIRO, fontSize: 14, fontWeight: 700, color: C.textPrimary }}>
                        أهلاً يا فندم، جاري التفعيل...
                      </span>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <BlueTicks size={15} />
                        <Send size={15} color={C.emeraldText} />
                      </div>
                    </div>
                  </GlideCard>
                )}
              </div>
            </GlideCard>
          )}

          {/* Beat 4: Control Stamp */}
          {frame >= b4 && (
            <GlideCard fromSide="up" delay={b4} distance={18} preset="bouncy">
              <div
                style={{
                  position: "relative",
                  background: C.indigo,
                  color: "#FFFFFF",
                  borderRadius: 16,
                  padding: "11px 18px",
                  textAlign: "center",
                  fontFamily: FONT_CAIRO,
                  fontSize: 18,
                  fontWeight: 800,
                  boxShadow: "0 10px 24px rgba(79, 70, 229, 0.25)",
                }}
              >
                <ShineSweep triggerFrame={b4 + 6} durationFrames={18} borderRadius={16} />
                <span>التحكم كامل في إيدك</span>
              </div>
            </GlideCard>
          )}
        </div>
      </CameraRig>

      <AnimatedCursor
        waypoints={[
          { f: clickSwitch - 16, x: 250, y: 460 },
          { f: clickSwitch, x: 86, y: 540 },
          { f: clickSwitch + 18, x: 86, y: 540 },
        ]}
        clickFrames={[clickSwitch]}
        rippleColor={C.emerald}
        enterFrame={clickSwitch - 16}
        exitFrame={clickSwitch + 24}
      />

      <Sequence from={6} durationInFrames={Math.max(10, duration - 6)}>
        <Audio src={staticFile("audio/scene4.wav")} volume={1} />
      </Sequence>
      <SubtleSfx file="whoosh.wav" atFrame={6} volume={LIGHT_AD_THEME.sfxVolume.whoosh} sceneDuration={duration} />
      <SubtleSfx file="tick.wav" atFrame={b2} volume={LIGHT_AD_THEME.sfxVolume.tick} sceneDuration={duration} />
      <SubtleSfx file="pop.wav" atFrame={clickSwitch} volume={LIGHT_AD_THEME.sfxVolume.pop} sceneDuration={duration} />
      <SubtleSfx file="chime.wav" atFrame={b4} volume={LIGHT_AD_THEME.sfxVolume.chime} sceneDuration={duration} />
    </LightAdShell>
  );
};

// =========================================================================
// SCENE 5 (6.8s / 217f — HIGH-IMPACT CTA, 2 BEATS)
// =========================================================================
const BenefitPill = ({ label, index }) => (
  <GlideCard fromSide={index % 2 === 0 ? "right" : "left"} delay={6 + index * 10} distance={48} preset="bouncy">
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        background: C.cardBg,
        border: `1.5px solid ${C.indigoBorder}`,
        borderRadius: 999,
        padding: "8px 16px",
        boxShadow: "0 6px 16px rgba(79, 70, 229, 0.08)",
        fontFamily: FONT_CAIRO,
        fontSize: 15,
        fontWeight: 800,
        color: C.indigoText,
      }}
    >
      <CheckCircle2 size={17} color={C.emerald} />
      <span>{label}</span>
    </div>
  </GlideCard>
);

const Scene5ClosingCta = ({ duration }) => {
  const frame = useCurrentFrame();
  const shapeRot = (frame * 0.45) % 360;
  const b2 = 105; // 3.5s: Hero Headline + CTA Sweep + Cursor

  const cameraKeyframes = [
    { f: 0, scale: 0.98, x: 0, y: 8 },
    { f: b2, scale: 1.04, x: 0, y: 0 },
    { f: duration, scale: 1.0, x: 0, y: 0 },
  ];

  const beats = [
    { from: 0, to: b2, text: "تنظيم كامل + توفير وقت", highlight: "توفير", color: C.indigo },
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
            gap: 18,
          }}
        >
          {/* Beat 1: 3 Staggered Benefit Pills */}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
            <BenefitPill label="تنظيم كامل" index={0} />
            <BenefitPill label="توفير وقت" index={1} />
            <BenefitPill label="نمو أسرع" index={2} />
          </div>

          {/* Beat 2: Layered CTA Card + Shimmer + Cursor Hover */}
          <GlideCard fromSide="up" delay={36} distance={34} preset="bouncy" style={{ width: "100%" }}>
            <div
              style={{
                position: "relative",
                background: C.cardBg,
                border: `2px solid ${C.indigoBorder}`,
                borderRadius: 30,
                padding: "32px 24px",
                boxShadow: "0 20px 48px rgba(79, 70, 229, 0.14)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: 22,
                overflow: "hidden",
              }}
            >
              <div style={{ position: "absolute", top: -26, left: -26, opacity: 0.22, pointerEvents: "none" }}>
                <Circle radius={56} fill={C.emeraldSoft} stroke={C.emerald} strokeWidth={2} />
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: -24,
                  right: -24,
                  opacity: 0.2,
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

              <KineticArabicLine
                text="نظّم شغلك.. وفّر وقتك.. وركّز في النمو"
                delay={44}
                stepFrames={3}
                highlightWord="النمو"
                highlightColor={C.emerald}
                fontSize={36}
                fontWeight={800}
              />

              <GlideCard fromSide="up" delay={b2 - 6} distance={24} preset="bouncy" style={{ width: "100%", maxWidth: 440 }}>
                <BreathingFloat amplitude={0.022} periodFrames={48}>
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
                      padding: "19px 30px",
                      fontFamily: FONT_CAIRO,
                      fontSize: 25,
                      fontWeight: 800,
                      boxShadow: "0 14px 32px rgba(16, 185, 129, 0.32)",
                    }}
                  >
                    <ShineSweep triggerFrame={b2 + 12} durationFrames={24} borderRadius={999} />
                    <span>تواصل معنا للتعاون</span>
                    <ArrowLeft size={25} color="#FFFFFF" />
                  </div>
                </BreathingFloat>
              </GlideCard>
            </div>
          </GlideCard>
        </div>
      </CameraRig>

      <AnimatedCursor
        waypoints={[
          { f: b2 - 10, x: 520, y: 650 },
          { f: b2 + 16, x: 350, y: 550 },
          { f: duration, x: 350, y: 550 },
        ]}
        clickFrames={[b2 + 16]}
        rippleColor={C.indigo}
        enterFrame={b2 - 10}
        exitFrame={duration}
      />

      <Sequence from={6} durationInFrames={Math.max(10, duration - 6)}>
        <Audio src={staticFile("audio/scene5.wav")} volume={1} />
      </Sequence>
      <SubtleSfx file="whoosh.wav" atFrame={6} volume={LIGHT_AD_THEME.sfxVolume.whoosh} sceneDuration={duration} />
      <SubtleSfx file="pop.wav" atFrame={b2 + 16} volume={LIGHT_AD_THEME.sfxVolume.pop} sceneDuration={duration} />
      <SubtleSfx file="chime.wav" atFrame={b2 + 18} volume={LIGHT_AD_THEME.sfxVolume.chime} sceneDuration={duration} />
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
