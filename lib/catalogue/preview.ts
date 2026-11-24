import type { Locale, Question } from "./types";

function mathPlain(tex: string): string {
  return tex
    .replace(/\\dfrac\{([^{}]*)\}\{([^{}]*)\}/g, "($1)/($2)")
    .replace(/\\times/g, "×")
    .replace(/\\cdot/g, "·")
    .replace(/\\pm/g, "±")
    .replace(/\\[a-zA-Z]+/g, "")
    .replace(/[{}]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** First line of a stem, shortened for a card. The stored wording is unchanged. */
export function questionLead(question: Question, locale: Locale, max = 72): string {
  const block = question.stem[0];
  const raw =
    block?.kind === "p"
      ? block.runs
          .map((run) => (run.kind === "text" ? run.text[locale] : mathPlain(run.tex)))
          .join("")
          .replace(/\s+/g, " ")
          .trim()
      : question.id;
  if (raw.length <= max) return raw;
  return `${raw.slice(0, max).trimEnd()}…`;
}
