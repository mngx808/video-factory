const T = {
  night: { bg: "#11114A", ink: "#FFF8ED", sub: "#C9C5FF", accent: "#FF7A59", alt: "#E8FF62", line: "#4B4699", card: "#1D1B6C" },
  paper: { bg: "#FFF6E8", ink: "#151515", sub: "#625D52", accent: "#2457F5", alt: "#FF6534", line: "#E1D5C1", card: "#FFFFFF" },
  teal: { bg: "#043C3A", ink: "#F6FFF9", sub: "#9BE0D1", accent: "#D9FF57", alt: "#FF86A8", line: "#15615B", card: "#07504C" },
  coral: { bg: "#FFE5DA", ink: "#161616", sub: "#68544D", accent: "#F0442C", alt: "#2563EB", line: "#E8BBA9", card: "#FFF9F4" },
  midnight: { bg: "#0A1554", ink: "#FFFFFF", sub: "#B6C3FF", accent: "#5EE7FF", alt: "#F7FF59", line: "#263987", card: "#152369" },
  cream: { bg: "#FFF7E6", ink: "#101010", sub: "#635B4B", accent: "#FF4D27", alt: "#2348DB", line: "#E4D4B6", card: "#FFFFFF" },
  plum: { bg: "#2A0B4A", ink: "#FFF7FE", sub: "#DCBCFF", accent: "#FFD43B", alt: "#FF61A6", line: "#5B2A85", card: "#3B1166" },
};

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

const AR = '"CairoLocal", sans-serif';
const MONO = AR;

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

