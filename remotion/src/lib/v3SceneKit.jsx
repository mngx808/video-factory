import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LIGHT_THEME, FONT_AR, FONT_MONO } from "./tokens";
import {
  AnimatedSticker,
  ConfettiBurst,
} from "./CanvaMotionKit";
import {
  ExplainerSceneShell,
  OrbitalDepthBackdrop,
  ProceduralSfxCue,
  StudioFinishOverlay,
} from "./ExplainerProKit";
import {
  LightCanvas,
  SceneStage,
  UniversalChrome,
  SurfaceCard,
} from "./layouts";
import { InteractiveQuizCard } from "./quiz";
import {
  getBeatState,
  getCueElementState,
  getExitMotion,
} from "./semanticCues";

export const secToFrame = (sec, fps = 30) => Math.max(0, Math.round((sec || 0) * fps));

export const getScene = (scenes, key, fallbackFrom = 0, fallbackDuration = 240) => {
  const cfg = scenes && scenes[key];
  if (cfg && typeof cfg.from === "number" && typeof cfg.duration === "number") {
    return cfg;
  }
  return { from: fallbackFrom, duration: fallbackDuration };
};

export const BeatLayer = ({ state, style = {}, children }) => {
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

export const CalmBadge = ({ label, accent = "#4F46E5", bg = "#EEF2FF", style = {} }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      background: bg,
      color: accent,
      border: `1.5px solid ${accent}44`,
      borderRadius: 999,
      padding: "4px 12px",
      fontFamily: FONT_AR,
      fontSize: 13,
      fontWeight: 700,
      whiteSpace: "nowrap",
      flexShrink: 0,
      ...style,
    }}
  >
    {label}
  </span>
);

