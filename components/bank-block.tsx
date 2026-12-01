"use client";

import { useEffect, useMemo, useState } from "react";
import { BankQuestionCard } from "@/components/bank-question";
import { useLocale } from "@/components/locale-provider";
import { allTopics } from "@/lib/catalogue";
import { messages } from "@/lib/i18n/messages";
import type { BankQuestion } from "@/lib/bank/types";
import { mergeApproved } from "@/lib/solution/merge.mjs";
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
  { id: "all", zh: "卷一＋卷二", en: "Paper 1 + 2" },
  { id: "P1", zh: "卷一", en: "Paper 1" },
  { id: "P2", zh: "卷二", en: "Paper 2" },
] as const;

function sectionMatches(question: BankQuestion, section: (typeof sections)[number]["id"]) {
  if (section === "all") return true;
  if (section === "MC-A") return question.paper === "P2" && question.section === "A";
  if (section === "MC-B") return question.paper === "P2" && question.section === "B";
  if (section === "B") return question.paper === "P1" && question.section === "B";
  return question.section === section;
}

export function BankBlock({ questions, initialYear = "all" }: { questions: BankQuestion[]; initialYear?: string }) {
  const { locale } = useLocale();
  const copy = messages.bank;
  const years = useMemo(() => [...new Set(questions.map((question) => question.year))].sort(), [questions]);
  const topicIds = useMemo(() => {
    const ids = new Set<string>();
    for (const question of questions) {
      if (question.topics?.primaryTopic) ids.add(question.topics.primaryTopic);
      for (const id of question.topics?.topicIds || []) ids.add(id);
    }
    return [...ids].sort();
  }, [questions]);
  const [approved, setApproved] = useState<BankQuestion[]>([]);
  useEffect(() => {
    let live = true;
    fetch("/api/approved")
      .then((response) => response.json())
      .then((body) => {
        if (live) setApproved(body.questions || []);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  const source = useMemo(
    () => (approved.length ? (mergeApproved(questions, approved) as BankQuestion[]) : questions),
    [questions, approved],
  );
  const [paper, setPaper] = useState<(typeof papers)[number]["id"]>("all");
  const [section, setSection] = useState<(typeof sections)[number]["id"]>("all");
  const [year, setYear] = useState(initialYear);
  const [topic, setTopic] = useState("all");
  const [scope, setScope] = useState<"all" | "refined">("all");
  const filtered = source.filter((question) => {
    if (year !== "all" && String(question.year) !== year) return false;
    if (paper !== "all" && question.paper !== paper) return false;
    if (!sectionMatches(question, section)) return false;
    if (topic !== "all" && question.topics?.primaryTopic !== topic && !question.topics?.topicIds?.includes(topic)) return false;
    if (scope === "refined" && !question.isRefined) return false;
    return true;
  });
  if (!questions.length) return null;
  const topicName = (id: string) => allTopics.find((item) => item.id === id)?.name[locale] || id;

  return (
    <section id="bank" className="mt-8 scroll-mt-24">
      <h2 className="font-heading text-3xl font-medium">{copy.title[locale]}</h2>
      <div className="mt-4 flex flex-col gap-3 text-sm">
        <div className="flex flex-wrap gap-2">
          {papers.map((item) => (
            <button
              key={item.id}
              type="button"
              className={cn("border px-2 py-1", paper === item.id && "bg-[#111827] text-white")}
              onClick={() => setPaper(item.id)}
            >
              {locale === "zh-HK" ? item.zh : item.en}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {sections.map((item) => (
            <button
              key={item.id}
              type="button"
              className={cn("border px-2 py-1", section === item.id && "bg-[#111827] text-white")}
              onClick={() => setSection(item.id)}
            >
              {locale === "zh-HK" ? item.zh : item.en}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label>
            {copy.year[locale]}
            <select className="ml-2 border bg-transparent px-2 py-1" value={year} onChange={(event) => setYear(event.target.value)}>
              <option value="all">{copy.all[locale]}</option>
              {Array.from({ length: 2026 - 2012 + 1 }, (_, index) => 2012 + index).map((value) => (
                <option key={value} value={value} disabled={!years.includes(value)}>
                  {value}
                </option>
              ))}
            </select>
          </label>
          <label>
            {locale === "zh-HK" ? "課題" : "Topic"}
            <select className="ml-2 max-w-56 border bg-transparent px-2 py-1" value={topic} onChange={(event) => setTopic(event.target.value)}>
              <option value="all">{copy.all[locale]}</option>
              {topicIds.map((id) => (
                <option key={id} value={id}>
                  {id} {topicName(id)}
                </option>
              ))}
            </select>
          </label>
          <div className="flex gap-2">
            <button type="button" className={cn("border px-2 py-1", scope === "all" && "bg-[#111827] text-white")} onClick={() => setScope("all")}>
              {locale === "zh-HK" ? "全部 961" : "All 961"}
            </button>
            <button type="button" className={cn("border px-2 py-1", scope === "refined" && "bg-[#111827] text-white")} onClick={() => setScope("refined")}>
              {locale === "zh-HK" ? "已精修" : "Refined"}
            </button>
          </div>
        </div>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        {filtered.length} / {questions.length}
      </p>
      {filtered.length === 0 ? <p className="mt-4 text-muted-foreground">{copy.empty[locale]}</p> : null}
      <div className="mt-5 space-y-5">
        {filtered.map((question) => (
          <BankQuestionCard key={question.id} question={question} />
        ))}
      </div>
    </section>
  );
}
