import type { Metadata } from "next";
import { LabWorkspace } from "@/components/lab-workspace";
import { loadBankQuestions } from "@/lib/bank/load";
import type { BankQuestion } from "@/lib/bank/types";
import { LAB_PROTOTYPES } from "@/lib/lab/prototypes";

export const metadata: Metadata = {
  title: "解題思維實驗室 /lab",
  description:
    "Solve-It /lab 教學實驗原型：審題翻譯 → 從所求倒推 ＋ 幾何理由懸停高亮圖形。",
};

export default function LabPage() {
  const bank = loadBankQuestions();
  const needed = new Set(LAB_PROTOTYPES.map((item) => item.questionId));
  const selected: Record<string, BankQuestion> = {};
  for (const question of bank) {
    if (needed.has(question.id)) {
      selected[question.id] = question;
    }
  }
  return <LabWorkspace questions={selected} />;
}
