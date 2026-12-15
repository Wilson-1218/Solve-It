"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Play } from "lucide-react";
import { BottomAutoHideDrawer, TopAutoHideDrawer } from "@/components/auto-hide-drawer";
import { BankQuestionCard } from "@/components/bank-question";
import { useLocale } from "@/components/locale-provider";
import { messages } from "@/lib/i18n/messages";
import type { BankQuestion } from "@/lib/bank/types";
import { hasGuidedSolution } from "@/lib/lab/prototypes";
import { hasMotionLesson } from "@/lib/motion/catalog";
import { cn } from "@/lib/utils";

const sections = [
  { id: "all", zh: "全部部別", en: "All sections" },
  { id: "A(1)", zh: "A(1)", en: "A(1)" },
  { id: "A(2)", zh: "A(2)", en: "A(2)" },
  { id: "B", zh: "B", en: "B" },
  { id: "MC-A", zh: "MC A", en: "MC A" },
  { id: "MC-B", zh: "MC B", en: "MC B" },
] as const;

const papers = [
  { id: "all", zh: "卷一＋卷二", en: "Paper 1+2" },
  { id: "P1", zh: "卷一 P1", en: "P1" },
  { id: "P2", zh: "卷二 P2", en: "P2" },
] as const;

function sectionMatches(question: BankQuestion, section: (typeof sections)[number]["id"]) {
  if (section === "all") return true;
  if (section === "MC-A") return question.paper === "P2" && question.section === "A";
  if (section === "MC-B") return question.paper === "P2" && question.section === "B";
  if (section === "B") return question.paper === "P1" && question.section === "B";
  return question.section === section;
}

