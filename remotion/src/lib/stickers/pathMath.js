/**
 * Pure Deterministic SVG Path & Organic Hand-Drawn Geometry Math
 * Zero external dependencies, deterministic Mulberry32 PRNG, guaranteed finite coordinates.
 */

const round2 = (n) => (Number.isFinite(n) ? Math.round(n * 100) / 100 : 0);

/**
 * Deterministic Mulberry32 PRNG returning values in [0, 1).
 */
export const createSeededRng = (seed = 42) => {
  let state = (Math.floor(Number(seed) || 0) >>> 0) || 1;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export const evalQuad = (p0, p1, p2, t) => {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
};

export const evalQuadTangent = (p0, p1, p2, t) => {
  const u = 1 - t;
  return {
    x: 2 * u * (p1.x - p0.x) + 2 * t * (p2.x - p1.x),
    y: 2 * u * (p1.y - p0.y) + 2 * t * (p2.y - p1.y),
  };
};

export const evalCubic = (p0, p1, p2, p3, t) => {
  const u = 1 - t;
  const u2 = u * u;
  const t2 = t * t;
  return {
    x: u2 * u * p0.x + 3 * u2 * t * p1.x + 3 * u * t2 * p2.x + t2 * t * p3.x,
    y: u2 * u * p0.y + 3 * u2 * t * p1.y + 3 * u * t2 * p2.y + t2 * t * p3.y,
  };
};

export const evalCubicTangent = (p0, p1, p2, p3, t) => {
  const u = 1 - t;
  return {
    x: 3 * u * u * (p1.x - p0.x) + 6 * u * t * (p2.x - p1.x) + 3 * t * t * (p3.x - p2.x),
    y: 3 * u * u * (p1.y - p0.y) + 6 * u * t * (p2.y - p1.y) + 3 * t * t * (p3.y - p2.y),
  };
};

export const sampleQuadPoints = (p0, p1, p2, steps = 36) => {
  const safeSteps = Math.max(4, steps);
  const pts = [];
  for (let i = 0; i <= safeSteps; i++) {
    pts.push(evalQuad(p0, p1, p2, i / safeSteps));
  }
  return pts;
};

export const sampleCubicPoints = (p0, p1, p2, p3, steps = 44) => {
  const safeSteps = Math.max(4, steps);
  const pts = [];
  for (let i = 0; i <= safeSteps; i++) {
    pts.push(evalCubic(p0, p1, p2, p3, i / safeSteps));
  }
  return pts;
};

export const samplePolylineLength = (points = []) => {
  if (!points || points.length < 2) return 0;
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
  }
  return total;
};

export const samplePointAtProgress = (points = [], progress = 1) => {
  if (!points || points.length === 0) return { x: 0, y: 0, angleRad: 0 };
  if (points.length === 1) return { x: points[0].x, y: points[0].y, angleRad: 0 };

  const clamped = Math.max(0, Math.min(1, Number(progress) || 0));
  const segLens = [];
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    const l = Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
    segLens.push(l);
    total += l;
  }
  if (total < 1e-6) {
    return { x: points[0].x, y: points[0].y, angleRad: 0 };
  }

  const target = clamped * total;
  let acc = 0;
  for (let i = 0; i < segLens.length; i++) {
    const l = segLens[i];
    if (acc + l >= target || i === segLens.length - 1) {
      const a = points[i];
      const b = points[i + 1];
      const localT = l > 1e-6 ? Math.max(0, Math.min(1, (target - acc) / l)) : 1;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      return {
        x: a.x + dx * localT,
        y: a.y + dy * localT,
        angleRad: Math.atan2(dy, dx),
      };
    }
    acc += l;
  }

  const last = points[points.length - 1];
  const prev = points[points.length - 2];
  return {
    x: last.x,
    y: last.y,
    angleRad: Math.atan2(last.y - prev.y, last.x - prev.x),
  };
};

