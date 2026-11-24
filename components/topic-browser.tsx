"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocale } from "@/components/locale-provider";
import { useSequence } from "@/components/sequence-provider";
import { getTopic, sequences, strandById, strands, topicHasTeaching } from "@/lib/catalogue";
import type { StrandId } from "@/lib/catalogue/types";
import { messages } from "@/lib/i18n/messages";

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
    <div className="mx-auto max-w-5xl px-4 py-10">
      <p className="text-sm font-semibold text-primary">{messages.brand.subtitle[locale]}</p>
      <h1 className="font-heading mt-2 text-4xl font-medium tracking-tight">{copy.title[locale]}</h1>
      <p className="mt-4 max-w-3xl leading-8 text-muted-foreground">{sequence.description[locale]}</p>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{copy.yearNote[locale]}</p>
      {sequence.id === "dse-paper" ? (
        <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground">{copy.paper2Note[locale]}</p>
      ) : null}

      <div className="mt-6">
        <p className="mb-2 text-sm font-semibold" id="sequence-label">
          {copy.sequenceLabel[locale]}
        </p>
        <div role="radiogroup" aria-labelledby="sequence-label" className="flex flex-wrap gap-2">
          {sequences.map((item) => (
            <Button
              key={item.id}
              size="sm"
              variant={sequenceId === item.id ? "default" : "outline"}
              aria-pressed={sequenceId === item.id}
              data-testid={`sequence-${item.id.replace(".", "-")}`}
              onClick={() => setSequenceId(item.id)}
            >
              {item.shortName[locale]}
              {item.status === "placeholder" ? ` · ${copy.countEmpty[locale]}` : ""}
            </Button>
          ))}
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{copy.saved[locale]}</p>
      </div>

      {sequence.status === "placeholder" ? (
        <Card className="mt-8" data-testid="sequence-placeholder">
          <CardHeader>
            <CardTitle>{copy.emptyTitle[locale]}</CardTitle>
            <CardDescription className="text-base leading-7">
              {sequence.placeholderNote?.[locale]}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-7 text-muted-foreground">{sequence.description[locale]}</p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={copy.allStrands[locale]}>
            <Button
              size="sm"
              variant={strandId === "all" ? "default" : "outline"}
              onClick={() => setStrandId("all")}
            >
              {copy.allStrands[locale]}
            </Button>
            {strands.map((strand) => (
              <Button
                key={strand.id}
                size="sm"
                variant={strandId === strand.id ? "default" : "outline"}
                onClick={() => setStrandId(strand.id)}
              >
                {strand.name[locale]}
              </Button>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            {visible.length} {copy.countReady[locale]}
          </p>
          {visible.length === 0 ? (
            <p className="mt-6 text-muted-foreground">{copy.noStrandMatch[locale]}</p>
          ) : (
            <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-card" data-testid="topic-list">
              {visible.map((row, index) => {
                const previous = visible[index - 1];
                const phase = sequence.phases?.find((item) => item.id === row.entry.phaseId);
                const showPhase = Boolean(phase && previous?.entry.phaseId !== row.entry.phaseId);
                const showStrand =
                  sequence.id === "official" && previous?.topic.strandId !== row.topic.strandId;
                return (
                  <div key={row.topic.id} className="border-b border-border last:border-b-0">
                    {showPhase && phase ? (
                      <div className="border-b border-border bg-muted/70 px-4 py-3">
                        <p className="font-semibold">{phase.name[locale]}</p>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">{phase.description[locale]}</p>
                      </div>
                    ) : null}
                    {showStrand ? (
                      <div className="border-b border-border bg-muted/70 px-4 py-3 font-semibold">
                        {strandById(row.topic.strandId).name[locale]}
                      </div>
                    ) : null}
                    <Link
                      href={`/topics/${row.topic.id}`}
                      data-testid={`topic-link-${row.topic.id}`}
                      className="grid grid-cols-[auto_1fr] gap-4 px-4 py-4 transition-colors hover:bg-muted"
                    >
                      <span className="font-heading w-10 text-2xl font-medium text-primary tabular-nums">
                        {String(sequence.id === "official" ? row.topic.officialUnitNumber : row.position).padStart(2, "0")}
                      </span>
                      <span>
                        <span className="block text-lg font-semibold">{row.topic.name[locale]}</span>
                        <span className="mt-0.5 block text-sm text-muted-foreground">
                          {locale === "zh-HK" ? row.topic.name.en : row.topic.name["zh-HK"]}
                        </span>
                        <span className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <span>
                            {copy.unit[locale]} {row.topic.officialUnitNumber}
                          </span>
                          {sequence.id !== "official" ? (
                            <span>
                              {copy.position[locale]} {row.position}
                            </span>
                          ) : null}
                          <span>{strandById(row.topic.strandId).name[locale]}</span>
                          {topicHasTeaching(row.topic.id) ? (
                            <Badge>{copy.teachingReady[locale]}</Badge>
                          ) : (
                            <Badge variant="outline">{copy.comingSoon[locale]}</Badge>
                          )}
                        </span>
                      </span>
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
