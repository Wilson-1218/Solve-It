import { juniorTopics } from "./junior-topics";
import { lessons } from "./lessons";
import { questions } from "./questions";
import { sequences } from "./sequences";
import { compulsoryTopics, strands } from "./topics";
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

export const allTopics: Topic[] = [...compulsoryTopics, ...juniorTopics];

export { lessons, questions, sequences, strands, compulsoryTopics, juniorTopics, subjects, curriculumSources };

const sequenceIds: SequenceId[] = [
  "official",
  "publisher.oxford",
  "publisher.pearson",
  "dse-paper-1",
  "dse-paper-2",
];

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
  if (compulsoryTopics.some((topic) => topic.stage !== "senior")) {
    throw new Error("Compulsory topics must be marked senior.");
  }

  if (juniorTopics.length !== 32) {
    throw new Error(`Expected 32 junior topics, found ${juniorTopics.length}.`);
  }
  const juniorIds = new Set<string>();
  for (const topic of juniorTopics) {
    if (!/^j-\d{2}$/.test(topic.id) || topic.stage !== "junior" || topic.subjectId !== "math-junior") {
      throw new Error(`Bad junior topic ${topic.id}.`);
    }
    if (juniorIds.has(topic.id) || ids.has(topic.id)) throw new Error(`Duplicate topic ${topic.id}.`);
    if ("year" in topic) throw new Error(`Year must not be stored on topic ${topic.id}.`);
    juniorIds.add(topic.id);
    ids.add(topic.id);
  }
  for (let unit = 1; unit <= 32; unit += 1) {
    if (!juniorIds.has(`j-${String(unit).padStart(2, "0")}`)) throw new Error(`Missing junior unit ${unit}.`);
  }

  if (sequences.map((sequence) => sequence.id).join() !== sequenceIds.join()) {
    throw new Error("Sequence list does not match the expected ids.");
  }
  const knownIds = ids;
  for (const sequence of sequences) {
    if (sequence.entries.length === 0) throw new Error(`${sequence.id} has no entries.`);
    for (const entry of sequence.entries) {
      if (!knownIds.has(entry.topicId)) throw new Error(`${sequence.id} points at unknown ${entry.topicId}.`);
    }
    if (sequence.id === "official") {
      if (sequence.entries.length !== 20) throw new Error("official must list 20 senior topics once.");
      const seen = new Set(sequence.entries.map((entry) => entry.topicId));
      if (seen.size !== 20) throw new Error("official repeats a topic.");
      for (const entry of sequence.entries) {
        if (entry.year !== undefined) throw new Error("official must not assign a year.");
      }
    }
    if (sequence.id === "publisher.oxford" || sequence.id === "publisher.pearson") {
      if (sequence.entries.some((entry) => entry.topicId === "cp-20" || entry.year === undefined || !entry.label)) {
        throw new Error(`${sequence.id} must omit unit 20 and label every row with a year.`);
      }
    }
    if (sequence.id === "dse-paper-1") {
      if (sequence.entries[0]?.topicId !== "j-13") throw new Error("Paper 1 must start with formulae, not straight lines.");
      if (sequence.entries.some((entry) => entry.topicId === "cp-10" && entry.phaseId === "p1-a1")) {
        throw new Error("Straight lines are not an A(1) row.");
      }
    }
    if (sequence.id === "dse-paper-2") {
      if (sequence.entries[0]?.topicId !== "j-12") throw new Error("Paper 2 must start with identities.");
      const sectionB = sequence.entries.filter((entry) => entry.phaseId === "p2-b");
      if (sectionB[0]?.topicId !== "j-10") throw new Error("Paper 2 Section B must revisit indices.");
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

  const lessonIds = new Set<string>();
  for (const lesson of lessons) {
    if (!ids.has(lesson.topicId)) throw new Error(`Lesson topic ${lesson.topicId} is unknown.`);
    if (lessonIds.has(lesson.topicId)) throw new Error(`Duplicate lesson ${lesson.topicId}.`);
    lessonIds.add(lesson.topicId);
    if ("year" in lesson) throw new Error(`Year must not be stored on lesson ${lesson.topicId}.`);
    if (lesson.workedExampleId) {
      const example = questions.find((question) => question.id === lesson.workedExampleId);
      if (!example || example.role !== "worked-example" || example.primaryTopicId !== lesson.topicId) {
        throw new Error(`Lesson ${lesson.topicId} has a bad worked example.`);
      }
    }
  }
  for (let unit = 1; unit <= 20; unit += 1) {
    const id = `cp-${String(unit).padStart(2, "0")}`;
    if (!lessonIds.has(id)) throw new Error(`Missing basic teaching for ${id}.`);
  }
  for (const topic of juniorTopics) {
    if (!lessonIds.has(topic.id)) throw new Error(`Missing basic teaching for ${topic.id}.`);
  }
  if (lessons.filter((lesson) => lesson.workedExampleId).length !== 1) {
    throw new Error("Only cp-14 should keep a full worked example.");
  }
}

assertCatalogue();

export function isSequenceId(value: string | null | undefined): value is SequenceId {
  return sequenceIds.includes(value as SequenceId);
}

export function getTopic(id: string): Topic | undefined {
  return allTopics.find((topic) => topic.id === id);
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
