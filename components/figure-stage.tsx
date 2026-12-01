"use client";

import { useMemo } from "react";
import { renderLiveFigures } from "@/tools/bank-figures.mjs";
import { cn } from "@/lib/utils";

export function FigureStage({
  ops,
  solutionOps = [],
  showWork,
  maxStep,
  onShowWork,
  onMaxStep,
}: {
  ops: unknown[];
  solutionOps?: unknown[];
  showWork: boolean;
  maxStep: number;
  onShowWork: (value: boolean) => void;
  onMaxStep: (step: number) => void;
}) {
  const count = solutionOps.length;
  const svg = useMemo(() => {
    const question = {
      figure: { id: "live", ops },
      parts: [],
      solveItSolution: { solutionOps },
    };
    return renderLiveFigures(question, {
      solutionShow: showWork,
      solutionMaxStep: showWork ? maxStep : null,
    })[0]?.svg || "";
  }, [ops, solutionOps, showWork, maxStep]);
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
