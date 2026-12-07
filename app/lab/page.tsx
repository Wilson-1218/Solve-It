import type { Metadata } from "next";
import { LabWorkspace } from "@/components/lab-workspace";
import { loadBankQuestions } from "@/lib/bank/load";
import type { BankQuestion } from "@/lib/bank/types";
import { LAB_PROTOTYPES } from "@/lib/lab/prototypes";

export const metadata: Metadata = {
  title: "互動精講 · Wave 1–8｜Solve It",
  description:
    "Solve-It Wave 1–8 互動精講：標出直接資料 → 審題翻譯 → 從所求倒推 ＋ 順向推導（2012–2026 全 15 年 DSE 平面幾何與圓形）。",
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
