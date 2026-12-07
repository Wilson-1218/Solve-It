"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Check,
  ClipboardCopy,
  Grid2x2,
  ListChecks,
  Trash2,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { BottomAutoHideDrawer, TopAutoHideDrawer } from "@/components/auto-hide-drawer";
import { GuidedQuestionView } from "@/components/guided-question-view";
import type { QaOffsetCommitPayload } from "@/components/lab-figure-canvas";
import { LabQaIssueModal } from "@/components/lab-qa-issue-modal";
import { LabQaWallModal } from "@/components/lab-qa-wall-modal";
import { useLocale } from "@/components/locale-provider";
import { RichMathText } from "@/components/rich-math-text";
import type { BankQuestion } from "@/lib/bank/types";
import { LAB_PROTOTYPES, WAVE_CATALOG } from "@/lib/lab/prototypes";
import {
  addQaIssue,
  formatQaBatchPrompt,
  formatSignedDelta,
  getOffsetsForQuestion,
  loadQaEntries,
  removeQaEntry,
  saveQaEntries,
  upsertQaOffset,
  type QaEntry,
  type QaIssueContext,
} from "@/lib/lab/qa-store";
import { cn } from "@/lib/utils";

type YearFilter = "all" | number;

const ALL_PROTOTYPE_IDS = LAB_PROTOTYPES.map((p) => p.questionId);

