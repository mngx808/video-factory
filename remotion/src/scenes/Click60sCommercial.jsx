import React from "react";
import {
  AbsoluteFill,
  Audio,
  Loop,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { MusicBed, SfxCue } from "../lib/AudioKit";
import timings from "../timings.json";
import cues from "../cues/click_60s_commercial_full_cues.json";

const FONT_AR = '"CairoLocal", "Cairo", sans-serif';
const T = 10;

const FALLBACK_TIMINGS = {
  fps: 30,
  width: 720,
  height: 1280,
  totalFrames: 1290,
  totalDurationSec: 43.0,
  transitionFrames: T,
  scenes: {
    scene1: { from: 0, duration: 201 },
    scene2: { from: 201, duration: 203 },
    scene3: { from: 404, duration: 263 },
    scene4: { from: 667, duration: 196 },
    scene5: { from: 863, duration: 260 },
    scene6: { from: 1123, duration: 217 },
  },
};

const getActiveTimings = () =>
  timings &&
  timings.fps === 30 &&
  timings.scenes &&
  timings.scenes.scene6 &&
  !timings.scenes.scene7
    ? timings
    : FALLBACK_TIMINGS;

const SCENE_META = {
  scene1: {
    videoFile: "ads/click/scene_01_problem.mp4",
    audioFile: "audio/scene1.wav",
    playbackRate: 1.1657,
    effectiveFrames: 206,
    needsLoop: false,
    audioDurationSec: 6.227,
  },
  scene2: {
    videoFile: "ads/click/scene_02_software.mp4",
    audioFile: "audio/scene2.wav",
    playbackRate: 1.1545,
    effectiveFrames: 208,
    needsLoop: false,
    audioDurationSec: 6.284,
  },
  scene3: {
    videoFile: "ads/click/scene_03_upgrade.mp4",
    audioFile: "audio/scene3.wav",
    playbackRate: 0.897,
    effectiveFrames: 268,
    needsLoop: false,
    audioDurationSec: 8.315,
  },
  scene4: {
    videoFile: "ads/click/scene_04_store.mp4",
    audioFile: "audio/scene4.wav",
    playbackRate: 1.1945,
    effectiveFrames: 202,
    needsLoop: false,
    audioDurationSec: 6.079,
  },
  scene5: {
    videoFile: "ads/click/scene_05_gaming.mp4",
    audioFile: "audio/scene5.wav",
    playbackRate: 0.9071,
    effectiveFrames: 266,
    needsLoop: false,
    audioDurationSec: 8.188,
  },
  scene6: {
    videoFile: "ads/click/scene_06_outro.mp4",
    audioFile: "audio/scene6.wav",
    playbackRate: 1.082,
    effectiveFrames: 223,
    needsLoop: false,
    audioDurationSec: 6.775,
  },
};

const getSceneDur = (active, id) => {
  const s = active.scenes && active.scenes[id];
  return s && typeof s.duration === "number"
    ? s.duration
    : FALLBACK_TIMINGS.scenes[id].duration;
};

const getSceneMeta = (id) => {
  const cue = cues && cues.scenes && cues.scenes[id];
  const base = SCENE_META[id];
  return {
    videoFile: (cue && cue.videoFile) || base.videoFile,
    audioFile: base.audioFile,
    playbackRate: (cue && cue.playbackRate) || base.playbackRate,
    effectiveFrames: (cue && cue.effectiveVideoFrames) || base.effectiveFrames,
    needsLoop: cue ? Boolean(cue.needsLoop) : base.needsLoop,
    loopFrames: cue && cue.loopFrames ? cue.loopFrames : base.effectiveFrames - 2,
    audioDurationSec: (cue && cue.audioDurationSec) || base.audioDurationSec,
  };
};

const clamp01 = (v) => Math.max(0, Math.min(1, v));

const sceneExitFade = (frame, duration, exitFrames = 9) => {
  const start = Math.max(10, duration - exitFrames);
  const p = interpolate(frame, [start, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return {
    opacity: 1 - p,
    translateY: -12 * p,
  };
};

const Ltr = ({ children, color }) => (
  <span
    dir="ltr"
    style={{
      display: "inline-block",
      unicodeBidi: "isolate",
      fontVariantNumeric: "tabular-nums",
      color,
    }}
  >
    {children}
  </span>
);

const DarkGlassCard = ({ children, borderColor = "rgba(255,255,255,0.22)", style }) => (
  <div
    style={{
      position: "relative",
      background: "linear-gradient(145deg, rgba(9,15,30,0.92) 0%, rgba(15,23,42,0.84) 100%)",
      border: `1.5px solid ${borderColor}`,
      borderRadius: 18,
      boxShadow: "0 12px 30px rgba(0,0,0,0.42)",
      overflow: "hidden",
      ...style,
    }}
  >
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 14,
        right: 14,
        height: 1,
        background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.38), rgba(255,255,255,0))",
        pointerEvents: "none",
      }}
    />
    {children}
  </div>
);

