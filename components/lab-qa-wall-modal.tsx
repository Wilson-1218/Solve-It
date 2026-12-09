"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Flag, Search, X } from "lucide-react";
import type { BankQuestion } from "@/lib/bank/types";
import {
  angleWedgeGeometry,
  buildLabFigureModel,
  computeLabCrop,
  computeLabPoints,
  polygonCentroid,
  rightAngleSquarePath,
  segmentMidpoint,
} from "@/lib/lab/figure-render.mjs";
import { resolveOverlayForLocale } from "@/lib/lab/highlight-sanitize";
import type { QaEntry } from "@/lib/lab/qa-store";
import type { HighlightTone, LabPrototype, ResolvedOverlaySpec } from "@/lib/lab/types";
import { cn } from "@/lib/utils";

const TONE_STYLE: Record<HighlightTone, { ink: string; fill: string; badgeText: string }> = {
  target: { ink: "#e11d48", fill: "rgba(225, 29, 72, 0.14)", badgeText: "#be123c" },
  primary: { ink: "#2563eb", fill: "rgba(37, 99, 235, 0.13)", badgeText: "#1d4ed8" },
  derived: { ink: "#7c3aed", fill: "rgba(124, 58, 237, 0.15)", badgeText: "#6d28d9" },
  secondary: { ink: "#d97706", fill: "rgba(245, 158, 11, 0.14)", badgeText: "#b45309" },
  auxiliary: { ink: "#059669", fill: "rgba(5, 150, 105, 0.13)", badgeText: "#047857" },
};

function estimatePillWidth(label: string) {
  let units = 0;
  for (const ch of label) {
    units += /[\u3400-\u9fff]/.test(ch) ? 12.5 : ch === "△" ? 11.5 : 8;
  }
  return Math.max(28, units + 14);
}

