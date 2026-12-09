import { Easing, interpolate, spring } from "remotion";

const SMOOTH_EASE = Easing.bezier(0.22, 1, 0.36, 1);
const EXIT_EASE = Easing.in(Easing.cubic);

/**
 * Compute smooth 0..1 strength for whether `frame` falls inside any spoken
 * highlight window [{ startSec, endSec }, ...] with a short ramp.
 */
export const getHighlightStrength = (
  frame,
  fps,
  highlights = [],
  rampFrames = 6
) => {
  if (!Array.isArray(highlights) || highlights.length === 0) {
    return 0;
  }
  const safeRamp = Math.max(1, rampFrames);
  let best = 0;

  for (let i = 0; i < highlights.length; i++) {
    const win = highlights[i];
    if (!win || typeof win.startSec !== "number" || typeof win.endSec !== "number") {
      continue;
    }
    const startF = Math.round(win.startSec * fps);
    const endF = Math.max(startF + 2, Math.round(win.endSec * fps));

    if (frame < startF - safeRamp || frame > endF + safeRamp) {
      continue;
    }
    const fadeIn = interpolate(frame, [startF - 2, startF + safeRamp], [0, 1], {
      easing: SMOOTH_EASE,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const fadeOut = interpolate(frame, [endF - safeRamp, endF + 2], [1, 0], {
      easing: SMOOTH_EASE,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const val = Math.min(fadeIn, fadeOut);
    if (val > best) {
      best = val;
    }
  }
  return best;
};

/**
 * Compute smooth Canva-style exit motion (fade + slide + slight scale-out)
 * right before the TransitionSeries cut.
 */
export const getExitMotion = (
  frame,
  duration,
  {
    exitFrames = 11,
    leadEnd = 2,
    staggerOffset = 0,
    slideY = -14,
    scaleTo = 0.96,
  } = {}
) => {
  const safeDur = Math.max(30, duration || 240);
  const exitEnd = Math.max(12, safeDur - leadEnd - staggerOffset);
  const exitStart = Math.max(0, exitEnd - Math.max(6, exitFrames));

  const p = interpolate(frame, [exitStart, exitEnd], [0, 1], {
    easing: EXIT_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return {
    progress: p,
    opacity: interpolate(p, [0, 1], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    translateY: interpolate(p, [0, 1], [0, slideY], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    scale: interpolate(p, [0, 1], [1, scaleTo], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  };
};

/**
 * Compute progressive spring entrance + exit for a single standalone element
 * tied to an exact spoken timestamp (`enterSec`).
 */
export const getCueElementState = (
  frame,
  fps,
  duration,
  cue = {},
  {
    distance = 22,
    scaleFrom = 0.92,
    activeScale = 1.018,
    exitFrames = 11,
    staggerExit = 0,
    rampFrames = 6,
  } = {}
) => {
  const enterSec = typeof cue.enterSec === "number" ? cue.enterSec : 0;
  const enterFrame = Math.max(0, Math.round(enterSec * fps));
  const isEntered = frame >= enterFrame;

  const localF = Math.max(0, frame - enterFrame);
  const p = isEntered
    ? spring({
        frame: localF,
        fps,
        config: { damping: 17, stiffness: 155, mass: 0.72 },
      })
    : 0;

  const enterOpacity = isEntered
    ? interpolate(p, [0, 0.42, 1], [0, 1, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;
  const enterY = isEntered
    ? interpolate(p, [0, 1], [distance, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : distance;
  const enterScale = isEntered
    ? interpolate(p, [0, 1], [scaleFrom, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : scaleFrom;

  const highlightStrength = isEntered
    ? getHighlightStrength(frame, fps, cue.highlights || [], rampFrames)
    : 0;
  const focusScale = interpolate(highlightStrength, [0, 1], [1, activeScale], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exit = getExitMotion(frame, duration, {
    exitFrames,
    staggerOffset: staggerExit,
  });

  return {
    enterFrame,
    isEntered,
    isActive: highlightStrength >= 0.4,
    highlightStrength,
    opacity: enterOpacity * exit.opacity,
    translateY: enterY + exit.translateY,
    scale: enterScale * focusScale * exit.scale,
  };
};

/**
 * Compute coordinated semantic cue states for a group of sibling cards/nodes.
 * - Zero blind loops or modulo timers.
 * - Each sibling reveals progressively at its exact `enterSec`.
 * - When one sibling is actively referenced in narration, non-active already-entered
 *   siblings gently dim to `dimOpacity` while the active sibling glows and scales up.
 * - When NO sibling is actively referenced, all entered siblings rest calm at opacity 1, scale 1.
 * - All siblings animate out smoothly in the final ~11 frames before scene cut.
 */
export const getGroupCueStates = (
  frame,
  fps,
  duration,
  cues = [],
  {
    dimOpacity = 0.38,
    dimScale = 0.985,
    activeScale = 1.022,
    distance = 22,
    scaleFrom = 0.92,
    exitFrames = 11,
    rampFrames = 6,
  } = {}
) => {
  const base = cues.map((cue, idx) =>
    getCueElementState(frame, fps, duration, cue, {
      distance,
      scaleFrom,
      activeScale,
      exitFrames,
      staggerExit: Math.min(4, idx),
      rampFrames,
    })
  );

  let groupHighlightMax = 0;
  for (let i = 0; i < base.length; i++) {
    if (base[i].highlightStrength > groupHighlightMax) {
      groupHighlightMax = base[i].highlightStrength;
    }
  }

  return base.map((st) => {
    const dimWeight = groupHighlightMax * (1 - st.highlightStrength);
    const siblingOpacity = interpolate(dimWeight, [0, 1], [1, dimOpacity], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const siblingScale = interpolate(dimWeight, [0, 1], [1, dimScale], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return {
      ...st,
      opacity: st.opacity * siblingOpacity,
      scale: st.scale * siblingScale,
    };
  });
};

/**
 * Compute entrance + smooth exit for a temporary explanatory Story Beat
 * (stickers / micro-illustrations filling empty canvas zones while narrating)
 * that disappears cleanly BEFORE the permanent card enters that space.
 */
export const getBeatState = (
  frame,
  fps,
  startSec,
  endSec,
  {
    enterDistance = 20,
    exitDistance = -14,
    scaleFrom = 0.9,
    exitScaleTo = 0.92,
    exitFrames = 9,
  } = {}
) => {
  const startF = Math.max(0, Math.round(startSec * fps));
  const endF = Math.max(startF + exitFrames + 2, Math.round(endSec * fps));
  if (frame < startF || frame >= endF) {
    return {
      visible: false,
      startFrame: startF,
      endFrame: endF,
      opacity: 0,
      translateY: enterDistance,
      scale: scaleFrom,
    };
  }

  const localF = frame - startF;
  const pEnter = spring({
    frame: localF,
    fps,
    config: { damping: 16, stiffness: 165, mass: 0.68 },
  });
  const enterOpacity = interpolate(pEnter, [0, 0.4, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterY = interpolate(pEnter, [0, 1], [enterDistance, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterScale = interpolate(pEnter, [0, 1], [scaleFrom, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitStart = Math.max(startF + 1, endF - Math.max(5, exitFrames));
  const pExit = interpolate(frame, [exitStart, endF], [0, 1], {
    easing: EXIT_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOpacity = interpolate(pExit, [0, 1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitY = interpolate(pExit, [0, 1], [0, exitDistance], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitScale = interpolate(pExit, [0, 1], [1, exitScaleTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return {
    visible: true,
    startFrame: startF,
    endFrame: endF,
    opacity: enterOpacity * exitOpacity,
    translateY: enterY + exitY,
    scale: enterScale * exitScale,
  };
};

