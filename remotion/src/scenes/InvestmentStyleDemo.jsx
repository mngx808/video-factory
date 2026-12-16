import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  interpolateColors,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const W = 720;
const H = 900;
const FPS = 30;
const TOTAL = 3600;

const AR = '"CairoLocal", sans-serif';
const MONO = AR;

const T = {
  night: { bg: "#11114A", ink: "#FFF8ED", sub: "#C9C5FF", accent: "#FF7A59", alt: "#E8FF62", line: "#4B4699", card: "#1D1B6C" },
  paper: { bg: "#FFF6E8", ink: "#151515", sub: "#625D52", accent: "#2457F5", alt: "#FF6534", line: "#E1D5C1", card: "#FFFFFF" },
  teal: { bg: "#043C3A", ink: "#F6FFF9", sub: "#9BE0D1", accent: "#D9FF57", alt: "#FF86A8", line: "#15615B", card: "#07504C" },
  coral: { bg: "#FFE5DA", ink: "#161616", sub: "#68544D", accent: "#F0442C", alt: "#2563EB", line: "#E8BBA9", card: "#FFF9F4" },
  midnight: { bg: "#0A1554", ink: "#FFFFFF", sub: "#B6C3FF", accent: "#5EE7FF", alt: "#F7FF59", line: "#263987", card: "#152369" },
  cream: { bg: "#FFF7E6", ink: "#101010", sub: "#635B4B", accent: "#FF4D27", alt: "#2348DB", line: "#E4D4B6", card: "#FFFFFF" },
  plum: { bg: "#2A0B4A", ink: "#FFF7FE", sub: "#DCBCFF", accent: "#FFD43B", alt: "#FF61A6", line: "#5B2A85", card: "#3B1166" },
};

const SCENES = [
  { id: "intro", from: 0, dur: 80, chapter: 0, label: "المدخل" },
  { id: "income", from: 80, dur: 709, chapter: 1, label: "الدخل" },
  { id: "formula", from: 789, dur: 807, chapter: 2, label: "المعادلة" },
  { id: "trap", from: 1596, dur: 602, chapter: 3, label: "التريكة" },
  { id: "curve", from: 2198, dur: 534, chapter: 4, label: "الاستهلاك" },
  { id: "surplus", from: 2732, dur: 293, chapter: 5, label: "الفائض" },
  { id: "math", from: 3025, dur: 481, chapter: 6, label: "الحساب" },
  { id: "outro", from: 3506, dur: 94, chapter: 7, label: "الخلاصة" },
];

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
const lerp = (f, a, b, x = 0, y = 1) => interpolate(f, [a, b], [x, y], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (f, start, fps = FPS, damping = 15, stiffness = 170) => {
  if (f < start) return 0;
  return spring({ frame: f - start, fps, config: { damping, stiffness, mass: 0.72 } });
};

const isLightBg = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
};
const CYCLE_DARK = ["#FF7A59", "#FFD43B", "#5EE7FF", "#FF5FA2", "#B6FF5C", "#8E7BFF"];
const CYCLE_LIGHT = ["#2457F5", "#FF4D27", "#0E9F6E", "#C026D3", "#F59E0B", "#7C3AED"];
const cycleFor = (t) => (isLightBg(t.bg) ? CYCLE_LIGHT : CYCLE_DARK);

const Num = ({ children, style = {} }) => (
  <span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate", fontVariantNumeric: "tabular-nums", ...style }}>
    {children}
  </span>
);

const Pill = ({ children, color, bg, border, style = {} }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 7, borderRadius: 999, padding: "7px 16px", fontFamily: AR, fontSize: 17, fontWeight: 800, color, background: bg, border: border || "none", whiteSpace: "nowrap", ...style }}>
    {children}
  </span>
);

const Enter = ({ f, at, children, style = {}, y = 30, scale = 0.94 }) => {
  const p = pop(f, at);
  return (
    <div style={{ opacity: f < at ? 0 : Math.min(1, p * 1.35), transform: `translateY(${(1 - p) * y}px) scale(${scale + (1 - scale) * p})`, ...style }}>
      {children}
    </div>
  );
};

const Words = ({ text, f, at, style = {}, gap = 0.09, weight = 900 }) => (
  <div dir="rtl" style={{ fontFamily: AR, fontWeight: weight, lineHeight: 1.28, ...style }}>
    {String(text).split(" ").map((word, i) => {
      const p = pop(f, at + i * gap * FPS, FPS, 16, 180);
      return (
        <span key={`${word}-${i}`} style={{ display: "inline-block", marginLeft: "0.24em", opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 22}px) rotate(${(1 - p) * (i % 2 ? 3 : -3)}deg)` }}>
          {word}
        </span>
      );
    })}
  </div>
);

const Backdrop = ({ t, variant, f, dur, seed = 0 }) => {
  const rot = f * 0.22;
  const cyc = cycleFor(t);
  const A = interpolateColors(f, [0, dur * 0.34, dur * 0.67, dur], [t.accent, cyc[seed % 6], cyc[(seed + 3) % 6], t.accent]);
  const B = interpolateColors(f, [0, dur * 0.34, dur * 0.67, dur], [t.alt, cyc[(seed + 1) % 6], cyc[(seed + 4) % 6], t.alt]);
  const C = interpolateColors(f, [0, dur * 0.5, dur], [cyc[(seed + 2) % 6], cyc[(seed + 5) % 6], cyc[(seed + 1) % 6]]);
  return (
    <AbsoluteFill style={{ background: t.bg, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -40,
          background: `radial-gradient(circle at 85% 8%, ${A}66 0%, transparent 38%), radial-gradient(circle at 10% 88%, ${B}3D 0%, transparent 36%)`,
        }}
      />
      {variant === 0 || variant === 1 || variant === 3 ? (
        <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(${t.line} 1.2px, transparent 1.2px)`, backgroundSize: "28px 28px", backgroundPosition: `${(f * 0.22) % 28}px ${(f * 0.12) % 28}px`, opacity: 0.35 }} />
      ) : (
        <div style={{ position: "absolute", inset: 0, backgroundImage: `repeating-linear-gradient(-35deg, ${t.line} 0 1px, transparent 1px 26px)`, opacity: 0.34, transform: `translateX(${(f * 0.8) % 64}px)` }} />
      )}
      <svg width={W} height={H} viewBox={`0 0 720 900`} style={{ position: "absolute", inset: 0, opacity: 0.46 }}>
        <g transform={`rotate(${rot} 360 470)`}>
          <circle cx="360" cy="470" r="318" fill="none" stroke={A} strokeWidth="2.5" strokeDasharray="5 18" />
          <circle cx="360" cy="470" r="388" fill="none" stroke={B} strokeWidth="2.5" strokeDasharray="34 24" />
        </g>
        <g transform={`rotate(${-rot * 0.8} 360 470)`}>
          <circle cx="360" cy="470" r="180" fill="none" stroke={C} strokeWidth="2" strokeDasharray="12 22" opacity="0.8" />
        </g>
        <path d={`M -30 ${660 + Math.sin(f * 0.02) * 18} C 150 560, 250 790, 450 670 S 700 610, 760 690`} fill="none" stroke={B} strokeWidth="3" opacity="0.55" strokeDasharray="3 12" />
        <g transform={`translate(${Math.sin(f * 0.02) * 16} ${Math.cos(f * 0.017) * 14}) rotate(${f * 0.6} 80 180)`}>
          <path d="M 80 148 L 112 204 L 48 204 Z" fill={C} opacity="0.16" />
        </g>
        <g transform={`translate(${Math.cos(f * 0.023) * 14} ${Math.sin(f * 0.019) * 18}) rotate(${-f * 0.45} 640 600)`}>
          <rect x="614" y="574" width="54" height="54" rx="14" fill="none" stroke={A} strokeWidth="3" opacity="0.5" />
        </g>
        <g transform={`translate(${Math.sin(f * 0.025) * 12} 0) rotate(${f * 0.5} 630 230)`}>
          <circle cx="630" cy="230" r="26" fill="none" stroke={B} strokeWidth="5" opacity="0.42" />
        </g>
        <path d={`M 18 ${520 + Math.sin(f * 0.03) * 10} q 14 -14 28 0 t 28 0 t 28 0`} fill="none" stroke={C} strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />
      </svg>
      <div style={{ position: "absolute", left: -70, bottom: 50 + Math.sin(f * 0.025) * 12, width: 190, height: 190, borderRadius: 42, border: `3px solid ${A}`, transform: `rotate(${18 + f * 0.25}deg)`, opacity: 0.46 }} />
      <div style={{ position: "absolute", right: -36, top: 130 + Math.cos(f * 0.02) * 10, width: 104, height: 104, borderRadius: "50%", background: B, opacity: 0.2 }} />
      <div style={{ position: "absolute", left: 26, top: 120 + Math.sin(f * 0.021) * 10, width: 46, height: 46, borderRadius: 12, background: C, opacity: 0.24, transform: `rotate(${f * 0.9}deg)` }} />
    </AbsoluteFill>
  );
};

