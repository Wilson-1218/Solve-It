import type { LabPoint2D } from "@/lib/lab/figure-render.mjs";
import { applyOps, emptyDiagram } from "../../vendor/simple-diagram/index.mjs";
import type {
  CompiledArc,
  CompiledCircle,
  CompiledLabel,
  CompiledMotionScene,
  CompiledSegment,
  MotionClip,
  MotionTone,
  ViewBoxRect,
} from "./types";

export const MOTION_PALETTE: Record<
  MotionTone,
  { stroke: string; fill: string; glow: string; badge: string }
> = {
  given: {
    stroke: "#38bdf8",
    fill: "rgba(56, 189, 248, 0.18)",
    glow: "rgba(56, 189, 248, 0.45)",
    badge: "#e0f2fe",
  },
  target: {
    stroke: "#fb7185",
    fill: "rgba(251, 113, 133, 0.22)",
    glow: "rgba(251, 113, 133, 0.50)",
    badge: "#ffe4e6",
  },
  aux: {
    stroke: "#34d399",
    fill: "rgba(52, 211, 153, 0.18)",
    glow: "rgba(52, 211, 153, 0.45)",
    badge: "#d1fae5",
  },
  bridge: {
    stroke: "#fbbf24",
    fill: "rgba(251, 191, 36, 0.22)",
    glow: "rgba(251, 191, 36, 0.48)",
    badge: "#fef3c7",
  },
  derived: {
    stroke: "#c084fc",
    fill: "rgba(192, 132, 252, 0.22)",
    glow: "rgba(192, 132, 252, 0.48)",
    badge: "#f3e8ff",
  },
};

export function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0;
  return Math.max(0, Math.min(1, v));
}

export function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

type RawDiagramDoc = {
  points?: Array<{ id: string; x: number; y: number }>;
  circles?: Array<{ id?: string; centerId: string; throughId: string }>;
  sectors?: Array<{
    id?: string;
    centerId: string;
    startId: string;
    endId: string;
    style?: string;
    mode?: "arc" | "sector";
    reflex?: boolean;
    hidden?: boolean;
  }>;
  segments?: Array<{ id?: string; a: string; b: string; style?: string; hidden?: boolean }>;
  labels?: Array<{ pointId: string; text?: string; ox?: number; oy?: number; hidden?: boolean }>;
};

/**
 * Compile `Simple-Diagram` ops[] using the canonical headless kernel
 * into clean coordinates, circles, arcs, segments, labels, and aspect-locked fullViewBox.
 */