const SceneVideoLayer = ({ id, duration }) => {
  const meta = getSceneMeta(id);
  const shouldLoop = meta.needsLoop || duration > meta.effectiveFrames - 2;
  const videoEl = (
    <OffthreadVideo
      src={staticFile(meta.videoFile)}
      muted
      volume={0}
      playbackRate={meta.playbackRate}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#050811" }}>
      {shouldLoop ? (
        <Loop durationInFrames={Math.max(1, meta.loopFrames)}>{videoEl}</Loop>
      ) : (
        videoEl
      )}
    </AbsoluteFill>
  );
};

/* =========================================================================
 * Custom Commercial Transitions (Zero blur, Zero black flashes)
 * ========================================================================= */
const ZoomPunchComponent = ({ children, presentationDirection, presentationProgress }) => {
  const entering = presentationDirection === "entering";
  const scale = entering
    ? interpolate(presentationProgress, [0, 1], [1.14, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : interpolate(presentationProgress, [0, 1], [1, 0.94], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const opacity = entering
    ? interpolate(presentationProgress, [0, 0.65, 1], [0, 1, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const flash = entering
    ? interpolate(presentationProgress, [0, 0.25, 0.85, 1], [0, 0.32, 0, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          opacity,
          transform: `scale(${scale})`,
          transformOrigin: "center center",
        }}
      >
        {children}
      </AbsoluteFill>
      {flash > 0.005 && (
        <AbsoluteFill
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(34,211,238,0.65) 100%)",
            opacity: flash,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

const WhipFlashComponent = ({ children, presentationDirection, presentationProgress }) => {
  const entering = presentationDirection === "entering";
  const shiftX = entering
    ? interpolate(presentationProgress, [0, 1], [180, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : interpolate(presentationProgress, [0, 1], [0, -140], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const opacity = entering
    ? interpolate(presentationProgress, [0, 0.5, 1], [0, 1, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const sweepX = interpolate(presentationProgress, [0, 1], [-860, 860], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sweepOpacity = entering
    ? interpolate(presentationProgress, [0, 0.35, 0.85, 1], [0, 0.55, 0.12, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity, transform: `translate3d(${shiftX}px, 0, 0)` }}>
        {children}
      </AbsoluteFill>
      {sweepOpacity > 0.005 && (
        <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              top: -80,
              bottom: -80,
              left: 0,
              width: 260,
              transform: `translate3d(${sweepX}px, 0, 0) skewX(-18deg)`,
              background:
                "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.85) 50%, rgba(34,211,238,0.45) 75%, rgba(34,211,238,0) 100%)",
              opacity: sweepOpacity,
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

const KineticScaleComponent = ({ children, presentationDirection, presentationProgress }) => {
  const entering = presentationDirection === "entering";
  const scale = entering
    ? interpolate(presentationProgress, [0, 1], [0.88, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const translateY = entering
    ? interpolate(presentationProgress, [0, 1], [70, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : interpolate(presentationProgress, [0, 1], [0, -36], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const opacity = entering
    ? interpolate(presentationProgress, [0, 0.55, 1], [0, 1, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          opacity,
          transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
          transformOrigin: "center center",
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const zoomPunchPresentation = { component: ZoomPunchComponent, props: {} };
const whipFlashPresentation = { component: WhipFlashComponent, props: {} };
const kineticScalePresentation = { component: KineticScaleComponent, props: {} };

/* =========================================================================
 * SCENE 1 — Problem Hook -> Click Flash Payoff
 * Safe zone: top 38..255px (cap starts y=295px right, hoodie logo y=740px)
 * ========================================================================= */
const GlitchBars = ({ frame }) => {
  if (frame >= 107) return null;
  const inBurst =
    (frame >= 4 && frame <= 14) ||
    (frame >= 42 && frame <= 50) ||
    (frame >= 82 && frame <= 90);
  if (!inBurst) return null;
  const step = Math.floor(frame / 2) % 3;
  const dx = step === 0 ? -10 : step === 1 ? 12 : -5;
  const y1 = step === 0 ? 74 : step === 1 ? 132 : 98;
  const y2 = step === 0 ? 186 : step === 1 ? 66 : 164;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 18 }}>
      <div
        style={{
          position: "absolute",
          top: y1,
          left: 0,
          right: 0,
          height: 7,
          transform: `translate3d(${dx}px, 0, 0)`,
          background: "rgba(34,211,238,0.42)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: y2,
          left: 0,
          right: 0,
          height: 5,
          transform: `translate3d(${-dx}px, 0, 0)`,
          background: "rgba(239,68,68,0.46)",
        }}
      />
    </AbsoluteFill>
  );
};

const Scene1Overlay = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = sceneExitFade(frame, duration);
  const swapFrame = 107;

  const p1 = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });
  const p1Scale = interpolate(p1, [0, 1], [0.76, 1]);
  const p1OpIn = clamp01(p1 * 1.6);
  const p1Out = interpolate(frame, [swapFrame - 8, swapFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const jitterX =
    frame >= 4 && frame <= 14
      ? interpolate(frame, [4, 7, 10, 14], [0, -6, 6, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : frame >= 42 && frame <= 48
        ? interpolate(frame, [42, 44, 46, 48], [0, 5, -5, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 0;

  const p2 =
    frame >= swapFrame
      ? spring({
          frame: frame - swapFrame,
          fps,
          config: { damping: 13, stiffness: 230, mass: 0.65 },
        })
      : 0;
  const p2Scale = interpolate(p2, [0, 1], [0.74, 1]);
  const p2Op = frame >= swapFrame ? clamp01(p2 * 1.8) : 0;

  const flashOp =
    frame >= swapFrame && frame <= swapFrame + 12
      ? interpolate(frame, [swapFrame, swapFrame + 2, swapFrame + 12], [0.55, 0.42, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill dir="rtl" lang="ar" style={{ fontFamily: FONT_AR, pointerEvents: "none" }}>
      <GlitchBars frame={frame} />
      {flashOp > 0.005 && (
        <AbsoluteFill
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(34,211,238,0.85) 100%)",
            opacity: flashOp,
            zIndex: 25,
          }}
        />
      )}

      <div
        style={{
          position: "absolute",
          top: 40,
          left: 28,
          right: 28,
          zIndex: 30,
          opacity: exit.opacity,
          transform: `translate3d(0, ${exit.translateY}px, 0)`,
        }}
      >
        {frame < swapFrame && (
          <div
            style={{
              opacity: p1OpIn * (1 - p1Out),
              transform: `translate3d(${jitterX}px, ${-16 * p1Out}px, 0) scale(${p1Scale})`,
              transformOrigin: "center top",
            }}
          >
            <DarkGlassCard borderColor="#EF4444" style={{ padding: "18px 22px", textAlign: "center" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "4px 14px", borderRadius: 999, background: "rgba(239,68,68,0.22)", border: "1px solid rgba(248,113,113,0.65)", marginBottom: 10 }}>
                <span style={{ width: 9, height: 9, borderRadius: 99, background: "#EF4444", display: "inline-block" }} />
                <span style={{ fontSize: 16, fontWeight: 700, color: "#FCA5A5" }}>تحذير النظام</span>
              </div>
              <div style={{ fontSize: 44, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.18, textShadow: "0 4px 16px rgba(0,0,0,0.45)" }}>
                جهازك بيهنّج؟
              </div>
              <div style={{ fontSize: 19, fontWeight: 700, color: "#FDE68A", marginTop: 6, lineHeight: 1.35 }}>
                الشاشة الزرقاء بتظهرلك في أهم لحظة؟
              </div>
            </DarkGlassCard>
          </div>
        )}

        {frame >= swapFrame && (
          <div
            style={{
              opacity: p2Op,
              transform: `scale(${p2Scale})`,
              transformOrigin: "center top",
            }}
          >
            <DarkGlassCard
              borderColor="#10B981"
              style={{
                padding: "20px 24px",
                textAlign: "center",
                background: "linear-gradient(145deg, rgba(6,38,44,0.93) 0%, rgba(15,23,42,0.88) 100%)",
                boxShadow: "0 14px 36px rgba(16,185,129,0.28)",
              }}
            >
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "4px 14px", borderRadius: 999, background: "rgba(16,185,129,0.20)", border: "1px solid rgba(52,211,153,0.7)", marginBottom: 10 }}>
                <span style={{ width: 9, height: 9, borderRadius: 99, background: "#10B981", display: "inline-block" }} />
                <span style={{ fontSize: 16, fontWeight: 700, color: "#6EE7B7" }}>بنوقّف كل ده فوراً</span>
              </div>
              <div style={{ fontSize: 44, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.18, textShadow: "0 4px 18px rgba(0,0,0,0.45)" }}>
                الحل في كليك ⚡
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#67E8F9", marginTop: 6 }}>
                بكليك واحد جهازك يرجع زي الجديد
              </div>
            </DarkGlassCard>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* =========================================================================
 * SCENE 2 — Software Repair & Sequential SVG Check Chips
 * Safe zone: top 38..290px (cap starts y=320px, green holograms y=500px+)
 * ========================================================================= */
const StatusChip = ({ enterFrame, label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame) return null;

  const local = frame - enterFrame;
  const p = spring({
    frame: local,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.65 },
  });
  const scale = interpolate(p, [0, 1], [0.72, 1]);
  const opacity = clamp01(p * 1.7);
  const drawOffset = interpolate(local, [0, 14], [24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringScale = interpolate(local, [0, 20], [0.8, 1.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringOpacity = interpolate(local, [0, 6, 20], [0.75, 0.45, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: "center center",
        display: "inline-flex",
        alignItems: "center",
        gap: 9,
        padding: "10px 18px",
        borderRadius: 14,
        background: "linear-gradient(135deg, rgba(6,40,38,0.94) 0%, rgba(15,23,42,0.88) 100%)",
        border: "1.5px solid #10B981",
        boxShadow: "0 8px 20px rgba(16,185,129,0.22)",
        color: "#FFFFFF",
        fontFamily: FONT_AR,
        fontWeight: 800,
        fontSize: 21,
        lineHeight: 1.2,
      }}
    >
      <div style={{ position: "relative", width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {ringOpacity > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: "2px solid #34D399",
              transform: `scale(${ringScale})`,
              opacity: ringOpacity,
              pointerEvents: "none",
            }}
          />
        )}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10.5" fill="rgba(16,185,129,0.22)" stroke="#34D399" strokeWidth="1.6" />
          <path
            d="M7 12.5 L10.3 15.8 L17.2 8.8"
            stroke="#6EE7B7"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="24"
            strokeDashoffset={drawOffset}
          />
        </svg>
      </div>
      <span>{label}</span>
    </div>
  );
};

const Scene2Overlay = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = sceneExitFade(frame, duration);

  const p = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.72 },
  });
  const slideX = interpolate(p, [0, 1], [68, 0]);
  const titleOp = clamp01(p * 1.5);

  return (
    <AbsoluteFill dir="rtl" lang="ar" style={{ fontFamily: FONT_AR, pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 40,
          left: 26,
          right: 26,
          maxHeight: 248,
          display: "flex",
          flexDirection: "column",
          gap: 14,
          zIndex: 30,
          opacity: exit.opacity,
          transform: `translate3d(0, ${exit.translateY}px, 0)`,
        }}
      >
        <div style={{ opacity: titleOp, transform: `translate3d(${slideX}px, 0, 0)` }}>
          <DarkGlassCard borderColor="#10B981" style={{ padding: "16px 22px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 8, height: 46, borderRadius: 6, background: "linear-gradient(180deg, #34D399, #06B6D4)", flexShrink: 0 }} />
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span style={{ fontSize: 15, fontWeight: 700, color: "#6EE7B7" }}>حلول برمجية من الجذور</span>
                <span style={{ fontSize: 30, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.2 }}>تصليح البرمجيات والأخطاء</span>
              </div>
            </div>
          </DarkGlassCard>
        </div>

        <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
          <StatusChip enterFrame={99} label="ويندوز" />
          <StatusChip enterFrame={134} label="برامج" />
          <StatusChip enterFrame={155} label="أخطاء النظام" />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* =========================================================================
 * SCENE 3 — Hardware Upgrade + Custom SVG Speedometer
 * CRITICAL safe zones:
 * - Compact headline bar top: 24..94px (right cap top is at y=166px!)
 * - Left empty wall module: left 20px, width 288px, top 138..535px (above PC!)
 * ========================================================================= */
const SpeedometerPanel = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enterFrame = 104;
  if (frame < enterFrame) return null;

  const pIn = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.72 },
  });
  const cardOp = clamp01(pIn * 1.6);
  const cardScale = interpolate(pIn, [0, 1], [0.82, 1]);

  const sweepStart = 110;
  const sweepEnd = 222;
  const progress = interpolate(frame, [sweepStart, sweepEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - progress, 2.2);
  const pct = Math.round(20 + eased * 80);
  const arcLen = Math.PI * 86;
  const dashOffset = arcLen * (1 - pct / 100);
  const needleDeg = -90 + (pct / 100) * 180;
  const arcColor = pct < 48 ? "#EF4444" : pct < 78 ? "#F59E0B" : "#10B981";
  const ringColor = pct < 48 ? "#EF4444" : pct < 78 ? "#F59E0B" : "#22D3EE";

  const shockStart = 216;
  const showShock = frame >= shockStart && frame <= shockStart + 34;
  const shockScale = showShock
    ? interpolate(frame, [shockStart, shockStart + 34], [0.55, 2.15], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0.55;
  const shockOp = showShock
    ? interpolate(frame, [shockStart, shockStart + 6, shockStart + 34], [0.85, 0.55, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <div style={{ position: "relative", opacity: cardOp, transform: `scale(${cardScale})`, transformOrigin: "center top" }}>
      <DarkGlassCard borderColor={ringColor} style={{ padding: "14px 12px 12px" }}>
        <div style={{ textAlign: "center", fontSize: 17, fontWeight: 800, color: "#E2E8F0", marginBottom: 4 }}>
          مؤشر سرعة الأداء
        </div>
        <div style={{ position: "relative", width: 256, height: 148, margin: "0 auto" }}>
          <svg width="256" height="148" viewBox="0 0 240 142" style={{ display: "block", width: "100%", height: "100%" }}>
            <path
              d="M 34 114 A 86 86 0 0 1 206 114"
              stroke="#334155"
              strokeWidth="15"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M 34 114 A 86 86 0 0 1 206 114"
              stroke={arcColor}
              strokeWidth="15"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={arcLen}
              strokeDashoffset={dashOffset}
            />
            <line
              x1="120"
              y1="114"
              x2="120"
              y2="40"
              stroke="#FFFFFF"
              strokeWidth="4.5"
              strokeLinecap="round"
              transform={`rotate(${needleDeg}, 120, 114)`}
            />
            <circle cx="120" cy="114" r="9" fill={ringColor} />
            <circle cx="120" cy="114" r="4" fill="#0F172A" />
            <text
              x="120"
              y="138"
              textAnchor="middle"
              fill={ringColor}
              fontFamily="sans-serif"
              fontWeight="900"
              fontSize="24"
            >
              {pct}%
            </text>
          </svg>
          {showShock && (
            <div
              style={{
                position: "absolute",
                top: 24,
                left: 68,
                width: 120,
                height: 120,
                borderRadius: "50%",
                border: "3px solid #22D3EE",
                boxShadow: "0 0 22px rgba(34,211,238,0.55)",
                transform: `scale(${shockScale})`,
                opacity: shockOp,
                pointerEvents: "none",
              }}
            />
          )}
        </div>
      </DarkGlassCard>
    </div>
  );
};

const UpgradeTag = ({ enterFrame, code, label, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame) return null;

  const p = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.65 },
  });
  const x = interpolate(p, [0, 1], [-28, 0]);
  const op = clamp01(p * 1.6);

  return (
    <div
      style={{
        opacity: op,
        transform: `translate3d(${x}px, 0, 0)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "9px 14px",
        borderRadius: 12,
        background: "linear-gradient(135deg, rgba(10,16,32,0.93) 0%, rgba(15,23,42,0.88) 100%)",
        border: `1.5px solid ${accent}`,
        boxShadow: "0 6px 16px rgba(0,0,0,0.35)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ width: 9, height: 9, borderRadius: 99, background: accent, display: "inline-block" }} />
        <span style={{ fontSize: 18, fontWeight: 800, color: "#FFFFFF" }}>{label}</span>
      </div>
      <span
        style={{
          fontSize: 15,
          fontWeight: 900,
          color: accent,
          padding: "2px 9px",
          borderRadius: 7,
          background: "rgba(255,255,255,0.08)",
        }}
      >
        <Ltr>{code}</Ltr>
      </span>
    </div>
  );
};

const RocketPeakBadge = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enterFrame = 216;
  if (frame < enterFrame) return null;

  const p = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 12, stiffness: 240, mass: 0.6 },
  });
  const scale = interpolate(p, [0, 1], [0.7, 1]);
  const op = clamp01(p * 1.8);

  return (
    <div
      style={{
        opacity: op,
        transform: `scale(${scale})`,
        transformOrigin: "center center",
        padding: "10px 14px",
        borderRadius: 12,
        background: "linear-gradient(135deg, #06B6D4 0%, #10B981 100%)",
        boxShadow: "0 10px 24px rgba(16,185,129,0.36)",
        textAlign: "center",
        fontSize: 20,
        fontWeight: 900,
        color: "#052E16",
      }}
    >
      🚀 جهازك صاروخ
    </div>
  );
};

const Scene3Overlay = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = sceneExitFade(frame, duration);
  const p = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.68 },
  });
  const topScale = interpolate(p, [0, 1], [0.85, 1]);
  const topOp = clamp01(p * 1.6);

  return (
    <AbsoluteFill dir="rtl" lang="ar" style={{ fontFamily: FONT_AR, pointerEvents: "none" }}>
      <div style={{ position: "absolute", inset: 0, opacity: exit.opacity, transform: `translate3d(0, ${exit.translateY}px, 0)` }}>
        {/* Compact top bar ending strictly at y <= 98px (cap starts y=166px) */}
        <div
          style={{
            position: "absolute",
            top: 24,
            left: 22,
            right: 22,
            zIndex: 30,
            opacity: topOp,
            transform: `scale(${topScale})`,
            transformOrigin: "center top",
          }}
        >
          <DarkGlassCard borderColor="#06B6D4" style={{ padding: "12px 18px", textAlign: "center", borderRadius: 16 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 9, height: 9, borderRadius: 99, background: "#06B6D4", display: "inline-block" }} />
              <span style={{ fontSize: 26, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.2 }}>
                صيانة • تجديد • تحسين أداء
              </span>
              <span style={{ width: 9, height: 9, borderRadius: 99, background: "#10B981", display: "inline-block" }} />
            </div>
          </DarkGlassCard>
        </div>

        {/* Left empty wall column strictly above open PC tower */}
        <div
          style={{
            position: "absolute",
            top: 132,
            left: 18,
            width: 288,
            display: "flex",
            flexDirection: "column",
            gap: 9,
            zIndex: 30,
          }}
        >
          <SpeedometerPanel />
          <UpgradeTag enterFrame={129} code="RAM" label="ترقية الرامات" accent="#22D3EE" />
          <UpgradeTag enterFrame={153} code="SSD" label="هاردات أسرع" accent="#10B981" />
          <RocketPeakBadge />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* =========================================================================
 * SCENE 4 — Store Devices & Original Parts
 * Safe zone: top 42..320px (bright white ceiling; high-contrast dark slate)
 * ========================================================================= */
const ProductPill = ({ enterFrame, label, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame) return null;

  const p = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.65 },
  });
  const slideX = interpolate(p, [0, 1], [36, 0]);
  const op = clamp01(p * 1.7);

  return (
    <div
      style={{
        flex: 1,
        opacity: op,
        transform: `translate3d(${slideX}px, 0, 0)`,
        padding: "13px 10px",
        borderRadius: 15,
        background: "linear-gradient(145deg, rgba(10,16,32,0.95) 0%, rgba(15,23,42,0.90) 100%)",
        border: `1.5px solid ${accent}`,
        boxShadow: "0 10px 24px rgba(15,23,42,0.34)",
        color: "#FFFFFF",
        fontFamily: FONT_AR,
        fontWeight: 800,
        fontSize: 20,
        textAlign: "center",
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </div>
  );
};

const Scene4Overlay = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = sceneExitFade(frame, duration);
  const p = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.7 },
  });
  const dropY = interpolate(p, [0, 1], [-38, 0]);
  const op = clamp01(p * 1.6);

  return (
    <AbsoluteFill dir="rtl" lang="ar" style={{ fontFamily: FONT_AR, pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 44,
          left: 26,
          right: 26,
          display: "flex",
          flexDirection: "column",
          gap: 14,
          zIndex: 30,
          opacity: exit.opacity,
          transform: `translate3d(0, ${exit.translateY}px, 0)`,
        }}
      >
        <div style={{ opacity: op, transform: `translate3d(0, ${dropY}px, 0)` }}>
          <DarkGlassCard
            borderColor="#6366F1"
            style={{
              padding: "18px 22px",
              background: "linear-gradient(145deg, rgba(10,16,32,0.95) 0%, rgba(30,27,75,0.90) 100%)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 32, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.2 }}>
              بيع أجهزة وقطع أصلية
            </div>
            <div style={{ width: 140, height: 4, borderRadius: 99, background: "linear-gradient(90deg, #6366F1, #10B981)", margin: "10px auto 0" }} />
          </DarkGlassCard>
        </div>

        <div style={{ display: "flex", flexDirection: "row", gap: 10 }}>
          <ProductPill enterFrame={47} label="💻 لابتوب" accent="#6366F1" />
          <ProductPill enterFrame={62} label="🖥️ كمبيوتر" accent="#22D3EE" />
          <ProductPill enterFrame={94} label="⚡ رامات وهاردات" accent="#10B981" />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* =========================================================================
 * SCENE 5 — RGB Gaming Corner
 * CRITICAL safe zone: compact top 24..242px (controller y=268px, cap y=280px)
 * ========================================================================= */
const GamingBadge = ({ enterFrame, label, borderColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame) return null;

  const p = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 13, stiffness: 240, mass: 0.6 },
  });
  const scale = interpolate(p, [0, 1], [0.74, 1]);
  const op = clamp01(p * 1.8);

  return (
    <div
      style={{
        opacity: op,
        transform: `scale(${scale})`,
        transformOrigin: "center center",
        height: 56,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 12px",
        borderRadius: 13,
        background: "linear-gradient(135deg, rgba(11,18,34,0.94) 0%, rgba(28,18,52,0.88) 100%)",
        border: `1.5px solid ${borderColor}`,
        boxShadow: "0 8px 18px rgba(0,0,0,0.40)",
        color: "#FFFFFF",
        fontFamily: FONT_AR,
        fontWeight: 800,
        fontSize: 20,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </div>
  );
};

const Scene5Overlay = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = sceneExitFade(frame, duration);
  const p = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 230, mass: 0.65 },
  });
  const scale = interpolate(p, [0, 1], [0.82, 1]);
  const op = clamp01(p * 1.7);

  return (
    <AbsoluteFill dir="rtl" lang="ar" style={{ fontFamily: FONT_AR, pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 24,
          left: 22,
          right: 22,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          zIndex: 30,
          opacity: exit.opacity,
          transform: `translate3d(0, ${exit.translateY}px, 0)`,
        }}
      >
        {/* Bulletproof Neon RGB border wrapper (zero blur/backdropFilter) */}
        <div
          style={{
            opacity: op,
            transform: `scale(${scale})`,
            transformOrigin: "center top",
            padding: 2.5,
            borderRadius: 16,
            background: "linear-gradient(90deg, #06B6D4 0%, #8B5CF6 50%, #EC4899 100%)",
            boxShadow: "0 10px 26px rgba(139,92,246,0.34)",
          }}
        >
          <div
            style={{
              height: 58,
              borderRadius: 13.5,
              background: "linear-gradient(135deg, rgba(10,14,28,0.96) 0%, rgba(22,14,42,0.95) 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ fontSize: 27, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.15 }}>
              ركن الجيمينج والمستلزمات
            </span>
          </div>
        </div>

        {/* Compact 2x2 RTL grid ending strictly at y <= 215px */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
          <GamingBadge enterFrame={83} label="⌨️ كيبورد" borderColor="#06B6D4" />
          <GamingBadge enterFrame={114} label="🖱️ ماوس" borderColor="#8B5CF6" />
          <GamingBadge enterFrame={134} label="🎮 ذراعات بلايستيشن" borderColor="#EC4899" />
          <GamingBadge enterFrame={173} label="🛠️ أدوات صيانة" borderColor="#10B981" />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* =========================================================================
 * SCENE 6 — Outro Executive CTA Card (Clean Empty Right Half Wall)
 * Safe zone: left 318px, right 22px (w=380px), top 110px..<=640px
 * Clear of presenter+laptop (x=0..295px) AND gesturing hand (y=795..920px)!
 * ========================================================================= */
const ContactRow = ({ enterFrame, label, value, iconSvg, ltrValue = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame) return null;

  const p = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.7 },
  });
  const y = interpolate(p, [0, 1], [14, 0]);
  const op = clamp01(p * 1.6);

  return (
    <div
      style={{
        opacity: op,
        transform: `translate3d(0, ${y}px, 0)`,
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "12px 14px",
        borderRadius: 13,
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.14)",
      }}
    >
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: 10,
          background: "rgba(34,211,238,0.14)",
          border: "1px solid rgba(34,211,238,0.40)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {iconSvg}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#94A3B8" }}>{label}</span>
        <span style={{ fontSize: 18, fontWeight: 800, color: "#FFFFFF" }}>
          {ltrValue ? <Ltr>{value}</Ltr> : value}
        </span>
      </div>
    </div>
  );
};

const PulsingCtaButton = ({ enterFrame, label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame) return null;

  const local = frame - enterFrame;
  const p = spring({
    frame: local,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.65 },
  });
  const baseScale = interpolate(p, [0, 1], [0.8, 1]);
  const op = clamp01(p * 1.8);
  const pulsePhase = (local % 36) / 36;
  const pulseFactor = interpolate(pulsePhase, [0, 0.5, 1], [1, 1.045, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        opacity: op,
        transform: `scale(${baseScale * pulseFactor})`,
        transformOrigin: "center center",
        marginTop: 8,
        padding: "16px 18px",
        borderRadius: 14,
        background: "linear-gradient(135deg, #10B981 0%, #06B6D4 100%)",
        boxShadow: "0 10px 26px rgba(16,185,129,0.40)",
        color: "#042F2E",
        fontFamily: FONT_AR,
        fontWeight: 900,
        fontSize: 20,
        textAlign: "center",
      }}
    >
      {label}
    </div>
  );
};

const Scene6Overlay = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 185, mass: 0.78 },
  });
  const y = interpolate(p, [0, 1], [28, 0]);
  const scale = interpolate(p, [0, 1], [0.92, 1]);
  const op = clamp01(p * 1.5);

  const subP = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.7 },
  });
  const subOp = frame >= 14 ? clamp01(subP * 1.6) : 0;

  return (
    <AbsoluteFill dir="rtl" lang="ar" style={{ fontFamily: FONT_AR, pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 112,
          left: 318,
          right: 22,
          zIndex: 30,
          opacity: op,
          transform: `translate3d(0, ${y}px, 0) scale(${scale})`,
          transformOrigin: "top right",
        }}
      >
        <DarkGlassCard
          borderColor="#22D3EE"
          style={{
            padding: "26px 22px 24px",
            borderRadius: 22,
            background: "linear-gradient(155deg, rgba(8,15,32,0.96) 0%, rgba(15,23,42,0.92) 100%)",
            boxShadow: "0 18px 42px rgba(15,23,42,0.45)",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 38, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.15 }}>
              <Ltr color="#22D3EE">Click</Ltr> — كليك
            </div>
            <div
              style={{
                opacity: subOp,
                display: "inline-block",
                marginTop: 10,
                padding: "5px 14px",
                borderRadius: 999,
                background: "rgba(34,211,238,0.14)",
                border: "1px solid rgba(34,211,238,0.45)",
                fontSize: 15,
                fontWeight: 800,
                color: "#67E8F9",
              }}
            >
              صيانة • تطوير • بيع • جيمينج
            </div>
          </div>

          <div
            style={{
              height: 2.5,
              borderRadius: 99,
              background: "linear-gradient(90deg, rgba(34,211,238,0.2), #22D3EE, #10B981, rgba(16,185,129,0.2))",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <ContactRow
              enterFrame={38}
              label="العنوان"
              value="[العنوان هنا]"
              iconSvg={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22D3EE" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              }
            />
            <ContactRow
              enterFrame={50}
              label="واتساب / اتصال"
              value="[رقم الواتساب هنا]"
              iconSvg={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#34D399" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 0 7h.01" />
                </svg>
              }
            />
          </div>

          <PulsingCtaButton enterFrame={88} label="شرّفنا أو ابعتلنا دلوقتي ⬅️" />
        </DarkGlassCard>
      </div>
    </AbsoluteFill>
  );
};

/* =========================================================================
 * MAIN COMPOSITION — Audio-First + Muted Flow Videos + SFX + Ducked BGM
 * ========================================================================= */
export const Click60sCommercial = () => {
  const active = getActiveTimings();
  const fps = active.fps || 30;
  const tf = active.transitionFrames || T;

  const d1 = getSceneDur(active, "scene1");
  const d2 = getSceneDur(active, "scene2");
  const d3 = getSceneDur(active, "scene3");
  const d4 = getSceneDur(active, "scene4");
  const d5 = getSceneDur(active, "scene5");
  const d6 = getSceneDur(active, "scene6");

  const s1From = 0;
  const s2From = s1From + d1 - tf;
  const s3From = s2From + d2 - tf;
  const s4From = s3From + d3 - tf;
  const s5From = s4From + d4 - tf;
  const s6From = s5From + d5 - tf;
  const totalFrames = s6From + d6;

  const duckRanges = [
    { from: s1From, to: s1From + Math.round(getSceneMeta("scene1").audioDurationSec * fps) },
    { from: s2From, to: s2From + Math.round(getSceneMeta("scene2").audioDurationSec * fps) },
    { from: s3From, to: s3From + Math.round(getSceneMeta("scene3").audioDurationSec * fps) },
    { from: s4From, to: s4From + Math.round(getSceneMeta("scene4").audioDurationSec * fps) },
    { from: s5From, to: s5From + Math.round(getSceneMeta("scene5").audioDurationSec * fps) },
    { from: s6From, to: s6From + Math.round(getSceneMeta("scene6").audioDurationSec * fps) },
  ];

  const txTiming = springTiming({
    config: { damping: 14, stiffness: 220 },
    durationInFrames: tf,
  });

  return (
    <AbsoluteFill dir="rtl" lang="ar" style={{ backgroundColor: "#050811", fontFamily: FONT_AR }}>
      <MusicBed
        name="saas_upbeat_promo"
        volume={0.14}
        duckRanges={duckRanges}
        duckFactor={0.78}
        fadeInFrames={15}
        fadeOutFrames={24}
        totalFrames={totalFrames}
        loop={true}
      />

      <TransitionSeries>
        {/* SCENE 1 */}
        <TransitionSeries.Sequence durationInFrames={d1}>
          <SceneVideoLayer id="scene1" duration={d1} />
          <Scene1Overlay duration={d1} />
          <Audio src={staticFile("audio/scene1.wav")} volume={1} />
          <SfxCue name="ui_glitch_2" at={4} volume={0.16} />
          <SfxCue name="ui_error_2" at={6} volume={0.15} />
          <SfxCue name="ui_select_crisp" at={107} volume={0.18} />
          <SfxCue name="sparkle_magic" at={109} volume={0.15} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipFlashPresentation} timing={txTiming} />

        {/* SCENE 2 */}
        <TransitionSeries.Sequence durationInFrames={d2}>
          <SceneVideoLayer id="scene2" duration={d2} />
          <Scene2Overlay duration={d2} />
          <Audio src={staticFile("audio/scene2.wav")} volume={1} />
          <SfxCue name="whoosh_fast" at={0} volume={0.16} />
          <SfxCue name="swipe_card" at={4} volume={0.16} />
          <SfxCue name="ui_confirm_1" at={99} volume={0.17} />
          <SfxCue name="ui_confirm_2" at={134} volume={0.17} />
          <SfxCue name="ui_confirm_3" at={155} volume={0.17} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={zoomPunchPresentation} timing={txTiming} />

        {/* SCENE 3 */}
        <TransitionSeries.Sequence durationInFrames={d3}>
          <SceneVideoLayer id="scene3" duration={d3} />
          <Scene3Overlay duration={d3} />
          <Audio src={staticFile("audio/scene3.wav")} volume={1} />
          <SfxCue name="whoosh_fast" at={0} volume={0.16} />
          <SfxCue name="riser_short" at={110} volume={0.15} />
          <SfxCue name="pop_double" at={129} volume={0.16} />
          <SfxCue name="ui_click_1" at={153} volume={0.16} />
          <SfxCue name="level_up" at={216} volume={0.18} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipFlashPresentation} timing={txTiming} />

        {/* SCENE 4 */}
        <TransitionSeries.Sequence durationInFrames={d4}>
          <SceneVideoLayer id="scene4" duration={d4} />
          <Scene4Overlay duration={d4} />
          <Audio src={staticFile("audio/scene4.wav")} volume={1} />
          <SfxCue name="whoosh_soft" at={0} volume={0.16} />
          <SfxCue name="pop_bubble" at={47} volume={0.16} />
          <SfxCue name="pop_bubble" at={62} volume={0.16} />
          <SfxCue name="pop_bubble" at={94} volume={0.16} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={kineticScalePresentation} timing={txTiming} />

        {/* SCENE 5 */}
        <TransitionSeries.Sequence durationInFrames={d5}>
          <SceneVideoLayer id="scene5" duration={d5} />
          <Scene5Overlay duration={d5} />
          <Audio src={staticFile("audio/scene5.wav")} volume={1} />
          <SfxCue name="impact_punch" at={2} volume={0.17} />
          <SfxCue name="ui_click_1" at={83} volume={0.16} />
          <SfxCue name="bloop_up" at={114} volume={0.16} />
          <SfxCue name="ui_toggle_on" at={134} volume={0.16} />
          <SfxCue name="pop_bubble" at={173} volume={0.16} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={zoomPunchPresentation} timing={txTiming} />

        {/* SCENE 6 */}
        <TransitionSeries.Sequence durationInFrames={d6}>
          <SceneVideoLayer id="scene6" duration={d6} />
          <Scene6Overlay />
          <Audio src={staticFile("audio/scene6.wav")} volume={1} />
          <SfxCue name="sweep_bright" at={2} volume={0.16} />
          <SfxCue name="ui_confirm_4" at={88} volume={0.18} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

export default Click60sCommercial;
