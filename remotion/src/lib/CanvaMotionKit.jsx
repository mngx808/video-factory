import React, { useEffect, useMemo, useState } from "react";
import { Lottie } from "@remotion/lottie";
import {
  evolvePath,
  getLength,
  getPointAtLength,
  getTangentAtLength,
} from "@remotion/paths";
import rough from "roughjs";
import {
  Easing,
  cancelRender,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_AR, FONT_MONO } from "./tokens";
import { CANVA_BEZIER, CANVA_SPRINGS, STICKER_SHADOWS } from "./stickers/tokens";
import { createSeededRng } from "./stickers/pathMath";

/**
 * Curated Google Noto Animated Emoji Lottie stickers stored in remotion/public/stickers/*.json
 * Organized across 6 production categories (176 verified stickers).
 */
export const STICKER_CATEGORIES = {
  education: [
    "lightbulb",
    "books",
    "graduation_cap",
    "pencil",
    "writing_hand",
    "brain",
    "magnifying_glass",
    "laptop",
    "bar_chart",
    "alarm_clock",
    "hourglass",
    "hourglass_done",
    "question_mark",
    "interrobang",
    "speech_bubble",
    "linked_paperclips",
    "scissors",
    "infinity",
    "nerd",
    "monocle",
    "owl",
    "globe_africa",
    "globe_americas",
    "chess_pawn",
  ],
  tech_ai: [
    "robot",
    "gear",
    "zap",
    "rocket",
    "flying_saucer",
    "electric_plug",
    "battery_full",
    "battery_low",
    "optical_disk",
    "printer",
    "pager",
    "hammer_wrench",
    "locked",
    "chains",
    "broken_chain",
    "magic_wand",
    "crystal_ball",
    "television",
    "clapper",
    "film_frames",
    "camera",
    "camera_flash",
    "cloud",
    "cloud_lightning",
    "microbe",
    "globe_asia",
  ],
  business_money: [
    "money_wings",
    "money_face",
    "coin",
    "treasure",
    "gem",
    "chart_up",
    "chart_down",
    "balance_scale",
    "shopping_cart",
    "package_box",
    "delivery_truck",
    "megaphone",
    "target",
    "handshake",
    "trophy",
    "gold_medal",
    "silver_medal",
    "bronze_medal",
    "crown",
    "ballot_box",
    "wastebasket",
    "bellhop_bell",
    "tickets",
    "airplane",
    "airplane_departure",
    "house",
    "racing_car",
  ],
  reactions: [
    "clap",
    "thumbs_up",
    "thumbs_down",
    "thinking",
    "mind_blown",
    "fire",
    "hundred",
    "eyes",
    "eye",
    "muscle",
    "wave",
    "raised_hand",
    "raised_fist",
    "victory",
    "crossed_fingers",
    "snap_fingers",
    "pinched_fingers",
    "heart_hands",
    "raising_hands",
    "smile",
    "grin",
    "laughing",
    "wink",
    "heart_eyes",
    "star_struck",
    "sunglasses",
    "salute",
    "shushing",
    "raised_eyebrow",
    "rolling_eyes",
    "smirk",
    "relieved",
    "halo",
    "melting",
    "upside_down",
    "pleading",
    "astonished",
    "flushed",
    "screaming",
    "worried",
    "concerned",
    "cry",
    "loudly_crying",
    "angry",
    "cursing",
    "scrunched_eyes",
    "x_eyes",
    "red_heart",
    "green_heart",
    "blue_heart",
    "purple_heart",
    "beating_heart",
    "broken_heart",
  ],
  alerts_ui: [
    "bell",
    "police_light",
    "exclamation",
    "double_exclamation",
    "check_mark",
    "cross_mark",
    "warning",
    "stop_sign",
    "construction",
    "traffic_light",
    "sos_badge",
    "phone_off",
    "new_badge",
    "free_badge",
    "up_badge",
    "ok_badge",
    "cool_badge",
    "plus_sign",
    "bomb",
    "collision",
    "anger_bubble",
    "anchor",
  ],
  celebration: [
    "party_popper",
    "partying_face",
    "confetti_ball",
    "sparkles",
    "star",
    "glowing_star",
    "fireworks",
    "balloon",
    "wrapped_gift",
    "birthday_cake",
    "disco_ball",
    "sparkling_heart",
    "fire_heart",
    "comet",
    "rainbow",
    "sunrise",
    "sunset",
    "plant_sprout",
    "unicorn",
    "butterfly",
    "musical_notes",
    "drum",
    "trumpet",
    "snowflake",
  ],
};

