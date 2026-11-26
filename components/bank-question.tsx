"use client";

import { useState } from "react";
import { MathTex } from "@/components/math-text";
import { MarkTag, PaperStem } from "@/components/bank-stem";
import { useLocale } from "@/components/locale-provider";
import { messages } from "@/lib/i18n/messages";
import type { BankPart, BankQuestion, Bilingual } from "@/lib/bank/types";
import { cn } from "@/lib/utils";

const MODE_KEY = "solve-it.study-mode";

function textOf(value: Bilingual | string | undefined, locale: "zh-HK" | "en") {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[locale] || value.en || value["zh-HK"];
}

function Parts({ parts, depth, marksLabel }: { parts: BankPart[]; depth: number; marksLabel: string }) {
  return (
    <ol className="space-y-3">
      {parts.map((part) => (
        <li key={part.id} className="grid grid-cols-[3.2rem_minmax(0,1fr)_auto] gap-x-2" style={{ marginLeft: depth * 16 }}>
          <span className="pt-0.5 font-medium text-[#111827]">{part.label}</span>
          <div>
            <PaperStem text={part.stem} />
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
  const [mode, setMode] = useState<"guide" | "test">(() => {
    if (typeof window === "undefined") return "guide";
    return window.localStorage.getItem(MODE_KEY) === "test" ? "test" : "guide";
  });
  const [reveal, setReveal] = useState(0);
  const [choiceState, setChoiceState] = useState<Record<string, "pick" | "out">>({});
  const render = question.figureRender;
  const rawSvg = render ? (showWork ? render.locateSvg : render.questionSvg) : null;
  const svg = rawSvg ? rawSvg.replace(/^\uFEFF?\s*<\?xml[^>]*>\s*/i, "") : null;
  const locate = question.solveIt?.locate;
  const calculate = question.solveIt?.calculate;
  const authored = Boolean(locate?.prompt && locate?.solutionOps?.length && calculate);
  const guide = mode === "guide";
  const prompt = textOf(locate?.prompt, locale);
  const seen = prompt.split(/[。.]/)[0];
  const first = prompt.split(/[。.]/).slice(1).join("。").trim() || (locale === "zh-HK" ? "先在圖上標出已知。" : "Mark the knowns on the figure first.");

  function chooseMode(next: "guide" | "test") {
    setMode(next);
    setReveal(0);
    window.localStorage.setItem(MODE_KEY, next);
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

  const figure = svg ? (
    <figure className="min-[900px]:sticky min-[900px]:top-5 max-[899px]:sticky max-[899px]:top-16 max-[899px]:z-10 max-[899px]:bg-background">
      {!question.figure && showWork ? <p className="mb-2 text-sm text-muted-foreground">{copy.noPrinted[locale]}</p> : null}
      <div className="mb-2 flex flex-wrap gap-2">
        <button type="button" className={cn("border px-2 py-1 text-sm", !showWork && "bg-[#111827] text-white")} onClick={() => setShowWork(false)}>
          ⚫ {copy.originalFigure[locale]}
        </button>
        <button type="button" className={cn("border border-[#fecaca] px-2 py-1 text-sm", showWork && "bg-[#dc2626] text-white")} onClick={() => setShowWork(true)}>
          🔴 {copy.construction[locale]}
        </button>
      </div>
      <div dangerouslySetInnerHTML={{ __html: svg }} />
    </figure>
  ) : null;

  const acts = (
    <div className="space-y-4 text-[#111827]">
      {authored ? (
        <>
          <div className="flex flex-wrap gap-2 text-sm">
            <button type="button" className={cn("border px-2 py-1", guide && "bg-[#111827] text-white")} onClick={() => chooseMode("guide")}>
              📖 {locale === "zh-HK" ? "直接看詳解" : "Show the worked solution"}
            </button>
            <button type="button" className={cn("border px-2 py-1", !guide && "bg-[#111827] text-white")} onClick={() => chooseMode("test")}>
              🎯 {locale === "zh-HK" ? "逐步自測" : "Step through it"}
            </button>
          </div>
          {(guide || reveal >= 1) && (
            <section
              tabIndex={0}
              className="border border-[#fecaca] bg-[#fef2f2] p-3"
              onFocus={() => setShowWork(true)}
            >
              <h3 className="font-heading text-xl text-[#dc2626]">{locale === "zh-HK" ? "第一節：定位" : "Act 1: Locate"}</h3>
              <p className="mt-2 text-sm">
                <span className="rounded-full bg-white px-2 py-0.5">看到：{seen}</span>
                <span className="mx-1">→</span>
                <span className="rounded-full bg-white px-2 py-0.5">先做：{first}</span>
              </p>
              {(guide || reveal >= 2) && <p className="mt-2 leading-7">{prompt}</p>}
              <button type="button" className="mt-2 text-sm underline" onClick={() => setHintOpen((open) => !open)}>
                {copy.hint[locale]}
              </button>
              {hintOpen ? (
                <p className="mt-2 border border-amber-300 bg-amber-50 px-3 py-2 text-sm leading-6">⚠️ {textOf(locate?.hint, locale)}</p>
              ) : null}
              {!guide && reveal < 2 ? (
                <button type="button" className="mt-2 block text-sm underline" onClick={() => setReveal(2)}>
                  {locale === "zh-HK" ? "顯示定位" : "Show Locate"}
                </button>
              ) : null}
            </section>
          )}
          {(guide || reveal >= 3) && (
            <section className="border border-[#bfdbfe] bg-[#eff6ff] p-3">
              <h3 className="font-heading text-xl text-[#2563eb]">{locale === "zh-HK" ? "第二節：計算" : "Act 2: Calculate"}</h3>
              <p className="mt-2 leading-7">
                <span className="font-medium">{copy.chosen[locale]} </span>
                {textOf(calculate?.chosen, locale)}
              </p>
              <p className="mt-2 leading-7">
                <span className="font-medium">{copy.reason[locale]} </span>
                {textOf(calculate?.reason, locale)}
              </p>
              <ol className="mt-3 space-y-2">
                {(calculate?.steps || []).map((step, index) => (
                  <li key={index}>
                    <div className="mb-1 flex flex-wrap gap-2 text-xs">
                      {question.paper === "P1" ? (
                        <span className="rounded bg-[#2563eb] px-1.5 py-0.5 text-white">{step.mark || (index % 2 === 0 ? "1M" : "1A")}</span>
                      ) : null}
                      {step.chip ? <span className="rounded border border-[#bfdbfe] bg-white px-1.5 py-0.5">{textOf(step.chip, locale)}</span> : null}
                    </div>
                    <MathTex tex={step.tex} display />
                    {step.note ? <p className="text-sm text-muted-foreground">{textOf(step.note, locale)}</p> : null}
                  </li>
                ))}
              </ol>
              <p className="mt-3 border border-emerald-300 bg-emerald-50 p-2 leading-7 font-medium text-emerald-900">🟢 {textOf(calculate?.result, locale)}</p>
            </section>
          )}
          {!guide && reveal < 1 ? (
            <button type="button" className="text-sm underline" onClick={() => { setReveal(1); setShowWork(true); }}>
              {copy.hint[locale]}
            </button>
          ) : null}
          {!guide && reveal === 2 ? (
            <button type="button" className="text-sm underline" onClick={() => setReveal(3)}>
              {copy.calculate[locale]}
            </button>
          ) : null}
        </>
      ) : (
        <p className="border border-dashed border-foreground/40 px-3 py-2 text-sm">{copy.drafting[locale]}</p>
      )}
    </div>
  );

  return (
    <article id={question.id} className="sketch scroll-mt-24 px-4 py-5 text-[#111827]">
      <header className="flex flex-wrap items-baseline justify-between gap-2 text-sm text-muted-foreground">
        <p>
          {question.year} {question.paper} Q{question.qNo} · {question.section}
        </p>
        <MarkTag marks={question.marks} label={copy.marks[locale]} />
      </header>
      <div className="mt-3">
        <PaperStem text={question.stem} />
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
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {question.choices.map((choice) => {
                const state = choiceState[choice.label];
                return (
                  <li key={choice.label}>
                    <button
                      type="button"
                      className={cn(
                        "w-full border border-[#111827] px-3 py-2 text-left",
                        state === "pick" && "bg-[#eff6ff]",
                        state === "out" && "text-muted-foreground line-through",
                      )}
                      onClick={() => cycleChoice(choice.label)}
                    >
                      <span className="font-medium">{choice.label} </span>
                      <PaperStem text={choice.text} className="inline" />
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : null}
      </div>
      <div className={cn("mt-4", svg && "min-[900px]:grid min-[900px]:grid-cols-[42%_58%] min-[900px]:items-start min-[900px]:gap-4")}>
        {figure}
        <div className="mt-4 min-[900px]:mt-0">{acts}</div>
      </div>
    </article>
  );
}
