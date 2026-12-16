/**
 * Lightweight (~1 KB) index of published `/play` animated micro-movie lesson IDs.
 *
 * Kept separate from `lib/motion/registry.ts` so main-site routes (`/`, `/topics/*`,
 * `/papers/*`) can display animated-lesson badges and deep links without bundling
 * hundreds of kilobytes of full animation timelines.
 *
 * `tests/motion-engine.test.mjs` enforces 1:1 parity with `MOTION_LESSONS`.
 */
export const MOTION_LESSON_IDS = [
  "dse-2026-p2-q38",
  "dse-2025-p2-q38",
  "dse-2024-p2-q38",
  "dse-2023-p2-q38",
  "dse-2022-p2-q38",
  "dse-2021-p2-q39",
  "dse-2026-p2-q25",
  "dse-2024-p2-q22",
  "dse-2022-p2-q21",
  "dse-2017-p2-q40",
  "dse-2014-p2-q20",
  "dse-2012-p2-q20",
  "dse-2018-p2-q39",
  "dse-2014-p2-q41",
  "dse-2014-p2-q21",
  "dse-2013-p2-q41",
  "dse-2013-p2-q19",
  "dse-2012-p2-q41",
  "dse-2025-p2-q22",
  "dse-2023-p2-q22",
  "dse-2021-p2-q22",
  "dse-2019-p2-q39",
  "dse-2019-p2-q21",
  "dse-2018-p2-q22",
  "dse-2017-p2-q21",
  "dse-2015-p2-q20",
  "dse-2020-p2-q39",
  "dse-2026-p2-q18",
] as const;

const MOTION_LESSON_ID_SET = new Set<string>(MOTION_LESSON_IDS);

export const MOTION_LESSON_COUNT = MOTION_LESSON_IDS.length;

export function hasMotionLesson(questionId: string): boolean {
  return MOTION_LESSON_ID_SET.has(questionId);
}
