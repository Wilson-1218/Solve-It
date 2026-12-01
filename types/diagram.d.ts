declare module "@/tools/bank-figures.mjs" {
  export function renderLiveFigures(
    question: unknown,
    options?: { solutionShow?: boolean; solutionMaxStep?: number | null },
  ): Array<{ id: string; label: string; svg: string }>;
  export function describeFigure(ops: unknown[]): {
    points: Array<{ id: string; x: number | null; y: number | null; label: string | null }>;
    circles: Array<{ id: string; centerId: string | null; throughId: string | null; r: number | null }>;
    segments: Array<{ id: string; a: string; b: string }>;
  };
}