export function LabWorkspace({
  questions,
}: {
  questions: Record<string, BankQuestion>;
}) {
  const { locale } = useLocale();
  const zh = locale === "zh-HK";

  const [yearFilter, setYearFilter] = useState<YearFilter>("all");
  const [selectedId, setSelectedId] = useState<string>(LAB_PROTOTYPES[0].id);

  // 🛠️ QA Mode state (synced with ?qa=1 URL param + localStorage ledger)
  const [qaMode, setQaMode] = useState(false);
  const [qaStressTest, setQaStressTest] = useState(true);
  const [qaEntries, setQaEntries] = useState<QaEntry[]>([]);
  const [qaHydrated, setQaHydrated] = useState(false);
  const [qaWallOpen, setQaWallOpen] = useState(false);
  const [qaListOpen, setQaListOpen] = useState(false);
  const [qaLoggerCtx, setQaLoggerCtx] = useState<QaIssueContext | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const [headerQaSlot, setHeaderQaSlot] = useState<HTMLElement | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2800);
  }, []);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      setHeaderQaSlot(document.getElementById("site-header-qa-slot"));
      const params = new URLSearchParams(window.location.search);
      if (params.get("qa") === "1") {
        setQaMode(true);
      }
      const qParam = params.get("q");
      if (qParam) {
        const match = LAB_PROTOTYPES.find(
          (item) => item.id === qParam || item.questionId === qParam,
        );
        if (match) setSelectedId(match.id);
      }
      setQaEntries(loadQaEntries());
      setQaHydrated(true);
    });
    return () => {
      window.cancelAnimationFrame(rafId);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!qaHydrated) return;
    saveQaEntries(qaEntries);
  }, [qaEntries, qaHydrated]);

  const toggleQaMode = useCallback(() => {
    setQaMode((prev) => {
      const next = !prev;
      try {
        const url = new URL(window.location.href);
        if (next) {
          url.searchParams.set("qa", "1");
        } else {
          url.searchParams.delete("qa");
        }
        window.history.replaceState({}, "", url.toString());
      } catch {
        // Ignore history errors
      }
      if (!next) {
        setQaWallOpen(false);
        setQaListOpen(false);
        setQaLoggerCtx(null);
        setConfirmClear(false);
      }
      return next;
    });
  }, []);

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
      if (qaLoggerCtx || qaWallOpen) return;
      const target = event.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable ||
          Boolean(target.closest('[role="tablist"]')) ||
          Boolean(target.closest('[role="dialog"]')));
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
  }, [currentIndex, activeList.length, stepQuestion, qaLoggerCtx, qaWallOpen]);

  const currentCode = question
    ? `${question.year} ${question.paper} Q${question.qNo}`
    : prototype.questionId;
  const currentTopicCode = prototype.topicIds?.[0] || "";

  const currentOffsets = useMemo(
    () => getOffsetsForQuestion(qaEntries, prototype.questionId),
    [qaEntries, prototype.questionId],
  );

  const handleQaOffsetCommit = useCallback(
    (payload: QaOffsetCommitPayload & { tabLabel: string; stepLabel: string }) => {
      setQaEntries((prev) =>
        upsertQaOffset(prev, {
          questionId: prototype.questionId,
          questionCode: currentCode,
          topicTag: currentTopicCode,
          tabLabel: payload.tabLabel,
          stepLabel: payload.stepLabel,
          elementKey: payload.elementKey,
          elementDesc: payload.elementDesc,
          labelText: payload.labelText,
          x0: payload.x0,
          y0: payload.y0,
          x1: payload.x1,
          y1: payload.y1,
          dx: payload.dx,
          dy: payload.dy,
        }),
      );
      showToast(
        `已記錄 [${currentCode}] 標籤「${payload.labelText}」偏移 (dx: ${formatSignedDelta(payload.dx)}, dy: ${formatSignedDelta(payload.dy)})`,
      );
    },
    [prototype.questionId, currentCode, currentTopicCode, showToast],
  );

  const handleSaveQaIssue = useCallback(
    (payload: {
      tabLabel: string;
      stepLabel: string;
      tags: string[];
      originalContent: string;
      note: string;
    }) => {
      if (!qaLoggerCtx) return;
      setQaEntries((prev) =>
        addQaIssue(prev, {
          questionId: qaLoggerCtx.questionId,
          questionCode: qaLoggerCtx.questionCode,
          topicTag: qaLoggerCtx.topicTag,
          tabLabel: payload.tabLabel,
          stepLabel: payload.stepLabel,
          tags: payload.tags,
          originalContent: payload.originalContent,
          note: payload.note,
        }),
      );
      setQaLoggerCtx(null);
      showToast(`已記一筆 [${qaLoggerCtx.questionCode}] ${payload.stepLabel}`);
    },
    [qaLoggerCtx, showToast],
  );

  const handleCopyPrompt = useCallback(async () => {
    const text = formatQaBatchPrompt(qaEntries, ALL_PROTOTYPE_IDS);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopiedPrompt(true);
    window.setTimeout(() => setCopiedPrompt(false), 1800);
    const qCount = new Set(qaEntries.map((e) => e.questionId)).size;
    showToast(`已複製批次修復 Prompt（共 ${qCount} 題 / ${qaEntries.length} 項）`);
  }, [qaEntries, showToast]);

  const handleClearAll = useCallback(() => {
    if (!confirmClear) {
      setConfirmClear(true);
      window.setTimeout(() => setConfirmClear(false), 4000);
      return;
    }
    setQaEntries([]);
    setConfirmClear(false);
    setQaListOpen(false);
    showToast("已清空全部 QA 待修紀錄");
  }, [confirmClear, showToast]);

  const qaEntryCountByQuestion = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of qaEntries) {
      map.set(e.questionId, (map.get(e.questionId) || 0) + 1);
    }
    return map;
  }, [qaEntries]);

  const navQaButton = (
    <button
      type="button"
      data-testid="qa-mode-toggle"
      aria-pressed={qaMode}
      onClick={toggleQaMode}
      className={cn(
        "inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border px-2 py-1 text-[11px] font-semibold transition-colors sm:px-2.5 sm:py-1.5 sm:text-xs",
        qaMode
          ? "border-amber-500 bg-amber-500 text-slate-950 shadow-xs hover:bg-amber-400"
          : "border-border bg-white text-muted-foreground hover:border-amber-400 hover:bg-amber-50 hover:text-amber-950",
      )}
      title="開啟或關閉 /lab QA 快速驗收模式（或使用網址 ?qa=1）"
    >
      <Wrench className="size-3.5" aria-hidden="true" />
      <span className="hidden sm:inline">QA 模式</span>
      <span className="sm:hidden">QA</span>
      {qaEntries.length > 0 ? (
        <span className="rounded-full bg-rose-600 px-1.5 py-0.2 text-[10px] font-bold text-white tabular-nums">
          {qaEntries.length}
        </span>
      ) : null}
    </button>
  );

  return (
    <div className="lab-wide-page mx-auto w-full px-4 pt-4 pb-12 sm:px-6 lg:px-8">
      {headerQaSlot ? createPortal(navQaButton, headerQaSlot) : null}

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
                  const qaCount = qaEntryCountByQuestion.get(item.questionId) || 0;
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
                          : qaCount > 0
                            ? "border-amber-400 bg-amber-50/40 text-foreground hover:bg-amber-50"
                            : "border-border/80 bg-white text-foreground hover:border-[#111827]/50 hover:bg-muted/60",
                      )}
                    >
                      <span className="font-semibold tabular-nums whitespace-nowrap">{code}</span>
                      <span className="flex shrink-0 items-center gap-1">
                        {qaCount > 0 ? (
                          <span className="rounded-full bg-rose-600 px-1 text-[9.5px] font-bold text-white tabular-nums">
                            {qaCount}
                          </span>
                        ) : null}
                        <span
                          className={cn(
                            "text-[10px]",
                            active ? "text-white/75" : "text-muted-foreground",
                          )}
                        >
                          {item.topicIds?.[0] || ""}
                        </span>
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

      {qaMode ? (
        <div
          data-testid="qa-toolbar"
          className="mb-2.5 flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-300 bg-amber-50/95 px-3 py-1.5 shadow-xs"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded bg-amber-500 px-2 py-0.5 text-[11px] font-bold text-slate-950">
              <Wrench className="size-3" aria-hidden="true" />
              QA 驗收模式
            </span>
            <button
              type="button"
              data-testid="qa-stress-toggle"
              aria-pressed={qaStressTest}
              onClick={() => setQaStressTest((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs font-semibold transition-colors",
                qaStressTest
                  ? "border-violet-700 bg-violet-700 text-white"
                  : "border-amber-300 bg-white text-slate-700 hover:bg-amber-100/60",
              )}
              title="換題時自動展開所有輔助線並訂選全部已算數值，方便一眼檢查重疊壓線"
            >
              <Zap className="size-3" aria-hidden="true" />
              預設全開壓力測試
            </button>
            <button
              type="button"
              data-testid="qa-wall-btn"
              onClick={() => setQaWallOpen(true)}
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-0.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
            >
              <Grid2x2 className="size-3" aria-hidden="true" />
              64 題總覽牆
            </button>
            <span className="hidden text-[11px] text-amber-900/80 xl:inline">
              ←→換題 · 1/2/3切Tab · ↑↓切步 · F記一筆 · 左圖標籤可直接拖曳
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {qaEntries.length > 0 ? (
              <button
                type="button"
                data-testid="qa-list-toggle"
                onClick={() => setQaListOpen((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs font-medium transition-colors",
                  qaListOpen
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100",
                )}
              >
                <ListChecks className="size-3" aria-hidden="true" />
                檢視 ({qaEntries.length})
              </button>
            ) : null}
            <button
              type="button"
              data-testid="qa-copy-prompt-btn"
              onClick={handleCopyPrompt}
              className={cn(
                "inline-flex items-center gap-1 rounded border px-2.5 py-0.5 text-xs font-semibold transition-colors",
                copiedPrompt
                  ? "border-emerald-700 bg-emerald-700 text-white"
                  : "border-[#111827] bg-[#111827] text-white hover:bg-slate-800",
              )}
            >
              {copiedPrompt ? (
                <Check className="size-3" aria-hidden="true" />
              ) : (
                <ClipboardCopy className="size-3" aria-hidden="true" />
              )}
              {copiedPrompt
                ? "已複製 Prompt！"
                : `複製待修 Prompt (${qaEntries.length})`}
            </button>
            <button
              type="button"
              data-testid="qa-clear-btn"
              disabled={qaEntries.length === 0}
              onClick={handleClearAll}
              className={cn(
                "inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                confirmClear
                  ? "border-rose-600 bg-rose-600 text-white"
                  : "border-rose-300 bg-white text-rose-700 hover:bg-rose-50",
              )}
            >
              <Trash2 className="size-3" aria-hidden="true" />
              {confirmClear ? `確定清空 (${qaEntries.length})？` : "清空紀錄"}
            </button>
          </div>
        </div>
      ) : null}

      {qaMode && qaListOpen && qaEntries.length > 0 ? (
        <div
          data-testid="qa-entries-drawer"
          className="mb-2.5 max-h-48 shrink-0 overflow-y-auto rounded-lg border border-slate-300 bg-white p-2.5 text-xs shadow-sm"
        >
          <div className="mb-1.5 flex items-center justify-between border-b border-border/60 pb-1">
            <span className="font-semibold text-foreground">
              已累積待修清單（共 {qaEntryCountByQuestion.size} 題 / {qaEntries.length} 項）
            </span>
            <button
              type="button"
              onClick={() => setQaListOpen(false)}
              className="rounded p-0.5 text-muted-foreground hover:bg-muted"
              aria-label="關閉清單"
            >
              <X className="size-3.5" />
            </button>
          </div>
          <ul className="space-y-1">
            {qaEntries.map((entry) => (
              <li
                key={entry.id}
                className="flex items-center justify-between gap-2 rounded border border-border/60 bg-slate-50/70 px-2 py-1"
              >
                <button
                  type="button"
                  onClick={() => {
                    const match = LAB_PROTOTYPES.find((p) => p.questionId === entry.questionId);
                    if (match) setSelectedId(match.id);
                  }}
                  className="min-w-0 flex-1 truncate text-left hover:underline"
                >
                  <span className="mr-1.5 font-bold text-slate-900">[{entry.questionCode}]</span>
                  <span
                    className={cn(
                      "mr-1.5 rounded px-1 py-0.5 text-[10px] font-semibold",
                      entry.kind === "offset"
                        ? "bg-amber-100 text-amber-900"
                        : "bg-rose-100 text-rose-800",
                    )}
                  >
                    {entry.kind === "offset" ? "座標" : "批註"}
                  </span>
                  {entry.kind === "offset" ? (
                    <span className="text-slate-700">
                      「{entry.labelText}」 dx:{formatSignedDelta(entry.dx)}, dy:
                      {formatSignedDelta(entry.dy)}
                    </span>
                  ) : (
                    <span className="text-slate-700">
                      {entry.tags.map((t) => `[${t}]`).join(" ")} {entry.note}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setQaEntries((prev) => removeQaEntry(prev, entry.id))}
                  className="shrink-0 rounded p-0.5 text-muted-foreground hover:bg-rose-100 hover:text-rose-700"
                  aria-label="刪除此筆紀錄"
                >
                  <X className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {question ? (
        <GuidedQuestionView
          key={prototype.id}
          prototype={prototype}
          question={question}
          showOfficialMarkingToggle
          qaMode={qaMode}
          qaStressTest={qaStressTest}
          qaOffsets={currentOffsets}
          onQaOffsetCommit={handleQaOffsetCommit}
          onOpenQaLogger={(ctx) => setQaLoggerCtx(ctx)}
        />
      ) : (
        <div className="py-12">
          <p className="text-muted-foreground">
            {zh ? "找不到對應題庫資料。" : "Question not found in bank."}
          </p>
        </div>
      )}

      {qaLoggerCtx ? (
        <LabQaIssueModal
          context={qaLoggerCtx}
          onClose={() => setQaLoggerCtx(null)}
          onSave={handleSaveQaIssue}
        />
      ) : null}

      {qaWallOpen ? (
        <LabQaWallModal
          prototypes={LAB_PROTOTYPES}
          questions={questions}
          currentId={prototype.id}
          qaEntries={qaEntries}
          onSelect={(id) => setSelectedId(id)}
          onClose={() => setQaWallOpen(false)}
        />
      ) : null}

      {toastMsg ? (
        <div
          role="status"
          data-testid="qa-toast"
          className="fixed right-4 bottom-14 z-50 rounded-lg border border-slate-700 bg-slate-900/95 px-3.5 py-2 text-xs font-medium text-white shadow-xl"
        >
          {toastMsg}
        </div>
      ) : null}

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
