import type { Metadata } from "next";
import { BankBlock } from "@/components/bank-block";
import { loadBankQuestions } from "@/lib/bank/load";

export const metadata: Metadata = {
  title: "2012–2026 歷屆試題｜Solve It",
};

export default function PapersPage() {
  const questions = loadBankQuestions();
  const p1Count = questions.filter((question) => question.paper === "P1").length;
  const p2Count = questions.filter((question) => question.paper === "P2").length;

  return (
    <article className="w-full px-4 pt-9 pb-12">
      <BankBlock
        questions={questions}
        drawerTitle="2012–2026"
        header={
          <div>
            <h1 className="font-heading text-3xl font-medium sm:text-4xl">2012–2026</h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-6 text-muted-foreground">
              十五年、三十份卷。卷一 {p1Count} 題，卷二 {p2Count} 題，合共 {questions.length} 題。
            </p>
          </div>
        }
      />
    </article>
  );
}
