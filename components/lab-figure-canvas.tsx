"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  Check,
  Eraser,
  Eye,
  EyeOff,
  Flag,
  Focus,
  Layers,
  Pen,
  Pencil,
  Pin,
  PinOff,
  RotateCcw,
  Ruler,
  Slash,
  Trash2,
  Undo2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  angleWedgeGeometry,
  buildLabFigureModel,
  circleArcPath,
  computeLabCrop,
  computeLabPoints,
  curvedRegionPath,
  equalTickPaths,
  type LabPoint2D,
  parallelChevronPaths,
  polygonCentroid,
  rightAngleSquarePath,
  segmentMidpoint,
} from "@/lib/lab/figure-render.mjs";
import {
  collectOverlayObstacleBoxes,
  computeSvgCalloutPlacement,
  type SvgCalloutData,
} from "@/lib/lab/callout-utils";
import {
  extractHighlightVertexIds,
  normalizeHighlightForStage,
  resolveOverlayForLocale,
  type GuidedStage,
} from "@/lib/lab/highlight-sanitize";
import {
  hitTestStroke,
  pointsToSmoothSvgPath,
  SKETCH_COLORS,
  snapToNearestVertex,
  type SketchColor,
  type SketchPoint,
  type SketchStroke,
  type SketchTool,
} from "@/lib/lab/sketch-utils";
import type {
  HighlightArrowAnchor,
  HighlightSpec,
  HighlightTone,
  LabOverlaySpec,
  ResolvedOverlaySpec,
} from "@/lib/lab/types";
import { cn } from "@/lib/utils";

export type PersistentOverlayItem = {
  id: string;
  highlightId: string;
  overlay: LabOverlaySpec;
  isRatioScale?: boolean;
};

type ResolvedPersistentOverlayItem = {
  id: string;
  highlightId: string;
  overlay: ResolvedOverlaySpec;
  isRatioScale?: boolean;
};

const EMPTY_GIVEN_NUMBERS: ReadonlySet<string> = new Set();

const TONE_STYLE: Record<
  HighlightTone,
  { ink: string; fill: string; glow: string; badgeText: string }
> = {
  target: {
    ink: "#e11d48",
    fill: "rgba(225, 29, 72, 0.16)",
    glow: "rgba(225, 29, 72, 0.28)",
    badgeText: "#be123c",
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
    fill: "rgba(245, 158, 11, 0.16)",
    glow: "rgba(245, 158, 11, 0.22)",
    badgeText: "#b45309",
  },
  auxiliary: {
    ink: "#059669",
    fill: "rgba(5, 150, 105, 0.14)",
    glow: "rgba(5, 150, 105, 0.24)",
    badgeText: "#047857",
  },
};

function clampScale(value: number) {
  return Math.min(3.5, Math.max(0.65, value));
}

function estimatePillWidth(label: string) {
  let units = 0;
  for (const ch of label) {
    units += /[\u3400-\u9fff]/.test(ch) ? 13 : ch === "△" ? 11.5 : 8.2;
  }
  return Math.max(30, units + 14);
}