export function compileSimpleDiagramScene(
  baseOps: Array<Record<string, unknown>>,
): CompiledMotionScene {
  const doc = applyOps(emptyDiagram(), baseOps) as RawDiagramDoc;
  const points: Record<string, LabPoint2D> = {};
  for (const p of doc.points || []) {
    points[p.id] = { x: p.x, y: p.y };
  }

  const circles: CompiledCircle[] = [];
  for (const cir of doc.circles || []) {
    const c = points[cir.centerId];
    const t = points[cir.throughId];
    if (!c || !t) continue;
    circles.push({
      id: cir.id || cir.centerId,
      centerId: cir.centerId,
      cx: c.x,
      cy: c.y,
      r: Math.hypot(t.x - c.x, t.y - c.y),
    });
  }

  const arcs: CompiledArc[] = [];
  const arcBoundSamples: LabPoint2D[] = [];
  for (const sec of doc.sectors || []) {
    if (sec.hidden) continue;
    const c = points[sec.centerId];
    const s0 = points[sec.startId];
    const s1 = points[sec.endId];
    if (!c || !s0 || !s1) continue;
    const r = Math.hypot(s0.x - c.x, s0.y - c.y) || Math.hypot(s1.x - c.x, s1.y - c.y);
    if (r < 1e-3) continue;
    const a0 = Math.atan2(s0.y - c.y, s0.x - c.x);
    const a1 = Math.atan2(s1.y - c.y, s1.x - c.x);
    let delta = a1 - a0;
    while (delta <= -Math.PI) delta += Math.PI * 2;
    while (delta > Math.PI) delta -= Math.PI * 2;
    if (sec.reflex) {
      if (Math.abs(delta) < Math.PI) delta = delta > 0 ? delta - Math.PI * 2 : delta + Math.PI * 2;
    }
    const large = Math.abs(delta) > Math.PI ? 1 : 0;
    const sweep = delta < 0 ? 0 : 1;
    const d =
      sec.mode === "sector"
        ? `M ${c.x.toFixed(2)} ${c.y.toFixed(2)} L ${s0.x.toFixed(2)} ${s0.y.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 ${large} ${sweep} ${s1.x.toFixed(2)} ${s1.y.toFixed(2)} Z`
        : `M ${s0.x.toFixed(2)} ${s0.y.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 ${large} ${sweep} ${s1.x.toFixed(2)} ${s1.y.toFixed(2)}`;
    arcs.push({
      id: sec.id || `arc-${sec.centerId}-${sec.startId}-${sec.endId}`,
      centerId: sec.centerId,
      d,
      dashed: sec.style === "dashed" || sec.style === "dotted",
    });
    for (let k = 0; k <= 8; k += 1) {
      const ang = a0 + (delta * k) / 8;
      arcBoundSamples.push({ x: c.x + r * Math.cos(ang), y: c.y + r * Math.sin(ang) });
    }
  }

  const segments: CompiledSegment[] = (doc.segments || [])
    .filter((s) => !s.hidden && s.a && s.b)
    .map((s) => ({
      id: s.id || `${s.a}-${s.b}`,
      a: s.a,
      b: s.b,
      dashed: s.style === "dashed" || s.style === "dotted",
    }));

  const labels: CompiledLabel[] = (doc.labels || [])
    .filter((l) => !l.hidden && l.pointId && points[l.pointId])
    .map((l) => {
      const p = points[l.pointId];
      return {
        pointId: l.pointId,
        text: l.text || l.pointId,
        x: p.x + (l.ox || 0),
        y: p.y + (l.oy || 0),
      };
    });

  // Compute full viewBox from visible geometry
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  const expand = (x: number, y: number) => {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  };

  for (const lab of labels) {
    expand(lab.x - 14, lab.y - 14);
    expand(lab.x + 14, lab.y + 14);
  }
  for (const s of segments) {
    if (points[s.a]) expand(points[s.a].x, points[s.a].y);
    if (points[s.b]) expand(points[s.b].x, points[s.b].y);
  }
  for (const c of circles) {
    expand(c.cx - c.r, c.cy - c.r);
    expand(c.cx + c.r, c.cy + c.r);
  }
  for (const p of arcBoundSamples) {
    expand(p.x, p.y);
  }

  if (!Number.isFinite(minX)) {
    minX = 0;
    minY = 0;
    maxX = 600;
    maxY = 360;
  }

  const pad = 28;
  const fullViewBox: ViewBoxRect = {
    x: minX - pad,
    y: minY - pad,
    w: maxX - minX + pad * 2,
    h: maxY - minY + pad * 2,
  };

  return { points, circles, arcs, segments, labels, fullViewBox };
}

/**
 * Compute an aspect-preserving camera ViewBox around a subset of points
 * so zooming never stretches the SVG geometry.
 */
export function computeFocusViewBox(
  points: Record<string, LabPoint2D>,
  focusPointIds: string[] | undefined,
  fullViewBox: ViewBoxRect,
  pad = 42,
): ViewBoxRect {
  if (!focusPointIds || focusPointIds.length === 0) return fullViewBox;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const id of focusPointIds) {
    const p = points[id];
    if (!p) continue;
    minX = Math.min(minX, p.x);
    minY = Math.min(minY, p.y);
    maxX = Math.max(maxX, p.x);
    maxY = Math.max(maxY, p.y);
  }
  if (!Number.isFinite(minX)) return fullViewBox;

  let w = Math.max(140, maxX - minX + pad * 2);
  let h = Math.max(110, maxY - minY + pad * 2);
  const targetAspect = fullViewBox.w / fullViewBox.h;
  const boxAspect = w / h;
  if (boxAspect > targetAspect) {
    h = w / targetAspect;
  } else {
    w = h * targetAspect;
  }
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  // Clamp gently inside slightly padded full bounds
  const rawX = cx - w / 2;
  const rawY = cy - h / 2;
  return { x: rawX, y: rawY, w, h };
}

