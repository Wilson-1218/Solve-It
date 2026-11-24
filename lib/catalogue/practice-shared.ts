import { L } from "./rich";
import type { Difficulty, FigureSpec, LevelTag, MethodTag, Question, SolutionStep } from "./types";

const mcNote = L("校內甲部選擇", "School-test multiple choice");
const longNote = L("校內乙部長題", "School-test conventional question");

export function school(spec: {
  id: string;
  topic: string;
  extra?: string[];
  level: LevelTag;
  difficulty: Difficulty;
  section: "mc" | "long";
  note?: [string, string];
  methods: MethodTag[];
  stem: Question["stem"];
  figure?: FigureSpec;
  steps: SolutionStep[];
}): Question {
  return {
    id: spec.id,
    subjectId: "math-compulsory",
    role: "practice",
    provenance: "original",
    primaryTopicId: spec.topic,
    additionalTopicIds: spec.extra ?? [],
    level: spec.level,
    difficulty: spec.difficulty,
    paperPlacement: "none",
    sourceNote: spec.note ? L(spec.note[0], spec.note[1]) : spec.section === "mc" ? mcNote : longNote,
    methodTags: spec.methods,
    stem: spec.stem,
    figure: spec.figure,
    steps: spec.steps,
  };
}