const Chrome = ({ t, f, index, scene, from, TOTAL = 3600, total = 8, steps = SCENES, brand = "مختبر الاستثمار", sub = "أسلوب الشرح الجديد" }) => {
  const totalProgress = Math.min(1, (from + f) / TOTAL);
  return (
    <>\n      <div dir="rtl" style={{ position: "absolute", top: 24, left: 30, right: 30, display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: AR, zIndex: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 11, height: 11, borderRadius: 3, background: t.accent, transform: `rotate(${45 + f * 0.6}deg)` }} />
          <span style={{ color: t.ink, fontSize: 17, fontWeight: 800 }}>{brand}</span>
          <span style={{ color: t.sub, fontSize: 16, fontWeight: 600 }}>· {sub}</span>
        </div>
        <Pill color={t.ink} bg={`${t.card}DD`} border={`1.5px solid ${t.line}`} style={{ padding: "4px 12px", fontSize: 14 }}>
          <Num>{String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}</Num>
        </Pill>
      </div>
      <div style={{ position: "absolute", left: 30, right: 30, bottom: 24, zIndex: 20 }}>
        <div dir="rtl" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: t.sub, fontFamily: AR, fontSize: 14, fontWeight: 700, marginBottom: 7 }}>
          <span>{scene.label}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 6, height: 6, borderRadius: 99, background: t.accent }} /> الشرح خطوة بخطوة</span>
        </div>
        <div style={{ display: "flex", gap: 5 }}>
          {steps.map((s, i) => {
            const on = i <= scene.chapter;
            const active = i === scene.chapter;
            return <div key={s.id || i} style={{ height: active ? 7 : 5, flex: active ? 1.5 : 1, borderRadius: 99, background: on ? (active ? t.accent : t.alt) : t.line, opacity: on ? 1 : 0.55, transform: `translateY(${active ? -1 : 0}px)` }} />;
          })}
        </div>
        <div style={{ height: 3, marginTop: 9, background: t.line, borderRadius: 99, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${totalProgress * 100}%`, background: t.ink, borderRadius: 99 }} />
        </div>
      </div>
    </>
  );
};

const SlideInner = ({ scene, index, theme, title, children, bgVariant, total, steps, TOTAL, brand, sub }) => {
  const f = useCurrentFrame();
  const { from, dur } = scene;
  const edgeIn = interpolate(f, [0, 10], [0, 1], clamp);
  const edgeOut = interpolate(f, [Math.max(0, dur - 8), dur], [1, 0], clamp);
  return (
    <AbsoluteFill>
      <Backdrop t={theme} variant={bgVariant} f={f} dur={dur} seed={index} />
      <Chrome t={theme} f={f} index={index} scene={scene} from={from} TOTAL={TOTAL} total={total} steps={steps} brand={brand} sub={sub} />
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

const Slide = ({ scene, index, theme, title, children, bgVariant = 1, total, steps, TOTAL, brand, sub }) => (
  <Sequence from={scene.from} durationInFrames={scene.dur}>
    <SlideInner scene={scene} index={index} theme={theme} title={title} bgVariant={bgVariant} total={total} steps={steps} TOTAL={TOTAL} brand={brand} sub={sub}>
      {children}
    </SlideInner>
  </Sequence>
);

const Piece = ({ f, at, dur, kind, seed, style = {} }) => {
  const phase = f - at;
  if (phase < 0 || phase > dur) return null;
  const t = phase / dur;
  const rot = (seed * 137 + f * 2.1) % 360;
  const dx = Math.sin((seed * 17 + f) * 0.034) * 48;
  const dy = Math.cos((seed * 19 + f) * 0.029) * 38;
  const scale = 0.9 + Math.sin(t * Math.PI) * 0.22;
  return (
    <div style={{ position: "absolute", left: `calc(50% + ${dx}px)`, top: `calc(50% + ${dy}px)`, transform: `rotate(${rot}deg) scale(${scale})`, opacity: Math.sin(t * Math.PI) * 0.72, pointerEvents: "none", ...style }}>
      {kind === "triangle" && <svg width="28" height="26" viewBox="0 0 28 26"><path d="M14 2 L26 24 L2 24 Z" fill="currentColor" /></svg>}
      {kind === "square" && <svg width="26" height="26" viewBox="0 0 26 26"><rect x="0" y="0" width="26" height="26" rx="6" fill="currentColor" /></svg>}
      {kind === "circle" && <svg width="26" height="26" viewBox="0 0 26 26"><circle cx="13" cy="13" r="13" fill="currentColor" /></svg>}
      {kind === "diamond" && <svg width="26" height="26" viewBox="0 0 26 26"><path d="M13 2 L24 13 L13 24 L2 13 Z" fill="currentColor" /></svg>}
      {kind === "star" && <svg width="28" height="28" viewBox="0 0 28 28"><path d="M14 2 L16.5 9 L24 9 L18 13.5 L20 21 L14 17 L8 21 L10 13.5 L4 9 L11.5 9 Z" fill="currentColor" /></svg>}
      {kind === "plus" && <svg width="26" height="26" viewBox="0 0 26 26"><path d="M11 4 h4 v12 h-4 Z M4 11 h18 v4 h-18 Z" fill="currentColor" /></svg>}
      {kind === "coin" && <svg width="30" height="30" viewBox="0 0 30 30"><circle cx="15" cy="15" r="14" fill="currentColor" /><circle cx="15" cy="15" r="10" fill="none" stroke="white" strokeWidth="2" opacity="0.9" /><text x="15" y="19.5" textAnchor="middle" fontSize="11" fontWeight="bold" fill="white">$</text></svg>}
      {kind === "arrow" && <svg width="30" height="30" viewBox="0 0 30 30"><path d="M15 4 L25 15 L15 26 M25 15 H5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>}
      {kind === "wave" && <svg width="34" height="18" viewBox="0 0 34 18"><path d="M0 9 Q8 2 17 9 T34 9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>}
    </div>
  );
};

const MovingBits = ({ f, t, seed, dur }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    {["triangle", "square", "circle", "diamond", "star", "plus", "coin", "arrow", "wave"].map((k, i) =>
      <Piece key={k} f={f} at={Math.max(0, (seed + i) * 7)} dur={Math.min(dur, 840)} kind={k} seed={seed * 17 + i * 31} style={{ color: cycleFor(t)[(seed + i * 2) % 6] }} />
    )}
  </AbsoluteFill>
);

const EdgeWipe = ({ f, t, seed }) => {
  const cyc = cycleFor(t);
  const C1 = cyc[seed % 6];
  const C2 = cyc[(seed + 3) % 6];
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${C1}22, ${C2}11 40%, transparent 55%)`, opacity: interpolate(f, [0, 12], [0, 1], clamp) * interpolate(f, [f, 12 + f], [1, 0], clamp) }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(-45deg, ${C1}1A, ${C2}0A 35%, transparent 50%)`, opacity: interpolate(f, [0, 10], [0, 1], clamp) * interpolate(f, [10 + f, 20 + f], [1, 0], clamp) }} />
    </AbsoluteFill>
  );
};

const SceneTitle = ({ text, f, at, style = {} }) => (
  <Enter f={f} at={at} y={18} scale={0.96}>
    <div dir="rtl" style={{ fontFamily: AR, fontSize: 36, fontWeight: 900, lineHeight: 1.18, letterSpacing: -0.5, marginBottom: 18, textShadow: "0 4px 24px rgba(0,0,0,0.35)", ...style }}>
      {text}
    </div>
  </Enter>
);

const AdStripes = ({ f, t, dur, beats = [0, 15, 30, 45], seed = 0 }) => {
  const cyc = cycleFor(t);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: -10, background: `linear-gradient(90deg, ${cyc[(seed + 0) % 6]}33, ${cyc[(seed + 2) % 6]}22, ${cyc[(seed + 4) % 6]}11)`, opacity: 0.5 }} />
      {beats.map((b, i) => (
        <div key={b} style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${cyc[(seed + i) % 6]}88, ${cyc[(seed + i + 3) % 6]}44)`, opacity: pop(f, b * FPS + i * 2, FPS, 28, 320) * pop(f, (b + 1) * FPS - i * 3, FPS, 28, 320) }} />
      ))}
    </AbsoluteFill>
  );
};

