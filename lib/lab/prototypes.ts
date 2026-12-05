import type { LabPrototype } from "./types.ts";
import { WAVE_1_2025 } from "./waves/wave-1-2025.ts";
import { WAVE_1_2026 } from "./waves/wave-1-2026.ts";

export type WaveMeta = {
  id: number;
  title: { "zh-HK": string; en: string };
  subtitle: { "zh-HK": string; en: string };
};

export const WAVE_CATALOG: WaveMeta[] = [
  {
    id: 1,
    title: {
      "zh-HK": "Wave 1 · 2025–2026 平面幾何與圓形精講",
      en: "Wave 1 · 2025–2026 Plane Geometry & Circles",
    },
    subtitle: {
      "zh-HK": "8 題 · 涵蓋圓與切線、圓心角與圓內接四邊形、相似三角形面積與長度",
      en: "8 questions · Circles, tangents, inscribed angles, and similarity ratios",
    },
  },
];

export const LAB_PROTOTYPES: LabPrototype[] = [...WAVE_1_2026, ...WAVE_1_2025];

export const GUIDED_BY_QUESTION_ID: Record<string, LabPrototype> = Object.fromEntries(
  LAB_PROTOTYPES.map((proto) => [proto.questionId, proto]),
);

export function hasGuidedSolution(questionId: string): boolean {
  return Boolean(GUIDED_BY_QUESTION_ID[questionId]);
}

export function guidedCountsBySiteTopic(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const proto of LAB_PROTOTYPES) {
    for (const rawId of proto.topicIds || []) {
      const siteId = rawId.startsWith("jr-") ? `j-${rawId.slice(3)}` : rawId;
      counts[siteId] = (counts[siteId] || 0) + 1;
    }
  }
  return counts;
}
