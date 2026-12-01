"use client";

import { useEffect, useState, type ReactNode } from "react";
import { RichMathText } from "@/components/rich-math-text";
import { MarkTag, PaperStem } from "@/components/bank-stem";
import { FigureStage } from "@/components/figure-stage";
import { SolutionDock, type RevealProgress, type SolveActive } from "@/components/solution-dock";
import { useLocale } from "@/components/locale-provider";
import { messages } from "@/lib/i18n/messages";
import type { BankPart, BankQuestion, Bilingual } from "@/lib/bank/types";
import { readMastery, topicIdsOf, writeMastery } from "@/lib/mastery";
import { cn } from "@/lib/utils";

function textOf(value: Bilingual | string | undefined, locale: "zh-HK" | "en") {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[locale] || value.en || value["zh-HK"];
}

function collectSolutionOps(node: {
  solveItSolution?: { solutionOps?: unknown[] } | null;
  parts?: BankPart[];
}): unknown[] {
  const own = node.solveItSolution?.solutionOps || [];
  const nested = (node.parts || []).flatMap((part) =>
    part.figure?.ops?.length ? [] : collectSolutionOps(part),
  );
  return [...own, ...nested];
}

function partIndent(depth: number) {
  if (depth <= 0) return "";
  if (depth === 1) return "pl-2 sm:pl-3";
  return "pl-3 sm:pl-6";
}

function Parts({
  parts,
  depth,
  marksLabel,
  question,
  onBubble,
  active,
  onActive,
  onBeside,
  portalTarget,
}: {
  parts: BankPart[];
  depth: number;
  marksLabel: string;
  question: BankQuestion;
  onBubble: (id: string, progress: RevealProgress | null, ops: unknown[]) => void;
  active: SolveActive;
  onActive: (next: SolveActive) => void;
  onBeside: (on: boolean) => void;
  portalTarget: HTMLElement | null;
}) {
  return (
    <ol className="m-0 min-w-0 list-none space-y-3 p-0">
      {parts.map((part) => (
        <PartView
          key={part.id}
          part={part}
          depth={depth}
          marksLabel={marksLabel}
          question={question}
          onBubble={onBubble}
          active={active}
          onActive={onActive}
          onBeside={onBeside}
          portalTarget={portalTarget}
        />
      ))}
    </ol>
  );
}

function PartView({
  part,
  depth,
  marksLabel,
  question,
  onBubble,
  active,
  onActive,
  onBeside,
  portalTarget,
}: {
  part: BankPart;
  depth: number;
  marksLabel: string;
  question: BankQuestion;
  onBubble: (id: string, progress: RevealProgress | null, ops: unknown[]) => void;
  active: SolveActive;
  onActive: (next: SolveActive) => void;
  onBeside: (on: boolean) => void;
  portalTarget: HTMLElement | null;
}) {
  const own = part.solveItSolution || null;
  const ownOps = (own?.solutionOps || []) as unknown[];
  const [showWork, setShowWork] = useState(false);
  const [maxStep, setMaxStep] = useState(1);
  const hasFigure = Boolean(part.figure?.ops?.length);
  const leaf = !part.parts?.length;
  const dock = leaf || Boolean(own);

  function onProgress(progress: RevealProgress) {
    if (hasFigure) {
      setShowWork(progress.showWork);
      setMaxStep(progress.maxStep);
      return;
    }
    onBubble(part.id, progress.showWork ? progress : null, ownOps);
  }

  return (
    <li className={cn("min-w-0 max-w-full sm:grid sm:grid-cols-[3.2rem_minmax(0,1fr)_auto] sm:gap-x-2", partIndent(depth))}>
      <div className="mb-1 flex items-baseline justify-between gap-2 sm:contents">
        <span className="pt-0.5 font-medium text-[#111827]">{part.label}</span>
        <span className="sm:hidden"><MarkTag marks={part.marks} label={marksLabel} /></span>
      </div>
      <div className="min-w-0 max-w-full">
        {part.stem ? <PaperStem text={part.stem} /> : null}
        {dock ? (
          <SolutionDock
            id={part.id}
            solution={own}
            officialSteps={part.markingScheme?.steps || []}
            answer={part.answer}
            question={{ id: question.id, stem: question.stem, markingScheme: question.markingScheme }}
            part={{ label: part.label, stem: part.stem, markingScheme: part.markingScheme }}
            figure={
              hasFigure ? (
                <FigureStage
                  ops={part.figure?.ops || []}
                  solutionOps={ownOps}
                  showWork={showWork || (active.full && active.id === part.id)}
                  maxStep={maxStep}
                  revealAll={!(active.steps && active.id === part.id) && (showWork || (active.full && active.id === part.id))}
                  onShowWork={setShowWork}
                  onMaxStep={setMaxStep}
                  copyPayload={question}
                />
              ) : undefined
            }
            portalTarget={hasFigure ? null : portalTarget}
            active={active}
            onActive={onActive}
            onBeside={onBeside}
            onProgress={onProgress}
          />
        ) : null}
        {part.parts?.length ? (
          <div className="mt-2 min-w-0">
            <Parts
              parts={part.parts}
              depth={depth + 1}
              marksLabel={marksLabel}
              question={question}
              onBubble={onBubble}
              active={active}
              onActive={onActive}
              onBeside={onBeside}
              portalTarget={portalTarget}
            />
          </div>
        ) : null}
      </div>
      <div className="hidden sm:block"><MarkTag marks={part.marks} label={marksLabel} /></div>
    </li>
  );
}

