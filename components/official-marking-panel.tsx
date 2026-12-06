"use client";

import { useEffect, useState } from "react";
import { BookOpen } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { RichMathText, StepProse } from "@/components/rich-math-text";
import { askAiAboutStep } from "@/lib/ai/ask-step";
import type { BankPart, BankQuestion } from "@/lib/bank/types";
import { extractGeometryProofReasons } from "@/lib/lab/geometry-reasons";

export function OfficialMarkingPanel({
  question,
  part = null,
  defaultOpen = false,
}: {
  question: BankQuestion;
  part?: BankPart | null;
  defaultOpen?: boolean;
}) {
  const { locale, questionLocale } = useLocale();
  const zh = locale === "zh-HK";
  const qZh = questionLocale === "zh-HK";
  const [open, setOpen] = useState(defaultOpen);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [notes, setNotes] = useState<Record<number, string>>({});

  useEffect(() => {
    if (copiedIndex == null) return;
    const timer = setTimeout(() => setCopiedIndex(null), 2000);
    return () => clearTimeout(timer);
  }, [copiedIndex]);

  const node = part || question;
  const answer = zh ? node.answerZh || node.answer : node.answer;
  const zhSteps = zh ? node.markingSchemeZh?.steps : undefined;
  const enSteps = node.markingScheme?.steps || [];
  const rows =
    zhSteps && zhSteps.length > 0
      ? zhSteps.map((s) => ({
          tex: s.textZh || s.latex,
          rawLatex: s.latex,
          markCode: s.markCode,
        }))
      : enSteps.map((s) => ({
          tex: s.latex,
          rawLatex: s.latex,
          markCode: s.markCode,
        }));

  const questionStem = qZh ? question.stemZh || question.stem : question.stem;
  const partStem = part ? (qZh ? part.stemZh || part.stem : part.stem) : undefined;
  const hasContent = Boolean(answer || rows.length > 0);
  if (!hasContent) return null;

  return (
    <div className="mt-3 min-w-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 rounded border border-border bg-white px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted"
      >
        <BookOpen className="size-3.5" aria-hidden="true" />
        {open
          ? zh
            ? "收起答案與評卷參考"
            : "Hide answer & marking scheme"
          : zh
            ? "📖 查看答案與評卷參考"
            : "📖 Show answer & marking scheme"}
      </button>

      {open ? (
        <div className="mt-2.5 space-y-2.5 rounded-lg border border-border/80 bg-white p-3 text-sm">
          {answer ? (
            <p className="step-prose leading-6">
              <span className="mr-1.5 font-semibold text-foreground">
                {zh ? "官方答案：" : "Official answer: "}
              </span>
              <RichMathText text={answer} />
            </p>
          ) : null}

          {rows.length > 0 ? (
            <div className="space-y-2 border-t border-border/60 pt-2">
              {rows.map((row, stepNumber) => {
                const proofReasons = zh
                  ? extractGeometryProofReasons(row.tex, row.rawLatex)
                  : [];
                return (
                  <div key={stepNumber} className="space-y-1">
                    <div className="flex items-start gap-2">
                      <div className="step-prose min-w-0 flex-1 leading-7">
                        {row.markCode ? (
                          <span className="mr-2 rounded bg-[#2563eb] px-1.5 py-0.5 text-xs font-medium text-white">
                            {row.markCode}
                          </span>
                        ) : null}
                        <StepProse tex={row.tex} />
                        {proofReasons.length > 0 ? (
                          <div
                            data-testid="marking-proof-reasons"
                            className="mt-1 flex flex-wrap items-center gap-1 text-[11px]"
                          >
                            <span className="font-semibold text-slate-500">理由 EN：</span>
                            {proofReasons.map((reason) => (
                              <span
                                key={`${reason.id}-${reason.en}`}
                                className="inline-flex items-baseline gap-1 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5"
                              >
                                <span className="text-slate-700">{reason.zh}</span>
                                <span className="text-slate-400" aria-hidden="true">·</span>
                                <span lang="en" className="font-mono text-[10.5px] font-medium text-indigo-700">
                                  {reason.en}
                                </span>
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>
                      <button
                        type="button"
                        className="ml-auto shrink-0 text-xs text-muted-foreground transition-colors hover:text-foreground"
                        onClick={() => {
                          void askAiAboutStep({
                            question: {
                              id: question.id,
                              stem: questionStem,
                              markingScheme: question.markingScheme,
                            },
                            part: part
                              ? {
                                  label: part.label,
                                  stem: partStem,
                                  markingScheme: part.markingScheme,
                                }
                              : null,
                            stepIndex: stepNumber + 1,
                            stepLatex: row.rawLatex,
                          }).then((result) => {
                            if (result.copied) setCopiedIndex(stepNumber);
                            if (result.explanation) {
                              setNotes((current) => ({
                                ...current,
                                [stepNumber]: result.explanation as string,
                              }));
                            }
                          });
                        }}
                      >
                        {copiedIndex === stepNumber
                          ? zh
                            ? "✓ 已複製提問"
                            : "✓ Copied"
                          : zh
                            ? "問 AI 關於這一步"
                            : "Ask AI about step"}
                      </button>
                    </div>
                    {notes[stepNumber] ? (
                      <p className="rounded bg-muted/40 px-2.5 py-1.5 text-xs leading-6 text-foreground">
                        {notes[stepNumber]}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">
              {zh ? "此題只有最終答案，無額外評卷步驟。" : "No extra marking steps beyond the final answer."}
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