function renderSvgLabel(text: string, baseFontSize: number) {
  if (!text.includes("△")) return text;
  const triSize = Math.round((baseFontSize * 1.28) * 10) / 10;
  return text.split("△").map((part, i) => (
    <tspan key={i}>
      {i > 0 ? <tspan fontSize={triSize}>△</tspan> : null}
      {part}
    </tspan>
  ));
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

function sectorKey(sec: {
  kind?: "sector" | "segment";
  centerId: string;
  from: string;
  to: string;
  via?: string;
  major?: boolean;
  clockwise?: boolean;
}) {
  return [
    sec.kind || "sector",
    sec.centerId,
    [sec.from, sec.to].sort().join("-"),
    sec.via || "",
    sec.major ? "major" : "minor",
    sec.clockwise === undefined ? "" : sec.clockwise ? "cw" : "ccw",
  ].join(":");
}

export type QaOffsetCommitPayload = {
  elementKey: string;
  elementDesc: string;
  labelText: string;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  dx: number;
  dy: number;
};

type QaDragStartArgs = {
  elementKey: string;
  elementDesc: string;
  labelText: string;
  x0: number;
  y0: number;
};

type QaDragController = {
  enabled: boolean;
  getOffset: (elementKey: string) => { dx: number; dy: number };
  onPointerDown: (
    event: ReactPointerEvent<SVGGElement | SVGTextElement>,
    args: QaDragStartArgs,
  ) => void;
};

function OverlayElements({
  spec,
  pts,
  circles,
  keyPrefix,
  isPersistent = false,
  isRatioScale = false,
  skipAngleLabels = false,
  renderLayer = "all",
  dualMarkSegments,
  qaDrag,
}: {
  spec: ResolvedOverlaySpec;
  pts: Record<string, LabPoint2D | undefined>;
  circles?: Array<{ id: string; centerId: string; cx: number; cy: number; r: number }>;
  keyPrefix: string;
  isPersistent?: boolean;
  isRatioScale?: boolean;
  skipAngleLabels?: boolean;
  renderLayer?: "all" | "geometry" | "labels";
  dualMarkSegments?: Set<string>;
  qaDrag?: QaDragController;
}) {
  const dragEnabled = Boolean(qaDrag?.enabled);
  const qaStyle = dragEnabled
    ? ({ pointerEvents: "all", cursor: "move" } as const)
    : undefined;
  const showGeometry = renderLayer === "all" || renderLayer === "geometry";
  const showLabels = renderLayer === "all" || renderLayer === "labels";
  const seenChevronSegs = new Set<string>();

  return (
    <>
      {showGeometry
        ? (spec.circles || []).map((cir, index) => {
            const match = circles?.find((c) => c.centerId === cir.centerId);
            if (!match) return null;
            const style = TONE_STYLE[cir.tone];
            return (
              <g key={`${keyPrefix}-cir-${index}`}>
                <circle
                  cx={match.cx}
                  cy={match.cy}
                  r={match.r}
                  fill="none"
                  stroke={style.glow}
                  strokeWidth={8}
                />
                <circle
                  cx={match.cx}
                  cy={match.cy}
                  r={match.r}
                  fill="none"
                  stroke={style.ink}
                  strokeWidth={3.4}
                />
              </g>
            );
          })
        : null}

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
        const baseX = center.x + (poly.labelOffset?.[0] || 0);
        const baseY = center.y + (poly.labelOffset?.[1] || 0);
        const elemKey = `${keyPrefix}:poly:${poly.points.join("")}:${poly.label || index}`;
        const off = qaDrag?.getOffset(elemKey) || { dx: 0, dy: 0 };
        const lx = baseX + off.dx;
        const ly = baseY + off.dy;
        const pillW = poly.label ? estimatePillWidth(poly.label) : 0;
        const hideShape = Boolean(poly.strokeHidden && poly.fillHidden);

        // Optional short leader line from offset external pill back to polygon interior
        let leaderLine: { x1: number; y1: number; x2: number; y2: number } | null = null;
        if (showLabels && poly.leader && poly.label) {
          const ldx = center.x - lx;
          const ldy = center.y - ly;
          const dist = Math.hypot(ldx, ldy);
          if (dist > 18) {
            const ux = ldx / dist;
            const uy = ldy / dist;
            const startPad = Math.min(dist * 0.4, pillW * 0.38);
            const endPad = Math.max(8, dist * 0.14);
            leaderLine = {
              x1: lx + ux * startPad,
              y1: ly + uy * startPad,
              x2: center.x - ux * endPad,
              y2: center.y - uy * endPad,
            };
          }
        }

        return (
          <g key={`${keyPrefix}-poly-${index}`}>
            {showGeometry && !hideShape ? (
              <polygon
                points={pointsAttr}
                fill={poly.fillHidden ? "none" : style.fill}
                stroke={poly.strokeHidden ? "none" : style.ink}
                strokeWidth={poly.strokeHidden ? 0 : 2.8}
                strokeLinejoin="round"
                strokeDasharray={poly.dashed ? "7 5" : undefined}
              />
            ) : null}
            {leaderLine ? (
              <g className="lab-poly-leader">
                <line
                  x1={leaderLine.x1}
                  y1={leaderLine.y1}
                  x2={leaderLine.x2}
                  y2={leaderLine.y2}
                  stroke="#ffffff"
                  strokeWidth={3.6}
                  strokeLinecap="round"
                />
                <line
                  x1={leaderLine.x1}
                  y1={leaderLine.y1}
                  x2={leaderLine.x2}
                  y2={leaderLine.y2}
                  stroke={style.ink}
                  strokeWidth={1.6}
                  strokeDasharray="3 2.5"
                  strokeLinecap="round"
                />
                <circle cx={leaderLine.x2} cy={leaderLine.y2} r={2.6} fill={style.ink} />
              </g>
            ) : null}
            {showLabels && poly.label ? (
              <g
                transform={`translate(${lx.toFixed(2)}, ${ly.toFixed(2)})`}
                style={qaStyle}
                data-qa-draggable={dragEnabled ? elemKey : undefined}
                onPointerDown={
                  dragEnabled
                    ? (e) =>
                        qaDrag?.onPointerDown(e, {
                          elementKey: elemKey,
                          elementDesc: `形狀標籤 \`${poly.label}\` (多邊形 \`${poly.points.join("")}\`)`,
                          labelText: poly.label!,
                          x0: baseX,
                          y0: baseY,
                        })
                    : undefined
                }
              >
                <rect
                  x={-pillW / 2}
                  y={-11}
                  width={pillW}
                  height={22}
                  rx={6}
                  fill="#ffffff"
                  fillOpacity={0.95}
                  stroke={dragEnabled && (off.dx !== 0 || off.dy !== 0) ? "#d97706" : style.ink}
                  strokeWidth={dragEnabled ? 1.8 : 1.3}
                  strokeDasharray={dragEnabled ? "3 2" : undefined}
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
                  {renderSvgLabel(poly.label, 12.5)}
                </text>
              </g>
            ) : null}
          </g>
        );
      })}

      {(spec.sectors || []).map((sec, index) => {
        const center = pts[sec.centerId];
        const from = pts[sec.from];
        const to = pts[sec.to];
        if (!center || !from || !to) return null;
        const via = sec.via ? pts[sec.via] : undefined;
        const geom = curvedRegionPath(center, from, to, {
          kind: sec.kind,
          major: Boolean(sec.major),
          via: via || null,
          clockwise: sec.clockwise,
        });
        const style = TONE_STYLE[sec.tone];
        const baseX = geom.centerX + (sec.labelOffset?.[0] || 0);
        const baseY = geom.centerY + (sec.labelOffset?.[1] || 0);
        const elemKey = `${keyPrefix}:sec:${sec.kind || "sector"}:${sec.centerId}:${sec.from}-${sec.to}:${sec.label || index}`;
        const off = qaDrag?.getOffset(elemKey) || { dx: 0, dy: 0 };
        const lx = baseX + off.dx;
        const ly = baseY + off.dy;
        const pillW = sec.label ? estimatePillWidth(sec.label) : 0;
        const hideShape = Boolean(sec.strokeHidden && sec.fillHidden);

        let leaderLine: { x1: number; y1: number; x2: number; y2: number } | null = null;
        if (showLabels && sec.leader && sec.label) {
          const ldx = geom.centerX - lx;
          const ldy = geom.centerY - ly;
          const dist = Math.hypot(ldx, ldy);
          if (dist > 18) {
            const ux = ldx / dist;
            const uy = ldy / dist;
            const startPad = Math.min(dist * 0.4, pillW * 0.38);
            const endPad = Math.max(8, dist * 0.14);
            leaderLine = {
              x1: lx + ux * startPad,
              y1: ly + uy * startPad,
              x2: geom.centerX - ux * endPad,
              y2: geom.centerY - uy * endPad,
            };
          }
        }

        return (
          <g key={`${keyPrefix}-sec-${index}`} data-testid="lab-overlay-sector">
            {showGeometry && !hideShape ? (
              <path
                d={geom.path}
                fill={sec.fillHidden ? "none" : style.fill}
                stroke={sec.strokeHidden ? "none" : style.ink}
                strokeWidth={sec.strokeHidden ? 0 : 2.8}
                strokeLinejoin="round"
                strokeDasharray={sec.dashed ? "7 5" : undefined}
              />
            ) : null}
            {leaderLine ? (
              <g className="lab-poly-leader">
                <line
                  x1={leaderLine.x1}
                  y1={leaderLine.y1}
                  x2={leaderLine.x2}
                  y2={leaderLine.y2}
                  stroke="#ffffff"
                  strokeWidth={3.6}
                  strokeLinecap="round"
                />
                <line
                  x1={leaderLine.x1}
                  y1={leaderLine.y1}
                  x2={leaderLine.x2}
                  y2={leaderLine.y2}
                  stroke={style.ink}
                  strokeWidth={1.6}
                  strokeDasharray="3 2.5"
                  strokeLinecap="round"
                />
                <circle cx={leaderLine.x2} cy={leaderLine.y2} r={2.6} fill={style.ink} />
              </g>
            ) : null}
            {showLabels && sec.label ? (
              <g
                transform={`translate(${lx.toFixed(2)}, ${ly.toFixed(2)})`}
                style={qaStyle}
                data-qa-draggable={dragEnabled ? elemKey : undefined}
                onPointerDown={
                  dragEnabled
                    ? (e) =>
                        qaDrag?.onPointerDown(e, {
                          elementKey: elemKey,
                          elementDesc: `扇/弓形標籤 \`${sec.label}\` (\`${sec.centerId}${sec.from}${sec.to}\`)`,
                          labelText: sec.label!,
                          x0: baseX,
                          y0: baseY,
                        })
                    : undefined
                }
              >
                <rect
                  x={-pillW / 2}
                  y={-11}
                  width={pillW}
                  height={22}
                  rx={6}
                  fill="#ffffff"
                  fillOpacity={0.95}
                  stroke={dragEnabled && (off.dx !== 0 || off.dy !== 0) ? "#d97706" : style.ink}
                  strokeWidth={dragEnabled ? 1.8 : 1.3}
                  strokeDasharray={dragEnabled ? "3 2" : undefined}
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
                  {renderSvgLabel(sec.label, 12.5)}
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
        const baseX = geom.midX + (dx / len) * 18 + (arc.labelOffset?.[0] || 0);
        const baseY = geom.midY + (dy / len) * 18 + (arc.labelOffset?.[1] || 0);
        const elemKey = `${keyPrefix}:arc:${arc.from}-${arc.to}:${arc.label || index}`;
        const off = qaDrag?.getOffset(elemKey) || { dx: 0, dy: 0 };
        const lx = baseX + off.dx;
        const ly = baseY + off.dy;
        const pillW = arc.label ? estimatePillWidth(arc.label) : 0;
        return (
          <g key={`${keyPrefix}-carc-${index}`}>
            {showGeometry ? (
              <>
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
              </>
            ) : null}
            {showLabels && arc.label ? (
              <g
                transform={`translate(${lx.toFixed(2)}, ${ly.toFixed(2)})`}
                style={qaStyle}
                data-qa-draggable={dragEnabled ? elemKey : undefined}
                onPointerDown={
                  dragEnabled
                    ? (e) =>
                        qaDrag?.onPointerDown(e, {
                          elementKey: elemKey,
                          elementDesc: `圓弧標籤 \`${arc.label}\` (弧 \`${arc.from}${arc.to}\`)`,
                          labelText: arc.label!,
                          x0: baseX,
                          y0: baseY,
                        })
                    : undefined
                }
              >
                <rect
                  x={-pillW / 2}
                  y={-11}
                  width={pillW}
                  height={22}
                  rx={6}
                  fill="#ffffff"
                  fillOpacity={0.95}
                  stroke={dragEnabled && (off.dx !== 0 || off.dy !== 0) ? "#d97706" : style.ink}
                  strokeWidth={dragEnabled ? 1.8 : 1.3}
                  strokeDasharray={dragEnabled ? "3 2" : undefined}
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
        const sk = segmentKey(seg.a, seg.b);
        const dual = Boolean(
          dualMarkSegments?.has(sk) || (seg.parallelCount && seg.tickCount),
        );
        const pPos = seg.parallelPos ?? (dual ? (seg.a < seg.b ? 0.44 : 0.56) : 0.5);
        const tPos = seg.tickPos ?? (dual ? (seg.a < seg.b ? 0.56 : 0.44) : 0.5);
        let chevrons: string[] = [];
        if (showGeometry && seg.parallelCount && !seenChevronSegs.has(sk)) {
          seenChevronSegs.add(sk);
          chevrons = parallelChevronPaths(a, b, seg.parallelCount, 9, pPos);
        }
        const ticks = showGeometry && seg.tickCount ? equalTickPaths(a, b, seg.tickCount, 8, tPos) : [];
        const mid = segmentMidpoint(a, b, seg.labelOffset);
        const elemKey = `${keyPrefix}:seg:${seg.a}-${seg.b}:${seg.label || index}`;
        const off = qaDrag?.getOffset(elemKey) || { dx: 0, dy: 0 };
        const mx = mid.x + off.dx;
        const my = mid.y + off.dy;
        const pillW = seg.label ? estimatePillWidth(seg.label) : 0;
        const drawSolidLine = showGeometry && !seg.strokeHidden && !(renderLayer === "geometry" && seg.dashed);
        return (
          <g key={`${keyPrefix}-seg-${index}`}>
            {drawSolidLine ? (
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
            {showLabels && seg.label ? (
              <g
                transform={`translate(${mx.toFixed(2)}, ${my.toFixed(2)})`}
                style={qaStyle}
                data-qa-draggable={dragEnabled ? elemKey : undefined}
                onPointerDown={
                  dragEnabled
                    ? (e) =>
                        qaDrag?.onPointerDown(e, {
                          elementKey: elemKey,
                          elementDesc: `線段/邊長標籤 \`${seg.label}\` (線段 \`${seg.a}${seg.b}\`)`,
                          labelText: seg.label!,
                          x0: mid.x,
                          y0: mid.y,
                        })
                    : undefined
                }
              >
                <rect
                  x={-(isRatioScale ? Math.max(24, pillW - 4) : pillW) / 2}
                  y={isRatioScale ? -9.5 : -11}
                  width={isRatioScale ? Math.max(24, pillW - 4) : pillW}
                  height={isRatioScale ? 19 : 22}
                  rx={isRatioScale ? 5 : 6}
                  fill={isRatioScale ? "#ecfeff" : "#ffffff"}
                  fillOpacity={0.96}
                  stroke={
                    dragEnabled && (off.dx !== 0 || off.dy !== 0)
                      ? "#d97706"
                      : isRatioScale
                        ? "#0e7490"
                        : style.ink
                  }
                  strokeWidth={dragEnabled ? 1.8 : isRatioScale ? 1.25 : 1.3}
                  strokeDasharray={dragEnabled ? "3 2" : undefined}
                />
                <text
                  x={0}
                  y={0.8}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={isRatioScale ? "#0e7490" : style.badgeText}
                  fontSize={isRatioScale ? 11 : 12}
                  fontWeight={700}
                >
                  {seg.label}
                </text>
              </g>
            ) : null}
          </g>
        );
      })}

      {showGeometry
        ? (spec.angles || []).map((ang, index) => {
            const v = pts[ang.vertex];
            const a1 = pts[ang.arm1];
            const a2 = pts[ang.arm2];
            if (!v || !a1 || !a2) return null;
            const style = TONE_STYLE[ang.tone];
            const elemKey = `${keyPrefix}:ang:${ang.vertex}:${ang.arm1}-${ang.arm2}:${ang.label || index}`;
            const off = qaDrag?.getOffset(elemKey) || { dx: 0, dy: 0 };
            const angleKindText = ang.tone === "derived" ? "已算數值標籤" : "角度標籤";

            if (ang.rightAngle) {
              const sq = rightAngleSquarePath(v, a1, a2, ang.radius ?? 14);
              const baseX = sq.labelX + (ang.labelOffset?.[0] || 0);
              const baseY = sq.labelY + (ang.labelOffset?.[1] || 0);
              const lx = baseX + off.dx;
              const ly = baseY + off.dy;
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
                  {!skipAngleLabels && showLabels && ang.label ? (
                    <g
                      style={qaStyle}
                      data-qa-draggable={dragEnabled ? elemKey : undefined}
                      onPointerDown={
                        dragEnabled
                          ? (e) =>
                              qaDrag?.onPointerDown(e, {
                                elementKey: elemKey,
                                elementDesc: `${angleKindText} \`${ang.label}\` (角 \`∠${ang.arm1}${ang.vertex}${ang.arm2}\` / 頂點 \`${ang.vertex}\`)`,
                                labelText: ang.label!,
                                x0: baseX,
                                y0: baseY,
                              })
                          : undefined
                      }
                    >
                      {dragEnabled ? (
                        <rect
                          x={lx - 18}
                          y={ly - 11}
                          width={36}
                          height={22}
                          rx={5}
                          fill="rgba(254, 243, 199, 0.35)"
                          stroke={off.dx !== 0 || off.dy !== 0 ? "#d97706" : "rgba(217, 119, 6, 0.55)"}
                          strokeWidth={1.2}
                          strokeDasharray="2 2"
                        />
                      ) : null}
                      <text
                        x={lx}
                        y={ly}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill={style.badgeText}
                        stroke="#ffffff"
                        strokeWidth={5.2}
                        strokeLinejoin="round"
                        paintOrder="stroke fill"
                        style={{ paintOrder: "stroke fill" }}
                        fontSize={13.5}
                        fontWeight={700}
                      >
                        {ang.label}
                      </text>
                    </g>
                  ) : null}
                </g>
              );
            }
            const geom = angleWedgeGeometry(
              v,
              a1,
              a2,
              ang.radius ?? 28,
              15,
              Boolean(ang.reflex),
            );
            const baseX = geom.labelX + (ang.labelOffset?.[0] || 0);
            const baseY = geom.labelY + (ang.labelOffset?.[1] || 0);
            const lx = baseX + off.dx;
            const ly = baseY + off.dy;
            const dragW = ang.label ? Math.max(28, estimatePillWidth(ang.label) - 4) : 28;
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
                {!skipAngleLabels && showLabels && ang.label ? (
                  <g
                    style={qaStyle}
                    data-qa-draggable={dragEnabled ? elemKey : undefined}
                    onPointerDown={
                      dragEnabled
                        ? (e) =>
                            qaDrag?.onPointerDown(e, {
                              elementKey: elemKey,
                              elementDesc: `${angleKindText} \`${ang.label}\` (角 \`∠${ang.arm1}${ang.vertex}${ang.arm2}\` / 頂點 \`${ang.vertex}\`)`,
                              labelText: ang.label!,
                              x0: baseX,
                              y0: baseY,
                            })
                        : undefined
                    }
                  >
                    {dragEnabled ? (
                      <rect
                        x={lx - dragW / 2}
                        y={ly - 11}
                        width={dragW}
                        height={22}
                        rx={5}
                        fill="rgba(254, 243, 199, 0.35)"
                        stroke={off.dx !== 0 || off.dy !== 0 ? "#d97706" : "rgba(217, 119, 6, 0.55)"}
                        strokeWidth={1.2}
                        strokeDasharray="2 2"
                      />
                    ) : null}
                    <text
                      x={lx}
                      y={ly}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill={style.badgeText}
                      stroke="#ffffff"
                      strokeWidth={5.2}
                      strokeLinejoin="round"
                      paintOrder="stroke fill"
                      style={{ paintOrder: "stroke fill" }}
                      fontSize={13.5}
                      fontWeight={700}
                    >
                      {ang.label}
                    </text>
                  </g>
                ) : null}
              </g>
            );
          })
        : null}

      {(spec.points || []).map((pt, index) => {
        const coord = pts[pt.id];
        if (!coord) return null;
        const style = TONE_STYLE[pt.tone];
        const baseX = coord.x + (pt.labelOffset ? pt.labelOffset[0] : 0);
        const baseY = coord.y + (pt.labelOffset ? pt.labelOffset[1] : -16);
        const elemKey = `${keyPrefix}:pt:${pt.id}:${pt.label || index}`;
        const off = qaDrag?.getOffset(elemKey) || { dx: 0, dy: 0 };
        const lx = baseX + off.dx;
        const ly = baseY + off.dy;
        return (
          <g key={`${keyPrefix}-pt-${index}`}>
            {showGeometry && !pt.dotHidden ? (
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
            {showLabels && pt.label ? (
              <g
                style={qaStyle}
                data-qa-draggable={dragEnabled ? elemKey : undefined}
                onPointerDown={
                  dragEnabled
                    ? (e) =>
                        qaDrag?.onPointerDown(e, {
                          elementKey: elemKey,
                          elementDesc: `點標籤 \`${pt.label}\` (點 \`${pt.id}\`)`,
                          labelText: pt.label!,
                          x0: baseX,
                          y0: baseY,
                        })
                    : undefined
                }
              >
                {dragEnabled ? (
                  <rect
                    x={lx - 14}
                    y={ly - 11}
                    width={28}
                    height={22}
                    rx={5}
                    fill="rgba(254, 243, 199, 0.35)"
                    stroke={off.dx !== 0 || off.dy !== 0 ? "#d97706" : "rgba(217, 119, 6, 0.55)"}
                    strokeWidth={1.2}
                    strokeDasharray="2 2"
                  />
                ) : null}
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
              </g>
            ) : null}
          </g>
        );
      })}

      {showLabels
        ? (spec.arrows || []).map((arrow, index) => {
            const resolveAnchor = (anchor: HighlightArrowAnchor): LabPoint2D | null => {
              const dx = anchor.offset?.[0] || 0;
              const dy = anchor.offset?.[1] || 0;
              if (anchor.kind === "point") {
                const p = pts[anchor.id];
                return p ? { x: p.x + dx, y: p.y + dy } : null;
              }
              if (anchor.kind === "segment") {
                const a = pts[anchor.a];
                const b = pts[anchor.b];
                if (!a || !b) return null;
                const m = segmentMidpoint(a, b);
                return { x: m.x + dx, y: m.y + dy };
              }
              if (anchor.kind === "polygon") {
                const coords = anchor.points
                  .map((id) => pts[id])
                  .filter((p): p is LabPoint2D => Boolean(p));
                if (coords.length < 3) return null;
                const c = polygonCentroid(coords);
                return { x: c.x + dx, y: c.y + dy };
              }
              if (anchor.kind === "sector") {
                const center = pts[anchor.centerId];
                const from = pts[anchor.from];
                const to = pts[anchor.to];
                if (!center || !from || !to) return null;
                const via = anchor.via ? pts[anchor.via] : undefined;
                const geom = curvedRegionPath(center, from, to, {
                  kind: anchor.mode,
                  major: Boolean(anchor.major),
                  via: via || null,
                  clockwise: anchor.clockwise,
                });
                return { x: geom.centerX + dx, y: geom.centerY + dy };
              }
              const v = pts[anchor.vertex];
              const a1 = pts[anchor.arm1];
              const a2 = pts[anchor.arm2];
              if (!v || !a1 || !a2) return null;
              const geom = angleWedgeGeometry(
                v,
                a1,
                a2,
                anchor.radius ?? 30,
                18,
                Boolean(anchor.reflex),
              );
              return { x: geom.labelX + dx, y: geom.labelY + dy };
            };

            const p0Raw = resolveAnchor(arrow.from);
            const p2Raw = resolveAnchor(arrow.to);
            if (!p0Raw || !p2Raw) return null;

            const chordDx = p2Raw.x - p0Raw.x;
            const chordDy = p2Raw.y - p0Raw.y;
            const chordLen = Math.hypot(chordDx, chordDy);
            if (chordLen < 12) return null;

            const ux = chordDx / chordLen;
            const uy = chordDy / chordLen;
            const nx = -uy;
            const ny = ux;
            const bow = arrow.curve ?? 36;

            // Midpoint control point bowed perpendicular to chord
            const cx = (p0Raw.x + p2Raw.x) / 2 + nx * bow;
            const cy = (p0Raw.y + p2Raw.y) / 2 + ny * bow;

            // Trim endpoints along tangents: segment anchors stay tight on the segment itself (with start dot),
            // while angle/polygon anchors keep breathing room around their label pills.
            const startTx = cx - p0Raw.x;
            const startTy = cy - p0Raw.y;
            const startTLen = Math.hypot(startTx, startTy) || 1;
            const fromIsSegment = arrow.from.kind === "segment";
            const padStart = fromIsSegment ? 2.5 : Math.min(18, chordLen * 0.16);
            const x0 = p0Raw.x + (startTx / startTLen) * padStart;
            const y0 = p0Raw.y + (startTy / startTLen) * padStart;

            const endTx = p2Raw.x - cx;
            const endTy = p2Raw.y - cy;
            const endTLen = Math.hypot(endTx, endTy) || 1;
            const toIsSegment = arrow.to.kind === "segment";
            const padEnd = toIsSegment ? 3.5 : Math.min(20, chordLen * 0.18);
            const x2 = p2Raw.x - (endTx / endTLen) * padEnd;
            const y2 = p2Raw.y - (endTy / endTLen) * padEnd;

            // Crisp filled arrowhead triangle aligned to exact end tangent
            const headLen = 9.5;
            const headHalfW = 4.6;
            const etx = endTx / endTLen;
            const ety = endTy / endTLen;
            const bx = x2 - etx * headLen;
            const by = y2 - ety * headLen;
            const leftX = bx - ety * headHalfW;
            const leftY = by + etx * headHalfW;
            const rightX = bx + ety * headHalfW;
            const rightY = by - etx * headHalfW;

            // Quadratic Bézier midpoint Q(0.5) for optional tiny relation badge
            const midX = 0.25 * x0 + 0.5 * cx + 0.25 * x2 + (arrow.labelOffset?.[0] || 0);
            const midY = 0.25 * y0 + 0.5 * cy + 0.25 * y2 + (arrow.labelOffset?.[1] || 0);
            const style = TONE_STYLE[arrow.tone];
            const pathD = `M ${x0.toFixed(1)} ${y0.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`;
            const badgeW = arrow.label ? Math.max(42, estimatePillWidth(arrow.label) + 6) : 0;

            return (
              <g key={`${keyPrefix}-arrow-${index}`} className="lab-relation-arrow" data-testid="lab-relation-arrow">
                <path
                  d={pathD}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={6}
                  strokeOpacity={0.92}
                  strokeLinecap="round"
                />
                <path
                  d={pathD}
                  fill="none"
                  stroke={style.ink}
                  strokeWidth={2.4}
                  strokeDasharray={arrow.dashed ? "6 4" : undefined}
                  strokeLinecap="round"
                />
                {fromIsSegment ? (
                  <circle
                    cx={p0Raw.x}
                    cy={p0Raw.y}
                    r={3.2}
                    fill={style.ink}
                    stroke="#ffffff"
                    strokeWidth={1.5}
                  />
                ) : null}
                <polygon
                  points={`${x2.toFixed(1)},${y2.toFixed(1)} ${leftX.toFixed(1)},${leftY.toFixed(1)} ${rightX.toFixed(1)},${rightY.toFixed(1)}`}
                  fill={style.ink}
                  stroke="#ffffff"
                  strokeWidth={1}
                  strokeLinejoin="round"
                />
                {arrow.label ? (
                  <g transform={`translate(${midX.toFixed(1)}, ${midY.toFixed(1)})`}>
                    <rect
                      x={-badgeW / 2}
                      y={-10.5}
                      width={badgeW}
                      height={21}
                      rx={10.5}
                      fill="#ffffff"
                      fillOpacity={0.97}
                      stroke={style.ink}
                      strokeWidth={1.4}
                    />
                    <text
                      x={0}
                      y={0.5}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill={style.badgeText}
                      fontSize={12}
                      fontWeight={700}
                    >
                      {renderSvgLabel(arrow.label, 12)}
                    </text>
                  </g>
                ) : null}
              </g>
            );
          })
        : null}
    </>
  );
}

function DashedAuxSegmentElements({
  spec,
  pts,
  keyPrefix,
  isPersistent = false,
}: {
  spec: ResolvedOverlaySpec;
  pts: Record<string, LabPoint2D | undefined>;
  keyPrefix: string;
  isPersistent?: boolean;
}) {
  return (
    <>
      {(spec.segments || []).map((seg, index) => {
        if (!seg.dashed || seg.strokeHidden) return null;
        const a = pts[seg.a];
        const b = pts[seg.b];
        if (!a || !b) return null;
        const style = TONE_STYLE[seg.tone];
        return (
          <g key={`${keyPrefix}-aux-${index}`}>
            <line
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="#ffffff"
              strokeWidth={4.4}
              strokeOpacity={0.94}
              strokeLinecap="round"
            />
            <line
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={style.ink}
              strokeWidth={isPersistent ? 2.4 : 3.2}
              strokeLinecap="round"
              strokeDasharray="8 5"
              className="lab-hl-dash"
            />
          </g>
        );
      })}
    </>
  );
}

function AngleLabelElements({
  spec,
  pts,
  keyPrefix,
  qaDrag,
}: {
  spec: ResolvedOverlaySpec;
  pts: Record<string, LabPoint2D | undefined>;
  keyPrefix: string;
  qaDrag?: QaDragController;
}) {
  const dragEnabled = Boolean(qaDrag?.enabled);
  const qaStyle = dragEnabled
    ? ({ pointerEvents: "all", cursor: "move" } as const)
    : undefined;

  return (
    <>
      {(spec.angles || []).map((ang, index) => {
        if (!ang.label) return null;
        const v = pts[ang.vertex];
        const a1 = pts[ang.arm1];
        const a2 = pts[ang.arm2];
        if (!v || !a1 || !a2) return null;
        const style = TONE_STYLE[ang.tone];
        const elemKey = `${keyPrefix}:ang:${ang.vertex}:${ang.arm1}-${ang.arm2}:${ang.label || index}`;
        const off = qaDrag?.getOffset(elemKey) || { dx: 0, dy: 0 };
        const angleKindText = ang.tone === "derived" ? "已算數值標籤" : "角度標籤";

        const geom = ang.rightAngle
          ? rightAngleSquarePath(v, a1, a2, ang.radius ?? 14)
          : angleWedgeGeometry(v, a1, a2, ang.radius ?? 28, 15, Boolean(ang.reflex));
        const baseX = geom.labelX + (ang.labelOffset?.[0] || 0);
        const baseY = geom.labelY + (ang.labelOffset?.[1] || 0);
        const lx = baseX + off.dx;
        const ly = baseY + off.dy;
        const dragW = ang.rightAngle ? 36 : Math.max(28, estimatePillWidth(ang.label) - 4);

        return (
          <g
            key={`${keyPrefix}-ang-label-${index}`}
            style={qaStyle}
            data-qa-draggable={dragEnabled ? elemKey : undefined}
            onPointerDown={
              dragEnabled
                ? (e) =>
                    qaDrag?.onPointerDown(e, {
                      elementKey: elemKey,
                      elementDesc: `${angleKindText} \`${ang.label}\` (角 \`∠${ang.arm1}${ang.vertex}${ang.arm2}\` / 頂點 \`${ang.vertex}\`)`,
                      labelText: ang.label!,
                      x0: baseX,
                      y0: baseY,
                    })
                : undefined
            }
          >
            {dragEnabled ? (
              <rect
                x={lx - dragW / 2}
                y={ly - 11}
                width={dragW}
                height={22}
                rx={5}
                fill="rgba(254, 243, 199, 0.35)"
                stroke={off.dx !== 0 || off.dy !== 0 ? "#d97706" : "rgba(217, 119, 6, 0.55)"}
                strokeWidth={1.2}
                strokeDasharray="2 2"
              />
            ) : null}
            <text
              x={lx}
              y={ly}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={style.badgeText}
              stroke="#ffffff"
              strokeWidth={5.2}
              strokeLinejoin="round"
              paintOrder="stroke fill"
              style={{ paintOrder: "stroke fill" }}
              fontSize={13.5}
              fontWeight={700}
            >
              {ang.label}
            </text>
          </g>
        );
      })}
    </>
  );
}

export function LabFigureCanvas({
  templateOps,
  allPossibleMarkOps,
  cropOps,
  activeMarkOps,
  persistentItems = [],
  directMarkCount = 0,
  auxLineCount = 0,
  activeHighlight,
  stage = "setup",
  allowedGivenNumbers = EMPTY_GIVEN_NUMBERS,
  callout = null,
  isPinned,
  onClearPin,
  locale,
  labelLocale,
  cinemaMode = false,
  cinemaViewMode,
  onCinemaViewModeChange,
  vertexLabelOffsets,
  hasStepLayer = false,
  givenMarkCount = 0,
  defaultShowMarks = false,
  revealMarksNonce = 0,
  targetAnchor = null,
  showTargetAnchor = false,
  blankPlaceholder = false,
  qaMode = false,
  qaOffsets,
  onQaOffsetCommit,
  onQaQuickFlag,
}: {
  templateOps: unknown[];
  allPossibleMarkOps: Array<Record<string, unknown>>;
  cropOps?: Array<Record<string, unknown>>;
  activeMarkOps: Array<Record<string, unknown>>;
  persistentItems?: PersistentOverlayItem[];
  directMarkCount?: number;
  auxLineCount?: number;
  activeHighlight: HighlightSpec | null;
  stage?: GuidedStage;
  allowedGivenNumbers?: ReadonlySet<string>;
  callout?: SvgCalloutData | null;
  isPinned: boolean;
  onClearPin: () => void;
  locale: "zh-HK" | "en";
  labelLocale?: "zh-HK" | "en";
  cinemaMode?: boolean;
  cinemaViewMode?: "original" | "givens" | "step";
  onCinemaViewModeChange?: (mode: "original" | "givens" | "step") => void;
  cinemaStageBadge?: {
    label: string;
    tone: "neutral" | "setup-backwards" | "setup-ratio" | "solve";
  } | null;
  vertexLabelOffsets?: Record<string, [number, number]>;
  hasStepLayer?: boolean;
  givenMarkCount?: number;
  defaultShowMarks?: boolean;
  revealMarksNonce?: number;
  targetAnchor?: HighlightSpec | null;
  showTargetAnchor?: boolean;
  blankPlaceholder?: boolean;
  qaMode?: boolean;
  qaOffsets?: Record<string, { dx: number; dy: number }>;
  onQaOffsetCommit?: (payload: QaOffsetCommitPayload) => void;
  onQaQuickFlag?: () => void;
}) {
  const svgUid = useId().replace(/:/g, "");
  const hatchIdA = `target-hatch-a-${svgUid}`;
  const hatchIdB = `target-hatch-b-${svgUid}`;
  const zh = locale === "zh-HK";
  const effectiveLabelLocale: "zh-HK" | "en" = labelLocale ?? locale;
  const totalMarkCount = persistentItems.length + activeMarkOps.length;
  const [userCleanSelection, setUserCleanSelection] = useState<{
    markCount: number;
    revealNonce: number;
  } | null>(() =>
    defaultShowMarks
      ? null
      : { markCount: totalMarkCount, revealNonce: revealMarksNonce },
  );
  const [spotlightEnabled, setSpotlightEnabled] = useState(true);
  const [showRatioScale, setShowRatioScale] = useState(true);
  const ratioScaleCount = useMemo(
    () => persistentItems.filter((item) => item.isRatioScale).length,
    [persistentItems],
  );

  const showMarks =
    cinemaMode && cinemaViewMode !== undefined
      ? cinemaViewMode !== "original" && totalMarkCount > 0
      : totalMarkCount > 0 &&
        !(
          userCleanSelection !== null &&
          userCleanSelection.markCount === totalMarkCount &&
          userCleanSelection.revealNonce === revealMarksNonce
        );

  const effectiveCropOps = cropOps ?? allPossibleMarkOps;

  const fixedCrop = useMemo(
    () => computeLabCrop(templateOps, effectiveCropOps),
    [templateOps, effectiveCropOps],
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

  const effectiveAllowedNumbers = useMemo(() => {
    if (!model.figureTexts?.length) return allowedGivenNumbers;
    const merged = new Set(allowedGivenNumbers);
    for (const tx of model.figureTexts) {
      for (const m of tx.matchAll(/\d+(?:\.\d+)?/g)) {
        merged.add(m[0]);
      }
    }
    return merged;
  }, [allowedGivenNumbers, model.figureTexts]);

  const localizedPersistentItems = useMemo<ResolvedPersistentOverlayItem[]>(
    () =>
      persistentItems.map((item) => ({
        ...item,
        overlay: resolveOverlayForLocale(item.overlay, effectiveLabelLocale),
      })),
    [persistentItems, effectiveLabelLocale],
  );

  const normalizedHighlight = useMemo(
    () =>
      normalizeHighlightForStage(activeHighlight, {
        stage,
        allowedGivenNumbers: effectiveAllowedNumbers,
        labelLocale: effectiveLabelLocale,
      }),
    [activeHighlight, stage, effectiveAllowedNumbers, effectiveLabelLocale],
  );

  const activeVertexLabels = useMemo(() => {
    if (!normalizedHighlight) return [];
    const ids = extractHighlightVertexIds(normalizedHighlight);
    return ids
      .map((id) => model.labelsByPointId?.[id])
      .filter((lab): lab is NonNullable<typeof lab> => Boolean(lab));
  }, [normalizedHighlight, model.labelsByPointId]);

  const ratioScaleOwnedSegLabels = useMemo(() => {
    const owned = new Set<string>();
    if (!showMarks || !showRatioScale) return owned;
    for (const item of localizedPersistentItems) {
      if (!item.isRatioScale) continue;
      for (const s of item.overlay.segments || []) {
        if (s.label) owned.add(segmentKey(s.a, s.b));
      }
    }
    return owned;
  }, [localizedPersistentItems, showMarks, showRatioScale]);

  const filteredPersistent = useMemo(() => {
    const claimedAngles = new Set<string>();
    const claimedSegChevrons = new Set<string>();
    const claimedSegTicks = new Set<string>();
    const claimedSegLabels = new Set<string>();
    const claimedPolyLabels = new Set<string>();
    const claimedPoints = new Set<string>();

    if (normalizedHighlight) {
      for (const a of normalizedHighlight.angles || []) {
        claimedAngles.add(angleKey(a.vertex, a.arm1, a.arm2, overlayPts));
      }
      for (const s of normalizedHighlight.segments || []) {
        const sk = segmentKey(s.a, s.b);
        if (s.parallelCount) claimedSegChevrons.add(sk);
        if (s.tickCount) claimedSegTicks.add(sk);
        if (s.label && !ratioScaleOwnedSegLabels.has(sk)) claimedSegLabels.add(sk);
      }
      for (const p of normalizedHighlight.polygons || []) {
        if (p.label) claimedPolyLabels.add(polygonKey(p.points));
      }
      for (const pt of normalizedHighlight.points || []) {
        claimedPoints.add(pt.id);
      }
    }

    for (const op of activeMarkOps) {
      if (op.op === "addLabel" && typeof op.pointId === "string") {
        claimedPoints.add(op.pointId);
      }
    }

    const revOut: ResolvedPersistentOverlayItem[] = [];
    for (let i = localizedPersistentItems.length - 1; i >= 0; i -= 1) {
      const item = localizedPersistentItems[i];
      if (item.isRatioScale && !showRatioScale) continue;
      if (normalizedHighlight && !item.isRatioScale && item.highlightId === normalizedHighlight.id) {
        continue;
      }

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
  }, [
    localizedPersistentItems,
    normalizedHighlight,
    overlayPts,
    activeMarkOps,
    showRatioScale,
    ratioScaleOwnedSegLabels,
  ]);

  const regularPersistent = useMemo(
    () => filteredPersistent.filter((item) => !item.isRatioScale),
    [filteredPersistent],
  );
  const ratioScalePersistent = useMemo(
    () => filteredPersistent.filter((item) => item.isRatioScale),
    [filteredPersistent],
  );

  // When cyan ratio-scale pills are visible, omit duplicate segment labels from the active highlight
  // so the cyan ratio-scale badge remains the single crisp label on that edge.
  const renderedHighlight = useMemo(() => {
    if (!normalizedHighlight || ratioScaleOwnedSegLabels.size === 0 || !normalizedHighlight.segments) {
      return normalizedHighlight;
    }
    let changed = false;
    const segments = normalizedHighlight.segments.map((s) => {
      if (s.label && ratioScaleOwnedSegLabels.has(segmentKey(s.a, s.b))) {
        changed = true;
        return { ...s, label: undefined };
      }
      return s;
    });
    return changed ? { ...normalizedHighlight, segments } : normalizedHighlight;
  }, [normalizedHighlight, ratioScaleOwnedSegLabels]);

  const resolvedTargetAnchor = useMemo(() => {
    if (!showTargetAnchor || !targetAnchor || cinemaViewMode === "original") return null;
    const claimedTargetPolys = new Set<string>();
    const claimedTargetSectors = new Set<string>();
    const claimedTargetAngles = new Set<string>();
    const claimedTargetSegments = new Set<string>();
    if (normalizedHighlight) {
      for (const p of normalizedHighlight.polygons || []) {
        if (p.tone === "target") {
          claimedTargetPolys.add(polygonKey(p.points));
        }
      }
      for (const sec of normalizedHighlight.sectors || []) {
        if (sec.tone === "target") {
          claimedTargetSectors.add(sectorKey(sec));
        }
      }
      for (const a of normalizedHighlight.angles || []) {
        claimedTargetAngles.add(angleKey(a.vertex, a.arm1, a.arm2, overlayPts));
      }
      for (const s of normalizedHighlight.segments || []) {
        if (s.tone === "target" || s.label) {
          claimedTargetSegments.add(segmentKey(s.a, s.b));
        }
      }
    }
    for (const item of regularPersistent) {
      for (const a of item.overlay.angles || []) {
        claimedTargetAngles.add(angleKey(a.vertex, a.arm1, a.arm2, overlayPts));
      }
      for (const s of item.overlay.segments || []) {
        if (s.label) {
          claimedTargetSegments.add(segmentKey(s.a, s.b));
        }
      }
    }
    const isPointReady = (id: string) =>
      !blankPlaceholder || Boolean(model.pointsById?.[id]);
    const localizedTarget = resolveOverlayForLocale(targetAnchor, effectiveLabelLocale);
    const polygons = (localizedTarget.polygons || []).filter(
      (p) =>
        p.points.every(isPointReady) && !claimedTargetPolys.has(polygonKey(p.points)),
    );
    const sectors = (localizedTarget.sectors || []).filter(
      (sec) =>
        isPointReady(sec.centerId) &&
        isPointReady(sec.from) &&
        isPointReady(sec.to) &&
        !claimedTargetSectors.has(sectorKey(sec)),
    );
    const angles = (localizedTarget.angles || []).filter(
      (a) =>
        isPointReady(a.vertex) &&
        isPointReady(a.arm1) &&
        isPointReady(a.arm2) &&
        !claimedTargetAngles.has(angleKey(a.vertex, a.arm1, a.arm2, overlayPts)),
    );
    const isPureSegmentTarget =
      (localizedTarget.polygons?.length || 0) === 0 &&
      (localizedTarget.sectors?.length || 0) === 0 &&
      (localizedTarget.angles?.length || 0) === 0;
    const segments = isPureSegmentTarget
      ? (localizedTarget.segments || []).filter(
          (s) =>
            s.tone === "target" &&
            isPointReady(s.a) &&
            isPointReady(s.b) &&
            !claimedTargetSegments.has(segmentKey(s.a, s.b)),
        )
      : [];
    if (
      polygons.length === 0 &&
      sectors.length === 0 &&
      angles.length === 0 &&
      segments.length === 0
    ) {
      return null;
    }
    return { polygons, sectors, angles, segments };
  }, [
    showTargetAnchor,
    targetAnchor,
    cinemaViewMode,
    normalizedHighlight,
    regularPersistent,
    overlayPts,
    effectiveLabelLocale,
    blankPlaceholder,
    model,
  ]);

  const dualMarkSegments = useMemo(() => {
    const hasParallel = new Set<string>();
    const hasTick = new Set<string>();
    const scanSpec = (spec: LabOverlaySpec | null | undefined) => {
      if (!spec?.segments) return;
      for (const seg of spec.segments) {
        const key = segmentKey(seg.a, seg.b);
        if (seg.parallelCount) hasParallel.add(key);
        if (seg.tickCount) hasTick.add(key);
      }
    };
    if (showMarks) {
      for (const item of filteredPersistent) {
        scanSpec(item.overlay);
      }
    }
    scanSpec(normalizedHighlight);
    const dual = new Set<string>();
    for (const key of hasParallel) {
      if (hasTick.has(key)) dual.add(key);
    }
    return dual;
  }, [filteredPersistent, normalizedHighlight, showMarks]);

  const viewportRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [viewportBox, setViewportBox] = useState<{ w: number; h: number } | null>(null);
  const [view, setView] = useState({ scale: 1, x: 0, y: 0 });
  const viewRef = useRef(view);
  useEffect(() => {
    viewRef.current = view;
  }, [view]);
  useEffect(() => {
    const el = viewportRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setViewportBox({ w: rect.width, h: rect.height });
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{
    dist: number;
    scale: number;
    x: number;
    y: number;
    mx: number;
    my: number;
  } | null>(null);

  // Interactive "試試看" (Try / Sketch) state — pure SVG strokes locked to model.viewBox
  const [sketchMode, setSketchMode] = useState(false);
  const [showUserSketch, setShowUserSketch] = useState(true);
  const [sketchTool, setSketchTool] = useState<SketchTool>("pen");
  const [lastDrawTool, setLastDrawTool] = useState<"pen" | "line">("pen");
  const [sketchColor, setSketchColor] = useState<SketchColor>("orange");
  const [strokes, setStrokes] = useState<SketchStroke[]>([]);
  const [history, setHistory] = useState<SketchStroke[][]>([]);
  const [draftStroke, setDraftStroke] = useState<SketchStroke | null>(null);
  const [hoverCursor, setHoverCursor] = useState<SketchPoint | null>(null);
  const [snappedVertexId, setSnappedVertexId] = useState<string | null>(null);

  const strokesRef = useRef(strokes);
  useEffect(() => {
    strokesRef.current = strokes;
  }, [strokes]);
  const draftStrokeRef = useRef(draftStroke);
  useEffect(() => {
    draftStrokeRef.current = draftStroke;
  }, [draftStroke]);
  const strokeSeqRef = useRef(0);
  const activeDrawPointerIdRef = useRef<number | null>(null);
  const eraserPrevRef = useRef<SketchPoint | null>(null);
  const eraserSavedSnapshotRef = useRef(false);

  const viewBoxBounds = useMemo(() => {
    const parts = model.viewBox.trim().split(/\s+/).map(Number);
    if (parts.length === 4 && parts.every(Number.isFinite)) {
      return { x: parts[0], y: parts[1], w: parts[2], h: parts[3] };
    }
    return { x: 0, y: 0, w: model.viewWidth || 600, h: model.viewHeight || 400 };
  }, [model.viewBox, model.viewWidth, model.viewHeight]);

  const clientToSvgPoint = useCallback(
    (clientX: number, clientY: number): SketchPoint | null => {
      const svg = svgRef.current;
      if (!svg) return null;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      return {
        x: viewBoxBounds.x + ((clientX - rect.left) / rect.width) * viewBoxBounds.w,
        y: viewBoxBounds.y + ((clientY - rect.top) / rect.height) * viewBoxBounds.h,
      };
    },
    [viewBoxBounds],
  );

  // QA direct drag-to-offset state (live SVG viewBox delta during drag)
  const [liveQaDrag, setLiveQaDrag] = useState<{
    elementKey: string;
    dx: number;
    dy: number;
  } | null>(null);

  const startQaDrag = useCallback(
    (
      event: ReactPointerEvent<SVGGElement | SVGTextElement>,
      args: QaDragStartArgs,
    ) => {
      if (!qaMode || sketchMode) return;
      event.preventDefault();
      event.stopPropagation();
      const startPt = clientToSvgPoint(event.clientX, event.clientY);
      if (!startPt) return;

      const existing = qaOffsets?.[args.elementKey] || { dx: 0, dy: 0 };
      let latestDx = existing.dx;
      let latestDy = existing.dy;
      setLiveQaDrag({ elementKey: args.elementKey, dx: latestDx, dy: latestDy });

      const onMove = (moveEvent: PointerEvent) => {
        const curPt = clientToSvgPoint(moveEvent.clientX, moveEvent.clientY);
        if (!curPt) return;
        latestDx = Math.round(existing.dx + (curPt.x - startPt.x));
        latestDy = Math.round(existing.dy + (curPt.y - startPt.y));
        setLiveQaDrag({ elementKey: args.elementKey, dx: latestDx, dy: latestDy });
      };

      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        setLiveQaDrag(null);
        if (latestDx !== existing.dx || latestDy !== existing.dy) {
          onQaOffsetCommit?.({
            elementKey: args.elementKey,
            elementDesc: args.elementDesc,
            labelText: args.labelText,
            x0: Math.round(args.x0),
            y0: Math.round(args.y0),
            x1: Math.round(args.x0 + latestDx),
            y1: Math.round(args.y0 + latestDy),
            dx: latestDx,
            dy: latestDy,
          });
        }
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    },
    [qaMode, sketchMode, clientToSvgPoint, qaOffsets, onQaOffsetCommit],
  );

  const getQaOffset = useCallback(
    (elementKey: string): { dx: number; dy: number } => {
      if (liveQaDrag && liveQaDrag.elementKey === elementKey) {
        return { dx: liveQaDrag.dx, dy: liveQaDrag.dy };
      }
      return qaOffsets?.[elementKey] || { dx: 0, dy: 0 };
    },
    [liveQaDrag, qaOffsets],
  );

  const qaDragController: QaDragController = useMemo(
    () => ({
      enabled: Boolean(qaMode && !sketchMode),
      getOffset: getQaOffset,
      onPointerDown: startQaDrag,
    }),
    [qaMode, sketchMode, getQaOffset, startQaDrag],
  );

  const getVertexOffset = useCallback(
    (pointId: string): { dx: number; dy: number } => {
      const qaOff = getQaOffset(`vertex:${pointId}`);
      const baseOff = vertexLabelOffsets?.[pointId];
      return {
        dx: qaOff.dx + (baseOff?.[0] || 0),
        dy: qaOff.dy + (baseOff?.[1] || 0),
      };
    },
    [getQaOffset, vertexLabelOffsets],
  );

  // When a vertex label has a non-zero offset (or in cinemaMode where vertex labels render in top halo layer),
  // hide its original static <text> in model.svg so there is never a ghost duplicate or clipped stroke.
  const renderedBaseSvg = useMemo(() => {
    const movedVertices = Object.values(model.labelsByPointId || []).filter((lab) => {
      const off = getVertexOffset(lab.pointId);
      return off.dx !== 0 || off.dy !== 0;
    });
    if (movedVertices.length === 0) return model.svg;
    return model.svg.replace(/<text\b([^>]*)>([\s\S]*?)<\/text>/g, (full, attrs, inner) => {
      const text = String(inner || "").replace(/<[^>]+>/g, "").trim();
      const xm = String(attrs || "").match(/\bx="([^"]+)"/);
      const ym = String(attrs || "").match(/\by="([^"]+)"/);
      if (!xm || !ym) return full;
      const x = Number(xm[1]);
      const y = Number(ym[1]);
      const isMoved = movedVertices.some(
        (lab) => lab.text === text && Math.hypot(lab.x - x, lab.y - y) < 6,
      );
      return isMoved ? "" : full;
    });
  }, [model.svg, model.labelsByPointId, getVertexOffset]);

  const pushHistory = useCallback((snapshot: SketchStroke[]) => {
    setHistory((prev) => [...prev.slice(-49), snapshot]);
  }, []);

  const handleUndo = useCallback(() => {
    setHistory((prev) => {
      if (prev.length === 0) return prev;
      const nextHistory = prev.slice(0, -1);
      const restored = prev[prev.length - 1];
      setStrokes(restored);
      return nextHistory;
    });
  }, []);

  const handleClearSketch = useCallback(() => {
    if (strokesRef.current.length === 0) return;
    pushHistory(strokesRef.current);
    setStrokes([]);
    setDraftStroke(null);
  }, [pushHistory]);

  const selectDrawTool = useCallback((tool: SketchTool) => {
    setSketchTool(tool);
    if (tool === "pen" || tool === "line") {
      setLastDrawTool(tool);
    }
    setSnappedVertexId(null);
  }, []);

  const selectColor = useCallback(
    (color: SketchColor) => {
      setSketchColor(color);
      if (sketchTool === "eraser") {
        setSketchTool(lastDrawTool);
      }
    },
    [sketchTool, lastDrawTool],
  );

  const toggleSketchMode = useCallback(() => {
    setSketchMode((prev) => {
      const next = !prev;
      if (next) {
        setShowUserSketch(true);
      } else {
        setDraftStroke(null);
        setHoverCursor(null);
        setSnappedVertexId(null);
        activeDrawPointerIdRef.current = null;
        eraserPrevRef.current = null;
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (!sketchMode) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSketchMode(false);
        setDraftStroke(null);
        setHoverCursor(null);
        setSnappedVertexId(null);
        activeDrawPointerIdRef.current = null;
        return;
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "z" && !event.shiftKey) {
        event.preventDefault();
        handleUndo();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sketchMode, handleUndo]);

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

  function eraseAlongSegment(from: SketchPoint, to: SketchPoint) {
    const current = strokesRef.current;
    if (current.length === 0) return;
    const radius = 13 / Math.max(0.65, viewRef.current.scale);
    const remaining = current.filter((s) => !hitTestStroke(s, from, to, radius));
    if (remaining.length !== current.length) {
      if (!eraserSavedSnapshotRef.current) {
        pushHistory(current);
        eraserSavedSnapshotRef.current = true;
      }
      strokesRef.current = remaining;
      setStrokes(remaining);
    }
  }

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.current.size === 2) {
      // Cancel any in-progress single-finger sketch stroke and switch cleanly to pinch-zoom
      activeDrawPointerIdRef.current = null;
      eraserPrevRef.current = null;
      setDraftStroke(null);
      setSnappedVertexId(null);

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
      return;
    }

    if (sketchMode && pointers.current.size === 1) {
      const svgPt = clientToSvgPoint(event.clientX, event.clientY);
      if (!svgPt) return;
      activeDrawPointerIdRef.current = event.pointerId;
      setHoverCursor(svgPt);

      if (sketchTool === "eraser") {
        eraserPrevRef.current = svgPt;
        eraserSavedSnapshotRef.current = false;
        eraseAlongSegment(svgPt, svgPt);
        return;
      }

      strokeSeqRef.current += 1;
      const strokeId = `sk-${strokeSeqRef.current}`;
      if (sketchTool === "line") {
        const snapThresh = 14 / Math.max(0.65, viewRef.current.scale);
        const snapped = snapToNearestVertex(svgPt, model.pointsById, snapThresh);
        setSnappedVertexId(snapped.snappedId);
        setDraftStroke({
          id: strokeId,
          kind: "line",
          color: sketchColor,
          a: snapped.point,
          b: snapped.point,
        });
      } else {
        setDraftStroke({
          id: strokeId,
          kind: "pen",
          color: sketchColor,
          points: [svgPt],
        });
      }
    }
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (sketchMode) {
      const svgPt = clientToSvgPoint(event.clientX, event.clientY);
      if (svgPt) {
        setHoverCursor(svgPt);
        if (sketchTool === "line" && activeDrawPointerIdRef.current !== event.pointerId) {
          const snapThresh = 14 / Math.max(0.65, viewRef.current.scale);
          const snapped = snapToNearestVertex(svgPt, model.pointsById, snapThresh);
          setSnappedVertexId(snapped.snappedId);
        } else if (sketchTool !== "line") {
          setSnappedVertexId(null);
        }
      }
    }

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

    if (sketchMode) {
      if (activeDrawPointerIdRef.current !== event.pointerId) return;
      const svgPt = clientToSvgPoint(event.clientX, event.clientY);
      if (!svgPt) return;

      if (sketchTool === "eraser") {
        const from = eraserPrevRef.current || svgPt;
        eraseAlongSegment(from, svgPt);
        eraserPrevRef.current = svgPt;
        return;
      }

      if (sketchTool === "line") {
        const snapThresh = 14 / Math.max(0.65, viewRef.current.scale);
        const snapped = snapToNearestVertex(svgPt, model.pointsById, snapThresh);
        setSnappedVertexId(snapped.snappedId);
        setDraftStroke((current) =>
          current && current.kind === "line" ? { ...current, b: snapped.point } : current,
        );
      } else {
        setDraftStroke((current) => {
          if (!current || current.kind !== "pen") return current;
          const last = current.points[current.points.length - 1];
          if (last && Math.hypot(svgPt.x - last.x, svgPt.y - last.y) < 1.8) {
            return current;
          }
          return { ...current, points: [...current.points, svgPt] };
        });
      }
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

    if (activeDrawPointerIdRef.current === event.pointerId) {
      const committed = draftStrokeRef.current;
      if (committed) {
        const shouldKeep =
          committed.kind === "pen"
            ? committed.points.length > 0
            : Math.hypot(committed.b.x - committed.a.x, committed.b.y - committed.a.y) >= 3;
        if (shouldKeep) {
          pushHistory(strokesRef.current);
          setStrokes((prev) => [...prev, committed]);
        }
      }
      setDraftStroke(null);
      activeDrawPointerIdRef.current = null;
      eraserPrevRef.current = null;
      eraserSavedSnapshotRef.current = false;
    }
  }

  function onPointerLeave() {
    if (activeDrawPointerIdRef.current === null) {
      setHoverCursor(null);
      setSnappedVertexId(null);
    }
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

  const snappedVertexPoint =
    snappedVertexId && model.pointsById[snappedVertexId]
      ? model.pointsById[snappedVertexId]
      : null;

  const eraserRadiusSvg = 13 / Math.max(0.65, view.scale);
  const allRenderedStrokes = draftStroke ? [...strokes, draftStroke] : strokes;
  const spotlightActive = spotlightEnabled && Boolean(normalizedHighlight) && !sketchMode;

  const calloutLayout = useMemo(() => {
    if (!normalizedHighlight || !callout || callout.lines.length === 0 || sketchMode) {
      return null;
    }
    const obstacleBoxes = [
      ...(model.staticObstacleBoxes || []),
      ...collectOverlayObstacleBoxes(
        [
          normalizedHighlight,
          ...(showMarks ? filteredPersistent.map((item) => item.overlay) : []),
        ],
        pts,
        effectiveLabelLocale,
      ),
    ];
    const placement = computeSvgCalloutPlacement(
      normalizedHighlight,
      pts,
      viewBoxBounds,
      callout.lines,
      obstacleBoxes,
      callout.subline,
    );
    if (!placement) return null;
    const calloutKey = `callout:${normalizedHighlight.id}`;
    const savedDx = callout.calloutOffset?.[0] ?? 0;
    const savedDy = callout.calloutOffset?.[1] ?? 0;
    const baseBoxX =
      savedDx !== 0
        ? Math.max(
            viewBoxBounds.x + 4,
            Math.min(
              viewBoxBounds.x + viewBoxBounds.w - placement.boxW - 4,
              placement.boxX + savedDx,
            ),
          )
        : placement.boxX;
    const baseBoxY =
      savedDy !== 0
        ? Math.max(
            viewBoxBounds.y + 4,
            Math.min(
              viewBoxBounds.y + viewBoxBounds.h - placement.boxH - 4,
              placement.boxY + savedDy,
            ),
          )
        : placement.boxY;
    const cOff = getQaOffset(calloutKey);
    const boxX = baseBoxX + cOff.dx;
    const boxY = baseBoxY + cOff.dy;
    const tailStartX = Math.max(
      boxX + 10,
      Math.min(boxX + placement.boxW - 10, placement.anchorX),
    );
    const tailStartY = Math.max(
      boxY + 6,
      Math.min(boxY + placement.boxH - 6, placement.anchorY),
    );
    const tvx = placement.anchorX - tailStartX;
    const tvy = placement.anchorY - tailStartY;
    const tvLen = Math.hypot(tvx, tvy) || 1;
    const tipStop = Math.min(9, tvLen * 0.35);
    return {
      calloutKey,
      placement,
      boxX,
      boxY,
      tailStartX,
      tailStartY,
      tailTipX: placement.anchorX - (tvx / tvLen) * tipStop,
      tailTipY: placement.anchorY - (tvy / tvLen) * tipStop,
      style: TONE_STYLE[callout.tone],
      bgFill:
        callout.tone === "target"
          ? "#fff1f2"
          : callout.tone === "auxiliary"
            ? "#ecfdf5"
            : callout.tone === "derived"
              ? "#f5f3ff"
              : "#eff6ff",
      hasSubline: Boolean(callout.subline),
      isTwoLine: callout.lines.length >= 2,
      calloutMoved: cOff.dx !== 0 || cOff.dy !== 0,
    };
  }, [
    normalizedHighlight,
    callout,
    sketchMode,
    model.staticObstacleBoxes,
    showMarks,
    filteredPersistent,
    pts,
    effectiveLabelLocale,
    viewBoxBounds,
    getQaOffset,
  ]);

  const cinemaFigureStyle = useMemo(() => {
    if (!cinemaMode) return undefined;
    if (viewportBox && model.viewWidth > 0 && model.viewHeight > 0) {
      const availW = Math.max(120, viewportBox.w - 20);
      const availH = Math.max(120, viewportBox.h - 26);
      const scaleFactor = Math.min(availW / model.viewWidth, availH / model.viewHeight);
      return {
        width: `${Math.floor(model.viewWidth * scaleFactor)}px`,
        height: `${Math.floor(model.viewHeight * scaleFactor)}px`,
      };
    }
    return {
      height: "100%",
      maxHeight: "100%",
      maxWidth: "100%",
      aspectRatio: `${model.viewWidth} / ${model.viewHeight}`,
    };
  }, [cinemaMode, viewportBox, model.viewWidth, model.viewHeight]);

  const legendChips = (
    <>
      <span className="inline-flex items-center gap-1">
        <span className="size-2 rounded-full bg-[#2563eb]" aria-hidden="true" />
        {zh ? "題幹已知" : "Given"}
      </span>
      <span className="inline-flex items-center gap-1">
        <span className="size-2 rounded-full bg-[#e11d48]" aria-hidden="true" />
        {zh ? "所求目標" : "Target"}
      </span>
      <span className="inline-flex items-center gap-1">
        <span
          className="inline-block h-0.5 w-3 border-t-2 border-dashed border-[#059669]"
          aria-hidden="true"
        />
        {zh ? "輔助線" : "Aux"}
      </span>
      <span className="inline-flex items-center gap-1">
        <span
          className="size-2 rounded-[2px] border border-[#d97706] bg-[#f59e0b]/25"
          aria-hidden="true"
        />
        {zh ? "推理形狀" : "Ref"}
      </span>
      {ratioScaleCount > 0 ? (
        <span className="inline-flex items-center gap-1">
          <span
            className="size-2 rounded-[3px] border border-[#0e7490] bg-[#ecfeff]"
            aria-hidden="true"
          />
          {zh ? "比例尺" : "Scale"}
        </span>
      ) : null}
      {stage === "solve" || stage === "forward" ? (
        <span className="inline-flex items-center gap-1">
          <span className="size-2 rounded-full bg-[#7c3aed]" aria-hidden="true" />
          {zh ? "已算數值" : "Derived"}
        </span>
      ) : null}
    </>
  );

  return (
    <div
      className={cn(
        "lab-figure-stage sketch flex",
        cinemaMode
          ? "h-full min-h-0 flex-1 flex-row overflow-hidden rounded-xl border border-border/80 bg-white"
          : "flex-col gap-2.5 p-3 sm:p-4 md:min-h-0 md:max-h-full",
      )}
    >
      {cinemaMode ? (
        <aside
          data-testid="lab-left-rail"
          className="flex w-[64px] shrink-0 flex-col items-center justify-between gap-1 overflow-y-auto border-r border-slate-200/80 bg-slate-50/75 px-1 py-1.5"
        >
          <div className="flex w-full flex-col items-center gap-1">
            {cinemaViewMode !== undefined && onCinemaViewModeChange ? (
              <>
                <button
                  type="button"
                  data-testid="lab-view-original"
                  aria-pressed={cinemaViewMode === "original"}
                  title={zh ? "原題圖：僅顯示題幹原始圖形" : "Original figure (stem only)"}
                  className={cn(
                    "flex w-full flex-col items-center justify-center gap-0.5 rounded-lg border px-0.5 py-1.5 text-[10px] leading-none font-semibold transition-colors",
                    cinemaViewMode === "original"
                      ? "border-[#111827] bg-[#111827] text-white"
                      : "border-border bg-white text-foreground hover:bg-muted",
                  )}
                  onClick={() => onCinemaViewModeChange("original")}
                >
                  <Eye className="size-3.5" aria-hidden="true" />
                  <span>{zh ? "原圖" : "Orig"}</span>
                </button>
                <button
                  type="button"
                  data-testid="lab-view-givens"
                  disabled={givenMarkCount === 0}
                  aria-pressed={cinemaViewMode === "givens"}
                  title={
                    zh
                      ? "一鍵標出題幹純已知條件（絕不含輔助線或推理結果）"
                      : "Pin pure given conditions from the stem (zero spoilers)"
                  }
                  className={cn(
                    "flex w-full flex-col items-center justify-center gap-0.5 rounded-lg border px-0.5 py-1.5 text-[10px] leading-none font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45",
                    cinemaViewMode === "givens"
                      ? "border-[#2563eb] bg-[#2563eb] text-white"
                      : "border-[#bfdbfe] bg-[#eff6ff]/80 text-[#1d4ed8] hover:bg-[#dbeafe]/80",
                  )}
                  onClick={() =>
                    onCinemaViewModeChange(
                      cinemaViewMode === "givens"
                        ? hasStepLayer
                          ? "step"
                          : "original"
                        : "givens",
                    )
                  }
                >
                  <Pin className="size-3.5" aria-hidden="true" />
                  <span>{zh ? "已知" : "Givens"}</span>
                </button>
                {hasStepLayer ? (
                  <button
                    type="button"
                    data-testid="lab-view-step"
                    aria-pressed={cinemaViewMode === "step"}
                    title={
                      auxLineCount > 0
                        ? zh
                          ? `步驟＋輔助線 (${auxLineCount})`
                          : `Step + Aux (${auxLineCount})`
                        : zh
                          ? "步驟圖層"
                          : "Step View"
                    }
                    className={cn(
                      "flex w-full flex-col items-center justify-center gap-0.5 rounded-lg border px-0.5 py-1.5 text-[10px] leading-none font-semibold transition-colors",
                      cinemaViewMode === "step"
                        ? auxLineCount > 0
                          ? "border-[#059669] bg-[#059669] text-white"
                          : "border-[#4f46e5] bg-[#4f46e5] text-white"
                        : "border-indigo-200 bg-white text-indigo-700 hover:bg-indigo-50",
                    )}
                    onClick={() => onCinemaViewModeChange("step")}
                  >
                    <Layers className="size-3.5" aria-hidden="true" />
                    <span className="truncate">
                      {auxLineCount > 0
                        ? zh
                          ? `輔助(${auxLineCount})`
                          : `Aux(${auxLineCount})`
                        : zh
                          ? "圖層"
                          : "Step"}
                    </span>
                  </button>
                ) : null}
              </>
            ) : null}

            {ratioScaleCount > 0 ? (
              <button
                type="button"
                data-testid="lab-ratio-scale-toggle"
                aria-pressed={showRatioScale && showMarks}
                onClick={() => {
                  if (!showMarks) {
                    setUserCleanSelection(null);
                    setShowRatioScale(true);
                  } else {
                    setShowRatioScale((v) => !v);
                  }
                }}
                className={cn(
                  "flex w-full flex-col items-center justify-center gap-0.5 rounded-lg border px-0.5 py-1.5 text-[10px] leading-none font-semibold transition-colors",
                  showRatioScale && showMarks
                    ? "border-cyan-600 bg-cyan-50 text-cyan-900 hover:bg-cyan-100/80"
                    : "border-border bg-white text-muted-foreground hover:bg-muted",
                )}
                title={
                  zh
                    ? "在圖上保留或隱藏已建立的邊長比例尺"
                    : "Keep or hide built ratio scale labels on figure"
                }
              >
                <Ruler className="size-3.5" aria-hidden="true" />
                <span>{zh ? "比例" : "Scale"}</span>
              </button>
            ) : null}

            <button
              type="button"
              data-testid="lab-spotlight-toggle"
              aria-pressed={spotlightEnabled}
              onClick={() => setSpotlightEnabled((v) => !v)}
              className={cn(
                "flex w-full flex-col items-center justify-center gap-0.5 rounded-lg border px-0.5 py-1.5 text-[10px] leading-none font-semibold transition-colors",
                spotlightEnabled
                  ? "border-indigo-300 bg-indigo-50 text-indigo-900 hover:bg-indigo-100/80"
                  : "border-border bg-white text-muted-foreground hover:bg-muted",
              )}
              title={
                zh
                  ? "聚焦模式：檢視步驟時柔焦淡化非重點線條"
                  : "Spotlight mode: soften non-focused lines"
              }
            >
              <Focus className="size-3.5" aria-hidden="true" />
              <span>{zh ? "聚焦" : "Focus"}</span>
            </button>

            <button
              type="button"
              data-testid="lab-sketch-toggle"
              data-tour="draw-toggle"
              aria-pressed={sketchMode}
              onClick={toggleSketchMode}
              title={
                zh
                  ? "試試看：直接在圖上畫線或標角"
                  : "Try it: draw directly on the figure"
              }
              className={cn(
                "flex w-full flex-col items-center justify-center gap-0.5 rounded-lg border px-0.5 py-1.5 text-[10px] leading-none font-semibold transition-colors",
                sketchMode
                  ? "border-emerald-700 bg-emerald-700 text-white shadow-xs"
                  : "border-emerald-300 bg-emerald-50/80 text-emerald-900 hover:bg-emerald-100/80",
              )}
            >
              <Pencil className="size-3.5" aria-hidden="true" />
              <span>
                {sketchMode
                  ? zh
                    ? "試畫中"
                    : "Drawing"
                  : zh
                    ? "試畫"
                    : "Draw"}
              </span>
            </button>

            {!sketchMode && strokes.length > 0 ? (
              <button
                type="button"
                data-testid="lab-sketch-visibility"
                aria-pressed={showUserSketch}
                onClick={() => setShowUserSketch((v) => !v)}
                className={cn(
                  "flex w-full flex-col items-center justify-center gap-0.5 rounded-lg border px-0.5 py-1.5 text-[10px] leading-none font-semibold transition-colors",
                  showUserSketch
                    ? "border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200/80"
                    : "border-border bg-white text-muted-foreground hover:bg-muted",
                )}
                title={zh ? "顯示或隱藏自己的手繪草稿" : "Show or hide your sketch"}
              >
                {showUserSketch ? (
                  <Eye className="size-3.5" aria-hidden="true" />
                ) : (
                  <EyeOff className="size-3.5" aria-hidden="true" />
                )}
                <span>{zh ? `草稿(${strokes.length})` : `Ink(${strokes.length})`}</span>
              </button>
            ) : null}

            {qaMode && onQaQuickFlag ? (
              <button
                type="button"
                data-testid="qa-figure-flag-btn"
                onClick={onQaQuickFlag}
                className="flex w-full flex-col items-center justify-center gap-0.5 rounded-lg border border-rose-300 bg-rose-50 px-0.5 py-1.5 text-[10px] leading-none font-semibold text-rose-700 transition-colors hover:bg-rose-100"
                title="針對當前圖形記一筆 QA 問題 (快捷鍵 F)"
              >
                <Flag className="size-3" aria-hidden="true" />
                <span>記一筆</span>
              </button>
            ) : null}
          </div>

          <div className="flex w-full flex-col items-center gap-1 border-t border-slate-200/80 pt-1.5">
            <button
              type="button"
              className="inline-flex h-7 w-full items-center justify-center rounded-md border bg-white text-foreground hover:bg-muted"
              onClick={() => zoomBy(1.18)}
              aria-label={zh ? "放大圖形" : "Zoom in"}
              title={zh ? "放大圖形" : "Zoom in"}
            >
              <ZoomIn className="size-3.5" />
            </button>
            <button
              type="button"
              className="inline-flex h-7 w-full items-center justify-center rounded-md border bg-white text-foreground hover:bg-muted"
              onClick={() => zoomBy(1 / 1.18)}
              aria-label={zh ? "縮小圖形" : "Zoom out"}
              title={zh ? "縮小圖形" : "Zoom out"}
            >
              <ZoomOut className="size-3.5" />
            </button>
            <button
              type="button"
              className="inline-flex h-7 w-full items-center justify-center rounded-md border bg-white font-mono text-[10px] font-semibold text-foreground hover:bg-muted"
              onClick={() => setView({ scale: 1, x: 0, y: 0 })}
              title={zh ? "重設縮放 100%" : "Reset zoom 100%"}
            >
              100%
            </button>
          </div>
        </aside>
      ) : (
        <div className="flex shrink-0 flex-nowrap items-center justify-between gap-2 overflow-x-auto">
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              aria-pressed={!showMarks}
              className={cn(
                "inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-medium transition-colors",
                !showMarks
                  ? "border-[#111827] bg-[#111827] text-white"
                  : "border-border bg-white text-foreground hover:bg-muted",
              )}
              onClick={() =>
                setUserCleanSelection({
                  markCount: totalMarkCount,
                  revealNonce: revealMarksNonce,
                })
              }
            >
              <Eye className="size-3.5" aria-hidden="true" />
              {zh ? "原題圖" : "Original"}
            </button>
            <button
              type="button"
              disabled={totalMarkCount === 0}
              aria-pressed={showMarks}
              className={cn(
                "inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-45",
                showMarks
                  ? auxLineCount > 0
                    ? "border-[#059669] bg-[#059669] text-white"
                    : "border-[#2563eb] bg-[#2563eb] text-white"
                  : auxLineCount > 0
                    ? "border-[#bbf7d0] bg-white text-[#047857] hover:bg-[#ecfdf5]"
                    : "border-[#bfdbfe] bg-white text-[#1d4ed8] hover:bg-[#eff6ff]",
              )}
              onClick={() => setUserCleanSelection(null)}
            >
              <Layers className="size-3.5" aria-hidden="true" />
              {markedLabel}
            </button>
            {ratioScaleCount > 0 ? (
              <button
                type="button"
                data-testid="lab-ratio-scale-toggle"
                aria-pressed={showRatioScale && showMarks}
                onClick={() => {
                  if (!showMarks) {
                    setUserCleanSelection(null);
                    setShowRatioScale(true);
                  } else {
                    setShowRatioScale((v) => !v);
                  }
                }}
                className={cn(
                  "inline-flex items-center gap-1 rounded border px-2 py-1 text-xs font-medium transition-colors",
                  showRatioScale && showMarks
                    ? "border-cyan-600 bg-cyan-50 text-cyan-900 hover:bg-cyan-100/80"
                    : "border-border bg-white text-muted-foreground hover:bg-muted",
                )}
                title={
                  zh
                    ? "在圖上保留或隱藏已建立的邊長比例尺"
                    : "Keep or hide built ratio scale labels on figure"
                }
              >
                <Ruler className="size-3.5" aria-hidden="true" />
                {zh ? "比例尺" : "Scale"}
              </button>
            ) : null}
            <button
              type="button"
              data-testid="lab-spotlight-toggle"
              aria-pressed={spotlightEnabled}
              onClick={() => setSpotlightEnabled((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1 rounded border px-2 py-1 text-xs font-medium transition-colors",
                spotlightEnabled
                  ? "border-indigo-300 bg-indigo-50 text-indigo-900 hover:bg-indigo-100/80"
                  : "border-border bg-white text-muted-foreground hover:bg-muted",
              )}
              title={
                zh
                  ? "聚焦模式：檢視卡片時柔焦淡化非重點線條"
                  : "Spotlight mode: soften non-focused lines when inspecting a card"
              }
            >
              <Focus className="size-3.5" aria-hidden="true" />
              {zh ? "聚焦" : "Focus"}
            </button>
            <button
              type="button"
              data-testid="lab-sketch-toggle"
              aria-pressed={sketchMode}
              onClick={toggleSketchMode}
              className={cn(
                "inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-medium transition-colors",
                sketchMode
                  ? "border-emerald-700 bg-emerald-700 text-white shadow-xs"
                  : "border-emerald-300 bg-emerald-50/80 text-emerald-900 hover:bg-emerald-100/80",
              )}
            >
              <Pencil className="size-3.5" aria-hidden="true" />
              {sketchMode
                ? zh
                  ? "試試看中"
                  : "Sketching"
                : zh
                  ? "試試看"
                  : "Try it"}
            </button>
            {qaMode && onQaQuickFlag ? (
              <button
                type="button"
                data-testid="qa-figure-flag-btn"
                onClick={onQaQuickFlag}
                className="inline-flex items-center gap-1 rounded border border-rose-300 bg-rose-50 px-2 py-1 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100"
                title="針對當前圖形記一筆 QA 問題 (快捷鍵 F)"
              >
                <Flag className="size-3" aria-hidden="true" />
                記一筆
              </button>
            ) : null}
            {!sketchMode && strokes.length > 0 ? (
              <button
                type="button"
                data-testid="lab-sketch-visibility"
                aria-pressed={showUserSketch}
                onClick={() => setShowUserSketch((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1 rounded border px-2 py-1 text-xs font-medium transition-colors",
                  showUserSketch
                    ? "border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200/80"
                    : "border-border bg-white text-muted-foreground hover:bg-muted",
                )}
                title={zh ? "顯示或隱藏自己的手繪草稿" : "Show or hide your sketch"}
              >
                {showUserSketch ? (
                  <Eye className="size-3" aria-hidden="true" />
                ) : (
                  <EyeOff className="size-3" aria-hidden="true" />
                )}
                {zh ? `我的草稿 (${strokes.length})` : `My sketch (${strokes.length})`}
              </button>
            ) : null}
          </div>

          <div className="flex items-center gap-1">
            {isPinned ? (
              <button
                type="button"
                onClick={onClearPin}
                className="inline-flex h-7 items-center gap-1 rounded border border-border bg-white px-2 text-xs font-medium text-foreground hover:bg-muted"
              >
                <PinOff className="size-3" aria-hidden="true" />
                {zh ? "解除鎖定" : "Unlock"}
              </button>
            ) : null}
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
      )}

      <div
        ref={viewportRef}
        className={cn(
          "relative min-h-0 touch-none overflow-hidden bg-white",
          cinemaMode ? "h-full min-w-0 flex-1 p-1.5" : "rounded border",
          sketchMode
            ? sketchTool === "eraser"
              ? "cursor-cell border-emerald-400 ring-2 ring-emerald-500/20"
              : "cursor-crosshair border-emerald-400 ring-2 ring-emerald-500/20"
            : cinemaMode
              ? "cursor-grab active:cursor-grabbing"
              : "cursor-grab border-border/60 active:cursor-grabbing",
        )}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerLeave}
      >
        {sketchMode ? (
          <div
            data-testid="lab-sketch-toolbar"
            data-orientation={cinemaMode ? "vertical" : "horizontal"}
            onPointerDown={(event) => event.stopPropagation()}
            onPointerMove={(event) => event.stopPropagation()}
            className={cn(
              "absolute z-20 flex items-center gap-1 border border-slate-200 bg-white/95 shadow-sm backdrop-blur-xs",
              cinemaMode
                ? "top-1/2 left-2.5 -translate-y-1/2 flex-col rounded-2xl p-1.5"
                : "top-2 left-1/2 w-max max-w-[calc(100%-16px)] -translate-x-1/2 flex-wrap justify-center rounded-full px-2 py-1 sm:flex-nowrap",
            )}
          >
            <button
              type="button"
              data-testid="sketch-tool-pen"
              aria-pressed={sketchTool === "pen"}
              onClick={() => selectDrawTool("pen")}
              className={cn(
                "inline-flex items-center justify-center gap-1 font-medium transition-colors",
                cinemaMode ? "size-8 rounded-xl" : "h-7 rounded-full px-2.5 text-xs",
                sketchTool === "pen"
                  ? "bg-slate-900 text-white"
                  : "text-slate-700 hover:bg-slate-100",
              )}
              title={zh ? "自由手繪筆跡" : "Freehand pen"}
              aria-label={zh ? "自由畫" : "Pen"}
            >
              <Pen className="size-3.5" aria-hidden="true" />
              {!cinemaMode ? <span>{zh ? "自由畫" : "Pen"}</span> : null}
            </button>
            <button
              type="button"
              data-testid="sketch-tool-line"
              aria-pressed={sketchTool === "line"}
              onClick={() => selectDrawTool("line")}
              className={cn(
                "inline-flex items-center justify-center gap-1 font-medium transition-colors",
                cinemaMode ? "size-8 rounded-xl" : "h-7 rounded-full px-2.5 text-xs",
                sketchTool === "line"
                  ? "bg-slate-900 text-white"
                  : "text-slate-700 hover:bg-slate-100",
              )}
              title={zh ? "直線工具（靠近頂點自動吸附）" : "Straight line (snaps to vertices)"}
              aria-label={zh ? "直線" : "Line"}
            >
              <Slash className="size-3.5" aria-hidden="true" />
              {!cinemaMode ? <span>{zh ? "直線" : "Line"}</span> : null}
            </button>
            <button
              type="button"
              data-testid="sketch-tool-eraser"
              aria-pressed={sketchTool === "eraser"}
              onClick={() => selectDrawTool("eraser")}
              className={cn(
                "inline-flex items-center justify-center gap-1 font-medium transition-colors",
                cinemaMode ? "size-8 rounded-xl" : "h-7 rounded-full px-2.5 text-xs",
                sketchTool === "eraser"
                  ? "bg-slate-900 text-white"
                  : "text-slate-700 hover:bg-slate-100",
              )}
              title={zh ? "橡皮擦（點擊或劃過筆跡即可擦除）" : "Rubber / eraser (click or swipe strokes)"}
              aria-label={zh ? "橡皮擦" : "Rubber"}
            >
              <Eraser className="size-3.5" aria-hidden="true" />
              {!cinemaMode ? <span>{zh ? "橡皮擦" : "Rubber"}</span> : null}
            </button>

            <span
              className={cn("bg-slate-200", cinemaMode ? "my-0.5 h-px w-5" : "mx-0.5 h-4 w-px")}
              aria-hidden="true"
            />

            {(["black", "orange", "green"] as const).map((colorKey) => {
              const info = SKETCH_COLORS[colorKey];
              const isSelected = sketchTool !== "eraser" && sketchColor === colorKey;
              return (
                <button
                  key={colorKey}
                  type="button"
                  data-testid={`sketch-color-${colorKey}`}
                  aria-label={zh ? info.zh : info.en}
                  title={zh ? info.zh : info.en}
                  aria-pressed={isSelected}
                  onClick={() => selectColor(colorKey)}
                  className={cn(
                    "inline-flex size-6 items-center justify-center rounded-full border transition-transform",
                    isSelected
                      ? "scale-110 border-slate-900 ring-2 ring-slate-900/20"
                      : "border-slate-200 hover:scale-105",
                    sketchTool === "eraser" ? "opacity-55" : undefined,
                  )}
                >
                  <span
                    className="size-3.5 rounded-full"
                    style={{ backgroundColor: info.hex }}
                  />
                </button>
              );
            })}

            <span
              className={cn("bg-slate-200", cinemaMode ? "my-0.5 h-px w-5" : "mx-0.5 h-4 w-px")}
              aria-hidden="true"
            />

            <button
              type="button"
              data-testid="sketch-undo"
              disabled={history.length === 0}
              onClick={handleUndo}
              className={cn(
                "inline-flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35",
                cinemaMode ? "size-8 rounded-xl" : "size-7 rounded-full",
              )}
              aria-label={zh ? "復原上一步" : "Undo"}
              title={zh ? "復原 (Ctrl/Cmd+Z)" : "Undo (Ctrl/Cmd+Z)"}
            >
              <Undo2 className="size-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              data-testid="sketch-clear"
              disabled={strokes.length === 0}
              onClick={handleClearSketch}
              className={cn(
                "inline-flex items-center justify-center text-slate-700 hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-35",
                cinemaMode ? "size-8 rounded-xl" : "size-7 rounded-full",
              )}
              aria-label={zh ? "清空草稿" : "Clear sketch"}
              title={zh ? "清空全部筆跡" : "Clear all strokes"}
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              data-testid="sketch-done"
              onClick={toggleSketchMode}
              title={zh ? "完成草稿" : "Done sketching"}
              aria-label={zh ? "完成" : "Done"}
              className={cn(
                "inline-flex items-center justify-center gap-1 bg-emerald-700 font-medium text-white hover:bg-emerald-800",
                cinemaMode ? "size-8 rounded-xl" : "h-7 rounded-full px-2.5 text-xs",
              )}
            >
              <Check className="size-3.5" aria-hidden="true" />
              {!cinemaMode ? <span>{zh ? "完成" : "Done"}</span> : null}
            </button>
          </div>
        ) : null}

        {sketchMode && strokes.length === 0 && !draftStroke ? (
          <div className="pointer-events-none absolute top-2.5 left-1/2 z-10 -translate-x-1/2 rounded-full border border-emerald-200/80 bg-emerald-50/95 px-3 py-0.5 text-[11px] font-medium whitespace-nowrap text-emerald-900 shadow-2xs">
            {zh
              ? "直接在圖上畫線或標角 · 直線會自動吸附頂點 · 橡皮擦劃過即擦"
              : "Draw or mark directly · Line snaps to vertices · Swipe rubber to erase"}
          </div>
        ) : null}

        {blankPlaceholder &&
        templateOps.length === 0 &&
        activeMarkOps.length === 0 &&
        !activeHighlight &&
        persistentItems.length === 0 &&
        strokes.length === 0 &&
        !draftStroke ? (
          <div
            data-testid="lab-blank-canvas-hint"
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center p-6"
          >
            <div className="flex max-w-md flex-col items-center gap-1.5 rounded-2xl border border-dashed border-slate-300/90 bg-white/85 px-6 py-5 text-center shadow-2xs backdrop-blur-xs">
              <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-[10.5px] font-bold tracking-wide text-white">
                {zh ? "無附圖長題 · 空白起手" : "No Given Figure · Blank Canvas"}
              </span>
              <p className="text-[13.5px] font-semibold text-slate-800">
                {zh ? "試試根據題幹先自己起草圖，或按「開始推演」逐句建圖" : "Try sketching from the stem first, or click Start to build sentence by sentence"}
              </p>
              <p className="text-[11.5px] leading-relaxed text-slate-500">
                {zh
                  ? "點左側「試畫」可先動手畫圖 · 滑鼠移過上方藍色文字可即時預覽對應圖形"
                  : "Click Draw on the left rail to sketch · Hover highlighted clues above to preview"}
              </p>
            </div>
          </div>
        ) : null}

        {cinemaMode ? (
          <div
            data-testid="lab-color-legend"
            className="pointer-events-none absolute bottom-2 left-2.5 z-10 inline-flex flex-wrap items-center gap-x-2.5 gap-y-0.5 rounded-full border border-slate-200/80 bg-white/85 px-2.5 py-1 text-[10px] text-slate-600 shadow-2xs backdrop-blur-xs"
          >
            {legendChips}
          </div>
        ) : null}

        <div
          className={cn(
            cinemaMode ? "absolute inset-1.5 flex items-center justify-center" : undefined,
          )}
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
            transformOrigin: cinemaMode ? "50% 50%" : "0 0",
          }}
        >
          <div
            className="relative mx-auto"
            style={
              cinemaMode
                ? cinemaFigureStyle
                : {
                    width: "100%",
                    aspectRatio: `${model.viewWidth} / ${model.viewHeight}`,
                    maxHeight: "min(calc(100dvh - 204px), 630px)",
                    maxWidth: `calc(min(calc(100dvh - 204px), 630px) * ${model.viewHeight > 0 ? model.viewWidth / model.viewHeight : 1})`,
                  }
            }
          >
            <div
              className={cn(
                "lab-base-svg w-full select-none",
                cinemaMode ? "h-full" : undefined,
                spotlightActive ? "lab-spotlight-dim" : undefined,
              )}
              data-spotlight-dim={spotlightActive ? "true" : "false"}
              dangerouslySetInnerHTML={{ __html: renderedBaseSvg }}
            />
            <svg
              ref={svgRef}
              viewBox={model.viewBox}
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              {resolvedTargetAnchor &&
              (resolvedTargetAnchor.polygons.length > 0 ||
                resolvedTargetAnchor.sectors.length > 0) ? (
                <defs>
                  <pattern
                    id={hatchIdA}
                    patternUnits="userSpaceOnUse"
                    width="8"
                    height="8"
                    patternTransform="rotate(45)"
                  >
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="8"
                      stroke="rgba(225, 29, 72, 0.13)"
                      strokeWidth="2.2"
                    />
                  </pattern>
                  <pattern
                    id={hatchIdB}
                    patternUnits="userSpaceOnUse"
                    width="8"
                    height="8"
                    patternTransform="rotate(-45)"
                  >
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="8"
                      stroke="rgba(217, 119, 6, 0.13)"
                      strokeWidth="2.2"
                    />
                  </pattern>
                </defs>
              ) : null}

              {/* Layer 0: Persistent Subtle Target Watermark (polygons & sectors hatch + dashed outline / ghost target angle arc) */}
              {resolvedTargetAnchor ? (
                <g data-testid="lab-target-anchor-layer" className="lab-target-anchor-layer">
                  {resolvedTargetAnchor.polygons.map((poly, index) => {
                    const polyPts = poly.points
                      .map((id) => pts[id])
                      .filter((p): p is NonNullable<typeof p> => Boolean(p));
                    if (polyPts.length < 3) return null;
                    const pointsAttr = polyPts
                      .map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`)
                      .join(" ");
                    const isSecond = index % 2 === 1;
                    return (
                      <polygon
                        key={`tgt-poly-${index}`}
                        data-testid="lab-target-watermark-poly"
                        points={pointsAttr}
                        fill={`url(#${isSecond ? hatchIdB : hatchIdA})`}
                        stroke={isSecond ? "rgba(217, 119, 6, 0.32)" : "rgba(225, 29, 72, 0.28)"}
                        strokeWidth={1.6}
                        strokeDasharray="4 3"
                        strokeLinejoin="round"
                      />
                    );
                  })}
                  {resolvedTargetAnchor.sectors.map((sec, index) => {
                    const center = pts[sec.centerId];
                    const from = pts[sec.from];
                    const to = pts[sec.to];
                    if (!center || !from || !to) return null;
                    const via = sec.via ? pts[sec.via] : undefined;
                    const geom = curvedRegionPath(center, from, to, {
                      kind: sec.kind,
                      major: Boolean(sec.major),
                      via: via || null,
                      clockwise: sec.clockwise,
                    });
                    const isSecond = (resolvedTargetAnchor.polygons.length + index) % 2 === 1;
                    return (
                      <path
                        key={`tgt-sec-${index}`}
                        data-testid="lab-target-watermark-sector"
                        d={geom.path}
                        fill={`url(#${isSecond ? hatchIdB : hatchIdA})`}
                        stroke={isSecond ? "rgba(217, 119, 6, 0.32)" : "rgba(225, 29, 72, 0.28)"}
                        strokeWidth={1.6}
                        strokeDasharray="4 3"
                        strokeLinejoin="round"
                      />
                    );
                  })}
                  {resolvedTargetAnchor.angles.map((ang, index) => {
                    const v = pts[ang.vertex];
                    const a1 = pts[ang.arm1];
                    const a2 = pts[ang.arm2];
                    if (!v || !a1 || !a2) return null;
                    if (ang.rightAngle) {
                      const sq = rightAngleSquarePath(v, a1, a2, ang.radius ?? 14);
                      return (
                        <g key={`tgt-ang-${index}`} opacity={0.34}>
                          <path d={sq.wedgePath} fill="rgba(225, 29, 72, 0.14)" stroke="none" />
                          <path
                            d={sq.squarePath}
                            fill="none"
                            stroke="#e11d48"
                            strokeWidth={2}
                            strokeDasharray="3 2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </g>
                      );
                    }
                    const geom = angleWedgeGeometry(
                      v,
                      a1,
                      a2,
                      ang.radius ?? 28,
                      15,
                      Boolean(ang.reflex),
                    );
                    return (
                      <g key={`tgt-ang-${index}`} opacity={0.34}>
                        <path d={geom.wedgePath} fill="rgba(225, 29, 72, 0.14)" stroke="none" />
                        <path
                          d={geom.arcPath}
                          fill="none"
                          stroke="#e11d48"
                          strokeWidth={2}
                          strokeDasharray="3 2"
                          strokeLinecap="round"
                        />
                      </g>
                    );
                  })}
                  {resolvedTargetAnchor.segments.map((seg, index) => {
                    const p1 = pts[seg.a];
                    const p2 = pts[seg.b];
                    if (!p1 || !p2) return null;
                    return (
                      <line
                        key={`tgt-seg-${index}`}
                        data-testid="lab-target-watermark-segment"
                        x1={p1.x}
                        y1={p1.y}
                        x2={p2.x}
                        y2={p2.y}
                        stroke="#e11d48"
                        strokeOpacity={0.38}
                        strokeWidth={3.2}
                        strokeDasharray="6 4"
                        strokeLinecap="round"
                      />
                    );
                  })}
                </g>
              ) : null}

              {/* Layer 1: Base Geometry (polygon fills/borders, circles, arcs, solid segments, chevrons, ticks, dots) */}
              {showMarks && regularPersistent.length > 0 ? (
                <g
                  className={cn(
                    "lab-persistent-layer",
                    spotlightActive ? "lab-spotlight-dim" : undefined,
                  )}
                  style={!spotlightActive && normalizedHighlight ? { opacity: 0.85 } : undefined}
                >
                  {regularPersistent.map((item) => (
                    <g key={item.id}>
                      <OverlayElements
                        spec={item.overlay}
                        pts={pts}
                        circles={model.circles}
                        keyPrefix={item.id}
                        isPersistent
                        skipAngleLabels
                        renderLayer="geometry"
                        dualMarkSegments={dualMarkSegments}
                        qaDrag={qaDragController}
                      />
                    </g>
                  ))}
                </g>
              ) : null}

              {showMarks && ratioScalePersistent.length > 0 ? (
                <g
                  className="lab-ratio-scale-layer"
                  style={spotlightActive ? { opacity: 0.92 } : undefined}
                >
                  {ratioScalePersistent.map((item) => (
                    <g key={item.id}>
                      <OverlayElements
                        spec={item.overlay}
                        pts={pts}
                        circles={model.circles}
                        keyPrefix={item.id}
                        isPersistent
                        isRatioScale
                        skipAngleLabels
                        renderLayer="geometry"
                        dualMarkSegments={dualMarkSegments}
                        qaDrag={qaDragController}
                      />
                    </g>
                  ))}
                </g>
              ) : null}

              {normalizedHighlight ? (
                <g key={normalizedHighlight.id} className="lab-hl-layer">
                  <OverlayElements
                    spec={renderedHighlight || normalizedHighlight}
                    pts={pts}
                    circles={model.circles}
                    keyPrefix="hl"
                    skipAngleLabels
                    renderLayer="geometry"
                    dualMarkSegments={dualMarkSegments}
                    qaDrag={qaDragController}
                  />
                </g>
              ) : null}

              {/* Layer 2: Dashed Auxiliary Lines (strictly ABOVE all polygon fills & solid borders) */}
              <g data-testid="lab-aux-lines-layer" className="lab-aux-lines-layer">
                {showMarks && regularPersistent.length > 0
                  ? regularPersistent.map((item) => (
                      <DashedAuxSegmentElements
                        key={`aux-${item.id}`}
                        spec={item.overlay}
                        pts={pts}
                        keyPrefix={item.id}
                        isPersistent
                      />
                    ))
                  : null}
                {normalizedHighlight ? (
                  <DashedAuxSegmentElements
                    spec={renderedHighlight || normalizedHighlight}
                    pts={pts}
                    keyPrefix="hl"
                  />
                ) : null}
              </g>

              {/* Layer 3: Foreground Annotations (arrows with halo, polygon/segment/arc labels, vertex halos) */}
              {showMarks && regularPersistent.length > 0 ? (
                <g
                  className={cn(
                    "lab-persistent-layer",
                    spotlightActive ? "lab-spotlight-dim" : undefined,
                  )}
                  style={!spotlightActive && normalizedHighlight ? { opacity: 0.85 } : undefined}
                >
                  {regularPersistent.map((item) => (
                    <g key={`lbl-${item.id}`}>
                      <OverlayElements
                        spec={item.overlay}
                        pts={pts}
                        circles={model.circles}
                        keyPrefix={item.id}
                        isPersistent
                        skipAngleLabels
                        renderLayer="labels"
                        dualMarkSegments={dualMarkSegments}
                        qaDrag={qaDragController}
                      />
                    </g>
                  ))}
                </g>
              ) : null}

              {showMarks && ratioScalePersistent.length > 0 ? (
                <g
                  className="lab-ratio-scale-layer"
                  style={spotlightActive ? { opacity: 0.92 } : undefined}
                >
                  {ratioScalePersistent.map((item) => (
                    <g key={`lbl-${item.id}`}>
                      <OverlayElements
                        spec={item.overlay}
                        pts={pts}
                        circles={model.circles}
                        keyPrefix={item.id}
                        isPersistent
                        isRatioScale
                        skipAngleLabels
                        renderLayer="labels"
                        dualMarkSegments={dualMarkSegments}
                        qaDrag={qaDragController}
                      />
                    </g>
                  ))}
                </g>
              ) : null}

              {qaMode && !sketchMode ? (
                <g className="qa-vertex-drag-layer">
                  {Object.values(model.labelsByPointId || []).map((lab) => {
                    const elemKey = `vertex:${lab.pointId}`;
                    const off = getVertexOffset(lab.pointId);
                    const moved = off.dx !== 0 || off.dy !== 0;
                    const vx = lab.x + off.dx;
                    const vy = lab.y + off.dy;
                    return (
                      <g
                        key={`qa-v-${lab.pointId}`}
                        data-qa-draggable={elemKey}
                        style={{ pointerEvents: "all", cursor: "move" }}
                        onPointerDown={(e) =>
                          startQaDrag(e, {
                            elementKey: elemKey,
                            elementDesc: `頂點字母 \`${lab.text}\``,
                            labelText: lab.text,
                            x0: lab.x,
                            y0: lab.y,
                          })
                        }
                      >
                        <rect
                          x={vx - 13}
                          y={vy - 13}
                          width={26}
                          height={26}
                          rx={5}
                          fill={moved ? "rgba(254, 243, 199, 0.5)" : "rgba(254, 243, 199, 0.14)"}
                          stroke={moved ? "#d97706" : "rgba(217, 119, 6, 0.45)"}
                          strokeWidth={moved ? 1.5 : 1}
                          strokeDasharray="2 2"
                        />
                        {moved ? (
                          <text
                            x={vx}
                            y={vy}
                            fontFamily="STIX Two Text, Times New Roman, serif"
                            fontStyle="italic"
                            fontSize={lab.fontSize}
                            fill="#111827"
                            stroke="#ffffff"
                            strokeWidth={4.5}
                            strokeLinejoin="round"
                            paintOrder="stroke fill"
                            style={{ paintOrder: "stroke fill" }}
                            textAnchor="middle"
                            dominantBaseline="middle"
                          >
                            {lab.text}
                          </text>
                        ) : null}
                      </g>
                    );
                  })}
                </g>
              ) : null}

              {normalizedHighlight ? (
                <g key={`fg-${normalizedHighlight.id}`} className="lab-hl-layer">
                  <OverlayElements
                    spec={renderedHighlight || normalizedHighlight}
                    pts={pts}
                    circles={model.circles}
                    keyPrefix="hl"
                    skipAngleLabels
                    renderLayer="labels"
                    dualMarkSegments={dualMarkSegments}
                    qaDrag={qaDragController}
                  />
                  {!cinemaMode && callout && calloutLayout ? (
                    <g
                      key={`callout-${normalizedHighlight.id}-${callout.text}`}
                      data-testid="lab-svg-callout"
                      data-qa-draggable={qaMode ? calloutLayout.calloutKey : undefined}
                      className="lab-svg-callout"
                      style={qaMode ? { pointerEvents: "all", cursor: "move" } : undefined}
                      onPointerDown={
                        qaMode
                          ? (e) =>
                              startQaDrag(e, {
                                elementKey: calloutLayout.calloutKey,
                                elementDesc: `浮動定理氣泡 \`${callout.text}\``,
                                labelText: callout.text,
                                x0: calloutLayout.placement.boxX + calloutLayout.placement.boxW / 2,
                                y0: calloutLayout.placement.boxY + calloutLayout.placement.boxH / 2,
                              })
                          : undefined
                      }
                    >
                      <line
                        x1={calloutLayout.tailStartX}
                        y1={calloutLayout.tailStartY}
                        x2={calloutLayout.tailTipX}
                        y2={calloutLayout.tailTipY}
                        stroke={calloutLayout.style.ink}
                        strokeWidth={1.8}
                        strokeDasharray="3 2"
                        strokeLinecap="round"
                      />
                      <circle
                        cx={calloutLayout.tailTipX}
                        cy={calloutLayout.tailTipY}
                        r={3}
                        fill={calloutLayout.style.ink}
                      />
                      <rect
                        x={calloutLayout.boxX}
                        y={calloutLayout.boxY}
                        width={calloutLayout.placement.boxW}
                        height={calloutLayout.placement.boxH}
                        rx={calloutLayout.hasSubline || calloutLayout.isTwoLine ? 11 : 14}
                        fill={calloutLayout.bgFill}
                        stroke={
                          qaMode && calloutLayout.calloutMoved
                            ? "#d97706"
                            : calloutLayout.style.ink
                        }
                        strokeWidth={qaMode ? 2 : 1.6}
                        strokeDasharray={qaMode ? "4 2" : undefined}
                      />
                      {calloutLayout.hasSubline && callout.subline ? (
                        <>
                          <text
                            data-testid="lab-callout-zh"
                            x={calloutLayout.boxX + calloutLayout.placement.boxW / 2}
                            y={calloutLayout.boxY + 13.5}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fill={calloutLayout.style.badgeText}
                            fontSize={11.8}
                            fontWeight={700}
                          >
                            {renderSvgLabel(callout.lines[0], 11.8)}
                          </text>
                          <text
                            data-testid="lab-callout-en-sub"
                            x={calloutLayout.boxX + calloutLayout.placement.boxW / 2}
                            y={calloutLayout.boxY + 28.5}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fill={calloutLayout.style.badgeText}
                            fillOpacity={0.76}
                            fontSize={9.8}
                            fontWeight={600}
                          >
                            {renderSvgLabel(callout.subline, 9.8)}
                          </text>
                        </>
                      ) : calloutLayout.isTwoLine ? (
                        <>
                          <text
                            x={calloutLayout.boxX + calloutLayout.placement.boxW / 2}
                            y={calloutLayout.boxY + 14.5}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fill={calloutLayout.style.badgeText}
                            fontSize={11.5}
                            fontWeight={700}
                          >
                            {renderSvgLabel(callout.lines[0], 11.5)}
                          </text>
                          <text
                            x={calloutLayout.boxX + calloutLayout.placement.boxW / 2}
                            y={calloutLayout.boxY + 29.5}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fill={calloutLayout.style.badgeText}
                            fontSize={11.5}
                            fontWeight={700}
                          >
                            {renderSvgLabel(callout.lines[1], 11.5)}
                          </text>
                        </>
                      ) : (
                        <text
                          x={calloutLayout.boxX + calloutLayout.placement.boxW / 2}
                          y={calloutLayout.boxY + calloutLayout.placement.boxH / 2 + 0.5}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fill={calloutLayout.style.badgeText}
                          fontSize={12}
                          fontWeight={700}
                        >
                          {renderSvgLabel(callout.lines[0], 12)}
                        </text>
                      )}
                    </g>
                  ) : null}
                </g>
              ) : null}

              {/* Vertex letter halos (nudged vertices always + active spotlight vertices crisp on top) */}
              <g className="lab-spotlight-vertices">
                {Object.values(model.labelsByPointId || []).map((lab) => {
                  const off = getVertexOffset(lab.pointId);
                  const isActive = activeVertexLabels.some((a) => a.pointId === lab.pointId);
                  const isNudged = off.dx !== 0 || off.dy !== 0;
                  if (!isNudged && !(spotlightActive && isActive)) return null;
                  const dimmed = spotlightActive && !isActive;
                  return (
                    <text
                      key={`sv-${lab.pointId}`}
                      x={lab.x + off.dx}
                      y={lab.y + off.dy}
                      fontFamily="STIX Two Text, Times New Roman, serif"
                      fontStyle="italic"
                      fontSize={lab.fontSize}
                      fill="#111827"
                      fillOpacity={dimmed ? 0.18 : 1}
                      stroke="#ffffff"
                      strokeWidth={4.5}
                      strokeLinejoin="round"
                      paintOrder="stroke fill"
                      style={{ paintOrder: "stroke fill" }}
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      {lab.text}
                    </text>
                  );
                })}
              </g>

              {/* Topmost SVG angle-label layer: renders AFTER all lines, chords, dashed lines & arrows */}
              <g data-testid="lab-angle-labels-layer" className="lab-angle-labels-layer">
                {showMarks && regularPersistent.length > 0 ? (
                  <g
                    className={cn(
                      "lab-persistent-layer",
                      spotlightActive ? "lab-spotlight-dim" : undefined,
                    )}
                    style={!spotlightActive && normalizedHighlight ? { opacity: 0.85 } : undefined}
                  >
                    {regularPersistent.map((item) => (
                      <AngleLabelElements
                        key={`ang-lbl-${item.id}`}
                        spec={item.overlay}
                        pts={pts}
                        keyPrefix={item.id}
                        qaDrag={qaDragController}
                      />
                    ))}
                  </g>
                ) : null}
                {normalizedHighlight ? (
                  <g className="lab-hl-layer">
                    <AngleLabelElements
                      spec={renderedHighlight || normalizedHighlight}
                      pts={pts}
                      keyPrefix="hl"
                      qaDrag={qaDragController}
                    />
                  </g>
                ) : null}
                {resolvedTargetAnchor && resolvedTargetAnchor.angles.length > 0 ? (
                  <g opacity={0.38} data-testid="lab-target-watermark-angles">
                    {resolvedTargetAnchor.angles.map((ang, index) => {
                      const v = pts[ang.vertex];
                      const a1 = pts[ang.arm1];
                      const a2 = pts[ang.arm2];
                      if (!v || !a1 || !a2) return null;
                      const geom = ang.rightAngle
                        ? rightAngleSquarePath(v, a1, a2, ang.radius ?? 14)
                        : angleWedgeGeometry(v, a1, a2, ang.radius ?? 28, 15, Boolean(ang.reflex));
                      const lx = geom.labelX + (ang.labelOffset?.[0] || 0);
                      const ly = geom.labelY + (ang.labelOffset?.[1] || 0);
                      return (
                        <text
                          key={`tgt-ang-lbl-${index}`}
                          x={lx}
                          y={ly}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fill="#be123c"
                          stroke="#ffffff"
                          strokeWidth={3.6}
                          strokeLinejoin="round"
                          paintOrder="stroke fill"
                          style={{ paintOrder: "stroke fill" }}
                          fontSize={11.5}
                          fontWeight={700}
                        >
                          ?
                        </text>
                      );
                    })}
                  </g>
                ) : null}
                {resolvedTargetAnchor && resolvedTargetAnchor.segments.length > 0 ? (
                  <g opacity={0.42} data-testid="lab-target-watermark-segment-labels">
                    {resolvedTargetAnchor.segments.map((seg, index) => {
                      const p1 = pts[seg.a];
                      const p2 = pts[seg.b];
                      if (!p1 || !p2) return null;
                      const mx = (p1.x + p2.x) / 2 + (seg.labelOffset?.[0] || 0);
                      const my = (p1.y + p2.y) / 2 + (seg.labelOffset?.[1] || 0);
                      return (
                        <text
                          key={`tgt-seg-lbl-${index}`}
                          x={mx}
                          y={my}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fill="#be123c"
                          stroke="#ffffff"
                          strokeWidth={3.6}
                          strokeLinejoin="round"
                          paintOrder="stroke fill"
                          style={{ paintOrder: "stroke fill" }}
                          fontSize={12}
                          fontWeight={700}
                        >
                          ?
                        </text>
                      );
                    })}
                  </g>
                ) : null}
              </g>

              {(sketchMode || showUserSketch) && allRenderedStrokes.length > 0 ? (
                <g className="lab-sketch-layer">
                  {allRenderedStrokes.map((stroke) => {
                    const colorHex = SKETCH_COLORS[stroke.color].hex;
                    if (stroke.kind === "line") {
                      return (
                        <line
                          key={stroke.id}
                          x1={stroke.a.x}
                          y1={stroke.a.y}
                          x2={stroke.b.x}
                          y2={stroke.b.y}
                          stroke={colorHex}
                          strokeWidth={2.8}
                          strokeLinecap="round"
                        />
                      );
                    }
                    return (
                      <path
                        key={stroke.id}
                        d={pointsToSmoothSvgPath(stroke.points)}
                        fill="none"
                        stroke={colorHex}
                        strokeWidth={2.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    );
                  })}
                </g>
              ) : null}

              {sketchMode && sketchTool === "line" && snappedVertexPoint ? (
                <g className="lab-sketch-snap-indicator">
                  <circle
                    cx={snappedVertexPoint.x}
                    cy={snappedVertexPoint.y}
                    r={7}
                    fill="rgba(5, 150, 105, 0.16)"
                    stroke="#059669"
                    strokeWidth={2}
                  />
                </g>
              ) : null}

              {sketchMode && sketchTool === "eraser" && hoverCursor ? (
                <circle
                  cx={hoverCursor.x}
                  cy={hoverCursor.y}
                  r={eraserRadiusSvg}
                  fill="rgba(239, 68, 68, 0.08)"
                  stroke="#ef4444"
                  strokeWidth={1.6}
                  strokeDasharray="3 2"
                />
              ) : null}
            </svg>
          </div>
        </div>
      </div>

      {!cinemaMode ? (
        <div
          data-testid="lab-color-legend"
          className="flex shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-0.5 px-0.5 text-[11px] text-muted-foreground"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
            <span className="inline-flex items-center gap-1">
              <span className="size-2 rounded-full bg-[#2563eb]" aria-hidden="true" />
              {zh ? "題幹已知" : "Given"}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="size-2 rounded-full bg-[#e11d48]" aria-hidden="true" />
              {zh ? "所求目標" : "Target"}
            </span>
            <span className="inline-flex items-center gap-1">
              <span
                className="inline-block h-0.5 w-3.5 border-t-2 border-dashed border-[#059669]"
                aria-hidden="true"
              />
              {zh ? "輔助線" : "Aux line"}
            </span>
            <span className="inline-flex items-center gap-1">
              <span
                className="size-2.5 rounded-[2px] border border-[#d97706] bg-[#f59e0b]/25"
                aria-hidden="true"
              />
              {zh ? "推理形狀" : "Reference"}
            </span>
            {ratioScaleCount > 0 ? (
              <span className="inline-flex items-center gap-1">
                <span
                  className="size-2.5 rounded-[3px] border border-[#0e7490] bg-[#ecfeff]"
                  aria-hidden="true"
                />
                {zh ? "比例尺" : "Scale"}
              </span>
            ) : null}
            {stage === "solve" || stage === "forward" ? (
              <span className="inline-flex items-center gap-1">
                <span className="size-2 rounded-full bg-[#7c3aed]" aria-hidden="true" />
                {zh ? "已算數值" : "Derived"}
              </span>
            ) : null}
          </div>
          {stage !== "solve" && stage !== "forward" ? (
            <span className="text-[10.5px] text-slate-500">
              {stage === "ratio-scale"
                ? zh
                  ? "① 只構建邊長比例尺，不顯示面積結果"
                  : "① Edge scale only — areas hidden until ②"
                : zh
                  ? "上半場只做思路佈局，下半場才顯示計算結果"
                  : "Plan first — computed values appear in Part 2"}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
