"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { StepProse, RichMathText } from "@/components/rich-math-text";
import { useLocale } from "@/components/locale-provider";
import { askAiAboutStep } from "@/lib/ai/ask-step";
import { stepLines } from "@/lib/math/rich-math";
import { playableSteps, type PlayStep } from "@/lib/solution/play-steps";
import type { Distractor, SolveItSolution } from "@/lib/solution/schema";

export type RevealProgress = { showWork: boolean; maxStep: number };

type OfficialStep = { latex: string; markCode?: string };

export type SolveActive = { id: string; steps: boolean; full: boolean; index: number };

function StepCard({
  steps,
  index,
  answer,
  commonTrap,
  distractors,
  onPrev,
  onNext,
}: {
  steps: PlayStep[];
  index: number;
  answer?: string | null;
  commonTrap?: string;
  distractors?: Distractor[];
  onPrev: () => void;
  onNext: () => void;
}) {
  const step = steps[index];
  if (!step) return null;
  const last = index >= steps.length - 1;
  return (
    <article className="border border-[#bfdbfe] bg-[#eff6ff] p-3">
      <p className="text-sm text-muted-foreground">步驟 {step.step} / {steps.length}</p>
      <h3 className="font-heading mt-1 text-xl font-medium">{step.title}</h3>
      {stepLines(step.explanation).length ? (
        <div className="step-prose mt-2 space-y-1 leading-7">
          {stepLines(step.explanation).map((line, index) => (
            <p key={index}>
              <RichMathText text={line} />
            </p>
          ))}
        </div>
      ) : null}
      {stepLines(step.latex).length ? (
        <div className="step-prose mt-2 space-y-1 leading-7">
          <StepProse tex={step.latex} />
        </div>
      ) : null}
      {step.reason ? (
        <p className="mt-2 text-sm text-muted-foreground">
          <RichMathText text={step.reason} />
        </p>
      ) : null}
      {step.markCode ? (
        <p className="mt-2">
          <span className="rounded bg-[#2563eb] px-1.5 py-0.5 text-xs text-white">{step.markCode}</span>
        </p>
      ) : null}
      {last && answer ? (
        <p className="step-prose mt-3 leading-7">
          <span className="font-medium">答案 </span>
          <RichMathText text={answer} />
        </p>
      ) : null}
      {last && commonTrap ? (
        <p className="step-prose mt-2 border border-amber-300 bg-amber-50 p-2 text-sm leading-6">
          <span className="font-semibold">常捉陷阱 </span>
          <RichMathText text={commonTrap} />
        </p>
      ) : null}
      {last && distractors?.length ? (
        <details className="mt-2 border border-[#e5e7eb] bg-white p-2 text-sm">
          <summary className="cursor-pointer">其他選項</summary>
          <ul className="mt-2 space-y-2">
            {distractors.map((item) => (
              <li key={item.choice}>
                <span className="font-medium">{item.choice} </span>
                <RichMathText text={item.why} />
                {item.check ? (
                  <span className="mt-1 block text-muted-foreground">
                    快核：<RichMathText text={item.check} />
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </details>
      ) : null}
      <div className="mt-3 flex justify-end gap-2">
        <button type="button" className="border px-2 py-1 text-sm disabled:opacity-40" disabled={index <= 0} onClick={onPrev}>
          ← 上一步
        </button>
        <button
          type="button"
          className="border border-[#111827] px-2 py-1 text-sm disabled:opacity-40"
          disabled={last}
          onClick={onNext}
        >
          下一步 Next →
        </button>
      </div>
    </article>
  );
}

export function SolutionDock({
  id,
  solution,
  officialSteps,
  answer,
  question,
  part,
  figure,
  portalTarget,
  active,
  onActive,
  onBeside,
  onProgress,
}: {
  id: string;
  solution: SolveItSolution | null;
  officialSteps: OfficialStep[];
  answer?: string | null;
  question: { id: string; stem: string; markingScheme?: { steps: OfficialStep[] } | null };
  part?: { label?: string; stem?: string; markingScheme?: { steps: OfficialStep[] } | null } | null;
  figure?: ReactNode;
  portalTarget?: HTMLElement | null;
  active: SolveActive;
  onActive: (next: SolveActive) => void;
  onBeside: (on: boolean) => void;
  onProgress: (progress: RevealProgress) => void;
}) {
  const { locale } = useLocale();
  const zh = locale === "zh-HK";
  const mine = active.id === id ? active : { id, steps: false, full: false, index: 0 };
  const steps = useMemo(
    () => playableSteps(solution, officialSteps, locale),
    [solution, officialSteps, locale],
  );
  const index = Math.min(mine.index, Math.max(steps.length - 1, 0));
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [notes, setNotes] = useState<Record<number, string>>({});
  const report = useRef(onProgress);
  report.current = onProgress;

  useEffect(() => {
    if (copiedIndex == null) return;
    const timer = setTimeout(() => setCopiedIndex(null), 2000);
    return () => clearTimeout(timer);
  }, [copiedIndex]);

  useEffect(() => {
    const step = steps[index];
    report.current({
      showWork: mine.steps && steps.length > 0,
      maxStep: step ? step.figureStep : 1,
    });
  }, [mine.steps, index, steps]);

  function openSteps() {
    const mineNow = active.id === id;
    const stepsOpen = !(mineNow && active.steps);
    const full = mineNow && active.full;
    onActive({ id, steps: stepsOpen, full, index: stepsOpen ? 0 : mineNow ? active.index : 0 });
    onBeside(stepsOpen && !figure);
  }

  function openFull() {
    const mineNow = active.id === id;
    const full = !(mineNow && active.full);
    const stepsOpen = mineNow && active.steps;
    onActive({ id, steps: stepsOpen, full, index: mineNow ? active.index : 0 });
    onBeside(stepsOpen && !figure);
  }

  const card =
    mine.steps && steps.length ? (
      <StepCard
        steps={steps}
        index={index}
        answer={answer}
        commonTrap={solution?.commonTrap}
        distractors={solution?.distractors}
        onPrev={() => onActive({ id, steps: true, full: mine.full, index: Math.max(0, index - 1) })}
        onNext={() => onActive({ id, steps: true, full: mine.full, index: Math.min(steps.length - 1, index + 1) })}
      />
    ) : null;

  const portaled = Boolean(card && !figure && portalTarget);

  return (
    <div className="mt-3 min-w-0 max-w-full space-y-3">
      {figure && mine.steps && card ? (
        <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-12">
          <div className="min-w-0 md:col-span-7">{figure}</div>
          <div className="min-w-0 md:col-span-5">{card}</div>
        </div>
      ) : (
        figure
      )}
      <div className="flex flex-wrap gap-2">
        <button type="button" className="border px-2 py-1 text-left text-sm" onClick={openSteps}>
          👣 逐步解題
        </button>
        <button type="button" className="border px-2 py-1 text-left text-sm" onClick={openFull}>
          📖 直接看完整詳解
        </button>
      </div>
      {portaled && portalTarget ? createPortal(card, portalTarget) : null}
      {!figure && !portaled ? card : null}
      {mine.steps && steps.length === 0 ? (
        <p className="text-sm text-muted-foreground">這題沒有可展開的步驟。</p>
      ) : null}
      {mine.full ? (
        officialSteps.length ? (
          <div className="space-y-2">
            {officialSteps.map((step, stepNumber) => (
              <div key={stepNumber} className="flex items-start gap-2">
                <p className="step-prose min-w-0 leading-7">
                  {step.markCode ? (
                    <span className="mr-2 rounded bg-[#2563eb] px-1.5 py-0.5 text-xs text-white">{step.markCode}</span>
                  ) : null}
                  <StepProse tex={step.latex} />
                </p>
                <button
                  type="button"
                  className="ml-auto shrink-0 text-xs text-neutral-400 transition-colors hover:text-neutral-700"
                  onClick={() => {
                    void askAiAboutStep({
                      question,
                      part,
                      stepIndex: stepNumber + 1,
                      stepLatex: step.latex,
                    }).then((result) => {
                      if (result.copied) setCopiedIndex(stepNumber);
                      if (result.explanation) {
                        setNotes((current) => ({ ...current, [stepNumber]: result.explanation as string }));
                      }
                    });
                  }}
                >
                  {copiedIndex === stepNumber ? "✓ 已複製提問（可貼給 AI）" : zh ? "問 AI 關於這一步" : "Ask AI about this step"}
                </button>
              </div>
            ))}
            {officialSteps.map((_, stepNumber) =>
              notes[stepNumber] ? (
                <p key={`note-${stepNumber}`} className="text-sm leading-6">
                  {notes[stepNumber]}
                </p>
              ) : null,
            )}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">這題沒有考評局評卷參考。</p>
        )
      ) : null}
    </div>
  );
}
