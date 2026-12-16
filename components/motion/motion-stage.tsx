"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { Eraser, Minus, PenTool, Trash2, Undo2, X } from "lucide-react";
import {
  hitTestStroke,
  pointsToSmoothSvgPath,
  snapToNearestVertex,
  type SketchColor,
  type SketchPoint,
  type SketchStroke,
  type SketchTool,
} from "@/lib/lab/sketch-utils";
import {
  circleArcMidpoint,
  circleMinorArcPath,
  clamp01,
  computeAngleArcGeo,
  computeFocusViewBox,
  easeInOutCubic,
  easeOutCubic,
  lerpViewBox,
  MOTION_PALETTE,
  quadBezier,
} from "@/lib/motion/scene-compiler";
import type {
  AngleHotspot,
  CompiledMotionScene,
  MotionAction,
  MotionAnchor,
  MotionClip,
  MotionTone,
  PersistentStamp,
  PickAnglesCheckpoint,
  ViewBoxRect,
} from "@/lib/motion/types";

export type HoverSpotlight = {
  label: string;
  segments?: Array<[string, string]>;
  segmentLabels?: Array<{ a: string; b: string; label: string; labelOffset?: [number, number] }>;
  circles?: string[];
  angles?: Array<{ vertex: string; arm1: string; arm2: string; text?: string }>;
  polygons?: Array<{
    points: string[];
    label?: string;
    labelOffset?: [number, number];
    isTarget?: boolean;
  }>;
} | null;

export type InteractiveAnglePickState = {
  checkpoint: PickAnglesCheckpoint;
  pickedCorrectIds: string[];
  triedWrongIds: string[];
  hoveredId: string | null;
  solved: boolean;
  onHover: (id: string | null) => void;
  onPick: (hotspot: AngleHotspot) => void;
};

export type MotionSketchState = {
  /** Only true while student is actively in 試試看 draft mode; strictly false during playback */
  active: boolean;
  tool: SketchTool;
  color: SketchColor;
  strokes: SketchStroke[];
  onToolChange: (tool: SketchTool) => void;
  onColorChange: (color: SketchColor) => void;
  onAddStroke: (stroke: SketchStroke) => void;
  onEraseStrokeIds: (ids: string[]) => void;
  onUndo: () => void;
  onClear: () => void;
  onExit: () => void;
};

const DARK_SKETCH_COLORS: Record<SketchColor, { hex: string; label: string }> = {
  black: { hex: "#f8fafc", label: "白粉筆" },
  orange: { hex: "#fb923c", label: "亮橘筆" },
  green: { hex: "#34d399", label: "螢光綠" },
};

type MotionStageProps = {
  scene: CompiledMotionScene;
  clips: MotionClip[];
  clipIndex: number;
  localTime: number;
  legendTargetLabel?: string;
  hoverSpotlight?: HoverSpotlight;
  interactivePick?: InteractiveAnglePickState | null;
  sketch?: MotionSketchState | null;
};

function polygonCentroid(
  points: Record<string, { x: number; y: number }>,
  ids: string[],
): { x: number; y: number } | null {
  const pts = ids.map((id) => points[id]).filter(Boolean);
  if (pts.length === 0) return null;
  const sx = pts.reduce((acc, p) => acc + p.x, 0);
  const sy = pts.reduce((acc, p) => acc + p.y, 0);
  return { x: sx / pts.length, y: sy / pts.length };
}

function resolveAnchor(
  points: Record<string, { x: number; y: number }>,
  anchor: MotionAnchor,
): { x: number; y: number } | null {
  const ox = anchor.offset?.[0] ?? 0;
  const oy = anchor.offset?.[1] ?? 0;
  if (anchor.kind === "point") {
    const p = points[anchor.id];
    return p ? { x: p.x + ox, y: p.y + oy } : null;
  }
  if (anchor.kind === "segment") {
    const pa = points[anchor.a];
    const pb = points[anchor.b];
    if (!pa || !pb) return null;
    return { x: (pa.x + pb.x) / 2 + ox, y: (pa.y + pb.y) / 2 + oy };
  }
  const c = polygonCentroid(points, anchor.points);
  return c ? { x: c.x + ox, y: c.y + oy } : null;
}

function estimatePillWidth(text: string, fontSize: number): number {
  let units = 0;
  for (const ch of text) {
    units += /[\u25b3△]/.test(ch) ? 0.95 : /[\s.:/×]/.test(ch) ? 0.45 : 0.64;
  }
  return Math.max(24, Math.round(units * fontSize + 14));
}

/**
 * Resolve clean frameless label coordinates for Plan B 1D edge ratios (bold-italic text + glowing endpoint dots).
 */
function resolveFramelessRatioAnchor(
  pa: { x: number; y: number },
  pb: { x: number; y: number },
  labelOffset?: [number, number],
): { x: number; y: number } {
  const mx = (pa.x + pb.x) / 2;
  const my = (pa.y + pb.y) / 2;
  if (labelOffset && (labelOffset[0] !== 0 || labelOffset[1] !== 0)) {
    return { x: mx + labelOffset[0], y: my + labelOffset[1] };
  }
  const dx = pb.x - pa.x;
  const dy = pb.y - pa.y;
  const len = Math.hypot(dx, dy) || 1;
  let nx = -dy / len;
  let ny = dx / len;
  if (ny > 0.25) {
    nx = -nx;
    ny = -ny;
  }
  return { x: mx + nx * 16, y: my + ny * 16 };
}

/**
 * Build an offset parallel dimension span (`|← label →|`) lifted perpendicular to segment `pa -> pb` by `spanLift` px.
 * Ideal for animating whole-segment composite sums (e.g. `BD = 2 + 3 = 5`) cleanly alongside sub-segments (`BE = 2`, `ED = 3`).
 */
function buildSegmentSpanGeometry(
  pa: { x: number; y: number },
  pb: { x: number; y: number },
  spanLift: number,
  label: string,
  progress: number,
): {
  extA: { x1: number; y1: number; x2: number; y2: number };
  extB: { x1: number; y1: number; x2: number; y2: number };
  rayA: { x1: number; y1: number; x2: number; y2: number } | null;
  rayB: { x1: number; y1: number; x2: number; y2: number } | null;
  textX: number;
  textY: number;
} {
  const dx = pb.x - pa.x;
  const dy = pb.y - pa.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const sign = spanLift >= 0 ? 1 : -1;
  const absLift = Math.abs(spanLift);

  const ax = pa.x + nx * spanLift;
  const ay = pa.y + ny * spanLift;
  const bx = pb.x + nx * spanLift;
  const by = pb.y + ny * spanLift;
  const mx = (ax + bx) / 2;
  const my = (ay + by) / 2;

  const extStart = 5 * sign;
  const extEnd = (absLift + 5) * sign;
  const extA = {
    x1: pa.x + nx * extStart,
    y1: pa.y + ny * extStart,
    x2: pa.x + nx * extEnd,
    y2: pa.y + ny * extEnd,
  };
  const extB = {
    x1: pb.x + nx * extStart,
    y1: pb.y + ny * extStart,
    x2: pb.x + nx * extEnd,
    y2: pb.y + ny * extEnd,
  };

  const halfGap = Math.max(12, label.length * 4.4 + 8);
  const availHalf = len / 2 - 4;
  if (availHalf <= halfGap + 6 || progress <= 0.05) {
    return { extA, extB, rayA: null, rayB: null, textX: mx, textY: my };
  }
  const reach = halfGap + (availHalf - halfGap) * progress;
  const rayA = {
    x1: mx - ux * halfGap,
    y1: my - uy * halfGap,
    x2: mx - ux * reach,
    y2: my - uy * reach,
  };
  const rayB = {
    x1: mx + ux * halfGap,
    y1: my + uy * halfGap,
    x2: mx + ux * reach,
    y2: my + uy * reach,
  };
  return { extA, extB, rayA, rayB, textX: mx, textY: my };
}

function chevronPath(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  count: 1 | 2 = 1,
): string {
  const dx = bx - ax;
  const dy = by - ay;
  const len = Math.hypot(dx, dy) || 1;
  // Always orient horizontal arrows rightward for readability
  const sign = dx < -1e-3 ? -1 : 1;
  const ux = (dx / len) * sign;
  const uy = (dy / len) * sign;
  const nx = -uy;
  const ny = ux;
  const mx = (ax + bx) / 2;
  const my = (ay + by) / 2;
  const size = 5.5;
  const offsets = count === 2 ? [-4, 4] : [0];
  return offsets
    .map((off) => {
      const cx = mx + ux * off;
      const cy = my + uy * off;
      const p1x = cx - ux * size + nx * (size * 0.75);
      const p1y = cy - uy * size + ny * (size * 0.75);
      const p2x = cx - ux * size - nx * (size * 0.75);
      const p2y = cy - uy * size - ny * (size * 0.75);
      return `M ${p1x.toFixed(1)} ${p1y.toFixed(1)} L ${cx.toFixed(1)} ${cy.toFixed(1)} L ${p2x.toFixed(1)} ${p2y.toFixed(1)}`;
    })
    .join(" ");
}

