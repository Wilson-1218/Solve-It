"use client";

import { useMemo, useState } from "react";
import { BankQuestionCard } from "@/components/bank-question";
import { useLocale } from "@/components/locale-provider";
import { messages } from "@/lib/i18n/messages";
import type { BankQuestion } from "@/lib/bank/types";

const sections = ["all", "A(1)", "A(2)", "A", "B"] as const;

export function BankBlock({ questions }: { questions: BankQuestion[] }) {
  const { locale } = useLocale();
  const copy = messages.bank;
  const years = useMemo(() => [...new Set(questions.map((question) => question.year))].sort(), [questions]);
  const [paper, setPaper] = useState("all");
  const [year, setYear] = useState("all");
  const [section, setSection] = useState("all");
  const filtered = questions.filter((question) => {
    if (paper !== "all" && question.paper !== paper) return false;
    if (year !== "all" && String(question.year) !== year) return false;
    if (section !== "all" && question.section !== section) return false;
    return true;
  });
  if (!questions.length) return null;

  return (
    <section id="bank" className="mt-14 scroll-mt-24">
      <h2 className="font-heading text-3xl font-medium">{copy.title[locale]}</h2>
      <div className="mt-4 flex flex-wrap gap-3 text-sm">
        <label>
          {copy.paper[locale]}
          <select className="ml-2 border bg-transparent px-2 py-1" value={paper} onChange={(event) => setPaper(event.target.value)}>
            <option value="all">{copy.all[locale]}</option>
            <option value="P1">P1</option>
            <option value="P2">P2</option>
          </select>
        </label>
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
          {copy.section[locale]}
          <select className="ml-2 border bg-transparent px-2 py-1" value={section} onChange={(event) => setSection(event.target.value)}>
            {sections.map((value) => (
              <option key={value} value={value}>
                {value === "all" ? copy.all[locale] : value}
              </option>
            ))}
          </select>
        </label>
      </div>
      {filtered.length === 0 ? <p className="mt-4 text-muted-foreground">{copy.empty[locale]}</p> : null}
      <div className="mt-5 space-y-5">
        {filtered.map((question) => (
          <BankQuestionCard key={question.id} question={question} />
        ))}
      </div>
    </section>
  );
}
