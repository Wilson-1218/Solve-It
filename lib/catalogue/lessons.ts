import { juniorLessons } from "./teaching/junior";
import { seniorAlgebraLessons } from "./teaching/senior-algebra";
import { seniorDataLessons } from "./teaching/senior-data";
import { seniorGeometryLessons } from "./teaching/senior-geometry";
import type { Lesson } from "./types";

export const lessons: Lesson[] = [
  ...seniorAlgebraLessons,
  ...seniorGeometryLessons,
  ...seniorDataLessons,
  ...juniorLessons,
];
