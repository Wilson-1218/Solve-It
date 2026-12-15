"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/components/locale-provider";
import { compulsoryTopics, juniorTopics } from "@/lib/catalogue";
import { loadBankQuestions } from "@/lib/bank/load";
import { matchJump } from "@/lib/search";

import { cn } from "@/lib/utils";

export function QuickJump({ dark = false }: { dark?: boolean }) {
  const { locale } = useLocale();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const bank = useMemo(() => loadBankQuestions(), []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if ((event.key === "/" && !typing) || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k")) {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const direct = matchJump(query);
    const topics = [...compulsoryTopics, ...juniorTopics]
      .filter((topic) => {
        if (!q) return false;
        return topic.id.includes(q) || topic.name["zh-HK"].toLowerCase().includes(q) || topic.name.en.toLowerCase().includes(q);
      })
      .slice(0, 6)
      .map((topic) => ({ href: `/topics/${topic.id}`, label: `${topic.id} ${topic.name[locale]}` }));
    const questions = bank
      .filter((question) => {
        if (!q) return false;
        const label = `${question.year} ${question.paper} q${question.qNo} ${question.stem}`.toLowerCase();
        return label.includes(q) || question.id.includes(q);
      })
      .slice(0, 6)
      .map((question) => ({
        href: `/papers/${question.year}/${question.paper.toLowerCase()}#${question.id}`,
        label: `${question.year} ${question.paper} Q${question.qNo}`,
      }));
    const head = direct ? [direct] : [];
    return [...head, ...topics, ...questions].filter((item, index, list) => list.findIndex((other) => other.href === item.href) === index).slice(0, 8);
  }, [query, bank, locale]);

  if (!open) {
    return (
      <button
        type="button"
        className={cn(
          "shrink-0 whitespace-nowrap rounded-lg px-1 py-1 text-[11px] transition-colors sm:px-2 sm:text-sm",
          dark
            ? "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
            : "text-muted-foreground hover:bg-muted",
        )}
        onClick={() => setOpen(true)}
      >
        <span className="sm:hidden">{locale === "zh-HK" ? "搜尋" : "Search"}</span>
        <span className="hidden sm:inline">{locale === "zh-HK" ? "搜尋 /" : "Search /"}</span>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#111827]/40" onClick={() => setOpen(false)}>
      <form
        className="relative mx-auto mt-24 w-[min(32rem,92vw)] rounded-xl border border-[#cbd5e1] bg-white p-3 text-[#111827] shadow-[0_10px_25px_rgba(0,0,0,0.12)]"
        onClick={(event) => event.stopPropagation()}
        onSubmit={(event) => {
          event.preventDefault();
          const target = results[0];
          if (!target) return;
          setOpen(false);
          setQuery("");
          router.push(target.href);
        }}
      >
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={locale === "zh-HK" ? "課題、題號或關鍵字" : "Topic, question or keyword"}
          className="w-full rounded-md border border-[#cbd5e1] bg-white px-3 py-2 text-[#111827]"
        />
        {results.length ? <ul className="search-results max-h-80 overflow-auto py-1">
          {results.map((item) => (
            <li key={item.href}>
              <button
                type="button"
                className="block w-full px-2 py-1.5 text-left text-[#111827] hover:bg-muted"
                onClick={() => {
                  setOpen(false);
                  setQuery("");
                  router.push(item.href);
                }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul> : null}
      </form>
    </div>
  );
}
