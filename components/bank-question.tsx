"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { RichMathText } from "@/components/rich-math-text";
import { MarkTag, PaperStem } from "@/components/bank-stem";
import { FigureStage } from "@/components/figure-stage";
import { SolutionPanel } from "@/components/solution-panel";
import { useLocale } from "@/components/locale-provider";
import { messages } from "@/lib/i18n/messages";
import type { BankPart, BankQuestion, Bilingual } from "@/lib/bank/types";
import { treeHasSolution } from "@/lib/solution/merge.mjs";

const stepLineStyle = {
  overflowX: "auto" as const,
  maxWidth: "100%",
  WebkitOverflowScrolling: "touch" as const,
};
import { readMastery, topicIdsOf, writeMastery } from "@/lib/mastery";
import { cn } from "@/lib/utils";

const MODE_KEY = "solve-it.study-mode";
const MODE_EVENT = "solve-it-study-mode";

function subscribeMode(onStoreChange: () => void) {
  window.addEventListener(MODE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(MODE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function readMode() {
  return window.localStorage.getItem(MODE_KEY) === "test" ? "test" : "guide";
}

function serverMode() {
  return "guide" as const;
}

function textOf(value: Bilingual | string | undefined, locale: "zh-HK" | "en") {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[locale] || value.en || value["zh-HK"];
}

function geometryTokens(text: string) {
  const tokens = new Set<string>();
  const source = text.replace(/\\theta/g, "θ");
  if (source.includes("θ")) tokens.add("θ");
  for (const match of source.matchAll(/[A-Z]{2,3}/g)) tokens.add(match[0]);
  for (const match of source.matchAll(/(?:^|[^A-Za-z])([A-Z])(?![A-Za-z])/g)) tokens.add(match[1]);
  return tokens;
}

function partHasFigure(parts: BankPart[]): boolean {
  return parts.some((part) => Boolean(part.figure) || partHasFigure(part.parts || []));
}

function hasPrintedFigure(question: BankQuestion) {
  return Boolean(question.figure) || partHasFigure(question.parts || []);
}

function MarkingList({ steps }: { steps: Array<{ latex: string; markCode?: string }> }) {
  if (!steps.length) return null;
  return (
    <ol className="mt-2 space-y-1 border-l-2 border-[#bfdbfe] pl-3">
      {steps.map((step, index) => (
        <li key={index} className="step-line leading-7" style={stepLineStyle}>
          {step.markCode ? (
            <span className="mr-2 rounded bg-[#2563eb] px-1.5 py-0.5 text-xs text-white">{step.markCode}</span>
          ) : null}
          <RichMathText tex={step.latex} />
        </li>
      ))}
    </ol>
  );
}

function Parts({
  parts,
  depth,
  marksLabel,
  onBubble,
}: {
  parts: BankPart[];
  depth: number;
  marksLabel: string;
  onBubble: (id: string, step: number | null, ops: unknown[]) => void;
}) {
  return (
    <ol className="m-0 min-w-0 list-none space-y-3 p-0" style={{ listStyle: "none", paddingLeft: 0 }}>
      {parts.map((part) => (
        <PartView key={part.id} part={part} depth={depth} marksLabel={marksLabel} onBubble={onBubble} />
      ))}
    </ol>
  );
}

function PartView({
  part,
  depth,
  marksLabel,
  onBubble,
}: {
  part: BankPart;
  depth: number;
  marksLabel: string;
  onBubble: (id: string, step: number | null, ops: unknown[]) => void;
}) {
  const own = part.solveItSolution || null;
  const ownOps = (own?.solutionOps || []) as unknown[];
  const [showWork, setShowWork] = useState(false);
  const [maxStep, setMaxStep] = useState(1);
  const hasFigure = Boolean(part.figure?.ops?.length);

  function openStep(step: number) {
    setShowWork(true);
    setMaxStep(step);
    if (!hasFigure) onBubble(part.id, step, ownOps);
  }

  return (
    <li className="min-w-0 sm:grid sm:grid-cols-[3.2rem_minmax(0,1fr)_auto] sm:gap-x-2" style={{ marginLeft: depth * 12 }}>
      <div className="mb-1 flex items-baseline justify-between gap-2 sm:contents">
        <span className="pt-0.5 font-medium text-[#111827]">{part.label}</span>
        <span className="sm:hidden"><MarkTag marks={part.marks} label={marksLabel} /></span>
      </div>
      <div className="min-w-0">
        {part.stem ? <PaperStem text={part.stem} /> : null}
        {hasFigure ? (
          <FigureStage
            ops={part.figure?.ops || []}
            solutionOps={ownOps}
            showWork={showWork}
            maxStep={maxStep}
            onShowWork={(value) => {
              setShowWork(value);
              if (!value) onBubble(part.id, null, []);
            }}
            onMaxStep={(step) => openStep(step)}
          />
        ) : null}
        {own ? (
          <SolutionPanel solution={own} openStep={showWork ? maxStep : null} onOpenStep={openStep} />
        ) : null}
        {part.answer ? (
          <p className="mt-2 leading-7">
            <span className="font-medium">答案 </span>
            <RichMathText text={part.answer} />
          </p>
        ) : null}
        <MarkingList steps={part.markingScheme?.steps || []} />
        {part.parts?.length ? (
          <div className="mt-2 min-w-0">
            <Parts parts={part.parts} depth={depth + 1} marksLabel={marksLabel} onBubble={onBubble} />
          </div>
        ) : null}
      </div>
      <div className="hidden sm:block"><MarkTag marks={part.marks} label={marksLabel} /></div>
    </li>
  );
}

export function BankQuestionCard({ question }: { question: BankQuestion }) {
  const { locale } = useLocale();
  const copy = messages.bank;
  const [showWork, setShowWork] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const mode = useSyncExternalStore(subscribeMode, readMode, serverMode);
  const [reveal, setReveal] = useState(0);
  const [choiceState, setChoiceState] = useState<Record<string, "pick" | "out">>({});
  const [picked, setPicked] = useState<string | null>(null);
  const [claimed, setClaimed] = useState<boolean[]>([]);
  const [flash, setFlash] = useState<number | "locate" | null>(null);
  const [hot, setHot] = useState<string[]>([]);
  const [solutionHot, setSolutionHot] = useState(false);
  const figureRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [maxStep, setMaxStep] = useState(1);
  const [bubbles, setBubbles] = useState<Record<string, { step: number; ops: unknown[] }>>({});
  const locate = question.solveIt?.locate;
  const calculate = question.solveIt?.calculate;
  const hasLocate = Boolean(textOf(locate?.prompt, "zh-HK") || textOf(locate?.prompt, "en"));
  const hasCalc = Boolean(calculate?.steps?.length);
  const solutionOps = (question.solveItSolution?.solutionOps || []) as unknown[];
  const refined = Boolean(question.isRefined && (question.solveItSolution || treeHasSolution(question.parts)));
  const pinnedOps = Object.values(bubbles).flatMap((item) =>
    item.ops.filter((op) => Number((op as { solutionStep?: number }).solutionStep ?? 1) <= item.step),
  );
  const guide = mode === "guide";
  const trigger = textOf(locate?.trigger, locale).trim();
  const prompt = textOf(locate?.prompt, locale).trim();
  const fallback = locale === "zh-HK" ? "先在圖上標出已知。" : "Mark the knowns on the figure first.";
  let seen = "";
  let first = "";
  if (trigger) {
    const pieces = trigger.split(/\s*(?:→|->)\s*/);
    seen = pieces[0].replace(/^看到[:：]\s*/, "").trim();
    first = pieces.slice(1).join(" → ").replace(/^先做[:：]\s*/, "").trim() || fallback;
  } else {
    const chunks = prompt.split(/[。.]/).map((part) => part.trim()).filter(Boolean);
    seen = chunks[0] || prompt;
    first = chunks.slice(1).join(locale === "zh-HK" ? "。" : ". ") || fallback;
  }
  const compact = (value: string) => value.replace(/\s+/g, "").replace(/[。．.，,：:]/g, "");
  const capsuleText = `${seen}${first}`;
  const coveredByCapsule = [capsuleText, `${seen}。${first}`, `${seen}. ${first}`, `${seen}.${first}`, seen].some(
    (candidate) => compact(candidate) === compact(prompt),
  );
  const showBody = Boolean(prompt) && !coveredByCapsule;

  function chooseMode(next: "guide" | "test") {
    window.localStorage.setItem(MODE_KEY, next);
    window.dispatchEvent(new Event(MODE_EVENT));
    setReveal(0);
  }

  function cycleChoice(label: string) {
    setChoiceState((current) => {
      const state = current[label];
      const next = { ...current };
      if (!state) next[label] = "pick";
      else if (state === "pick") next[label] = "out";
      else delete next[label];
      return next;
    });
  }

  const officialMc = question.type === "mc" ? question.answer || "" : "";
  const answerLetter = (question.solveIt?.mc?.answer || officialMc).replace(/[^A-D]/gi, "").toUpperCase();
  const scoredMc = Boolean(answerLetter && question.choices?.length);
  const earned = claimed.filter(Boolean).length;
  const practice = question.id.startsWith("practice-");

  useEffect(() => {
    const saved = readMastery()[question.id];
    const steps = question.solveIt?.calculate?.steps?.length || 0;
    setClaimed(saved?.claimed && saved.claimed.length === steps ? saved.claimed : []);
    setPicked(saved?.pick || null);
  }, [question.id]);

  function toggleMark(index: number) {
    setClaimed((current) => {
      const next = [...current];
      while (next.length <= index) next.push(false);
      next[index] = !next[index];
      const got = next.filter(Boolean).length;
      const total = question.solveIt?.calculate?.steps?.length || 0;
      writeMastery(question.id, {
        earned: got,
        total,
        solved: got > 0,
        topicIds: topicIdsOf(question.topics),
        claimed: next,
      });
      return next;
    });
  }

  function pickChoice(label: string) {
    if (!scoredMc) {
      cycleChoice(label);
      return;
    }
    const letter = label.replace(/[^A-D]/gi, "").toUpperCase();
    const ok = letter === answerLetter;
    setPicked(label);
    if (ok) {
      setReveal(3);
      setShowWork(true);
    }
    writeMastery(question.id, {
      earned: ok ? 1 : 0,
      total: 1,
      solved: ok,
      topicIds: topicIdsOf(question.topics),
      pick: label,
    });
  }

  function tokensForStep(step: { tex?: string; note?: Bilingual | string; chip?: Bilingual | string }) {
    return geometryTokens(`${step.tex || ""} ${textOf(step.note, locale)} ${textOf(step.chip, locale)}`);
  }

  const acts = (
    <div className="space-y-4 text-[#111827]">
      {!refined && question.markingScheme?.steps?.length ? <MarkingList steps={question.markingScheme.steps} /> : null}
      {refined && question.solveItSolution ? (
        <SolutionPanel
          solution={question.solveItSolution}
          openStep={showWork ? maxStep : null}
          onOpenStep={(step) => {
            setShowWork(true);
            setMaxStep(step);
          }}
        />
      ) : null}
      {question.answer && !question.parts?.length ? (
        <p className="leading-7">
          <span className="font-medium">{locale === "zh-HK" ? "答案 " : "Answer "}</span>
          <RichMathText text={question.answer} />
        </p>
      ) : null}
      {!refined && (hasLocate || hasCalc) ? (
        <>
          <div className="flex flex-wrap gap-2 text-sm">
            <button type="button" className={cn("border px-2 py-1", guide && "bg-[#111827] text-white")} onClick={() => chooseMode("guide")}>
              📖 {locale === "zh-HK" ? "直接看詳解" : "Show the worked solution"}
            </button>
            <button type="button" className={cn("border px-2 py-1", !guide && "bg-[#111827] text-white")} onClick={() => chooseMode("test")}>
              🎯 {locale === "zh-HK" ? "逐步自測" : "Step through it"}
            </button>
          </div>
          {(hasLocate && (guide || reveal >= 1)) && (
            <section
              tabIndex={0}
              className={cn("border border-[#fecaca] bg-[#fef2f2] p-3", flash === "locate" && "step-flash")}
              onFocus={() => setShowWork(true)}
              onMouseEnter={() => { setShowWork(true); setSolutionHot(true); setHot([]); }}
              onMouseLeave={() => { setSolutionHot(false); setHot([]); }}
            >
              <h3 className="font-heading text-xl text-[#dc2626]">{locale === "zh-HK" ? "第一節：定位" : "Act 1: Locate"}</h3>
              <p className="mt-2 text-sm">
                <span className="rounded-full bg-white px-2 py-0.5">看到：<RichMathText text={seen} /></span>
                <span className="mx-1">→</span>
                <span className="rounded-full bg-white px-2 py-0.5">先做：<RichMathText text={first} /></span>
              </p>
              {(guide || reveal >= 2) && showBody ? (
                <p className="mt-2 leading-7">
                  <RichMathText text={prompt} />
                </p>
              ) : null}
              <button type="button" className="mt-2 text-sm underline" onClick={() => setHintOpen((open) => !open)}>
                {copy.hint[locale]}
              </button>
              {hintOpen ? (
                <p className="mt-2 border border-amber-300 bg-amber-50 px-3 py-2 text-sm leading-6">
                  ⚠️ <RichMathText text={textOf(locate?.hint, locale)} />
                </p>
              ) : null}
              {!guide && reveal < 2 ? (
                <button type="button" className="mt-2 block text-sm underline" onClick={() => setReveal(2)}>
                  {locale === "zh-HK" ? "顯示定位" : "Show Locate"}
                </button>
              ) : null}
            </section>
          )}
          {(hasCalc && (guide || reveal >= 3 || !hasLocate)) && (
            <section className="border border-[#bfdbfe] bg-[#eff6ff] p-3">
              <h3 className="font-heading text-xl text-[#2563eb]">{locale === "zh-HK" ? "第二節：計算" : "Act 2: Calculate"}</h3>
              <p className="mt-2 leading-7">
                <span className="font-medium">{copy.chosen[locale]} </span>
                <RichMathText text={textOf(calculate?.chosen, locale)} />
              </p>
              <p className="mt-2 leading-7">
                <span className="font-medium">{copy.reason[locale]} </span>
                <RichMathText text={textOf(calculate?.reason, locale)} />
              </p>
              {question.paper === "P1" ? (
                <p className="mt-2 text-sm font-medium" data-testid="self-score">
                  {copy.selfScore[locale].replace("{earned}", String(earned)).replace("{total}", String(calculate?.steps?.length || 0))}
                </p>
              ) : null}
              <ol className="mt-3 space-y-2">
                {(calculate?.steps || []).map((step, index) => (
                  <li
                    key={index}
                    ref={(node) => { stepRefs.current[index] = node; }}
                    className={cn("step-line rounded px-1", flash === index && "step-flash")}
                    style={stepLineStyle}
                    onMouseEnter={() => { setShowWork(true); setSolutionHot(false); setHot([...tokensForStep(step)]); }}
                    onMouseLeave={() => setHot([])}
                    onClick={() => { setShowWork(true); setSolutionHot(false); setHot([...tokensForStep(step)]); }}
                  >
                    <div className="mb-1 flex flex-wrap gap-2 text-xs">
                      {question.paper === "P1" ? (
                        <button
                          type="button"
                          aria-pressed={Boolean(claimed[index])}
                          className={cn("rounded px-1.5 py-0.5 text-white", claimed[index] ? "bg-emerald-600" : "bg-[#2563eb]")}
                          onClick={(event) => {
                            event.stopPropagation();
                            toggleMark(index);
                          }}
                        >
                          {step.mark || (index % 2 === 0 ? "1M" : "1A")}
                        </button>
                      ) : null}
                      {step.chip ? (
                        <span className="rounded border border-[#bfdbfe] bg-white px-1.5 py-0.5">
                          <RichMathText text={textOf(step.chip, locale)} />
                        </span>
                      ) : null}
                    </div>
                    <RichMathText tex={step.tex} />
                    {step.note ? (
                      <p className="text-sm text-muted-foreground">
                        <RichMathText text={textOf(step.note, locale)} />
                      </p>
                    ) : null}
                  </li>
                ))}
              </ol>
              <p className="mt-3 border border-emerald-300 bg-emerald-50 p-2 leading-7 font-medium text-emerald-900">
                🟢 <RichMathText text={textOf(calculate?.result, locale)} />
              </p>
              {calculate?.trap ? (
                <p className="mt-3 border border-amber-300 bg-amber-50 p-2 text-sm leading-6">
                  <span className="font-semibold">⚠️ {copy.trapTitle[locale]}</span>
                  <span className="mt-1 block">
                    <RichMathText text={textOf(calculate.trap, locale)} />
                  </span>
                </p>
              ) : null}
            </section>
          )}
          {question.refined && question.markingScheme?.steps?.length ? (
            <section className="border border-[#bfdbfe] bg-white p-3">
              <h3 className="font-heading text-xl text-[#2563eb]">{locale === "zh-HK" ? "評卷參考" : "Marking scheme"}</h3>
              <MarkingList steps={question.markingScheme.steps} />
            </section>
          ) : null}
          {hasLocate && !guide && reveal < 1 ? (
            <button type="button" className="text-sm underline" onClick={() => { setReveal(1); setShowWork(true); }}>
              {copy.hint[locale]}
            </button>
          ) : null}
          {hasLocate && !guide && reveal === 2 ? (
            <button type="button" className="text-sm underline" onClick={() => setReveal(3)}>
              {copy.calculate[locale]}
            </button>
          ) : null}
        </>
      ) : null}
    </div>
  );

  return (
    <article id={question.id} className="sketch min-w-0 max-w-full scroll-mt-24 px-4 py-5 text-[#111827]">
      <header className="flex flex-wrap items-baseline justify-between gap-2 text-sm text-muted-foreground">
        <p>
          {practice
            ? question.section === "B"
              ? copy.practiceB[locale]
              : copy.practiceA[locale]
            : `${question.year} ${question.paper} Q${question.qNo} · ${question.section}`}
        </p>
        <MarkTag marks={question.marks} label={copy.marks[locale]} />
      </header>
      <div className="mt-3 min-w-0">
        <PaperStem text={textOf(question.stemI18n, locale) || question.stem} />
        {question.figure?.ops?.length ? (
          <FigureStage
            ops={question.figure.ops}
            solutionOps={solutionOps}
            pinnedOps={pinnedOps}
            showWork={showWork}
            maxStep={maxStep}
            onShowWork={setShowWork}
            onMaxStep={setMaxStep}
          />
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
                onBubble={(id, step, ops) => {
                  setBubbles((current) => {
                    const next = { ...current };
                    if (step == null) delete next[id];
                    else next[id] = { step, ops };
                    return next;
                  });
                }}
              />
            </div>
          ) : null}
          {question.choices?.length ? (
            <>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {question.choices.map((choice) => {
                  const state = choiceState[choice.label];
                  const letter = choice.label.replace(/[^A-D]/gi, "").toUpperCase();
                  const right = scoredMc && picked === choice.label && letter === answerLetter;
                  const wrong = scoredMc && picked === choice.label && letter !== answerLetter;
                  return (
                    <li key={choice.label}>
                      <button
                        type="button"
                        className={cn(
                          "w-full border border-[#111827] px-3 py-2 text-left",
                          !scoredMc && state === "pick" && "bg-[#eff6ff]",
                          !scoredMc && state === "out" && "text-muted-foreground line-through",
                          right && "border-emerald-600 bg-emerald-50",
                          wrong && "border-amber-600 bg-amber-50 text-red-800",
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
              {scoredMc && picked && picked.replace(/[^A-D]/gi, "").toUpperCase() === answerLetter ? (
                <p className="mt-3 border border-emerald-300 bg-emerald-50 p-2 text-sm leading-6 text-emerald-900">{copy.mcCorrect[locale]}</p>
              ) : null}
              {scoredMc && picked && picked.replace(/[^A-D]/gi, "").toUpperCase() !== answerLetter ? (
                <div className="mt-3 border border-amber-400 bg-amber-50 p-2 text-sm leading-6">
                  <p>
                    <RichMathText
                      text={
                        textOf(question.solveIt?.mc?.why?.[picked.replace(/[^A-D]/gi, "").toUpperCase()], locale) ||
                        (locale === "zh-HK" ? "不是這個選項。" : "That is not the option.")
                      }
                    />
                  </p>
                  <button type="button" className="mt-2 underline" onClick={() => { setReveal(3); setShowWork(true); }}>
                    {copy.openCalc[locale]}
                  </button>
                </div>
              ) : null}
            </>
          ) : null}
      </div>
      <div className="mt-4">{acts}</div>
    </article>
  );
}
