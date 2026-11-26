import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { TopicDetail } from "@/components/topic-detail";
import { loadQuestionsForTopic } from "@/lib/bank/load";
import { allTopics, getTopic } from "@/lib/catalogue";
import TopicsLoading from "../loading";

export function generateStaticParams() {
  return allTopics.map((topic) => ({ topicId: topic.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/topics/[topicId]">): Promise<Metadata> {
  const { topicId } = await params;
  const topic = getTopic(topicId);
  if (!topic) return { title: "Solve It" };
  return {
    title: `單元 ${topic.officialUnitNumber}　${topic.name["zh-HK"]}`,
  };
}

export default function TopicPage({ params }: PageProps<"/topics/[topicId]">) {
  return (
    <Suspense fallback={<TopicsLoading />}>
      <ResolvedTopic params={params} />
    </Suspense>
  );
}

async function ResolvedTopic({ params }: { params: PageProps<"/topics/[topicId]">["params"] }) {
  const { topicId } = await params;
  if (!getTopic(topicId)) notFound();
  return <TopicDetail topicId={topicId} bankQuestions={loadQuestionsForTopic(topicId)} />;
}
