"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocale } from "@/components/locale-provider";
import { compulsoryTopics, strands } from "@/lib/catalogue";
import { MOTION_LESSON_COUNT } from "@/lib/motion/catalog";
import { cn } from "@/lib/utils";

const years = Array.from({ length: 15 }, (_, index) => 2026 - index);

const cards = [
  {
    zhTitle: "有聲幾何微電影：先試畫、再逆推、後順推",
    enTitle: "Voice-guided geometry animations: sketch, plan, then solve",
    zh: "每題開播前可先用「試試看」畫輔助線，開播後自動收起草稿零干擾；配香港粵語老師講解、考評局中英雙語定理牌及圖上互動點角停頓，支援連播與逐段停重播。",
    en: "Sketch auxiliary lines first with Try It (auto-hidden during playback), then watch Cantonese voice-synced animations with bilingual HKDSE theorem callouts and on-diagram interactive angle picking.",
  },
  {
    zhTitle: "互動圖文精講與空間對照",
    enTitle: "Step-by-step interactive walkthroughs",
    zh: "64 題平面幾何與圓形圖文精講，覆蓋 2012–2026 卷一與卷二；滑鼠懸停題幹條件即時亮圖，每一步只聚焦當步定理與算式。",
    en: "64 step-by-step geometry & circle walkthroughs across 2012–2026 Paper 1 and Paper 2, with hover-to-highlight givens and focused single-step overlays.",
  },
  {
    zhTitle: "2012–2026 中英雙語 DSE 完整題庫",
    enTitle: "Full 2012–2026 bilingual HKDSE bank",
    zh: "完整收錄 15 年共 961 道（卷一 286 ＋ 卷二 675）中英雙語題幹、選項與官方評卷參考，右上角「中文 | 英題中解 | EN」一鍵切換。",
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
            ? "香港 DSE 數學科（必修部分）有聲動畫與中英雙語解題平台"
            : "A bilingual interactive & animated study platform for HKDSE Mathematics"}
        </p>
        <p className="mt-4 max-w-2xl leading-8 text-muted-foreground">
          {zh
            ? `完整收錄 2012–2026 全 15 年共 961 道中英雙語試題及 260 幅 1:1 向量圖。全新「有聲動畫精講」已上線全套 ${MOTION_LESSON_COUNT} 題 DSE 圓形求角微電影——先試畫草稿，再由粵語老師帶你逆推找路、互動點角與順推計數。`
            : `All 15 years, 2012–2026: 961 bilingual questions and 260 1:1 vector figures. Explore our new ${MOTION_LESSON_COUNT}-lesson HKDSE Circle Angles animated series with Cantonese narration, sketch-first mode, and on-diagram interactive checks.`}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href="/play"
            data-testid="home-play-cta"
            className={cn(
              entryClass,
              "bg-slate-950 ring-1 ring-amber-400/60 hover:bg-slate-900",
            )}
          >
            <span className="inline-flex items-center gap-1.5">
              <Play className="size-3.5 fill-amber-300 text-amber-300" aria-hidden="true" />
              {zh ? "有聲動畫精講 · 圓形求角全集" : "Animated Lessons · Circle Angles"}
              <span className="rounded-full bg-amber-400/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                NEW
              </span>
            </span>
            <span className="mt-0.5 block text-xs font-normal text-slate-300">
              {zh
                ? `全 ${MOTION_LESSON_COUNT} 題 2012–2026 真題 · 粵語配音 ＋ 試畫點圖`
                : `All ${MOTION_LESSON_COUNT} × 2012–2026 P2 Circle Angles · Cantonese Voice`}
            </span>
          </Link>
          <Link href="/lab" className={cn(entryClass, "border bg-white text-foreground hover:bg-muted")}>
            {zh ? "圖文互動精講 · Wave 1–8" : "Guided Walkthroughs · Wave 1–8"}
            <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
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
