"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Eye, Layers, PinOff, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { RichMathText } from "@/components/rich-math-text";
import {
  angleWedgeGeometry,
  buildLabFigureModel,
  circleArcPath,
  computeLabCrop,
  parallelChevronPaths,
  polygonCentroid,
  segmentMidpoint,
} from "@/lib/lab/figure-render.mjs";
import type { HighlightSpec, HighlightTone } from "@/lib/lab/types";
import { cn } from "@/lib/utils";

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

export function LabFigureCanvas({
  templateOps,
  allPossibleMarkOps,
  activeMarkOps,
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
  directMarkCount?: number;
  auxLineCount?: number;
  activeHighlight: HighlightSpec | null;
  isPinned: boolean;
  onClearPin: () => void;
  locale: "zh-HK" | "en";
}) {
  const zh = locale === "zh-HK";
  const [hiddenAtCount, setHiddenAtCount] = useState<number | null>(null);
  const showMarks = activeMarkOps.length > 0 && hiddenAtCount !== activeMarkOps.length;

  const fixedCrop = useMemo(
    () => computeLabCrop(templateOps, allPossibleMarkOps),
    [templateOps, allPossibleMarkOps],
  );

  const model = useMemo(
    () => buildLabFigureModel(templateOps, showMarks ? activeMarkOps : [], fixedCrop),
    [templateOps, activeMarkOps, showMarks, fixedCrop],
  );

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

  const pts = model.pointsById;
  const markedLabel =
    auxLineCount > 0
      ? zh
        ? `已標資料 ＋ 輔助線 (${auxLineCount})`
        : `Marked + Aux (${auxLineCount})`
      : zh
        ? `已標直接資料 (${directMarkCount || activeMarkOps.length})`
        : `Marked Givens (${directMarkCount || activeMarkOps.length})`;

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
            onClick={() => setHiddenAtCount(activeMarkOps.length)}
          >
            <Eye className="size-3.5" aria-hidden="true" />
            {zh ? "原題圖" : "Original"}
          </button>
          <button
            type="button"
            disabled={activeMarkOps.length === 0}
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
              {zh ? "🔵 直接資料 · 🔴 新添輔助線" : "🔵 Givens · 🔴 New aux"}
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
          <div className="relative w-full">
            <div
              className="lab-base-svg w-full select-none"
              dangerouslySetInnerHTML={{ __html: model.svg }}
            />
            <svg
              viewBox={model.viewBox}
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              {activeHighlight ? (
                <g key={activeHighlight.id} className="lab-hl-layer">
                  {(activeHighlight.polygons || []).map((poly, index) => {
                    const polyPts = poly.points.map((id) => pts[id]).filter(Boolean);
                    if (polyPts.length < 3) return null;
                    const style = TONE_STYLE[poly.tone];
                    const pointsAttr = polyPts
                      .map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`)
                      .join(" ");
                    const center = polygonCentroid(polyPts);
                    const pillW = poly.label ? estimatePillWidth(poly.label) : 0;
                    return (
                      <g key={`poly-${index}`}>
                        <polygon
                          points={pointsAttr}
                          fill={style.fill}
                          stroke={style.ink}
                          strokeWidth={2.8}
                          strokeLinejoin="round"
                          strokeDasharray={poly.dashed ? "7 5" : undefined}
                        />
                        {poly.label ? (
                          <g transform={`translate(${center.x.toFixed(2)}, ${center.y.toFixed(2)})`}>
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

                  {(activeHighlight.circleArcs || []).map((arc, index) => {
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
                      <g key={`carc-${index}`}>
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

                  {(activeHighlight.segments || []).map((seg, index) => {
                    const a = pts[seg.a];
                    const b = pts[seg.b];
                    if (!a || !b) return null;
                    const style = TONE_STYLE[seg.tone];
                    const chevrons = seg.parallelCount
                      ? parallelChevronPaths(a, b, seg.parallelCount, 9)
                      : [];
                    const mid = segmentMidpoint(a, b, seg.labelOffset);
                    const pillW = seg.label ? estimatePillWidth(seg.label) : 0;
                    return (
                      <g key={`seg-${index}`}>
                        <line
                          x1={a.x}
                          y1={a.y}
                          x2={b.x}
                          y2={b.y}
                          stroke={style.glow}
                          strokeWidth={8}
                          strokeLinecap="round"
                        />
                        <line
                          x1={a.x}
                          y1={a.y}
                          x2={b.x}
                          y2={b.y}
                          stroke={style.ink}
                          strokeWidth={3.5}
                          strokeLinecap="round"
                          strokeDasharray={seg.dashed ? "8 5" : undefined}
                          className={seg.dashed ? "lab-hl-dash" : undefined}
                        />
                        {chevrons.map((d, ci) => (
                          <path
                            key={ci}
                            d={d}
                            fill="none"
                            stroke={style.ink}
                            strokeWidth={2.6}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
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

                  {(activeHighlight.angles || []).map((ang, index) => {
                    const v = pts[ang.vertex];
                    const a1 = pts[ang.arm1];
                    const a2 = pts[ang.arm2];
                    if (!v || !a1 || !a2) return null;
                    const style = TONE_STYLE[ang.tone];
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
                      <g key={`ang-${index}`}>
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

                  {(activeHighlight.points || []).map((pt, index) => {
                    const coord = pts[pt.id];
                    if (!coord) return null;
                    const style = TONE_STYLE[pt.tone];
                    return (
                      <g key={`pt-${index}`}>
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
                        {pt.label ? (
                          <text
                            x={coord.x}
                            y={coord.y - 16}
                            textAnchor="middle"
                            fill={style.badgeText}
                            stroke="#ffffff"
                            strokeWidth={4}
                            paintOrder="stroke fill"
                            fontSize={12.5}
                            fontWeight={700}
                          >
                            {pt.label}
                          </text>
                        ) : null}
                      </g>
                    );
                  })}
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
              <span className="mr-1.5 inline-block size-2 rounded-full bg-[#dc2626] align-middle" />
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
          <p>
            {zh
              ? "把滑鼠移到右方任何「審題條件」或「幾何理由」膠囊，左側圖形會即時高亮對應部分；點擊膠囊可釘選。"
              : "Hover any translation cue or geometric-reason pill on the right to highlight its geometry here; click to pin."}
          </p>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border/50 pt-1.5 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <span className="size-2 rounded-full bg-[#dc2626]" />
            {zh ? "所求目標" : "Target"}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="size-2 rounded-full bg-[#2563eb]" />
            {zh ? "主關係" : "Primary"}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="size-2 rounded-full bg-[#d97706]" />
            {zh ? "對照角／弧" : "Reference"}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="size-2 rounded-full bg-[#059669]" />
            {zh ? "輔助線" : "Auxiliary"}
          </span>
        </div>
      </div>
    </div>
  );
}
