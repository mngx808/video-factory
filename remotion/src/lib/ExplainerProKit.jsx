import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { getMoodPalette } from "./tokens";
import { LightCanvas, SceneStage, UniversalChrome } from "./layouts";
import { GuideOrbTrail } from "./stickers/VisualDnaPrimitives";

const PROCEDURAL_SFX_IDS = [
  "whoosh_fast",
  "whoosh_soft",
  "swoosh_in",
  "pop",
  "bubble",
  "tick",
  "click",
  "chime",
  "success",
  "alert",
  "error_soft",
  "shimmer",
];

const PROCEDURAL_MUSIC_IDS = [
  "bg_explainer_calm",
  "bg_tech_clean",
  "bg_upbeat_ad",
];

/**
 * Subtle deterministic CameraRig (settle + gentle drift zoom/pan + micro 3D tilt)
 * keeping Arabic typography crisp without heavy CSS blur filters.
 */
export const CameraRig = ({
  duration = 240,
  maxZoom = 1.032,
  panX = 5,
  panY = 4,
  tiltDeg = 1.1,
  seed = 1,
  children,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const safeDur = Math.max(30, duration);

  const settleZoom = interpolate(frame, [0, 14], [0.985, 1], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const driftZoom = interpolate(frame, [0, safeDur], [1, maxZoom], {
    easing: Easing.bezier(0.42, 0, 0.58, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dir = seed % 2 === 0 ? 1 : -1;
  const tx =
    dir *
    panX *
    Math.sin(
      interpolate(frame, [0, safeDur], [0, Math.PI], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    );
  const ty =
    panY *
    Math.sin(
      interpolate(frame, [0, safeDur], [0, Math.PI * 1.5], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    );
  const rotY = dir * tiltDeg * Math.sin(frame * 0.025 + seed);
  const rotX = 0.6 * Math.cos(frame * 0.02 + seed);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transformOrigin: "center center",
        transform: `perspective(1100px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${(
          settleZoom * driftZoom
        ).toFixed(4)}) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Layer 2 subtle rotating dashed orbital geometry backdrop.
 */
export const OrbitalDepthBackdrop = ({
  accent = "#4F46E5",
  secondary = "#10B981",
}) => {
  const frame = useCurrentFrame();
  const rot = (frame * 0.22) % 360;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <svg
        width="720"
        height="900"
        viewBox="0 0 720 900"
        style={{ position: "absolute", inset: 0, opacity: 0.13 }}
      >
        <g transform={`rotate(${rot} 360 450)`}>
          <circle
            cx="360"
            cy="450"
            r="295"
            fill="none"
            stroke={accent}
            strokeWidth="1.5"
            strokeDasharray="8 14"
          />
          <circle
            cx="360"
            cy="450"
            r="385"
            fill="none"
            stroke={secondary}
            strokeWidth="1.2"
            strokeDasharray="5 12"
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Layers 4 & 5: Subtle studio sheen grade + procedural SVG grain overlay (zero CSS blur filters).
 */
export const StudioFinishOverlay = () => {
  const frame = useCurrentFrame();
  const noiseSvg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='0.28'/%3E%3C/svg%3E")`;
  return (
    <>
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "linear-gradient(180deg, rgba(79,70,229,0.03) 0%, transparent 25%, transparent 80%, rgba(15,23,42,0.05) 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          backgroundImage: noiseSvg,
          backgroundSize: "180px 180px",
          backgroundPosition: `${(frame * 4) % 180}px ${(frame * 6) % 180}px`,
          opacity: 0.025,
        }}
      />
    </>
  );
};

/**
 * Procedural WAV SFX cue mapped to scripts/gen_ad_sfx.mjs outputs in remotion/public/sfx/*.wav.
 * Enforces VO-clarity volume ceiling (<= 0.20).
 */
export const ProceduralSfxCue = ({
  name = "pop",
  at = 0,
  leadFrames = 2,
  durationFrames = 45,
  volume = 0.16,
}) => {
  const safeName = PROCEDURAL_SFX_IDS.includes(name) ? name : "pop";
  const startFrame = Math.max(0, Math.round(at - leadFrames));
  const clampedVol = Math.max(0, Math.min(0.2, volume));

  return (
    <Sequence
      from={startFrame}
      durationInFrames={Math.max(1, durationFrames)}
      layout="none"
    >
      <Audio src={staticFile(`sfx/${safeName}.wav`)} volume={clampedVol} />
    </Sequence>
  );
};

/**
 * Seamless ambient WAV background music loop mapped to scripts/gen_ad_sfx.mjs outputs.
 * Strictly capped at <= 0.095 volume (0.06-0.09 target) so Arabic VO stays 100% clear.
 */
export const ExplainerMusicLoop = ({
  name = "bg_explainer_calm",
  volume = 0.075,
  fadeInFrames = 30,
  fadeOutFrames = 45,
  totalFrames = null,
  duckRanges = [],
  duckFactor = 0.65,
}) => {
  const { durationInFrames } = useVideoConfig();
  const safeName = PROCEDURAL_MUSIC_IDS.includes(name)
    ? name
    : "bg_explainer_calm";
  const baseVol = Math.max(0.04, Math.min(0.095, volume));
  const endFrame = Math.max(
    fadeInFrames + fadeOutFrames + 2,
    totalFrames || durationInFrames
  );

  const volumeFn = (f) => {
    const fin =
      fadeInFrames > 0
        ? interpolate(f, [0, fadeInFrames], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 1;
    const fout =
      fadeOutFrames > 0
        ? interpolate(f, [endFrame - fadeOutFrames, endFrame], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 1;

    let duck = 1;
    for (let i = 0; i < duckRanges.length; i++) {
      const r = duckRanges[i];
      if (
        r &&
        typeof r.from === "number" &&
        typeof r.to === "number" &&
        f >= r.from - 6 &&
        f <= r.to + 6
      ) {
        const down = interpolate(f, [r.from - 6, r.from], [1, duckFactor], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const up = interpolate(f, [r.to, r.to + 6], [duckFactor, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        duck = Math.min(duck, f < r.from ? down : f > r.to ? up : duckFactor);
      }
    }
    return baseVol * fin * fout * duck;
  };

  return (
    <Audio src={staticFile(`music/${safeName}.wav`)} loop volume={volumeFn} />
  );
};

/**
 * Reusable 5-layer Pro Explainer SceneShell combining LightCanvas, OrbitalDepthBackdrop,
 * optional GuideOrbTrail, UniversalChrome, CameraRig + SceneStage, StudioFinishOverlay,
 * entry ProceduralSfxCue, and VO Audio.
 */
export const ExplainerSceneShell = ({
  mood = "concept_thinking",
  lessonLabel = "الدرس",
  sectionTitle = "",
  footerLabel = "Modern Light 4:5",
  sceneNum = 1,
  totalScenes = 1,
  from = 0,
  duration = 240,
  totalFrames = 240,
  fps = 30,
  children,
  audioFile = null,
  enterSfx = "whoosh_soft",
  guideWaypoints = null,
  guideColor = "#4F46E5",
  cameraSeed = 1,
  enableCamera = true,
}) => {
  const frame = useCurrentFrame();
  const palette = getMoodPalette(mood);

  return (
    <AbsoluteFill>
      <LightCanvas mood={mood} />
      <OrbitalDepthBackdrop accent={palette.accent} secondary="#10B981" />
      {guideWaypoints && (
        <GuideOrbTrail
          waypoints={guideWaypoints}
          startFrame={8}
          durationFrames={Math.min(180, Math.max(80, duration - 24))}
          color={guideColor}
          trailColor="#FCA5A5"
          orbSize={20}
        />
      )}
      <UniversalChrome
        mood={mood}
        lessonLabel={lessonLabel}
        sectionTitle={sectionTitle}
        footerLabel={footerLabel}
        sceneNum={sceneNum}
        totalScenes={totalScenes}
        globalFrame={from + frame}
        totalFrames={totalFrames}
        fps={fps}
      />
      {enableCamera ? (
        <CameraRig duration={duration} seed={cameraSeed}>
          <SceneStage gap={12}>{children}</SceneStage>
        </CameraRig>
      ) : (
        <SceneStage gap={12}>{children}</SceneStage>
      )}
      <StudioFinishOverlay />
      {enterSfx && (
        <ProceduralSfxCue
          name={enterSfx}
          at={2}
          leadFrames={0}
          volume={0.14}
        />
      )}
      {audioFile && <Audio src={staticFile(audioFile)} />}
    </AbsoluteFill>
  );
};

/**
 * Returns deterministic slide/wipe TransitionSeries.Transition props with springTiming.
 */
export const getExplainerTransition = (index = 0, transitionFrames = 10) => {
  const presentations = [
    slide({ direction: "from-left" }),
    wipe({ direction: "from-right" }),
    slide({ direction: "from-bottom" }),
    wipe({ direction: "from-left" }),
  ];
  return {
    presentation: presentations[index % presentations.length],
    timing: springTiming({
      config: { damping: 200 },
      durationInFrames: transitionFrames,
    }),
  };
};
