"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { RichMathText } from "@/components/rich-math-text";
import { MarkTag, PaperStem } from "@/components/bank-stem";
import { renderLiveFigures } from "@/tools/bank-figures.mjs";
import { useLocale } from "@/components/locale-provider";
import { messages } from "@/lib/i18n/messages";
import type { BankPart, BankQuestion, Bilingual } from "@/lib/bank/types";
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
        <li key={index} className="leading-7">
          {step.markCode ? (
            <span className="mr-2 rounded bg-[#2563eb] px-1.5 py-0.5 text-xs text-white">{step.markCode}</span>
          ) : null}
          <RichMathText tex={step.latex} />
        </li>
      ))}
    </ol>
  );
}

function Parts({ parts, depth, marksLabel }: { parts: BankPart[]; depth: number; marksLabel: string }) {
  return (
    <ol className="m-0 list-none space-y-3 p-0" style={{ listStyle: "none", paddingLeft: 0 }}>
      {parts.map((part) => (
        <li key={part.id} className="grid grid-cols-[3.2rem_minmax(0,1fr)_auto] gap-x-2" style={{ marginLeft: depth * 16 }}>
          <span className="pt-0.5 font-medium text-[#111827]">{part.label}</span>
          <div>
            {part.stem ? <PaperStem text={part.stem} /> : null}
            {part.answer ? (
              <p className="mt-2 leading-7">
                <span className="font-medium">答案 </span>
                <RichMathText text={part.answer} />
              </p>
            ) : null}
            <MarkingList steps={part.markingScheme?.steps || []} />
            {part.parts?.length ? (
              <div className="mt-2">
                <Parts parts={part.parts} depth={depth + 1} marksLabel={marksLabel} />
              </div>
            ) : null}
          </div>
          <MarkTag marks={part.marks} label={marksLabel} />
        </li>
      ))}
    </ol>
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
  const render = question.figureRender;
  const solutionCount = (question.solveIt?.locate?.solutionOps || []).filter((op) => {
    const role = op && typeof op === "object" && "role" in op ? String((op as { role?: string }).role || "") : "";
    return role !== "given";
  }).length;
  const [maxStep, setMaxStep] = useState(Math.max(solutionCount, 1));
  const liveFigures = useMemo(
    () => renderLiveFigures(question, { solutionShow: showWork, solutionMaxStep: showWork ? maxStep : null }),
    [question, showWork, maxStep],
  );
  const rawSvg = !liveFigures.length && render ? (showWork ? render.locateSvg : render.questionSvg) : null;
  const svg = rawSvg ? rawSvg.replace(/^\uFEFF?\s*<\?xml[^>]*>\s*/i, "") : null;
  const locate = question.solveIt?.locate;
  const calculate = question.solveIt?.calculate;
  const hasLocate = Boolean(textOf(locate?.prompt, "zh-HK") || textOf(locate?.prompt, "en"));
  const hasCalc = Boolean(calculate?.steps?.length);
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

  useEffect(() => {
    const root = figureRef.current;
    if (!root) return;
    const tokens = new Set(hot);
    for (const el of root.querySelectorAll("[data-mark]")) {
      const marks = new Set((el.getAttribute("data-mark") || "").split(/\s+/).filter(Boolean));
      const hit = [...tokens].some((token) => marks.has(token));
      const solution = el.getAttribute("data-role") === "solution" || (el.getAttribute("stroke") || "").toLowerCase() === "#dc2626";
      const on = solutionHot ? solution : hit;
      el.classList.toggle("geom-pulse", Boolean(on) && el.matches("line,path,polyline,circle,polygon"));
    }
  }, [hot, solutionHot, showWork, svg]);

  function tokensForStep(step: { tex?: string; note?: Bilingual | string; chip?: Bilingual | string }) {
    return geometryTokens(`${step.tex || ""} ${textOf(step.note, locale)} ${textOf(step.chip, locale)}`);
  }

  function onFigureClick(event: MouseEvent) {
    const target = (event.target as Element).closest?.("[data-mark]");
    if (!target) return;
    const marks = new Set((target.getAttribute("data-mark") || "").split(/\s+/));
    const steps = calculate?.steps || [];
    const index = steps.findIndex((step) => [...tokensForStep(step)].some((token) => marks.has(token)));
    if (index >= 0) {
      setFlash(index);
      stepRefs.current[index]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      return;
    }
    setFlash("locate");
    setShowWork(true);
  }

  const figure = liveFigures.length || svg ? (
    <figure className="figure-stage split-left question-figure min-w-0 max-[899px]:sticky max-[899px]:top-16 max-[899px]:z-10 max-[899px]:bg-white min-[900px]:sticky min-[900px]:top-5">
      {!hasPrintedFigure(question) && showWork ? <p className="mb-2 text-sm text-muted-foreground">{copy.noPrinted[locale]}</p> : null}
      <div className="mb-2 flex flex-wrap gap-2">
        <button type="button" className={cn("border px-2 py-1 text-sm", !showWork && "bg-[#111827] text-white")} onClick={() => setShowWork(false)}>
          ⚫ {copy.originalFigure[locale]}
        </button>
        <button type="button" className={cn("border border-[#fecaca] px-2 py-1 text-sm", showWork && "bg-[#dc2626] text-white")} onClick={() => { setShowWork(true); setMaxStep(Math.max(solutionCount, 1)); }}>
          🔴 {copy.construction[locale]}
        </button>
        {showWork && solutionCount > 0 && liveFigures.length ? (
          Array.from({ length: solutionCount }, (_, index) => (
            <button
              key={index}
              type="button"
              className={cn("border border-[#fecaca] px-2 py-1 text-sm", maxStep === index + 1 && "bg-[#dc2626] text-white")}
              onClick={() => { setShowWork(true); setMaxStep(index + 1); }}
            >
              {index + 1}
            </button>
          ))
        ) : null}
      </div>
      <div ref={figureRef} className="question-figure min-w-0 space-y-3" onClick={onFigureClick}>
        {liveFigures.length
          ? liveFigures.map((item) => (
              <div key={item.id} dangerouslySetInnerHTML={{ __html: item.svg }} />
            ))
          : <div dangerouslySetInnerHTML={{ __html: svg || "" }} />}
      </div>
    </figure>
  ) : null;

  const acts = (
    <div className="space-y-4 text-[#111827]">
      {question.answer ? (
        <p className="leading-7">
          <span className="font-medium">{locale === "zh-HK" ? "答案 " : "Answer "}</span>
          <RichMathText text={question.answer} />
        </p>
      ) : null}
      {hasLocate || hasCalc ? (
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
                    className={cn("rounded px-1", flash === index && "step-flash")}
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
    <article id={question.id} className="sketch scroll-mt-24 px-4 py-5 text-[#111827]">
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
      <div className="mt-3">
        <PaperStem text={textOf(question.stemI18n, locale) || question.stem} />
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
              <Parts parts={question.parts} depth={0} marksLabel={copy.marks[locale]} />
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
                        (locale === "zh-HK"
                          ? "這一項很像中途結果。回到定位，核對題目真正要的關係。"
                          : "This option looks like a halfway result. Go back to Locate and check the relation the question actually asks for.")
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
      <div className={cn("mt-4", (svg || liveFigures.length) && "min-[900px]:grid min-[900px]:items-start min-[900px]:gap-6 min-[900px]:[grid-template-columns:minmax(260px,44%)_minmax(0,1fr)]")}>
        {figure}
        <div className="mt-4 min-w-0 min-[900px]:mt-0">{acts}</div>
      </div>
    </article>
  );
}
