import fs from "node:fs";
import path from "node:path";
import { bankTopicId, type BankQuestion } from "./types";

const bankRoot = path.join(process.cwd(), "bank");

function readQuestion(id: string): BankQuestion | undefined {
  const file = path.join(bankRoot, "questions", `${id}.json`);
  if (!fs.existsSync(file)) return undefined;
  return JSON.parse(fs.readFileSync(file, "utf8")) as BankQuestion;
}

export function loadBankQuestions(): BankQuestion[] {
  const dir = path.join(bankRoot, "questions");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".json"))
    .map((name) => JSON.parse(fs.readFileSync(path.join(dir, name), "utf8")) as BankQuestion)
    .sort((a, b) => a.year - b.year || a.paper.localeCompare(b.paper) || a.qNo - b.qNo);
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
  return [...new Set(loadBankQuestions().map((question) => question.year))].sort();
}

export { readQuestion };
