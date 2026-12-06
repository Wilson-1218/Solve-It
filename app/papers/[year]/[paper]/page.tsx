import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BankBlock } from "@/components/bank-block";
import { bankYears, loadPaper } from "@/lib/bank/load";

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
  const questions = loadPaper(yearNumber, code);
  const title = `${year} ${code}`;

  return (
    <article className="w-full px-4 pt-4 pb-12">
      <BankBlock
        questions={questions}
        capsule="paper"
        initialYear={String(yearNumber)}
        drawerTitle={title}
        header={<h1 className="font-heading text-3xl font-medium sm:text-4xl">{title}</h1>}
      />
    </article>
  );
}