export function BankQuestionCard({ question, pager = null }: { question: BankQuestion; pager?: ReactNode }) {
  const { locale } = useLocale();
  const copy = messages.bank;
  const [showWork, setShowWork] = useState(false);
  const [maxStep, setMaxStep] = useState(1);
  const [picked, setPicked] = useState<string | null>(null);
  const [active, setActive] = useState<SolveActive>({ id: "", steps: false, full: false, index: 0 });
  const [beside, setBeside] = useState(false);
  const [figureSlot, setFigureSlot] = useState<HTMLDivElement | null>(null);
  const [bubbles, setBubbles] = useState<Record<string, { step: number; ops: unknown[] }>>({});
  const solution = question.solveItSolution || null;
  const solutionOps = collectSolutionOps(question);
  const bubbleSteps = Object.values(bubbles).map((item) => item.step);
  const partWorking = bubbleSteps.length > 0;
  const partStep = partWorking ? Math.max(...bubbleSteps) : maxStep;
  const questionDockId = question.paper === "P2" ? question.id : `${question.id}-root`;
  const stepping = partWorking || (active.steps && active.id === questionDockId);
  const revealAll = !stepping && (showWork || active.full);
  const officialMc = question.type === "mc" ? question.answer || "" : "";
  const answerLetter = officialMc.replace(/[^A-D]/gi, "").toUpperCase();
  const scoredMc = Boolean(answerLetter && question.choices?.length);
  const practice = question.id.startsWith("practice-");
  const questionDock = !question.parts?.length || Boolean(solution);

  useEffect(() => {
    setPicked(readMastery()[question.id]?.pick || null);
    setActive({ id: "", steps: false, full: false, index: 0 });
    setBeside(false);
    setShowWork(false);
    setMaxStep(1);
    setBubbles({});
  }, [question.id]);

  function pickChoice(label: string) {
    if (!scoredMc) return;
    const letter = label.replace(/[^A-D]/gi, "").toUpperCase();
    setPicked(label);
    writeMastery(question.id, {
      earned: letter === answerLetter ? 1 : 0,
      total: 1,
      solved: letter === answerLetter,
      topicIds: topicIdsOf(question.topics),
      pick: label,
    });
  }

  function onQuestionProgress(progress: RevealProgress) {
    setShowWork(progress.showWork);
    setMaxStep(progress.maxStep);
  }

  const pickedLetter = picked?.replace(/[^A-D]/gi, "").toUpperCase() || "";
  const pickedRight = Boolean(picked && pickedLetter === answerLetter);
  const pickedWrong = Boolean(picked && pickedLetter && pickedLetter !== answerLetter);
  const distractor = solution?.distractors?.find((item) => item.choice.replace(/[^A-D]/gi, "").toUpperCase() === pickedLetter);

  return (
    <article id={question.id} className="sketch min-w-0 max-w-full scroll-mt-24 px-4 py-5 text-[#111827]">
      <div className="flex flex-wrap items-start justify-between gap-2">
      <header className="flex min-w-0 flex-wrap items-baseline justify-between gap-2 text-sm text-muted-foreground">
        <p>
          {practice
            ? question.section === "B"
              ? copy.practiceB[locale]
              : copy.practiceA[locale]
            : `${question.year} ${question.paper} Q${question.qNo} · ${question.section}`}
        </p>
        <MarkTag marks={question.marks} label={copy.marks[locale]} />
      </header>
      {pager ? <div className="ml-auto">{pager}</div> : null}
      </div>
      <div className="mt-3 min-w-0 max-w-full">
        <PaperStem text={textOf(question.stemI18n, locale) || question.stem} />
        {question.figure?.ops?.length ? (
          <div className={beside ? "grid grid-cols-1 items-start gap-3 md:grid-cols-12" : undefined}>
            <div className={beside ? "min-w-0 md:col-span-7" : undefined}>
              <FigureStage
                ops={question.figure.ops}
                solutionOps={solutionOps}
                showWork={stepping || showWork || active.full}
                maxStep={partStep}
                revealAll={revealAll}
                onShowWork={setShowWork}
                onMaxStep={setMaxStep}
                copyPayload={question}
              />
            </div>
            <div ref={setFigureSlot} className={beside ? "min-w-0 md:col-span-5" : "hidden"} />
          </div>
        ) : null}
        {question.table?.rows?.length ? (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <tbody>
                {question.table.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="border border-[#111827] px-2 py-1">
                        <PaperStem text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        {question.parts?.length ? (
          <div className="mt-4">
            <Parts
              parts={question.parts}
              depth={0}
              marksLabel={copy.marks[locale]}
              question={question}
              active={active}
              onActive={setActive}
              onBeside={setBeside}
              portalTarget={figureSlot}
              onBubble={(id, progress, ops) => {
                setBubbles((current) => {
                  if (!progress?.showWork) {
                    if (!(id in current)) return current;
                    const next = { ...current };
                    delete next[id];
                    return next;
                  }
                  if (current[id]?.step === progress.maxStep) return current;
                  return { ...current, [id]: { step: progress.maxStep, ops } };
                });
              }}
            />
          </div>
        ) : null}
        {question.choices?.length ? (
          <>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {question.choices.map((choice) => {
                const letter = choice.label.replace(/[^A-D]/gi, "").toUpperCase();
                const right = scoredMc && picked === choice.label && letter === answerLetter;
                const wrong = scoredMc && picked === choice.label && letter !== answerLetter;
                return (
                  <li key={choice.label}>
                    <button
                      type="button"
                      className={cn(
                        "w-full border border-[#111827] px-3 py-2 text-left",
                        right && "border-emerald-600 bg-emerald-50",
                        wrong && "border-red-600 bg-red-50 text-red-800",
                      )}
                      onClick={() => pickChoice(choice.label)}
                    >
                      <span className="font-medium">{choice.label} </span>
                      <PaperStem text={choice.text} className="inline" />
                    </button>
                  </li>
                );
              })}
            </ul>
            {pickedRight ? (
              <p className="mt-3 border border-emerald-600 bg-emerald-50 p-2 text-sm leading-6 text-emerald-900">答對了。</p>
            ) : null}
            {pickedWrong ? (
              <div className="mt-3 border border-red-600 bg-red-50 p-2 text-sm leading-6 text-red-800">
                <p>
                  <RichMathText text={distractor?.why || (locale === "zh-HK" ? "不是這個選項。" : "That is not the option.")} />
                </p>
                {distractor?.check ? (
                  <p className="mt-1">快核：<RichMathText text={distractor.check} /></p>
                ) : null}
              </div>
            ) : null}
          </>
        ) : null}
        {question.paper === "P2" && question.choices?.length ? (
          <SolutionDock
            id={question.id}
            solution={solution}
            officialSteps={question.markingScheme?.steps || []}
            answer={question.answer}
            question={{ id: question.id, stem: question.stem, markingScheme: question.markingScheme }}
            portalTarget={figureSlot}
            active={active}
            onActive={setActive}
            onBeside={setBeside}
            onProgress={onQuestionProgress}
          />
        ) : null}
        {question.paper !== "P2" && questionDock ? (
          <SolutionDock
            id={`${question.id}-root`}
            solution={solution}
            officialSteps={question.markingScheme?.steps || []}
            answer={question.parts?.length ? null : question.answer}
            question={{ id: question.id, stem: question.stem, markingScheme: question.markingScheme }}
            portalTarget={figureSlot}
            active={active}
            onActive={setActive}
            onBeside={setBeside}
            onProgress={onQuestionProgress}
          />
        ) : null}
      </div>
      {pager ? <div className="mt-4 flex justify-end border-t border-[#e5e7eb] pt-3">{pager}</div> : null}
    </article>
  );
}
