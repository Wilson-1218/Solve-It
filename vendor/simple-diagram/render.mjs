/** Two-color solution ink. The page passes the same k as current and max. */

export const SOLUTION_CURRENT_INK = "#dc2626";
export const SOLUTION_PRIOR_INK = "#2563eb";

function positiveStep(value) {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : null;
}

/**
 * Current step is red. Earlier steps (lines, arcs, parallel marks, text) are blue.
 * Returns null when the page did not pass solutionCurrentStep, so a full reveal stays red.
 * @param {object|null|undefined} el
 * @param {{ solutionCurrentStep?: number }} [layers]
 * @returns {"#dc2626"|"#2563eb"|null}
 */
/** A segment created only so a parallel arrow or tick has somewhere to sit. It is not ink. */
export function drawsSegmentStroke(el) {
  return !(el && el.markHost === true);
}

export function solutionStepInk(el, layers) {
  if (!el || el.markHost === true || el.role !== "solution" || !layers) return null;
  const current = positiveStep(layers.solutionCurrentStep);
  const step = positiveStep(el.solutionStep);
  if (current == null || step == null) return null;
  if (step === current) return SOLUTION_CURRENT_INK;
  if (step < current) return SOLUTION_PRIOR_INK;
  return null;
}
