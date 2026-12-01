"use client";

import { useMemo } from "react";
import { renderLiveFigures } from "@/tools/bank-figures.mjs";
import { cn } from "@/lib/utils";

export function FigureStage({
  ops,
  solutionOps = [],
  pinnedOps = [],
  showWork,
  maxStep,
  onShowWork,
  onMaxStep,
}: {
  ops: unknown[];
  solutionOps?: unknown[];
  pinnedOps?: unknown[];
  showWork: boolean;
  maxStep: number;
  onShowWork: (value: boolean) => void;
  onMaxStep: (step: number) => void;
}) {
  const count = solutionOps.length;
  const svg = useMemo(() => {
    const pinned = pinnedOps.map((op) => ({ ...(op as object), role: "solution", solutionStep: 1 }));
    const question = {
      figure: { id: "live", ops },
      parts: [],
      solveItSolution: { solutionOps: [...(showWork ? solutionOps : []), ...pinned] },
    };
    const draw = showWork || pinned.length > 0;
    return renderLiveFigures(question, {
      solutionShow: draw,
      solutionMaxStep: showWork ? Math.max(maxStep, pinned.length ? 1 : 0) : pinned.length ? 1 : null,
    })[0]?.svg || "";
  }, [ops, solutionOps, pinnedOps, showWork, maxStep]);
  if (!svg) return null;

  return (
    <figure className="question-figure my-3 min-w-0">
      <div className="mb-2 flex flex-wrap gap-2">
        <button type="button" className={cn("border px-2 py-1 text-sm", !showWork && "bg-[#111827] text-white")} onClick={() => onShowWork(false)}>
          ⚫ 原題圖
        </button>
        <button
          type="button"
          className={cn("border border-[#fecaca] px-2 py-1 text-sm", showWork && "bg-[#dc2626] text-white")}
          onClick={() => {
            onShowWork(true);
            onMaxStep(Math.max(count, 1));
          }}
        >
          🔴 在圖上動手
        </button>
        {showWork && count > 1
          ? Array.from({ length: count }, (_, index) => (
              <button
                key={index}
                type="button"
                className={cn("border border-[#fecaca] px-2 py-1 text-sm", maxStep === index + 1 && "bg-[#dc2626] text-white")}
                onClick={() => {
                  onShowWork(true);
                  onMaxStep(index + 1);
                }}
              >
                {index + 1}
              </button>
            ))
          : null}
      </div>
      <div dangerouslySetInnerHTML={{ __html: svg }} />
    </figure>
  );
}
