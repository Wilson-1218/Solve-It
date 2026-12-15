"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Check,
  CheckCircle2,
  ClipboardCopy,
  Flag,
  Mic,
  Play,
  Trash2,
  X,
} from "lucide-react";
import {
  AUDIO_QA_TAGS,
  formatAudioQaBatchPrompt,
  type AudioQaEntry,
  type AudioQaTag,
} from "@/lib/motion/audio-qa-store";
import type { MotionLesson } from "@/lib/motion/types";
import { cn } from "@/lib/utils";

export type AudioQaFlagTarget = {
  lessonId: string;
  lessonCode: string;
  clipId: string;
  clipIndex: number; // 1-based
  clipTitle: string;
  cueId: string;
  cueIndex: number; // 1-based
  cueAt: number;
  globalTime: number;
  cueText: string;
  effectiveSpeech: string;
  hasCustomSpeech: boolean;
};

type AudioQaFlagModalProps = {
  target: AudioQaFlagTarget | null;
  onClose: () => void;
  onReplayCue: () => void;
  onSave: (
    payload: {
      tags: AudioQaTag[];
      badWord: string;
      addToLexicon: boolean;
      suggestedSpeech: string;
      note: string;
    },
    resumeAfterSave: boolean,
  ) => void;
};

export function AudioQaFlagModal({
  target,
  onClose,
  onReplayCue,
  onSave,
}: AudioQaFlagModalProps) {
  if (!target) return null;
  const formKey = `${target.lessonId}:${target.clipId}:${target.cueId}:${target.cueAt}`;
  return (
    <AudioQaFlagModalInner
      key={formKey}
      target={target}
      onClose={onClose}
      onReplayCue={onReplayCue}
      onSave={onSave}
    />
  );
}

function AudioQaFlagModalInner({
  target,
  onClose,
  onReplayCue,
  onSave,
}: Omit<AudioQaFlagModalProps, "target"> & { target: AudioQaFlagTarget }) {
  const [tags, setTags] = useState<AudioQaTag[]>(["字音讀歪"]);
  const [badWord, setBadWord] = useState("");
  const [addToLexicon, setAddToLexicon] = useState(false);
  const [suggestedSpeech, setSuggestedSpeech] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        onSave({ tags, badWord, addToLexicon, suggestedSpeech, note }, true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tags, badWord, addToLexicon, suggestedSpeech, note, onClose, onSave]);

  const toggleTag = (t: AudioQaTag) => {
    setTags((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));
  };

  return (
    <div
      data-testid="audio-qa-flag-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-amber-500/40 bg-slate-900 p-4 text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
              <Mic className="size-3.5" />
              標記粵語配音問題
            </div>
            <p className="mt-0.5 font-mono text-[11px] text-slate-400">
              {target.lessonCode} · Clip {target.clipIndex} ({target.clipId}) · Cue {target.cueId} @{" "}
              {target.cueAt.toFixed(1)}s
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              data-testid="audio-qa-modal-replay"
              onClick={onReplayCue}
              className="inline-flex items-center gap-1 rounded-lg border border-sky-400/40 bg-sky-500/15 px-2.5 py-1 text-[11px] font-semibold text-sky-200 hover:bg-sky-500/25"
            >
              <Play className="size-3 fill-current" />
              重聽此句
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="關閉"
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* Locked cue text & effective TTS speech */}
        <div className="mt-3 space-y-1.5 rounded-xl border border-slate-800 bg-slate-950/80 p-2.5 text-xs">
          <div>
            <span className="text-[10px] font-semibold text-slate-400">螢幕字幕：</span>
            <p className="mt-0.5 text-slate-100">{target.cueText}</p>
          </div>
          <div className="border-t border-slate-800/80 pt-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-semibold text-amber-300">
                實際 TTS 送讀稿{target.hasCustomSpeech ? "（自訂 speech）" : "（自動正規化）"}：
              </span>
              <button
                type="button"
                onClick={() => setSuggestedSpeech(target.effectiveSpeech)}
                className="text-[10px] font-medium text-sky-300 hover:underline"
              >
                帶入下方微調
              </button>
            </div>
            <p className="mt-0.5 font-mono text-[11.5px] text-amber-100/90">
              {target.effectiveSpeech}
            </p>
          </div>
        </div>

        {/* 1-Click Tags */}
        <div className="mt-3">
          <p className="mb-1.5 text-[11px] font-semibold text-slate-300">問題類型（可複選）</p>
          <div className="flex flex-wrap gap-1.5">
            {AUDIO_QA_TAGS.map((t) => {
              const active = tags.includes(t);
              return (
                <button
                  key={t}
                  type="button"
                  data-testid={`audio-qa-tag-${t}`}
                  onClick={() => toggleTag(t)}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-[11.5px] font-semibold transition-colors",
                    active
                      ? "border-amber-400 bg-amber-500/25 text-amber-100"
                      : "border-slate-700 bg-slate-800/70 text-slate-300 hover:border-slate-500 hover:text-white",
                  )}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mispronounced word + Lexicon checkbox */}
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-semibold text-slate-300">
              發音怪嘅字／詞（選填）
            </label>
            <input
              type="text"
              data-testid="audio-qa-bad-word"
              value={badWord}
              onChange={(e) => setBadWord(e.target.value)}
              placeholder="例如：重疊、啱、角ACD"
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>
          <div className="flex items-end pb-1">
            <label className="inline-flex cursor-pointer items-center gap-2 text-[11.5px] text-slate-200">
              <input
                type="checkbox"
                data-testid="audio-qa-add-lexicon"
                checked={addToLexicon}
                onChange={(e) => setAddToLexicon(e.target.checked)}
                className="size-3.5 rounded border-slate-600 accent-amber-400"
              />
              加入全站避用字庫／讀音字典
            </label>
          </div>
        </div>

        {/* Suggested speech */}
        <div className="mt-2.5">
          <label className="block text-[11px] font-semibold text-slate-300">
            建議改讀稿（speech，選填）
          </label>
          <textarea
            rows={2}
            data-testid="audio-qa-suggested-speech"
            value={suggestedSpeech}
            onChange={(e) => setSuggestedSpeech(e.target.value)}
            placeholder="直接寫你希望老師點讀，例如加逗號停頓或換粵語詞..."
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
          />
        </div>

        {/* Extra note */}
        <div className="mt-2">
          <label className="block text-[11px] font-semibold text-slate-300">補充備註（選填）</label>
          <input
            type="text"
            data-testid="audio-qa-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="例如：尾字吞音、語速太急、呢句太書面語..."
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
          />
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-800 pt-3">
          <span className="text-[10.5px] text-slate-500">快捷鍵：⌘/Ctrl+Enter 儲存續播 · Esc 取消</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSave({ tags, badWord, addToLexicon, suggestedSpeech, note }, false)}
              className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700"
            >
              僅儲存
            </button>
            <button
              type="button"
              data-testid="audio-qa-save-resume"
              onClick={() => onSave({ tags, badWord, addToLexicon, suggestedSpeech, note }, true)}
              className="rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-300"
            >
              儲存並繼續播
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

