"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BottomAutoHideDrawer, TopAutoHideDrawer } from "@/components/auto-hide-drawer";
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

  const activeList = useMemo(
    () => (visiblePrototypes.length > 0 ? visiblePrototypes : LAB_PROTOTYPES),
    [visiblePrototypes],
  );

  const currentIndex = useMemo(() => {
    const idx = activeList.findIndex((item) => item.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [activeList, selectedId]);

  const prototype = activeList[currentIndex] || LAB_PROTOTYPES[0];
  const question = questions[prototype.questionId];
  const wave = WAVE_CATALOG.find((w) => w.id === prototype.wave) || WAVE_CATALOG[0];

  const prevPrototypeIdRef = useRef(prototype.id);
  useEffect(() => {
    if (prevPrototypeIdRef.current !== prototype.id) {
      prevPrototypeIdRef.current = prototype.id;
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [prototype.id]);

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

  const stepQuestion = useCallback(
    (delta: -1 | 1) => {
      const next = activeList[currentIndex + delta];
      if (next) setSelectedId(next.id);
    },
    [activeList, currentIndex],
  );

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable ||
          Boolean(target.closest('[role="tablist"]')));
      if (typing || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
      if (event.key === "ArrowLeft" && currentIndex > 0) {
        event.preventDefault();
        stepQuestion(-1);
      } else if (event.key === "ArrowRight" && currentIndex < activeList.length - 1) {
        event.preventDefault();
        stepQuestion(1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [currentIndex, activeList.length, stepQuestion]);

  const currentCode = question
    ? `${question.year} ${question.paper} Q${question.qNo}`
    : prototype.questionId;

  return (
    <div className="lab-wide-page mx-auto w-full px-4 pt-4 pb-12 sm:px-6 lg:px-8">
      <TopAutoHideDrawer
        triggerTestId="lab-drawer-trigger"
        panelTestId="lab-drawer-panel"
        closeTestId="lab-drawer-close"
        closeLabel={zh ? "收合選題欄" : "Hide Selector"}
        ariaLabel={zh ? "選題與年份抽屜" : "Question & year selector drawer"}
        summary={`${currentCode} · ${zh ? `選題與年份 (${activeList.length})` : `Questions & Years (${activeList.length})`}`}
      >
        {({ close }) => (
          <div>
            <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                  {zh ? "互動精講選題" : "Guided Selector"}
                </p>
                <span className="hidden rounded-full border border-border bg-white px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground sm:inline">
                  {wave.title[locale]}
                </span>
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
                      "rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors",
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

            <div className="mt-2.5 max-h-[38vh] overflow-y-auto pr-0.5">
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {activeList.map((item) => {
                  const active = item.id === prototype.id;
                  const q = questions[item.questionId];
                  const code = q ? `${q.year} ${q.paper} Q${q.qNo}` : item.questionId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      title={item.title[locale].replace(/\$/g, "")}
                      onClick={() => {
                        setSelectedId(item.id);
                        close();
                      }}
                      className={cn(
                        "flex items-center justify-between gap-1.5 rounded-md border px-2.5 py-1.5 text-left text-xs transition-colors",
                        active
                          ? "border-[#111827] bg-[#111827] text-white"
                          : "border-border/80 bg-white text-foreground hover:border-[#111827]/50 hover:bg-muted/60",
                      )}
                    >
                      <span className="font-semibold tabular-nums whitespace-nowrap">{code}</span>
                      <span
                        className={cn(
                          "shrink-0 text-[10px]",
                          active ? "text-white/75" : "text-muted-foreground",
                        )}
                      >
                        {item.topicIds?.[0] || ""}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-2.5 truncate border-t border-border/60 pt-2 text-xs text-muted-foreground">
              <span className="mr-1.5 font-semibold text-foreground">{currentCode}</span>
              <RichMathText
                text={prototype.title[locale].replace(/^\d{4}\s+P[12]\s+Q\d+\s*·\s*/i, "")}
              />
            </p>
          </div>
        )}
      </TopAutoHideDrawer>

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

      <BottomAutoHideDrawer
        triggerTestId="lab-pager-trigger"
        panelTestId="lab-pager-panel"
        closeTestId="lab-pager-close"
        ariaLabel={zh ? "題目切換" : "Question pager"}
        closeAriaLabel={zh ? "收合分頁欄" : "Hide pager"}
        summary={`第 ${currentIndex + 1} / ${activeList.length} 題`}
      >
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
          <button
            type="button"
            className="rounded border px-2.5 py-1 hover:bg-muted disabled:opacity-40"
            disabled={currentIndex <= 0}
            onClick={() => stepQuestion(-1)}
          >
            ← 上一題 (Prev)
          </button>
          <span className="tabular-nums">
            第 {currentIndex + 1} / {activeList.length} 題
          </span>
          <button
            type="button"
            className="rounded border px-2.5 py-1 hover:bg-muted disabled:opacity-40"
            disabled={currentIndex >= activeList.length - 1}
            onClick={() => stepQuestion(1)}
          >
            下一題 (Next Question) →
          </button>
        </div>
      </BottomAutoHideDrawer>
    </div>
  );
}
