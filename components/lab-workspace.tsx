"use client";

import { useMemo, useState } from "react";
import { GuidedQuestionView } from "@/components/guided-question-view";
import { useLocale } from "@/components/locale-provider";
import { RichMathText } from "@/components/rich-math-text";
import type { BankQuestion } from "@/lib/bank/types";
import { LAB_PROTOTYPES, WAVE_CATALOG } from "@/lib/lab/prototypes";
import { cn } from "@/lib/utils";

type YearFilter = "all" | number;

export function LabWorkspace({
  questions,
}: {
  questions: Record<string, BankQuestion>;
}) {
  const { locale } = useLocale();
  const zh = locale === "zh-HK";

  const [yearFilter, setYearFilter] = useState<YearFilter>("all");
  const [selectedId, setSelectedId] = useState<string>(LAB_PROTOTYPES[0].id);

  const visiblePrototypes = useMemo(() => {
    if (yearFilter === "all") return LAB_PROTOTYPES;
    return LAB_PROTOTYPES.filter((item) => questions[item.questionId]?.year === yearFilter);
  }, [yearFilter, questions]);

  const prototype =
    visiblePrototypes.find((item) => item.id === selectedId) ||
    visiblePrototypes[0] ||
    LAB_PROTOTYPES[0];
  const question = questions[prototype.questionId];
  const wave = WAVE_CATALOG.find((w) => w.id === prototype.wave) || WAVE_CATALOG[0];

  const yearCounts = useMemo(() => {
    const map = new Map<number, number>();
    for (const item of LAB_PROTOTYPES) {
      const y = questions[item.questionId]?.year;
      if (typeof y === "number") {
        map.set(y, (map.get(y) || 0) + 1);
      }
    }
    return Array.from(map.entries()).sort((a, b) => b[0] - a[0]);
  }, [questions]);

  const pills: Array<{ id: YearFilter; label: string }> = [
    { id: "all", label: zh ? `全部 (${LAB_PROTOTYPES.length})` : `All (${LAB_PROTOTYPES.length})` },
    ...yearCounts.map(([year, count]) => ({ id: year, label: `${year} (${count})` })),
  ];

  return (
    <div className="lab-wide-page mx-auto w-full px-4 py-4 sm:px-6 lg:px-8">
      <header className="border-b border-border/70 pb-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                {zh ? "Solve-It 互動精講 · /lab" : "Solve-It Guided Walkthroughs · /lab"}
              </p>
              <span className="rounded-full border border-border bg-white px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                {wave.title[locale]}
              </span>
            </div>
            <h1 className="font-heading mt-1 text-2xl font-medium tracking-tight sm:text-3xl">
              {zh
                ? "標出直接資料 → 審題翻譯 → 從所求倒推 ＋ 順向推導"
                : "Mark Direct Data → Translate Cues → Work Backwards + Solve"}
            </h1>
            <p className="mt-1 text-xs text-muted-foreground">
              {wave.subtitle[locale]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {pills.map((pill) => (
              <button
                key={String(pill.id)}
                type="button"
                onClick={() => {
                  setYearFilter(pill.id);
                  const first =
                    pill.id === "all"
                      ? LAB_PROTOTYPES[0]
                      : LAB_PROTOTYPES.find((p) => questions[p.questionId]?.year === pill.id);
                  if (first) setSelectedId(first.id);
                }}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                  yearFilter === pill.id
                    ? "border-[#111827] bg-[#111827] text-white"
                    : "border-border bg-white text-foreground hover:bg-muted",
                )}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {visiblePrototypes.map((item) => {
            const active = item.id === prototype.id;
            const q = questions[item.questionId];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={cn(
                  "sketch flex flex-col items-start gap-0.5 px-3 py-2 text-left transition-colors",
                  active
                    ? "bg-white ring-2 ring-[#111827]"
                    : "bg-white/60 opacity-85 hover:bg-white hover:opacity-100",
                )}
              >
                <div className="flex w-full items-center justify-between gap-2 text-[11px] font-semibold text-primary">
                  <span>
                    {q ? `${q.year} ${q.paper} Q${q.qNo}` : item.questionId}
                  </span>
                  <span className="truncate font-normal text-muted-foreground">
                    {item.topicIds?.[0] || ""}
                  </span>
                </div>
                <span className="line-clamp-1 text-xs font-semibold text-foreground">
                  <RichMathText text={item.title[locale]} />
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {question ? (
        <GuidedQuestionView
          key={prototype.id}
          prototype={prototype}
          question={question}
          showOfficialMarkingToggle
        />
      ) : (
        <div className="py-12">
          <p className="text-muted-foreground">
            {zh ? "找不到對應題庫資料。" : "Question not found in bank."}
          </p>
        </div>
      )}
    </div>
  );
}
