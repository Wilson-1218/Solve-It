"use client";

import { useState } from "react";
import { MathTex } from "@/components/math-text";
import { MarkTag, PaperStem } from "@/components/bank-stem";
import { useLocale } from "@/components/locale-provider";
import { messages } from "@/lib/i18n/messages";
import type { BankPart, BankQuestion, Bilingual } from "@/lib/bank/types";
import { cn } from "@/lib/utils";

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
          <span className="pt-0.5 font-medium">{part.label}</span>
          <div>
            <PaperStem text={part.stem} />
            {part.parts?.length ? <div className="mt-2"><Parts parts={part.parts} depth={depth + 1} marksLabel={marksLabel} /></div> : null}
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
  const [showWork, setShowWork] = useState(true);
  const [hintOpen, setHintOpen] = useState(false);
  const render = question.figureRender;
  const svg = render ? (showWork ? render.locateSvg : render.questionSvg) : null;
  const locate = question.solveIt?.locate;
  const calculate = question.solveIt?.calculate;
  const authored = Boolean(locate?.prompt && locate?.solutionOps?.length && calculate);

  return (
    <article id={question.id} className="sketch scroll-mt-24 px-4 py-5">
      <header className="flex flex-wrap items-baseline justify-between gap-2 text-sm text-muted-foreground">
        <p>
          {question.year} {question.paper} Q{question.qNo}
          {" · "}
          {question.section}
        </p>
        <MarkTag marks={question.marks} label={copy.marks[locale]} />
      </header>
      <div className="mt-3">
        <PaperStem text={question.stem} />
      </div>
      {question.table?.rows?.length ? (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <tbody>
              {question.table.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="border border-foreground px-2 py-1">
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
          {question.choices.map((choice) => (
            <li key={choice.label} className="border border-foreground/70 px-3 py-2">
              <span className="font-medium">{choice.label} </span>
              <PaperStem text={choice.text} className="inline" />
            </li>
          ))}
        </ul>
      ) : null}
      {question.choiceFigures?.length ? (
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {question.choiceFigures.map((choice) => (
            <li key={choice.label} className="border border-foreground/70 px-3 py-2">
              <p className="font-medium">{choice.label}</p>
              {choice.svg ? <div className="mt-2" dangerouslySetInnerHTML={{ __html: choice.svg }} /> : null}
            </li>
          ))}
        </ul>
      ) : null}
      {svg ? (
        <figure className="mt-4">
          {!question.figure && showWork ? <p className="mb-2 text-sm text-muted-foreground">{copy.noPrinted[locale]}</p> : null}
          <div className="mb-2 flex flex-wrap gap-2">
            <button
              type="button"
              className={cn("border px-2 py-1 text-sm", !showWork && "bg-primary text-primary-foreground")}
              onClick={() => setShowWork(false)}
            >
              {copy.originalFigure[locale]}
            </button>
            <button
              type="button"
              className={cn("border px-2 py-1 text-sm", showWork && "bg-primary text-primary-foreground")}
              onClick={() => setShowWork(true)}
            >
              {copy.construction[locale]}
            </button>
          </div>
          <div className="mx-auto max-w-lg" dangerouslySetInnerHTML={{ __html: svg }} />
        </figure>
      ) : null}
      {authored ? (
        <div className="mt-5 space-y-4 border-t border-foreground/30 pt-4">
          <section>
            <h3 className="font-heading text-xl">{copy.locate[locale]}</h3>
            <p className="mt-2 leading-7">{textOf(locate?.prompt, locale)}</p>
            <button type="button" className="mt-2 text-sm underline" onClick={() => setHintOpen((open) => !open)}>
              {copy.hint[locale]}
            </button>
            {hintOpen ? <p className="mt-2 border border-dashed border-foreground/50 px-3 py-2 text-sm leading-6">{textOf(locate?.hint, locale)}</p> : null}
          </section>
          <section>
            <h3 className="font-heading text-xl">{copy.calculate[locale]}</h3>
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
                  <MathTex tex={step.tex} display />
                  {step.note ? <p className="text-sm text-muted-foreground">{textOf(step.note, locale)}</p> : null}
                </li>
              ))}
            </ol>
            <p className="mt-3 leading-7 font-medium">{textOf(calculate?.result, locale)}</p>
          </section>
        </div>
      ) : (
        <p className="mt-4 border border-dashed border-foreground/40 px-3 py-2 text-sm">{copy.drafting[locale]}</p>
      )}
    </article>
  );
}