type AudioQaQueueDrawerProps = {
  open: boolean;
  onClose: () => void;
  lessons: readonly MotionLesson[];
  currentLessonId: string;
  entries: readonly AudioQaEntry[];
  reviewedMap: Record<string, boolean>;
  onDeleteEntry: (id: string) => void;
  onClearEntries: () => void;
  onToggleReviewed: (lessonId: string) => void;
  onJumpToLesson: (lessonId: string, seekGlobalTime?: number) => void;
};

export function AudioQaQueueDrawer({
  open,
  onClose,
  lessons,
  currentLessonId,
  entries,
  reviewedMap,
  onDeleteEntry,
  onClearEntries,
  onToggleReviewed,
  onJumpToLesson,
}: AudioQaQueueDrawerProps) {
  const [tab, setTab] = useState<"entries" | "progress">("entries");
  const [copied, setCopied] = useState(false);

  const reviewedCount = useMemo(
    () => lessons.filter((l) => reviewedMap[l.id]).length,
    [lessons, reviewedMap],
  );

  const entryCountByLesson = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of entries) {
      map.set(e.lessonId, (map.get(e.lessonId) ?? 0) + 1);
    }
    return map;
  }, [entries]);

  const markdown = useMemo(
    () =>
      formatAudioQaBatchPrompt(
        entries,
        reviewedMap,
        lessons.length,
        lessons.map((l) => l.id),
      ),
    [entries, reviewedMap, lessons],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback textarea copy
      const ta = document.createElement("textarea");
      ta.value = markdown;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      data-testid="audio-qa-queue-drawer"
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col border-l border-amber-500/35 bg-slate-900 text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
          <div>
            <h2 className="flex items-center gap-2 text-sm font-bold text-amber-300">
              <Mic className="size-4" />
              粵語配音檢修清單
            </h2>
            <p className="mt-0.5 text-[11px] text-slate-400">
              已審核 {reviewedCount} / {lessons.length} 題 · 已標記 {entries.length} 處配音問題
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉清單"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2">
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setTab("entries")}
              className={cn(
                "rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors",
                tab === "entries"
                  ? "bg-amber-400 text-slate-950"
                  : "bg-slate-800 text-slate-300 hover:text-white",
              )}
            >
              問題標記 ({entries.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("progress")}
              className={cn(
                "rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors",
                tab === "progress"
                  ? "bg-amber-400 text-slate-950"
                  : "bg-slate-800 text-slate-300 hover:text-white",
              )}
            >
              全部題目審核進度 ({reviewedCount}/{lessons.length})
            </button>
          </div>

          {tab === "entries" && entries.length > 0 ? (
            <button
              type="button"
              onClick={onClearEntries}
              className="text-[11px] text-rose-400 hover:text-rose-300 hover:underline"
            >
              清空全部標記
            </button>
          ) : null}
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 overflow-y-auto p-4">
          {tab === "entries" ? (
            entries.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-700 p-6 text-center text-xs text-slate-400">
                未有任何配音問題標記。播放時聽到發音奇怪，直接按鍵盤{" "}
                <kbd className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-amber-300">M</kbd>{" "}
                即可一鍵標記當前句子。
              </div>
            ) : (
              <div className="space-y-2.5">
                {entries.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-xl border border-slate-800 bg-slate-950/75 p-3 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onJumpToLesson(entry.lessonId, entry.globalTime);
                          onClose();
                        }}
                        className="text-left hover:underline"
                      >
                        <span className="font-bold text-amber-300">{entry.lessonCode}</span>
                        <span className="ml-1.5 font-mono text-[11px] text-slate-400">
                          Clip {entry.clipIndex} ({entry.clipId}) · {entry.cueId} @{entry.cueAt.toFixed(1)}s
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteEntry(entry.id)}
                        aria-label="刪除此標記"
                        className="rounded p-1 text-slate-500 hover:bg-slate-800 hover:text-rose-400"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>

                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {entry.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[10.5px] font-semibold text-amber-200"
                        >
                          {t}
                        </span>
                      ))}
                      {entry.badWord ? (
                        <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-[10.5px] font-semibold text-rose-200">
                          壞字：{entry.badWord}
                          {entry.addToLexicon ? "（入字庫）" : ""}
                        </span>
                      ) : null}
                    </div>

                    <p className="mt-1.5 text-slate-300">{entry.cueText}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                      TTS: {entry.effectiveSpeech}
                    </p>
                    {entry.suggestedSpeech ? (
                      <p className="mt-1 text-emerald-300">建議：{entry.suggestedSpeech}</p>
                    ) : null}
                    {entry.note ? <p className="mt-0.5 text-sky-300">備註：{entry.note}</p> : null}
                  </div>
                ))}

                {/* Live Markdown preview */}
                <details className="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
                  <summary className="cursor-pointer text-[11px] font-semibold text-slate-400">
                    預覽將匯出的 Markdown 批次修音清單
                  </summary>
                  <pre className="mt-2 max-h-56 overflow-auto whitespace-pre-wrap font-mono text-[11px] text-slate-300">
                    {markdown}
                  </pre>
                </details>
              </div>
            )
          ) : (
            <div className="space-y-1.5">
              {lessons.map((l) => {
                const done = Boolean(reviewedMap[l.id]);
                const flagCount = entryCountByLesson.get(l.id) ?? 0;
                const isCurrent = l.id === currentLessonId;
                return (
                  <div
                    key={l.id}
                    className={cn(
                      "flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs",
                      isCurrent
                        ? "border-amber-400/60 bg-amber-500/10"
                        : "border-slate-800 bg-slate-950/60",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onJumpToLesson(l.id);
                        onClose();
                      }}
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white">{l.code}</span>
                        {flagCount > 0 ? (
                          <span className="inline-flex items-center gap-0.5 rounded-full bg-rose-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-rose-300">
                            <Flag className="size-2.5" />
                            {flagCount}
                          </span>
                        ) : null}
                      </div>
                      <p className="truncate text-[11px] text-slate-400">{l.title}</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleReviewed(l.id)}
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold transition-colors",
                        done
                          ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
                          : "border-slate-700 bg-slate-800 text-slate-400 hover:text-white",
                      )}
                    >
                      <CheckCircle2 className="size-3.5" />
                      {done ? "已審" : "未審"}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Export Action */}
        <div className="border-t border-slate-800 bg-slate-950/90 p-3">
          <button
            type="button"
            data-testid="audio-qa-copy-markdown"
            onClick={handleCopy}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-300"
          >
            {copied ? (
              <>
                <Check className="size-4" />
                已複製 Markdown 批次修音清單！直接貼給我即可精準局部重配
              </>
            ) : (
              <>
                <ClipboardCopy className="size-4" />
                一鍵複製批次修音清單（Markdown · {entries.length} 處）
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
