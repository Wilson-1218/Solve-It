"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocale } from "@/components/locale-provider";
import { compulsoryTopics, strands } from "@/lib/catalogue";
import { cn } from "@/lib/utils";

const years = Array.from({ length: 15 }, (_, index) => 2026 - index);

const cards = [
  {
    zhTitle: "四階段思考流程：從標記到倒推",
    enTitle: "Four-stage reasoning: from marking to backward thinking",
    zh: "每道互動精講拆成 ① 標出直接資料 → ② 審題翻譯 → ③ 從所求倒推 → ④ 順向計算，逐層點擊即可看清為什麼要這樣添線與列式。",
    en: "Each guided problem walks through ① Mark Direct Data → ② Translate Cues → ③ Work Backwards → ④ Solve Forwards, revealing why every construction line and equation fits.",
  },
  {
    zhTitle: "理由懸停高亮與累積疊圖",
    enTitle: "Hoverable reason pills & accumulative overlays",
    zh: "把滑鼠移到任何條件或定理膠囊，左圖即時高亮對應的角、邊、平行箭號與輔助線；在順向計算可同時訂選多步計出數值。",
    en: "Hover any cue or theorem pill to highlight its exact angles, segments, parallel arrows, or auxiliary lines on the 1:1 SVG figure, and pin derived values cumulatively.",
  },
  {
    zhTitle: "2012–2026 中英雙語 DSE 完整題庫",
    enTitle: "Full 2012–2026 bilingual HKDSE bank",
    zh: "完整收錄 15 年共 961 道（卷一 286 ＋ 卷二 675）中英雙語題幹、選項與官方評卷參考，右上角「中文 | EN」一鍵切換。",
    en: "All 15 years (961 questions: Paper 1: 286, Paper 2: 675) with bilingual Chinese/English stems, choices, and official marking schemes.",
  },
];

export function HomeView() {
  const { locale } = useLocale();
  const zh = locale === "zh-HK";

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <section>
        <h1 className="font-heading text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
          Solve It｜解題坊
        </h1>
        <p className="mt-3 text-xl leading-snug font-semibold sm:text-2xl">
          {zh
            ? "香港 DSE 數學科（必修部分）中英雙語互動解題平台"
            : "A bilingual interactive study platform for HKDSE Mathematics (Compulsory Part)"}
        </p>
        <p className="mt-4 max-w-2xl leading-8 text-muted-foreground">
          {zh
            ? "完整收錄 2012–2026 全 15 年共 961 道中英雙語試題及 260 幅 1:1 向量圖。標出資料 → 審題翻譯 → 從所求倒推 → 順向計算，帶你真正看懂每一步。"
            : "All 15 years, 2012–2026: 961 bilingual questions and 260 1:1 vector figures. Mark givens, translate cues, work backwards from the target, then write forwards cleanly."}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/lab" className={entryClass}>
            {zh ? "互動精講 · Wave 1–4" : "Guided Walkthroughs · Wave 1–4"}
            <span className="mt-0.5 block text-xs font-normal opacity-80">
              {zh ? "32 題 2019–2026 平面幾何與圓形" : "32 × 2019–2026 Geometry & Circles"}
            </span>
          </Link>
          <Link href="/papers" prefetch={false} className={cn(entryClass, "bg-white text-foreground border hover:bg-muted")}>
            {zh ? "按年份刷卷" : "Browse by year"}
            <span className="mt-0.5 block text-xs font-normal text-muted-foreground">2012–2026 Papers</span>
          </Link>
          <Link href="/topics" className={cn(entryClass, "bg-white text-foreground border hover:bg-muted")}>
            {zh ? "按課題攻堅" : "Work by topic"}
            <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
              {zh ? "20 個必修單元" : "20 Compulsory units"} · Topics
            </span>
          </Link>
        </div>
      </section>

      <section className="mt-10 grid gap-3">
        {cards.map((card) => (
          <Card key={card.enTitle}>
            <CardHeader>
              <CardTitle>{zh ? card.zhTitle : card.enTitle}</CardTitle>
              <CardDescription className="text-sm">{zh ? card.enTitle : card.zhTitle}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="leading-7">{zh ? card.zh : card.en}</p>
              <p className="mt-2 leading-7 text-muted-foreground">{zh ? card.en : card.zh}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="mt-10">
        <h2 className="font-heading text-2xl font-medium">{zh ? "四大範疇" : "Four strands"}</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {strands.map((strand) => {
            const first = compulsoryTopics.find((topic) => topic.strandId === strand.id);
            return (
              <Link key={strand.id} href={first ? `/topics/${first.id}` : "/topics"} prefetch={false} className="sketch block px-3 py-3 hover:bg-accent/50">
                <p className="text-base font-semibold">{strand.name["zh-HK"]}</p>
                <p className="text-sm text-muted-foreground">{strand.name.en}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-heading text-2xl font-medium">{zh ? "最新年份" : "Latest years"}</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {years.map((year) => (
            <li key={year} className="flex items-center gap-1 rounded-full border px-2 py-1 text-sm">
              <span className="font-semibold tabular-nums">{year}</span>
              <Link href={`/papers/${year}/p1`} prefetch={false} className="underline decoration-border underline-offset-4">
                {zh ? "卷一" : "P1"}
              </Link>
              <Link href={`/papers/${year}/p2`} prefetch={false} className="underline decoration-border underline-offset-4">
                {zh ? "卷二" : "P2"}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const entryClass =
  "rounded-lg bg-[#111827] px-4 py-3 text-sm font-semibold text-white hover:bg-[#111827]/90";
