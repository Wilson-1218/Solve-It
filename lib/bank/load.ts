import questions from "./all-questions.json";
import { bankTopicId, type BankQuestion } from "./types";

const all = questions as BankQuestion[];

export function loadBankQuestions(): BankQuestion[] {
  return [...all].sort((a, b) => a.year - b.year || a.paper.localeCompare(b.paper) || a.qNo - b.qNo);
}

export function loadQuestionsForTopic(siteTopicId: string): BankQuestion[] {
  const id = bankTopicId(siteTopicId);
  return loadBankQuestions().filter(
    (question) => question.topics.primaryTopic === id || question.topics.topicIds.includes(id),
  );
}

export function loadPaper(year: number, paper: string): BankQuestion[] {
  const code = paper.toUpperCase();
  return loadBankQuestions().filter((question) => question.year === year && question.paper === code);
}

export function bankYears(): number[] {
  return [...new Set(all.map((question) => question.year))].sort();
}
