import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BankBlock } from "@/components/bank-block";
import { bankYears, loadPaper } from "@/lib/bank/load";
import { mergeApproved } from "@/lib/solution/merge.mjs";
import { listApproved } from "@/lib/staging/store";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  const papers = ["p1", "p2"];
  return bankYears().flatMap((year) => papers.map((paper) => ({ year: String(year), paper })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ year: string; paper: string }>;
}): Promise<Metadata> {
  const { year, paper } = await params;
  return { title: `${year} ${paper.toUpperCase()}｜Solve It` };
}

export default async function PaperPage({
  params,
}: {
  params: Promise<{ year: string; paper: string }>;
}) {
  const { year, paper } = await params;
  const code = paper.toLowerCase() === "p2" ? "P2" : paper.toLowerCase() === "p1" ? "P1" : "";
  const yearNumber = Number(year);
  if (!code || !bankYears().includes(yearNumber)) notFound();
  const questions = mergeApproved(loadPaper(yearNumber, code), await listApproved()) as ReturnType<typeof loadPaper>;
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-heading text-4xl font-medium">
        {year} {code}
      </h1>
      <BankBlock questions={questions} capsule="paper" initialYear={String(yearNumber)} />
    </article>
  );
}