/**
 * Perturbs interior points perpendicular to local tangent for authentic hand-drawn ink wobble
 * while keeping start and end endpoints anchored.
 */
export const buildOrganicPolyline = (points = [], { roughness = 1.6, seed = 42 } = {}) => {
  if (!points || points.length < 2) return points || [];
  const rng = createSeededRng(seed);
  const lastIdx = points.length - 1;
  return points.map((pt, idx) => {
    if (idx === 0 || idx === lastIdx || roughness <= 0) {
      return { x: round2(pt.x), y: round2(pt.y) };
    }
    const prev = points[idx - 1];
    const next = points[idx + 1];
    const tx = next.x - prev.x;
    const ty = next.y - prev.y;
    const len = Math.hypot(tx, ty) || 1;
    const nx = -ty / len;
    const ny = tx / len;
    const envelope = Math.sin((idx / lastIdx) * Math.PI);
    const jitter = (rng() - 0.5) * 2 * roughness * (0.4 + 0.6 * envelope);
    const along = (rng() - 0.5) * 0.6 * roughness;
    return {
      x: round2(pt.x + nx * jitter + (tx / len) * along),
      y: round2(pt.y + ny * jitter + (ty / len) * along),
    };
  });
};

/**
 * Converts a polyline into a smooth quadratic midpoint SVG path string (M ... Q ... L ...).
 */
