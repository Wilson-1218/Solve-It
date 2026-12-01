"use client";

import { useEffect, useRef, useState } from "react";
import { StepProse } from "@/components/rich-math-text";
import { RichMathText } from "@/components/rich-math-text";
import type { SolveItSolution } from "@/lib/solution/schema";

export type RevealProgress = { showWork: boolean; maxStep: number };

type OfficialStep = { latex: string; markCode?: string };

export function SolutionDock({
  solution,
  officialSteps,
  answer,
  onProgress,
}: {
  solution: SolveItSolution | null;
  officialSteps: OfficialStep[];
  answer?: string | null;
  onProgress: (progress: RevealProgress) => void;
}) {
  const [panel, setPanel] = useState<"closed" | "locate" | "steps" | "full">("closed");
  const refinedSteps = solution?.steps || [];
  const total = solution ? refinedSteps.length : Math.max(officialSteps.length, answer ? 1 : 0);
  const [shown, setShown] = useState(1);
  const open = panel !== "closed";
  const showFormulas = panel === "steps" || panel === "full";
  const visibleCount = panel === "full" ? total : panel === "steps" ? shown : 0;
  const finished = showFormulas && total > 0 && visibleCount >= total;
  const report = useRef(onProgress);
  report.current = onProgress;

  useEffect(() => {
    report.current({ showWork: showFormulas && total > 0, maxStep: showFormulas ? Math.max(visibleCount, 1) : 1 });
  }, [showFormulas, total, visibleCount]);

  function toggleLocate() {
    setPanel((current) => (current === "locate" ? "closed" : "locate"));
  }

  function startSteps() {
    setShown(1);
    setPanel("steps");
  }

  function toggleFull() {
    setPanel((current) => (current === "full" ? "closed" : "full"));
  }

  return (
    <div className="mt-3 min-w-0 max-w-full space-y-3">
      <div className="flex flex-wrap gap-2">
        <button type="button" className="border px-2 py-1 text-left text-sm" onClick={toggleLocate}>
          💡 先看題眼提示（定位）
        </button>
        <button type="button" className="border px-2 py-1 text-left text-sm" onClick={startSteps}>
          👣 逐步解題
        </button>
        <button type="button" className="border px-2 py-1 text-left text-sm" onClick={toggleFull}>
          📖 直接看完整詳解
        </button>
      </div>
      {open && solution?.locate?.length ? (
        <section className="border border-[#fecaca] bg-[#fef2f2] p-3">
          <h3 className="font-heading text-xl text-[#dc2626]">定位</h3>
          <ol className="mt-2 space-y-2">
            {solution.locate.map((beat, index) => (
              <li key={index} className="step-prose leading-7">
                <span className="rounded-full bg-white px-2 py-0.5">看到：<RichMathText text={beat.see} /></span>
                <span className="mx-1">→</span>
                <span className="rounded-full bg-white px-2 py-0.5">先做：<RichMathText text={beat.do} /></span>
              </li>
            ))}
          </ol>
        </section>
      ) : null}
      {open && panel === "locate" && !solution?.locate?.length ? (
        <p className="text-sm text-muted-foreground">這題還沒有精修定位。</p>
      ) : null}
      {showFormulas && solution
        ? refinedSteps.slice(0, visibleCount).map((step) => (
            <article key={step.step} className="step-prose border border-[#bfdbfe] bg-[#eff6ff] p-3 leading-7">
              <p>
                <span className="mr-2 rounded bg-[#2563eb] px-1.5 py-0.5 text-xs text-white">{step.markCode}</span>
                <span className="font-medium">{step.step}. {step.title}</span>
              </p>
              <p className="mt-1"><RichMathText text={step.explanation} /></p>
              <p className="mt-1"><StepProse tex={step.latex} /></p>
              <p className="mt-1 text-sm text-muted-foreground">{step.reason}</p>
            </article>
          ))
        : null}
      {showFormulas && !solution
        ? officialSteps.slice(0, visibleCount).map((step, index) => (
            <p key={index} className="step-prose leading-7">
              {step.markCode ? (
                <span className="mr-2 rounded bg-[#2563eb] px-1.5 py-0.5 text-xs text-white">{step.markCode}</span>
              ) : null}
              <StepProse tex={step.latex} />
            </p>
          ))
        : null}
      {showFormulas && total === 0 ? <p className="text-sm text-muted-foreground">這題沒有可展開的步驟。</p> : null}
      {panel === "steps" && shown < total ? (
        <button
          type="button"
          className="border border-[#111827] px-3 py-1 text-sm"
          onClick={() => setShown((current) => Math.min(total, current + 1))}
        >
          下一步
        </button>
      ) : null}
      {finished && answer ? (
        <p className="step-prose leading-7">
          <span className="font-medium">答案 </span>
          <RichMathText text={answer} />
        </p>
      ) : null}
      {finished && solution?.commonTrap ? (
        <p className="step-prose border border-amber-300 bg-amber-50 p-2 text-sm leading-6">
          <span className="font-semibold">常捉陷阱 </span>
          <RichMathText text={solution.commonTrap} />
        </p>
      ) : null}
      {showFormulas && solution && officialSteps.length ? (
        <details className="border border-[#e5e7eb] bg-white p-3">
          <summary className="cursor-pointer text-sm">📄 查看考評局原始評卷參考</summary>
          <div className="mt-2 space-y-2">
            {officialSteps.map((step, index) => (
              <p key={index} className="step-prose leading-7">
                {step.markCode ? (
                  <span className="mr-2 rounded bg-[#2563eb] px-1.5 py-0.5 text-xs text-white">{step.markCode}</span>
                ) : null}
                <StepProse tex={step.latex} />
              </p>
            ))}
          </div>
        </details>
      ) : null}
    </div>
  );
}
