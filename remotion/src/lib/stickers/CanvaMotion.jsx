import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CANVA_BEZIER, CANVA_SPRINGS } from "./tokens";
import { createSeededRng } from "./pathMath";

/**
 * Deterministic Canva-style entrance, idle, and exit motion wrapper.
 * Supports entrances ("pop", "rise", "tumble", "stomp", "slideLeft", "slideRight", "none")
 * and idles ("none", "breathe", "float", "wiggle", "boil").
 * Strictly window-gated before `delay` (when entrance !== "none") and uses uniform scale() only.
 */
export const StickerMotion = ({
  children,
  entrance = "pop",
  idle = "none",
  delay = 0,
  exitFrame = null,
  exitDuration = 9,
  tiltDeg = 0,
  boilFps = 6,
  seed = 1,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (entrance !== "none" && frame < delay) {
    return null;
  }

  if (exitFrame !== null && frame > exitFrame + exitDuration) {
    return null;
  }

  const localFrame = Math.max(0, frame - delay);
  const springCfg = CANVA_SPRINGS[entrance] || CANVA_SPRINGS.pop;
  const p =
    entrance === "none"
      ? 1
      : spring({
          frame: localFrame,
          fps,
          config: springCfg,
        });

  let enterScale = 1;
  let enterTx = 0;
  let enterTy = 0;
  let enterRot = tiltDeg;
  let enterOpacity = 1;

  if (entrance === "pop") {
    enterScale = interpolate(p, [0, 1], [0.35, 1]);
    enterOpacity = interpolate(p, [0, 0.35, 1], [0, 1, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (entrance === "rise") {
    enterTy = interpolate(p, [0, 1], [28, 0]);
    enterScale = interpolate(p, [0, 1], [0.9, 1]);
    enterOpacity = interpolate(p, [0, 0.4, 1], [0, 1, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (entrance === "tumble") {
    enterRot = interpolate(p, [0, 1], [tiltDeg - 16, tiltDeg]);
    enterTy = interpolate(p, [0, 1], [24, 0]);
    enterScale = interpolate(p, [0, 1], [0.78, 1]);
    enterOpacity = interpolate(p, [0, 0.35, 1], [0, 1, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (entrance === "stomp") {
    enterScale = interpolate(p, [0, 1], [1.45, 1]);
    enterOpacity = interpolate(p, [0, 0.28, 1], [0, 1, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (entrance === "slideLeft") {
    enterTx = interpolate(p, [0, 1], [44, 0]);
    enterScale = interpolate(p, [0, 1], [0.94, 1]);
    enterOpacity = interpolate(p, [0, 0.35, 1], [0, 1, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (entrance === "slideRight") {
    enterTx = interpolate(p, [0, 1], [-44, 0]);
    enterScale = interpolate(p, [0, 1], [0.94, 1]);
    enterOpacity = interpolate(p, [0, 0.35, 1], [0, 1, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  // Deterministic idle motion
  let idleScale = 1;
  let idleTx = 0;
  let idleTy = 0;
  let idleRot = 0;

  if (idle === "breathe") {
    idleScale = 1 + 0.025 * Math.sin((localFrame / Math.max(1, fps * 1.8)) * Math.PI * 2);
  } else if (idle === "float") {
    idleTy = Math.sin((localFrame / Math.max(1, fps * 2.0)) * Math.PI * 2) * 4;
  } else if (idle === "wiggle") {
    idleRot = Math.sin((localFrame / Math.max(1, fps * 1.1)) * Math.PI * 2) * 2.8;
  } else if (idle === "boil") {
    const stepFrames = Math.max(1, Math.round(fps / Math.max(1, boilFps)));
    const bucket = Math.floor(localFrame / stepFrames);
    const rng = createSeededRng(seed * 97 + bucket * 31);
    idleRot = (rng() - 0.5) * 2.4;
    idleTx = (rng() - 0.5) * 1.6;
    idleTy = (rng() - 0.5) * 1.6;
  }

  // Fast ease-in exit
  let exitScale = 1;
  let exitTy = 0;
  let exitOpacity = 1;
  if (exitFrame !== null && frame >= exitFrame) {
    const ep = interpolate(
      frame,
      [exitFrame, exitFrame + Math.max(1, exitDuration)],
      [0, 1],
      {
        easing: Easing.bezier(...CANVA_BEZIER.easeInExpo),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );
    exitScale = interpolate(ep, [0, 1], [1, 0.86], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    exitTy = interpolate(ep, [0, 1], [0, -18], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    exitOpacity = interpolate(ep, [0, 1], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  const finalScale = enterScale * idleScale * exitScale;
  const finalTx = enterTx + idleTx;
  const finalTy = enterTy + idleTy + exitTy;
  const finalRot = enterRot + idleRot;

  return (
    <div
      style={{
        display: "inline-block",
        opacity: enterOpacity * exitOpacity,
        transform: `translate3d(${finalTx}px, ${finalTy}px, 0) rotate(${finalRot}deg) scale(${finalScale})`,
        transformOrigin: "center center",
        ...style,
      }}
    >
      {children}
    </div>
  );
};
