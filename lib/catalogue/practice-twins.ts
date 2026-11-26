import twins from "./practice-twins.json";
import type { BankQuestion } from "@/lib/bank/types";

const all = twins as BankQuestion[];

export function practiceTwinsFor(topicId: string) {
  return all.filter((question) => question.topics.primaryTopic === topicId);
}

export function allPracticeTwins() {
  return all;
}
