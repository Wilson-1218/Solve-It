"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { QuestionWalkthrough } from "@/components/question-walkthrough";
import { MathTex } from "@/components/math-text";
import { RichText } from "@/components/rich-text";
import { useLocale } from "@/components/locale-provider";
import { useSequence } from "@/components/sequence-provider";
import { getLesson, getQuestion, getQuestionsForTopic, getTopic, strandById } from "@/lib/catalogue";
import type { PaperPlacement } from "@/lib/catalogue/types";
import { messages } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const filters: Array<PaperPlacement | "all"> = ["all", "paper1-a1", "paper1-a2", "paper1-b", "paper2"];

export function TopicDetail({ topicId }: { topicId: string }) {
  const topic = getTopic(topicId);
  const { locale } = useLocale();
  const { sequence } = useSequence();
  const [paper, setPaper] = useState<PaperPlacement | "all">("all");
  if (!topic) return null;

  const copy = messages.topic;
  const lesson = getLesson(topic.id);
  const example = lesson ? getQuestion(lesson.workedExampleId) : undefined;
  const practice = getQuestionsForTopic(topic.id).filter((question) => question.role === "practice");
  const filtered = paper === "all" ? practice : practice.filter((question) => question.paperPlacement === paper);
  const index = sequence.entries.findIndex((entry) => entry.topicId === topic.id);
  const previous = index > 0 ? getTopic(sequence.entries[index - 1].topicId) : undefined;
  const next = index >= 0 ? getTopic(sequence.entries[index + 1]?.topicId ?? "") : undefined;
  const otherName = locale === "zh-HK" ? topic.name.en : topic.name["zh-HK"];

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm text-muted-foreground">
        <Link href="/topics" className="underline decoration-border underline-offset-4">
          {messages.nav.topics[locale]}
        </Link>
      </p>
      <p className="mt-4 text-sm text-muted-foreground">
        {copy.idLabel[locale]} {topic.id}
        {" · "}
        {messages.topics.unit[locale]} {topic.officialUnitNumber}
        {" · "}
        {strandById(topic.strandId).name[locale]}
      </p>
      <h1 className="font-heading mt-2 text-4xl leading-tight font-medium tracking-tight">
        {topic.name[locale]}
        {topic.stage === "junior" ? (
          <span className="ml-2 align-middle text-sm font-normal text-muted-foreground">
            {messages.topics.juniorMark[locale]}
          </span>
        ) : null}
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">
        <span className="sr-only">{copy.otherName[locale]}: </span>
        {otherName}
      </p>
      <p className="mt-5 leading-8">{topic.scope[locale]}</p>

      <section className="sketch mt-6 p-4">
        <h2 className="text-sm font-semibold">{copy.foundationLabel[locale]}</h2>
        <p className="mt-2 leading-7 text-muted-foreground">
          {topic.foundationNote?.[locale] ?? copy.foundationEmpty[locale]}
        </p>
        {topic.objectives && topic.objectives.length > 0 ? (
          <div className="mt-4">
            <h3 className="text-sm font-semibold">{copy.objectives[locale]}</h3>
            <ul className="mt-2 space-y-2">
              {topic.objectives.map((objective) => (
                <li key={objective.id} className="flex flex-wrap items-baseline gap-2 text-sm leading-6">
                  <span className="font-medium">{objective.name[locale]}</span>
                  <Badge variant="outline">
                    {objective.level === "foundation"
                      ? messages.question.foundation[locale]
                      : objective.level === "non-foundation"
                        ? messages.question.nonFoundation[locale]
                        : copy.levelPending[locale]}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      <section id="teaching" className="mt-12 scroll-mt-24" data-testid="lesson-section">
        <h2 className="font-heading text-3xl font-medium">{copy.teaching[locale]}</h2>
        {lesson && example ? (
          <div className="mt-5 space-y-8">
            <div>
              <h3 className="text-2xl font-semibold">{lesson.title[locale]}</h3>
              <p className="mt-3 leading-8">{lesson.summary[locale]}</p>
            </div>
            {lesson.ideas.map((idea) => (
              <section key={idea.id}>
                <h3 className="text-xl font-semibold">{idea.title[locale]}</h3>
                <div className="mt-3">
                  <RichText blocks={idea.body} locale={locale} />
                </div>
              </section>
            ))}
            <section>
              <h3 className="text-xl font-semibold">{copy.formulas[locale]}</h3>
              <div className="mt-3 grid gap-3">
                {lesson.formulas.map((formula) => (
                  <div key={formula.id} className="sketch px-4 py-3">
                    <p className="font-semibold">{formula.name[locale]}</p>
                    <MathTex tex={formula.tex} display />
                    <p className="text-sm leading-6 text-muted-foreground">{formula.useWhen[locale]}</p>
                  </div>
                ))}
              </div>
            </section>
            <section>
              <h3 className="text-xl font-semibold">{copy.example[locale]}</h3>
              <div className="mt-4">
                <QuestionWalkthrough question={example} initialRevealed="all" />
              </div>
            </section>
          </div>
        ) : (
          <EmptyState title={copy.comingTitle[locale]} body={copy.comingBody[locale]} />
        )}
      </section>

      <section id="practice" className="mt-14 scroll-mt-24" data-testid="practice-section">
        <h2 className="font-heading text-3xl font-medium">{copy.practice[locale]}</h2>
        {practice.length === 0 ? (
          <EmptyState title={copy.practiceEmptyTitle[locale]} body={copy.practiceEmptyBody[locale]} />
        ) : (
          <div className="mt-5 space-y-8">
            <div>
              <p className="text-sm font-semibold" id="paper-filter">
                {copy.filterLabel[locale]}
              </p>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-labelledby="paper-filter">
                {filters.map((filter) => (
                  <Button
                    key={filter}
                    size="sm"
                    variant={paper === filter ? "default" : "outline"}
                    onClick={() => setPaper(filter)}
                  >
                    {filterLabel(filter, locale)}
                  </Button>
                ))}
              </div>
            </div>
            {filtered.length === 0 ? (
              <p className="leading-7 text-muted-foreground">{copy.filterEmpty[locale]}</p>
            ) : (
              filtered.map((question, index) => (
                <section key={question.id} className="border-t border-border pt-6">
                  <h3 className="mb-4 text-xl font-semibold">
                    {index + 1}. {question.role === "practice" ? copy.practice[locale] : copy.example[locale]}
                  </h3>
                  <QuestionWalkthrough question={question} />
                </section>
              ))
            )}
          </div>
        )}
      </section>

      <nav className="mt-12 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between">
        {index < 0 ? <p className="text-sm text-muted-foreground">{copy.notInSequence[locale]}</p> : <span />}
        <div className="flex flex-col gap-2 sm:flex-row">
          {previous ? (
            <Link href={`/topics/${previous.id}`} className={cn(buttonVariants({ variant: "outline" }))}>
              {copy.prev[locale]} · {previous.name[locale]}
            </Link>
          ) : null}
          {next ? (
            <Link href={`/topics/${next.id}`} className={cn(buttonVariants({ variant: "outline" }))}>
              {copy.next[locale]} · {next.name[locale]}
            </Link>
          ) : null}
        </div>
      </nav>
    </article>
  );
}

function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="sketch mt-5 px-5 py-8" data-testid="empty-slot">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 max-w-xl leading-7 text-muted-foreground">{body}</p>
    </div>
  );
}

function filterLabel(filter: PaperPlacement | "all", locale: "zh-HK" | "en") {
  if (filter === "all") return messages.topic.filterAll[locale];
  if (filter === "paper1-a1") return messages.question.p1a1[locale];
  if (filter === "paper1-a2") return messages.question.p1a2[locale];
  if (filter === "paper1-b") return messages.question.p1b[locale];
  return messages.question.p2[locale];
}
