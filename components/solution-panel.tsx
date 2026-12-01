"use client";

import { RichMathText, StepProse } from "@/components/rich-math-text";
import type { SolveItSolution } from "@/lib/solution/schema";
import { cn } from "@/lib/utils";

const stepLineStyle = {
  overflowX: "auto" as const,
  maxWidth: "100%",
  WebkitOverflowScrolling: "touch" as const,
};

export function SolutionPanel({
  solution,
  openStep,
  onOpenStep,
}: {
  solution: SolveItSolution;
  openStep: number | null;
  onOpenStep: (step: number) => void;
}) {
  return (
    <div className="space-y-4">
      <section className="border border-[#fecaca] bg-[#fef2f2] p-3">
        <h3 className="font-heading text-xl text-[#dc2626]">定位</h3>
        <ol className="mt-2 space-y-2">
          {(solution.locate || []).map((beat, index) => (
            <li key={index} className="step-line leading-7" style={stepLineStyle}>
              <span className="rounded-full bg-white px-2 py-0.5">看到：<RichMathText text={beat.see} /></span>
              <span className="mx-1">→</span>
              <span className="rounded-full bg-white px-2 py-0.5">先做：<RichMathText text={beat.do} /></span>
            </li>
          ))}
        </ol>
      </section>
      <section className="border border-[#bfdbfe] bg-[#eff6ff] p-3">
        <h3 className="font-heading text-xl text-[#2563eb]">計算</h3>
        <ol className="mt-2 space-y-2">
          {(solution.steps || []).map((step) => (
            <li key={step.step}>
              <button
                type="button"
                className={cn("step-line w-full rounded px-2 py-1 text-left", openStep === step.step && "bg-white ring-1 ring-[#dc2626]")}
                style={stepLineStyle}
                onClick={() => onOpenStep(step.step)}
              >
                <span className="mr-2 rounded bg-[#2563eb] px-1.5 py-0.5 text-xs text-white">{step.markCode}</span>
                <span className="font-medium">{step.step}. {step.title}</span>
                <span className="mt-1 block leading-7"><StepProse tex={step.explanation || ""} /></span>
                <span className="mt-1 block"><StepProse tex={step.latex} /></span>
                <span className="mt-1 block text-sm text-muted-foreground">{step.reason}</span>
              </button>
            </li>
          ))}
        </ol>
      </section>
      {solution.commonTrap ? (
        <p className="border border-amber-300 bg-amber-50 p-2 text-sm leading-6">
          <span className="font-semibold">常捉陷阱 </span>
          <RichMathText text={solution.commonTrap} />
        </p>
      ) : null}
      {solution.distractors?.length ? (
        <section className="border border-amber-300 bg-amber-50 p-3">
          <h3 className="font-heading text-xl">干擾項</h3>
          <ul className="mt-2 space-y-2">
            {solution.distractors.map((item) => (
              <li key={item.choice} className="leading-7">
                <span className="font-medium">{item.choice}. </span>
                <RichMathText text={item.why} />
                {item.check ? <span className="mt-1 block text-sm">快核：<RichMathText text={item.check} /></span> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
