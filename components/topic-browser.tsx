"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocale } from "@/components/locale-provider";
import { useSequence } from "@/components/sequence-provider";
import { getTopic, sequences, strandById, strands, topicHasTeaching } from "@/lib/catalogue";
import type { StrandId, YearLevel } from "@/lib/catalogue/types";
import { messages } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

export function TopicBrowser() {
  const { locale } = useLocale();
  const { sequenceId, sequence, setSequenceId } = useSequence();
  const [strandId, setStrandId] = useState<StrandId | "all">("all");
  const copy = messages.topics;

  const rows = sequence.entries.flatMap((entry, index) => {
    const topic = getTopic(entry.topicId);
    if (!topic) return [];
    return [{ entry, topic, position: index + 1 }];
  });
  const visible = strandId === "all" ? rows : rows.filter((row) => row.topic.strandId === strandId);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-10">
      <p className="text-sm text-muted-foreground">{messages.brand.subtitle[locale]}</p>
      <h1 className="font-heading mt-2 text-4xl font-medium tracking-tight">{sequence.name[locale]}</h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">{sequence.description[locale]}</p>
      <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">{copy.yearNote[locale]}</p>

      <div className="mt-6">
        <p className="text-xs text-muted-foreground" id="sequence-label">
          {copy.sequenceLabel[locale]}
        </p>
        <div role="radiogroup" aria-labelledby="sequence-label" className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
          {sequences.map((item) => {
            const selected = sequenceId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={selected}
                data-testid={`sequence-${item.id.replaceAll(".", "-")}`}
                className={cn(
                  "text-sm underline-offset-4",
                  selected ? "font-semibold text-primary underline decoration-primary/50" : "text-muted-foreground",
                )}
                onClick={() => setSequenceId(item.id)}
              >
                {item.shortName[locale]}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">{copy.saved[locale]}</p>
      </div>

      <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-xs" role="group" aria-label={copy.allStrands[locale]}>
        <button
          type="button"
          className={strandId === "all" ? "text-primary" : "text-muted-foreground"}
          onClick={() => setStrandId("all")}
        >
          {copy.allStrands[locale]}
        </button>
        {strands.map((strand) => (
          <button
            key={strand.id}
            type="button"
            className={strandId === strand.id ? "text-primary" : "text-muted-foreground"}
            onClick={() => setStrandId(strand.id)}
          >
            {strand.name[locale]}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-6 text-sm text-muted-foreground">{copy.noStrandMatch[locale]}</p>
      ) : (
        <div className="mt-4" data-testid="topic-list">
          <p className="text-xs text-muted-foreground">
            {visible.length} {copy.countReady[locale]}
          </p>
          <ol className="mt-2">
            {visible.map((row, index) => {
              const previous = visible[index - 1];
              const phase = sequence.phases?.find((item) => item.id === row.entry.phaseId);
              const showPhase = Boolean(phase && previous?.entry.phaseId !== row.entry.phaseId);
              const showStrand = sequence.id === "official" && previous?.topic.strandId !== row.topic.strandId;
              const number =
                sequence.id === "official" ? row.topic.officialUnitNumber : row.position;
              return (
                <li key={`${row.topic.id}-${row.position}`}>
                  {showPhase && phase ? (
                    <div className="px-1 pb-1 pt-6">
                      <p className="text-sm font-semibold">{phase.name[locale]}</p>
                      <p className="text-xs leading-5 text-muted-foreground">{phase.description[locale]}</p>
                    </div>
                  ) : null}
                  {showStrand ? (
                    <p className="px-1 pb-1 pt-6 text-sm font-semibold">{strandById(row.topic.strandId).name[locale]}</p>
                  ) : null}
                  <Link
                    href={`/topics/${row.topic.id}`}
                    data-testid={`topic-link-${row.topic.id}`}
                    className="grid grid-cols-[2.75rem_1fr] items-baseline gap-3 border-b border-foreground/15 px-1 py-3 hover:bg-accent/40"
                  >
                    <span className="font-heading text-xl tabular-nums">
                      {String(number).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block text-lg leading-snug font-semibold">
                        {row.topic.name[locale]}
                        {row.topic.stage === "junior" ? (
                          <span className="ml-2 text-xs font-normal text-muted-foreground">{copy.juniorMark[locale]}</span>
                        ) : null}
                      </span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">
                        {locale === "zh-HK" ? row.topic.name.en : row.topic.name["zh-HK"]}
                      </span>
                      {row.entry.label ? (
                        <span className="mt-1 block text-sm">
                          {copy.chapter[locale]}
                          {locale === "zh-HK" ? "：" : ": "}
                          {row.entry.label[locale]}
                        </span>
                      ) : null}
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {copy.unit[locale]} {row.topic.officialUnitNumber}
                        {row.entry.year ? ` · ${yearText(row.entry.year, locale)}` : ""}
                        {sequence.id !== "official" ? ` · ${copy.position[locale]} ${row.position}` : ""}
                        {" · "}
                        {strandById(row.topic.strandId).name[locale]}
                        {" · "}
                        <span className={topicHasTeaching(row.topic.id) ? "pencil-note is-ready" : "pencil-note"}>
                          {topicHasTeaching(row.topic.id) ? copy.teachingReady[locale] : copy.comingSoon[locale]}
                        </span>
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      )}

      {sequence.status === "placeholder" ? (
        <Card className="mt-8" data-testid="sequence-placeholder">
          <CardHeader>
            <CardTitle>{copy.emptyTitle[locale]}</CardTitle>
            <CardDescription className="text-base leading-7">{sequence.placeholderNote?.[locale]}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-7 text-muted-foreground">{sequence.description[locale]}</p>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}

function yearText(year: YearLevel, locale: "zh-HK" | "en") {
  if (locale === "en") return year;
  if (year === "S4") return "中四";
  if (year === "S5") return "中五";
  return "中六";
}
