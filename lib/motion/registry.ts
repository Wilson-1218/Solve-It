import { MOTION_2026_P2_Q38 } from "./clips-2026-p2-q38.ts";
import { MOTION_2025_P2_Q38 } from "./lessons/q-2025-p2-q38.ts";
import { MOTION_2024_P2_Q38 } from "./lessons/q-2024-p2-q38.ts";
import { MOTION_2023_P2_Q38 } from "./lessons/q-2023-p2-q38.ts";
import { MOTION_2022_P2_Q38 } from "./lessons/q-2022-p2-q38.ts";
import { MOTION_2021_P2_Q39 } from "./lessons/q-2021-p2-q39.ts";
import { MOTION_2026_P2_Q25 } from "./lessons/q-2026-p2-q25.ts";
import { MOTION_2024_P2_Q22 } from "./lessons/q-2024-p2-q22.ts";
import { MOTION_2022_P2_Q21 } from "./lessons/q-2022-p2-q21.ts";
import { MOTION_2017_P2_Q40 } from "./lessons/q-2017-p2-q40.ts";
import { MOTION_2014_P2_Q20 } from "./lessons/q-2014-p2-q20.ts";
import { MOTION_2012_P2_Q20 } from "./lessons/q-2012-p2-q20.ts";
import { MOTION_2018_P2_Q39 } from "./lessons/q-2018-p2-q39.ts";
import { MOTION_2014_P2_Q41 } from "./lessons/q-2014-p2-q41.ts";
import { MOTION_2014_P2_Q21 } from "./lessons/q-2014-p2-q21.ts";
import { MOTION_2013_P2_Q41 } from "./lessons/q-2013-p2-q41.ts";
import { MOTION_2013_P2_Q19 } from "./lessons/q-2013-p2-q19.ts";
import { MOTION_2012_P2_Q41 } from "./lessons/q-2012-p2-q41.ts";
import { MOTION_2025_P2_Q22 } from "./lessons/q-2025-p2-q22.ts";
import { MOTION_2023_P2_Q22 } from "./lessons/q-2023-p2-q22.ts";
import { MOTION_2021_P2_Q22 } from "./lessons/q-2021-p2-q22.ts";
import { MOTION_2019_P2_Q39 } from "./lessons/q-2019-p2-q39.ts";
import { MOTION_2019_P2_Q21 } from "./lessons/q-2019-p2-q21.ts";
import { MOTION_2018_P2_Q22 } from "./lessons/q-2018-p2-q22.ts";
import { MOTION_2017_P2_Q21 } from "./lessons/q-2017-p2-q21.ts";
import { MOTION_2015_P2_Q20 } from "./lessons/q-2015-p2-q20.ts";
import { MOTION_2020_P2_Q39 } from "./lessons/q-2020-p2-q39.ts";
import { MOTION_2026_P2_Q18 } from "./lessons/q-2026-p2-q18.ts";
import type { MotionLesson } from "./types.ts";

/**
 * Central registry for all `/play` micro-movie lessons.
 *
 * Swarm scaling rule:
 * - Workers author isolated lesson files under `lib/motion/lessons/q-<id>.ts`
 *   and synthesize audio via `node scripts/generate-motion-audio.mjs --file=lib/motion/lessons/q-<id>.ts`.
 * - Only the Coordinator registers completed lessons here during wave integration.
 */
export const MOTION_LESSONS: readonly MotionLesson[] = [
  MOTION_2026_P2_Q38,
  MOTION_2025_P2_Q38,
  MOTION_2024_P2_Q38,
  MOTION_2023_P2_Q38,
  MOTION_2022_P2_Q38,
  MOTION_2021_P2_Q39,
  MOTION_2026_P2_Q25,
  MOTION_2024_P2_Q22,
  MOTION_2022_P2_Q21,
  MOTION_2017_P2_Q40,
  MOTION_2014_P2_Q20,
  MOTION_2012_P2_Q20,
  MOTION_2018_P2_Q39,
  MOTION_2014_P2_Q41,
  MOTION_2014_P2_Q21,
  MOTION_2013_P2_Q41,
  MOTION_2013_P2_Q19,
  MOTION_2012_P2_Q41,
  MOTION_2025_P2_Q22,
  MOTION_2023_P2_Q22,
  MOTION_2021_P2_Q22,
  MOTION_2019_P2_Q39,
  MOTION_2019_P2_Q21,
  MOTION_2018_P2_Q22,
  MOTION_2017_P2_Q21,
  MOTION_2015_P2_Q20,
  MOTION_2020_P2_Q39,
  MOTION_2026_P2_Q18,
];

export const DEFAULT_MOTION_LESSON_ID = MOTION_2026_P2_Q38.id;

export function getMotionLessonById(id?: string | null): MotionLesson {
  if (id) {
    const found = MOTION_LESSONS.find((l) => l.id === id || l.questionId === id);
    if (found) return found;
  }
  return MOTION_LESSONS[0];
}