export const pointsToSmoothSvgPath = (points = []) => {
  if (!points || points.length === 0) return "";
  if (points.length === 1) return `M ${round2(points[0].x)} ${round2(points[0].y)}`;
  if (points.length === 2) {
    return `M ${round2(points[0].x)} ${round2(points[0].y)} L ${round2(points[1].x)} ${round2(points[1].y)}`;
  }

  let d = `M ${round2(points[0].x)} ${round2(points[0].y)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const curr = points[i];
    const next = points[i + 1];
    const mx = round2((curr.x + next.x) / 2);
    const my = round2((curr.y + next.y) / 2);
    d += ` Q ${round2(curr.x)} ${round2(curr.y)} ${mx} ${my}`;
  }
  const last = points[points.length - 1];
  d += ` L ${round2(last.x)} ${round2(last.y)}`;
  return d;
};

/**
 * Generates an SVG path for a hand-drawn arrowhead anchored at (tipX, tipY) pointing along angleRad.
 */
export const buildArrowHeadPath = (
  tipX,
  tipY,
  angleRad,
  { size = 14, style = "open_v", roughness = 0.8, seed = 7 } = {}
) => {
  const rng = createSeededRng(seed);
  const cos = Math.cos(angleRad);
  const sin = Math.sin(angleRad);
  const toWorld = (lx, ly) => ({
    x: round2(tipX + lx * cos - ly * sin),
    y: round2(tipY + lx * sin + ly * cos),
  });

  const jit = () => (rng() - 0.5) * roughness;

  if (style === "filled_sketch") {
    const p1 = toWorld(-size * 1.05, -size * 0.52 + jit());
    const p2 = toWorld(-size * 0.78, jit() * 0.5);
    const p3 = toWorld(-size * 1.05, size * 0.52 + jit());
    const tip = toWorld(0, 0);
    return {
      d: `M ${p1.x} ${p1.y} Q ${round2((p1.x + tip.x) / 2)} ${round2((p1.y + tip.y) / 2 + jit())} ${tip.x} ${tip.y} Q ${round2((p3.x + tip.x) / 2)} ${round2((p3.y + tip.y) / 2 + jit())} ${p3.x} ${p3.y} L ${p2.x} ${p2.y} Z`,
      filled: true,
    };
  }

  if (style === "double_chevron") {
    const a1 = toWorld(-size * 0.95, -size * 0.52 + jit());
    const t1 = toWorld(0, 0);
    const b1 = toWorld(-size * 0.95, size * 0.52 + jit());

    const a2 = toWorld(-size * 1.45, -size * 0.48 + jit());
    const t2 = toWorld(-size * 0.52, 0);
    const b2 = toWorld(-size * 1.45, size * 0.48 + jit());

    return {
      d: `M ${a1.x} ${a1.y} L ${t1.x} ${t1.y} L ${b1.x} ${b1.y} M ${a2.x} ${a2.y} L ${t2.x} ${t2.y} L ${b2.x} ${b2.y}`,
      filled: false,
    };
  }

  // Default: "open_v" hand-drawn marker chevron
  const wingTop = toWorld(-size, -size * 0.54 + jit());
  const wingBot = toWorld(-size * 1.04, size * 0.52 + jit());
  const midTop = toWorld(-size * 0.48, -size * 0.24 + jit() * 0.6);
  const midBot = toWorld(-size * 0.5, size * 0.24 + jit() * 0.6);
  const tip = toWorld(0, 0);

  return {
    d: `M ${wingTop.x} ${wingTop.y} Q ${midTop.x} ${midTop.y} ${tip.x} ${tip.y} Q ${midBot.x} ${midBot.y} ${wingBot.x} ${wingBot.y}`,
    filled: false,
  };
};

/**
 * Generates a Canva-style curly loop-de-loop arrow polyline connecting (x1, y1) -> (x2, y2).
 */
export const buildLoopArrowPoints = (
  x1,
  y1,
  x2,
  y2,
  { loopSize = 26, flip = false, steps = 54 } = {}
) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;
  const sign = flip ? -1 : 1;
  const px = -uy * sign;
  const py = ux * sign;

  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const r = Math.max(14, loopSize);

  const pts = [];
  const safeSteps = Math.max(24, steps);
  for (let i = 0; i <= safeSteps; i++) {
    const t = i / safeSteps;
    // Base smooth progression along vector + subtle arc
    const arcLift = Math.sin(t * Math.PI) * r * 0.75;
    let bx = x1 + dx * t + px * arcLift;
    let by = y1 + dy * t + py * arcLift;

    // Add centered curly loop around t in [0.22, 0.78]
    if (t >= 0.2 && t <= 0.8) {
      const lt = (t - 0.2) / 0.6;
      const theta = lt * Math.PI * 2;
      const env = Math.sin(lt * Math.PI);
      const loopOffsetAlong = -Math.sin(theta) * r * 0.95 * env;
      const loopOffsetPerp = (1 - Math.cos(theta)) * r * 0.72 * env;
      bx = mx + ux * (dx * (t - 0.5) * 0.85 + loopOffsetAlong) + px * (arcLift + loopOffsetPerp);
      by = my + uy * (dy * (t - 0.5) * 0.85 + loopOffsetAlong) + py * (arcLift + loopOffsetPerp);
    }

    pts.push({ x: round2(bx), y: round2(by) });
  }
  return pts;
};

/**
 * Generates an organic hand-drawn marker oval with natural start/end overshoot.
 */
export const buildHandDrawnEllipsePoints = (
  cx,
  cy,
  rx,
  ry,
  { overshootRad = 0.45, roughness = 1.8, seed = 19, steps = 48 } = {}
) => {
  const rng = createSeededRng(seed);
  const startAngle = -Math.PI * 0.75;
  const endAngle = startAngle + Math.PI * 2 + overshootRad;
  const safeSteps = Math.max(16, steps);
  const pts = [];

  for (let i = 0; i <= safeSteps; i++) {
    const t = i / safeSteps;
    const angle = startAngle + (endAngle - startAngle) * t;
    const spiralBias = (t - 0.5) * roughness * 1.4;
    const wobbleR = (rng() - 0.5) * 2 * roughness;
    const x = cx + Math.cos(angle) * (rx + spiralBias + wobbleR);
    const y = cy + Math.sin(angle) * (ry + spiralBias * 0.8 + wobbleR * 0.85);
    pts.push({ x: round2(x), y: round2(y) });
  }
  return pts;
};
