"use client";

import Link from "next/link";
import { QuestionWalkthrough } from "@/components/question-walkthrough";
import { useLocale } from "@/components/locale-provider";
import { getQuestion, getQuestionsForTopic, getTopic } from "@/lib/catalogue";
import { questionLead } from "@/lib/catalogue/preview";
import { messages } from "@/lib/i18n/messages";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function QuestionPage({ topicId, questionId }: { topicId: string; questionId: string }) {
  const { locale } = useLocale();
  const topic = getTopic(topicId);
  const question = getQuestion(questionId);
  if (!topic || !question) return null;

  const practice = getQuestionsForTopic(topicId).filter((item) => item.role === "practice");
  const index = practice.findIndex((item) => item.id === questionId);
  const previous = index > 0 ? practice[index - 1] : undefined;
  const next = index >= 0 ? practice[index + 1] : undefined;
  const copy = messages.topic;

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm text-muted-foreground">
        <Link href={`/topics/${topicId}#teaching`} className="underline decoration-border underline-offset-4">
          {copy.backToTeaching[locale]}
        </Link>
        <span className="mx-2">·</span>
        <Link href={`/topics/${topicId}#practice`} className="underline decoration-border underline-offset-4">
          {topic.name[locale]}
        </Link>
      </p>
      <h1 className="font-heading mt-4 text-3xl leading-tight font-medium tracking-tight">
        {index >= 0 ? `${index + 1}. ` : ""}
        {copy.practice[locale]}
      </h1>
      <div className="mt-6">
        <QuestionWalkthrough question={question} />
      </div>
      <nav className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between">
        {previous ? (
          <Link href={`/topics/${topicId}/${previous.id}`} className={cn(buttonVariants({ variant: "outline" }), "h-auto px-4 py-2")}>
            {copy.prevQuestion[locale]}
            <span className="mt-1 block text-xs font-normal text-muted-foreground">{questionLead(previous, locale, 42)}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/topics/${topicId}/${next.id}`} className={cn(buttonVariants({ variant: "outline" }), "h-auto px-4 py-2 sm:text-right")}>
            {copy.nextQuestion[locale]}
            <span className="mt-1 block text-xs font-normal text-muted-foreground">{questionLead(next, locale, 42)}</span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