export function lerpViewBox(a: ViewBoxRect, b: ViewBoxRect, t: number): ViewBoxRect {
  const k = easeInOutCubic(t);
  return {
    x: a.x + (b.x - a.x) * k,
    y: a.y + (b.y - a.y) * k,
    w: a.w + (b.w - a.w) * k,
    h: a.h + (b.h - a.h) * k,
  };
}

export type AngleArcGeo = {
  cx: number;
  cy: number;
  startRad: number;
  sweepRad: number;
  bisectorRad: number;
  radius: number;
  /** Unsigned interior angle magnitude in degrees (0..180) */
  angleDeg: number;
  /** True when the geometric angle is within 0.8° of 90° */
  isRightAngle: boolean;
  /** Build wedge fill path at sweep fraction p in [0, 1] */
  wedgePath: (p: number) => string;
  /** Build arc stroke path at sweep fraction p in [0, 1] */
  arcPath: (p: number, rOverride?: number) => string;
  /** Build perpendicular right-angle square corner stroke (`┐`) at draw fraction p in [0, 1] */
  rightAnglePath: (p: number, sizeOverride?: number) => string;
  /** Build perpendicular right-angle square fill polygon at draw fraction p in [0, 1] */
  rightAngleFillPath: (p: number, sizeOverride?: number) => string;
  /** Label anchor outside the arc along true bisector */
  labelAnchor: (dist?: number, offset?: [number, number]) => LabPoint2D;
};

function normalizeSweep(start: number, end: number): number {
  let d = end - start;
  while (d <= -Math.PI) d += Math.PI * 2;
  while (d > Math.PI) d -= Math.PI * 2;
  return d;
}

