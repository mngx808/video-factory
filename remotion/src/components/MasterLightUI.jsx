import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

export const LIGHT_THEME = {
  baseBg: "#F8FAFC",
  cardSurface: "#FFFFFF",
  cardBorder: "#E2E8F0",
  textPrimary: "#0F172A",
  textSecondary: "#334155",
  textMuted: "#64748B",
  codeBg: "#0F172A",
  codeHeaderBg: "#1E293B",
  codeText: "#F8FAFC",
  codeBorder: "#334155",
  syntax: {
    keyword: "#C084FC",
    func: "#38BDF8",
    string: "#34D399",
    param: "#FBBF24",
    plain: "#F8FAFC",
    comment: "#94A3B8",
    danger: "#FB7185",
  },
};

export const MOOD_PALETTES = {
  hook_excited: { bgTint: "#EEF2FF", accent: "#4F46E5", badgeBg: "#E0E7FF", moodLabel: "حماسي · Hook" },
  concept_thinking: { bgTint: "#F0F9FF", accent: "#0284C7", badgeBg: "#E0F2FE", moodLabel: "مفهوم · Concept" },
  aha_surprised: { bgTint: "#ECFDF5", accent: "#059669", badgeBg: "#D1FAE5", moodLabel: "تطبيق · Aha!" },
  warning_pitfall: { bgTint: "#FEF2F2", accent: "#DC2626", badgeBg: "#FEE2E2", moodLabel: "تحذير · Pitfall" },
  quiz_challenge: { bgTint: "#F5F3FF", accent: "#7C3AED", badgeBg: "#EDE9FE", moodLabel: "اختبار · Quiz" },
};

export const SPRING_CFG = { damping: 14, stiffness: 180, mass: 0.8 };
export const FONT_AR = "\"CairoLocal\", sans-serif";
export const FONT_MONO = "\"Liberation Mono\", \"DejaVu Sans Mono\", monospace";

export const fmtTime = (sec) => {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
};

export const Ltr = ({ children, accent = "#4F46E5", bg, mono = true }) => (
  <span
    dir="ltr"
    style={{
      display: "inline-block",
      unicodeBidi: "isolate",
      fontFamily: mono ? FONT_MONO : FONT_AR,
      color: accent,
      background: bg || `${accent}14`,
      border: mono ? `1.5px solid ${accent}38` : "none",
      padding: mono ? "1px 8px" : 0,
      margin: mono ? "0 3px" : 0,
      borderRadius: mono ? 8 : 0,
      fontWeight: 700,
      fontSize: mono ? "0.88em" : "inherit",
      lineHeight: 1.35,
      verticalAlign: "baseline",
    }}
  >
    {children}
  </span>
);

export const LightCanvas = ({ mood = "hook_excited" }) => {
  const frame = useCurrentFrame();
  const palette = MOOD_PALETTES[mood] || MOOD_PALETTES.hook_excited;
  const shift = (frame * 0.25) % 24;
  return (
    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(168deg, ${palette.bgTint} 0%, ${LIGHT_THEME.baseBg} 44%, #FFFFFF 100%)`, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -24, backgroundImage: "radial-gradient(#CBD5E1 1.3px, transparent 1.3px)", backgroundSize: "24px 24px", backgroundPosition: `${shift}px ${shift}px`, opacity: 0.48 }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 6, background: palette.accent }} />
    </div>
  );
};

export const SceneSpringStage = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: SPRING_CFG });
  const y = interpolate(p, [0, 1], [24, 0]);
  const s = interpolate(p, [0, 1], [0.98, 1]);
  return (
    <div style={{ position: "absolute", top: 80, left: 34, right: 34, bottom: 68, display: "flex", flexDirection: "column", gap: 14, transform: `translateY(${y}px) scale(${s})` }}>
      {children}
    </div>
  );
};

