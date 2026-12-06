"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Eye, Layers, PinOff, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { RichMathText } from "@/components/rich-math-text";
import {
  angleWedgeGeometry,
  buildLabFigureModel,
  circleArcPath,
  computeLabCrop,
  computeLabPoints,
  equalTickPaths,
  type LabPoint2D,
  parallelChevronPaths,
  polygonCentroid,
  rightAngleSquarePath,
  segmentMidpoint,
} from "@/lib/lab/figure-render.mjs";
import type { HighlightSpec, HighlightTone, LabOverlaySpec } from "@/lib/lab/types";
import { cn } from "@/lib/utils";

export type PersistentOverlayItem = {
  id: string;
  highlightId: string;
  overlay: LabOverlaySpec;
};

const TONE_STYLE: Record<
  HighlightTone,
  { ink: string; fill: string; glow: string; badgeText: string }
> = {
  target: {
    ink: "#dc2626",
    fill: "rgba(220, 38, 38, 0.16)",
    glow: "rgba(220, 38, 38, 0.28)",
    badgeText: "#b91c1c",
  },
  primary: {
    ink: "#2563eb",
    fill: "rgba(37, 99, 235, 0.14)",
    glow: "rgba(37, 99, 235, 0.25)",
    badgeText: "#1d4ed8",
  },
  derived: {
    ink: "#7c3aed",
    fill: "rgba(124, 58, 237, 0.14)",
    glow: "rgba(124, 58, 237, 0.25)",
    badgeText: "#6d28d9",
  },
  secondary: {
    ink: "#d97706",
    fill: "rgba(217, 119, 6, 0.15)",
    glow: "rgba(217, 119, 6, 0.24)",
    badgeText: "#b45309",
  },
  auxiliary: {
    ink: "#059669",
    fill: "rgba(5, 150, 105, 0.14)",
    glow: "rgba(5, 150, 105, 0.25)",
    badgeText: "#047857",
  },
};

function clampScale(value: number) {
  return Math.min(3.5, Math.max(0.65, value));
}

function estimatePillWidth(label: string) {
  let units = 0;
  for (const ch of label) {
    units += /[\u3400-\u9fff]/.test(ch) ? 13 : 8.2;
  }
  return Math.max(30, units + 14);
}

function rayBucket(v: LabPoint2D, p: LabPoint2D) {
  const rad = (Math.atan2(p.y - v.y, p.x - v.x) + Math.PI * 2) % (Math.PI * 2);
  return Math.round(rad * 20) % Math.round(Math.PI * 40);
}

function angleKey(
  vertex: string,
  arm1: string,
  arm2: string,
  pts: Record<string, LabPoint2D | undefined>,
) {
  const v = pts[vertex];
  const p1 = pts[arm1];
  const p2 = pts[arm2];
  if (v && p1 && p2) {
    const b1 = rayBucket(v, p1);
    const b2 = rayBucket(v, p2);
    return `${vertex}:${Math.min(b1, b2)}-${Math.max(b1, b2)}`;
  }
  return `${vertex}:${[arm1, arm2].sort().join("-")}`;
}

function segmentKey(a: string, b: string) {
  return [a, b].sort().join("-");
}

function polygonKey(points: string[]) {
  return [...points].sort().join("-");
}