const Chrome = ({ t, f, index, scene, from }) => {
  const totalProgress = (from + f) / TOTAL;
  return (
    <>
      <div dir="rtl" style={{ position: "absolute", top: 24, left: 30, right: 30, display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: AR, zIndex: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 11, height: 11, borderRadius: 3, background: t.accent, transform: `rotate(${45 + f * 0.6}deg)` }} />
          <span style={{ color: t.ink, fontSize: 17, fontWeight: 800 }}>مختبر الاستثمار</span>
          <span style={{ color: t.sub, fontSize: 16, fontWeight: 600 }}>· أسلوب الشرح الجديد</span>
        </div>
        <Pill color={t.ink} bg={`${t.card}DD`} border={`1.5px solid ${t.line}`} style={{ padding: "4px 12px", fontSize: 14 }}>
          <Num>{String(index).padStart(2, "0")} / 08</Num>
        </Pill>
      </div>
      <div style={{ position: "absolute", left: 30, right: 30, bottom: 24, zIndex: 20 }}>
        <div dir="rtl" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: t.sub, fontFamily: AR, fontSize: 14, fontWeight: 700, marginBottom: 7 }}>
          <span>{scene.label}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 6, height: 6, borderRadius: 99, background: t.accent }} /> الشرح خطوة بخطوة</span>
        </div>
        <div style={{ display: "flex", gap: 5 }}>
          {SCENES.slice(1).map((s, i) => {
            const on = i + 1 <= scene.chapter;
            const active = i + 1 === scene.chapter;
            return <div key={s.id} style={{ height: active ? 7 : 5, flex: active ? 1.5 : 1, borderRadius: 99, background: on ? (active ? t.accent : t.alt) : t.line, opacity: on ? 1 : 0.55, transform: `translateY(${active ? -1 : 0}px)` }} />;
          })}
        </div>
        <div style={{ height: 3, marginTop: 9, background: t.line, borderRadius: 99, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${totalProgress * 100}%`, background: t.ink, borderRadius: 99 }} />
        </div>
      </div>
    </>
  );
};

const SlideInner = ({ scene, index, theme, title, children, bgVariant }) => {
  const f = useCurrentFrame();
  const { from, dur } = scene;
  const edgeIn = interpolate(f, [0, 10], [0, 1], clamp);
  const edgeOut = interpolate(f, [dur - 8, dur], [1, 0], clamp);
  return (
    <AbsoluteFill>
      <Backdrop t={theme} variant={bgVariant} f={f} dur={dur} seed={index} />
      <Chrome t={theme} f={f} index={index} scene={scene} from={from} />
      <MovingBits f={f} t={theme} seed={index} dur={dur} />
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 78,
          left: 34,
          right: 34,
          bottom: 92,
          opacity: edgeIn * edgeOut,
          transform: `translateY(${(1 - edgeIn) * 14 - (1 - edgeOut) * 10}px) scale(${0.985 + 0.015 * edgeIn})`,
          fontFamily: AR,
          color: theme.ink,
        }}
      >
        {title}
        {children}
      </div>
      <EdgeWipe f={f} t={theme} seed={index} />
    </AbsoluteFill>
  );
};

const Slide = ({ scene, index, theme, title, children, bgVariant = 1 }) => (
  <Sequence from={scene.from} durationInFrames={scene.dur}>
    <SlideInner scene={scene} index={index} theme={theme} title={title} bgVariant={bgVariant}>
      {children}
    </SlideInner>
  </Sequence>
);

/* ---------------- Moving pieces (custom drawn, no sticker library) ---------------- */
const Piece = ({ kind, color, ink = "#141414" }) => {
  const st = { stroke: ink, strokeWidth: 3.5, strokeLinejoin: "round", strokeLinecap: "round" };
  if (kind === "coin") return <svg viewBox="0 0 64 64" width="100%" height="100%"><circle cx="32" cy="32" r="26" fill={color} {...st} /><circle cx="32" cy="32" r="18" fill="none" stroke={ink} strokeWidth="2.5" strokeDasharray="4 5" /><text x="32" y="41" textAnchor="middle" fontFamily={AR} fontWeight="900" fontSize="24" fill={ink}>ج</text></svg>;
  if (kind === "star") return <svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M32 3 L40 24 L61 32 L40 40 L32 61 L24 40 L3 32 L24 24 Z" fill={color} {...st} /></svg>;
  if (kind === "bolt") return <svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M37 3 L13 36 H29 L25 61 L52 26 H35 Z" fill={color} {...st} /></svg>;
  if (kind === "tag") return <svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M8 26 L26 8 H54 V36 L36 54 Z" fill={color} {...st} /><circle cx="43" cy="21" r="4.5" fill={ink} /></svg>;
  if (kind === "arrow") return <svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M12 52 L46 18 M22 16 H48 V42" fill="none" stroke={ink} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" /><path d="M12 52 L46 18 M22 16 H48 V42" fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  if (kind === "bubble") return <svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M8 10 H56 a6 6 0 0 1 6 6 V38 a6 6 0 0 1 -6 6 H30 L18 58 V44 H8 a6 6 0 0 1 -6 -6 V16 a6 6 0 0 1 6 -6 Z" fill={color} {...st} /><text x="31" y="34" textAnchor="middle" fontFamily={AR} fontWeight="900" fontSize="26" fill={ink}>؟</text></svg>;
  if (kind === "ring") return <svg viewBox="0 0 64 64" width="100%" height="100%"><circle cx="32" cy="32" r="21" fill="none" stroke={ink} strokeWidth="15" /><circle cx="32" cy="32" r="21" fill="none" stroke={color} strokeWidth="9" /></svg>;
  if (kind === "plus") return <svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M32 10 V54 M10 32 H54" stroke={ink} strokeWidth="18" strokeLinecap="round" /><path d="M32 10 V54 M10 32 H54" stroke={color} strokeWidth="10" strokeLinecap="round" /></svg>;
  if (kind === "triangle") return <svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M32 8 L58 54 H6 Z" fill={color} {...st} /></svg>;
  if (kind === "gem") return <svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M20 10 H44 L60 26 L32 58 L4 26 Z" fill={color} {...st} /><path d="M4 26 H60 M20 10 L26 26 L32 58 L38 26 L44 10" fill="none" stroke={ink} strokeWidth="2.2" opacity="0.55" /></svg>;
  if (kind === "trend") return <svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M6 50 L24 32 L36 40 L56 16" fill="none" stroke={ink} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" /><path d="M42 14 H58 V30" fill="none" stroke={ink} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" /><path d="M6 50 L24 32 L36 40 L56 16" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><path d="M42 14 H58 V30" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  return <svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M6 38 q 8 -16 16 0 t 16 0 t 16 0 t 12 0" fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" /></svg>;
};

const BITS_PRESETS = [
  { kind: "coin", x: 0, y: 96, size: 66 },
  { kind: "star", x: 4, y: 236, size: 52 },
  { kind: "tag", x: 664, y: 404, size: 60 },
  { kind: "bolt", x: 0, y: 392, size: 58 },
  { kind: "gem", x: 660, y: 630, size: 58 },
  { kind: "ring", x: 6, y: 640, size: 60 },
  { kind: "arrow", x: 20, y: 724, size: 56 },
  { kind: "plus", x: 648, y: 718, size: 52 },
];

const MovingBits = ({ f, t, seed = 0, dur = 500 }) => {
  const cyc = cycleFor(t);
  const ink = isLightBg(t.bg) ? "#141414" : "#FFFFFF";
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
      {BITS_PRESETS.map((b, i) => {
        const idx = (i + seed) % BITS_PRESETS.length;
        const item = BITS_PRESETS[idx];
        const p = pop(f, 4 + i * 3, FPS, 11, 190);
        const ph = i * 1.9 + seed * 0.9;
        const x = item.x + Math.sin(f * 0.045 + ph) * 12;
        const y = item.y + Math.cos(f * 0.036 + ph) * 16 - (1 - p) * 70;
        const rot = Math.sin(f * 0.052 + ph) * 16 + (1 - p) * 120;
        const col = interpolateColors(f, [0, Math.max(1, dur * 0.5), Math.max(2, dur)], [cyc[(i + seed) % 6], cyc[(i + seed + 2) % 6], cyc[(i + seed + 4) % 6]]);
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: item.size, height: item.size, opacity: Math.min(1, p * 1.3), transform: `rotate(${rot}deg) scale(${0.7 + 0.3 * p})`, filter: "drop-shadow(3px 4px 0 rgba(0,0,0,0.22))" }}>
            <Piece kind={item.kind} color={col} ink={ink} />
          </div>
        );
      })}
    </div>
  );
};

const EdgeWipe = ({ f, t, seed = 0 }) => {
  const p = lerp(f, 0, 10, 0, 1);
  if (p >= 1) return null;
  const cyc = cycleFor(t);
  const c1 = cyc[(seed + 1) % 6];
  const c2 = cyc[(seed + 3) % 6];
  const c3 = cyc[(seed + 5) % 6];
  return (
    <div style={{ position: "absolute", inset: -80, zIndex: 15, pointerEvents: "none", transform: `translateX(${-p * 118}%) skewX(-9deg)`, background: `linear-gradient(115deg, ${c1} 0 48%, ${c2} 48% 76%, ${c3} 76% 100%)`, boxShadow: "0 0 40px rgba(0,0,0,0.25)" }}>
      <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: 26, background: "#fff" }} />
    </div>
  );
};

const SceneTitle = ({ f, t, kicker, title, sub }) => (
  <div style={{ marginBottom: 18 }}>
    {kicker ? (
      <Enter f={f} at={4}>
        <Pill color={t.accent} bg={`${t.accent}1F`} border={`1.5px solid ${t.accent}66`} style={{ fontSize: 15, marginBottom: 10 }}>{kicker}</Pill>
      </Enter>
    ) : null}
    {title}
    {sub ? <Enter f={f} at={12}><div style={{ color: t.sub, fontSize: 21, fontWeight: 700, lineHeight: 1.5, marginTop: 6 }}>{sub}</div></Enter> : null}
  </div>
);

/* ---------------- 00 · Ad-style opener ---------------- */
const AdStripes = ({ color, offset = 0, opacity = 0.12, angle = -18 }) => (
  <div style={{ position: "absolute", inset: -80, backgroundImage: `repeating-linear-gradient(${angle}deg, ${color} 0 16px, transparent 16px 42px)`, opacity, transform: `translateX(${offset}px)` }} />
);

const AdIntro = () => {
  const f = useCurrentFrame();
  const e = (a, b) => lerp(f, a, b, 0, 1);
  const p2 = e(11, 16);
  const p3 = e(27, 33);
  const p4 = e(43, 49);
  const b1 = pop(f, 0, FPS, 11, 220);
  const b2 = pop(f, 13, FPS, 9, 210);
  const b3 = pop(f, 29, FPS, 10, 220);
  const b4 = pop(f, 45, FPS, 13, 180);
  const zoom = lerp(f, 58, 80, 1, 1.08);
  const chips = [
    { txt: "الدخل", bg: "#FFD43B", fg: "#141414", at: 30, rot: -3 },
    { txt: "الاستهلاك", bg: "#FF2D78", fg: "#FFFFFF", at: 33, rot: 2 },
    { txt: "الفائض", bg: "#B6FF5C", fg: "#141414", at: 36, rot: -2 },
  ];
  const cardRow = [
    { txt: "الدخل", bg: "#FFD43B", fg: "#141414", kind: "coin", at: 50, rot: -3 },
    { txt: "الاستهلاك", bg: "#FF5FA2", fg: "#FFFFFF", kind: "tag", at: 53, rot: 2 },
    { txt: "الفائض", bg: "#B6FF5C", fg: "#141414", kind: "star", at: 56, rot: -2 },
  ];
  return (
    <AbsoluteFill style={{ fontFamily: AR, overflow: "hidden", background: "#11114A" }}>
      {/* Beat 1 — yellow */}
      <div style={{ position: "absolute", inset: 0, background: "#FFD43B", overflow: "hidden" }}>
        <AdStripes color="#141414" offset={f * 3} opacity={0.1} />
        <div dir="rtl" style={{ position: "absolute", top: 44, left: 30, right: 30, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ background: "#141414", color: "#FFD43B", borderRadius: 999, padding: "7px 16px", fontSize: 17, fontWeight: 900 }}>مختبر الاستثمار</span>
          <span style={{ border: "2px solid #141414", color: "#141414", borderRadius: 999, padding: "6px 14px", fontSize: 15, fontWeight: 800 }}>الحلقة 01 · عيّنة دقيقتين</span>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 238, display: "flex", flexDirection: "column", alignItems: "center", opacity: Math.min(1, b1 * 1.6), transform: `scale(${1.5 - 0.5 * b1}) rotate(-3deg)` }}>
          <div dir="rtl" style={{ fontSize: 100, fontWeight: 900, color: "#141414", lineHeight: 1.05 }}>أين يذهب</div>
          <div style={{ marginTop: 14, background: "#FF2D78", color: "#FFFFFF", borderRadius: 16, padding: "6px 26px", fontSize: 40, fontWeight: 900, transform: "rotate(2deg)", boxShadow: "5px 6px 0 #141414" }} dir="rtl">الراتب؟</div>
        </div>
        <div style={{ position: "absolute", left: 24, top: 150, width: 84, height: 84, transform: `rotate(${f * 7}deg) scale(${pop(f, 2)})` }}><Piece kind="coin" color="#FF2D78" ink="#141414" /></div>
        <div style={{ position: "absolute", right: 26, bottom: 152, width: 78, height: 78, transform: `rotate(${-f * 6}deg) scale(${pop(f, 4)})` }}><Piece kind="star" color="#2348F0" ink="#141414" /></div>
        <div dir="rtl" style={{ position: "absolute", left: 0, right: 0, bottom: 76, height: 58, background: "#141414", color: "#FFD43B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 900, transform: "rotate(-2deg) scale(1.08)" }}>الدخل • الاستهلاك • الفائض • القرار المالي</div>
      </div>

      {/* Beat 2 — pink, slides in from right */}
      <div style={{ position: "absolute", inset: 0, opacity: f < 11 ? 0 : 1, transform: `translateX(${(1 - p2) * 860}px) skewX(-7deg)` }}>
        <div style={{ position: "absolute", inset: -80, background: "#FF2D78", transform: "skewX(7deg)" }}>
          <AdStripes color="#FFFFFF" offset={-f * 5} opacity={0.13} angle={24} />
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }} dir="rtl">
            <div style={{ background: "#141414", color: "#FFFFFF", borderRadius: 999, padding: "7px 18px", fontSize: 18, fontWeight: 900, opacity: Math.min(1, b2 * 1.4) }}>سؤال البداية</div>
            <div style={{ fontSize: 168, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.05, marginTop: 8, textShadow: "9px 10px 0 #7A0035", opacity: Math.min(1, b2 * 1.5), transform: `rotate(-5deg) scale(${1.6 - 0.6 * b2})` }}>راتبك؟</div>
            <div style={{ marginTop: 26, background: "#FFD43B", color: "#141414", borderRadius: 14, padding: "9px 22px", fontSize: 25, fontWeight: 900, transform: `rotate(1.5deg) scale(${pop(f, 15, FPS, 10, 220)})` }}>يذهب إلى أين؟</div>
          </div>
          <div style={{ position: "absolute", left: 80, top: 80, width: W, height: H }}>
            <div style={{ position: "absolute", left: 38, top: 170, width: 82, height: 82, transform: `rotate(${f * 8}deg) scale(${pop(f, 15)})` }}><Piece kind="bolt" color="#FFD43B" ink="#141414" /></div>
            <div style={{ position: "absolute", right: 34, bottom: 150, width: 84, height: 84, transform: `rotate(${-f * 7}deg) scale(${pop(f, 16)})` }}><Piece kind="coin" color="#5EE7FF" ink="#141414" /></div>
            <div style={{ position: "absolute", right: 46, top: 180, width: 58, height: 58, transform: `rotate(${f * 9}deg) scale(${pop(f, 18)})` }}><Piece kind="plus" color="#B6FF5C" ink="#141414" /></div>
          </div>
        </div>
      </div>

      {/* Beat 3 — blue, slides up from bottom */}
      <div style={{ position: "absolute", inset: 0, opacity: f < 27 ? 0 : 1, transform: `translateY(${(1 - p3) * 980}px)` }}>
        <div style={{ position: "absolute", inset: -40, background: "#2348F0" }}>
          <AdStripes color="#FFFFFF" offset={f * 4} opacity={0.1} angle={-28} />
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }} dir="rtl">
            <div style={{ fontSize: 92, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.1, opacity: Math.min(1, b3 * 1.5), transform: `scale(${1.4 - 0.4 * b3}) rotate(-2deg)` }}>في دقيقتين</div>
            <div style={{ marginTop: 10, fontSize: 24, fontWeight: 800, color: "#BFD0FF", opacity: Math.min(1, b3 * 1.3) }}>ثلاثة مصطلحات… تصنع فرقاً في قرارك المالي</div>
            <div style={{ display: "flex", gap: 14, marginTop: 38 }}>
              {chips.map((c) => {
                const p = pop(f, c.at, FPS, 10, 230);
                return <span key={c.txt} style={{ background: c.bg, color: c.fg, borderRadius: 18, padding: "12px 22px", fontSize: 34, fontWeight: 900, display: "inline-block", opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 44}px) scale(${0.6 + 0.4 * p}) rotate(${c.rot}deg)`, boxShadow: "5px 6px 0 #0A1E7A" }}>{c.txt}</span>;
              })}
            </div>
          </div>
          <div style={{ position: "absolute", left: 40, top: 40, width: W, height: H }}>
            <div style={{ position: "absolute", left: 34, top: 190, width: 78, height: 78, transform: `rotate(${-f * 8}deg) scale(${pop(f, 29)})` }}><Piece kind="star" color="#FFD43B" ink="#141414" /></div>
            <div style={{ position: "absolute", right: 36, bottom: 160, width: 80, height: 80, transform: `rotate(${f * 7}deg) scale(${pop(f, 30)})` }}><Piece kind="gem" color="#FF2D78" ink="#FFFFFF" /></div>
            <div style={{ position: "absolute", left: 46, bottom: 170, width: 58, height: 58, transform: `rotate(${f * 9}deg) scale(${pop(f, 31)})` }}><Piece kind="bolt" color="#FF61A6" ink="#141414" /></div>
          </div>
        </div>
      </div>

      {/* Beat 4 — dark lockup, slides in from left */}
      <div style={{ position: "absolute", inset: 0, opacity: f < 43 ? 0 : 1, transform: `translateX(${-(1 - p4) * 860}px) skewX(7deg)` }}>
        <div style={{ position: "absolute", inset: -80, background: "linear-gradient(150deg, #1B0F5C 0%, #2A0B4A 55%, #0E1A66 100%)", transform: "skewX(-7deg)", overflow: "hidden" }}>
          <AdStripes color="#FFD43B" offset={-f * 2} opacity={0.06} angle={-20} />
          <svg width={W + 160} height={H + 160} viewBox={`0 0 ${W + 160} ${H + 160}`} style={{ position: "absolute", inset: 0 }}>
            <g transform={`translate(80 80) rotate(${f * 0.9} 360 450)`}>
              <circle cx="360" cy="450" r="300" fill="none" stroke="#FFD43B" strokeWidth="3" strokeDasharray="6 20" opacity="0.55" />
            </g>
            <g transform={`translate(80 80) rotate(${-f * 0.7} 360 450)`}>
              <circle cx="360" cy="450" r="360" fill="none" stroke="#FF61A6" strokeWidth="3" strokeDasharray="36 26" opacity="0.5" />
            </g>
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${zoom})`, opacity: Math.min(1, b4 * 1.5) }} dir="rtl">
            <span style={{ background: "#FFD43B", color: "#141414", borderRadius: 999, padding: "8px 22px", fontSize: 19, fontWeight: 900, transform: `translateY(${(1 - b4) * 30}px)` }}>مختبر الاستثمار · أسلوب الشرح الجديد</span>
            <div style={{ marginTop: 20, fontSize: 62, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.22, textAlign: "center", transform: `translateY(${(1 - b4) * 26}px)` }}>أين يذهب <span style={{ color: "#FFD43B" }}>راتبك؟</span></div>
            <div style={{ marginTop: 10, fontSize: 24, fontWeight: 800, color: "#DCBCFF", transform: `translateY(${(1 - b4) * 20}px)` }}>الدخل، الاستهلاك، وفائض الدخل… في دقيقتين</div>
            <div style={{ display: "flex", gap: 14, marginTop: 36 }}>
              {cardRow.map((c) => {
                const p = pop(f, c.at, FPS, 10, 230);
                return (
                  <div key={c.txt} style={{ background: c.bg, color: c.fg, borderRadius: 20, padding: "14px 18px 12px", width: 168, textAlign: "center", boxShadow: "6px 7px 0 #0B0629", opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 42}px) scale(${0.6 + 0.4 * p}) rotate(${c.rot}deg)` }}>
                    <div style={{ width: 46, height: 46, margin: "0 auto 4px" }}><Piece kind={c.kind} color={c.bg === "#FFD43B" ? "#FFFFFF" : "#FFD43B"} ink={c.fg} /></div>
                    <div style={{ fontSize: 23, fontWeight: 900 }}>{c.txt}</div>
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: 34, width: 420, height: 8, borderRadius: 99, background: "#FFFFFF22", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${lerp(f, 52, 80, 0, 100)}%`, background: "linear-gradient(90deg, #FFD43B, #FF61A5, #5EE7FF)" }} />
            </div>
          </div>
          <div style={{ position: "absolute", left: 80, top: 80, width: W, height: H }}>
            <div style={{ position: "absolute", left: 24, top: 170, width: 76, height: 76, transform: `rotate(${f * 6}deg) scale(${pop(f, 47)})` }}><Piece kind="coin" color="#FFD43B" ink="#141414" /></div>
            <div style={{ position: "absolute", right: 24, top: 210, width: 70, height: 70, transform: `rotate(${-f * 7}deg) scale(${pop(f, 48)})` }}><Piece kind="bolt" color="#5EE7FF" ink="#141414" /></div>
            <div style={{ position: "absolute", left: 36, bottom: 150, width: 64, height: 64, transform: `rotate(${f * 8}deg) scale(${pop(f, 49)})` }}><Piece kind="star" color="#B6FF5C" ink="#141414" /></div>
            <div style={{ position: "absolute", right: 34, bottom: 140, width: 68, height: 68, transform: `rotate(${-f * 6}deg) scale(${pop(f, 50)})` }}><Piece kind="ring" color="#FF5FA2" ink="#FFFFFF" /></div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- 01 · Income ---------------- */
const IncomeScene = () => {
  const t = T.paper;
  return (
    <Slide scene={SCENES[1]} index={2} theme={t} bgVariant={1}>
      <IncomeContent />
    </Slide>
  );
};

const IncomeContent = () => {
  const f = useCurrentFrame();
  const t = T.paper;
  // 0-4.2s salary hero, then definition card enters at 4.62s (f=139)
  const shrink = lerp(f, 120, 158, 1, 0.5);
  const moveY = lerp(f, 120, 158, 0, -76);
  const defIn = f >= 136;
  const sourceStart = 455;
  const sources = [
    { label: "عمل ووظيفة", icon: "briefcase", at: sourceStart, col: "#2457F5" },
    { label: "نشاط تجاري", icon: "store", at: sourceStart + 28, col: "#FF6534" },
    { label: "عوائد استثمار", icon: "growth", at: sourceStart + 56, col: "#0E9F6E" },
  ];
  const pulse = 1 + Math.sin(f * 0.11) * 0.025;
  const targetX = 165 + (1 - shrink) * 20;
  const targetY = 34 + (1 - shrink) * 24 + moveY + 95;
  const coins = sources
    .map((s, i) => {
      if (f < s.at + 12) return null;
      const tPhase = ((f - s.at) % 84) / 84;
      const sx = i === 0 ? 30 : i === 1 ? 165 : 300;
      return { i, x: sx + (targetX - sx) * tPhase, y: 214 + (targetY - 214) * tPhase, tPhase, col: ["#2457F5", "#FF6534", "#0E9F6E"][i] };
    })
    .filter(Boolean);
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: 6, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Enter f={f} at={2}><Pill color={t.accent} bg={`${t.accent}14`} style={{ fontSize: 15 }}>المفهوم الأول</Pill></Enter>
        <div style={{ position: "relative", width: 330, height: 230, marginTop: 6 }}>
          <svg width="330" height="230" viewBox="0 0 330 230" style={{ position: "absolute", inset: 0 }}>
            <circle cx="165" cy="112" r="98" fill="none" stroke={t.accent} strokeWidth="2" strokeDasharray="4 12" transform={`rotate(${f * 0.5} 165 112)`} opacity="0.5" />
            <circle cx="165" cy="112" r="78" fill={`${t.alt}18`} stroke={t.alt} strokeWidth="2" />
            {sources.map((s, i) => {
              const p = pop(f, s.at);
              const sx = i === 0 ? 30 : i === 1 ? 165 : 300;
              return <path key={i} d={`M ${sx} 214 Q ${sx} 156 165 144`} fill="none" stroke={s.col} strokeWidth="3" strokeDasharray="6 8" strokeDashoffset={-(f * 1.2)} opacity={0.18 + p * 0.8} />;
            })}
          </svg>
          {coins.map((c) => (
            <div key={c.i} style={{ position: "absolute", left: c.x - 15, top: c.y - 15, width: 30, height: 30, opacity: Math.sin(Math.PI * c.tPhase), transform: `scale(${0.55 + 0.5 * Math.sin(Math.PI * c.tPhase)}) rotate(${f * 8 + c.i * 40}deg)` }}>
              <Piece kind="coin" color={c.col} ink="#FFFFFF" />
            </div>
          ))}
          <div style={{ position: "absolute", left: 70 + (1 - shrink) * 20, top: 34 + (1 - shrink) * 24 + moveY, transform: `scale(${shrink}) rotate(${Math.sin(f * 0.045) * 3}deg)`, transformOrigin: "center center" }}>
            <div style={{ width: 190, height: 190, borderRadius: "50%", background: t.accent, border: `6px solid #111`, boxShadow: `8px 9px 0 ${t.alt}`, display: "grid", placeItems: "center", transform: `scale(${pulse})` }}>
              <div style={{ textAlign: "center", color: "#fff" }}>
                <div style={{ fontSize: 19, fontWeight: 900 }}>الدخل</div>
                <Num style={{ fontFamily: MONO, fontSize: 39, fontWeight: 900, lineHeight: 1.05 }}>10,000</Num>
                <div style={{ fontSize: 14, fontWeight: 800 }}>جنيه شهرياً</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {defIn ? (
        <div style={{ position: "absolute", top: 285, left: 0, right: 0 }}>
          <Enter f={f} at={140}>
            <div style={{ background: t.card, border: `2px solid ${t.ink}`, borderRadius: 26, padding: "18px 22px", boxShadow: `8px 9px 0 ${t.accent}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 7 }}>
                <span style={{ width: 34, height: 34, borderRadius: 11, background: t.alt, display: "grid", placeItems: "center", color: "#111", fontWeight: 900, fontSize: 18 }}>؟</span>
                <span style={{ fontSize: 25, fontWeight: 900 }}>ما هو الدخل؟</span>
              </div>
              <div style={{ fontSize: 23, lineHeight: 1.58, fontWeight: 700, color: "#292929" }}>
                كل <mark style={{ background: t.alt, color: "#111", padding: "0 7px", borderRadius: 6 }}>الموارد المالية</mark> والنقود التي يحصل عليها الفرد أو المنشأة{" "}
                <span style={{ color: t.accent, fontWeight: 900 }}>خلال فترة زمنية محددة</span>.
              </div>
              <Enter f={f} at={250}>
                <div style={{ marginTop: 11, display: "flex", alignItems: "center", gap: 9, color: t.sub, fontSize: 18, fontWeight: 700 }}>
                  <span style={{ width: 8, height: 8, borderRadius: 50, background: t.accent }} />
                  سواء جاء من العمل… أو التجارة… أو الاستثمار.
                </div>
              </Enter>
            </div>
          </Enter>

          <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            {sources.map((s, i) => (
              <Enter key={s.label} f={f} at={s.at} y={26}>
                <div style={{ background: `${s.col}0F`, border: `2px solid ${s.col}`, borderRadius: 18, padding: "12px 6px", textAlign: "center", minHeight: 112 }}>
                  <div style={{ width: 47, height: 47, margin: "0 auto 7px", borderRadius: 15, background: s.col, display: "grid", placeItems: "center" }}>
                    <MiniIcon name={s.icon} color="#fff" />
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 900, color: "#191919" }}>{s.label}</div>
                </div>
              </Enter>
            ))}
          </div>
          <Enter f={f} at={585}>
            <div style={{ marginTop: 20, textAlign: "center" }}>
              <span style={{ background: t.ink, color: "#fff", borderRadius: 14, padding: "10px 18px", fontSize: 20, fontWeight: 800, display: "inline-block" }}>
                الدخل هو <span style={{ color: t.alt }}>بوابة القرار المالي</span> كله
              </span>
            </div>
          </Enter>
        </div>
      ) : null}
    </>
  );
};

const MiniIcon = ({ name, color = "#111", size = 28 }) => {
  const common = { width: size, height: size, viewBox: "0 0 32 32", fill: "none", stroke: color, strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" };
  if (name === "briefcase") return <svg {...common}><rect x="4" y="10" width="24" height="17" rx="4" /><path d="M11 10V7a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v3M4 17h24" /></svg>;
  if (name === "store") return <svg {...common}><path d="M5 13l3-8h16l3 8M6 13h20v14H6zM11 27v-8h10v8M5 13c0 2 2 3 3.5 3S12 15 12 13c0 2 2 3 4 3s4-1 4-3c0 2 2 3 3.5 3S27 15 27 13" /></svg>;
  if (name === "growth") return <svg {...common}><path d="M5 25h23M7 22l7-7 5 4 8-11M21 8h6v6" /><circle cx="14" cy="15" r="1.6" fill={color} /></svg>;
  if (name === "home") return <svg {...common}><path d="M4 15L16 5l12 10M7 13v14h18V13M13 27v-8h6v8" /></svg>;
  if (name === "food") return <svg {...common}><path d="M8 5v8M12 5v8M10 13v14M22 5v22M18 5c0 7 8 7 8 0" /></svg>;
  if (name === "bus") return <svg {...common}><rect x="6" y="5" width="20" height="21" rx="6" /><path d="M6 15h20M10 21h.1M22 21h.1M9 26v3M23 26v3" /></svg>;
  if (name === "lock") return <svg {...common}><rect x="7" y="14" width="18" height="13" rx="4" /><path d="M11 14V9a5 5 0 0 1 10 0v5M16 19v4" /></svg>;
  if (name === "seed") return <svg {...common}><path d="M16 27V13M16 15c-7 0-10-5-10-10 7 0 10 4 10 10zM16 19c7 0 10-5 10-10-7 0-10 4-10 10z" /></svg>;
  return null;
};

/* ---------------- 02 · Formula + consumption ---------------- */
const FormulaScene = () => {
  const t = T.teal;
  return (
    <Slide scene={SCENES[2]} index={3} theme={t} bgVariant={2}>
      <FormulaContent />
    </Slide>
  );
};

const FormulaContent = () => {
  const f = useCurrentFrame();
  const t = T.teal;
  const phase2 = f >= 510;
  const fade1 = interpolate(f, [500, 526], [1, 0], clamp);
  const fade2 = interpolate(f, [512, 540], [0, 1], clamp);
  const parts = [
    { label: "الاستهلاك", sub: "احتياجات يومية", col: "#D9FF57", text: "#083B39", at: 60 },
    { label: "الادخار", sub: "احتياطي وأمان", col: "#FF86A8", text: "#3B0A1B", at: 108 },
    { label: "الاستثمار", sub: "تنمية الثروة", col: "#FFB454", text: "#3D2500", at: 156 },
  ];
  const icons = [["home", "سكن"], ["food", "طعام"], ["bus", "مواصلات"]];
  return (
    <>
      <div style={{ position: "absolute", inset: 0, opacity: fade1, transform: `translateY(${(1 - fade1) * -10}px)` }}>
        <SceneTitle f={f} t={t} kicker="القاعدة الأولى" title={<Words text="الدخل يساوي ماذا؟" f={f} at={6} style={{ fontSize: 43 }} />} />
        <Enter f={f} at={32}>
          <div style={{ marginTop: 10, display: "flex", justifyContent: "center" }}>
            <div style={{ background: t.accent, color: "#063B39", borderRadius: 24, padding: "14px 38px", border: `3px solid ${t.ink}`, boxShadow: "7px 8px 0 #021F1E", transform: `rotate(${-1.5 + Math.sin(f * 0.05) * 0.4}deg)` }}>
              <div style={{ fontSize: 21, fontWeight: 900, textAlign: "center", marginBottom: -1 }}>المصدر</div>
              <div style={{ fontSize: 43, fontWeight: 900, lineHeight: 1.15 }}>الدخل</div>
            </div>
          </div>
        </Enter>
        <Enter f={f} at={36}>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 5 }}>
            <svg width="48" height="40" viewBox="0 0 48 40"><path d="M24 2v31M13 23l11 12 11-12" fill="none" stroke={t.accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </Enter>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 4, position: "relative" }}>
          {parts.map((p, i) => (
            <Enter key={p.label} f={f} at={p.at} y={34}>
              <div style={{ position: "relative", background: p.col, color: p.text, borderRadius: 22, padding: "17px 7px 15px", textAlign: "center", border: `2px solid ${t.ink}`, boxShadow: "5px 6px 0 #021F1E", minHeight: 148, transform: `rotate(${i === 0 ? -1 : i === 2 ? 1 : 0}deg)` }}>
                <div style={{ height: 44, display: "grid", placeItems: "center", marginBottom: 4 }}>
                  <MiniIcon name={i === 0 ? "food" : i === 1 ? "lock" : "seed"} color={p.text} size={38} />
                </div>
                <div style={{ fontSize: 25, fontWeight: 900 }}>{p.label}</div>
                <div style={{ fontSize: 15, fontWeight: 800, opacity: 0.76, marginTop: 2 }}>{p.sub}</div>
                {i < 2 ? <div style={{ position: "absolute", left: -20, top: 64, width: 28, height: 28, borderRadius: 50, background: t.bg, border: `2px solid ${t.ink}`, display: "grid", placeItems: "center", fontWeight: 900, fontSize: 22, color: t.accent, zIndex: 3 }}>+</div> : null}
              </div>
            </Enter>
          ))}
        </div>
        <Enter f={f} at={255}>
          <div style={{ marginTop: 25, background: t.card, border: `2px dashed ${t.sub}`, borderRadius: 20, padding: "16px 18px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
              <span style={{ background: t.alt, color: "#3B0A1B", borderRadius: 10, padding: "4px 10px", fontWeight: 900, fontSize: 16 }}>تُختصر أحياناً</span>
              <span style={{ fontSize: 22, fontWeight: 900, color: t.ink }}>الدخل = الاستهلاك + الادخار</span>
            </div>
          </div>
        </Enter>
        <Enter f={f} at={350}>
          <div style={{ marginTop: 18, display: "flex", justifyContent: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#021F1E", borderRadius: 999, padding: "9px 17px", border: `1.5px solid ${t.line}` }}>
              <span style={{ width: 8, height: 8, borderRadius: 50, background: t.accent }} />
              <span style={{ fontSize: 18, fontWeight: 800, color: t.ink }}>افهم المصدر أولاً… ثم وزّع المسارات</span>
            </div>
          </div>
        </Enter>
      </div>

      <div style={{ position: "absolute", inset: 0, opacity: fade2, transform: `translateY(${(1 - fade2) * 14}px)`, pointerEvents: "none" }}>
        <SceneTitle f={f} at={0} t={t} kicker="المسار الأول" title={<Words text="الاستهلاك" f={f} at={520} style={{ fontSize: 58, color: t.accent }} />} sub="الجزء الذي يغطي احتياجاتك اليومية" />
        <Enter f={f} at={560}>
          <div style={{ marginTop: 8, background: t.card, borderRadius: 28, border: `2px solid ${t.line}`, padding: "20px 20px 18px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ color: t.sub, fontSize: 18, fontWeight: 800 }}>من كل دخل تحصل عليه</div>
                <div style={{ fontSize: 28, fontWeight: 900, marginTop: 2 }}>يذهب جزء <span style={{ color: t.accent }}>كبير</span> للاستهلاك</div>
              </div>
              <div style={{ width: 86, height: 86, position: "relative" }}>
                <svg width="86" height="86" viewBox="0 0 86 86">
                  <circle cx="43" cy="43" r="32" fill="none" stroke={t.line} strokeWidth="12" />
                  <circle cx="43" cy="43" r="32" fill="none" stroke={t.accent} strokeWidth="12" strokeDasharray={`${201 * lerp(f, 570, 680, 0, 0.7)} 201`} transform="rotate(-90 43 43)" strokeLinecap="round" />
                </svg>
                <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: 21, fontWeight: 900, color: t.accent }}>أكبر</div>
              </div>
            </div>
            <div style={{ height: 44, borderRadius: 12, background: "#082C2A", marginTop: 20, overflow: "hidden", display: "flex" }}>
              <div style={{ width: `${lerp(f, 610, 730, 0, 70)}%`, background: t.accent, transition: "none" }} />
              <div style={{ flex: 1, background: `repeating-linear-gradient(135deg, ${t.line} 0 8px, transparent 8px 16px)` }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 7, fontSize: 16, color: t.sub, fontWeight: 700 }}>
              <span>الاستهلاك</span><span>ما يتبقى = فائض</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 22 }}>
              {icons.map(([icon, label], i) => (
                <Enter key={label} f={f} at={630 + i * 22} y={20}>
                  <div style={{ background: `${t.accent}14`, borderRadius: 16, padding: "12px 6px", textAlign: "center", border: `1.5px solid ${t.accent}55` }}>
                    <MiniIcon name={icon} color={t.accent} size={36} />
                    <div style={{ fontSize: 19, fontWeight: 900, marginTop: 4 }}>{label}</div>
                  </div>
                </Enter>
              ))}
            </div>
          </div>
        </Enter>
        <Enter f={f} at={720}>
          <div style={{ textAlign: "center", marginTop: 23 }}>
            <Pill color="#063B39" bg={t.accent} style={{ fontSize: 21, padding: "11px 25px" }}>الاستهلاك هو المسار الذي يأخذ النصيب الأكبر</Pill>
          </div>
        </Enter>
      </div>
    </>
  );
};

/* ---------------- 03 · Trap ---------------- */
const TrapScene = () => {
  const t = T.coral;
  return (
    <Slide scene={SCENES[3]} index={4} theme={t} bgVariant={3}>
      <TrapContent />
    </Slide>
  );
};

const TrapContent = () => {
  const f = useCurrentFrame();
  const t = T.coral;
  const answer = f >= 458; // "الإجابة القاطعة لا" around 15.3s
  const noPop = pop(f, 458, FPS, 9, 220);
  const race = lerp(f, 310, 470, 0, 1);
  return (
    <>
      <SceneTitle f={f} t={t} kicker="تريكة الامتحان" title={<Words text="علاقة طردية… لكن!" f={f} at={4} style={{ fontSize: 48 }} />} sub="كلما زاد الدخل… زاد الاستهلاك. هل بنفس السرعة؟" />
      <Enter f={f} at={40}>
        <div style={{ background: t.card, borderRadius: 24, border: `2px solid ${t.ink}`, padding: "18px 19px", boxShadow: `7px 8px 0 ${t.ink}` }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <span style={{ fontSize: 24, fontWeight: 900 }}>سياق السباق</span>
            <Pill color="#fff" bg="#16804F" style={{ fontSize: 16 }}>علاقة طردية ✓</Pill>
          </div>
          {[
            { label: "الدخل", col: t.alt, speed: 1, icon: "growth" },
            { label: "الاستهلاك", col: t.accent, speed: 0.62, icon: "food" },
          ].map((row, i) => {
            const x = race * row.speed * (540 - 150);
            return (
              <div key={row.label} style={{ marginTop: i === 0 ? 0 : 17 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 19, fontWeight: 900, marginBottom: 5 }}>
                  <span>{row.label}</span><span style={{ color: row.col }}>{row.icon === "growth" ? "يزيد بسرعة" : "يزيد… ثم يهدأ"}</span>
                </div>
                <div style={{ position: "relative", height: 49, borderRadius: 16, background: "#F4D8CC", overflow: "hidden" }}>
                  <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 132, background: `${row.col}2E`, borderLeft: `2px dashed ${row.col}` }} />
                  {race > 0.01 ? [0, 1, 2, 3].map((k) => {
                    const ph = ((f + k * 9 + i * 7) % 26) / 26;
                    return <div key={k} style={{ position: "absolute", right: 66 + x + ph * 150, top: 13 + (k % 2) * 17, width: 18 + (k % 3) * 10, height: 6, borderRadius: 99, background: row.col, opacity: (1 - ph) * 0.75 }} />;
                  }) : null}
                  <div style={{ position: "absolute", right: 6 + x, top: 7, width: 54, height: 35, borderRadius: 12, background: row.col, display: "grid", placeItems: "center", transform: `rotate(${Math.sin(f * 0.2 + i) * 3}deg)` }}>
                    <MiniIcon name={row.icon} color="#111" size={26} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Enter>

      {!answer ? (
        <Enter f={f} at={230}>
          <div dir="rtl" style={{ marginTop: 25, display: "flex", justifyContent: "center", alignItems: "center", gap: 10, flexWrap: "nowrap" }}>
            <span style={{ background: "#161616", color: "#fff", borderRadius: 14, padding: "12px 18px", fontSize: 28, fontWeight: 900 }}>هل يزيد</span>
            <span style={{ background: t.alt, color: "#fff", borderRadius: 14, padding: "12px 18px", fontSize: 28, fontWeight: 900, transform: `rotate(-2deg)` }}>بنفس السرعة؟</span>
          </div>
        </Enter>
      ) : null}

      {answer ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 490, height: 250 }}>
          <div style={{ position: "absolute", right: 0, top: 8, width: 388 }}>
            <Enter f={f} at={474}>
              <div style={{ background: t.card, border: `2px solid ${t.ink}`, borderRadius: 22, padding: "17px 19px", boxShadow: `6px 7px 0 ${t.ink}` }}>
                <div style={{ display: "inline-block", background: t.ink, color: "#fff", borderRadius: 9, padding: "4px 10px", fontSize: 16, fontWeight: 900, marginBottom: 8 }}>التصحيح</div>
                <div style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.5 }}>الاستهلاك يزيد… لكن <span style={{ color: t.accent, fontWeight: 900 }}>بسرعة أقل</span> من الدخل.</div>
                <div style={{ marginTop: 9, fontSize: 18, fontWeight: 800, color: t.sub }}>«بنفس السرعة» = <span style={{ color: t.accent }}>خطأ</span></div>
              </div>
            </Enter>
          </div>
          <div style={{ position: "absolute", left: 8, top: 34, width: 190, height: 190, borderRadius: 46, background: t.accent, border: `5px solid ${t.ink}`, boxShadow: `9px 10px 0 ${t.ink}`, transform: `scale(${noPop}) rotate(${-7 + (1 - noPop) * 18}deg)`, display: "grid", placeItems: "center" }}>
            <span style={{ fontSize: 112, fontWeight: 900, color: "#fff", lineHeight: 1 }}>لا</span>
          </div>
        </div>
      ) : (
        <div style={{ position: "absolute", left: 0, right: 0, top: 655, display: "flex", justifyContent: "center" }}>
          <Enter f={f} at={280}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 62, height: 62, borderRadius: "50%", border: `5px solid ${t.ink}`, display: "grid", placeItems: "center", fontSize: 32, fontWeight: 900, transform: `rotate(${f * 1.4}deg)` }}>؟</div>
              <div style={{ fontSize: 21, fontWeight: 800, color: t.sub }}>فكّر ثانية… قبل أن نرى الإجابة</div>
            </div>
          </Enter>
        </div>
      )}
    </>
  );
};

/* ---------------- 04 · Curve ---------------- */
const CurveScene = () => {
  const t = T.midnight;
  return (
    <Slide scene={SCENES[4]} index={5} theme={t} bgVariant={0}>
      <CurveContent />
    </Slide>
  );
};

const CurveContent = () => {
  const f = useCurrentFrame();
  const t = T.midnight;
  const cubic = (u, p0, p1, p2, p3) => {
    const v = 1 - u;
    return v * v * v * p0 + 3 * v * v * u * p1 + 3 * v * u * u * p2 + u * u * u * p3;
  };
  const curveP = lerp(f, 115, 360, 0, 1);
  const incT = lerp(f, 45, 215, 0, 1);
  const consT = lerp(f, 115, 380, 0, 1);
  const gapP = lerp(f, 370, 445, 0, 1);
  const incX = cubic(incT, 80, 220, 380, 590);
  const incY = cubic(incT, 286, 272, 170, 112);
  const consX = cubic(consT, 80, 190, 350, 590);
  const consY = cubic(consT, 266, 210, 188, 188);
  return (
    <>
      <SceneTitle f={f} t={t} kicker="مثال بصري" title={<Words text="الدخل قفز… والاستهلاك؟" f={f} at={4} style={{ fontSize: 43 }} />} sub="من 10,000 إلى 50,000 جنيه: لا نستهلك خمسة أضعاف!" />
      <Enter f={f} at={22}>
        <div style={{ position: "relative", marginTop: 4, height: 398, background: `${t.card}E8`, border: `2px solid ${t.line}`, borderRadius: 26, overflow: "hidden" }}>
          <div style={{ position: "absolute", right: 20, top: 14, display: "flex", gap: 14, fontSize: 15, fontWeight: 800, color: t.sub }}>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><i style={{ width: 18, height: 4, background: t.alt, borderRadius: 2 }} /> الدخل</span>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><i style={{ width: 18, height: 4, background: t.accent, borderRadius: 2 }} /> الاستهلاك</span>
          </div>
          <svg width="100%" height="100%" viewBox="0 0 640 398" style={{ position: "absolute", inset: 0 }}>
            {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={80} x2={596} y1={104 + i * 52} y2={104 + i * 52} stroke={t.line} strokeWidth="1" strokeDasharray="3 8" />)}
            <line x1={80} x2={80} y1={94} y2={318} stroke={t.sub} strokeWidth="2" />
            <line x1={80} x2={598} y1={318} y2={318} stroke={t.sub} strokeWidth="2" />
            {/* shaded surplus gap between the two curves */}
            <path d="M 80 286 C 220 272, 380 170, 590 112 L 590 188 C 350 188, 190 210, 80 266 Z" fill={t.alt} opacity={0.1 + gapP * 0.12 + 0.04 * curveP} />
            <path d="M 80 286 C 220 272, 380 170, 590 112" fill="none" stroke={t.alt} strokeWidth="5" strokeDasharray="10 9" pathLength={100} strokeDashoffset={100 * (1 - lerp(f, 45, 215, 0, 1))} opacity={0.95} strokeLinecap="round" />
            <path d="M 80 266 C 190 210, 350 188, 590 188" fill="none" stroke={t.accent} strokeWidth="7" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - curveP)} strokeLinecap="round" />
            <circle cx={incX} cy={incY} r="8" fill={t.alt} stroke="#0A1554" strokeWidth="3" />
            <circle cx={consX} cy={consY} r="9" fill={t.accent} stroke="#0A1554" strokeWidth="3" />
            <text x={80} y={346} fill={t.sub} fontFamily={AR} fontSize="18" fontWeight="800">10 آلاف</text>
            <text x={590} y={346} textAnchor="end" fill={t.sub} fontFamily={AR} fontSize="18" fontWeight="800">50 ألف</text>
            <text x={22} y={185} fill={t.sub} fontFamily={AR} fontSize="17" fontWeight="700" transform="rotate(-90 22 185)" textAnchor="middle">الاستهلاك</text>
            <text x={330} y={382} textAnchor="middle" fill={t.sub} fontFamily={AR} fontSize="17" fontWeight="700">الدخل</text>
            {/* callouts */}
            <g opacity={Math.max(0, Math.min(1, (f - 190) / 15))}>
              <rect x={394} y={230} width={172} height={44} rx="12" fill={t.card} stroke={t.accent} strokeWidth="2" />
              <text x={480} y={259} textAnchor="middle" fill={t.ink} fontFamily={AR} fontSize="18" fontWeight="900">يهدأ عند الكفاية</text>
              <line x1={480} y1={230} x2={480} y2={202} stroke={t.accent} strokeWidth="2" strokeDasharray="3 5" />
            </g>
            <g opacity={gapP}>
              <rect x={112} y={102} width={176} height={52} rx="13" fill={t.alt} />
              <text x={200} y={124} textAnchor="middle" fill="#0A1554" fontFamily={AR} fontSize="17" fontWeight="900">الفائض يتسع</text>
              <text x={200} y={145} textAnchor="middle" fill="#0A1554" fontFamily={AR} fontSize="15" fontWeight="800">كلما زاد الدخل</text>
              <line x1={200} y1={154} x2={230} y2={224} stroke={t.alt} strokeWidth="2.5" strokeDasharray="4 6" />
            </g>
          </svg>
        </div>
      </Enter>
      <Enter f={f} at={420}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 19 }}>
          <div style={{ background: `${t.accent}18`, border: `2px solid ${t.accent}`, borderRadius: 17, padding: "12px 15px" }}>
            <div style={{ fontSize: 17, color: t.sub, fontWeight: 800 }}>الدخل</div>
            <div style={{ fontSize: 25, fontWeight: 900 }}>× 5 تقريباً</div>
          </div>
          <div style={{ background: `${t.alt}16`, border: `2px solid ${t.alt}`, borderRadius: 17, padding: "12px 15px" }}>
            <div style={{ fontSize: 17, color: t.sub, fontWeight: 800 }}>الاستهلاك</div>
            <div style={{ fontSize: 25, fontWeight: 900, color: t.alt }}>يزيد… ثم يتباطأ</div>
          </div>
        </div>
      </Enter>
    </>
  );
};

/* ---------------- 05 · Surplus ---------------- */
const SurplusScene = () => {
  const t = T.cream;
  return (
    <Slide scene={SCENES[5]} index={6} theme={t} bgVariant={1}>
      <SurplusContent />
    </Slide>
  );
};

const SurplusContent = () => {
  const f = useCurrentFrame();
  const t = T.cream;
  return (
    <>
      <SceneTitle f={f} t={t} kicker="المصطلح المحوري" title={<Words text="فائض الدخل" f={f} at={4} style={{ fontSize: 56, color: t.accent }} />} />
      <Enter f={f} at={22}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, background: "#161616", color: "#fff", borderRadius: 22, padding: "15px 19px", marginTop: 3 }}>
          <div style={{ width: 54, height: 54, borderRadius: 17, background: t.accent, display: "grid", placeItems: "center", flexShrink: 0 }}>
            <MiniIcon name="seed" color="#fff" size={33} />
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.48 }}>ما يتبقى من دخلك <span style={{ color: t.alt }}>بعد</span> تغطية النفقات والالتزامات.</div>
        </div>
      </Enter>
      <Enter f={f} at={92}>
        <div style={{ marginTop: 22, background: t.card, border: `2px solid ${t.line}`, borderRadius: 24, padding: "18px 16px 20px" }}>
          <div style={{ color: t.sub, fontSize: 17, fontWeight: 800, marginBottom: 12 }}>القانون في سطر واحد</div>
          <div dir="rtl" style={{ display: "flex", alignItems: "stretch", justifyContent: "space-between", gap: 6 }}>
            <div style={{ flex: 1.05, background: t.accent, color: "#fff", borderRadius: 15, padding: "10px 6px", textAlign: "center", fontWeight: 900, fontSize: 20, display: "grid", placeItems: "center" }}>فائض الدخل</div>
            <div style={{ width: 30, display: "grid", placeItems: "center", fontSize: 31, fontWeight: 900 }}>=</div>
            <div style={{ flex: 1, background: t.alt, color: "#fff", borderRadius: 15, padding: "10px 6px", textAlign: "center", fontWeight: 900, fontSize: 23, display: "grid", placeItems: "center" }}>الدخل</div>
            <div style={{ width: 30, display: "grid", placeItems: "center", fontSize: 36, fontWeight: 900 }}>−</div>
            <div style={{ flex: 1.5, background: "#161616", color: "#fff", borderRadius: 15, padding: "10px 8px", textAlign: "center", fontWeight: 900, fontSize: 18, lineHeight: 1.35, display: "grid", placeItems: "center" }}>إجمالي النفقات<br />والالتزامات</div>
          </div>
        </div>
      </Enter>
      <Enter f={f} at={158}>
        <div style={{ marginTop: 23, position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 17, fontWeight: 800, color: t.sub, marginBottom: 7 }}>
            <span>الدخل كله</span><span>الفائض</span>
          </div>
          <div style={{ height: 54, display: "flex", borderRadius: 16, overflow: "hidden", border: "2px solid #161616" }}>
            <div style={{ width: `${lerp(f, 165, 225, 0, 70)}%`, background: "#FFB454", display: "flex", alignItems: "center", justifyContent: "center", color: "#3D2500", fontSize: 18, fontWeight: 900 }}>نفقات والتزامات</div>
            <div style={{ flex: 1, background: t.alt, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 19, fontWeight: 900 }}>فائض</div>
          </div>
          {[0, 1, 2].map((k) => {
            if (f < 186 + k * 12) return null;
            const ph = ((f - 186 - k * 12) % 66) / 66;
            const op = ph < 0.75 ? Math.min(1, ph * 5) : (1 - ph) / 0.25;
            return <div key={k} style={{ position: "absolute", left: 22 + k * 30, top: 36 - (1 - ph) * 38, width: 30, height: 30, opacity: Math.max(0, Math.min(1, op)), transform: `rotate(${f * 6 + k * 40}deg)` }}><Piece kind="coin" color={["#FF4D27", "#2348DB", "#F59E0B"][k]} ink="#FFFFFF" /></div>;
          })}
        </div>
      </Enter>
      <Enter f={f} at={226}>
        <div style={{ textAlign: "center", marginTop: 22, fontSize: 25, fontWeight: 900 }}>
          الفائض ليس «المتبقي»… بل <span style={{ color: t.accent }}>بداية القرار</span>
        </div>
      </Enter>
    </>
  );
};

/* ---------------- 06 · Math + gateway ---------------- */
const MathScene = () => {
  const t = T.plum;
  return (
    <Slide scene={SCENES[6]} index={7} theme={t} bgVariant={2}>
      <MathContent />
    </Slide>
  );
};

const MathContent = () => {
  const f = useCurrentFrame();
  const t = T.plum;
  const gateway = f >= 386;
  const fadeA = interpolate(f, [376, 402], [1, 0], clamp);
  const fadeB = interpolate(f, [386, 414], [0, 1], clamp);
  const a = pop(f, 30);
  const b = pop(f, 95);
  const c = pop(f, 210);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, opacity: fadeA, pointerEvents: "none" }}>
        <SceneTitle f={f} t={t} kicker="التطبيق العددي" title={<Words text="احسب الفائض بنفسك" f={f} at={4} style={{ fontSize: 43 }} />} sub="نفس المثال… خطوة بخطوة" />
        <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "1fr 52px 1fr 52px 1.08fr", gap: 0, alignItems: "stretch" }}>
          <Enter f={f} at={30}>
            <div style={{ background: t.card, border: `2px solid ${t.line}`, borderRadius: 22, padding: "17px 8px", textAlign: "center", opacity: Math.min(1, a * 1.4), transform: `translateY(${(1 - a) * 26}px)` }}>
              <div style={{ fontSize: 18, color: t.sub, fontWeight: 800 }}>الدخل</div>
              <Num style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: t.ink, marginTop: 7 }}>10,000</Num>
              <div style={{ fontSize: 15, color: t.sub, fontWeight: 700, marginTop: 4 }}>جنيه</div>
            </div>
          </Enter>
          <div style={{ display: "grid", placeItems: "center", fontSize: 42, fontWeight: 900, color: t.alt }}>−</div>
          <Enter f={f} at={95}>
            <div style={{ background: "#FFB454", color: "#3D2500", borderRadius: 22, padding: "17px 8px", textAlign: "center", opacity: Math.min(1, b * 1.4), transform: `translateY(${(1 - b) * 26}px)` }}>
              <div style={{ fontSize: 18, fontWeight: 800 }}>النفقات والالتزامات</div>
              <Num style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, marginTop: 7 }}>7,000</Num>
              <div style={{ fontSize: 15, fontWeight: 700, marginTop: 4 }}>جنيه</div>
            </div>
          </Enter>
          <div style={{ display: "grid", placeItems: "center", fontSize: 42, fontWeight: 900, color: t.alt }}>=</div>
          <Enter f={f} at={210}>
            <div style={{ background: t.accent, color: "#063B39", borderRadius: 22, padding: "17px 8px", textAlign: "center", border: `3px solid ${t.ink}`, boxShadow: `6px 7px 0 #021F1E`, opacity: Math.min(1, c * 1.4), transform: `translateY(${(1 - c) * 26}px) scale(${0.92 + 0.08 * c})` }}>
              <div style={{ fontSize: 18, fontWeight: 900 }}>الفائض</div>
              <Num style={{ fontFamily: MONO, fontSize: 36, fontWeight: 900, marginTop: 6 }}>3,000</Num>
              <div style={{ fontSize: 15, fontWeight: 800, marginTop: 3 }}>جنيه</div>
            </div>
          </Enter>
        </div>

        <Enter f={f} at={235}>
          <div style={{ marginTop: 24, background: t.card, border: `2px solid ${t.line}`, borderRadius: 24, padding: "18px 18px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontSize: 20, fontWeight: 900 }}>توزيع الدخل</span>
              <Num style={{ fontFamily: MONO, fontSize: 18, fontWeight: 900, color: t.alt }}>100%</Num>
            </div>
            <div style={{ display: "flex", height: 65, borderRadius: 16, overflow: "hidden", border: `2px solid ${t.ink}` }}>
              <div style={{ width: "70%", background: "#FFB454", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#3D2500" }}>
                <span style={{ fontSize: 17, fontWeight: 900 }}>نفقات</span>
                <Num style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900 }}>7,000</Num>
              </div>
              <div style={{ width: "30%", background: t.accent, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#063B39" }}>
                <span style={{ fontSize: 16, fontWeight: 900 }}>فائض</span>
                <Num style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900 }}>3,000</Num>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 15, color: t.sub, fontWeight: 700 }}>
              <span>70% تقريباً للاستهلاك</span><span>30% تقريباً فائض</span>
            </div>
          </div>
        </Enter>

        <Enter f={f} at={315}>
          <div style={{ marginTop: 20, textAlign: "center" }}>
            <span style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: t.ink, background: "#021F1E", border: `1.5px solid ${t.line}`, borderRadius: 15, padding: "9px 20px", display: "inline-block" }}>
              <Num>10,000 − 7,000 = 3,000</Num>
            </span>
          </div>
        </Enter>
      </div>

      <div style={{ position: "absolute", inset: 0, opacity: fadeB, pointerEvents: "none" }}>
        <SceneTitle f={f} at={0} t={t} kicker="إذن… ما الخطوة التالية؟" title={<Words text="3,000 جنيه" f={f} at={388} style={{ fontSize: 60, color: t.accent }} />} sub="ليست مجرد رقم متبقٍ في نهاية الشهر" />
        <div style={{ position: "relative", marginTop: 18, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            { title: "الادخار", sub: "أمان وسيولة", icon: "lock", col: "#FF86A8", at: 408 },
            { title: "الاستثمار", sub: "نمو وثروة", icon: "seed", col: "#FFB454", at: 426 },
          ].map((g, i) => (
            <Enter key={g.title} f={f} at={g.at} y={26}>
              <div style={{ background: t.card, border: `2px solid ${g.col}`, borderRadius: 24, padding: "21px 14px", textAlign: "center", transform: `rotate(${i === 0 ? -1.5 : 1.5}deg)` }}>
                <div style={{ width: 64, height: 64, margin: "0 auto 10px", background: g.col, borderRadius: 21, display: "grid", placeItems: "center" }}>
                  <MiniIcon name={g.icon} color="#111" size={39} />
                </div>
                <div style={{ fontSize: 29, fontWeight: 900 }}>{g.title}</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: t.sub, marginTop: 3 }}>{g.sub}</div>
              </div>
            </Enter>
          ))}
        </div>
        <Enter f={f} at={438}>
          <div style={{ marginTop: 23, background: t.accent, color: "#063B39", borderRadius: 19, padding: "15px 17px", textAlign: "center", fontSize: 23, fontWeight: 900 }}>
            الفائض هو نقطة الانطلاق الحقيقية
          </div>
        </Enter>
      </div>
    </>
  );
};

