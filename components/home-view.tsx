"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocale } from "@/components/locale-provider";
import { compulsoryTopics, strands } from "@/lib/catalogue";
import { cn } from "@/lib/utils";

const years = Array.from({ length: 15 }, (_, index) => 2026 - index);

const cards = [
  {
    zhTitle: "一頁一題，防劇透漸進解題",
    enTitle: "One question at a time, with no spoilers",
    zh: "每次只打開一道題。先看題幹和原題圖，答案與 1M／1A 留到你自己要看。可以先看題眼定位，再逐步推導，或一次展開完整詳解。",
    en: "One question is open at a time. You see the stem and the original figure first. The answer and the 1M/1A lines stay hidden until you ask. Start with the locate cue, step through the working, or open the full solution.",
  },
  {
    zhTitle: "260 幅互動向量圖，朱紅步進線",
    enTitle: "260 interactive vector figures, with red step lines",
    zh: "260 幅按試題 1:1 重繪的向量圖。逐步解題時，朱紅線跟著該步加到圖上。",
    en: "260 vector figures are redrawn 1:1 from the papers. When you take the next step, the red construction lines for that step appear on the figure.",
  },
  {
    zhTitle: "AI 解題器，社群共創題庫",
    enTitle: "AI Solver, a bank built with the community",
    zh: "把題號交給 AI，按 Solution Schema v2 生成 JSON。貼回本站即可看到題眼、步進和朱紅線，並送入暫存題庫供審核。",
    en: "Give an AI the question id and ask for Solution Schema v2 JSON. Paste it here to see the locate cues, the steps, and the red lines, then send it to the staging bank for review.",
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
            ? "香港 DSE 數學科（必修部分）一步一圖互動解題庫"
            : "An interactive, one-step-at-a-time bank for HKDSE Mathematics (Compulsory Part)"}
        </p>
        <p className="mt-4 max-w-2xl leading-8 text-muted-foreground">
          {zh
            ? "完整收錄 2012–2026 全 15 年共 961 道（卷一 286 ＋ 卷二 675）及 260 幅 1:1 向量重繪圖。不劇透，題眼定位 → 步進推導 → 圖上朱紅動態添線。"
            : "All 15 years, 2012–2026: 961 questions (Paper 1: 286, Paper 2: 675) and 260 vector figures redrawn 1:1. Nothing is spoiled. Locate the cue, step through the working, then watch the red lines appear on the figure."}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/papers" className={entryClass}>
            {zh ? "按年份刷卷" : "Browse by year"}
            <span className="mt-0.5 block text-xs font-normal opacity-80">2012–2026 Papers</span>
          </Link>
          <Link href="/topics" className={entryClass}>
            {zh ? "按課題攻堅" : "Work by topic"}
            <span className="mt-0.5 block text-xs font-normal opacity-80">{zh ? "20 個必修單元" : "20 Compulsory units"} · Topics</span>
          </Link>
          <Link href="/solve" className={cn(entryClass, "bg-white text-foreground hover:bg-muted")}>
            {zh ? "AI 解題器" : "AI Solver"}
            <span className="mt-0.5 block text-xs font-normal text-muted-foreground">AI Solver</span>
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
              <Link key={strand.id} href={first ? `/topics/${first.id}` : "/topics"} className="sketch block px-3 py-3 hover:bg-accent/50">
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
              <Link href={`/papers/${year}/p1`} className="underline decoration-border underline-offset-4">
                {zh ? "卷一" : "P1"}
              </Link>
              <Link href={`/papers/${year}/p2`} className="underline decoration-border underline-offset-4">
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
