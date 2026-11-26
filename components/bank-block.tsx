"use client";

import { useMemo, useState } from "react";
import { BankQuestionCard } from "@/components/bank-question";
import { useLocale } from "@/components/locale-provider";
import { messages } from "@/lib/i18n/messages";
import type { BankQuestion } from "@/lib/bank/types";
import { cn } from "@/lib/utils";

const chips = [
  { id: "all", zh: "全部", en: "All" },
  { id: "A", zh: "Section A（基礎保底）", en: "Section A" },
  { id: "B", zh: "Section B（進階衝星）", en: "Section B" },
  { id: "P1", zh: "卷一 P1", en: "Paper 1" },
  { id: "P2", zh: "卷二 P2", en: "Paper 2" },
] as const;

export function BankBlock({ questions }: { questions: BankQuestion[] }) {
  const { locale } = useLocale();
  const copy = messages.bank;
  const years = useMemo(() => [...new Set(questions.map((question) => question.year))].sort(), [questions]);
  const [chip, setChip] = useState<(typeof chips)[number]["id"]>("all");
  const [year, setYear] = useState("all");
  const filtered = questions.filter((question) => {
    if (year !== "all" && String(question.year) !== year) return false;
    if (chip === "P1" || chip === "P2") return question.paper === chip;
    if (chip === "A") return question.section === "A" || question.section.startsWith("A(");
    if (chip === "B") return question.section === "B";
    return true;
  });
  if (!questions.length) return null;

  return (
    <section id="bank" className="mt-14 scroll-mt-24">
      <h2 className="font-heading text-3xl font-medium">{copy.title[locale]}</h2>
      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        {chips.map((item) => (
          <button
            key={item.id}
            type="button"
            className={cn("border px-2 py-1", chip === item.id && "bg-[#111827] text-white")}
            onClick={() => setChip(item.id)}
          >
            {locale === "zh-HK" ? item.zh : item.en}
          </button>
        ))}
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