/* ---------------- 07 · Outro ---------------- */
const OutroScene = () => (
  <Slide scene={SCENES[7]} index={8} theme={T.night} bgVariant={0}>
    <OutroContent />
  </Slide>
);

const OutroContent = () => {
  const f = useCurrentFrame();
  const t = T.night;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        {Array.from({ length: 22 }).map((_, i) => {
          const seedR = ((i * 9301 + 49297) % 233280) / 233280;
          const x = (i / 22) * 700 + seedR * 26 - 10;
          const speed = 2.2 + (i % 5) * 0.55;
          const y = ((f * speed + i * 67) % 980) - 60;
          const rot = f * (2 + (i % 4)) + i * 30;
          const cols = ["#FF7A59", "#FFD43B", "#5EE7FF", "#FF5FA2", "#B6FF5C", "#8E7BFF"];
          const kinds = ["triangle", "star", "ring", "plus", "gem", "bolt"];
          const size = 24 + (i % 4) * 8;
          return <div key={i} style={{ position: "absolute", left: x, top: y, width: size, height: size, transform: `rotate(${rot}deg)`, opacity: 0.55 }}><Piece kind={kinds[i % kinds.length]} color={cols[i % cols.length]} ink={i % 2 ? "#11114A" : "#FFFFFF"} /></div>;
        })}
      </div>
      <div style={{ position: "absolute", top: 175, left: 0, right: 0, textAlign: "center", zIndex: 2 }}>
        <Enter f={f} at={0}>
          <Pill color="#11114A" bg={t.alt} style={{ fontSize: 18 }}>الخلاصة في جملة</Pill>
        </Enter>
        <Words text="الدخل يتوزع." f={f} at={5} style={{ fontSize: 49, marginTop: 24 }} />
        <Words text="والفائض يبدأ الرحلة." f={f} at={10} style={{ fontSize: 49, color: t.accent, marginTop: 4 }} />
        <Enter f={f} at={24}>
          <div style={{ marginTop: 30, display: "flex", justifyContent: "center", gap: 9 }}>
            <Pill color={t.ink} bg={`${t.card}DD`} border={`1.5px solid ${t.line}`}>ألوان متغيرة</Pill>
            <Pill color={t.ink} bg={`${t.card}DD`} border={`1.5px solid ${t.line}`}>أشكال مرسومة</Pill>
            <Pill color={t.ink} bg={`${t.card}DD`} border={`1.5px solid ${t.line}`}>حركة كل ثانية</Pill>
          </div>
        </Enter>
        <Enter f={f} at={40}>
          <div style={{ color: t.sub, fontSize: 21, fontWeight: 700, marginTop: 27 }}>النموذج الجديد · دقيقتان</div>
        </Enter>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 52, display: "flex", justifyContent: "center" }}>
        <div dir="rtl" style={{ fontFamily: AR, fontSize: 17, fontWeight: 800, color: t.alt }}>الدخل • الاستهلاك • الفائض</div>
      </div>
    </>
  );
};