function MiniStressCard({
  prototype,
  question,
  issueCount,
  isCurrent,
  onSelect,
}: {
  prototype: LabPrototype;
  question: BankQuestion;
  issueCount: number;
  isCurrent: boolean;
  onSelect: () => void;
}) {
  const { model, pts, overlays } = useMemo(() => {
    const templateOps =
      (prototype.customBaseOps?.length ? prototype.customBaseOps : question.figure?.ops) || [];
    const auxOps = prototype.frames.flatMap((f) => [
      ...(f.unlockBaseOps || []),
      ...(f.unlockAuxOps || []),
    ]);
    const crop = computeLabCrop(templateOps, auxOps);
    const built = buildLabFigureModel(templateOps, auxOps, crop);
    const points = auxOps.length > 0 ? computeLabPoints(templateOps, auxOps, crop) : built.pointsById;

    const specs: Array<{ spec: ResolvedOverlaySpec; isRatioScale?: boolean }> = [];
    for (const f of prototype.frames) {
      if (f.persistOverlay) {
        specs.push({
          spec: resolveOverlayForLocale(f.persistOverlay, "zh-HK"),
          isRatioScale: Boolean(f.isRatioScalePersist),
        });
      }
    }
    return { model: built, pts: points, overlays: specs };
  }, [prototype, question]);

  const code = `${question.year} ${question.paper} Q${question.qNo}`;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border bg-white text-left transition-all hover:shadow-md",
        isCurrent
          ? "border-indigo-500 ring-2 ring-indigo-500/25"
          : issueCount > 0
            ? "border-amber-300 ring-1 ring-amber-200"
            : "border-slate-200 hover:border-slate-400",
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/80 px-2.5 py-1.5">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-slate-900">{code}</p>
          <p className="truncate text-[10px] text-slate-500">{prototype.badge["zh-HK"]}</p>
        </div>
        {issueCount > 0 ? (
          <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
            <Flag className="size-2.5" aria-hidden="true" />
            {issueCount}
          </span>
        ) : (
          <CheckCircle2 className="size-3.5 shrink-0 text-emerald-500/70" aria-hidden="true" />
        )}
      </div>

      <div className="relative flex flex-1 items-center justify-center bg-white p-2">
        <div
          className="relative w-full"
          style={{ aspectRatio: `${model.viewWidth} / ${model.viewHeight}` }}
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
            {overlays.map(({ spec, isRatioScale }, idx) => (
              <g key={`ov-${idx}`}>
                {(spec.polygons || []).map((poly, pIdx) => {
                  const coords = poly.points
                    .map((id) => pts[id])
                    .filter((p): p is NonNullable<typeof p> => Boolean(p));
                  if (coords.length < 3) return null;
                  const style = TONE_STYLE[poly.tone];
                  const center = polygonCentroid(coords);
                  const lx = center.x + (poly.labelOffset?.[0] || 0);
                  const ly = center.y + (poly.labelOffset?.[1] || 0);
                  return (
                    <g key={`p-${pIdx}`}>
                      {!poly.fillHidden ? (
                        <polygon
                          points={coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")}
                          fill={style.fill}
                          stroke={poly.strokeHidden ? "none" : style.ink}
                          strokeWidth={1.6}
                        />
                      ) : null}
                      {poly.label ? (
                        <text
                          x={lx}
                          y={ly}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fill={style.badgeText}
                          stroke="#ffffff"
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
                {(spec.segments || []).map((seg, sIdx) => {
                  const a = pts[seg.a];
                  const b = pts[seg.b];
                  if (!a || !b || !seg.label) return null;
                  const mid = segmentMidpoint(a, b, seg.labelOffset);
                  const w = estimatePillWidth(seg.label);
                  const style = TONE_STYLE[seg.tone];
                  return (
                    <g key={`s-${sIdx}`} transform={`translate(${mid.x.toFixed(1)}, ${mid.y.toFixed(1)})`}>
                      <rect
                        x={-w / 2}
                        y={-10}
                        width={w}
                        height={20}
                        rx={9}
                        fill={isRatioScale ? "#ecfeff" : "#ffffff"}
                        stroke={isRatioScale ? "#0e7490" : style.ink}
                        strokeWidth={1.4}
                      />
                      <text
                        x={0}
                        y={0.5}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill={isRatioScale ? "#0e7490" : style.badgeText}
                        fontSize={11}
                        fontWeight={700}
                      >
                        {seg.label}
                      </text>
                    </g>
                  );
                })}
                {(spec.angles || []).map((ang, aIdx) => {
                  const v = pts[ang.vertex];
                  const a1 = pts[ang.arm1];
                  const a2 = pts[ang.arm2];
                  if (!v || !a1 || !a2) return null;
                  const style = TONE_STYLE[ang.tone];
                  if (ang.rightAngle) {
                    const sq = rightAngleSquarePath(v, a1, a2, ang.radius ?? 14);
                    return (
                      <path
                        key={`a-${aIdx}`}
                        d={sq.squarePath}
                        fill="none"
                        stroke={style.ink}
                        strokeWidth={2}
                      />
                    );
                  }
                  const geom = angleWedgeGeometry(v, a1, a2, ang.radius ?? 26, 18, Boolean(ang.reflex));
                  const lx = geom.labelX + (ang.labelOffset?.[0] || 0);
                  const ly = geom.labelY + (ang.labelOffset?.[1] || 0);
                  return (
                    <g key={`a-${aIdx}`}>
                      <path d={geom.arcPath} fill="none" stroke={style.ink} strokeWidth={2.2} />
                      {ang.label ? (
                        <text
                          x={lx}
                          y={ly}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fill={style.badgeText}
                          stroke="#ffffff"
                          strokeWidth={3.5}
                          paintOrder="stroke fill"
                          fontSize={12}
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
        </div>
      </div>
    </button>
  );
}

export function LabQaWallModal({
  open,
  prototypes,
  questions,
  currentId,
  qaEntries,
  onSelectQuestion,
  onClose,
}: {
  open: boolean;
  prototypes: LabPrototype[];
  questions: Record<string, BankQuestion>;
  currentId: string;
  qaEntries: QaEntry[];
  onSelectQuestion: (id: string) => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const countByQ = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of qaEntries) {
      map.set(e.questionId, (map.get(e.questionId) || 0) + 1);
    }
    return map;
  }, [qaEntries]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return prototypes;
    return prototypes.filter((p) => {
      const bankQ = questions[p.questionId];
      const code = bankQ ? `${bankQ.year} ${bankQ.paper} Q${bankQ.qNo}`.toLowerCase() : "";
      return code.includes(q) || p.title["zh-HK"].toLowerCase().includes(q);
    });
  }, [prototypes, questions, query]);

  if (!open) return null;

  return (
    <div
      data-testid="qa-wall-modal"
      className="fixed inset-0 z-50 flex flex-col bg-slate-100/95 backdrop-blur-xs"
    >
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2.5">
        <h2 className="text-sm font-bold text-slate-900">
          QA 全圖壓力總覽牆 ({filtered.length} 題)
        </h2>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋年份 / 題號..."
              className="h-8 rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-8 text-xs focus:border-indigo-400 focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <X className="size-3.5" />
            關閉
          </button>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-3 overflow-y-auto p-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((proto) => {
          const bankQ = questions[proto.questionId];
          if (!bankQ) return null;
          return (
            <MiniStressCard
              key={proto.id}
              prototype={proto}
              question={bankQ}
              issueCount={countByQ.get(proto.questionId) || 0}
              isCurrent={proto.id === currentId}
              onSelect={() => {
                onSelectQuestion(proto.id);
                onClose();
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