export function computeAngleArcGeo(
  points: Record<string, LabPoint2D>,
  vertexId: string,
  arm1Id: string,
  arm2Id: string,
  radius = 28,
): AngleArcGeo | null {
  const v = points[vertexId];
  const p1 = points[arm1Id];
  const p2 = points[arm2Id];
  if (!v || !p1 || !p2) return null;

  const a1 = Math.atan2(p1.y - v.y, p1.x - v.x);
  const a2 = Math.atan2(p2.y - v.y, p2.x - v.x);
  const sweepRad = normalizeSweep(a1, a2);
  const bisectorRad = a1 + sweepRad / 2;
  const angleDeg = (Math.abs(sweepRad) * 180) / Math.PI;
  const isRightAngle = Math.abs(angleDeg - 90) < 0.8;

  const arcPt = (rad: number, r: number) => ({
    x: v.x + r * Math.cos(rad),
    y: v.y + r * Math.sin(rad),
  });

  const arcPath = (p: number, rOverride?: number) => {
    const frac = clamp01(p);
    if (frac <= 0.001) return "";
    const r = rOverride ?? radius;
    const endRad = a1 + sweepRad * frac;
    const pStart = arcPt(a1, r);
    const pEnd = arcPt(endRad, r);
    const largeArc = Math.abs(sweepRad * frac) > Math.PI ? 1 : 0;
    const sweepFlag = sweepRad >= 0 ? 1 : 0;
    return `M ${pStart.x.toFixed(2)} ${pStart.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} ${sweepFlag} ${pEnd.x.toFixed(2)} ${pEnd.y.toFixed(2)}`;
  };

  const wedgePath = (p: number) => {
    const frac = clamp01(p);
    if (frac <= 0.001) return "";
    const endRad = a1 + sweepRad * frac;
    const pStart = arcPt(a1, radius);
    const pEnd = arcPt(endRad, radius);
    const largeArc = Math.abs(sweepRad * frac) > Math.PI ? 1 : 0;
    const sweepFlag = sweepRad >= 0 ? 1 : 0;
    return `M ${v.x.toFixed(2)} ${v.y.toFixed(2)} L ${pStart.x.toFixed(2)} ${pStart.y.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} ${sweepFlag} ${pEnd.x.toFixed(2)} ${pEnd.y.toFixed(2)} Z`;
  };

  const rightAngleSquarePts = (sizeOverride?: number) => {
    const s = sizeOverride ?? Math.max(11, Math.min(radius * 0.68, 17));
    const u1x = Math.cos(a1);
    const u1y = Math.sin(a1);
    const u2x = Math.cos(a2);
    const u2y = Math.sin(a2);
    const s1 = { x: v.x + s * u1x, y: v.y + s * u1y };
    const sc = { x: v.x + s * (u1x + u2x), y: v.y + s * (u1y + u2y) };
    const s2 = { x: v.x + s * u2x, y: v.y + s * u2y };
    return { s1, sc, s2 };
  };

  const rightAnglePath = (p: number, sizeOverride?: number) => {
    const frac = clamp01(p);
    if (frac <= 0.001) return "";
    const { s1, sc, s2 } = rightAngleSquarePts(sizeOverride);
    if (frac <= 0.5) {
      const t = frac * 2;
      const mx = s1.x + (sc.x - s1.x) * t;
      const my = s1.y + (sc.y - s1.y) * t;
      return `M ${s1.x.toFixed(2)} ${s1.y.toFixed(2)} L ${mx.toFixed(2)} ${my.toFixed(2)}`;
    }
    const t = (frac - 0.5) * 2;
    const ex = sc.x + (s2.x - sc.x) * t;
    const ey = sc.y + (s2.y - sc.y) * t;
    return `M ${s1.x.toFixed(2)} ${s1.y.toFixed(2)} L ${sc.x.toFixed(2)} ${sc.y.toFixed(2)} L ${ex.toFixed(2)} ${ey.toFixed(2)}`;
  };

  const rightAngleFillPath = (p: number, sizeOverride?: number) => {
    const frac = clamp01(p);
    if (frac <= 0.001) return "";
    const { s1, sc, s2 } = rightAngleSquarePts(sizeOverride);
    if (frac <= 0.5) {
      const t = frac * 2;
      const mx = s1.x + (sc.x - s1.x) * t;
      const my = s1.y + (sc.y - s1.y) * t;
      return `M ${v.x.toFixed(2)} ${v.y.toFixed(2)} L ${s1.x.toFixed(2)} ${s1.y.toFixed(2)} L ${mx.toFixed(2)} ${my.toFixed(2)} Z`;
    }
    const t = (frac - 0.5) * 2;
    const ex = sc.x + (s2.x - sc.x) * t;
    const ey = sc.y + (s2.y - sc.y) * t;
    return `M ${v.x.toFixed(2)} ${v.y.toFixed(2)} L ${s1.x.toFixed(2)} ${s1.y.toFixed(2)} L ${sc.x.toFixed(2)} ${sc.y.toFixed(2)} L ${ex.toFixed(2)} ${ey.toFixed(2)} Z`;
  };

  const labelAnchor = (dist = radius + 16, offset?: [number, number]) => ({
    x: v.x + dist * Math.cos(bisectorRad) + (offset?.[0] ?? 0),
    y: v.y + dist * Math.sin(bisectorRad) + (offset?.[1] ?? 0),
  });

  return {
    cx: v.x,
    cy: v.y,
    startRad: a1,
    sweepRad,
    bisectorRad,
    radius,
    angleDeg,
    isRightAngle,
    wedgePath,
    arcPath,
    rightAnglePath,
    rightAngleFillPath,
    labelAnchor,
  };
}

function resolveArcSweep(
  circle: Pick<CompiledCircle, "cx" | "cy">,
  fromPt: LabPoint2D,
  toPt: LabPoint2D,
  viaPt?: LabPoint2D | null,
): { a1: number; sweep: number } {
  const TAU = Math.PI * 2;
  const a1 = Math.atan2(fromPt.y - circle.cy, fromPt.x - circle.cx);
  const a2 = Math.atan2(toPt.y - circle.cy, toPt.x - circle.cx);
  if (viaPt) {
    const av = Math.atan2(viaPt.y - circle.cy, viaPt.x - circle.cx);
    const ccw = (((a2 - a1) % TAU) + TAU) % TAU;
    const vCcw = (((av - a1) % TAU) + TAU) % TAU;
    const sweep = vCcw <= ccw ? ccw : -(TAU - ccw);
    return { a1, sweep };
  }
  return { a1, sweep: normalizeSweep(a1, a2) };
}