function tickPath(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  count: 1 | 2 = 1,
): string {
  const dx = bx - ax;
  const dy = by - ay;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const mx = (ax + bx) / 2;
  const my = (ay + by) / 2;
  const half = 5;
  const offsets = count === 2 ? [-2.6, 2.6] : [0];
  return offsets
    .map((off) => {
      const cx = mx + ux * off;
      const cy = my + uy * off;
      const x1 = cx + nx * half;
      const y1 = cy + ny * half;
      const x2 = cx - nx * half;
      const y2 = cy - ny * half;
      return `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    })
    .join(" ");
}

function actionProgress(action: MotionAction, t: number): number | null {
  if (t < action.start) return null;
  if (action.hideAt !== undefined && t > action.hideAt) return null;
  if (t <= action.end) {
    const dur = Math.max(0.05, action.end - action.start);
    return clamp01((t - action.start) / dur);
  }
  return action.linger === false ? null : 1;
}

export function MotionStage({
  scene,
  clips,
  clipIndex,
  localTime,
  legendTargetLabel = "目標角",
  hoverSpotlight,
  interactivePick,
  sketch,
}: MotionStageProps) {
  const clip = clips[clipIndex] || clips[0];
  const prevClip = clipIndex > 0 ? clips[clipIndex - 1] : null;
  const isPickActive = Boolean(interactivePick && !hoverSpotlight);
  const isSketchActive = Boolean(sketch?.active && !isPickActive);

  // Voice-synced spotlight + soft background blur (strictly off when no focusWindows active)
  const activeFocus = useMemo(
    () =>
      !hoverSpotlight && !isSketchActive
        ? (clip.focusWindows || []).find((w) => localTime >= w.start && localTime <= w.end) || null
        : null,
    [clip.focusWindows, localTime, hoverSpotlight, isSketchActive],
  );
  const focusStyle = (id: string): { opacity: number; filter?: string; isSpotlight: boolean } => {
    if (!activeFocus) return { opacity: 1, filter: undefined, isSpotlight: false };
    if (activeFocus.activeIds.includes(id)) {
      return { opacity: 1, filter: undefined, isSpotlight: true };
    }
    return {
      opacity: activeFocus.dimOpacity ?? 0.2,
      filter: activeFocus.blur === false ? undefined : "url(#motion-soft-blur)",
      isSpotlight: false,
    };
  };

  const svgRef = useRef<SVGSVGElement | null>(null);
  const [draftStroke, setDraftStroke] = useState<SketchStroke | null>(null);
  const [snapVertexId, setSnapVertexId] = useState<string | null>(null);
  const lastEraserPtRef = useRef<SketchPoint | null>(null);
  const isPointerDownRef = useRef(false);

  const toSvgPoint = useCallback((clientX: number, clientY: number): SketchPoint | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const ctm = svg.getScreenCTM();
    if (!ctm) return null;
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const local = pt.matrixTransform(ctm.inverse());
    return { x: local.x, y: local.y };
  }, []);

  const handleSketchPointerDown = useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      if (!isSketchActive || !sketch) return;
      const rawPt = toSvgPoint(e.clientX, e.clientY);
      if (!rawPt) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      isPointerDownRef.current = true;

      if (sketch.tool === "eraser") {
        lastEraserPtRef.current = rawPt;
        const hitIds = sketch.strokes
          .filter((s) => hitTestStroke(s, rawPt, rawPt, 14))
          .map((s) => s.id);
        if (hitIds.length > 0) sketch.onEraseStrokeIds(hitIds);
        return;
      }

      if (sketch.tool === "line") {
        const snapped = snapToNearestVertex(rawPt, scene.points, 16);
        setSnapVertexId(snapped.snappedId);
        setDraftStroke({
          id: `sk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          kind: "line",
          color: sketch.color,
          a: snapped.point,
          b: snapped.point,
        });
        return;
      }

      setDraftStroke({
        id: `sk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        kind: "pen",
        color: sketch.color,
        points: [rawPt],
      });
    },
    [isSketchActive, sketch, toSvgPoint, scene.points],
  );

  const handleSketchPointerMove = useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      if (!isSketchActive || !sketch) return;
      const rawPt = toSvgPoint(e.clientX, e.clientY);
      if (!rawPt) return;

      if (!isPointerDownRef.current) {
        if (sketch.tool === "line") {
          const snapped = snapToNearestVertex(rawPt, scene.points, 16);
          setSnapVertexId(snapped.snappedId);
        } else if (snapVertexId !== null) {
          setSnapVertexId(null);
        }
        return;
      }

      if (sketch.tool === "eraser") {
        const from = lastEraserPtRef.current ?? rawPt;
        lastEraserPtRef.current = rawPt;
        const hitIds = sketch.strokes
          .filter((s) => hitTestStroke(s, from, rawPt, 14))
          .map((s) => s.id);
        if (hitIds.length > 0) sketch.onEraseStrokeIds(hitIds);
        return;
      }

      setDraftStroke((prev) => {
        if (!prev) return prev;
        if (prev.kind === "line") {
          const snapped = snapToNearestVertex(rawPt, scene.points, 16);
          setSnapVertexId(snapped.snappedId);
          return { ...prev, b: snapped.point };
        }
        const last = prev.points[prev.points.length - 1];
        if (last && Math.hypot(rawPt.x - last.x, rawPt.y - last.y) < 2) {
          return prev;
        }
        return { ...prev, points: [...prev.points, rawPt] };
      });
    },
    [isSketchActive, sketch, toSvgPoint, scene.points, snapVertexId],
  );

  const finalizeSketchStroke = useCallback(() => {
    if (!isPointerDownRef.current) return;
    isPointerDownRef.current = false;
    lastEraserPtRef.current = null;
    if (draftStroke && sketch) {
      if (
        draftStroke.kind === "pen" ||
        Math.hypot(draftStroke.b.x - draftStroke.a.x, draftStroke.b.y - draftStroke.a.y) >= 4
      ) {
        sketch.onAddStroke(draftStroke);
      }
    }
    setDraftStroke(null);
  }, [draftStroke, sketch]);

  const currentCamBox: ViewBoxRect = useMemo(
    () =>
      computeFocusViewBox(
        scene.points,
        clip.camera?.points,
        scene.fullViewBox,
        clip.camera?.pad ?? 42,
      ),
    [scene.points, scene.fullViewBox, clip.camera],
  );

  const prevCamBox: ViewBoxRect = useMemo(
    () =>
      prevClip
        ? computeFocusViewBox(
            scene.points,
            prevClip.camera?.points,
            scene.fullViewBox,
            prevClip.camera?.pad ?? 42,
          )
        : scene.fullViewBox,
    [scene.points, scene.fullViewBox, prevClip],
  );

  // Smooth camera transition over first 0.85s of clip (always full diagram during hover or sketch draft)
  const activeViewBox = useMemo(() => {
    if (hoverSpotlight || isSketchActive) return scene.fullViewBox;
    const camFrac = clamp01(localTime / 0.85);
    return lerpViewBox(prevCamBox, currentCamBox, camFrac);
  }, [hoverSpotlight, isSketchActive, scene.fullViewBox, prevCamBox, currentCamBox, localTime]);

  const baseOpacity = hoverSpotlight ? 0.25 : isSketchActive ? 0.9 : clip.baseDimOpacity;

  // Render subtle label pill halo for dark cinema legibility
  const labelTextStyle = {
    paintOrder: "stroke" as const,
    stroke: "#0b1120",
    strokeWidth: 4,
    strokeLinejoin: "round" as const,
  };

  const renderAngleStamp = (stamp: Extract<PersistentStamp, { kind: "angle" }>, key: string) => {
    const geo = computeAngleArcGeo(
      scene.points,
      stamp.vertex,
      stamp.arm1,
      stamp.arm2,
      stamp.radius ?? 26,
    );
    if (!geo) return null;
    const pal = MOTION_PALETTE[stamp.tone];
    const fs = focusStyle(stamp.id);
    const useRightAngle = Boolean(stamp.rightAngle || (geo.isRightAngle && stamp.label === "90°"));
    const anchor = geo.labelAnchor(
      (useRightAngle ? Math.max(18, (stamp.radius ?? 26) * 0.85) : (stamp.radius ?? 26)) + 15,
      stamp.labelOffset,
    );
    return (
      <g
        key={key}
        opacity={0.86 * fs.opacity}
        filter={fs.filter}
        style={{ transition: "opacity 180ms ease" }}
      >
        {useRightAngle ? (
          <>
            <path d={geo.rightAngleFillPath(1)} fill={pal.fill} />
            <path
              d={geo.rightAnglePath(1)}
              fill="none"
              stroke={pal.stroke}
              strokeWidth={1.65}
              strokeLinecap="round"
              strokeLinejoin="miter"
            />
          </>
        ) : (
          <>
            <path d={geo.wedgePath(1)} fill={pal.fill} />
            <path d={geo.arcPath(1)} fill="none" stroke={pal.stroke} strokeWidth={1.65} />
            {stamp.doubleArc ? (
              <path
                d={geo.arcPath(1, (stamp.radius ?? 26) + 4)}
                fill="none"
                stroke={pal.stroke}
                strokeWidth={1.2}
              />
            ) : null}
          </>
        )}
        <text
          x={anchor.x}
          y={anchor.y}
          fill={pal.stroke}
          fontSize="13.5"
          fontWeight="700"
          textAnchor="middle"
          dominantBaseline="central"
          style={labelTextStyle}
        >
          {stamp.label}
        </text>
      </g>
    );
  };

  return (
    <div
      data-testid="motion-stage"
      className={
        isSketchActive
          ? "relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-emerald-400/65 bg-[#0b1120] shadow-[0_0_24px_rgba(52,211,153,0.12)] transition-all"
          : isPickActive && !interactivePick?.solved
            ? "relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-amber-400/75 bg-[#0b1120] shadow-[0_0_28px_rgba(251,191,36,0.14)] transition-all"
            : isPickActive && interactivePick?.solved
              ? "relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-emerald-400/60 bg-[#0b1120] shadow-[0_0_24px_rgba(52,211,153,0.12)] transition-all"
              : "relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1120] shadow-inner transition-all"
      }
    >
      {/* Subtle blueprint dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage: "radial-gradient(rgba(148, 163, 184, 0.35) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Camera / Focus indicator badge (switches cleanly for Sketch Mode or Interactive Pick) */}
      <div className="pointer-events-none absolute top-2 left-2 z-10 flex max-w-[calc(100%-1rem)] items-center gap-2 sm:top-3 sm:left-3">
        {isSketchActive ? (
          <span
            data-testid="motion-sketch-banner"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/60 bg-emerald-500/20 px-2.5 py-0.5 text-[10.5px] font-bold text-emerald-100 shadow-lg backdrop-blur-sm sm:px-3 sm:py-1 sm:text-[11.5px]"
          >
            <span className="size-2 shrink-0 rounded-full bg-emerald-400" />
            <span className="sm:hidden">✏️ 草稿模式（播放時自動收起）</span>
            <span className="hidden sm:inline">
              ✏️ 試試看草稿模式（開始播放即自動收起，絕不遮擋講解動畫）
            </span>
          </span>
        ) : isPickActive && interactivePick ? (
          <span
            data-testid="motion-pick-banner"
            className={
              interactivePick.solved
                ? "inline-flex items-center gap-1.5 rounded-full border border-emerald-400/60 bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200 shadow-lg backdrop-blur-sm sm:px-3 sm:py-1 sm:text-[12px]"
                : "inline-flex items-center gap-1.5 rounded-full border border-amber-400/70 bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-100 shadow-lg backdrop-blur-sm sm:px-3 sm:py-1 sm:text-[12px]"
            }
          >
            <span
              className={
                interactivePick.solved
                  ? "size-2 shrink-0 rounded-full bg-emerald-400"
                  : "size-2 shrink-0 animate-ping rounded-full bg-amber-300"
              }
            />
            {interactivePick.solved
              ? `✓ 已點選正確 ${interactivePick.checkpoint.requiredCount} 隻角`
              : `👆 ${interactivePick.checkpoint.stageHint || "直接喺圖上點選角"}（${interactivePick.pickedCorrectIds.length} / ${interactivePick.checkpoint.requiredCount}）`}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/85 px-2 py-0.5 text-[10px] font-semibold text-slate-200 backdrop-blur-xs sm:px-2.5 sm:py-1 sm:text-[11px]">
            <span
              className="size-2 shrink-0 rounded-full"
              style={{
                backgroundColor:
                  clip.phase === "solve" ? MOTION_PALETTE.derived.stroke : MOTION_PALETTE.aux.stroke,
              }}
            />
            {hoverSpotlight ? `題幹預覽：${hoverSpotlight.label}` : clip.camera?.label || "全圖視角"}
          </span>
        )}
      </div>

      {/* Left-edge Vertical Floating Sketch Dock (only visible in 試試看 mode; zero vertical height cost) */}
      {isSketchActive && sketch ? (
        <div
          data-testid="motion-sketch-dock"
          className="absolute top-1/2 left-1.5 z-20 flex -translate-y-1/2 flex-col items-center gap-1 rounded-2xl border border-slate-700/90 bg-slate-900/92 p-1 shadow-2xl backdrop-blur-sm sm:left-3 sm:gap-1.5 sm:p-1.5"
        >
          <button
            type="button"
            data-testid="sketch-tool-pen"
            onClick={() => sketch.onToolChange("pen")}
            title="自由畫筆"
            className={
              sketch.tool === "pen"
                ? "flex size-7 items-center justify-center rounded-xl bg-emerald-400 text-slate-950 shadow-sm sm:size-8"
                : "flex size-7 items-center justify-center rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white sm:size-8"
            }
          >
            <PenTool className="size-3.5 sm:size-4" />
          </button>
          <button
            type="button"
            data-testid="sketch-tool-line"
            onClick={() => sketch.onToolChange("line")}
            title="直線（自動吸附頂點）"
            className={
              sketch.tool === "line"
                ? "flex size-7 items-center justify-center rounded-xl bg-emerald-400 text-slate-950 shadow-sm sm:size-8"
                : "flex size-7 items-center justify-center rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white sm:size-8"
            }
          >
            <Minus className="size-3.5 -rotate-45 sm:size-4" />
          </button>
          <button
            type="button"
            data-testid="sketch-tool-eraser"
            onClick={() => sketch.onToolChange("eraser")}
            title="橡皮擦"
            className={
              sketch.tool === "eraser"
                ? "flex size-7 items-center justify-center rounded-xl bg-rose-400 text-slate-950 shadow-sm sm:size-8"
                : "flex size-7 items-center justify-center rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white sm:size-8"
            }
          >
            <Eraser className="size-3.5 sm:size-4" />
          </button>

          <div className="my-0.5 h-px w-5 bg-slate-700" />

          {(["black", "orange", "green"] as const).map((c) => {
            const swatch = DARK_SKETCH_COLORS[c];
            const selected = sketch.color === c && sketch.tool !== "eraser";
            return (
              <button
                key={c}
                type="button"
                data-testid={`sketch-color-${c}`}
                onClick={() => {
                  sketch.onColorChange(c);
                  if (sketch.tool === "eraser") sketch.onToolChange("pen");
                }}
                title={swatch.label}
                aria-label={swatch.label}
                className={
                  selected
                    ? "flex size-6 items-center justify-center rounded-full ring-2 ring-white/90 sm:size-7"
                    : "flex size-6 items-center justify-center rounded-full opacity-75 hover:opacity-100 sm:size-7"
                }
              >
                <span
                  className="size-3.5 rounded-full border border-slate-950/60 sm:size-4"
                  style={{ backgroundColor: swatch.hex }}
                />
              </button>
            );
          })}

          <div className="my-0.5 h-px w-5 bg-slate-700" />

          <button
            type="button"
            data-testid="sketch-undo"
            onClick={sketch.onUndo}
            disabled={sketch.strokes.length === 0}
            title="復原上一筆"
            className="flex size-7 items-center justify-center rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-35 sm:size-8"
          >
            <Undo2 className="size-3.5 sm:size-4" />
          </button>
          <button
            type="button"
            data-testid="sketch-clear"
            onClick={sketch.onClear}
            disabled={sketch.strokes.length === 0}
            title="清除全部草稿"
            className="flex size-7 items-center justify-center rounded-xl text-slate-300 hover:bg-rose-500/20 hover:text-rose-300 disabled:opacity-35 sm:size-8"
          >
            <Trash2 className="size-3.5 sm:size-4" />
          </button>
          <button
            type="button"
            data-testid="sketch-close"
            onClick={sketch.onExit}
            title="收起草稿並回到講解畫面"
            className="flex size-7 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/90 text-slate-200 hover:bg-slate-700 sm:size-8"
          >
            <X className="size-3.5 sm:size-4" />
          </button>
        </div>
      ) : null}

      {/* Synced Bilingual Theorem Toast docked in top-right empty margin (zero diagram overlap) */}
      {!hoverSpotlight &&
        !isSketchActive &&
        (() => {
          const activeTheorem = (clip.theorems || []).find(
            (th) => localTime >= th.start && localTime <= th.end,
          );
          if (!activeTheorem) return null;
          const pal = MOTION_PALETTE[activeTheorem.tone];
          return (
            <div
              key={activeTheorem.id}
              data-testid="motion-theorem-toast"
              className="pointer-events-none absolute top-3 right-3 z-10 hidden max-w-[228px] rounded-xl border border-slate-700/85 bg-slate-900/92 px-3 py-2 shadow-xl backdrop-blur-sm animate-in fade-in slide-in-from-top-1 duration-200 lg:block"
              style={{ borderLeftWidth: "4px", borderLeftColor: pal.stroke }}
            >
              <p className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                本步定理 · Theorem
              </p>
              <p className="mt-0.5 text-[14.5px] leading-snug font-bold" style={{ color: pal.stroke }}>
                {activeTheorem.zh}
              </p>
              <p className="mt-0.5 font-mono text-[12px] leading-snug font-semibold text-slate-100">
                {activeTheorem.en}
              </p>
            </div>
          );
        })()}

      {/* Color legend pill (shown on tablet/desktop to keep mobile portrait canvas spacious) */}
      <div className="pointer-events-none absolute bottom-2.5 left-3 z-10 hidden flex-wrap items-center gap-3 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-[10.5px] text-slate-300 backdrop-blur-xs sm:flex">
        <span className="inline-flex items-center gap-1">
          <i className="size-2 rounded-full bg-[#38bdf8]" /> 題幹已知
        </span>
        <span className="inline-flex items-center gap-1">
          <i className="size-2 rounded-full bg-[#fb7185]" /> {legendTargetLabel}
        </span>
        <span className="inline-flex items-center gap-1">
          <i className="size-2 rounded-full bg-[#34d399]" /> 輔助線
        </span>
        <span className="inline-flex items-center gap-1">
          <i className="size-2 rounded-full bg-[#fbbf24]" /> 橋樑推理
        </span>
        <span className="inline-flex items-center gap-1">
          <i className="size-2 rounded-full bg-[#c084fc]" /> 算出結果
        </span>
      </div>

      <svg
        ref={svgRef}
        data-testid="motion-svg"
        viewBox={`${activeViewBox.x.toFixed(2)} ${activeViewBox.y.toFixed(2)} ${activeViewBox.w.toFixed(2)} ${activeViewBox.h.toFixed(2)}`}
        className={
          isSketchActive
            ? "relative z-0 h-full w-full cursor-crosshair touch-none select-none"
            : "relative z-0 h-full w-full select-none"
        }
        preserveAspectRatio="xMidYMid meet"
        onPointerDown={handleSketchPointerDown}
        onPointerMove={handleSketchPointerMove}
        onPointerUp={finalizeSketchStroke}
        onPointerCancel={finalizeSketchStroke}
        onPointerLeave={() => {
          setSnapVertexId(null);
          finalizeSketchStroke();
        }}
      >
        <defs>
          <filter id="motion-soft-blur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.1" />
          </filter>
          <pattern
            id="motion-target-hatch"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="8"
              stroke="#fb7185"
              strokeWidth="2.1"
              strokeOpacity="0.28"
            />
          </pattern>
          {(["given", "target", "aux", "bridge", "derived"] as const).map((tone) => (
            <marker
              key={tone}
              id={`motion-arrow-${tone}`}
              viewBox="0 0 10 10"
              refX="8.2"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 1.2 1.5 L 8.8 5 L 1.2 8.5 z" fill={MOTION_PALETTE[tone].stroke} />
            </marker>
          ))}
        </defs>

        {/* 1. Base Simple-Diagram geometry (dimmed & softly blurred during rack-focus spotlighting) */}
        <g
          opacity={activeFocus ? Math.min(baseOpacity, (activeFocus.dimOpacity ?? 0.2) + 0.06) : baseOpacity}
          filter={activeFocus && activeFocus.blur !== false ? "url(#motion-soft-blur)" : undefined}
          style={{ transition: "opacity 180ms ease" }}
        >
          {scene.circles.map((cir) => (
            <circle
              key={cir.id}
              cx={cir.cx}
              cy={cir.cy}
              r={cir.r}
              fill="none"
              stroke="#cbd5e1"
              strokeWidth={1.35}
            />
          ))}
          {scene.arcs.map((arc) => (
            <path
              key={arc.id}
              d={arc.d}
              fill="none"
              stroke="#cbd5e1"
              strokeWidth={1.35}
              strokeDasharray={arc.dashed ? "5 5" : undefined}
              strokeLinecap="round"
            />
          ))}
          {scene.segments.map((seg) => {
            const pa = scene.points[seg.a];
            const pb = scene.points[seg.b];
            if (!pa || !pb) return null;
            return (
              <line
                key={seg.id}
                x1={pa.x}
                y1={pa.y}
                x2={pb.x}
                y2={pb.y}
                stroke="#cbd5e1"
                strokeWidth={1.3}
                strokeDasharray={seg.dashed ? "5 5" : undefined}
                strokeLinecap="round"
              />
            );
          })}
        </g>

        {/* 2..7.8 Animation layers (strictly hidden during stem hover or isolated 試試看 draft mode) */}
        {!hoverSpotlight && !isSketchActive ? (
          <>
            {/* 2. Carry-forward persistent stamps established in previous clips */}
            {clip.carryForward?.map((stamp) => {
              if (stamp.kind === "polygon") {
                const pal = MOTION_PALETTE[stamp.tone];
                const fs = focusStyle(stamp.id);
                const ptsStr = stamp.points
                  .map((id) => scene.points[id])
                  .filter(Boolean)
                  .map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`)
                  .join(" ");
                if (!ptsStr) return null;
                const fillOp = stamp.fillHidden
                  ? 0
                  : stamp.hatch
                    ? 1
                    : Math.min(0.34, (stamp.opacity ?? 0.14) + (fs.isSpotlight ? 0.09 : 0));
                return (
                  <g
                    key={stamp.id}
                    opacity={fs.opacity}
                    filter={fs.filter}
                    style={{ transition: "opacity 180ms ease" }}
                  >
                    <polygon
                      points={ptsStr}
                      fill={
                        stamp.fillHidden
                          ? "none"
                          : stamp.hatch
                            ? "url(#motion-target-hatch)"
                            : pal.stroke
                      }
                      fillOpacity={fillOp}
                      stroke={stamp.strokeOutline || stamp.dashedOutline || fs.isSpotlight ? pal.stroke : "none"}
                      strokeWidth={fs.isSpotlight ? 2.1 : stamp.dashedOutline ? 1.55 : 1.2}
                      strokeDasharray={stamp.dashedOutline ? "5 4" : undefined}
                      strokeOpacity={fs.isSpotlight ? 0.98 : 0.85}
                    />
                  </g>
                );
              }
              if (stamp.kind === "segment") {
                const pa = scene.points[stamp.a];
                const pb = scene.points[stamp.b];
                if (!pa || !pb) return null;
                const pal = MOTION_PALETTE[stamp.tone];
                const fs = focusStyle(stamp.id);
                const showStroke = !stamp.strokeHidden || fs.isSpotlight;
                return (
                  <g
                    key={stamp.id}
                    opacity={fs.opacity}
                    filter={fs.filter}
                    style={{ transition: "opacity 180ms ease" }}
                  >
                    {showStroke ? (
                      <>
                        {fs.isSpotlight ? (
                          <line
                            x1={pa.x}
                            y1={pa.y}
                            x2={pb.x}
                            y2={pb.y}
                            stroke={pal.glow}
                            strokeOpacity={0.55}
                            strokeWidth={5.2}
                            strokeLinecap="round"
                          />
                        ) : null}
                        <line
                          x1={pa.x}
                          y1={pa.y}
                          x2={pb.x}
                          y2={pb.y}
                          stroke={pal.stroke}
                          strokeOpacity={fs.isSpotlight ? 0.98 : 0.8}
                          strokeWidth={fs.isSpotlight ? 2.4 : 1.6}
                          strokeDasharray={stamp.style === "dashed" ? "5 4" : undefined}
                          strokeLinecap="round"
                        />
                      </>
                    ) : null}
                    {stamp.parallelCount ? (
                      <path
                        d={chevronPath(pa.x, pa.y, pb.x, pb.y, stamp.parallelCount)}
                        fill="none"
                        stroke={pal.stroke}
                        strokeWidth={fs.isSpotlight ? 1.8 : 1.4}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity={fs.isSpotlight ? 1 : 0.85}
                      />
                    ) : null}
                    {stamp.tickCount ? (
                      <path
                        d={tickPath(pa.x, pa.y, pb.x, pb.y, stamp.tickCount)}
                        fill="none"
                        stroke={pal.stroke}
                        strokeWidth={fs.isSpotlight ? 1.9 : 1.5}
                        strokeLinecap="round"
                        opacity={0.95}
                      />
                    ) : null}
                    {showStroke && stamp.label && stamp.endpointDots !== false ? (
                      <>
                        <circle
                          cx={pa.x}
                          cy={pa.y}
                          r={fs.isSpotlight ? 3.6 : 2.9}
                          fill={pal.stroke}
                          stroke="#0b1120"
                          strokeWidth={1.3}
                        />
                        <circle
                          cx={pb.x}
                          cy={pb.y}
                          r={fs.isSpotlight ? 3.6 : 2.9}
                          fill={pal.stroke}
                          stroke="#0b1120"
                          strokeWidth={1.3}
                        />
                      </>
                    ) : null}
                  </g>
                );
              }
              return renderAngleStamp(stamp, stamp.id);
            })}

        {/* 3. Polygon fills (soft area tint, optional target hatch & dashed/solid outline) */}
        {!hoverSpotlight &&
          clip.actions.map((action) => {
            if (action.kind !== "poly-fill") return null;
            const rawP = actionProgress(action, localTime);
            if (rawP === null) return null;
            const easeP = easeOutCubic(rawP);
            const pal = MOTION_PALETTE[action.tone];
            const fs = focusStyle(action.id);
            const ptsStr = action.points
              .map((id) => scene.points[id])
              .filter(Boolean)
              .map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`)
              .join(" ");
            if (!ptsStr) return null;
            const baseFillOp = action.fillHidden
              ? 0
              : action.hatch
                ? easeP
                : Math.min(0.36, (action.opacity ?? 0.16) + (fs.isSpotlight ? 0.08 : 0)) * easeP;
            return (
              <g
                key={action.id}
                opacity={fs.opacity}
                filter={fs.filter}
                style={{ transition: "opacity 180ms ease" }}
              >
                <polygon
                  points={ptsStr}
                  fill={
                    action.fillHidden
                      ? "none"
                      : action.hatch
                        ? "url(#motion-target-hatch)"
                        : pal.stroke
                  }
                  fillOpacity={baseFillOp}
                  stroke={action.strokeOutline || action.dashedOutline || fs.isSpotlight ? pal.stroke : "none"}
                  strokeWidth={fs.isSpotlight ? (action.dashedOutline ? 2.2 : 2.0) : action.dashedOutline ? 1.8 : 1.35}
                  strokeDasharray={action.dashedOutline ? "6 4" : undefined}
                  strokeOpacity={easeP * (fs.isSpotlight ? 1 : 0.92)}
                />
              </g>
            );
          })}

        {/* 4. Circle arc glows (supports full circles, semicircles via centerId fallback, via routing & math labels) */}
        {!hoverSpotlight &&
          clip.actions.map((action) => {
            if (action.kind !== "arc-glow") return null;
            const rawP = actionProgress(action, localTime);
            if (rawP === null) return null;
            const easeP = easeInOutCubic(rawP);
            const pFrom = scene.points[action.from];
            const pTo = scene.points[action.to];
            if (!pFrom || !pTo) return null;
            const pCenter = scene.points[action.centerId];
            const matchedCir = scene.circles.find((c) => c.centerId === action.centerId);
            const cir =
              matchedCir ||
              (pCenter
                ? {
                    cx: pCenter.x,
                    cy: pCenter.y,
                    r: Math.hypot(pFrom.x - pCenter.x, pFrom.y - pCenter.y),
                  }
                : scene.circles[0]);
            if (!cir || cir.r <= 0.1) return null;
            const pVia = action.via ? scene.points[action.via] : null;
            const d = circleMinorArcPath(cir, pFrom, pTo, easeP, pVia);
            const pal = MOTION_PALETTE[action.tone];
            const fs = focusStyle(action.id);
            const arcW = action.strokeWidth ?? 2.6;
            const labelPt =
              action.label && rawP > 0.45
                ? circleArcMidpoint(cir, pFrom, pTo, pVia, 15)
                : null;
            return (
              <g
                key={action.id}
                opacity={fs.opacity}
                filter={fs.filter}
                style={{ transition: "opacity 180ms ease" }}
              >
                <path
                  d={d}
                  fill="none"
                  stroke={pal.glow}
                  strokeWidth={arcW + 3.2}
                  strokeLinecap="round"
                />
                <path
                  d={d}
                  fill="none"
                  stroke={pal.stroke}
                  strokeWidth={arcW}
                  strokeLinecap="round"
                />
                {labelPt && action.label ? (
                  <text
                    x={labelPt.x + (action.labelOffset?.[0] ?? 0)}
                    y={labelPt.y + (action.labelOffset?.[1] ?? 0)}
                    fill={pal.stroke}
                    fontSize={12.5}
                    fontWeight={700}
                    textAnchor="middle"
                    dominantBaseline="central"
                    opacity={clamp01((rawP - 0.45) / 0.35)}
                    style={{
                      paintOrder: "stroke",
                      stroke: "#020617",
                      strokeWidth: "4.5px",
                      strokeLinejoin: "round",
                    }}
                  >
                    {action.label}
                  </text>
                ) : null}
              </g>
            );
          })}

        {/* 5. Animated draw-segment actions (regular edges with Plan B endpoint dots, or offset spanLift dimension lines) */}
        {!hoverSpotlight &&
          clip.actions.map((action) => {
            if (action.kind !== "draw-segment") return null;
            const rawP = actionProgress(action, localTime);
            if (rawP === null) return null;
            const p = easeInOutCubic(rawP);
            const pa = scene.points[action.a];
            const pb = scene.points[action.b];
            if (!pa || !pb) return null;
            const pal = MOTION_PALETTE[action.tone];
            const fs = focusStyle(action.id);

            // Composite whole-segment dimension span (`|← 2 + 3 = 5 →|`) lifted parallel to edge
            if (action.spanLift) {
              const spanGeo = buildSegmentSpanGeometry(
                pa,
                pb,
                action.spanLift,
                action.label || "",
                p,
              );
              const extOp = clamp01(rawP / 0.35);
              return (
                <g
                  key={action.id}
                  opacity={fs.opacity}
                  filter={fs.filter}
                  style={{ transition: "opacity 180ms ease" }}
                >
                  {/* Delicate dashed extension ticks connecting real endpoints a, b to the span */}
                  <line
                    x1={spanGeo.extA.x1}
                    y1={spanGeo.extA.y1}
                    x2={spanGeo.extA.x2}
                    y2={spanGeo.extA.y2}
                    stroke={pal.stroke}
                    strokeWidth={1.2}
                    strokeDasharray="3 3"
                    opacity={extOp * 0.72}
                  />
                  <line
                    x1={spanGeo.extB.x1}
                    y1={spanGeo.extB.y1}
                    x2={spanGeo.extB.x2}
                    y2={spanGeo.extB.y2}
                    stroke={pal.stroke}
                    strokeWidth={1.2}
                    strokeDasharray="3 3"
                    opacity={extOp * 0.72}
                  />
                  {spanGeo.rayA ? (
                    <>
                      <line
                        x1={spanGeo.rayA.x1}
                        y1={spanGeo.rayA.y1}
                        x2={spanGeo.rayA.x2}
                        y2={spanGeo.rayA.y2}
                        stroke={pal.glow}
                        strokeWidth={4.5}
                        strokeLinecap="round"
                        opacity={0.42}
                      />
                      <line
                        x1={spanGeo.rayA.x1}
                        y1={spanGeo.rayA.y1}
                        x2={spanGeo.rayA.x2}
                        y2={spanGeo.rayA.y2}
                        stroke={pal.stroke}
                        strokeWidth={1.85}
                        strokeLinecap="round"
                        markerEnd={p > 0.25 ? `url(#motion-arrow-${action.tone})` : undefined}
                      />
                    </>
                  ) : null}
                  {spanGeo.rayB ? (
                    <>
                      <line
                        x1={spanGeo.rayB.x1}
                        y1={spanGeo.rayB.y1}
                        x2={spanGeo.rayB.x2}
                        y2={spanGeo.rayB.y2}
                        stroke={pal.glow}
                        strokeWidth={4.5}
                        strokeLinecap="round"
                        opacity={0.42}
                      />
                      <line
                        x1={spanGeo.rayB.x1}
                        y1={spanGeo.rayB.y1}
                        x2={spanGeo.rayB.x2}
                        y2={spanGeo.rayB.y2}
                        stroke={pal.stroke}
                        strokeWidth={1.85}
                        strokeLinecap="round"
                        markerEnd={p > 0.25 ? `url(#motion-arrow-${action.tone})` : undefined}
                      />
                    </>
                  ) : null}
                  {/* Highlighted anchor dots on the real endpoints a & b */}
                  <circle cx={pa.x} cy={pa.y} r={3.5} fill={pal.stroke} stroke="#0b1120" strokeWidth={1.3} opacity={extOp} />
                  <circle cx={pb.x} cy={pb.y} r={3.5} fill={pal.stroke} stroke="#0b1120" strokeWidth={1.3} opacity={extOp} />
                </g>
              );
            }

            const len = Math.hypot(pb.x - pa.x, pb.y - pa.y) || 1;
            const tipX = pa.x + (pb.x - pa.x) * p;
            const tipY = pa.y + (pb.y - pa.y) * p;
            const sw = (action.strokeWidth ?? 1.9) + (fs.isSpotlight ? 0.55 : 0);
            const showStroke = !action.strokeHidden || fs.isSpotlight;
            return (
              <g
                key={action.id}
                opacity={fs.opacity}
                filter={fs.filter}
                style={{ transition: "opacity 180ms ease" }}
              >
                {showStroke ? (
                  <>
                    {/* Subtle outer glow */}
                    <line
                      x1={pa.x}
                      y1={pa.y}
                      x2={tipX}
                      y2={tipY}
                      stroke={pal.glow}
                      strokeWidth={sw + (fs.isSpotlight ? 3.2 : 2.5)}
                      strokeLinecap="round"
                      opacity={fs.isSpotlight ? 0.58 : 0.38}
                    />
                    {action.style === "dashed" ? (
                      <line
                        x1={pa.x}
                        y1={pa.y}
                        x2={tipX}
                        y2={tipY}
                        stroke={pal.stroke}
                        strokeWidth={sw}
                        strokeDasharray="5 4"
                        strokeLinecap="round"
                      />
                    ) : (
                      <line
                        x1={pa.x}
                        y1={pa.y}
                        x2={pb.x}
                        y2={pb.y}
                        stroke={pal.stroke}
                        strokeWidth={sw}
                        strokeDasharray={len}
                        strokeDashoffset={len * (1 - p)}
                        strokeLinecap="round"
                      />
                    )}
                  </>
                ) : null}
                {action.parallelCount && p > 0.55 ? (
                  <path
                    d={chevronPath(pa.x, pa.y, pb.x, pb.y, action.parallelCount)}
                    fill="none"
                    stroke={pal.stroke}
                    strokeWidth={fs.isSpotlight ? 1.85 : 1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={clamp01((p - 0.55) / 0.35)}
                  />
                ) : null}
                {action.tickCount && p > 0.55 ? (
                  <path
                    d={tickPath(pa.x, pa.y, pb.x, pb.y, action.tickCount)}
                    fill="none"
                    stroke={pal.stroke}
                    strokeWidth={fs.isSpotlight ? 1.9 : 1.6}
                    strokeLinecap="round"
                    opacity={clamp01((p - 0.55) / 0.35)}
                  />
                ) : null}
                {showStroke && action.label && action.endpointDots !== false && p > 0.35 ? (
                  <>
                    <circle
                      cx={pa.x}
                      cy={pa.y}
                      r={fs.isSpotlight ? 3.6 : 3.0}
                      fill={pal.stroke}
                      stroke="#0b1120"
                      strokeWidth={1.3}
                      opacity={clamp01((p - 0.35) / 0.35)}
                    />
                    <circle
                      cx={pb.x}
                      cy={pb.y}
                      r={fs.isSpotlight ? 3.6 : 3.0}
                      fill={pal.stroke}
                      stroke="#0b1120"
                      strokeWidth={1.3}
                      opacity={clamp01((p - 0.35) / 0.35)}
                    />
                  </>
                ) : null}
                {action.penTip && rawP < 0.99 ? (
                  <circle cx={tipX} cy={tipY} r={3.3} fill="#ffffff" stroke={pal.stroke} strokeWidth={1.7} />
                ) : null}
              </g>
            );
          })}

        {/* 6. Animated angle sweep actions */}
        {!hoverSpotlight &&
          clip.actions.map((action) => {
            if (action.kind !== "sweep-angle") return null;
            const rawP = actionProgress(action, localTime);
            if (rawP === null) return null;
            const p = easeOutCubic(rawP);
            const geo = computeAngleArcGeo(
              scene.points,
              action.vertex,
              action.arm1,
              action.arm2,
              action.radius ?? 28,
            );
            if (!geo) return null;
            const pal = MOTION_PALETTE[action.tone];
            const fs = focusStyle(action.id);
            const useRightAngle = Boolean(
              action.rightAngle || (geo.isRightAngle && action.label === "90°"),
            );
            const anchor = geo.labelAnchor(
              (useRightAngle ? Math.max(18, (action.radius ?? 28) * 0.85) : (action.radius ?? 28)) + 16,
              action.labelOffset,
            );
            const labelOpacity = clamp01((rawP - 0.45) / 0.35);
            return (
              <g
                key={action.id}
                opacity={fs.opacity}
                filter={fs.filter}
                style={{ transition: "opacity 180ms ease" }}
              >
                {useRightAngle ? (
                  <>
                    <path d={geo.rightAngleFillPath(p)} fill={pal.fill} />
                    <path
                      d={geo.rightAnglePath(p)}
                      fill="none"
                      stroke={pal.stroke}
                      strokeWidth={1.85}
                      strokeLinecap="round"
                      strokeLinejoin="miter"
                    />
                  </>
                ) : (
                  <>
                    <path d={geo.wedgePath(p)} fill={pal.fill} />
                    <path d={geo.arcPath(p)} fill="none" stroke={pal.stroke} strokeWidth={1.85} strokeLinecap="round" />
                    {action.doubleArc ? (
                      <path
                        d={geo.arcPath(p, (action.radius ?? 28) + 4.5)}
                        fill="none"
                        stroke={pal.stroke}
                        strokeWidth={1.35}
                        strokeLinecap="round"
                      />
                    ) : null}
                  </>
                )}
                {action.label ? (
                  <text
                    x={anchor.x}
                    y={anchor.y}
                    fill={pal.stroke}
                    fontSize="14.5"
                    fontWeight="800"
                    textAnchor="middle"
                    dominantBaseline="central"
                    opacity={labelOpacity}
                    style={labelTextStyle}
                  >
                    {action.label}
                  </text>
                ) : null}
              </g>
            );
          })}

        {/* 7. Signature 3b1b Glide Angle actions: trail + sliding wedge + arrival stamp */}
        {!hoverSpotlight &&
          clip.actions.map((action) => {
            if (action.kind !== "glide-angle") return null;
            const rawP = actionProgress(action, localTime);
            if (rawP === null) return null;

            const fromGeo = computeAngleArcGeo(
              scene.points,
              action.from.vertex,
              action.from.arm1,
              action.from.arm2,
              action.from.radius ?? 26,
            );
            const toGeo = computeAngleArcGeo(
              scene.points,
              action.to.vertex,
              action.to.arm1,
              action.to.arm2,
              action.to.radius ?? 28,
            );
            if (!fromGeo || !toGeo) return null;

            const pal: { stroke: string; fill: string; glow: string } =
              MOTION_PALETTE[action.tone as MotionTone];
            const fs = focusStyle(action.id);
            const trail = quadBezier(
              { x: fromGeo.cx, y: fromGeo.cy },
              { x: toGeo.cx, y: toGeo.cy },
              action.curveLift ?? -36,
            );

            // Travel progress inside [0.12, 0.88]
            const travelT = easeInOutCubic(clamp01((rawP - 0.12) / 0.74));
            const curPos = trail.at(travelT);
            const curRadius =
              fromGeo.radius + (toGeo.radius - fromGeo.radius) * travelT;

            // Interpolate start/sweep angle so the gliding wedge smoothly rotates onto the target
            let startDiff = toGeo.startRad - fromGeo.startRad;
            while (startDiff <= -Math.PI) startDiff += Math.PI * 2;
            while (startDiff > Math.PI) startDiff -= Math.PI * 2;
            const curStart = fromGeo.startRad + startDiff * travelT;
            const curSweep =
              fromGeo.sweepRad + (toGeo.sweepRad - fromGeo.sweepRad) * travelT;

            const p1x = curPos.x + curRadius * Math.cos(curStart);
            const p1y = curPos.y + curRadius * Math.sin(curStart);
            const p2x = curPos.x + curRadius * Math.cos(curStart + curSweep);
            const p2y = curPos.y + curRadius * Math.sin(curStart + curSweep);
            const large = Math.abs(curSweep) > Math.PI ? 1 : 0;
            const sweepFlag = curSweep >= 0 ? 1 : 0;
            const movingWedge = `M ${curPos.x.toFixed(2)} ${curPos.y.toFixed(2)} L ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${curRadius.toFixed(1)} ${curRadius.toFixed(1)} 0 ${large} ${sweepFlag} ${p2x.toFixed(2)} ${p2y.toFixed(2)} Z`;
            const movingArc = `M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${curRadius.toFixed(1)} ${curRadius.toFixed(1)} 0 ${large} ${sweepFlag} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`;

            const arrived = rawP >= 0.86;
            const targetAnchor = toGeo.labelAnchor((action.to.radius ?? 28) + 16, action.labelOffset);
            const glideBisector = curStart + curSweep / 2;
            const movingLabelPt = {
              x: curPos.x + (curRadius + 15) * Math.cos(glideBisector),
              y: curPos.y + (curRadius + 15) * Math.sin(glideBisector),
            };

            return (
              <g
                key={action.id}
                opacity={fs.opacity}
                filter={fs.filter}
                style={{ transition: "opacity 180ms ease" }}
              >
                {/* Subtle source ring */}
                <path d={fromGeo.arcPath(1)} fill="none" stroke={pal.stroke} strokeWidth={1.2} opacity={0.45} />

                {/* Moving wedge during flight */}
                {!arrived ? (
                  <g>
                    <path d={movingWedge} fill={pal.fill} stroke={pal.glow} strokeWidth={2.4} />
                    <path d={movingArc} fill="none" stroke={pal.stroke} strokeWidth={1.95} />
                    {action.label ? (
                      <text
                        x={movingLabelPt.x}
                        y={movingLabelPt.y}
                        fill={pal.stroke}
                        fontSize="14"
                        fontWeight="800"
                        textAnchor="middle"
                        dominantBaseline="central"
                        style={labelTextStyle}
                      >
                        {action.label}
                      </text>
                    ) : null}
                  </g>
                ) : null}

                {/* Target stamped wedge + arrival pulse */}
                {arrived && action.stampTarget !== false ? (
                  <g>
                    <path d={toGeo.wedgePath(1)} fill={pal.fill} />
                    <path d={toGeo.arcPath(1)} fill="none" stroke={pal.stroke} strokeWidth={1.95} />
                    {action.doubleArc ? (
                      <path
                        d={toGeo.arcPath(1, (action.to.radius ?? 28) + 4.5)}
                        fill="none"
                        stroke={pal.stroke}
                        strokeWidth={1.35}
                      />
                    ) : null}
                    {action.label ? (
                      <text
                        x={targetAnchor.x}
                        y={targetAnchor.y}
                        fill={pal.stroke}
                        fontSize="14.5"
                        fontWeight="800"
                        textAnchor="middle"
                        dominantBaseline="central"
                        style={labelTextStyle}
                      >
                        {action.label}
                      </text>
                    ) : null}
                  </g>
                ) : null}
              </g>
            );
          })}

        {/* 7.5 Voice-synced angle mention callouts (pulse-angle: brief glowing arms + arc + math angle name) */}
        {!hoverSpotlight &&
          clip.actions.map((action) => {
            if (action.kind !== "pulse-angle") return null;
            if (localTime < action.start) return null;
            if (localTime > action.end && action.linger !== true) return null;

            const dur = Math.max(0.05, action.end - action.start);
            const rawP = clamp01((localTime - action.start) / dur);
            // Smooth fade-in -> glowing hold -> fade-out envelope
            const env =
              action.linger === true
                ? easeOutCubic(clamp01(rawP / 0.25))
                : rawP < 0.16
                  ? easeOutCubic(rawP / 0.16)
                  : rawP > 0.8
                    ? easeOutCubic(clamp01((1 - rawP) / 0.2))
                    : 1;

            const r = action.radius ?? 28;
            const geo = computeAngleArcGeo(scene.points, action.vertex, action.arm1, action.arm2, r);
            if (!geo) return null;
            const pal = MOTION_PALETTE[action.tone];
            const fs = focusStyle(action.id);
            const pv = scene.points[action.vertex];
            const p1 = scene.points[action.arm1];
            const p2 = scene.points[action.arm2];
            const useRightAngle = Boolean(
              action.rightAngle || (geo.isRightAngle && action.label === "90°"),
            );
            const anchor = geo.labelAnchor(
              (useRightAngle ? Math.max(18, r * 0.85) : r) + 16,
              action.labelOffset,
            );

            return (
              <g
                key={action.id}
                opacity={env * fs.opacity}
                filter={fs.filter}
                style={{ transition: "opacity 180ms ease" }}
              >
                {action.highlightArms !== false && pv && p1 && p2 ? (
                  <g>
                    <line
                      x1={pv.x}
                      y1={pv.y}
                      x2={p1.x}
                      y2={p1.y}
                      stroke={pal.glow}
                      strokeWidth={4.5}
                      strokeOpacity={0.45}
                      strokeLinecap="round"
                    />
                    <line
                      x1={pv.x}
                      y1={pv.y}
                      x2={p1.x}
                      y2={p1.y}
                      stroke={pal.stroke}
                      strokeWidth={2.0}
                      strokeLinecap="round"
                    />
                    <line
                      x1={pv.x}
                      y1={pv.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={pal.glow}
                      strokeWidth={4.5}
                      strokeOpacity={0.45}
                      strokeLinecap="round"
                    />
                    <line
                      x1={pv.x}
                      y1={pv.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={pal.stroke}
                      strokeWidth={2.0}
                      strokeLinecap="round"
                    />
                  </g>
                ) : null}
                {useRightAngle ? (
                  <>
                    <path d={geo.rightAngleFillPath(1)} fill={pal.fill} />
                    <path
                      d={geo.rightAnglePath(1)}
                      fill="none"
                      stroke={pal.glow}
                      strokeWidth={4.2}
                      strokeLinecap="round"
                      strokeLinejoin="miter"
                      opacity={0.55}
                    />
                    <path
                      d={geo.rightAnglePath(1)}
                      fill="none"
                      stroke={pal.stroke}
                      strokeWidth={2.0}
                      strokeLinecap="round"
                      strokeLinejoin="miter"
                    />
                  </>
                ) : (
                  <>
                    <path d={geo.wedgePath(1)} fill={pal.fill} />
                    <path
                      d={geo.arcPath(1)}
                      fill="none"
                      stroke={pal.glow}
                      strokeWidth={4.5}
                      strokeLinecap="round"
                      opacity={0.55}
                    />
                    <path d={geo.arcPath(1)} fill="none" stroke={pal.stroke} strokeWidth={2.1} strokeLinecap="round" />
                  </>
                )}
                {action.label ? (
                  <text
                    x={anchor.x}
                    y={anchor.y}
                    fill={pal.stroke}
                    fontSize="13.5"
                    fontWeight="800"
                    textAnchor="middle"
                    dominantBaseline="central"
                    style={labelTextStyle}
                  >
                    {action.label}
                  </text>
                ) : null}
              </g>
            );
          })}

        {/* 7.6 Animated curved transfer arrows (ratio comparisons & area propagation) */}
        {!hoverSpotlight &&
          clip.actions.map((action) => {
            if (action.kind !== "transfer-arrow") return null;
            const rawP = actionProgress(action, localTime);
            if (rawP === null) return null;
            const p = easeInOutCubic(rawP);
            const fromPt = resolveAnchor(scene.points, action.from);
            const toPt = resolveAnchor(scene.points, action.to);
            if (!fromPt || !toPt) return null;
            const dx = toPt.x - fromPt.x;
            const dy = toPt.y - fromPt.y;
            const dist = Math.hypot(dx, dy) || 1;
            const nx = -dy / dist;
            const ny = dx / dist;
            const lift = action.curveLift ?? 34;
            const ctrl = {
              x: (fromPt.x + toPt.x) / 2 + nx * lift,
              y: (fromPt.y + toPt.y) / 2 + ny * lift,
            };
            // Subdivide quadratic Bézier up to parameter p for smooth progressive draw-in
            const p01 = { x: fromPt.x + (ctrl.x - fromPt.x) * p, y: fromPt.y + (ctrl.y - fromPt.y) * p };
            const p12 = { x: ctrl.x + (toPt.x - ctrl.x) * p, y: ctrl.y + (toPt.y - ctrl.y) * p };
            const endPt = { x: p01.x + (p12.x - p01.x) * p, y: p01.y + (p12.y - p01.y) * p };
            const d = `M ${fromPt.x.toFixed(1)} ${fromPt.y.toFixed(1)} Q ${p01.x.toFixed(1)} ${p01.y.toFixed(1)} ${endPt.x.toFixed(1)} ${endPt.y.toFixed(1)}`;
            const pal = MOTION_PALETTE[action.tone];
            const fs = focusStyle(action.id);
            const midPt = {
              x: 0.25 * fromPt.x + 0.5 * ctrl.x + 0.25 * toPt.x,
              y: 0.25 * fromPt.y + 0.5 * ctrl.y + 0.25 * toPt.y,
            };
            const lx = midPt.x + (action.labelOffset?.[0] ?? 0);
            const ly = midPt.y + (action.labelOffset?.[1] ?? 0);
            const pillW = action.label ? estimatePillWidth(action.label, 12) : 0;
            return (
              <g
                key={action.id}
                opacity={fs.opacity}
                filter={fs.filter}
                style={{ transition: "opacity 180ms ease" }}
              >
                {/* Dark halo underlay so arrows read cleanly when crossing edges */}
                <path
                  d={d}
                  fill="none"
                  stroke="#0b1120"
                  strokeWidth={5.2}
                  strokeLinecap="round"
                  opacity={0.85}
                />
                {fs.isSpotlight ? (
                  <path
                    d={d}
                    fill="none"
                    stroke={pal.glow}
                    strokeWidth={5.5}
                    strokeLinecap="round"
                    opacity={0.42}
                  />
                ) : null}
                <path
                  d={d}
                  fill="none"
                  stroke={pal.stroke}
                  strokeWidth={fs.isSpotlight ? 2.4 : 2.05}
                  strokeDasharray={action.style === "dashed" ? "6 4" : undefined}
                  strokeLinecap="round"
                  markerEnd={p > 0.15 ? `url(#motion-arrow-${action.tone})` : undefined}
                />
                {action.startDot ? (
                  <circle
                    cx={fromPt.x}
                    cy={fromPt.y}
                    r={3.2}
                    fill={pal.stroke}
                    stroke="#0b1120"
                    strokeWidth={1.3}
                  />
                ) : null}
                {action.label && rawP > 0.35 ? (
                  <g opacity={clamp01((rawP - 0.35) / 0.35)}>
                    <rect
                      x={lx - pillW / 2}
                      y={ly - 10.5}
                      width={pillW}
                      height={21}
                      rx={10.5}
                      fill="#0f172a"
                      fillOpacity={0.95}
                      stroke={pal.stroke}
                      strokeWidth={fs.isSpotlight ? 1.7 : 1.35}
                    />
                    <text
                      x={lx}
                      y={ly}
                      fill={pal.stroke}
                      fontSize="12"
                      fontWeight="800"
                      textAnchor="middle"
                      dominantBaseline="central"
                    >
                      {action.label}
                    </text>
                  </g>
                ) : null}
              </g>
            );
          })}

        {/* 7.8 Top-layer Plan B 1D frameless edge ratios & 2D glowing polygon area cards */}
        {!hoverSpotlight && (
          <g>
            {/* Carry-forward 1D segment frameless ratios & 2D polygon area cards */}
            {clip.carryForward?.map((stamp) => {
              if (stamp.kind === "segment" && stamp.label) {
                const pa = scene.points[stamp.a];
                const pb = scene.points[stamp.b];
                if (!pa || !pb) return null;
                const pal = MOTION_PALETTE[stamp.tone];
                const fs = focusStyle(stamp.id);
                const anchor = resolveFramelessRatioAnchor(pa, pb, stamp.labelOffset);
                return (
                  <g
                    key={`cf-seglbl-${stamp.id}`}
                    opacity={fs.opacity}
                    filter={fs.filter}
                    style={{ transition: "opacity 180ms ease" }}
                  >
                    <text
                      x={anchor.x}
                      y={anchor.y}
                      fill={pal.stroke}
                      fontSize={fs.isSpotlight ? 17 : 15}
                      fontWeight="800"
                      fontStyle="italic"
                      textAnchor="middle"
                      dominantBaseline="central"
                      style={{
                        paintOrder: "stroke",
                        stroke: "#0b1120",
                        strokeWidth: 5,
                        strokeLinejoin: "round",
                      }}
                    >
                      {stamp.label}
                    </text>
                  </g>
                );
              }
              if (stamp.kind === "polygon" && stamp.label) {
                const c = polygonCentroid(scene.points, stamp.points);
                if (!c) return null;
                const pal = MOTION_PALETTE[stamp.tone];
                const fs = focusStyle(stamp.id);
                const lx = c.x + (stamp.labelOffset?.[0] ?? 0);
                const ly = c.y + (stamp.labelOffset?.[1] ?? 0);
                const fz = fs.isSpotlight ? 13.5 : 12.5;
                const pillW = estimatePillWidth(stamp.label, fz);
                return (
                  <g
                    key={`cf-polylbl-${stamp.id}`}
                    opacity={fs.opacity}
                    filter={fs.filter}
                    style={{ transition: "opacity 180ms ease" }}
                  >
                    {stamp.leader ? (
                      <line
                        x1={c.x}
                        y1={c.y}
                        x2={lx}
                        y2={ly}
                        stroke={pal.stroke}
                        strokeWidth={1.3}
                        strokeDasharray="3 3"
                        opacity={0.8}
                      />
                    ) : null}
                    {stamp.labelBox !== false ? (
                      <>
                        {fs.isSpotlight ? (
                          <rect
                            x={lx - pillW / 2 - 1}
                            y={ly - 12.5}
                            width={pillW + 2}
                            height={25}
                            rx={8.5}
                            fill="none"
                            stroke={pal.glow}
                            strokeWidth={4}
                            opacity={0.45}
                          />
                        ) : null}
                        <rect
                          x={lx - pillW / 2}
                          y={ly - 11.5}
                          width={pillW}
                          height={23}
                          rx={8}
                          fill="#0f172a"
                          fillOpacity={0.94}
                          stroke={pal.stroke}
                          strokeWidth={fs.isSpotlight ? 1.85 : 1.3}
                        />
                      </>
                    ) : null}
                    <text
                      x={lx}
                      y={ly}
                      fill={stamp.labelBox === false ? pal.stroke : "#f8fafc"}
                      fontSize={fz}
                      fontWeight="800"
                      textAnchor="middle"
                      dominantBaseline="central"
                      style={stamp.labelBox === false ? labelTextStyle : undefined}
                    >
                      {stamp.label}
                    </text>
                  </g>
                );
              }
              return null;
            })}

            {/* Active draw-segment Plan B frameless ratios & spanLift composite labels */}
            {clip.actions.map((action) => {
              if (action.kind !== "draw-segment" || !action.label) return null;
              const rawP = actionProgress(action, localTime);
              if (rawP === null || rawP < 0.2) return null;
              const pa = scene.points[action.a];
              const pb = scene.points[action.b];
              if (!pa || !pb) return null;
              const pal = MOTION_PALETTE[action.tone];
              const fs = focusStyle(action.id);
              const revealOp = clamp01((rawP - 0.2) / 0.35);

              const anchor = action.spanLift
                ? (() => {
                    const sg = buildSegmentSpanGeometry(pa, pb, action.spanLift, action.label, 1);
                    return {
                      x: sg.textX + (action.labelOffset?.[0] ?? 0),
                      y: sg.textY + (action.labelOffset?.[1] ?? 0),
                    };
                  })()
                : resolveFramelessRatioAnchor(pa, pb, action.labelOffset);

              return (
                <g
                  key={`act-seglbl-${action.id}`}
                  opacity={revealOp * fs.opacity}
                  filter={fs.filter}
                  style={{ transition: "opacity 180ms ease" }}
                >
                  <text
                    x={anchor.x}
                    y={anchor.y}
                    fill={pal.stroke}
                    fontSize={action.spanLift ? 15.5 : fs.isSpotlight ? 17 : 15}
                    fontWeight="800"
                    fontStyle="italic"
                    textAnchor="middle"
                    dominantBaseline="central"
                    style={{
                      paintOrder: "stroke",
                      stroke: "#0b1120",
                      strokeWidth: 5,
                      strokeLinejoin: "round",
                    }}
                  >
                    {action.label}
                  </text>
                </g>
              );
            })}

            {/* Active poly-fill 2D area cards (solid glowing rounded cards, distinct from 1D braces) */}
            {clip.actions.map((action) => {
              if (action.kind !== "poly-fill" || !action.label) return null;
              const rawP = actionProgress(action, localTime);
              if (rawP === null || rawP < 0.2) return null;
              const c = polygonCentroid(scene.points, action.points);
              if (!c) return null;
              const pal = MOTION_PALETTE[action.tone];
              const fs = focusStyle(action.id);
              const revealOp = clamp01((rawP - 0.2) / 0.35);
              const lx = c.x + (action.labelOffset?.[0] ?? 0);
              const ly = c.y + (action.labelOffset?.[1] ?? 0);
              const fz = fs.isSpotlight ? 13.5 : 13;
              const pillW = estimatePillWidth(action.label, fz);
              return (
                <g
                  key={`act-polylbl-${action.id}`}
                  opacity={revealOp * fs.opacity}
                  filter={fs.filter}
                  style={{ transition: "opacity 180ms ease" }}
                >
                  {action.leader ? (
                    <line
                      x1={c.x}
                      y1={c.y}
                      x2={lx}
                      y2={ly}
                      stroke={pal.stroke}
                      strokeWidth={1.35}
                      strokeDasharray="3 3"
                      opacity={0.85}
                    />
                  ) : null}
                  {action.labelBox !== false ? (
                    <>
                      {fs.isSpotlight ? (
                        <rect
                          x={lx - pillW / 2 - 1}
                          y={ly - 13}
                          width={pillW + 2}
                          height={26}
                          rx={9}
                          fill="none"
                          stroke={pal.glow}
                          strokeWidth={4.2}
                          opacity={0.48}
                        />
                      ) : null}
                      <rect
                        x={lx - pillW / 2}
                        y={ly - 12}
                        width={pillW}
                        height={24}
                        rx={8}
                        fill="#0f172a"
                        fillOpacity={0.96}
                        stroke={pal.stroke}
                        strokeWidth={fs.isSpotlight ? 1.95 : 1.45}
                      />
                    </>
                  ) : null}
                  <text
                    x={lx}
                    y={ly}
                    fill={action.labelBox === false ? pal.stroke : "#f8fafc"}
                    fontSize={fz}
                    fontWeight="800"
                    textAnchor="middle"
                    dominantBaseline="central"
                    style={action.labelBox === false ? labelTextStyle : undefined}
                  >
                    {action.label}
                  </text>
                </g>
              );
            })}
          </g>
        )}
          </>
        ) : null}

        {/* 8. Stem Hover Spotlight (instant pure-given preview on hover) */}
        {hoverSpotlight ? (
          <g>
            {hoverSpotlight.polygons?.map((poly, i) => {
              const ptsStr = poly.points
                .map((id) => scene.points[id])
                .filter(Boolean)
                .map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`)
                .join(" ");
              if (!ptsStr) return null;
              const pal = poly.isTarget ? MOTION_PALETTE.target : MOTION_PALETTE.given;
              const c = polygonCentroid(scene.points, poly.points);
              const lx = c ? c.x + (poly.labelOffset?.[0] ?? 0) : 0;
              const ly = c ? c.y + (poly.labelOffset?.[1] ?? 0) : 0;
              const pillW = poly.label ? estimatePillWidth(poly.label, 12.5) : 0;
              return (
                <g key={`hov-p-${i}`}>
                  <polygon
                    points={ptsStr}
                    fill={poly.isTarget ? "url(#motion-target-hatch)" : pal.stroke}
                    fillOpacity={poly.isTarget ? 1 : 0.22}
                    stroke={pal.stroke}
                    strokeWidth={1.9}
                    strokeDasharray={poly.isTarget ? "5 4" : undefined}
                  />
                  {poly.label && c ? (
                    <g>
                      <rect
                        x={lx - pillW / 2}
                        y={ly - 11.5}
                        width={pillW}
                        height={23}
                        rx={8}
                        fill="#0f172a"
                        fillOpacity={0.95}
                        stroke={pal.stroke}
                        strokeWidth={1.5}
                      />
                      <text
                        x={lx}
                        y={ly}
                        fill="#f8fafc"
                        fontSize="12.5"
                        fontWeight="800"
                        textAnchor="middle"
                        dominantBaseline="central"
                      >
                        {poly.label}
                      </text>
                    </g>
                  ) : null}
                </g>
              );
            })}
            {hoverSpotlight.circles?.map((cid) => {
              const cir = scene.circles.find((c) => c.centerId === cid) || scene.circles[0];
              if (!cir) return null;
              return (
                <circle
                  key={`hov-c-${cid}`}
                  cx={cir.cx}
                  cy={cir.cy}
                  r={cir.r}
                  fill="none"
                  stroke={MOTION_PALETTE.given.stroke}
                  strokeWidth={2.1}
                />
              );
            })}
            {hoverSpotlight.segments?.map(([a, b], i) => {
              const pa = scene.points[a];
              const pb = scene.points[b];
              if (!pa || !pb) return null;
              return (
                <line
                  key={`hov-s-${i}`}
                  x1={pa.x}
                  y1={pa.y}
                  x2={pb.x}
                  y2={pb.y}
                  stroke={MOTION_PALETTE.given.stroke}
                  strokeWidth={2.1}
                  strokeLinecap="round"
                />
              );
            })}
            {hoverSpotlight.segmentLabels?.map((sl, i) => {
              const pa = scene.points[sl.a];
              const pb = scene.points[sl.b];
              if (!pa || !pb) return null;
              const anchor = resolveFramelessRatioAnchor(pa, pb, sl.labelOffset);
              return (
                <g key={`hov-sl-${i}`}>
                  <circle
                    cx={pa.x}
                    cy={pa.y}
                    r={3.4}
                    fill={MOTION_PALETTE.given.stroke}
                    stroke="#0b1120"
                    strokeWidth={1.3}
                  />
                  <circle
                    cx={pb.x}
                    cy={pb.y}
                    r={3.4}
                    fill={MOTION_PALETTE.given.stroke}
                    stroke="#0b1120"
                    strokeWidth={1.3}
                  />
                  <text
                    x={anchor.x}
                    y={anchor.y}
                    fill={MOTION_PALETTE.given.stroke}
                    fontSize="16"
                    fontWeight="800"
                    fontStyle="italic"
                    textAnchor="middle"
                    dominantBaseline="central"
                    style={{
                      paintOrder: "stroke",
                      stroke: "#0b1120",
                      strokeWidth: 5,
                      strokeLinejoin: "round",
                    }}
                  >
                    {sl.label}
                  </text>
                </g>
              );
            })}
            {hoverSpotlight.angles?.map((ang, i) => {
              const geo = computeAngleArcGeo(scene.points, ang.vertex, ang.arm1, ang.arm2, 28);
              if (!geo) return null;
              const isTarget = ang.text === "?";
              const pal = isTarget ? MOTION_PALETTE.target : MOTION_PALETTE.given;
              const useRightAngle = Boolean(geo.isRightAngle && ang.text === "90°");
              const anchor = geo.labelAnchor(useRightAngle ? 34 : 44);
              return (
                <g key={`hov-a-${i}`}>
                  {useRightAngle ? (
                    <>
                      <path d={geo.rightAngleFillPath(1)} fill={pal.fill} />
                      <path
                        d={geo.rightAnglePath(1)}
                        fill="none"
                        stroke={pal.stroke}
                        strokeWidth={1.95}
                        strokeLinecap="round"
                        strokeLinejoin="miter"
                      />
                    </>
                  ) : (
                    <>
                      <path d={geo.wedgePath(1)} fill={pal.fill} />
                      <path d={geo.arcPath(1)} fill="none" stroke={pal.stroke} strokeWidth={1.95} />
                    </>
                  )}
                  {ang.text ? (
                    <text
                      x={anchor.x}
                      y={anchor.y}
                      fill={pal.stroke}
                      fontSize="14.5"
                      fontWeight="800"
                      textAnchor="middle"
                      dominantBaseline="central"
                      style={labelTextStyle}
                    >
                      {ang.text}
                    </text>
                  ) : null}
                </g>
              );
            })}
          </g>
        ) : null}

        {/* 8.5 Interactive Direct-on-Diagram Angle Picking Layer */}
        {isPickActive && interactivePick ? (
          <g data-testid="motion-angle-pick-layer">
            {/* Highlight the two bounding arms of the currently hovered hotspot so students unmistakably see which angle it is */}
            {(() => {
              const hoveredHs = interactivePick.checkpoint.hotspots.find(
                (h) => h.id === interactivePick.hoveredId,
              );
              if (!hoveredHs || interactivePick.solved) return null;
              const pv = scene.points[hoveredHs.vertex];
              const p1 = scene.points[hoveredHs.arm1];
              const p2 = scene.points[hoveredHs.arm2];
              if (!pv || !p1 || !p2) return null;
              const isPicked = interactivePick.pickedCorrectIds.includes(hoveredHs.id);
              const strokeCol = isPicked ? "#34d399" : "#fbbf24";
              return (
                <g className="pointer-events-none">
                  <line
                    x1={pv.x}
                    y1={pv.y}
                    x2={p1.x}
                    y2={p1.y}
                    stroke={strokeCol}
                    strokeWidth={2.0}
                    strokeOpacity={0.85}
                    strokeLinecap="round"
                  />
                  <line
                    x1={pv.x}
                    y1={pv.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={strokeCol}
                    strokeWidth={2.0}
                    strokeOpacity={0.85}
                    strokeLinecap="round"
                  />
                </g>
              );
            })()}

            {interactivePick.checkpoint.hotspots.map((hs) => {
              const isPickedCorrect = interactivePick.pickedCorrectIds.includes(hs.id);
              const isTriedWrong = interactivePick.triedWrongIds.includes(hs.id);
              const isHovered = interactivePick.hoveredId === hs.id;

              // Once solved, keep only the picked correct angles glowing cleanly
              if (interactivePick.solved && !isPickedCorrect) return null;

              const visR = hs.radius ?? 28;
              const hitR = hs.hitRadius ?? visR + 18;
              const visGeo = computeAngleArcGeo(scene.points, hs.vertex, hs.arm1, hs.arm2, visR);
              const hitGeo = computeAngleArcGeo(scene.points, hs.vertex, hs.arm1, hs.arm2, hitR);
              if (!visGeo || !hitGeo) return null;

              const midArcPt = visGeo.labelAnchor(visR * 0.72);
              const labelPt = visGeo.labelAnchor(visR + 17, hs.labelOffset);

              const fill = isPickedCorrect
                ? "rgba(52, 211, 153, 0.36)"
                : isHovered
                  ? "rgba(251, 191, 36, 0.36)"
                  : isTriedWrong
                    ? "rgba(251, 113, 133, 0.16)"
                    : "rgba(251, 191, 36, 0.14)";
              const stroke = isPickedCorrect
                ? "#34d399"
                : isHovered
                  ? "#fbbf24"
                  : isTriedWrong
                    ? "#fb7185"
                    : "#fde68a";
              const strokeDash = isPickedCorrect || isHovered ? undefined : "4 3";
              const strokeWidth = isPickedCorrect || isHovered ? 2.1 : 1.45;

              return (
                <g
                  key={hs.id}
                  data-testid={`angle-hotspot-${hs.id}`}
                  data-state={isPickedCorrect ? "correct" : isTriedWrong ? "wrong" : "idle"}
                  role="button"
                  tabIndex={interactivePick.solved ? -1 : 0}
                  aria-label={hs.label}
                  className={interactivePick.solved ? "outline-none" : "cursor-pointer outline-none"}
                  onMouseEnter={() => {
                    if (!interactivePick.solved) interactivePick.onHover(hs.id);
                  }}
                  onMouseLeave={() => {
                    if (!interactivePick.solved) interactivePick.onHover(null);
                  }}
                  onFocus={() => {
                    if (!interactivePick.solved) interactivePick.onHover(hs.id);
                  }}
                  onBlur={() => {
                    if (!interactivePick.solved) interactivePick.onHover(null);
                  }}
                  onClick={() => {
                    if (!interactivePick.solved) interactivePick.onPick(hs);
                  }}
                  onKeyDown={(e) => {
                    if (!interactivePick.solved && (e.key === "Enter" || e.key === " ")) {
                      e.preventDefault();
                      interactivePick.onPick(hs);
                    }
                  }}
                >
                  {/* Generous invisible hit wedge for effortless mouse/touch picking */}
                  <path d={hitGeo.wedgePath(1)} fill="rgba(0,0,0,0.001)" />

                  {/* Visible interactive wedge + arc */}
                  <path d={visGeo.wedgePath(1)} fill={fill} />
                  <path
                    d={visGeo.arcPath(1)}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={strokeWidth}
                    strokeDasharray={strokeDash}
                    strokeLinecap="round"
                  />

                  {/* Subtle pulsing tap dot on idle unpicked candidates (zero spoiler: identical on all candidates) */}
                  {!isPickedCorrect && !isTriedWrong && !isHovered ? (
                    <circle
                      cx={midArcPt.x}
                      cy={midArcPt.y}
                      r={3.2}
                      fill="#fde68a"
                      className="animate-pulse"
                    />
                  ) : null}

                  {/* Label on hover or after pick (pure math symbols only) */}
                  {isPickedCorrect ? (
                    <text
                      x={labelPt.x}
                      y={labelPt.y}
                      fill="#34d399"
                      fontSize="13.5"
                      fontWeight="800"
                      textAnchor="middle"
                      dominantBaseline="central"
                      style={labelTextStyle}
                    >
                      ✓ {hs.label}
                    </text>
                  ) : isHovered ? (
                    <text
                      x={labelPt.x}
                      y={labelPt.y}
                      fill="#fbbf24"
                      fontSize="13.5"
                      fontWeight="800"
                      textAnchor="middle"
                      dominantBaseline="central"
                      style={labelTextStyle}
                    >
                      {hs.label}
                    </text>
                  ) : isTriedWrong ? (
                    <text
                      x={midArcPt.x}
                      y={midArcPt.y}
                      fill="#fb7185"
                      fontSize="12"
                      fontWeight="800"
                      textAnchor="middle"
                      dominantBaseline="central"
                      style={labelTextStyle}
                    >
                      ✗
                    </text>
                  ) : null}
                </g>
              );
            })}
          </g>
        ) : null}

        {/* 8.8 Isolated Student Sketch Layer (ONLY rendered while 試試看 is active; NEVER affects animation playback) */}
        {isSketchActive && sketch ? (
          <g data-testid="motion-sketch-layer" className="pointer-events-none">
            {[...sketch.strokes, ...(draftStroke ? [draftStroke] : [])].map((stroke) => {
              const strokeHex = DARK_SKETCH_COLORS[stroke.color].hex;
              if (stroke.kind === "line") {
                return (
                  <line
                    key={stroke.id}
                    x1={stroke.a.x}
                    y1={stroke.a.y}
                    x2={stroke.b.x}
                    y2={stroke.b.y}
                    stroke={strokeHex}
                    strokeWidth={2.2}
                    strokeDasharray="6 4"
                    strokeLinecap="round"
                    opacity={0.95}
                  />
                );
              }
              return (
                <path
                  key={stroke.id}
                  d={pointsToSmoothSvgPath(stroke.points)}
                  fill="none"
                  stroke={strokeHex}
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={0.95}
                />
              );
            })}
            {/* Glowing vertex snap indicator when drawing straight lines */}
            {sketch.tool === "line" && snapVertexId && scene.points[snapVertexId] ? (
              <circle
                cx={scene.points[snapVertexId].x}
                cy={scene.points[snapVertexId].y}
                r={7}
                fill="rgba(52, 211, 153, 0.25)"
                stroke="#34d399"
                strokeWidth={1.8}
              />
            ) : null}
          </g>
        ) : null}

        {/* 9. Vertex letters always crisp on top with dark halo (unblurred during rack-focus) */}
        <g
          className="pointer-events-none"
          opacity={activeFocus ? 0.78 : 1}
          style={{ transition: "opacity 180ms ease" }}
        >
          {scene.labels.map((lab) => (
            <text
              key={`lbl-${lab.pointId}`}
              x={lab.x}
              y={lab.y}
              fill="#f8fafc"
              fontSize="15"
              fontWeight="700"
              fontStyle="italic"
              textAnchor="middle"
              dominantBaseline="central"
              style={labelTextStyle}
            >
              {lab.text}
            </text>
          ))}
        </g>
      </svg>
    </div>
  );
}
