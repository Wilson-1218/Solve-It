import type { LocateBeat, SolutionStep } from "@/lib/solution/schema";

export type PlayStep = {
  step: number;
  title: string;
  explanation: string;
  latex: string | string[];
  reason: string;
  markCode: string;
  /** solutionStep values up to this number are drawn. 0 draws none. */
  figureStep: number;
};

type Official = { latex: string; markCode?: string };

export function playableSteps(
  solution: { locate?: LocateBeat[]; steps?: SolutionStep[] } | null | undefined,
  official: Official[] | null | undefined,
  locale: "zh-HK" | "en",
): PlayStep[] {
  const authored = solution?.steps || [];
  if (authored.length) {
    const locate = solution?.locate || [];
    const marked = /標記已知|Mark the given/.test(authored[0]?.title || "");
    if (locate.length && !marked) {
      const zh = locale === "zh-HK";
      const explanation = locate
        .map((beat) => (zh ? `${beat.see} ${beat.do}` : `${beat.see} ${beat.do}`))
        .join(" ");
      return [
        {
          step: 1,
          title: zh ? "標記已知條件與題眼" : "Mark the given conditions",
          explanation,
          latex: "",
          reason: zh ? "已知條件 / given" : "given",
          markCode: "",
          figureStep: 0,
        },
        ...authored.map((step) => ({
          step: step.step + 1,
          title: step.title,
          explanation: step.explanation,
          latex: step.latex,
          reason: step.reason,
          markCode: step.markCode,
          figureStep: step.step,
        })),
      ];
    }
    return authored.map((step) => ({
      step: step.step,
      title: step.title,
      explanation: step.explanation,
      latex: step.latex,
      reason: step.reason,
      markCode: step.markCode,
      figureStep: step.step,
    }));
  }
  return (official || []).map((step, index) => ({
    step: index + 1,
    title: step.markCode || (locale === "zh-HK" ? `第 ${index + 1} 步` : `Step ${index + 1}`),
    explanation: "",
    latex: step.latex,
    reason: "",
    markCode: step.markCode || "",
    figureStep: index + 1,
  }));
}
