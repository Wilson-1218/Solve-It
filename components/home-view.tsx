"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocale } from "@/components/locale-provider";
import { compulsoryTopics, strands } from "@/lib/catalogue";
import { cn } from "@/lib/utils";

const years = Array.from({ length: 15 }, (_, index) => 2026 - index);

const cards = [
  {
    zhTitle: "三階段防劇透流程：從線索到計算",
    enTitle: "Three-stage spoiler-free flow: clues to calculation",
    zh: "每道互動精講收斂為 ① 審題線索 → ② 從所求倒推 → ③ 順向計算；最後一步前只展示純幾何關係，絕不劇透計算結果。",
    en: "Each guided problem flows through ① Clues → ② Backwards → ③ Solve; pure geometric relations stay spoiler-free until numeric calculation in Step ③.",
  },
  {
    zhTitle: "左圖柔焦聚焦與空間就近氣泡",
    enTitle: "Spotlight focus & spatial SVG callout bubbles",
    zh: "點選卡片或按 ↑↓ 鍵，左圖即時柔焦淡化非重點線條，並在頂點或邊旁直接浮出短推導氣泡，眼睛全程只需盯著圖形。",
    en: "Click any card or press ↑↓ to spotlight the active geometry and pop a crisp callout bubble right beside the vertex or edge on the 1:1 SVG figure.",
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
            ? "完整收錄 2012–2026 全 15 年共 961 道中英雙語試題及 260 幅 1:1 向量圖。審題線索 → 從所求倒推 → 順向計算，帶你真正看懂每一步。"
            : "All 15 years, 2012–2026: 961 bilingual questions and 260 1:1 vector figures. Clues, backward reasoning, then forward calculation — zero numeric spoilers until the final step."}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/lab" className={entryClass}>
            {zh ? "互動精講 · Wave 1–8" : "Guided Walkthroughs · Wave 1–8"}
            <span className="mt-0.5 block text-xs font-normal opacity-80">
              {zh ? "64 題 2012–2026 平面幾何與圓形" : "64 × 2012–2026 Geometry & Circles"}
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
