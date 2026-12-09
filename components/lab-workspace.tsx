"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
import { TopAutoHideDrawer } from "@/components/auto-hide-drawer";
import { GuidedQuestionView } from "@/components/guided-question-view";
import type { QaOffsetCommitPayload } from "@/components/lab-figure-canvas";
import { LabQaIssueModal } from "@/components/lab-qa-issue-modal";
import { LabQaWallModal } from "@/components/lab-qa-wall-modal";
import { useLocale } from "@/components/locale-provider";
import type { BankQuestion } from "@/lib/bank/types";
import { LAB_PROTOTYPES, WAVE_CATALOG, type WaveMeta } from "@/lib/lab/prototypes";
import type { LabPrototype } from "@/lib/lab/types";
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

export function LabWorkspace({
  questions,
  prototypes = LAB_PROTOTYPES,
  waveCatalog = WAVE_CATALOG,
  pageTitleZh = "互動精講 · 電影式大圖舞台｜Solve It",
  pageTitleEn = "Guided Cinema Lab｜Solve It",
  drawerTitleZh,
  drawerTitleEn,
  disableAutoTour = false,
}: {
  questions: Record<string, BankQuestion>;
  prototypes?: LabPrototype[];
  waveCatalog?: WaveMeta[];
  pageTitleZh?: string;
  pageTitleEn?: string;
  drawerTitleZh?: string;
  drawerTitleEn?: string;
  disableAutoTour?: boolean;
}) {
  const { locale } = useLocale();
  const zh = locale === "zh-HK";

  const prototypeIds = useMemo(() => prototypes.map((p) => p.questionId), [prototypes]);
  const [selectedId, setSelectedId] = useState<string>(prototypes[0]?.id || "");

  // Hidden QA Mode state (activated via ?qa=1 URL param or Alt/Ctrl+Shift+Q; invisible in normal UI)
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

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2800);
  }, []);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      if (params.get("qa") === "1") {
        setQaMode(true);
      }
      const qParam = params.get("q");
      if (qParam) {
        const match = prototypes.find(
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
  }, [prototypes]);

  useEffect(() => {
    if (!qaHydrated) return;
    saveQaEntries(qaEntries);
  }, [qaEntries, qaHydrated]);

  useEffect(() => {
    document.title = zh ? pageTitleZh : pageTitleEn;
  }, [zh, pageTitleZh, pageTitleEn]);

  const toggleQaMode = useCallback(() => {
    setQaMode((prev) => {
      const next = !prev;
      try {
        const url = new URL(window.location.href);
        if (next) url.searchParams.set("qa", "1");
        else url.searchParams.delete("qa");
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

  useEffect(() => {
    function onSecretQaToggle(event: KeyboardEvent) {
      if ((event.altKey || event.ctrlKey) && event.shiftKey && event.key.toLowerCase() === "q") {
        event.preventDefault();
        toggleQaMode();
      }
    }
    window.addEventListener("keydown", onSecretQaToggle);
    return () => window.removeEventListener("keydown", onSecretQaToggle);
  }, [toggleQaMode]);

  const currentIndex = useMemo(() => {
    const idx = prototypes.findIndex((item) => item.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [prototypes, selectedId]);

  const prototype = prototypes[currentIndex] || prototypes[0];
  const question = prototype?.inlineQuestion || questions[prototype?.questionId];

  const selectQuestion = useCallback((id: string) => {
    setSelectedId(id);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("q", id);
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore history errors
    }
  }, []);

  const handleNextQuestion = useCallback(() => {
    if (prototypes.length <= 1) return;
    const next = prototypes[(currentIndex + 1) % prototypes.length];
    selectQuestion(next.id);
  }, [prototypes, currentIndex, selectQuestion]);

  const currentQuestionQaOffsets = useMemo(
    () => getOffsetsForQuestion(qaEntries, prototype.questionId),
    [qaEntries, prototype.questionId],
  );

  const handleQaOffsetCommit = useCallback(
    (payload: QaOffsetCommitPayload) => {
      const qCode = question ? `${question.year} ${question.paper} Q${question.qNo}` : prototype.id;
      const topicTag = prototype.topicIds?.[0] || "";
      setQaEntries((prev) =>
        upsertQaOffset(prev, {
          questionId: prototype.questionId,
          questionCode: qCode,
          topicTag,
          tabLabel: "Cinema Stage",
          stepLabel: "SVG 標籤座標",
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
        `已記下座標微調：${payload.labelText} (dx: ${formatSignedDelta(payload.dx)}, dy: ${formatSignedDelta(payload.dy)})`,
      );
    },
    [question, prototype, showToast],
  );

  const handleCopyPrompt = useCallback(async () => {
    const prompt = formatQaBatchPrompt(qaEntries, prototypeIds);
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      // Fallback ignored
    }
    setCopiedPrompt(true);
    showToast(`已複製 ${qaEntries.length} 筆修正清單！`);
    window.setTimeout(() => setCopiedPrompt(false), 2200);
  }, [qaEntries, prototypeIds, showToast]);

  const headerPillLabel = question
    ? `${question.year} ${question.paper} Q${question.qNo} · ${prototype.badge[locale]} (${currentIndex + 1}/${prototypes.length})`
    : prototype.title[locale];

  const resolvedDrawerTitle = zh
    ? drawerTitleZh || `電影式互動精講（${prototypes.length} 題）`
    : drawerTitleEn || `Cinema Guided Lab (${prototypes.length})`;

  const resolvedQuestions = useMemo(() => {
    const merged: Record<string, BankQuestion> = { ...questions };
    for (const p of prototypes) {
      if (p.inlineQuestion) merged[p.questionId] = p.inlineQuestion;
    }
    return merged;
  }, [questions, prototypes]);

  return (
    <div className="lab-wide-page lab-cinema-shell mx-auto flex min-h-0 w-full flex-1 flex-col overflow-hidden px-2.5 py-1.5 sm:px-3">
      <TopAutoHideDrawer
        summary={headerPillLabel}
        closeLabel={zh ? "收合" : "Close"}
        ariaLabel={zh ? "選擇精講題目" : "Select guided question"}
        triggerTestId="lab-question-drawer-trigger"
      >
        {({ close }) => (
          <div className="space-y-3 p-1">
            <div className="flex items-center justify-between border-b border-border/70 pb-1.5 text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">{resolvedDrawerTitle}</span>
              <span>{zh ? "點選切換題目" : "Click to switch"}</span>
            </div>
            {waveCatalog.map((wave) => {
              const items = prototypes.filter((p) => p.wave === wave.id);
              if (items.length === 0) return null;
              return (
                <div key={wave.id} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 px-0.5">
                    <h3 className="text-xs font-bold text-slate-800">{wave.title[locale]}</h3>
                    <span className="text-[11px] text-slate-500">{wave.subtitle[locale]}</span>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => {
                      const globalIdx = prototypes.findIndex((p) => p.id === item.id);
                      const bankQ = resolvedQuestions[item.questionId];
                      const active = item.id === prototype.id;
                      const code = bankQ
                        ? `${bankQ.year} ${bankQ.paper} Q${bankQ.qNo}`
                        : item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          data-testid={`lab-q-pick-${item.id}`}
                          onClick={() => {
                            selectQuestion(item.id);
                            close();
                          }}
                          className={cn(
                            "flex flex-col gap-0.5 rounded-lg border px-3 py-2 text-left transition-all",
                            active
                              ? "border-[#111827] bg-[#111827] text-white"
                              : "border-border bg-white text-foreground hover:border-slate-400 hover:bg-slate-50",
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold">
                              {globalIdx + 1}. {code}
                            </span>
                            <span
                              className={cn(
                                "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                                active
                                  ? "bg-white/15 text-white"
                                  : item.strategy === "ratio-area"
                                    ? "bg-cyan-50 text-cyan-800"
                                    : "bg-indigo-50 text-indigo-800",
                              )}
                            >
                              {item.badge[locale]}
                            </span>
                          </div>
                          <p
                            className={cn(
                              "truncate text-[11.5px]",
                              active ? "text-slate-200" : "text-muted-foreground",
                            )}
                          >
                            {item.title[locale]}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </TopAutoHideDrawer>

      {/* Hidden QA Toolbar (only visible when ?qa=1 or Alt/Ctrl+Shift+Q) */}
      {qaMode ? (
        <div
          data-testid="qa-toolbar"
          className="mb-1.5 flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-300 bg-amber-50/90 px-3 py-1.5 text-xs"
        >
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 font-bold text-amber-950">
              <Wrench className="size-3.5" aria-hidden="true" />
              QA 驗收模式
            </span>
            <button
              type="button"
              onClick={() => setQaStressTest((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-semibold",
                qaStressTest
                  ? "border-amber-600 bg-amber-600 text-white"
                  : "border-amber-300 bg-white text-amber-900",
              )}
            >
              <Zap className="size-3" />
              全開壓力測試
            </button>
            <button
              type="button"
              onClick={() => setQaWallOpen(true)}
              className="inline-flex items-center gap-1 rounded border border-amber-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-amber-900 hover:bg-amber-100/70"
            >
              <Grid2x2 className="size-3" />
              總覽牆 ({prototypes.length})
            </button>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setQaListOpen((v) => !v)}
              className="inline-flex items-center gap-1 rounded border border-amber-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-amber-900"
            >
              <ListChecks className="size-3" />
              批註 ({qaEntries.length})
            </button>
            <button
              type="button"
              disabled={qaEntries.length === 0}
              onClick={handleCopyPrompt}
              className="inline-flex items-center gap-1 rounded bg-slate-900 px-2 py-0.5 text-[11px] font-semibold text-white disabled:opacity-40"
            >
              {copiedPrompt ? <Check className="size-3" /> : <ClipboardCopy className="size-3" />}
              複製修復清單
            </button>
            {qaEntries.length > 0 ? (
              <button
                type="button"
                onClick={() => {
                  if (!confirmClear) {
                    setConfirmClear(true);
                  } else {
                    setQaEntries([]);
                    setConfirmClear(false);
                  }
                }}
                className="inline-flex items-center gap-1 rounded border border-rose-300 bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700"
              >
                <Trash2 className="size-3" />
                {confirmClear ? "確認清空?" : "清空"}
              </button>
            ) : null}
            <button
              type="button"
              data-testid="qa-mode-exit"
              onClick={toggleQaMode}
              className="inline-flex items-center gap-0.5 rounded border border-amber-400 bg-white px-2 py-0.5 text-[11px] font-semibold text-amber-950 hover:bg-amber-100"
            >
              <X className="size-3" />
              退出
            </button>
          </div>
        </div>
      ) : null}

      {qaMode && qaListOpen ? (
        <div className="mb-1.5 max-h-36 shrink-0 overflow-y-auto rounded-lg border border-amber-200 bg-white p-2 text-xs">
          {qaEntries.length === 0 ? (
            <p className="text-muted-foreground">尚無批註記錄。</p>
          ) : (
            <ul className="space-y-1">
              {qaEntries.map((entry) => (
                <li key={entry.id} className="flex items-center justify-between gap-2">
                  <span className="truncate">
                    <strong>{entry.questionCode}</strong> · {entry.stepLabel} —{" "}
                    {entry.kind === "offset"
                      ? `${entry.elementDesc} (dx:${formatSignedDelta(entry.dx)}, dy:${formatSignedDelta(entry.dy)})`
                      : `${entry.tags.join(", ")} ${entry.note}`}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQaEntries((prev) => removeQaEntry(prev, entry.id))}
                    className="text-rose-600 hover:underline"
                  >
                    刪除
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}

      {question ? (
        <GuidedQuestionView
          key={prototype.id}
          prototype={prototype}
          question={question}
          onNextQuestion={prototypes.length > 1 ? handleNextQuestion : undefined}
          disableAutoTour={disableAutoTour}
          qaMode={qaMode}
          qaStressTest={qaStressTest}
          qaOffsets={qaMode ? currentQuestionQaOffsets : undefined}
          onQaOffsetCommit={qaMode ? handleQaOffsetCommit : undefined}
          onOpenQaLogger={qaMode ? (ctx) => setQaLoggerCtx(ctx) : undefined}
        />
      ) : null}

      {qaLoggerCtx ? (
        <LabQaIssueModal
          context={qaLoggerCtx}
          onClose={() => setQaLoggerCtx(null)}
          onSave={({ tabLabel, stepLabel, tags, originalContent, note }) => {
            setQaEntries((prev) =>
              addQaIssue(prev, {
                questionId: qaLoggerCtx.questionId,
                questionCode: qaLoggerCtx.questionCode,
                topicTag: qaLoggerCtx.topicTag,
                tabLabel,
                stepLabel,
                originalContent,
                tags,
                note,
              }),
            );
            setQaLoggerCtx(null);
            showToast("已新增一筆 QA 問題記錄");
          }}
        />
      ) : null}

      <LabQaWallModal
        open={qaMode && qaWallOpen}
        prototypes={prototypes}
        questions={resolvedQuestions}
        currentId={prototype.id}
        qaEntries={qaEntries}
        onSelectQuestion={(id) => selectQuestion(id)}
        onClose={() => setQaWallOpen(false)}
      />

      {toastMsg ? (
        <div className="pointer-events-none fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white shadow-lg">
          {toastMsg}
        </div>
      ) : null}
    </div>
  );
}
