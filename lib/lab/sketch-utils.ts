import type { LabPoint2D } from "@/lib/lab/figure-render.mjs";

export type SketchTool = "pen" | "line" | "eraser";
export type SketchColor = "black" | "orange" | "green";

export type SketchPoint = {
  x: number;
  y: number;
};

export type SketchStroke =
  | {
      id: string;
      kind: "pen";
      color: SketchColor;
      points: SketchPoint[];
    }
  | {
      id: string;
      kind: "line";
      color: SketchColor;
      a: SketchPoint;
      b: SketchPoint;
    };

export const SKETCH_COLORS: Record<
  SketchColor,
  { hex: string; zh: string; en: string }
> = {
  black: { hex: "#111827", zh: "黑色", en: "Black" },
  orange: { hex: "#ea580c", zh: "橙色", en: "Orange" },
  green: { hex: "#15803d", zh: "綠色", en: "Green" },
};

const VISIBLE_VERTEX_RE = /^[A-Z][0-9']?$/;

/**
 * Snap a point in SVG viewBox coordinates to the nearest visible geometric
 * vertex within `threshold` SVG units. Hidden construction points (like
 * `tB1`, `B_dir`, `Rad`) are excluded so line drawing only snaps to real vertices.
 */
export function snapToNearestVertex(
  pt: SketchPoint,
  vertices: Record<string, LabPoint2D>,
  threshold = 14,
): { point: SketchPoint; snappedId: string | null } {
  let bestId: string | null = null;
  let bestPoint: SketchPoint = pt;
  let bestDist = threshold;

  for (const [id, v] of Object.entries(vertices)) {
    if (!VISIBLE_VERTEX_RE.test(id)) continue;
    const d = Math.hypot(v.x - pt.x, v.y - pt.y);
    if (d <= bestDist) {
      bestDist = d;
      bestId = id;
      bestPoint = { x: v.x, y: v.y };
    }
  }

  return { point: bestPoint, snappedId: bestId };
}

/**
 * Convert a list of freehand points into a smooth quadratic Bezier SVG path.
 */
export function pointsToSmoothSvgPath(points: SketchPoint[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) {
    const p = points[0];
    return `M ${p.x.toFixed(1)} ${p.y.toFixed(1)} L ${(p.x + 0.1).toFixed(1)} ${p.y.toFixed(1)}`;
  }
  if (points.length === 2) {
    return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)} L ${points[1].x.toFixed(1)} ${points[1].y.toFixed(1)}`;
  }

  const parts: string[] = [`M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`];
  for (let i = 1; i < points.length - 1; i += 1) {
    const midX = (points[i].x + points[i + 1].x) / 2;
    const midY = (points[i].y + points[i + 1].y) / 2;
    parts.push(
      `Q ${points[i].x.toFixed(1)} ${points[i].y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)}`,
    );
  }
  const last = points[points.length - 1];
  parts.push(`L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`);
  return parts.join(" ");
}

export function distancePointToSegment(
  p: SketchPoint,
  a: SketchPoint,
  b: SketchPoint,
): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-6) return Math.hypot(p.x - a.x, p.y - a.y);
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq));
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

function orientation(a: SketchPoint, b: SketchPoint, c: SketchPoint): number {
  return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

function onSegment(a: SketchPoint, b: SketchPoint, p: SketchPoint): boolean {
  return (
    p.x >= Math.min(a.x, b.x) - 1e-6 &&
    p.x <= Math.max(a.x, b.x) + 1e-6 &&
    p.y >= Math.min(a.y, b.y) - 1e-6 &&
    p.y <= Math.max(a.y, b.y) + 1e-6
  );
}

export function segmentsIntersect(
  a1: SketchPoint,
  a2: SketchPoint,
  b1: SketchPoint,
  b2: SketchPoint,
): boolean {
  const o1 = orientation(a1, a2, b1);
  const o2 = orientation(a1, a2, b2);
  const o3 = orientation(b1, b2, a1);
  const o4 = orientation(b1, b2, a2);

  if ((o1 > 0 && o2 < 0 || o1 < 0 && o2 > 0) && (o3 > 0 && o4 < 0 || o3 < 0 && o4 > 0)) {
    return true;
  }
  if (Math.abs(o1) < 1e-6 && onSegment(a1, a2, b1)) return true;
  if (Math.abs(o2) < 1e-6 && onSegment(a1, a2, b2)) return true;
  if (Math.abs(o3) < 1e-6 && onSegment(b1, b2, a1)) return true;
  if (Math.abs(o4) < 1e-6 && onSegment(b1, b2, a2)) return true;
  return false;
}

/**
 * Check whether an eraser point or drag segment `(from -> to)` hits a stroke
 * within `radius` SVG units.
 */
export function hitTestStroke(
  stroke: SketchStroke,
  from: SketchPoint,
  to: SketchPoint,
  radius = 12,
): boolean {
  if (stroke.kind === "line") {
    return (
      distancePointToSegment(to, stroke.a, stroke.b) <= radius ||
      distancePointToSegment(from, stroke.a, stroke.b) <= radius ||
      segmentsIntersect(from, to, stroke.a, stroke.b)
    );
  }

  const pts = stroke.points;
  if (pts.length === 0) return false;
  if (pts.length === 1) {
    return distancePointToSegment(pts[0], from, to) <= radius;
  }
  for (let i = 0; i < pts.length - 1; i += 1) {
    if (
      distancePointToSegment(to, pts[i], pts[i + 1]) <= radius ||
      distancePointToSegment(from, pts[i], pts[i + 1]) <= radius ||
      segmentsIntersect(from, to, pts[i], pts[i + 1])
    ) {
      return true;
    }
  }
  return false;
}
