"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import type { BankQuestion } from "@/lib/bank/types";
import {
  angleWedgeGeometry,
  buildLabFigureModel,
  circleArcPath,
  computeLabCrop,
  computeLabPoints,
  equalTickPaths,
  parallelChevronPaths,
  polygonCentroid,
  rightAngleSquarePath,
  segmentMidpoint,
} from "@/lib/lab/figure-render.mjs";
import type { QaEntry } from "@/lib/lab/qa-store";
import type { HighlightTone, LabOverlaySpec, LabPrototype } from "@/lib/lab/types";
import { cn } from "@/lib/utils";

const MINI_TONE: Record<HighlightTone, { ink: string; fill: string; text: string }> = {
  primary: { ink: "#2563eb", fill: "rgba(37, 99, 235, 0.14)", text: "#1d4ed8" },
  secondary: { ink: "#d97706", fill: "rgba(245, 158, 11, 0.14)", text: "#b45309" },
  target: { ink: "#e11d48", fill: "rgba(225, 29, 72, 0.16)", text: "#be123c" },
  derived: { ink: "#7c3aed", fill: "rgba(124, 58, 237, 0.15)", text: "#6d28d9" },
  auxiliary: { ink: "#059669", fill: "rgba(5, 150, 105, 0.14)", text: "#047857" },
};

function estimateMiniPillW(text: string): number {
  let w = 16;
  for (const ch of text) w += /[\u3400-\u9fff]/.test(ch) ? 12 : 7.4;
  return Math.max(28, w);
}

