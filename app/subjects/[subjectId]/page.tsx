import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SubjectView } from "@/components/subject-view";
import { getSubject, subjects } from "@/lib/catalogue";
import TopicsLoading from "../../topics/loading";

export function generateStaticParams() {
  return subjects.map((subject) => ({ subjectId: subject.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/subjects/[subjectId]">): Promise<Metadata> {
  const { subjectId } = await params;
  const subject = getSubject(subjectId);
  if (!subject) return { title: "Solve It" };
  return { title: subject.name["zh-HK"] };
}

export default function SubjectPage({ params }: PageProps<"/subjects/[subjectId]">) {
  return (
    <Suspense fallback={<TopicsLoading />}>
      <ResolvedSubject params={params} />
    </Suspense>
  );
}

async function ResolvedSubject({ params }: { params: PageProps<"/subjects/[subjectId]">["params"] }) {
  const { subjectId } = await params;
  const subject = getSubject(subjectId);
  if (!subject) notFound();
  return <SubjectView subject={subject} />;
}