const AdIntro = ({ f, t, dur = 120, audio, sfx, audioVolume = 1, sfxVolume = 1, beats = [0, 15, 30, 45], seed = 0 }) => {
  const cyc = cycleFor(t);
  const beatFrames = beats.map((b) => b * FPS);
  return (
    <AbsoluteFill>
      {audio && <Audio src={audio} volume={audioVolume} />}
      {sfx && <Audio src={sfx} volume={sfxVolume} />}
      <div style={{ position: "absolute", inset: -10, background: `radial-gradient(circle at 50% 50%, ${t.bg}00 0%, ${t.bg}FF 70%)`, opacity: interpolate(f, [dur - 10, dur], [1, 0], clamp) }} />
      <div style={{ position: "absolute", inset: -10, background: `linear-gradient(90deg, ${cyc[0]}44, ${cyc[2]}22, ${cyc[4]}11)`, opacity: 0.6 }} />
      {beatFrames.map((bf, i) => (
        <div key={bf} style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${cyc[(seed + i) % 6]}AA, ${cyc[(seed + i + 3) % 6]}55)`, opacity: pop(f, bf + i * 2, FPS, 32, 380) * pop(f, bf + 10 + i * 2, FPS, 32, 380) }} />
      ))}
      <div dir="rtl" style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: 40 }}>
        <Enter f={f} at={0} y={40} scale={0.9}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ fontFamily: AR, fontSize: 48, fontWeight: 900, color: t.ink, marginBottom: 18, letterSpacing: -1, textShadow: `0 6px 32px ${cyc[0]}88` }}>مختبر الاستثمار</div>
            <div style={{ fontFamily: AR, fontSize: 26, fontWeight: 700, color: t.sub, letterSpacing: 0.5 }}>أسلوب الشرح الجديد · الحركة · اللون · الصوت</div>
          </div>
        </Enter>
      </div>
    </AbsoluteFill>
  );
};

export { T, SCENES, Num, Pill, Enter, Words, Backdrop, Chrome, SlideInner, Slide, Piece, MovingBits, EdgeWipe, SceneTitle, AdStripes, AdIntro, W, H, FPS, AR, MONO, clamp, lerp, pop, isLightBg, cycleFor, CYCLE_DARK, CYCLE_LIGHT };