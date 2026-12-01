import type { Metadata } from "next";
import { BankBlock } from "@/components/bank-block";
import { loadBankQuestions } from "@/lib/bank/load";

export const metadata: Metadata = {
  title: "2012–2026 歷屆試題｜Solve It",
};

export default function PapersPage() {
  const questions = loadBankQuestions();
  return (
    <article className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="font-heading text-4xl font-medium">2012–2026</h1>
      <p className="mt-3 max-w-2xl leading-7">
        十五年、三十份卷。卷一 {questions.filter((question) => question.paper === "P1").length} 題，卷二{" "}
        {questions.filter((question) => question.paper === "P2").length} 題，合共 {questions.length} 題。
      </p>
      <BankBlock questions={questions} />
    </article>
  );
}
