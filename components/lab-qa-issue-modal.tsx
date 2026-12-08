"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Flag, X } from "lucide-react";
import { QA_ISSUE_TAGS, type QaIssueContext } from "@/lib/lab/qa-store";
import { cn } from "@/lib/utils";

const BACKWARD_TAB_CHOICES = [
  "① 審題線索",
  "② 從所求倒推",
  "③ 順向計算",
  "題幹或選項快核",
] as const;

const RATIO_AREA_TAB_CHOICES = [
  "① 建立比例尺",
  "② 面積傳遞推演",
  "題幹或選項快核",
] as const;

export function LabQaIssueModal({
  context,
  onClose,
  onSave,
}: {
  context: QaIssueContext;
  onClose: () => void;
  onSave: (payload: {
    tabLabel: string;
    stepLabel: string;
    tags: string[];
    originalContent: string;
    note: string;
  }) => void;
}) {
  const isRatioAreaTab =
    context.tabLabel === "① 建立比例尺" || context.tabLabel === "② 面積傳遞推演";
  const tabChoices = isRatioAreaTab ? RATIO_AREA_TAB_CHOICES : BACKWARD_TAB_CHOICES;
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [tabLabel, setTabLabel] = useState(context.tabLabel);
  const [note, setNote] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  function toggleTag(tag: string) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
    // Keep keyboard focus on the single-line note box so Enter always submits immediately
    inputRef.current?.focus();
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (selectedTags.length === 0 && !note.trim()) {
      inputRef.current?.focus();
      return;
    }
    onSave({
      tabLabel,
      stepLabel: context.stepLabel,
      tags: selectedTags,
      originalContent: context.originalContent,
      note: note.trim(),
    });
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="QA 記一筆批註"
      data-testid="qa-issue-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-[1px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-xl border border-amber-300 bg-white p-4 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-2 border-b border-border/70 pb-2.5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded bg-rose-600 px-1.5 py-0.5 text-[11px] font-semibold text-white">
                <Flag className="size-3" aria-hidden="true" />
                記一筆
              </span>
              <span className="text-sm font-semibold text-foreground">
                {context.questionCode}
                {context.topicTag ? (
                  <span className="ml-1 text-xs font-normal text-muted-foreground">
                    ({context.topicTag})
                  </span>
                ) : null}
              </span>
              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-700">
                {context.stepLabel}
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-1">
              {tabChoices.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTabLabel(tab)}
                  className={cn(
                    "rounded border px-1.5 py-0.5 text-[11px] transition-colors",
                    tabLabel === tab
                      ? "border-[#111827] bg-[#111827] font-medium text-white"
                      : "border-border bg-white text-muted-foreground hover:bg-muted",
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉"
            className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        {context.originalContent ? (
          <div className="mt-2.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700">
            <span className="mr-1.5 font-semibold text-slate-500">卡片原內容：</span>
            <span className="break-words">{context.originalContent}</span>
          </div>
        ) : null}

        <div className="mt-3">
          <p className="mb-1.5 text-xs font-medium text-muted-foreground">
            快選問題分類（可多選）：
          </p>
          <div className="flex flex-wrap gap-1.5">
            {QA_ISSUE_TAGS.map((tag) => {
              const active = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  data-testid={`qa-tag-${tag}`}
                  aria-pressed={active}
                  onClick={() => toggleTag(tag)}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                    active
                      ? "border-rose-600 bg-rose-600 text-white shadow-xs"
                      : "border-border bg-white text-foreground hover:border-rose-300 hover:bg-rose-50",
                  )}
                >
                  [{tag}]
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-3">
          <input
            ref={inputRef}
            type="text"
            data-testid="qa-issue-note-input"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="補充一句修改指示（選填，按 Enter 立即存檔）..."
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-foreground outline-none focus:border-[#111827] focus:ring-2 focus:ring-[#111827]/15"
          />
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>Enter 存檔 · Esc 取消</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded border border-border bg-white px-3 py-1.5 font-medium text-foreground hover:bg-muted"
            >
              取消
            </button>
            <button
              type="submit"
              data-testid="qa-issue-submit"
              disabled={selectedTags.length === 0 && !note.trim()}
              className="rounded bg-[#111827] px-3.5 py-1.5 font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-45"
            >
              存檔 (Enter)
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
