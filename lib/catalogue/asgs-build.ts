import { L, math, p, text, ul } from "./rich";
import { school } from "./practice-shared";
import type { Difficulty, FigureSpec, LevelTag, MethodTag, Question, RichBlock, SolutionStep } from "./types";

type Lang = [string, string];

export function t(zh: string, en: string) {
  return text(zh, en);
}

export function para(...runs: Parameters<typeof p>) {
  return p(...runs);
}

export function choices(rows: Lang[]): RichBlock {
  return ul(rows.map((row, index) => [text(`${"ABCD"[index]}. ${row[0]}`, `${"ABCD"[index]}. ${row[1]}`)]));
}

export function asgs(spec: {
  id: string;
  part: string;
  mc?: boolean;
  level: LevelTag;
  difficulty: Difficulty;
  extra?: string[];
  methods: MethodTag[];
  stem: Question["stem"];
  figure?: FigureSpec;
  find: Lang;
  why: Lang;
  action: Lang;
  hint: Lang;
  calc: Array<{
    id: string;
    identify: Lang;
    formulaId: string;
    formulaName: Lang;
    formulaTex: string;
    reason: Lang;
    lines: Array<{ tex: string; note?: Lang }>;
    closing: Lang;
    hint: Lang;
  }>;
}): Question {
  const locate: SolutionStep = {
    act: "locate",
    id: `${spec.id}-locate`,
    find: [p(text(...spec.find))],
    why: [p(text(...spec.why))],
    action: [p(text(...spec.action))],
    hint: [p(text(...spec.hint))],
  };
  const calc: SolutionStep[] = spec.calc.map((step) => ({
    act: "calculate",
    id: step.id,
    identify: [p(text(...step.identify))],
    formulaId: step.formulaId,
    formulaName: L(...step.formulaName),
    formulaTex: step.formulaTex,
    formulaReason: [p(text(...step.reason))],
    algebra: step.lines.map((line) => ({
      tex: line.tex,
      note: line.note ? [p(text(...line.note))] : undefined,
    })),
    closing: [p(text(...step.closing))],
    hint: [p(text(...step.hint))],
  }));
  return school({
    id: spec.id,
    topic: "cp-07",
    extra: spec.extra,
    level: spec.level,
    difficulty: spec.difficulty,
    section: spec.mc ? "mc" : "long",
    note: [spec.part, spec.part],
    methods: spec.methods,
    stem: spec.stem,
    figure: spec.figure,
    steps: [locate, ...calc],
  });
}

export { math };
