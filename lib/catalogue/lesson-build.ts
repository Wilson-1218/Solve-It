import { getMethod } from "./methods";
import { L } from "./rich";
import type { Lesson, LessonIllustration, Localized, SketchPreset } from "./types";

type Pair = [zhHK: string, en: string];

function pair([zhHK, en]: Pair): Localized {
  return L(zhHK, en);
}

export function lesson(spec: {
  topicId: string;
  recap: Pair;
  facts: Pair[];
  formulas: Array<{ name: Pair; tex?: string; when: Pair }>;
  reminders: Pair[];
  levelNote?: Pair;
  methods: string[];
  illustration: {
    stem: Pair;
    preset?: SketchPreset;
    caption?: Pair;
    locate: Pair;
    steps: Array<{ methodId: string; tex: string; note: Pair }>;
    closing: Pair;
  };
  workedExampleId?: string;
}): Lesson {
  for (const id of spec.methods) {
    if (!getMethod(id)) throw new Error(`Unknown method ${id} on ${spec.topicId}`);
  }
  for (const step of spec.illustration.steps) {
    if (!getMethod(step.methodId)) {
      throw new Error(`Unknown method ${step.methodId} in ${spec.topicId} illustration`);
    }
  }

  const illustration: LessonIllustration = {
    stem: pair(spec.illustration.stem),
    preset: spec.illustration.preset,
    caption: spec.illustration.caption ? pair(spec.illustration.caption) : undefined,
    locate: pair(spec.illustration.locate),
    steps: spec.illustration.steps.map((step) => ({
      methodId: step.methodId,
      tex: step.tex,
      note: pair(step.note),
    })),
    closing: pair(spec.illustration.closing),
  };

  return {
    topicId: spec.topicId,
    recap: pair(spec.recap),
    keyFacts: spec.facts.map(pair),
    formulas: spec.formulas.map((formula, index) => ({
      id: `${spec.topicId}-f${index + 1}`,
      name: pair(formula.name),
      tex: formula.tex ?? "",
      useWhen: pair(formula.when),
    })),
    reminders: spec.reminders.map(pair),
    levelNote: spec.levelNote ? pair(spec.levelNote) : undefined,
    illustration,
    methodIds: spec.methods,
    workedExampleId: spec.workedExampleId,
  };
}
