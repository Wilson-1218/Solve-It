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

  const headerContent = (
    <div>
      <p className="text-sm text-muted-foreground">
        {topic.stage === "junior" ? messages.topics.juniorMark[locale] : messages.sidebar.compulsory[locale]}
        {" ▸ "}
        {strandById(topic.strandId).name[locale]}
        {" ▸ "}
        {String(topic.officialUnitNumber).padStart(2, "0")} {topic.name[locale]}
      </p>
      <h1 className="font-heading mt-1.5 text-2xl leading-tight font-medium tracking-tight sm:text-3xl">
        {topic.name[locale]}
      </h1>
      <p className="mt-0.5 text-sm text-muted-foreground">{otherName}</p>
    </div>
  );

  if (!bankQuestions.length) {
    return (
      <article className="w-full px-4 py-6">
        {headerContent}
        <p className="mt-6 text-muted-foreground">這個課題還沒有收錄公開試題。</p>
      </article>
    );
  }

  return (
    <article className="w-full px-4 pt-4 pb-12">
      <BankBlock
        questions={bankQuestions}
        capsule="topic"
        drawerTitle={topic.name[locale]}
        header={headerContent}
      />
    </article>
  );
}
