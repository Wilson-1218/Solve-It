import { lessons } from "./lessons";
import { questions } from "./questions";
import { sequences } from "./sequences";
import { strands } from "./topics";
import { compulsoryTopics } from "./topics";
import { curriculumSources, subjects } from "./subjects";
import type { Lesson, Question, Sequence, SequenceId, Subject, Topic } from "./types";

export type {
  CalculateStep,
  Difficulty,
  FigureSpec,
  LearningObjective,
  Lesson,
  LevelTag,
  Locale,
  Localized,
  MethodTag,
  PaperPlacement,
  Question,
  RichBlock,
  Sequence,
  SequenceEntry,
  SequenceId,
  SolutionStep,
  Subject,
  SubjectId,
  Topic,
  YearLevel,
} from "./types";

export { lessons, questions, sequences, strands, compulsoryTopics, subjects, curriculumSources };

const sequenceIds: SequenceId[] = ["official", "dse-paper", "publisher.a", "publisher.b"];

function assertCatalogue(): void {
  if (compulsoryTopics.length !== 20) {
    throw new Error(`Expected 20 compulsory topics, found ${compulsoryTopics.length}.`);
  }

  const ids = new Set<string>();
  const numbers = new Set<number>();
  for (const topic of compulsoryTopics) {
    if (!/^cp-\d{2}$/.test(topic.id)) {
      throw new Error(`Unexpected topic id ${topic.id}.`);
    }
    if (ids.has(topic.id) || numbers.has(topic.officialUnitNumber)) {
      throw new Error(`Duplicate topic ${topic.id}.`);
    }
    if ("year" in topic) {
      throw new Error(`Year must not be stored on topic ${topic.id}.`);
    }
    ids.add(topic.id);
    numbers.add(topic.officialUnitNumber);
  }
  for (let unit = 1; unit <= 20; unit += 1) {
    if (!numbers.has(unit)) throw new Error(`Missing official unit ${unit}.`);
  }

  if (sequences.length !== sequenceIds.length) {
    throw new Error("Sequence list does not match the expected ids.");
  }
  for (const sequence of sequences) {
    if (sequence.subjectId !== "math-compulsory") {
      throw new Error(`${sequence.id} is not a Compulsory Part sequence.`);
    }
    if (sequence.status === "placeholder") {
      if (sequence.entries.length !== 0) {
        throw new Error(`${sequence.id} is a placeholder and must stay empty.`);
      }
      if (!sequence.placeholderNote) {
        throw new Error(`${sequence.id} needs a placeholder note.`);
      }
      continue;
    }
    if (sequence.entries.length !== 20) {
      throw new Error(`${sequence.id} must list each topic once.`);
    }
    const seen = new Set(sequence.entries.map((entry) => entry.topicId));
    if (seen.size !== 20) throw new Error(`${sequence.id} repeats a topic.`);
    for (const id of ids) {
      if (!seen.has(id)) throw new Error(`${sequence.id} is missing ${id}.`);
    }
    for (const entry of sequence.entries) {
      if (entry.year !== undefined) {
        throw new Error(`${sequence.id} must not assign a year in this version.`);
      }
      if (sequence.id === "dse-paper" && entry.phaseId === undefined) {
        throw new Error(`dse-paper entry ${entry.topicId} needs a phase.`);
      }
    }
  }

  const questionIds = new Set<string>();
  for (const question of questions) {
    if (questionIds.has(question.id)) throw new Error(`Duplicate question ${question.id}.`);
    questionIds.add(question.id);
    if (question.provenance !== "original") {
      throw new Error(`Question ${question.id} must be original.`);
    }
    if (!ids.has(question.primaryTopicId)) {
      throw new Error(`Question ${question.id} has an unknown topic.`);
    }
    for (const extra of question.additionalTopicIds) {
      if (!ids.has(extra) || extra === question.primaryTopicId) {
        throw new Error(`Question ${question.id} has a bad additional topic.`);
      }
    }
    const locate = question.steps.filter((step) => step.act === "locate");
    const calculate = question.steps.filter((step) => step.act === "calculate");
    if (locate.length === 0 || calculate.length === 0) {
      throw new Error(`Question ${question.id} needs both acts.`);
    }
    const firstCalculate = question.steps.findIndex((step) => step.act === "calculate");
    if (question.steps.slice(firstCalculate).some((step) => step.act === "locate")) {
      throw new Error(`Question ${question.id} must finish locating before calculating.`);
    }
    for (const step of question.steps) {
      if (step.hint.length === 0) throw new Error(`Step ${step.id} needs a hint.`);
    }
  }

  for (const lesson of lessons) {
    if (!ids.has(lesson.topicId)) throw new Error(`Lesson topic ${lesson.topicId} is unknown.`);
    const example = questions.find((question) => question.id === lesson.workedExampleId);
    if (!example || example.role !== "worked-example" || example.primaryTopicId !== lesson.topicId) {
      throw new Error(`Lesson ${lesson.topicId} has a bad worked example.`);
    }
  }
}

assertCatalogue();

export function isSequenceId(value: string | null | undefined): value is SequenceId {
  return sequenceIds.includes(value as SequenceId);
}

export function getTopic(id: string): Topic | undefined {
  return compulsoryTopics.find((topic) => topic.id === id);
}

export function getSequence(id: SequenceId): Sequence {
  const sequence = sequences.find((item) => item.id === id);
  if (!sequence) throw new Error(`Unknown sequence ${id}.`);
  return sequence;
}

export function getSubject(id: string): Subject | undefined {
  return subjects.find((subject) => subject.id === id);
}

export function getLesson(topicId: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.topicId === topicId);
}

export function getQuestionsForTopic(topicId: string): Question[] {
  return questions.filter((question) => question.primaryTopicId === topicId);
}

export function getQuestion(id: string): Question | undefined {
  return questions.find((question) => question.id === id);
}

export function topicHasTeaching(topicId: string): boolean {
  return lessons.some((lesson) => lesson.topicId === topicId);
}

export function strandById(id: Topic["strandId"]) {
  const strand = strands.find((item) => item.id === id);
  if (!strand) throw new Error(`Unknown strand ${id}.`);
  return strand;
}