export const STICKER_CATALOG = Object.values(STICKER_CATEGORIES).flat();

export const getStickersByCategory = (category) =>
  STICKER_CATEGORIES[category] || [];

const lottieCache = new Map();
const lottieInflight = new Map();

const loadLottieAsset = (name) => {
  if (lottieCache.has(name)) {
    return Promise.resolve(lottieCache.get(name));
  }
  if (lottieInflight.has(name)) {
    return lottieInflight.get(name);
  }
  const p = fetch(staticFile(`stickers/${name}.json`))
    .then((res) => {
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} loading stickers/${name}.json`);
      }
      return res.json();
    })
    .then((json) => {
      lottieCache.set(name, json);
      lottieInflight.delete(name);
      return json;
    })
    .catch((err) => {
      lottieInflight.delete(name);
      throw err;
    });
  lottieInflight.set(name, p);
  return p;
};

/**
 * Canva-style animated sticker wrapping @remotion/lottie with deterministic spring entrance,
 * fast ease-in exit, and cached staticFile() loading.
 */
export const AnimatedSticker = ({
  name = "lightbulb",
  size = 96,
  delay = 0,
  exitFrame = null,
  exitDuration = 9,
  scale = 1,
  rotateDeg = 0,
  loop = true,
  playbackRate = 1,
  entrance = "pop",
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const safeName = STICKER_CATALOG.includes(name) ? name : "lightbulb";

  const [animationData, setAnimationData] = useState(
    () => lottieCache.get(safeName) || null
  );
  const [handle] = useState(() =>
    lottieCache.has(safeName)
      ? null
      : delayRender(`Loading Lottie sticker: ${safeName}`)
  );

  useEffect(() => {
    if (lottieCache.has(safeName)) {
      setAnimationData(lottieCache.get(safeName));
      if (handle !== null) continueRender(handle);
      return;
    }
    let mounted = true;
    loadLottieAsset(safeName)
      .then((json) => {
        if (mounted) setAnimationData(json);
        if (handle !== null) continueRender(handle);
      })
      .catch((err) => {
        if (handle !== null) cancelRender(err);
      });
    return () => {
      mounted = false;
    };
  }, [safeName, handle]);

  if (!animationData) return null;
  if (entrance !== "none" && frame < delay) return null;
  if (exitFrame !== null && frame > exitFrame + exitDuration) return null;

  const localF = Math.max(0, frame - delay);
  const springCfg = CANVA_SPRINGS[entrance] || CANVA_SPRINGS.pop;
  const p =
    entrance === "none"
      ? 1
      : spring({ frame: localF, fps, config: springCfg });

  let enterScale = 1;
  let enterTy = 0;
  let enterRot = rotateDeg;
  let enterOp = 1;

  if (entrance === "pop") {
    enterScale = interpolate(p, [0, 1], [0.35, 1]);
    enterOp = interpolate(p, [0, 0.35, 1], [0, 1, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (entrance === "rise") {
    enterTy = interpolate(p, [0, 1], [26, 0]);
    enterScale = interpolate(p, [0, 1], [0.88, 1]);
    enterOp = interpolate(p, [0, 0.4, 1], [0, 1, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (entrance === "tumble") {
    enterRot = interpolate(p, [0, 1], [rotateDeg - 18, rotateDeg]);
    enterTy = interpolate(p, [0, 1], [22, 0]);
    enterScale = interpolate(p, [0, 1], [0.76, 1]);
    enterOp = interpolate(p, [0, 0.35, 1], [0, 1, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  let exitScale = 1;
  let exitOp = 1;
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
    exitScale = interpolate(ep, [0, 1], [1, 0.84], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    exitOp = interpolate(ep, [0, 1], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  const finalScale = scale * enterScale * exitScale;

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        opacity: enterOp * exitOp,
        transform: `translate3d(0, ${enterTy}px, 0) rotate(${enterRot}deg) scale(${finalScale})`,
        transformOrigin: "center center",
        pointerEvents: "none",
        ...style,
      }}
    >
      <Lottie
        animationData={animationData}
        loop={loop}
        playbackRate={playbackRate}
        style={{ width: size, height: size }}
      />
    </div>
  );
};

/**
 * RoughJS + @remotion/paths hand-drawn marker arrows ("curved", "straight") and callout ovals ("circle").
 * Uses deterministic seed so every frame renders identically across CI chunks.
 */
export const HandDrawnArrow = ({
  variant = "curved",
  x1 = 60,
  y1 = 120,
  x2 = 340,
  y2 = 120,
  curveOffset = -55,
  cx = 120,
  cy = 55,
  rx = 100,
  ry = 42,
  width = 400,
  height = 180,
  color = "#4F46E5",
  strokeWidth = 4,
  roughness = 1.6,
  bowing = 1.2,
  seed = 42,
  delay = 0,
  drawDuration = 18,
  headSize = 16,
  label = "",
  labelRtl = true,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const geometry = useMemo(() => {
    const gen = rough.generator({
      options: {
        seed,
        roughness,
        bowing,
        stroke: color,
        strokeWidth,
        fill: "none",
      },
    });

    if (variant === "circle") {
      const drawable = gen.ellipse(cx, cy, rx * 2, ry * 2, {
        seed,
        roughness,
        bowing,
        stroke: color,
        strokeWidth,
        fill: "none",
      });
      return {
        baseD: "",
        totalLen: 0,
        paths: gen.toPaths(drawable),
        headPaths: [],
        labelX: cx,
        labelY: Math.max(18, cy - ry - 18),
      };
    }

    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 + (variant === "straight" ? 0 : curveOffset);
    const baseD =
      variant === "straight"
        ? `M ${x1} ${y1} L ${x2} ${y2}`
        : `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;

    const drawable = gen.path(baseD, {
      seed,
      roughness,
      bowing,
      stroke: color,
      strokeWidth,
      fill: "none",
    });

    const headD = `M ${-headSize} ${-headSize * 0.56} L 0 0 L ${-headSize} ${headSize * 0.56}`;
    const headDrawable = gen.path(headD, {
      seed: seed + 19,
      roughness: Math.max(0.6, roughness * 0.7),
      bowing: 0.8,
      stroke: color,
      strokeWidth,
      fill: "none",
    });

    const totalLen = Math.max(1, getLength(baseD));
    const midPt = getPointAtLength(baseD, totalLen * 0.5);

    return {
      baseD,
      totalLen,
      paths: gen.toPaths(drawable),
      headPaths: gen.toPaths(headDrawable),
      labelX: midPt ? midPt.x : mx,
      labelY: (midPt ? midPt.y : my) - 24,
    };
  }, [variant, x1, y1, x2, y2, curveOffset, cx, cy, rx, ry, color, strokeWidth, roughness, bowing, seed, headSize]);

  if (frame < delay) return null;

  const progress = interpolate(
    frame,
    [delay, delay + Math.max(1, drawDuration)],
    [0, 1],
    {
      easing: Easing.bezier(...CANVA_BEZIER.easeOutExpo),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  let tipX = x2;
  let tipY = y2;
  let angleDeg = 0;
  if (variant !== "circle" && geometry.baseD) {
    const sampleDist = Math.max(0.5, geometry.totalLen * Math.max(0.02, progress));
    const pt = getPointAtLength(geometry.baseD, sampleDist);
    const tan = getTangentAtLength(geometry.baseD, sampleDist);
    if (pt) {
      tipX = pt.x;
      tipY = pt.y;
    }
    if (tan) {
      angleDeg = (Math.atan2(tan.y, tan.x) * 180) / Math.PI;
    }
  }

  const headScale =
    progress > 0.12
      ? spring({
          frame: Math.max(0, frame - (delay + Math.round(drawDuration * 0.2))),
          fps,
          config: CANVA_SPRINGS.pop,
        })
      : 0;

  const labelSpring = spring({
    frame: Math.max(0, frame - (delay + Math.round(drawDuration * 0.45))),
    fps,
    config: CANVA_SPRINGS.pop,
  });

  return (
    <div style={{ position: "relative", width: "100%", ...style }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: "100%", height: "auto", display: "block", overflow: "visible" }}
      >
        {geometry.paths.map((pInfo, idx) => {
          const evo = evolvePath(progress, pInfo.d);
          return (
            <path
              key={idx}
              d={pInfo.d}
              fill="none"
              stroke={pInfo.stroke || color}
              strokeWidth={pInfo.strokeWidth || strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={evo.strokeDasharray}
              strokeDashoffset={evo.strokeDashoffset}
            />
          );
        })}

        {variant !== "circle" && progress > 0.12 && (
          <g transform={`translate(${tipX}, ${tipY}) rotate(${angleDeg}) scale(${headScale})`}>
            {geometry.headPaths.map((hp, idx) => (
              <path
                key={idx}
                d={hp.d}
                fill="none"
                stroke={hp.stroke || color}
                strokeWidth={hp.strokeWidth || strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </g>
        )}

        {label && (
          <g
            transform={`translate(${geometry.labelX}, ${geometry.labelY}) scale(${interpolate(
              labelSpring,
              [0, 1],
              [0.6, 1]
            )})`}
            opacity={interpolate(labelSpring, [0, 0.4, 1], [0, 1, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          >
            <rect
              x="-88"
              y="-16"
              width="176"
              height="32"
              rx="16"
              fill="#FFFFFF"
              stroke={color}
              strokeWidth="2"
            />
            <text
              x="0"
              y="5"
              textAnchor="middle"
              direction={labelRtl ? "rtl" : "ltr"}
              fontFamily={labelRtl ? FONT_AR : FONT_MONO}
              fontSize="13.5"
              fontWeight="700"
              fill={color}
            >
              {label}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

const ConfettiPiece = ({ piece, triggerFrame, durationFrames }) => {
  const frame = useCurrentFrame();
  if (frame < triggerFrame || frame > triggerFrame + durationFrames) return null;

  const t = interpolate(
    frame,
    [triggerFrame, triggerFrame + Math.max(1, durationFrames)],
    [0, 1],
    {
      easing: Easing.bezier(...CANVA_BEZIER.easeOutExpo),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const op = interpolate(
    frame,
    [triggerFrame, triggerFrame + 4, triggerFrame + durationFrames],
    [0, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const tx = Math.cos(piece.angle) * piece.dist * t;
  const ty = Math.sin(piece.angle) * piece.dist * t + piece.gravity * t * t;
  const rot = piece.rotStart + piece.rotSpeed * t;
  const sc = interpolate(t, [0, 0.25, 1], [0.4, 1.05, 0.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <g
      opacity={op}
      transform={`translate(${tx}, ${ty}) rotate(${rot}) scale(${sc})`}
    >
      {piece.shape === "circle" ? (
        <circle cx="0" cy="0" r={piece.size * 0.45} fill={piece.color} />
      ) : piece.shape === "triangle" ? (
        <polygon
          points={`0,${-piece.size * 0.6} ${piece.size * 0.55},${piece.size * 0.45} ${-piece.size * 0.55},${piece.size * 0.45}`}
          fill={piece.color}
        />
      ) : (
        <rect
          x={-piece.size * 0.6}
          y={-piece.size * 0.35}
          width={piece.size * 1.2}
          height={piece.size * 0.7}
          rx="2"
          fill={piece.color}
        />
      )}
    </g>
  );
};

/**
 * Deterministic lightweight SVG confetti burst for wins, correct quiz answers, and CTA payoffs.
 */
export const ConfettiBurst = ({
  triggerFrame = 0,
  durationFrames = 32,
  count = 20,
  spread = 160,
  colors = ["#4F46E5", "#10B981", "#F59E0B", "#EF4444", "#0284C7", "#EC4899"],
  seed = 7,
  style = {},
}) => {
  const frame = useCurrentFrame();

  const pieces = useMemo(() => {
    const rng = createSeededRng(seed);
    const shapes = ["rect", "circle", "triangle"];
    const total = Math.max(4, count);
    return Array.from({ length: total }, (_, idx) => {
      const baseAngle = (idx / total) * Math.PI * 2;
      const jitterAngle = (rng() - 0.5) * 0.45;
      return {
        id: idx,
        angle: baseAngle + jitterAngle,
        dist: spread * (0.45 + rng() * 0.65),
        gravity: 24 + rng() * 36,
        size: 7 + rng() * 6,
        rotStart: rng() * 180,
        rotSpeed: 120 + rng() * 240,
        color: colors[idx % colors.length],
        shape: shapes[idx % shapes.length],
      };
    });
  }, [count, spread, colors, seed]);

  if (frame < triggerFrame || frame > triggerFrame + durationFrames) return null;

  const boxSize = spread * 2.4;
  const half = boxSize / 2;

  return (
    <svg
      width={boxSize}
      height={boxSize}
      viewBox={`${-half} ${-half} ${boxSize} ${boxSize}`}
      style={{
        display: "block",
        overflow: "visible",
        pointerEvents: "none",
        ...style,
      }}
    >
      {pieces.map((piece) => (
        <ConfettiPiece
          key={piece.id}
          piece={piece}
          triggerFrame={triggerFrame}
          durationFrames={durationFrames}
        />
      ))}
    </svg>
  );
};

const BadgeCheckSvg = ({ color = "#FFFFFF", size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
    <path
      d="M 4.5 10.5 L 8.2 14.2 L 15.5 6.5"
      stroke={color}
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const BadgeBellSvg = ({ color = "#FFFFFF", size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
    <path
      d="M10 3a4.5 4.5 0 0 0-4.5 4.5v3L4 13h12l-1.5-2.5v-3A4.5 4.5 0 0 0 10 3Zm-1.5 11.5a1.5 1.5 0 0 0 3 0"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Modern animated RTL social proof / notification / verified / reaction pill badge.
 */
export const SocialBadge = ({
  variant = "notification",
  label = "إشعار جديد",
  count = null,
  color = "#4F46E5",
  bg = "#FFFFFF",
  delay = 0,
  exitFrame = null,
  exitDuration = 9,
  stickerName = "",
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < delay) return null;
  if (exitFrame !== null && frame > exitFrame + exitDuration) return null;

  const localF = Math.max(0, frame - delay);
  const p = spring({
    frame: localF,
    fps,
    config: CANVA_SPRINGS.pop,
  });

  const sc = interpolate(p, [0, 1], [0.72, 1]);
  const ty = interpolate(p, [0, 1], [16, 0]);
  const op = interpolate(p, [0, 0.35, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let exitOp = 1;
  let exitSc = 1;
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
    exitOp = interpolate(ep, [0, 1], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    exitSc = interpolate(ep, [0, 1], [1, 0.88], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  const livePulse =
    variant === "live"
      ? 1 + 0.14 * Math.sin((localF / Math.max(1, fps * 0.8)) * Math.PI * 2)
      : 1;

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        background: bg,
        border: `2px solid ${color}`,
        borderRadius: 999,
        padding: "7px 15px",
        boxShadow: STICKER_SHADOWS.dieCut,
        opacity: op * exitOp,
        transform: `translate3d(0, ${ty}px, 0) scale(${sc * exitSc})`,
        fontFamily: FONT_AR,
        ...style,
      }}
    >
      {stickerName ? (
        <AnimatedSticker name={stickerName} size={28} delay={delay} entrance="none" />
      ) : variant === "verified" ? (
        <span
          style={{
            width: 24,
            height: 24,
            borderRadius: 999,
            background: color,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <BadgeCheckSvg color="#FFFFFF" size={14} />
        </span>
      ) : variant === "live" ? (
        <span
          style={{
            width: 11,
            height: 11,
            borderRadius: 999,
            background: color,
            transform: `scale(${livePulse})`,
            display: "inline-block",
            flexShrink: 0,
          }}
        />
      ) : (
        <span
          style={{
            width: 24,
            height: 24,
            borderRadius: 999,
            background: color,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <BadgeBellSvg color="#FFFFFF" size={14} />
        </span>
      )}

      {label && (
        <span
          style={{
            fontSize: 15,
            fontWeight: 900,
            color: "#0F172A",
            lineHeight: 1.2,
          }}
        >
          {label}
        </span>
      )}

      {count !== null && count !== undefined && (
        <span
          dir="ltr"
          style={{
            display: "inline-block",
            unicodeBidi: "isolate",
            fontVariantNumeric: "tabular-nums",
            fontFamily: FONT_MONO,
            fontSize: 13,
            fontWeight: 900,
            color: "#FFFFFF",
            background: color,
            borderRadius: 999,
            padding: "2px 9px",
            lineHeight: 1.3,
          }}
        >
          {count}
        </span>
      )}
    </div>
  );
};

/**
 * Procedural 16-bit WAV SFX catalog generated at build time by scripts/gen_ad_sfx.mjs
 * into remotion/public/sfx/*.wav (strictly separate from remotion/public/audio/ VO clips).
 */
export const SFX_CATALOG = {
  transitions: ["whoosh_fast", "whoosh_soft", "swoosh_in"],
  ui: ["pop", "bubble", "tick", "click"],
  feedback: ["chime", "success", "alert", "error_soft", "shimmer"],
  all: [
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
  ],
  defaultVolume: 0.16,
};

/**
 * Seamless ambient WAV background music loops generated by scripts/gen_ad_sfx.mjs
 * into remotion/public/music/*.wav. Always mix at 0.06-0.10 so Arabic VO stays crystal clear.
 */
export const MUSIC_CATALOG = {
  bg_tech_clean: {
    id: "bg_tech_clean",
    file: "music/bg_tech_clean.wav",
    mood: "Soft modern SaaS synth pulse",
    bpm: 120,
    durationSec: 16.0,
    defaultVolume: 0.08,
    volumeRange: [0.06, 0.1],
  },
  bg_explainer_calm: {
    id: "bg_explainer_calm",
    file: "music/bg_explainer_calm.wav",
    mood: "Warm minimal study/explainer pad",
    bpm: 90,
    durationSec: 16.0,
    defaultVolume: 0.08,
    volumeRange: [0.06, 0.1],
  },
  bg_upbeat_ad: {
    id: "bg_upbeat_ad",
    file: "music/bg_upbeat_ad.wav",
    mood: "Subtle energetic ad rhythm",
    bpm: 120,
    durationSec: 16.0,
    defaultVolume: 0.08,
    volumeRange: [0.06, 0.1],
  },
};