export const CueMotionBox = ({ state, style = {}, children }) => {
  const op = state ? state.opacity : 1;
  const ty = state ? state.translateY : 0;
  const sc = state ? state.scale : 1;
  return (
    <div
      style={{
        opacity: op,
        transform: `translateY(${ty.toFixed(2)}px) scale(${sc.toFixed(4)})`,
        transformOrigin: "center center",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const CueCalloutBanner = ({
  state,
  icon = "💡",
  title,
  pill = null,
  accent = "#059669",
  bg = "#ECFDF5",
  style = {},
}) => {
  if (state && !state.isEntered) return null;
  const isActive = Boolean(state && state.isActive);
  return (
    <CueMotionBox state={state} style={style}>
      <SurfaceCard
        borderAccent={isActive ? accent : `${accent}66`}
        bg={bg}
        padding="10px 14px"
        style={{
          direction: "rtl",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 10,
          boxShadow: isActive
            ? `0 12px 24px -6px ${accent}38, 0 0 0 2px ${accent}24`
            : undefined,
        }}
      >
        <div
          dir="rtl"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontFamily: FONT_AR,
            fontSize: 14.2,
            fontWeight: 900,
            color: LIGHT_THEME.textPrimary,
          }}
        >
          {icon && <span>{icon}</span>}
          <span>{title}</span>
        </div>
        {pill && <div>{pill}</div>}
      </SurfaceCard>
    </CueMotionBox>
  );
};

export const V3SceneShell = ({
  mood = "concept_thinking",
  lessonLabel,
  sectionTitle,
  footerLabel,
  sceneNum,
  totalScenes,
  from,
  duration = 240,
  totalFrames = 240,
  fps = 30,
  children,
  audioFile,
  enterSfx = "whoosh_soft",
}) => (
  <ExplainerSceneShell
    mood={mood}
    lessonLabel={lessonLabel}
    sectionTitle={sectionTitle}
    footerLabel={footerLabel}
    sceneNum={sceneNum}
    totalScenes={totalScenes}
    from={from}
    duration={duration}
    totalFrames={totalFrames}
    fps={fps}
    audioFile={audioFile}
    enterSfx={enterSfx}
    cameraSeed={sceneNum}
  >
    {children}
  </ExplainerSceneShell>
);

/**
 * Full-canvas Story Beat modeled after Video 1 Minute-1's Scene01AppsBeat:
 * Header bar (title + sticker) + 2-or-3-column animated sticker cards + bottom strip.
 */
export const RichStoryGridBeat = ({
  frame,
  fps,
  startSec = 0.2,
  endSec = 8.0,
  headerSticker = "sparkles",
  headerTitle = "",
  headerSub = "",
  accent = "#0284C7",
  bg = "#F0F9FF",
  tiles = [],
  footerIcon = "zap",
  footerText = "",
  inline = false,
  center = true,
}) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 18, exitFrames: 9 });
  if (!wrap.visible) return null;

  const cols = tiles.length === 2 ? "1fr 1fr" : tiles.length === 4 ? "1fr 1fr" : "repeat(3, 1fr)";
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  return (
    <BeatLayer
      state={wrap}
      style={{
        ...(inline ? { width: "100%", flex: 1 } : { position: "absolute", inset: 0 }),
        display: "flex",
        flexDirection: "column",
        justifyContent: center ? "center" : "flex-start",
        gap: 10,
        pointerEvents: "none",
      }}
    >
      {headerTitle && (
        <SurfaceCard
          borderAccent={`${accent}44`}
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
          <div style={{ fontFamily: FONT_AR }}>
            <div style={{ fontSize: 15, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{headerTitle}</div>
            {headerSub && (
              <div style={{ fontSize: 12.5, fontWeight: 700, color: LIGHT_THEME.textSecondary, marginTop: 2 }}>
                {headerSub}
              </div>
            )}
          </div>
          <AnimatedSticker
            name={headerSticker}
            size={48}
            delay={wrap.startFrame}
            exitFrame={endF}
            exitDuration={7}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
        </SurfaceCard>
      )}

      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: cols, gap: 9 }}>
        {tiles.map((t, i) => {
          const tSt = getBeatState(frame, fps, t.enterSec !== undefined ? t.enterSec : startSec + i * 0.6, endSec, {
            enterDistance: 14,
            scaleFrom: 0.9,
            exitFrames: 8,
          });
          if (!tSt.visible) return <div key={i} />;
          const col = t.col || accent;
          return (
            <BeatLayer key={i} state={tSt}>
              <SurfaceCard
                borderAccent={`${col}55`}
                bg={t.bg || bg}
                padding="12px 10px"
                style={{
                  direction: "rtl",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  gap: 6,
                  fontFamily: FONT_AR,
                }}
              >
                <AnimatedSticker
                  name={t.sticker}
                  size={48}
                  delay={tSt.startFrame}
                  exitFrame={endF}
                  exitDuration={7}
                  loop
                  entrance="pop"
                />
                <div style={{ fontSize: 13.8, fontWeight: 900, color: LIGHT_THEME.textPrimary, lineHeight: 1.3 }}>
                  {t.title}
                </div>
                {t.sub && (
                  <div style={{ fontSize: 11.8, fontWeight: 700, color: col, lineHeight: 1.35 }}>
                    {t.sub}
                  </div>
                )}
              </SurfaceCard>
            </BeatLayer>
          );
        })}
      </div>

      {footerText && (
        <SurfaceCard
          borderAccent={`${accent}66`}
          bg={bg}
          padding="9px 14px"
          style={{
            direction: "rtl",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          <AnimatedSticker
            name={footerIcon}
            size={30}
            delay={wrap.startFrame}
            exitFrame={endF}
            exitDuration={7}
            loop
            entrance="pop"
            style={{ flexShrink: 0 }}
          />
          <span style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: accent }}>
            {footerText}
          </span>
        </SurfaceCard>
      )}
    </BeatLayer>
  );
};

/**
 * Full-canvas Live Table / Schema Story Beat modeled after Video 1's Students Table.
 */
