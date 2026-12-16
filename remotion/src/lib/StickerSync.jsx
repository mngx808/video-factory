import React from "react";
import {
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AnimatedSticker } from "./CanvaMotionKit";
import { useSync } from "./wordSync";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
const POP_SPRING = { damping: 14, stiffness: 170, mass: 0.7 };

/**
 * Regular (static) SVG sticker with a spring pop, tilt and gentle idle bob.
 * Files live in remotion/public/stickers/regular/*.svg (Twemoji CC-BY 4.0).
 */
export const RegularSticker = ({
  name,
  size = 70,
  delay = 0,
  rotateDeg = -8,
  entrance = "pop",
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - delay;
  if (local < 0) return null;

  const p = spring({ frame: local, fps, config: POP_SPRING });
  const sc = entrance === "pop" ? interpolate(p, [0, 1], [0.3, 1]) : interpolate(p, [0, 1], [0.82, 1]);
  const ty = entrance === "rise" ? interpolate(p, [0, 1], [26, 0]) : 0;
  const rot = rotateDeg + Math.sin(local * 0.11) * 4 + (1 - p) * -18;
  const bob = Math.sin(local * 0.07 + 1.3) * 4;
  const opacity = interpolate(local, [0, 5], [0, 1], clamp);

  return (
    <Img
      src={staticFile(`stickers/regular/${name}.svg`)}
      style={{
        position: "absolute",
        width: size,
        height: size,
        opacity,
        transform: `translateY(${ty + bob}px) rotate(${rot}deg) scale(${sc})`,
        transformOrigin: "center center",
        pointerEvents: "none",
        ...style,
      }}
    />
  );
};

const StickerItem = ({ spec, delay }) => {
  const size = spec.size ?? 72;
  const baseStyle = {
    position: "absolute",
    left: spec.x ?? -10,
    top: spec.y ?? -16,
    filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.30))",
  };
  return (
    <>
      {spec.sfx ? (
        <Sequence from={delay} durationInFrames={18}>
          <Audio src={staticFile(spec.sfx)} volume={spec.sfxVolume ?? 0.08} />
        </Sequence>
      ) : null}
      {spec.kind === "regular" ? (
        <RegularSticker
          name={spec.name}
          size={size}
          delay={delay}
          rotateDeg={spec.rotateDeg ?? -8}
          entrance={spec.entrance ?? "pop"}
          style={baseStyle}
        />
      ) : (
        <AnimatedSticker
          name={spec.name}
          size={size}
          delay={delay}
          rotateDeg={spec.rotateDeg ?? -8}
          entrance={spec.entrance ?? "pop"}
          loop
          playbackRate={spec.playbackRate ?? 1}
          style={baseStyle}
        />
      )}
    </>
  );
};

/**
 * Sticker layer placed inside a scene. Each sticker enters when its keyword is
 * spoken in the narration (useSync).
 *
 * spec: { name, kind?: "lottie" | "regular", phrase, occurrence?, leadSec?,
 *         x?, y?, size?, rotateDeg?, entrance?, sfx?, sfxVolume?, fallback? }
 */
export const StickerLayer = ({ items = [] }) => {
  const { at } = useSync();
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 8 }}>
      {items.map((spec, i) => (
        <StickerItem
          key={`${spec.name}-${i}`}
          spec={spec}
          delay={at(spec.phrase, spec.fallback ?? 12 + i * 24, {
            leadSec: spec.leadSec ?? 0.15,
            occurrence: spec.occurrence ?? 0,
          })}
        />
      ))}
    </div>
  );
};
