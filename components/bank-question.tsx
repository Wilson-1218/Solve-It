"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { Play } from "lucide-react";
import { FigureStage } from "@/components/figure-stage";
import { GuidedQuestionView } from "@/components/guided-question-view";
import { OfficialMarkingPanel } from "@/components/official-marking-panel";
import { MarkTag, PaperStem } from "@/components/bank-stem";
import { useLocale } from "@/components/locale-provider";
import type { BankPart, BankQuestion } from "@/lib/bank/types";
import { messages } from "@/lib/i18n/messages";
import { GUIDED_BY_QUESTION_ID } from "@/lib/lab/prototypes";
import { readMastery, topicIdsOf, writeMastery } from "@/lib/mastery";
import { hasMotionLesson } from "@/lib/motion/catalog";
import { cn } from "@/lib/utils";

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
  zh,
}: {
  parts: BankPart[];
  depth: number;
  marksLabel: string;
  question: BankQuestion;
  zh: boolean;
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
          zh={zh}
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
  zh,
}: {
  part: BankPart;
  depth: number;
  marksLabel: string;
  question: BankQuestion;
  zh: boolean;
}) {
  const leaf = !part.parts?.length;
  const stemText = zh ? part.stemZh || part.stem : part.stem;
  const tableRows = zh
    ? part.tableZh?.rows?.length
      ? part.tableZh.rows
      : part.table?.rows
    : part.table?.rows;

  return (
    <li
      className={cn(
        "min-w-0 max-w-full sm:grid sm:grid-cols-[3.2rem_minmax(0,1fr)_auto] sm:gap-x-2",
        partIndent(depth),
      )}
    >
      <div className="mb-1 flex items-baseline justify-between gap-2 sm:contents">
        <span className="pt-0.5 font-medium text-[#111827]">{part.label}</span>
        <span className="sm:hidden">
          <MarkTag marks={part.marks} label={marksLabel} />
        </span>
      </div>
      <div className="min-w-0 max-w-full">
        {stemText ? <PaperStem text={stemText} /> : null}
        {part.figure?.ops?.length ? <FigureStage ops={part.figure.ops} /> : null}
        {tableRows?.length ? (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <tbody>
                {tableRows.map((row, rowIndex) => (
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
        {leaf ? <OfficialMarkingPanel question={question} part={part} /> : null}
        {part.parts?.length ? (
          <div className="mt-2 min-w-0">
            <Parts
              parts={part.parts}
              depth={depth + 1}
              marksLabel={marksLabel}
              question={question}
              zh={zh}
            />
          </div>
        ) : null}
      </div>
      <div className="hidden sm:block">
        <MarkTag marks={part.marks} label={marksLabel} />
      </div>
    </li>
  );
}

export function BankQuestionCard({
  question,
  pager = null,
}: {
  question: BankQuestion;
  pager?: ReactNode;
}) {
  const { locale, questionLocale, setQuestionLocale } = useLocale();
  const zh = locale === "zh-HK";
  const qZh = questionLocale === "zh-HK";
  const copy = messages.bank;

  const [picked, setPicked] = useState<string | null>(null);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setPicked(readMastery()[question.id]?.pick || null);
    });
    return () => cancelAnimationFrame(frame);
  }, [question.id]);

  const officialMc = question.type === "mc" ? question.answer || "" : "";
  const answerLetter = officialMc.replace(/[^A-D]/gi, "").toUpperCase();
  const choices =
    qZh && question.choicesZh?.length ? question.choicesZh : question.choices || [];
  const scoredMc = Boolean(answerLetter && choices.length);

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

  const hasMotion = hasMotionLesson(question.id);
  const guided = GUIDED_BY_QUESTION_ID[question.id];
  if (guided) {
    return (
      <article
        id={question.id}
        className="lab-wide-page min-w-0 max-w-full scroll-mt-24 px-1 pt-2 pb-2 md:pt-0 md:pb-0"
      >
        {pager || hasMotion ? (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#f5f3ff] px-2.5 py-0.5 text-xs font-semibold text-[#6d28d9]">
                {guided.badge[locale]}
              </span>
              {hasMotion ? (
                <Link
                  href={`/play?q=${question.id}`}
                  data-testid="bank-open-motion-btn"
                  className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-0.5 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100"
                >
                  <Play className="size-3 fill-amber-500 text-amber-600" />
                  {zh ? "睇有聲動畫講解（粵語配音）" : "Watch Animated Lesson"}
                </Link>
              ) : null}
            </div>
            {pager ? <div className="ml-auto">{pager}</div> : null}
          </div>
        ) : null}

        <GuidedQuestionView
          key={question.id}
          prototype={guided}
          question={question}
          pickedChoice={picked}
          onPickChoice={pickChoice}
          embedded
        />

        {pager ? (
          <div className="mt-5 flex justify-end border-t border-border/70 pt-3">
            {pager}
          </div>
        ) : null}
      </article>
    );
  }

  const practice = question.id.startsWith("practice-");
  const sectionLabel = qZh ? question.sectionZh || question.section : `Section ${question.section}`;
  const stemText = qZh
    ? question.stemZh || question.stemI18n?.["zh-HK"] || question.stem
    : question.stemI18n?.en || question.stem;
  const tableRows = qZh
    ? question.tableZh?.rows?.length
      ? question.tableZh.rows
      : question.table?.rows
    : question.table?.rows;
  const showRootMarking =
    !question.parts?.length && Boolean(question.answer || question.markingScheme?.steps?.length);

  const pickedLetter = picked?.replace(/[^A-D]/gi, "").toUpperCase() || "";
  const pickedRight = Boolean(picked && pickedLetter === answerLetter);
  const pickedWrong = Boolean(picked && pickedLetter && pickedLetter !== answerLetter);

  return (
    <article
      id={question.id}
      className="sketch min-w-0 max-w-full scroll-mt-24 px-4 py-5 text-[#111827]"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <header className="flex min-w-0 flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
          <p>
            {practice
              ? question.section === "B"
                ? copy.practiceB[locale]
                : copy.practiceA[locale]
              : `${question.year} ${question.paper} Q${question.qNo} · ${sectionLabel}`}
          </p>
          <MarkTag marks={question.marks} label={copy.marks[locale]} />
          {zh ? (
            <span
              role="group"
              aria-label="題目語言"
              className="inline-flex items-center overflow-hidden rounded border border-border bg-white text-[11px] font-medium"
            >
              <button
                type="button"
                data-testid="question-lang-zh"
                aria-pressed={questionLocale === "zh-HK"}
                onClick={() => setQuestionLocale("zh-HK")}
                className={cn(
                  "px-1.5 py-0.5 transition-colors",
                  questionLocale === "zh-HK"
                    ? "bg-[#111827] text-white"
                    : "text-muted-foreground hover:bg-muted",
                )}
              >
                中文題
              </button>
              <button
                type="button"
                data-testid="question-lang-en"
                aria-pressed={questionLocale === "en"}
                onClick={() => setQuestionLocale("en")}
                className={cn(
                  "px-1.5 py-0.5 transition-colors",
                  questionLocale === "en"
                    ? "bg-[#111827] text-white"
                    : "text-muted-foreground hover:bg-muted",
                )}
              >
                英文題
              </button>
            </span>
          ) : null}
        </header>
        {pager || hasMotion ? (
          <div className="ml-auto flex flex-wrap items-center gap-2">
            {hasMotion ? (
              <Link
                href={`/play?q=${question.id}`}
                data-testid="bank-open-motion-btn"
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100"
              >
                <Play className="size-3 fill-amber-500 text-amber-600" />
                {zh ? "睇有聲動畫講解" : "Watch Animated Lesson"}
              </Link>
            ) : null}
            {pager ? <div>{pager}</div> : null}
          </div>
        ) : null}
      </div>

      <div className="mt-3 min-w-0 max-w-full">
        {stemText ? <PaperStem text={stemText} /> : null}
        {question.figure?.ops?.length ? <FigureStage ops={question.figure.ops} /> : null}
        {tableRows?.length ? (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <tbody>
                {tableRows.map((row, rowIndex) => (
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
              zh={qZh}
            />
          </div>
        ) : null}

        {choices.length > 0 ? (
          <>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {choices.map((choice) => {
                const letter = choice.label.replace(/[^A-D]/gi, "").toUpperCase();
                const right = scoredMc && pickedLetter === letter && letter === answerLetter;
                const wrong = scoredMc && pickedLetter === letter && letter !== answerLetter;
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
              <p className="mt-3 border border-emerald-600 bg-emerald-50 p-2 text-sm leading-6 text-emerald-900">
                {zh ? "答對了。" : "Correct."}
              </p>
            ) : null}
            {pickedWrong ? (
              <p className="mt-3 border border-red-600 bg-red-50 p-2 text-sm leading-6 text-red-800">
                {zh ? "不是這個選項，再檢視一次或查看官方參考。" : "That is not the option."}
              </p>
            ) : null}
          </>
        ) : null}

        {showRootMarking ? <OfficialMarkingPanel question={question} /> : null}
      </div>

      {pager ? (
        <div className="mt-4 flex justify-end border-t border-[#e5e7eb] pt-3">{pager}</div>
      ) : null}
    </article>
  );
}