/* ---------------- Root ---------------- */
export const InvestmentStyleDemo = () => {
  return (
    <AbsoluteFill style={{ fontFamily: AR, backgroundColor: T.night.bg }}>
      {/* The original scene-2 narration is reused to isolate the visual redesign. */}
      <Sequence from={80} durationInFrames={3425}>
        <Audio src={staticFile("audio/demo_scene2.wav")} volume={1} />
      </Sequence>
      <Audio src={staticFile("music/fintech_dark_pulse.mp3")} loop volume={(f) => Math.min(0.065, interpolate(f, [0, 30, 3500, 3600], [0, 0.055, 0.055, 0], clamp))} />
      {[
        [2, "slam_cinematic.mp3", 0.13],
        [11, "whoosh_fast.mp3", 0.1],
        [14, "impact_punch.mp3", 0.09],
        [27, "whoosh_fast.mp3", 0.1],
        [29, "pop_double.mp3", 0.08],
        [43, "whoosh_fast.mp3", 0.1],
        [46, "sparkle_magic.mp3", 0.06],
        [64, "sweep_bright.mp3", 0.06],
        [80, "impact_sub.mp3", 0.12],
        [789, "bloop_up.mp3", 0.11],
        [1596, "whoosh_fast.mp3", 0.1],
        [2198, "bloop_up.mp3", 0.11],
        [2732, "pop_bubble.mp3", 0.11],
        [3025, "coin_cash.mp3", 0.1],
        [3506, "confetti_pop.mp3", 0.1],
      ].map(([at, name, vol]) => (
        <Sequence key={at} from={at} durationInFrames={40} layout="none">
          <Audio src={staticFile(`sfx/${name}`)} volume={vol} />
        </Sequence>
      ))}
      <AdIntro />
      <IncomeScene />
      <FormulaScene />
      <TrapScene />
      <CurveScene />
      <SurplusScene />
      <MathScene />
      <OutroScene />
    </AbsoluteFill>
  );
};

InvestmentStyleDemo.durationInFrames = TOTAL;
InvestmentStyleDemo.fps = FPS;
InvestmentStyleDemo.width = W;
InvestmentStyleDemo.height = H;

export default InvestmentStyleDemo;
