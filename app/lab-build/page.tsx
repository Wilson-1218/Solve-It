import type { Metadata } from "next";
import { LabWorkspace } from "@/components/lab-workspace";
import { loadBankQuestions } from "@/lib/bank/load";
import type { BankQuestion } from "@/lib/bank/types";
import { LAB_BUILD_PROTOTYPES, LAB_BUILD_WAVES } from "@/lib/lab/lab-build-prototypes";

export const metadata: Metadata = {
  title: "無圖起手精講試作 · Lab Build",
  description:
    "無附圖幾何／坐標長題互動試作頁：空白起手、逐句解釋起圖、與分段緊湊／展開視窗。",
  robots: { index: false, follow: false },
};

export default function LabBuildPage() {
  const bank = loadBankQuestions();
  const needed = new Set(
    LAB_BUILD_PROTOTYPES.filter((item) => !item.inlineQuestion).map((item) => item.questionId),
  );
  const selected: Record<string, BankQuestion> = {};
  for (const question of bank) {
    if (needed.has(question.id)) {
      selected[question.id] = question;
    }
  }
  return (
    <LabWorkspace
      questions={selected}
      prototypes={LAB_BUILD_PROTOTYPES}
      waveCatalog={LAB_BUILD_WAVES}
      pageTitleZh="無圖起手精講試作 · Lab Build｜Solve It"
      pageTitleEn="Progressive Figure Build Lab｜Solve It"
      drawerTitleZh={`無圖起手試作（${LAB_BUILD_PROTOTYPES.length} 題）`}
      drawerTitleEn={`Progressive Build Pilots (${LAB_BUILD_PROTOTYPES.length})`}
      disableAutoTour
    />
  );
}
