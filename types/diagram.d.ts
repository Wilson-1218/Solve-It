declare module "@/tools/bank-figures.mjs" {
  export function renderLiveFigures(
    question: unknown,
    options?: { solutionShow?: boolean; solutionMaxStep?: number | null },
  ): Array<{ id: string; label: string; svg: string }>;
}