/** Build circle arc path between two points on circle, honoring optional `viaPt` for semicircles/major arcs. */
export function circleMinorArcPath(
  circle: Pick<CompiledCircle, "cx" | "cy" | "r">,
  fromPt: LabPoint2D,
  toPt: LabPoint2D,
  p = 1,
  viaPt?: LabPoint2D | null,
): string {
  const frac = clamp01(p);
  if (frac <= 0.001) return "";
  const { a1, sweep } = resolveArcSweep(circle, fromPt, toPt, viaPt);
  const end = a1 + sweep * frac;
  const x1 = circle.cx + circle.r * Math.cos(a1);
  const y1 = circle.cy + circle.r * Math.sin(a1);
  const x2 = circle.cx + circle.r * Math.cos(end);
  const y2 = circle.cy + circle.r * Math.sin(end);
  const large = Math.abs(sweep * frac) > Math.PI ? 1 : 0;
  const sweepFlag = sweep >= 0 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${circle.r} ${circle.r} 0 ${large} ${sweepFlag} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

/** Compute an outer label anchor along the midpoint ray of a circle arc. */
export function circleArcMidpoint(
  circle: Pick<CompiledCircle, "cx" | "cy" | "r">,
  fromPt: LabPoint2D,
  toPt: LabPoint2D,
  viaPt?: LabPoint2D | null,
  outerPad = 16,
): LabPoint2D {
  const { a1, sweep } = resolveArcSweep(circle, fromPt, toPt, viaPt);
  const mid = a1 + sweep / 2;
  const dist = circle.r + outerPad;
  return {
    x: circle.cx + dist * Math.cos(mid),
    y: circle.cy + dist * Math.sin(mid),
  };
}

/** Quadratic Bezier helper returning SVG path + exact point at t in [0, 1]. */
export function quadBezier(p0: LabPoint2D, p1: LabPoint2D, curveLift = -42) {
  const mx = (p0.x + p1.x) / 2;
  const my = (p0.y + p1.y) / 2;
  const dx = p1.x - p0.x;
  const dy = p1.y - p0.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const ctrl: LabPoint2D = {
    x: mx + nx * curveLift,
    y: my + ny * curveLift,
  };
  const d = `M ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} Q ${ctrl.x.toFixed(2)} ${ctrl.y.toFixed(2)} ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
  const at = (t: number): LabPoint2D => {
    const u = clamp01(t);
    const inv = 1 - u;
    return {
      x: inv * inv * p0.x + 2 * inv * u * ctrl.x + u * u * p1.x,
      y: inv * inv * p0.y + 2 * inv * u * ctrl.y + u * u * p1.y,
    };
  };
  return { d, ctrl, at };
}

export type ClipResolution = {
  clip: MotionClip;
  clipIndex: number;
  localTime: number;
  clipStartGlobal: number;
  clipEndGlobal: number;
  totalDuration: number;
};

export function resolveClipAtGlobalTime(
  clips: MotionClip[],
  globalTime: number,
): ClipResolution {
  const totalDuration = clips.reduce((acc, c) => acc + c.duration, 0);
  const clamped = Math.max(0, Math.min(totalDuration, globalTime));
  let cursor = 0;
  for (let i = 0; i < clips.length; i += 1) {
    const clip = clips[i];
    const next = cursor + clip.duration;
    if (clamped < next || i === clips.length - 1) {
      return {
        clip,
        clipIndex: i,
        localTime:
          i === clips.length - 1 && clamped >= totalDuration
            ? clip.duration
            : Math.min(clip.duration, Math.max(0, clamped - cursor)),
        clipStartGlobal: cursor,
        clipEndGlobal: next,
        totalDuration,
      };
    }
    cursor = next;
  }
  throw new Error("Empty clips array");
}