export const TopAndBottomChrome = ({ mood = "hook_excited", sectionTitle, sceneNum, totalScenes, globalFrame, totalFrames, fps = 24 }) => {
  const palette = MOOD_PALETTES[mood] || MOOD_PALETTES.hook_excited;
  const progress = globalFrame / Math.max(1, totalFrames);
  const timeLabel = `${fmtTime(globalFrame / fps)} / ${fmtTime(totalFrames / fps)}`;
  return (
    <>
      <div dir="rtl" style={{ position: "absolute", top: 22, left: 34, right: 34, display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: FONT_AR, zIndex: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: LIGHT_THEME.cardSurface, border: `1.5px solid ${LIGHT_THEME.cardBorder}`, borderRadius: 999, padding: "6px 15px", boxShadow: "0 4px 12px rgba(15, 23, 42, 0.06)" }}>
          <span style={{ width: 10, height: 10, borderRadius: 999, background: palette.accent, display: "inline-block" }} />
          <span style={{ fontSize: 14.5, fontWeight: 700, color: LIGHT_THEME.textPrimary }}>الدرس ٣ · {sectionTitle}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ background: palette.badgeBg, color: palette.accent, borderRadius: 999, padding: "5px 13px", fontSize: 13, fontWeight: 700, border: `1.5px solid ${palette.accent}33` }}>{palette.moodLabel}</div>
          <div dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate", fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700, color: LIGHT_THEME.textSecondary, background: LIGHT_THEME.cardSurface, border: `1.5px solid ${LIGHT_THEME.cardBorder}`, borderRadius: 999, padding: "5px 11px" }}>
            {String(sceneNum).padStart(2, "0")} / {String(totalScenes).padStart(2, "0")}
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 18, left: 34, right: 34, zIndex: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5, fontFamily: FONT_MONO, fontSize: 11.5, color: LIGHT_THEME.textMuted }}>
          <span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate", fontWeight: 700 }}>Python Automation · Lesson 3 · APIs & JSON (Modern Light 4:5)</span>
          <span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate", color: palette.accent, fontWeight: 700 }}>{timeLabel}</span>
        </div>
        <div style={{ height: 7, borderRadius: 999, background: "#E2E8F0", overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${Math.min(100, Math.max(0, progress * 100))}%`, background: palette.accent, borderRadius: 999 }} />
        </div>
      </div>
    </>
  );
};

export const HeroTitle = ({ badge, title, subtitle, accent, badgeBg }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: SPRING_CFG });
  return (
    <div dir="rtl" style={{ textAlign: "right", fontFamily: FONT_AR, transform: `translateY(${interpolate(p, [0, 1], [14, 0])}px)` }}>
      {badge && (
        <div style={{ display: "inline-block", background: badgeBg, color: accent, border: `1.5px solid ${accent}40`, borderRadius: 999, padding: "4px 14px", fontSize: 13.5, fontWeight: 700, marginBottom: 7 }}>
          {badge}
        </div>
      )}
      <h1 style={{ margin: "0 0 5px 0", fontSize: 29, fontWeight: 900, color: LIGHT_THEME.textPrimary, lineHeight: 1.26 }}>{title}</h1>
      {subtitle && <p style={{ margin: 0, fontSize: 15.8, fontWeight: 400, color: LIGHT_THEME.textSecondary, lineHeight: 1.48 }}>{subtitle}</p>}
    </div>
  );
};

export const SurfaceCard = ({ children, borderAccent, bg = LIGHT_THEME.cardSurface, padding = "16px 18px", style = {} }) => (
  <div style={{ background: bg, borderRadius: 18, border: `1.5px solid ${borderAccent || LIGHT_THEME.cardBorder}`, boxShadow: "0 10px 24px -6px rgba(15, 23, 42, 0.08), 0 4px 10px -4px rgba(15, 23, 42, 0.04)", padding, ...style }}>
    {children}
  </div>
);

export const LiveCodePanel = ({ filename, lines, charsPerFrame = 1.6, startFrame = 6, accent = "#059669", activeLine = -1, fontSize = 14 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardP = spring({ frame, fps, config: SPRING_CFG });
  const elapsed = Math.max(0, frame - startFrame);
  let remainingChars = Math.floor(elapsed * charsPerFrame);
  const cursorVisible = Math.floor(frame / 7) % 2 === 0;
  return (
    <div dir="ltr" style={{ background: LIGHT_THEME.codeBg, borderRadius: 18, border: `2px solid ${accent}66`, boxShadow: "0 14px 30px -8px rgba(15, 23, 42, 0.24)", overflow: "hidden", transform: `translateY(${interpolate(cardP, [0, 1], [16, 0])}px)` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 15px", background: LIGHT_THEME.codeHeaderBg, borderBottom: `1px solid ${LIGHT_THEME.codeBorder}` }}>
        <div style={{ display: "flex", gap: 7 }}>
          <span style={{ width: 10, height: 10, borderRadius: 999, background: "#EF4444", display: "inline-block" }} />
          <span style={{ width: 10, height: 10, borderRadius: 999, background: "#F59E0B", display: "inline-block" }} />
          <span style={{ width: 10, height: 10, borderRadius: 999, background: "#10B981", display: "inline-block" }} />
        </div>
        <span style={{ fontFamily: FONT_MONO, fontSize: 12.5, fontWeight: 700, color: "#CBD5E1" }}>{filename}</span>
        <span style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 700, color: accent, background: `${accent}24`, padding: "2px 8px", borderRadius: 6 }}>PYTHON 3</span>
      </div>
      <div style={{ padding: "12px 13px", fontFamily: FONT_MONO, fontSize, lineHeight: 1.62, color: LIGHT_THEME.codeText }}>
        {lines.map((tokens, lineIdx) => {
          const fullLen = tokens.reduce((acc, tk) => acc + tk.t.length, 0);
          const charsForLine = Math.max(0, Math.min(fullLen, remainingChars));
          const isTypingHere = remainingChars > 0 && remainingChars <= fullLen;
          remainingChars = Math.max(0, remainingChars - fullLen - 4);
          const isHighlighted = activeLine === lineIdx || isTypingHere;
          let left = charsForLine;
          return (
            <div key={lineIdx} style={{ display: "flex", alignItems: "flex-start", minHeight: 23, padding: "2px 8px", borderRadius: 8, background: isHighlighted ? `${accent}28` : "transparent", borderLeft: isHighlighted ? `3px solid ${accent}` : "3px solid transparent" }}>
              <span style={{ color: "#64748B", width: 22, fontSize: 12, paddingTop: 2, flexShrink: 0 }}>{lineIdx + 1}</span>
              <div style={{ flex: 1, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                {tokens.map((tk, tIdx) => {
                  if (left <= 0) return null;
                  const slice = tk.t.slice(0, left);
                  left -= slice.length;
                  return <span key={tIdx} style={{ color: tk.c || LIGHT_THEME.codeText, fontWeight: tk.b ? 700 : 500 }}>{slice}</span>;
                })}
                {isTypingHere && cursorVisible && <span style={{ display: "inline-block", width: 8, height: 15, background: accent, marginLeft: 2, verticalAlign: "middle" }} />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const LiveOutputPanel = ({ title, badge = "UTF-8", accent = "#059669", rows, fontSize = 13.2 }) => (
  <div dir="ltr" style={{ background: "#0B1220", borderRadius: 16, border: `1.5px solid ${accent}55`, overflow: "hidden", boxShadow: "0 10px 22px -6px rgba(15, 23, 42, 0.2)" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 14px", background: `${accent}22`, borderBottom: `1px solid ${accent}44`, fontFamily: FONT_MONO, fontSize: 11.8, fontWeight: 700, color: "#E2E8F0" }}>
      <span>{title}</span>
      <span style={{ color: accent }}>{badge}</span>
    </div>
    <div style={{ padding: "11px 14px", fontFamily: FONT_MONO, fontSize, lineHeight: 1.56, color: "#F8FAFC" }}>
      {rows.map((r, i) => (
        <div key={i} style={{ color: r.c || "#F8FAFC", fontWeight: r.b ? 700 : 400, textDecoration: r.strike ? "line-through" : "none", opacity: r.opacity !== undefined ? r.opacity : 1 }}>
          {r.t}
        </div>
      ))}
    </div>
  </div>
);