function StressTestThumbnail({
  prototype,
  question,
}: {
  prototype: LabPrototype;
  question: BankQuestion;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(
    () => typeof window !== "undefined" && typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const el = hostRef.current;
    if (!el || visible || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "240px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);

  const rendered = useMemo(() => {
    if (!visible) return null;
    const templateOps = question.figure?.ops || [];
    const auxOps = [
      ...(prototype.ratioScaleSteps || []).flatMap((s) => s.unlockAuxOps || []),
      ...prototype.backwardNodes.flatMap((n) => n.unlockAuxOps || []),
    ];
    const crop = computeLabCrop(templateOps, auxOps);
    const model = buildLabFigureModel(templateOps, auxOps, crop);
    const pts = auxOps.length > 0 ? computeLabPoints(templateOps, auxOps, crop) : model.pointsById;

    const ratioScaleOverlays = (prototype.ratioScaleSteps || [])
      .map((s) => s.scaleOverlay)
      .filter((o): o is LabOverlaySpec => Boolean(o));
    const ratioSegKeys = new Set<string>();
    for (const ov of ratioScaleOverlays) {
      for (const seg of ov.segments || []) {
        if (seg.label) ratioSegKeys.add([seg.a, seg.b].sort().join("-"));
      }
    }
    const directOverlays = prototype.directMarks.map((m) => {
      if (ratioSegKeys.size === 0 || !m.persistentOverlay.segments?.length) {
        return m.persistentOverlay;
      }
      return {
        ...m.persistentOverlay,
        segments: m.persistentOverlay.segments.map((seg) =>
          seg.label && ratioSegKeys.has([seg.a, seg.b].sort().join("-"))
            ? { ...seg, label: undefined }
            : seg,
        ),
      };
    });

    const overlays: LabOverlaySpec[] = [
      ...directOverlays,
      ...ratioScaleOverlays,
      ...prototype.forwardSteps.flatMap((s) =>
        s.reasonChips.map((c) => c.derivedOverlay).filter((o): o is LabOverlaySpec => Boolean(o)),
      ),
    ];

    return { model, pts, overlays };
  }, [visible, prototype, question]);

  return (
    <div
      ref={hostRef}
      className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded border border-border/60 bg-white p-1"
    >
      {rendered ? (
        <svg
          viewBox={rendered.model.viewBox}
          className="h-full w-full select-none"
          aria-hidden="true"
        >
          <g dangerouslySetInnerHTML={{ __html: rendered.model.svg }} />
          {rendered.overlays.map((spec, oi) => (
            <g key={oi}>
              {(spec.polygons || []).map((poly, pi) => {
                const coords = poly.points
                  .map((id) => rendered.pts[id])
                  .filter((p): p is NonNullable<typeof p> => Boolean(p));
                if (coords.length < 3) return null;
                const style = MINI_TONE[poly.tone];
                const c = polygonCentroid(coords);
                const lx = c.x + (poly.labelOffset?.[0] || 0);
                const ly = c.y + (poly.labelOffset?.[1] || 0);
                return (
                  <g key={`p-${pi}`}>
                    <polygon
                      points={coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")}
                      fill={poly.fillHidden ? "none" : style.fill}
                      stroke={poly.strokeHidden ? "none" : style.ink}
                      strokeWidth={1.8}
                    />
                    {poly.label ? (
                      <text
                        x={lx}
                        y={ly}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill={style.text}
                        stroke="#fff"
                        strokeWidth={3.5}
                        paintOrder="stroke fill"
                        fontSize={12}
                        fontWeight={700}
                      >
                        {poly.label}
                      </text>
                    ) : null}
                  </g>
                );
              })}

              {(spec.circleArcs || []).map((arc, ci) => {
                const center = rendered.pts[arc.centerId];
                const from = rendered.pts[arc.from];
                const to = rendered.pts[arc.to];
                if (!center || !from || !to) return null;
                const style = MINI_TONE[arc.tone];
                const geom = circleArcPath(center, from, to, Boolean(arc.major));
                return (
                  <path
                    key={`ca-${ci}`}
                    d={geom.path}
                    fill="none"
                    stroke={style.ink}
                    strokeWidth={3}
                  />
                );
              })}

              {(spec.segments || []).map((seg, si) => {
                const a = rendered.pts[seg.a];
                const b = rendered.pts[seg.b];
                if (!a || !b) return null;
                const style = MINI_TONE[seg.tone];
                const mid = segmentMidpoint(a, b, seg.labelOffset);
                const chevrons = seg.parallelCount
                  ? parallelChevronPaths(a, b, seg.parallelCount, 9, seg.parallelPos ?? 0.5)
                  : [];
                const ticks = seg.tickCount
                  ? equalTickPaths(a, b, seg.tickCount, 8, seg.tickPos ?? 0.5)
                  : [];
                const pw = seg.label ? estimateMiniPillW(seg.label) : 0;
                return (
                  <g key={`s-${si}`}>
                    {!seg.strokeHidden ? (
                      <line
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke={style.ink}
                        strokeWidth={2.2}
                        strokeDasharray={seg.dashed ? "7 4" : undefined}
                      />
                    ) : null}
                    {chevrons.map((d, k) => (
                      <path key={`ch-${k}`} d={d} fill="none" stroke={style.ink} strokeWidth={2.4} />
                    ))}
                    {ticks.map((d, k) => (
                      <path key={`tk-${k}`} d={d} fill="none" stroke={style.ink} strokeWidth={2.4} />
                    ))}
                    {seg.label ? (
                      <g transform={`translate(${mid.x.toFixed(1)}, ${mid.y.toFixed(1)})`}>
                        <rect
                          x={-pw / 2}
                          y={-10}
                          width={pw}
                          height={20}
                          rx={5}
                          fill="#fff"
                          fillOpacity={0.94}
                          stroke={style.ink}
                          strokeWidth={1.2}
                        />
                        <text
                          x={0}
                          y={1}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fill={style.text}
                          fontSize={11.5}
                          fontWeight={700}
                        >
                          {seg.label}
                        </text>
                      </g>
                    ) : null}
                  </g>
                );
              })}

              {(spec.angles || []).map((ang, ai) => {
                const v = rendered.pts[ang.vertex];
                const a1 = rendered.pts[ang.arm1];
                const a2 = rendered.pts[ang.arm2];
                if (!v || !a1 || !a2) return null;
                const style = MINI_TONE[ang.tone];
                if (ang.rightAngle) {
                  const sq = rightAngleSquarePath(v, a1, a2, ang.radius ?? 14);
                  return (
                    <g key={`a-${ai}`}>
                      <path d={sq.wedgePath} fill={style.fill} stroke="none" />
                      <path d={sq.squarePath} fill="none" stroke={style.ink} strokeWidth={2.2} />
                    </g>
                  );
                }
                const geom = angleWedgeGeometry(v, a1, a2, ang.radius ?? 28, 20, Boolean(ang.reflex));
                const lx = geom.labelX + (ang.labelOffset?.[0] || 0);
                const ly = geom.labelY + (ang.labelOffset?.[1] || 0);
                return (
                  <g key={`a-${ai}`}>
                    <path d={geom.wedgePath} fill={style.fill} stroke="none" />
                    <path d={geom.arcPath} fill="none" stroke={style.ink} strokeWidth={2.4} />
                    {ang.label ? (
                      <text
                        x={lx}
                        y={ly}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill={style.text}
                        stroke="#fff"
                        strokeWidth={4}
                        paintOrder="stroke fill"
                        fontSize={13}
                        fontWeight={700}
                      >
                        {ang.label}
                      </text>
                    ) : null}
                  </g>
                );
              })}
            </g>
          ))}
        </svg>
      ) : (
        <span className="text-[11px] text-muted-foreground">載入圖形…</span>
      )}
    </div>
  );
}

export function LabQaWallModal({
  prototypes,
  questions,
  currentId,
  qaEntries,
  onSelect,
  onClose,
}: {
  prototypes: LabPrototype[];
  questions: Record<string, BankQuestion>;
  currentId: string;
  qaEntries: QaEntry[];
  onSelect: (id: string) => void;
  onClose: () => void;
}) {
  const [filterMode, setFilterMode] = useState<"all" | "flagged">("all");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const countByQuestion = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of qaEntries) {
      map.set(item.questionId, (map.get(item.questionId) || 0) + 1);
    }
    return map;
  }, [qaEntries]);

  const list = useMemo(() => {
    if (filterMode === "flagged") {
      return prototypes.filter((p) => (countByQuestion.get(p.questionId) || 0) > 0);
    }
    return prototypes;
  }, [prototypes, filterMode, countByQuestion]);

  const flaggedTotal = countByQuestion.size;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="64 題壓力測試總覽牆"
      data-testid="qa-wall-modal"
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/60 p-3 backdrop-blur-[1px] sm:p-5"
    >
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-slate-300 bg-slate-50 shadow-2xl">
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border bg-white px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-sm font-bold text-foreground sm:text-base">
              🖼️ 64 題壓力測試總覽牆（全輔助線 ＋ 全已算數值）
            </h2>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setFilterMode("all")}
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-xs font-medium",
                  filterMode === "all"
                    ? "border-[#111827] bg-[#111827] text-white"
                    : "border-border bg-white text-foreground hover:bg-muted",
                )}
              >
                全部 ({prototypes.length})
              </button>
              <button
                type="button"
                onClick={() => setFilterMode("flagged")}
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-xs font-medium",
                  filterMode === "flagged"
                    ? "border-rose-600 bg-rose-600 text-white"
                    : "border-border bg-white text-foreground hover:bg-muted",
                )}
              >
                已有待修紀錄 ({flaggedTotal})
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 rounded border border-border bg-white px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted"
          >
            <X className="size-3.5" aria-hidden="true" />
            關閉 (Esc)
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
          {list.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted-foreground">
              目前尚未有任何已標記待修的題目。
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {list.map((proto) => {
                const q = questions[proto.questionId];
                if (!q) return null;
                const code = `${q.year} ${q.paper} Q${q.qNo}`;
                const badgeCount = countByQuestion.get(proto.questionId) || 0;
                const isCurrent = proto.id === currentId;
                return (
                  <button
                    key={proto.id}
                    type="button"
                    data-testid={`qa-wall-card-${proto.questionId}`}
                    onClick={() => {
                      onSelect(proto.id);
                      onClose();
                    }}
                    className={cn(
                      "flex flex-col gap-1.5 rounded-lg border bg-white p-2 text-left transition-all hover:-translate-y-0.5 hover:border-[#111827] hover:shadow-md",
                      isCurrent
                        ? "border-2 border-[#2563eb] ring-2 ring-[#2563eb]/20"
                        : badgeCount > 0
                          ? "border-amber-400"
                          : "border-border",
                    )}
                  >
                    <div className="flex items-center justify-between gap-1.5 px-0.5">
                      <span className="text-xs font-bold tabular-nums text-foreground">
                        {code}
                      </span>
                      <div className="flex items-center gap-1">
                        {badgeCount > 0 ? (
                          <span className="rounded-full bg-rose-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                            {badgeCount} 待修
                          </span>
                        ) : null}
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                          {proto.topicIds?.[0] || ""}
                        </span>
                      </div>
                    </div>
                    <StressTestThumbnail prototype={proto} question={q} />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
