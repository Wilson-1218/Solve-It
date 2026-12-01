"use client";

import { BankBlock } from "@/components/bank-block";
import { useLocale } from "@/components/locale-provider";
import { getTopic, strandById } from "@/lib/catalogue";
import { messages } from "@/lib/i18n/messages";
import type { BankQuestion } from "@/lib/bank/types";

export function TopicDetail({ topicId, bankQuestions = [] }: { topicId: string; bankQuestions?: BankQuestion[] }) {
  const topic = getTopic(topicId);
  const { locale } = useLocale();
  if (!topic) return null;
  const otherName = locale === "zh-HK" ? topic.name.en : topic.name["zh-HK"];

  return (
    <article className="mx-auto max-w-3xl px-4 py-6">
      <p className="text-sm text-muted-foreground">
        {topic.stage === "junior" ? messages.topics.juniorMark[locale] : messages.sidebar.compulsory[locale]}
        {" ▸ "}
        {strandById(topic.strandId).name[locale]}
        {" ▸ "}
        {String(topic.officialUnitNumber).padStart(2, "0")} {topic.name[locale]}
      </p>
      <h1 className="font-heading mt-2 text-3xl leading-tight font-medium tracking-tight sm:text-4xl">
        {topic.name[locale]}
      </h1>
      <p className="mt-1 text-muted-foreground">{otherName}</p>
      {bankQuestions.length ? (
        <BankBlock questions={bankQuestions} capsule="topic" />
      ) : (
        <p className="mt-6 text-muted-foreground">這個課題還沒有收錄公開試題。</p>
      )}
    </article>
  );
}
