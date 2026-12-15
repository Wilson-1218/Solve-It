import { MOTION_2026_P2_Q38 } from "./clips-2026-p2-q38.ts";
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
];

export const DEFAULT_MOTION_LESSON_ID = MOTION_2026_P2_Q38.id;

export function getMotionLessonById(id?: string | null): MotionLesson {
  if (id) {
    const found = MOTION_LESSONS.find((l) => l.id === id || l.questionId === id);
    if (found) return found;
  }
  return MOTION_LESSONS[0];
}
