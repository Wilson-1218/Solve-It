import type { Metadata } from "next";
import { LabWorkspace } from "@/components/lab-workspace";
import { loadBankQuestions } from "@/lib/bank/load";
import type { BankQuestion } from "@/lib/bank/types";
import { LAB_PROTOTYPES } from "@/lib/lab/prototypes";

export const metadata: Metadata = {
  title: "互動精講 · 電影式大圖舞台｜Solve It",
  description:
    "Solve-It 電影式大圖互動精講：大圖主舞台 ＋ 單一現役氣泡 ＋ 底部電影字幕與 2 段式播放條（零劇透、關鍵停頓思考）。",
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
