import type { BankQuestion } from "@/lib/bank/types";
import { loadBankQuestions } from "@/lib/bank/load";
import type { SolveItSolution } from "@/lib/solution/schema";
import { mergeParts, treeHasSolution } from "@/lib/solution/merge.mjs";

type Op = { op?: string; role?: string; id?: string };

export function materializeQuestion(raw: Record<string, unknown>): BankQuestion {
  const bank = loadBankQuestions();
  const id = String(raw.id || "");
  const base = bank.find((question) => question.id === id);
  const diagramOps = Array.isArray(raw.diagramOps) ? (raw.diagramOps as Op[]) : [];
  const questionOps = diagramOps.filter((op) => op.role !== "solution");
  const drawnSolution = diagramOps.filter((op) => op.role === "solution");
  const solution = (raw.solveItSolution || null) as SolveItSolution | null;
  if (solution && !solution.solutionOps?.length && drawnSolution.length) solution.solutionOps = drawnSolution;
  const figure = questionOps.length
    ? { id: "pasted", ops: questionOps }
    : ((raw.figure as BankQuestion["figure"]) || base?.figure || null);
  const incomingParts = Array.isArray(raw.parts) ? (raw.parts as BankQuestion["parts"]) : [];
  const parts = base ? mergeParts(base.parts, incomingParts) : incomingParts;
  const refined = Boolean(solution || treeHasSolution(parts));
  return {
    ...(base || {
      id,
      year: Number(raw.year) || 2026,
      paper: String(raw.paper || "P1"),
      section: String(raw.section || "A(1)"),
      qNo: Number(raw.qNo) || 0,
      type: String(raw.type || "conventional"),
      marks: (raw.marks as number | null) ?? null,
      stem: "",
      parts: [],
      choices: [],
      table: null,
      figure: null,
      topics: { primaryTopic: "cp-14", topicIds: ["cp-14"] },
    }),
    ...raw,
    id,
    stem: String(raw.stem || base?.stem || ""),
    parts,
    choices: (raw.choices as BankQuestion["choices"]) || base?.choices || [],
    figure,
    isRefined: refined,
    solveItSolution: solution,
    diagramOps,
  } as BankQuestion;
}