export function BankBlock({
  questions,
  initialYear = "all",
  capsule = "topic",
  header,
  drawerTitle,
}: {
  questions: BankQuestion[];
  initialYear?: string;
  capsule?: "topic" | "paper";
  header?: ReactNode;
  drawerTitle?: string;
}) {
  const { locale } = useLocale();
  const zh = locale === "zh-HK";
  const copy = messages.bank;
  const years = useMemo(
    () => [...new Set(questions.map((question) => question.year))].sort(),
    [questions],
  );
  const motionCount = useMemo(
    () => questions.filter((question) => hasMotionLesson(question.id)).length,
    [questions],
  );
  const [paper, setPaper] = useState<(typeof papers)[number]["id"]>("all");
  const [section, setSection] = useState<(typeof sections)[number]["id"]>("all");
  const [year, setYear] = useState(initialYear);
  const [scope, setScope] = useState<"all" | "motion" | "refined">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [indexOpen, setIndexOpen] = useState(() => questions.length <= 120);
  const focusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (window.matchMedia("(max-width: 639px)").matches) setIndexOpen(false);
      const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      if (id) setSelectedId(id);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const filtered = useMemo(
    () =>
      questions.filter((question) => {
        if (year !== "all" && String(question.year) !== year) return false;
        if (paper !== "all" && question.paper !== paper) return false;
        if (!sectionMatches(question, section)) return false;
        if (scope === "motion" && !hasMotionLesson(question.id)) return false;
        if (scope === "refined" && !hasGuidedSolution(question.id)) return false;
        return true;
      }),
    [questions, year, paper, section, scope],
  );

  const currentIndex = Math.max(
    0,
    filtered.findIndex((question) => question.id === selectedId),
  );
  const current = filtered[currentIndex] || null;

  const choose = useCallback(
    (index: number) => {
      const next = filtered[index];
      if (!next) return;
      setSelectedId(next.id);
      const url = `${window.location.pathname}${window.location.search}#${next.id}`;
      window.history.replaceState(null, "", url);
      focusRef.current?.scrollIntoView({ block: "start" });
    },
    [filtered],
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
      event.preventDefault();
      const index = filtered.findIndex((question) => question.id === (current?.id || ""));
      if (event.key === "ArrowLeft" && index > 0) choose(index - 1);
      if (event.key === "ArrowRight" && index >= 0 && index < filtered.length - 1) {
        choose(index + 1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [filtered, current, choose]);

  if (!questions.length) return null;

  const currentCode = current ? `${current.year} ${current.paper} Q${current.qNo}` : "";
  const summaryPrefix = drawerTitle ? `${drawerTitle} · ` : "";
  const summaryCode = currentCode ? `${currentCode} · ` : "";
  const drawerSummary = `${summaryPrefix}${summaryCode}${
    zh
      ? `篩選與題號 (${filtered.length} / ${questions.length})`
      : `Filter & Index (${filtered.length} / ${questions.length})`
  }`;

  return (
    <section id="bank" className="scroll-mt-24">
      <TopAutoHideDrawer
        triggerTestId="bank-drawer-trigger"
        panelTestId="bank-drawer-panel"
        closeTestId="bank-drawer-close"
        closeLabel={zh ? "收合篩選與索引" : "Hide Filter & Index"}
        ariaLabel={zh ? "試題篩選與題號索引" : "Question filter and index"}
        summary={drawerSummary}
      >
        {({ close }) => (
          <div>
            {header ? <div className="mb-3 border-b border-border/60 pb-3">{header}</div> : null}

            <div className="flex flex-col gap-2 text-sm">
              <div className="flex flex-wrap gap-1.5">
                {papers.map((item) => (
                  <FilterChip
                    key={item.id}
                    active={paper === item.id}
                    onClick={() => {
                      setPaper(item.id);
                      setSelectedId(null);
                    }}
                  >
                    {locale === "zh-HK" ? item.zh : item.en}
                  </FilterChip>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {sections.map((item) => (
                  <FilterChip
                    key={item.id}
                    active={section === item.id}
                    onClick={() => {
                      setSection(item.id);
                      setSelectedId(null);
                    }}
                  >
                    {locale === "zh-HK" ? item.zh : item.en}
                  </FilterChip>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <label>
                  {copy.year[locale]}
                  <select
                    className="ml-2 border bg-transparent px-2 py-1"
                    value={year}
                    onChange={(event) => {
                      setYear(event.target.value);
                      setSelectedId(null);
                    }}
                  >
                    <option value="all">{copy.all[locale]}</option>
                    {Array.from({ length: 2026 - 2012 + 1 }, (_, index) => 2012 + index).map(
                      (value) => (
                        <option key={value} value={value} disabled={!years.includes(value)}>
                          {value}
                        </option>
                      ),
                    )}
                  </select>
                </label>
                <FilterChip
                  active={scope === "all"}
                  onClick={() => {
                    setScope("all");
                    setSelectedId(null);
                  }}
                >
                  {locale === "zh-HK" ? "全部" : "All"}
                </FilterChip>
                {motionCount > 0 ? (
                  <FilterChip
                    active={scope === "motion"}
                    testId="bank-filter-motion"
                    onClick={() => {
                      setScope("motion");
                      setSelectedId(null);
                    }}
                  >
                    <span className="inline-flex items-center gap-1">
                      <Play className="size-3 fill-current" aria-hidden="true" />
                      {locale === "zh-HK"
                        ? `有聲動畫 (${motionCount})`
                        : `Animated (${motionCount})`}
                    </span>
                  </FilterChip>
                ) : null}
                <FilterChip
                  active={scope === "refined"}
                  onClick={() => {
                    setScope("refined");
                    setSelectedId(null);
                  }}
                >
                  {locale === "zh-HK" ? "互動精講" : "Guided"}
                </FilterChip>
                <span className="text-muted-foreground">
                  {filtered.length} / {questions.length}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="mt-3 text-sm underline"
              onClick={() => setIndexOpen((open) => !open)}
            >
              {zh
                ? indexOpen
                  ? "收合題號索引"
                  : "展開題號索引"
                : indexOpen
                  ? "Hide question index"
                  : "Show question index"}
            </button>

            {indexOpen ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {filtered.map((question, index) => (
                  <button
                    key={question.id}
                    type="button"
                    className={cn(
                      "rounded-full border px-2 py-0.5 text-xs",
                      question.id === current?.id
                        ? "border-[#111827] bg-[#111827] text-white"
                        : "border-[#d1d5db] bg-white hover:bg-muted",
                    )}
                    onClick={() => {
                      choose(index);
                      close();
                    }}
                  >
                    {capsule === "paper"
                      ? `Q${question.qNo}`
                      : `${question.year} ${question.paper} Q${question.qNo}`}
                    {hasMotionLesson(question.id) ? (
                      <Play
                        className="ml-1 inline-block size-2.5 fill-amber-500 text-amber-500 align-middle"
                        aria-label={zh ? "有聲動畫" : "Animated lesson"}
                      />
                    ) : hasGuidedSolution(question.id) ? (
                      <span
                        className="ml-1 inline-block size-1.5 rounded-full bg-emerald-400 align-middle"
                        aria-label={zh ? "互動精講" : "Guided"}
                      />
                    ) : null}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        )}
      </TopAutoHideDrawer>

      {filtered.length === 0 ? (
        <p className="mt-4 text-muted-foreground">{copy.empty[locale]}</p>
      ) : null}

      {current ? (
        <div ref={focusRef} className="scroll-mt-24">
          <BankQuestionCard key={current.id} question={current} />
        </div>
      ) : null}

      {current ? (
        <BottomAutoHideDrawer
          triggerTestId="bank-pager-trigger"
          panelTestId="bank-pager-panel"
          closeTestId="bank-pager-close"
          ariaLabel={zh ? "題目切換" : "Question pager"}
          closeAriaLabel={zh ? "收合分頁欄" : "Hide pager"}
          summary={`第 ${currentIndex + 1} / ${filtered.length} 題`}
        >
          <QuestionPager
            index={currentIndex}
            total={filtered.length}
            onPrev={() => choose(currentIndex - 1)}
            onNext={() => choose(currentIndex + 1)}
          />
        </BottomAutoHideDrawer>
      ) : null}
    </section>
  );
}

function FilterChip({
  active,
  onClick,
  testId,
  children,
}: {
  active: boolean;
  onClick: () => void;
  testId?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      data-testid={testId}
      className={cn("border px-2 py-1 text-sm", active && "bg-[#111827] text-white")}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function QuestionPager({
  index,
  total,
  onPrev,
  onNext,
}: {
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
      <button
        type="button"
        className="rounded border px-2.5 py-1 hover:bg-muted disabled:opacity-40"
        disabled={index <= 0}
        onClick={onPrev}
      >
        ← 上一題 (Prev)
      </button>
      <span className="tabular-nums">
        第 {index + 1} / {total} 題
      </span>
      <button
        type="button"
        className="rounded border px-2.5 py-1 hover:bg-muted disabled:opacity-40"
        disabled={index >= total - 1}
        onClick={onNext}
      >
        下一題 (Next Question) →
      </button>
    </div>
  );
}
