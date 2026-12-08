import { Q_2026_P2_Q18 } from "./cinema/q-2026-p2-q18.ts";
import { Q_2026_P2_Q38 } from "./cinema/q-2026-p2-q38.ts";
import type { LabPrototype } from "./types.ts";

export type WaveMeta = {
  id: number;
  title: { "zh-HK": string; en: string };
  subtitle: { "zh-HK": string; en: string };
};

export const WAVE_CATALOG: WaveMeta[] = [
  {
    id: 1,
    title: {
      "zh-HK": "精選示範題 · 電影式大圖互動精講",
      en: "Featured Gold Standards · Cinema Geometry Lab",
    },
    subtitle: {
      "zh-HK": "2 題 · 2026 P2 Q38（圓形求角）與 2026 P2 Q18（面積比例）",
      en: "2 questions · 2026 P2 Q38 (Circle Angles) & 2026 P2 Q18 (Area Ratios)",
    },
  },
];

export const LAB_PROTOTYPES: LabPrototype[] = [Q_2026_P2_Q38, Q_2026_P2_Q18];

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
