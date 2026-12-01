declare module "@/tools/bank-figures.mjs" {
  export function renderLiveFigures(
    question: unknown,
    options?: { solutionShow?: boolean; solutionMaxStep?: number | null; solutionCurrentStep?: number | null },
  ): Array<{ id: string; label: string; svg: string }>;
  export function describeFigure(ops: unknown[]): {
    points: Array<{ id: string; x: number | null; y: number | null; label: string | null }>;
    circles: Array<{ id: string; centerId: string | null; throughId: string | null; r: number | null }>;
    segments: Array<{ id: string; a: string; b: string }>;
    coordPlots: Array<{
      id: string;
      ox: number | null;
      oy: number | null;
      unitPx: number | null;
      xUnitPx: number | null;
      yUnitPx: number | null;
      window: Array<number | null>;
      curves: Array<{ id: string; type: string; params: unknown; domain: unknown }>;
    }>;
    texts: Array<{ id: string; text: string; x: number | null; y: number | null }>;
    labels: Array<{ id: string; pointId: string; text: string; ox: number | null; oy: number | null }>;
  };
}