export const RichMiniTableBeat = ({
  frame,
  fps,
  startSec = 0.2,
  endSec = 10.0,
  title = "جدول البيانات",
  badge = "Live Example",
  accent = "#0284C7",
  sticker = "bar_chart",
  headers = [],
  rows = [],
  activeColIdx = -1,
  activeRowIdx = -1,
  note = "",
  dir = "rtl",
  inline = false,
}) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 16, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);
  const cols = `repeat(${Math.max(1, headers.length)}, 1fr)`;

  return (
    <BeatLayer
      state={wrap}
      style={{
        ...(inline ? { width: "100%", flex: 1 } : { position: "absolute", inset: 0 }),
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 9,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent={`${accent}66`}
        bg="#FFFFFF"
        padding="13px 15px"
        style={{
          direction: "rtl",
          display: "flex",
          flexDirection: "column",
          gap: 9,
          boxShadow: `0 10px 24px -8px ${accent}28`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <AnimatedSticker
              name={sticker}
              size={38}
              delay={wrap.startFrame}
              exitFrame={endF}
              exitDuration={7}
              loop
              entrance="pop"
              style={{ flexShrink: 0 }}
            />
            <span style={{ fontFamily: FONT_AR, fontSize: 14.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
              {title}
            </span>
          </div>
          <CalmBadge label={badge} accent={accent} bg={`${accent}14`} />
        </div>

        <div dir={dir} style={{ display: "grid", gridTemplateColumns: cols, gap: 6, fontFamily: FONT_AR }}>
          {headers.map((h, ci) => {
            const isColActive = activeColIdx === ci;
            return (
              <div
                key={ci}
                style={{
                  background: isColActive ? accent : `${accent}16`,
                  color: isColActive ? "#FFFFFF" : accent,
                  border: `1.5px solid ${accent}44`,
                  borderRadius: 9,
                  padding: "6px 8px",
                  textAlign: "center",
                  fontSize: 12.2,
                  fontWeight: 900,
                }}
              >
                {h}
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          {rows.map((r, ri) => {
            const rSt = getBeatState(
              frame,
              fps,
              r.enterSec !== undefined ? r.enterSec : startSec + ri * 0.5,
              endSec,
              { enterDistance: 10, exitFrames: 8 }
            );
            if (!rSt.visible) return null;
            const isRowActive = activeRowIdx === ri;
            const rowAccent = r.accent || accent;
            return (
              <BeatLayer key={ri} state={rSt}>
                <div dir={dir} style={{ display: "grid", gridTemplateColumns: cols, gap: 6, fontFamily: FONT_AR }}>
                  {r.cells.map((cell, ci) => {
                    const hi = isRowActive || activeColIdx === ci;
                    return (
                      <div
                        key={ci}
                        style={{
                          background: r.bg || (hi ? `${rowAccent}14` : "#F8FAFC"),
                          border: `1.5px solid ${hi ? rowAccent : "#CBD5E1"}`,
                          color: r.textColor || LIGHT_THEME.textPrimary,
                          borderRadius: 8,
                          padding: "6px 8px",
                          textAlign: "center",
                          fontSize: 12,
                          fontWeight: hi ? 900 : 700,
                        }}
                      >
                        {cell}
                      </div>
                    );
                  })}
                </div>
              </BeatLayer>
            );
          })}
        </div>

        {note && (
          <div
            style={{
              background: `${accent}10`,
              border: `1.5px dashed ${accent}55`,
              borderRadius: 10,
              padding: "7px 10px",
              fontFamily: FONT_AR,
              fontSize: 12.8,
              fontWeight: 800,
              color: LIGHT_THEME.textPrimary,
              textAlign: "center",
            }}
          >
            {note}
          </div>
        )}
      </SurfaceCard>
    </BeatLayer>
  );
};

/**
 * Full-canvas Horizontal Step Flow Story Beat (step pipeline + stickers + note).
 */
export const RichStepFlowBeat = ({
  frame,
  fps,
  startSec = 0.2,
  endSec = 10.0,
  title = "",
  accent = "#4F46E5",
  bg = "#EEF2FF",
  steps = [],
  activeStepIdx = -1,
  bottomNote = "",
  bottomSticker = "sparkles",
  inline = false,
}) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 16, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  return (
    <BeatLayer
      state={wrap}
      style={{
        ...(inline ? { width: "100%", flex: 1 } : { position: "absolute", inset: 0 }),
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 10,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard borderAccent={`${accent}55`} bg="#FFFFFF" padding="14px 14px" style={{ direction: "rtl", display: "flex", flexDirection: "column", gap: 11 }}>
        {title && (
          <div style={{ fontFamily: FONT_AR, fontSize: 14.5, fontWeight: 900, color: accent, textAlign: "center" }}>
            {title}
          </div>
        )}
        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: `repeat(${Math.max(1, steps.length)}, 1fr)`, gap: 8 }}>
          {steps.map((s, idx) => {
            const st = getBeatState(frame, fps, s.enterSec !== undefined ? s.enterSec : startSec + idx * 0.4, endSec, {
              enterDistance: 12,
              exitFrames: 8,
            });
            if (!st.visible) return <div key={idx} />;
            const col = s.col || accent;
            const isHi = activeStepIdx === idx || (s.activeFrom !== undefined && frame >= s.activeFrom * fps && (s.activeTo === undefined || frame <= s.activeTo * fps));
            return (
              <BeatLayer key={idx} state={st}>
                <SurfaceCard
                  borderAccent={isHi ? col : `${col}55`}
                  bg={isHi ? `${col}2A` : (s.bg || `${col}1F`)}
                  padding="11px 8px"
                  style={{
                    direction: "rtl",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    gap: 6,
                    fontFamily: FONT_AR,
                    boxShadow: isHi ? `0 10px 20px -6px ${col}35, 0 0 0 2px ${col}24` : undefined,
                  }}
                >
                  <AnimatedSticker
                    name={s.sticker}
                    size={42}
                    delay={st.startFrame}
                    exitFrame={endF}
                    exitDuration={7}
                    loop
                    entrance="pop"
                  />
                  <div style={{ fontSize: 13.2, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{s.title}</div>
                  {s.sub && <div style={{ fontSize: 11.5, fontWeight: 700, color: col }}>{s.sub}</div>}
                </SurfaceCard>
              </BeatLayer>
            );
          })}
        </div>

        {bottomNote && (
          <div
            style={{
              background: bg,
              border: `1.5px solid ${accent}44`,
              borderRadius: 11,
              padding: "8px 12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <AnimatedSticker name={bottomSticker} size={28} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
            <span style={{ fontFamily: FONT_AR, fontSize: 13, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
              {bottomNote}
            </span>
          </div>
        )}
      </SurfaceCard>
    </BeatLayer>
  );
};

/**
 * Full-canvas 2-Column Visual Comparison Beat.
 */
export const RichCompareDemoBeat = ({
  frame,
  fps,
  startSec = 0.2,
  endSec = 10.0,
  left,
  right,
  bottomNote = "",
  bottomAccent = "#0284C7",
  bottomSticker = "balance_scale",
  inline = false,
}) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 16, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  return (
    <BeatLayer
      state={wrap}
      style={{
        ...(inline ? { width: "100%", flex: 1 } : { position: "absolute", inset: 0 }),
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 10,
        pointerEvents: "none",
      }}
    >
      <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {[left, right].map((side, i) => (
          <SurfaceCard
            key={i}
            borderAccent={`${side.accent}66`}
            bg={side.bg || "#FFFFFF"}
            padding="13px 12px"
            style={{
              direction: "rtl",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 7,
              fontFamily: FONT_AR,
            }}
          >
            <AnimatedSticker name={side.sticker} size={46} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
            <div style={{ fontSize: 14.5, fontWeight: 900, color: side.accent }}>{side.title}</div>
            <div style={{ fontSize: 12.6, fontWeight: 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.45 }}>{side.body}</div>
          </SurfaceCard>
        ))}
      </div>

      {bottomNote && (
        <SurfaceCard
          borderAccent={`${bottomAccent}55`}
          bg="#FFFFFF"
          padding="8px 14px"
          style={{
            direction: "rtl",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          <AnimatedSticker name={bottomSticker} size={28} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          <span style={{ fontFamily: FONT_AR, fontSize: 13, fontWeight: 900, color: bottomAccent }}>{bottomNote}</span>
        </SurfaceCard>
      )}
    </BeatLayer>
  );
};

/**
 * Empty grid-cell filler panel with sticker + progressive pill badges.
 */
export const RichSidePanelBeat = ({
  frame,
  fps,
  startSec,
  endSec,
  sticker = "lightbulb",
  secondSticker = null,
  title = "",
  accent = "#4F46E5",
  bg = "#FFFFFF",
  pills = [],
}) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 16, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  return (
    <BeatLayer state={wrap} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <SurfaceCard
        borderAccent={`${accent}55`}
        bg={bg}
        padding="7px 9px"
        style={{
          direction: "rtl",
          height: "100%",
          boxSizing: "border-box",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <AnimatedSticker name={sticker} size={30} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          {secondSticker && (
            <AnimatedSticker name={secondSticker} size={26} delay={wrap.startFrame + 4} exitFrame={endF} exitDuration={7} loop entrance="pop" />
          )}
        </div>
        {title && <div style={{ fontFamily: FONT_AR, fontSize: 12.2, fontWeight: 900, color: accent }}>{title}</div>}
        <div style={{ display: "flex", flexDirection: "column", gap: 3.5, width: "100%" }}>
          {pills.map((p, i) => {
            const pSt = getBeatState(frame, fps, p.enterSec !== undefined ? p.enterSec : startSec + i * 0.4, endSec, {
              enterDistance: 8,
              exitFrames: 7,
            });
            if (!pSt.visible) return null;
            const pc = p.col || accent;
            return (
              <BeatLayer key={i} state={pSt}>
                <div
                  style={{
                    background: p.bg || `${pc}12`,
                    border: `1.5px solid ${pc}44`,
                    color: pc,
                    borderRadius: 9,
                    padding: "3.5px 7px",
                    fontFamily: FONT_AR,
                    fontSize: 11.0,
                    fontWeight: 900,
                    lineHeight: 1.25,
                  }}
                >
                  {p.label}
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
 * Full-canvas Live Code + Console Result Story Beat for SQL & Programming videos.
 */
export const RichCodeVisualBeat = ({
  frame,
  fps,
  startSec = 0.2,
  endSec = 10.0,
  title = "مثال تطبيقي مباشر",
  codeText = "",
  outputTitle = "النتيجة المتوقعة",
  outputText = "",
  sticker = "laptop",
  accent = "#059669",
  inline = false,
}) => {
  const wrap = getBeatState(frame, fps, startSec, endSec, { enterDistance: 16, exitFrames: 9 });
  if (!wrap.visible) return null;
  const endF = Math.max(wrap.startFrame + 8, wrap.endFrame - 6);

  return (
    <BeatLayer
      state={wrap}
      style={{
        ...(inline ? { width: "100%", flex: 1 } : { position: "absolute", inset: 0 }),
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 9,
        pointerEvents: "none",
      }}
    >
      <SurfaceCard
        borderAccent={`${accent}55`}
        bg="#0F172A"
        padding="13px 15px"
        style={{
          direction: "ltr",
          display: "flex",
          flexDirection: "column",
          gap: 8,
          boxShadow: `0 12px 26px -8px rgba(15,23,42,0.28)`,
        }}
      >
        <div dir="rtl" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 900, color: "#34D399" }}>{title}</span>
          <AnimatedSticker name={sticker} size={34} delay={wrap.startFrame} exitFrame={endF} exitDuration={7} loop entrance="pop" />
        </div>
        <pre
          dir="ltr"
          style={{
            margin: 0,
            fontFamily: FONT_MONO,
            fontSize: 13,
            lineHeight: 1.55,
            color: "#F8FAFC",
            whiteSpace: "pre-wrap",
            background: "#1E293B",
            padding: "9px 11px",
            borderRadius: 10,
            border: "1px solid #334155",
          }}
        >
          {codeText}
        </pre>
        {outputText && (
          <div
            dir="rtl"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              background: `${accent}24`,
              border: `1px solid ${accent}66`,
              borderRadius: 9,
              padding: "6px 10px",
              fontFamily: FONT_AR,
              fontSize: 12.5,
              fontWeight: 800,
              color: "#ECFDF5",
            }}
          >
            <span>✓ {outputTitle}: {outputText}</span>
          </div>
        )}
      </SurfaceCard>
    </BeatLayer>
  );
};

export const V3QuizQuestionWrapper = ({
  item,
  qFrames,
  cdFrames,
  dur,
  globalStart,
  totalFrames = 240,
  fps = 30,
  totalQuestions = 14,
  lessonLabel,
  footerLabel,
  totalScenes = 15,
  sceneNum = 15,
  countdownSec = 4,
}) => {
  const frame = useCurrentFrame();
  const revealFrame = qFrames + cdFrames;
  const totalDur = dur || qFrames + cdFrames + 144;
  const exit = getExitMotion(frame, totalDur, { exitFrames: 8, leadEnd: 1, slideY: -10, scaleTo: 0.97 });

  return (
    <AbsoluteFill>
      <LightCanvas mood="quiz_challenge" />
      <OrbitalDepthBackdrop accent="#7C3AED" secondary="#10B981" />
      <UniversalChrome
        mood="quiz_challenge"
        lessonLabel={lessonLabel}
        sectionTitle={`بنك الأسئلة · سؤال ${item.id} من ${totalQuestions}`}
        footerLabel={footerLabel}
        sceneNum={sceneNum}
        totalScenes={totalScenes}
        globalFrame={globalStart + frame}
        totalFrames={totalFrames}
        fps={fps}
      />
      <SceneStage
        gap={10}
        style={{
          opacity: exit.opacity,
          transform: `translateY(${exit.translateY.toFixed(2)}px) scale(${exit.scale.toFixed(4)})`,
        }}
      >
        <InteractiveQuizCard
          questionIndex={item.id}
          totalQuestions={totalQuestions}
          question={item.q}
          options={item.opts}
          correctIdx={item.correct}
          takeaway={item.takeaway}
          qFrames={qFrames}
          cdFrames={cdFrames}
          countdownSec={countdownSec}
        />
        <div
          dir="rtl"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            minHeight: 46,
            marginTop: 2,
            fontFamily: FONT_AR,
          }}
        >
          {frame < revealFrame ? (
            <>
              <AnimatedSticker
                name="thinking"
                size={38}
                delay={4}
                exitFrame={Math.max(12, revealFrame - 6)}
                exitDuration={6}
                entrance="pop"
              />
              <span style={{ fontSize: 13.5, fontWeight: 700, color: "#6D28D9" }}>
                فكّر سريعاً واختر إجابتك قبل انتهاء العدّاد
              </span>
            </>
          ) : (
            <div style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 10 }}>
              <div style={{ position: "relative", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", pointerEvents: "none" }}>
                  <ConfettiBurst triggerFrame={revealFrame} durationFrames={30} spread={95} seed={(Number(item.id) || 1) * 17 + 7} />
                </div>
                <AnimatedSticker
                  name="check_mark"
                  size={40}
                  delay={revealFrame}
                  exitFrame={Math.max(revealFrame + 12, totalDur - 10)}
                  exitDuration={8}
                  entrance="pop"
                />
              </div>
              <span style={{ fontSize: 14, fontWeight: 900, color: "#047857" }}>
                أحسنت! ثبّت القاعدة في ذهنك
              </span>
            </div>
          )}
        </div>
      </SceneStage>
      <ProceduralSfxCue name="pop" at={revealFrame} leadFrames={2} volume={0.15} />
      <StudioFinishOverlay />
    </AbsoluteFill>
  );
};

export const V3QuizIntroWrapper = ({
  introFrames,
  quizFrom,
  totalFrames = 240,
  fps: fpsProp,
  lessonLabel,
  footerLabel,
  totalScenes = 15,
  sceneNum = 15,
  sectionTitle = "بنك الأسئلة التفاعلي",
  badge = "بنك الأسئلة التفاعلي",
  title = "أسئلة متدرجة مع عدّاد 4 ثوانٍ",
  subtitle = "اختبر فهمك واستعد للامتحان",
  cues,
  categories = [
    { key: "catTrueFalse", icon: "check_mark", title: "صح أم خطأ", sub: "أسئلة سريعة", col: "#059669", bg: "#ECFDF5" },
    { key: "catMcq", icon: "target", title: "اختيار من متعدد", sub: "أسئلة مفاهيمية", col: "#7C3AED", bg: "#F5F3FF" },
    { key: "catPractical", icon: "pencil", title: "تطبيق عملي", sub: "تحليل وأمثلة", col: "#0284C7", bg: "#F0F9FF" },
  ],
  badgeLabel = "🎯 اختبر فهمك خطوة بخطوة",
  timerLabel = "مع كل سؤال عدّاد 4 ثوانٍ لتختار إجابتك قبل كشف الحل",
  readyLabel = "🚀 استعد... لنبدأ بالسؤال الأول الآن!",
}) => {
  const frame = useCurrentFrame();
  const cfg = useVideoConfig();
  const fps = fpsProp || cfg.fps || 30;
  const headerState = getCueElementState(
    frame,
    fps,
    introFrames,
    { enterSec: 0, highlights: [] },
    { distance: 16, exitFrames: 10 }
  );
  const exit = getExitMotion(frame, introFrames, { exitFrames: 10, leadEnd: 1, slideY: -16, scaleTo: 0.95 });
  const endSec = introFrames / fps - 0.1;

  const badgeEnter = (cues && cues.countBadge && cues.countBadge.enterSec) ?? 2.0;
  const timerEnter = (cues && cues.timerBanner && cues.timerBanner.enterSec) ?? 8.0;
  const readyEnter = (cues && cues.readyCta && cues.readyCta.enterSec) ?? Math.max(timerEnter + 2.0, endSec - 3.0);

  const badgeSt = getBeatState(frame, fps, badgeEnter, endSec, { enterDistance: 14, exitFrames: 8 });
  const timerSt = getBeatState(frame, fps, timerEnter, endSec, { enterDistance: 14, exitFrames: 8 });
  const readySt = getBeatState(frame, fps, readyEnter, endSec, { enterDistance: 12, exitFrames: 6 });
  const firstCatEnter = (cues && cues[categories[0].key] && cues[categories[0].key].enterSec) ?? 4.0;

  return (
    <AbsoluteFill>
      <LightCanvas mood="quiz_challenge" />
      <OrbitalDepthBackdrop accent="#7C3AED" secondary="#F59E0B" />
      <ProceduralSfxCue name="shimmer" at={0} leadFrames={0} volume={0.16} />
      <ProceduralSfxCue name="pop" at={secToFrame(badgeEnter, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="tick" at={secToFrame(firstCatEnter, fps)} leadFrames={2} volume={0.14} />
      <ProceduralSfxCue name="bubble" at={secToFrame(timerEnter, fps)} leadFrames={2} volume={0.15} />
      <ProceduralSfxCue name="chime" at={secToFrame(readyEnter, fps)} leadFrames={2} volume={0.16} />
      <UniversalChrome
        mood="quiz_challenge"
        lessonLabel={lessonLabel}
        sectionTitle={sectionTitle}
        footerLabel={footerLabel}
        sceneNum={sceneNum}
        totalScenes={totalScenes}
        globalFrame={quizFrom + frame}
        totalFrames={totalFrames}
        fps={fps}
      />
      <SceneStage gap={16} style={{ justifyContent: "center" }}>
        <CueMotionBox state={headerState}>
          <div
            dir="rtl"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 10,
              fontFamily: FONT_AR,
            }}
          >
            <AnimatedSticker
              name="target"
              size={56}
              delay={6}
              exitFrame={Math.max(20, introFrames - 12)}
              exitDuration={10}
              loop
              entrance="pop"
            />
            <span
              style={{
                background: "#EDE9FE",
                color: "#6D28D9",
                border: "1.5px solid #7C3AED44",
                borderRadius: 999,
                padding: "4px 16px",
                fontSize: 14,
                fontWeight: 900,
              }}
            >
              {badge}
            </span>
            <div style={{ fontSize: 30, fontWeight: 900, color: LIGHT_THEME.textPrimary, lineHeight: 1.3 }}>
              {title}
            </div>
            <div style={{ fontSize: 15.5, fontWeight: 700, color: LIGHT_THEME.textSecondary, lineHeight: 1.5 }}>
              {subtitle}
            </div>
          </div>
        </CueMotionBox>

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
                {badgeLabel}
              </div>
            </BeatLayer>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 9 }}>
            {categories.map((c, idx) => {
              const catEnter = (cues && cues[c.key] && cues[c.key].enterSec) ?? firstCatEnter + idx * 1.2;
              const cSt = getBeatState(frame, fps, catEnter, endSec, { enterDistance: 16, exitFrames: 8 });
              if (!cSt.visible) return <div key={c.key || idx} />;
              return (
                <BeatLayer key={c.key || idx} state={cSt}>
                  <SurfaceCard
                    borderAccent={c.col}
                    bg={c.bg}
                    padding="11px 8px"
                    style={{
                      direction: "rtl",
                      textAlign: "center",
                      fontFamily: FONT_AR,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <AnimatedSticker name={c.icon} size={44} delay={cSt.startFrame} exitFrame={introFrames - 10} exitDuration={8} loop entrance="pop" />
                    <div style={{ fontSize: 13.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{c.title}</div>
                    <div style={{ fontSize: 11.5, fontWeight: 700, color: c.col }}>{c.sub}</div>
                  </SurfaceCard>
                </BeatLayer>
              );
            })}
          </div>

          {timerSt.visible && (
            <BeatLayer state={timerSt}>
              <SurfaceCard borderAccent="#D97706" bg="#FFFBEB" padding="9px 14px" style={{ direction: "rtl", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                <AnimatedSticker name="alarm_clock" size={38} delay={timerSt.startFrame} exitFrame={introFrames - 10} exitDuration={8} loop entrance="pop" />
                <span style={{ fontFamily: FONT_AR, fontSize: 14, fontWeight: 900, color: "#92400E" }}>
                  {readySt.visible ? readyLabel : timerLabel}
                </span>
              </SurfaceCard>
            </BeatLayer>
          )}
        </div>
      </SceneStage>
      <StudioFinishOverlay />
    </AbsoluteFill>
  );
};