function OverlayElements({
  spec,
  pts,
  keyPrefix,
  isPersistent = false,
}: {
  spec: LabOverlaySpec;
  pts: Record<string, LabPoint2D | undefined>;
  keyPrefix: string;
  isPersistent?: boolean;
}) {
  return (
    <>
      {(spec.polygons || []).map((poly, index) => {
        const polyPts = poly.points
          .map((id) => pts[id])
          .filter((p): p is LabPoint2D => Boolean(p));
        if (polyPts.length < 3) return null;
        const style = TONE_STYLE[poly.tone];
        const pointsAttr = polyPts
          .map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`)
          .join(" ");
        const center = polygonCentroid(polyPts);
        const lx = center.x + (poly.labelOffset?.[0] || 0);
        const ly = center.y + (poly.labelOffset?.[1] || 0);
        const pillW = poly.label ? estimatePillWidth(poly.label) : 0;
        const hideShape = Boolean(poly.strokeHidden && poly.fillHidden);
        return (
          <g key={`${keyPrefix}-poly-${index}`}>
            {!hideShape ? (
              <polygon
                points={pointsAttr}
                fill={poly.fillHidden ? "none" : style.fill}
                stroke={poly.strokeHidden ? "none" : style.ink}
                strokeWidth={poly.strokeHidden ? 0 : 2.8}
                strokeLinejoin="round"
                strokeDasharray={poly.dashed ? "7 5" : undefined}
              />
            ) : null}
            {poly.label ? (
              <g transform={`translate(${lx.toFixed(2)}, ${ly.toFixed(2)})`}>
                <rect
                  x={-pillW / 2}
                  y={-11}
                  width={pillW}
                  height={22}
                  rx={6}
                  fill="#ffffff"
                  fillOpacity={0.94}
                  stroke={style.ink}
                  strokeWidth={1.3}
                />
                <text
                  x={0}
                  y={1}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={style.badgeText}
                  fontSize={12.5}
                  fontWeight={700}
                >
                  {poly.label}
                </text>
              </g>
            ) : null}
          </g>
        );
      })}

      {(spec.circleArcs || []).map((arc, index) => {
        const center = pts[arc.centerId];
        const from = pts[arc.from];
        const to = pts[arc.to];
        if (!center || !from || !to) return null;
        const style = TONE_STYLE[arc.tone];
        const geom = circleArcPath(center, from, to, Boolean(arc.major));
        const dx = geom.midX - center.x;
        const dy = geom.midY - center.y;
        const len = Math.hypot(dx, dy) || 1;
        const lx = geom.midX + (dx / len) * 18 + (arc.labelOffset?.[0] || 0);
        const ly = geom.midY + (dy / len) * 18 + (arc.labelOffset?.[1] || 0);
        const pillW = arc.label ? estimatePillWidth(arc.label) : 0;
        return (
          <g key={`${keyPrefix}-carc-${index}`}>
            <path
              d={geom.path}
              fill="none"
              stroke={style.glow}
              strokeWidth={8}
              strokeLinecap="round"
            />
            <path
              d={geom.path}
              fill="none"
              stroke={style.ink}
              strokeWidth={3.6}
              strokeLinecap="round"
            />
            {arc.label ? (
              <g transform={`translate(${lx.toFixed(2)}, ${ly.toFixed(2)})`}>
                <rect
                  x={-pillW / 2}
                  y={-11}
                  width={pillW}
                  height={22}
                  rx={6}
                  fill="#ffffff"
                  fillOpacity={0.95}
                  stroke={style.ink}
                  strokeWidth={1.3}
                />
                <text
                  x={0}
                  y={1}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={style.badgeText}
                  fontSize={12}
                  fontWeight={700}
                >
                  {arc.label}
                </text>
              </g>
            ) : null}
          </g>
        );
      })}

      {(spec.segments || []).map((seg, index) => {
        const a = pts[seg.a];
        const b = pts[seg.b];
        if (!a || !b) return null;
        const style = TONE_STYLE[seg.tone];
        const chevrons = seg.parallelCount
          ? parallelChevronPaths(a, b, seg.parallelCount, 9)
          : [];
        const ticks = seg.tickCount
          ? equalTickPaths(a, b, seg.tickCount, 8)
          : [];
        const mid = segmentMidpoint(a, b, seg.labelOffset);
        const pillW = seg.label ? estimatePillWidth(seg.label) : 0;
        return (
          <g key={`${keyPrefix}-seg-${index}`}>
            {!seg.strokeHidden ? (
              <>
                {!isPersistent ? (
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={style.glow}
                    strokeWidth={8}
                    strokeLinecap="round"
                  />
                ) : null}
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={style.ink}
                  strokeWidth={isPersistent ? 2.2 : 3.5}
                  strokeLinecap="round"
                  strokeDasharray={seg.dashed ? "8 5" : undefined}
                  className={seg.dashed ? "lab-hl-dash" : undefined}
                />
              </>
            ) : null}
            {chevrons.map((d, ci) => (
              <g key={`ch-${ci}`}>
                {seg.strokeHidden ? (
                  <path
                    d={d}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth={5.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : null}
                <path
                  d={d}
                  fill="none"
                  stroke={style.ink}
                  strokeWidth={seg.strokeHidden ? 2.8 : 2.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            ))}
            {ticks.map((d, ti) => (
              <g key={`tk-${ti}`}>
                {seg.strokeHidden ? (
                  <path
                    d={d}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth={5.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : null}
                <path
                  d={d}
                  fill="none"
                  stroke={style.ink}
                  strokeWidth={seg.strokeHidden ? 2.8 : 2.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            ))}
            {seg.label ? (
              <g transform={`translate(${mid.x.toFixed(2)}, ${mid.y.toFixed(2)})`}>
                <rect
                  x={-pillW / 2}
                  y={-11}
                  width={pillW}
                  height={22}
                  rx={6}
                  fill="#ffffff"
                  fillOpacity={0.95}
                  stroke={style.ink}
                  strokeWidth={1.3}
                />
                <text
                  x={0}
                  y={1}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={style.badgeText}
                  fontSize={12}
                  fontWeight={700}
                >
                  {seg.label}
                </text>
              </g>
            ) : null}
          </g>
        );
      })}

      {(spec.angles || []).map((ang, index) => {
        const v = pts[ang.vertex];
        const a1 = pts[ang.arm1];
        const a2 = pts[ang.arm2];
        if (!v || !a1 || !a2) return null;
        const style = TONE_STYLE[ang.tone];
        if (ang.rightAngle) {
          const sq = rightAngleSquarePath(v, a1, a2, ang.radius ?? 14);
          const lx = sq.labelX + (ang.labelOffset?.[0] || 0);
          const ly = sq.labelY + (ang.labelOffset?.[1] || 0);
          return (
            <g key={`${keyPrefix}-ang-${index}`}>
              <path d={sq.wedgePath} fill={style.fill} stroke="none" />
              <path
                d={sq.squarePath}
                fill="none"
                stroke={style.ink}
                strokeWidth={2.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {ang.label ? (
                <text
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={style.badgeText}
                  stroke="#ffffff"
                  strokeWidth={4.8}
                  strokeLinejoin="round"
                  paintOrder="stroke fill"
                  fontSize={13.5}
                  fontWeight={700}
                >
                  {ang.label}
                </text>
              ) : null}
            </g>
          );
        }
        const geom = angleWedgeGeometry(
          v,
          a1,
          a2,
          ang.radius ?? 28,
          20,
          Boolean(ang.reflex),
        );
        const lx = geom.labelX + (ang.labelOffset?.[0] || 0);
        const ly = geom.labelY + (ang.labelOffset?.[1] || 0);
        return (
          <g key={`${keyPrefix}-ang-${index}`}>
            <path d={geom.wedgePath} fill={style.fill} stroke="none" />
            <path
              d={geom.arcPath}
              fill="none"
              stroke={style.ink}
              strokeWidth={2.8}
              strokeLinecap="round"
            />
            {ang.doubleArc ? (
              <path
                d={geom.doubleArcPath}
                fill="none"
                stroke={style.ink}
                strokeWidth={2.2}
                strokeLinecap="round"
              />
            ) : null}
            {ang.label ? (
              <text
                x={lx}
                y={ly}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={style.badgeText}
                stroke="#ffffff"
                strokeWidth={4.8}
                strokeLinejoin="round"
                paintOrder="stroke fill"
                fontSize={13.5}
                fontWeight={700}
              >
                {ang.label}
              </text>
            ) : null}
          </g>
        );
      })}

      {(spec.points || []).map((pt, index) => {
        const coord = pts[pt.id];
        if (!coord) return null;
        const style = TONE_STYLE[pt.tone];
        const lx = coord.x + (pt.labelOffset ? pt.labelOffset[0] : 0);
        const ly = coord.y + (pt.labelOffset ? pt.labelOffset[1] : -16);
        return (
          <g key={`${keyPrefix}-pt-${index}`}>
            {!pt.dotHidden ? (
              <>
                <circle
                  cx={coord.x}
                  cy={coord.y}
                  r={11}
                  fill={style.fill}
                  stroke={style.ink}
                  strokeWidth={2}
                  className="lab-hl-ring"
                />
                <circle cx={coord.x} cy={coord.y} r={4.2} fill={style.ink} />
              </>
            ) : null}
            {pt.label ? (
              <text
                x={lx}
                y={ly}
                textAnchor="middle"
                dominantBaseline={pt.labelOffset ? "middle" : undefined}
                fill={style.badgeText}
                stroke="#ffffff"
                strokeWidth={4}
                paintOrder="stroke fill"
                fontFamily={pt.dotHidden ? "var(--font-serif)" : undefined}
                fontStyle={pt.dotHidden ? "italic" : undefined}
                fontSize={pt.dotHidden ? 17 : 12.5}
                fontWeight={pt.dotHidden ? 600 : 700}
              >
                {pt.label}
              </text>
            ) : null}
          </g>
        );
      })}
    </>
  );
}

export function LabFigureCanvas({
  templateOps,
  allPossibleMarkOps,
  activeMarkOps,
  persistentItems = [],
  directMarkCount = 0,
  auxLineCount = 0,
  activeHighlight,
  isPinned,
  onClearPin,
  locale,
}: {
  templateOps: unknown[];
  allPossibleMarkOps: Array<Record<string, unknown>>;
  activeMarkOps: Array<Record<string, unknown>>;
  persistentItems?: PersistentOverlayItem[];
  directMarkCount?: number;
  auxLineCount?: number;
  activeHighlight: HighlightSpec | null;
  isPinned: boolean;
  onClearPin: () => void;
  locale: "zh-HK" | "en";
}) {
  const zh = locale === "zh-HK";
  const [hiddenAtCount, setHiddenAtCount] = useState<number | null>(null);
  const totalMarkCount = persistentItems.length + activeMarkOps.length;
  const showMarks = totalMarkCount > 0 && hiddenAtCount !== totalMarkCount;

  const fixedCrop = useMemo(
    () => computeLabCrop(templateOps, allPossibleMarkOps),
    [templateOps, allPossibleMarkOps],
  );

  const model = useMemo(
    () => buildLabFigureModel(templateOps, showMarks ? activeMarkOps : [], fixedCrop),
    [templateOps, activeMarkOps, showMarks, fixedCrop],
  );

  const overlayPts = useMemo(
    () =>
      allPossibleMarkOps.length > 0
        ? computeLabPoints(templateOps, allPossibleMarkOps, fixedCrop)
        : model.pointsById,
    [templateOps, allPossibleMarkOps, fixedCrop, model.pointsById],
  );

  const filteredPersistent = useMemo(() => {
    const claimedAngles = new Set<string>();
    const claimedSegChevrons = new Set<string>();
    const claimedSegTicks = new Set<string>();
    const claimedSegLabels = new Set<string>();
    const claimedPolyLabels = new Set<string>();
    const claimedPoints = new Set<string>();

    if (activeHighlight) {
      for (const a of activeHighlight.angles || []) {
        claimedAngles.add(angleKey(a.vertex, a.arm1, a.arm2, overlayPts));
      }
      for (const s of activeHighlight.segments || []) {
        if (s.parallelCount) claimedSegChevrons.add(segmentKey(s.a, s.b));
        if (s.tickCount) claimedSegTicks.add(segmentKey(s.a, s.b));
        if (s.label) claimedSegLabels.add(segmentKey(s.a, s.b));
      }
      for (const p of activeHighlight.polygons || []) {
        if (p.label) claimedPolyLabels.add(polygonKey(p.points));
      }
      for (const pt of activeHighlight.points || []) {
        claimedPoints.add(pt.id);
      }
    }

    for (const op of activeMarkOps) {
      if (op.op === "addLabel" && typeof op.pointId === "string") {
        claimedPoints.add(op.pointId);
      }
    }

    const revOut: PersistentOverlayItem[] = [];
    for (let i = persistentItems.length - 1; i >= 0; i -= 1) {
      const item = persistentItems[i];
      if (activeHighlight && item.highlightId === activeHighlight.id) continue;

      const angles = (item.overlay.angles || []).filter(
        (a) => !claimedAngles.has(angleKey(a.vertex, a.arm1, a.arm2, overlayPts)),
      );
      const segments = (item.overlay.segments || [])
        .map((s) => {
          const sk = segmentKey(s.a, s.b);
          return {
            ...s,
            parallelCount: claimedSegChevrons.has(sk) ? undefined : s.parallelCount,
            tickCount: claimedSegTicks.has(sk) ? undefined : s.tickCount,
            label: claimedSegLabels.has(sk) ? undefined : s.label,
          };
        })
        .filter((s) => !(s.strokeHidden && !s.parallelCount && !s.tickCount && !s.label));
      const polygons = (item.overlay.polygons || [])
        .map((p) => {
          const pk = polygonKey(p.points);
          return {
            ...p,
            label: claimedPolyLabels.has(pk) ? undefined : p.label,
          };
        })
        .filter((p) => !(p.strokeHidden && p.fillHidden && !p.label));
      const points = (item.overlay.points || []).filter((pt) => !claimedPoints.has(pt.id));

      for (const a of angles) claimedAngles.add(angleKey(a.vertex, a.arm1, a.arm2, overlayPts));
      for (const s of segments) {
        const sk = segmentKey(s.a, s.b);
        if (s.parallelCount) claimedSegChevrons.add(sk);
        if (s.tickCount) claimedSegTicks.add(sk);
        if (s.label) claimedSegLabels.add(sk);
      }
      for (const p of polygons) {
        if (p.label) claimedPolyLabels.add(polygonKey(p.points));
      }
      for (const pt of points) claimedPoints.add(pt.id);

      const hasAny =
        angles.length > 0 ||
        segments.length > 0 ||
        polygons.length > 0 ||
        points.length > 0 ||
        (item.overlay.circleArcs?.length ?? 0) > 0;
      if (!hasAny) continue;

      revOut.push({
        ...item,
        overlay: {
          ...item.overlay,
          angles,
          segments,
          polygons,
          points,
        },
      });
    }
    return revOut.reverse();
  }, [persistentItems, activeHighlight, overlayPts, activeMarkOps]);

  const viewportRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ scale: 1, x: 0, y: 0 });
  const viewRef = useRef(view);
  useEffect(() => {
    viewRef.current = view;
  }, [view]);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{
    dist: number;
    scale: number;
    x: number;
    y: number;
    mx: number;
    my: number;
  } | null>(null);

  useEffect(() => {
    const node = viewportRef.current;
    if (!node) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = node.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      setView((current) => {
        const next = clampScale(current.scale * (event.deltaY < 0 ? 1.12 : 1 / 1.12));
        const ratio = next / current.scale;
        return {
          scale: next,
          x: px - ratio * (px - current.x),
          y: py - ratio * (py - current.y),
        };
      });
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, []);

  function zoomBy(factor: number) {
    const rect = viewportRef.current?.getBoundingClientRect();
    const px = rect ? rect.width / 2 : 0;
    const py = rect ? rect.height / 2 : 0;
    setView((current) => {
      const next = clampScale(current.scale * factor);
      const ratio = next / current.scale;
      return {
        scale: next,
        x: px - ratio * (px - current.x),
        y: py - ratio * (py - current.y),
      };
    });
  }

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const rect = event.currentTarget.getBoundingClientRect();
      pinch.current = {
        dist: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        scale: viewRef.current.scale,
        x: viewRef.current.x,
        y: viewRef.current.y,
        mx: (a.x + b.x) / 2 - rect.left,
        my: (a.y + b.y) / 2 - rect.top,
      };
    }
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const prev = pointers.current.get(event.pointerId);
    if (!prev) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size >= 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const rect = event.currentTarget.getBoundingClientRect();
      const mx = (a.x + b.x) / 2 - rect.left;
      const my = (a.y + b.y) / 2 - rect.top;
      const next = clampScale(pinch.current.scale * (dist / pinch.current.dist));
      const ratio = next / pinch.current.scale;
      setView({
        scale: next,
        x: mx - ratio * (pinch.current.mx - pinch.current.x),
        y: my - ratio * (pinch.current.my - pinch.current.y),
      });
      return;
    }
    setView((current) => ({
      ...current,
      x: current.x + event.clientX - prev.x,
      y: current.y + event.clientY - prev.y,
    }));
  }

  function onPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    pointers.current.delete(event.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
  }

  const pts = overlayPts;
  const markedLabel =
    auxLineCount > 0
      ? zh
        ? `已標資料 ＋ 輔助線 (${auxLineCount})`
        : `Marked + Aux (${auxLineCount})`
      : zh
        ? `已標直接資料 (${directMarkCount || persistentItems.length})`
        : `Marked Givens (${directMarkCount || persistentItems.length})`;

  return (
    <div className="lab-figure-stage sketch flex flex-col gap-3 p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            className={cn(
              "inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-medium transition-colors",
              !showMarks
                ? "border-[#111827] bg-[#111827] text-white"
                : "border-border bg-white text-foreground hover:bg-muted",
            )}
            onClick={() => setHiddenAtCount(totalMarkCount)}
          >
            <Eye className="size-3.5" aria-hidden="true" />
            {zh ? "原題圖" : "Original"}
          </button>
          <button
            type="button"
            disabled={totalMarkCount === 0}
            className={cn(
              "inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-45",
              showMarks
                ? auxLineCount > 0
                  ? "border-[#dc2626] bg-[#dc2626] text-white"
                  : "border-[#2563eb] bg-[#2563eb] text-white"
                : "border-[#fecaca] bg-white text-[#b91c1c] hover:bg-[#fef2f2]",
            )}
            onClick={() => setHiddenAtCount(null)}
          >
            <Layers className="size-3.5" aria-hidden="true" />
            {markedLabel}
          </button>
          {showMarks && auxLineCount > 0 ? (
            <span className="hidden text-[11px] text-muted-foreground sm:inline">
              {persistentItems.some((item) => item.id.startsWith("fwd-"))
                ? zh
                  ? "🔵 直接資料 · 🟣 訂選推導 · 🔴 新添輔助線"
                  : "🔵 Givens · 🟣 Pinned derived · 🔴 New aux"
                : zh
                  ? "🔵 直接資料 · 🔴 新添輔助線"
                  : "🔵 Givens · 🔴 New aux"}
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            className="inline-flex size-7 items-center justify-center rounded border bg-white text-foreground hover:bg-muted"
            onClick={() => zoomBy(1.18)}
            aria-label={zh ? "放大圖形" : "Zoom in"}
          >
            <ZoomIn className="size-3.5" />
          </button>
          <button
            type="button"
            className="inline-flex size-7 items-center justify-center rounded border bg-white text-foreground hover:bg-muted"
            onClick={() => zoomBy(1 / 1.18)}
            aria-label={zh ? "縮小圖形" : "Zoom out"}
          >
            <ZoomOut className="size-3.5" />
          </button>
          <button
            type="button"
            className="inline-flex h-7 items-center gap-1 rounded border bg-white px-2 text-xs text-foreground hover:bg-muted"
            onClick={() => setView({ scale: 1, x: 0, y: 0 })}
          >
            <RotateCcw className="size-3" aria-hidden="true" />
            100%
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        className="relative cursor-grab touch-none overflow-hidden rounded border border-border/60 bg-white active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
            transformOrigin: "0 0",
          }}
        >
          <div
            className="relative mx-auto w-full"
            style={{
              aspectRatio: `${model.viewWidth} / ${model.viewHeight}`,
              maxHeight: "min(62vh, 580px)",
              maxWidth: `calc(min(62vh, 580px) * ${model.viewHeight > 0 ? model.viewWidth / model.viewHeight : 1})`,
            }}
          >
            <div
              className="lab-base-svg w-full select-none"
              dangerouslySetInnerHTML={{ __html: model.svg }}
            />
            <svg
              viewBox={model.viewBox}
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              {showMarks && filteredPersistent.length > 0 ? (
                <g
                  className="lab-persistent-layer transition-opacity duration-150"
                  style={activeHighlight ? { opacity: 0.85 } : undefined}
                >
                  {filteredPersistent.map((item) => (
                    <g key={item.id}>
                      <OverlayElements spec={item.overlay} pts={pts} keyPrefix={item.id} isPersistent />
                    </g>
                  ))}
                </g>
              ) : null}

              {activeHighlight ? (
                <g key={activeHighlight.id} className="lab-hl-layer">
                  <OverlayElements spec={activeHighlight} pts={pts} keyPrefix="hl" />
                </g>
              ) : null}
            </svg>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "rounded border px-3 py-2 text-xs leading-5 transition-colors",
          activeHighlight
            ? "border-[#111827]/25 bg-white text-foreground"
            : "border-border/70 bg-muted/40 text-muted-foreground",
        )}
      >
        {activeHighlight ? (
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <span className="mr-1.5 inline-block size-2 rounded-full bg-[#7c3aed] align-middle" />
              <RichMathText text={activeHighlight.caption[locale]} />
            </div>
            {isPinned ? (
              <button
                type="button"
                onClick={onClearPin}
                className="inline-flex shrink-0 items-center gap-1 rounded border border-border bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-foreground hover:bg-muted"
              >
                <PinOff className="size-3" aria-hidden="true" />
                {zh ? "取消釘選" : "Unpin"}
              </button>
            ) : null}
          </div>
        ) : (
          <div className="flex items-start justify-between gap-2">
            <p className="min-w-0 flex-1">
              {zh
                ? "把滑鼠移到右方任何條件或理由膠囊，左側圖形會即時高亮對應部分；在「順向計算」訂選步驟可累積保留算出的數值。"
                : "Hover any cue or reason pill on the right to highlight it here; pinning steps in Forward Solve accumulates their computed values."}
            </p>
            {isPinned ? (
              <button
                type="button"
                onClick={onClearPin}
                className="inline-flex shrink-0 items-center gap-1 rounded border border-border bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-foreground hover:bg-muted"
              >
                <PinOff className="size-3" aria-hidden="true" />
                {zh ? "清除訂選" : "Clear pins"}
              </button>
            ) : null}
          </div>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border/50 pt-1.5 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <span className="size-2 rounded-full bg-[#2563eb]" />
            {zh ? "題幹資料" : "Givens"}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="size-2 rounded-full bg-[#7c3aed]" />
            {zh ? "推導／計出" : "Derived"}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="size-2 rounded-full bg-[#d97706]" />
            {zh ? "對照角／弧" : "Reference"}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="size-2 rounded-full bg-[#059669]" />
            {zh ? "輔助線" : "Auxiliary"}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="size-2 rounded-full bg-[#dc2626]" />
            {zh ? "所求目標" : "Target"}
          </span>
        </div>
      </div>
    </div>
  );
}
