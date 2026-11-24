import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QuestionPage } from "@/components/question-page";
import { getQuestion, getTopic, questions } from "@/lib/catalogue";
import { questionLead } from "@/lib/catalogue/preview";

export function generateStaticParams() {
  return questions
    .filter((question) => question.role === "practice")
    .map((question) => ({ topicId: question.primaryTopicId, questionId: question.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/topics/[topicId]/[questionId]">): Promise<Metadata> {
  const { topicId, questionId } = await params;
  const question = getQuestion(questionId);
  const topic = getTopic(topicId);
  if (!question || !topic || question.primaryTopicId !== topicId) return { title: "Solve It" };
  return { title: questionLead(question, "zh-HK", 42) };
}

export default async function PracticeQuestionRoute({
  params,
}: PageProps<"/topics/[topicId]/[questionId]">) {
  const { topicId, questionId } = await params;
  const question = getQuestion(questionId);
  if (!question || question.role !== "practice" || question.primaryTopicId !== topicId || !getTopic(topicId)) {
    notFound();
  }
  return <QuestionPage topicId={topicId} questionId={questionId} />;
}
