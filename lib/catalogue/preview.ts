import type { Locale, Question } from "./types";

/** First line of a stem, shortened for a card. The stored wording is unchanged. */
export function questionLead(question: Question, locale: Locale, max = 72): string {
  const block = question.stem[0];
  const raw =
    block?.kind === "p"
      ? block.runs
          .map((run) => (run.kind === "text" ? run.text[locale] : ""))
          .join("")
          .replace(/\s+/g, " ")
          .trim()
      : question.id;
  if (raw.length <= max) return raw;
  return `${raw.slice(0, max).trimEnd()}…`;
}
