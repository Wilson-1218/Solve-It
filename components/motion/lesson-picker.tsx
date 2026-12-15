"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, Clock, Film, Search, SlidersHorizontal, X } from "lucide-react";
import {
  extractPickerFacets,
  filterAndGroupLessons,
  formatDurationCompact,
  parseLessonMeta,
  type LessonSectionKey,
} from "@/lib/motion/picker-meta";
import type { MotionLesson } from "@/lib/motion/types";
import { cn } from "@/lib/utils";

type LessonPickerProps = {
  lessons: readonly MotionLesson[];
  currentLesson: MotionLesson;
  onSelectLesson: (lessonId: string) => void;
};

export function LessonPicker({
  lessons,
  currentLesson,
  onSelectLesson,
}: LessonPickerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [section, setSection] = useState<"all" | LessonSectionKey>("all");
  const [tag, setTag] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const metas = useMemo(() => lessons.map((l) => parseLessonMeta(l)), [lessons]);
  const currentMeta = useMemo(
    () => metas.find((m) => m.id === currentLesson.id) ?? parseLessonMeta(currentLesson),
    [metas, currentLesson],
  );
  const facets = useMemo(() => extractPickerFacets(metas), [metas]);

  const groups = useMemo(
    () => filterAndGroupLessons(metas, { query, category, section, tag }),
    [metas, query, category, section, tag],
  );

  const totalMatched = useMemo(
    () => groups.reduce((acc, g) => acc + g.items.length, 0),
    [groups],
  );

  const hasActiveFilter = Boolean(
    query.trim() || category !== "all" || section !== "all" || tag !== null,
  );

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => searchInputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleSelect = (lessonId: string) => {
    setOpen(false);
    if (lessonId !== currentLesson.id) {
      onSelectLesson(lessonId);
    }
  };

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
    setSection("all");
    setTag(null);
  };

  return (
    <>
      <button
        type="button"
        data-testid="play-lesson-select"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="group flex min-w-0 max-w-full items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/95 px-2.5 py-1 text-left text-xs font-bold text-white transition-colors hover:border-amber-400/70 hover:bg-slate-800 focus:border-amber-400 focus:outline-none sm:max-w-[340px]"
      >
        <span
          className={cn(
            "hidden shrink-0 rounded px-1.5 py-0.5 text-[10px] font-extrabold sm:inline-block",
            currentMeta.sectionKey === "P2-B"
              ? "bg-amber-400/15 text-amber-300"
              : currentMeta.sectionKey === "P1"
                ? "bg-emerald-400/15 text-emerald-300"
                : "bg-sky-400/15 text-sky-300",
          )}
        >
          {currentMeta.sectionKey === "P2-B"
            ? "乙部"
            : currentMeta.sectionKey === "P1"
              ? "卷一"
              : "甲部"}
        </span>
        <span className="truncate">
          {currentMeta.code}
          <span className="hidden text-slate-300 sm:inline"> · {currentMeta.subtitle}</span>
        </span>
        <span className="ml-auto flex shrink-0 items-center gap-1 text-[10.5px] font-semibold text-slate-400 group-hover:text-amber-300">
          <span className="hidden md:inline">{lessons.length}題</span>
          <ChevronDown className="size-3.5" />
        </span>
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="選擇微電影講解題目"
          data-testid="lesson-picker-modal"
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-xs sm:items-start sm:p-4 sm:pt-14"
          onClick={() => setOpen(false)}
        >
          <div
            className="flex max-h-[85dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-slate-700/90 bg-slate-900 text-slate-100 shadow-2xl sm:max-h-[80dvh] sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header + Search Input */}
            <div className="shrink-0 space-y-2.5 border-b border-slate-800 bg-slate-950/75 p-3 sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Film className="size-4 text-amber-400" />
                  <h3 className="text-sm font-bold text-white">
                    微電影選題庫
                  </h3>
                  <span className="rounded-full bg-amber-400/15 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                    {totalMatched} / {lessons.length} 題
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/lab?q=${currentLesson.questionId}`}
                    onClick={() => setOpen(false)}
                    className="rounded-lg border border-slate-700 bg-slate-800 px-2 py-1 text-[11px] font-semibold text-slate-300 hover:bg-slate-700 hover:text-white lg:hidden"
                  >
                    圖文精講
                  </Link>
                  <button
                    type="button"
                    data-testid="lesson-picker-close"
                    onClick={() => setOpen(false)}
                    aria-label="關閉選題庫"
                    className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </div>

              {/* Search Bar */}
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  data-testid="lesson-picker-search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && groups[0]?.items[0]) {
                      e.preventDefault();
                      handleSelect(groups[0].items[0].id);
                    }
                  }}
                  placeholder="搜尋年份、題號或考點（例如：2014、Q38、切線、半圓、內心）"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 py-2 pr-8 pl-9 text-xs text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none sm:text-sm"
                />
                {query ? (
                  <button
                    type="button"
                    aria-label="清除搜尋"
                    onClick={() => setQuery("")}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-white"
                  >
                    <X className="size-3.5" />
                  </button>
                ) : null}
              </div>

              {/* Filter Facets: Categories + Sections + Tags */}
              <div className="space-y-1.5">
                {/* Row 1: Topic Category + Exam Section */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {facets.categories.length > 1 ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setCategory("all")}
                        className={cn(
                          "rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors",
                          category === "all"
                            ? "bg-amber-400 text-slate-950"
                            : "bg-slate-800 text-slate-300 hover:bg-slate-700",
                        )}
                      >
                        全部課題 ({lessons.length})
                      </button>
                      {facets.categories.map((cat) => (
                        <button
                          key={cat.name}
                          type="button"
                          onClick={() => setCategory(cat.name)}
                          className={cn(
                            "rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors",
                            category === cat.name
                              ? "bg-amber-400 text-slate-950"
                              : "bg-slate-800 text-slate-300 hover:bg-slate-700",
                          )}
                        >
                          {cat.name} ({cat.count})
                        </button>
                      ))}
                      <span className="mx-0.5 h-3.5 w-px bg-slate-700" />
                    </>
                  ) : null}

                  <button
                    type="button"
                    data-testid="lesson-filter-section-all"
                    onClick={() => setSection("all")}
                    className={cn(
                      "rounded-lg border px-2 py-0.5 text-[11px] font-semibold transition-colors",
                      section === "all"
                        ? "border-amber-400/70 bg-amber-400/15 text-amber-200"
                        : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-600 hover:text-slate-200",
                    )}
                  >
                    全部部別 ({lessons.length})
                  </button>
                  {facets.sections.map((sec) => (
                    <button
                      key={sec.key}
                      type="button"
                      data-testid={`lesson-filter-section-${sec.key}`}
                      onClick={() => setSection(section === sec.key ? "all" : sec.key)}
                      className={cn(
                        "rounded-lg border px-2 py-0.5 text-[11px] font-semibold transition-colors",
                        section === sec.key
                          ? sec.key === "P2-B"
                            ? "border-amber-400 bg-amber-400/20 text-amber-200"
                            : "border-sky-400 bg-sky-400/20 text-sky-200"
                          : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-600 hover:text-slate-200",
                      )}
                    >
                      {sec.short} ({sec.count})
                    </button>
                  ))}

                  {hasActiveFilter ? (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="ml-auto text-[11px] font-medium text-amber-300 underline-offset-2 hover:underline"
                    >
                      重設篩選
                    </button>
                  ) : null}
                </div>

                {/* Row 2: Quick Concept Tag Chips */}
                {facets.tags.length > 0 ? (
                  <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
                    <SlidersHorizontal className="mr-0.5 size-3 shrink-0 text-slate-500" />
                    {facets.tags.map((item) => {
                      const active = tag === item.name;
                      return (
                        <button
                          key={item.name}
                          type="button"
                          data-testid={`lesson-filter-tag-${item.name}`}
                          onClick={() => setTag(active ? null : item.name)}
                          className={cn(
                            "shrink-0 rounded-full border px-2 py-0.5 text-[10.5px] font-medium transition-colors",
                            active
                              ? "border-purple-400 bg-purple-500/25 text-purple-100"
                              : "border-slate-800 bg-slate-900/90 text-slate-400 hover:border-slate-600 hover:text-slate-200",
                          )}
                        >
                          #{item.name}
                          <span className="ml-1 text-[10px] opacity-70">{item.count}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            </div>

            {/* Grouped Lesson List */}
            <div className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
              {groups.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
                  <p className="text-sm font-semibold text-slate-300">找不到符合條件的題目</p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="rounded-lg bg-amber-400 px-3 py-1 text-xs font-bold text-slate-950 hover:bg-amber-300"
                  >
                    顯示全部 {lessons.length} 題
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {groups.map((group) => (
                    <div key={group.key} className="space-y-1.5">
                      <div className="flex items-center justify-between px-1">
                        <h4 className="flex items-center gap-2 text-[11px] font-bold tracking-wide text-slate-400 uppercase">
                          <span
                            className={cn(
                              "inline-block size-2 rounded-full",
                              group.sectionKey === "P2-B"
                                ? "bg-amber-400"
                                : group.sectionKey === "P1"
                                  ? "bg-emerald-400"
                                  : "bg-sky-400",
                            )}
                          />
                          {group.label}
                        </h4>
                        <span className="text-[11px] text-slate-500">
                          {group.items.length} 題 · 按年份新至舊
                        </span>
                      </div>
                      <div className="grid gap-1.5 sm:grid-cols-2">
                        {group.items.map((item) => {
                          const isCurrent = item.id === currentLesson.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              data-testid={`lesson-option-${item.id}`}
                              onClick={() => handleSelect(item.id)}
                              className={cn(
                                "group flex flex-col gap-1 rounded-xl border px-3 py-2 text-left transition-all",
                                isCurrent
                                  ? "border-amber-400/80 bg-amber-400/12 ring-1 ring-amber-400/30"
                                  : "border-slate-800 bg-slate-950/60 hover:border-slate-600 hover:bg-slate-800/80",
                              )}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={cn(
                                    "font-mono text-xs font-extrabold",
                                    isCurrent ? "text-amber-300" : "text-white group-hover:text-amber-200",
                                  )}
                                >
                                  {item.code}
                                </span>
                                <div className="flex items-center gap-1.5 text-[10.5px] text-slate-400">
                                  <span className="inline-flex items-center gap-0.5 font-mono">
                                    <Clock className="size-2.5" />
                                    {formatDurationCompact(item.totalDuration)}
                                  </span>
                                  {isCurrent ? (
                                    <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-400 px-1.5 py-0.5 text-[10px] font-extrabold text-slate-950">
                                      <Check className="size-2.5" />
                                      播放中
                                    </span>
                                  ) : null}
                                </div>
                              </div>
                              <p className="line-clamp-1 text-xs text-slate-300">
                                {item.subtitle}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
