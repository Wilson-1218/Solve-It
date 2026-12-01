export type MarkCode = "1M" | "1A" | "1A f.t.";

export type LocateBeat = { see: string; do: string };

export type SolutionStep = {
  step: number;
  title: string;
  explanation: string;
  latex: string | string[];
  reason: string;
  markCode: MarkCode;
};

export type Distractor = { choice: string; why: string; check?: string };

export type SolveItSolution = {
  /** Optional. Prefer folding the given marks into steps[0]. */
  locate?: LocateBeat[];
  steps: SolutionStep[];
  solutionOps: Array<Record<string, unknown>>;
  commonTrap?: string;
  distractors?: Distractor[];
};

export const SYLLABUS_BANS = [
  "不使用微積分導數。",
  "不使用三維叉積或法向量。",
  "不使用 Ceva 定理或 Menelaus 定理。",
  "不使用行列式。",
];

const BANNED = [/\\dfrac\s*\{d[yx]/i, /\\det\b/, /\bCeva\b/i, /\bMenelaus\b/i, /叉積/, /法向量/, /導數/];

export function syllabusWarnings(value: unknown) {
  const text = JSON.stringify(value);
  return BANNED.filter((pattern) => pattern.test(text)).map((pattern) => `超出必修部分：${pattern}`);
}
