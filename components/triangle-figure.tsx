import type { TriangleFigure } from "@/lib/catalogue/types";

type Point = { x: number; y: number };
type Slot = "A" | "B" | "C";

function sketchPoints(figure: TriangleFigure): Record<Slot, Point> {
  const origin = { x: 72, y: 210 };
  const baseWidth = 250;
  if (!figure.sketch) {
    return {
      A: { x: 64, y: 210 },
      B: { x: 318, y: 210 },
      C: { x: 168, y: 52 },
    };
  }
  const radians = (figure.sketch.angleA * Math.PI) / 180;
  const scale = baseWidth / figure.sketch.sideC;
  return {
    A: origin,
    B: { x: origin.x + figure.sketch.sideC * scale, y: origin.y },
    C: {
      x: origin.x + Math.cos(radians) * figure.sketch.sideB * scale,
      y: origin.y - Math.sin(radians) * figure.sketch.sideB * scale,
    },
  };
}

function midpoint(a: Point, b: Point): Point {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

function push(from: Point, away: Point, amount: number): Point {
  const dx = from.x - away.x;
  const dy = from.y - away.y;
  const length = Math.hypot(dx, dy) || 1;
  return { x: from.x + (dx / length) * amount, y: from.y + (dy / length) * amount };
}

function interiorArc(vertex: Point, arm1: Point, arm2: Point, centroid: Point, radius: number) {
  const start = Math.atan2(arm1.y - vertex.y, arm1.x - vertex.x);
  const end = Math.atan2(arm2.y - vertex.y, arm2.x - vertex.x);
  const counterclockwise = (end - start + Math.PI * 2) % (Math.PI * 2);
  const sweeps = [counterclockwise, counterclockwise - Math.PI * 2];
  let sweep = sweeps[0];
  let nearest = Number.POSITIVE_INFINITY;
  for (const candidate of sweeps) {
    const mid = start + candidate / 2;
    const x = vertex.x + Math.cos(mid) * radius;
    const y = vertex.y + Math.sin(mid) * radius;
    const distance = Math.hypot(x - centroid.x, y - centroid.y);
    if (distance < nearest) {
      nearest = distance;
      sweep = candidate;
    }
  }
  const steps = 16;
  const samples: Point[] = [];
  for (let index = 0; index <= steps; index += 1) {
    const angle = start + (sweep * index) / steps;
    samples.push({
      x: vertex.x + Math.cos(angle) * radius,
      y: vertex.y + Math.sin(angle) * radius,
    });
  }
  const labelAngle = start + sweep / 2;
  return {
    d: samples.map((sample, index) => `${index === 0 ? "M" : "L"} ${sample.x} ${sample.y}`).join(" "),
    label: {
      x: vertex.x + Math.cos(labelAngle) * (radius + 24),
      y: vertex.y + Math.sin(labelAngle) * (radius + 18),
    },
  };
}

const opposite: Record<Slot, [Slot, Slot]> = {
  A: ["B", "C"],
  B: ["A", "C"],
  C: ["A", "B"],
};

export function TriangleSketch({ figure }: { figure: TriangleFigure }) {
  const points = sketchPoints(figure);
  const centroid = {
    x: (points.A.x + points.B.x + points.C.x) / 3,
    y: (points.A.y + points.B.y + points.C.y) / 3,
  };
  const foot = { x: points.C.x, y: points.A.y };
  const vertexLabels = {
    A: push(points.A, centroid, 30),
    B: push(points.B, centroid, 30),
    C: push(points.C, centroid, 28),
  };
  const sideAnchors = {
    c: sidePoint(points.A, points.B, centroid, figure.altitudeToSideC ? foot : undefined),
    b: sidePoint(points.A, points.C, centroid),
    a: sidePoint(points.B, points.C, centroid),
  };
  const angles = (["A", "B", "C"] as const)
    .filter((slot) => figure.angleLabels?.[slot])
    .map((slot) => {
      const [arm1, arm2] = opposite[slot];
      return {
        slot,
        text: figure.angleLabels?.[slot] ?? "",
        ...interiorArc(points[slot], points[arm1], points[arm2], centroid, 26),
      };
    });
  const markers = [
    ...Object.values(points),
    ...Object.values(vertexLabels),
    ...Object.values(sideAnchors),
    ...angles.map((angle) => angle.label),
  ];
  const minX = Math.min(...markers.map((point) => point.x)) - 16;
  const minY = Math.min(...markers.map((point) => point.y)) - 16;
  const maxX = Math.max(...markers.map((point) => point.x)) + 16;
  const maxY = Math.max(...markers.map((point) => point.y)) + 16;
  const towardA = points.A.x < foot.x ? -1 : 1;

  return (
    <svg
      viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`}
      className="mx-auto h-auto w-full max-w-xl"
      role="img"
    >
      <polygon
        points={`${points.A.x},${points.A.y} ${points.B.x},${points.B.y} ${points.C.x},${points.C.y}`}
        className="fill-[oklch(0.94_0.03_190)] stroke-[oklch(0.38_0.05_195)]"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {figure.altitudeToSideC ? (
        <line
          x1={points.C.x}
          y1={points.C.y}
          x2={foot.x}
          y2={foot.y}
          className="stroke-[oklch(0.48_0.12_25)]"
          strokeWidth="1.75"
          strokeDasharray="5 4"
        />
      ) : null}
      {figure.altitudeToSideC ? (
        <path
          d={`M ${foot.x} ${foot.y - 12} L ${foot.x + towardA * 12} ${foot.y - 12} L ${foot.x + towardA * 12} ${foot.y}`}
          className="stroke-[oklch(0.48_0.12_25)]"
          strokeWidth="1.5"
          fill="none"
        />
      ) : null}
      {angles.map((angle) => (
        <path
          key={angle.slot}
          d={angle.d}
          className="stroke-[oklch(0.38_0.05_195)]"
          strokeWidth="1.5"
          fill="none"
        />
      ))}
      <Vertex name={figure.vertexLabels.A} point={vertexLabels.A} />
      <Vertex name={figure.vertexLabels.B} point={vertexLabels.B} />
      <Vertex name={figure.vertexLabels.C} point={vertexLabels.C} />
      {figure.sideLabels?.a ? <Measure label={figure.sideLabels.a} point={sideAnchors.a} /> : null}
      {figure.sideLabels?.b ? <Measure label={figure.sideLabels.b} point={sideAnchors.b} /> : null}
      {figure.sideLabels?.c ? <Measure label={figure.sideLabels.c} point={sideAnchors.c} /> : null}
      {angles.map((angle) => (
        <Measure key={`${angle.slot}-label`} label={angle.text} point={angle.label} />
      ))}
      {figure.altitudeToSideC && figure.altitudeFootLabel ? (
        <Measure label={figure.altitudeFootLabel} point={{ x: foot.x - 16, y: foot.y + 22 }} />
      ) : null}
    </svg>
  );
}

function sidePoint(a: Point, b: Point, centroid: Point, avoid?: Point): Point {
  let anchor = midpoint(a, b);
  if (avoid) {
    const farther = Math.hypot(a.x - avoid.x, a.y - avoid.y) > Math.hypot(b.x - avoid.x, b.y - avoid.y) ? a : b;
    anchor = { x: anchor.x * 0.35 + farther.x * 0.65, y: anchor.y * 0.35 + farther.y * 0.65 };
  }
  return push(anchor, centroid, 28);
}

function Vertex({ name, point }: { name: string; point: Point }) {
  return (
    <text x={point.x} y={point.y} textAnchor="middle" dominantBaseline="middle" className="fill-[oklch(0.28_0.025_250)] font-serif text-[18px]">
      {name}
    </text>
  );
}

function Measure({ label, point }: { label: string; point: Point }) {
  return (
    <text x={point.x} y={point.y} textAnchor="middle" dominantBaseline="middle" className="fill-[oklch(0.4_0.02_250)] text-[13px]">
      {label}
    </text>
  );
}
