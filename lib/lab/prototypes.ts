import type { LabPrototype } from "./types.ts";
import { WAVE_1_2025 } from "./waves/wave-1-2025.ts";
import { WAVE_1_2026 } from "./waves/wave-1-2026.ts";
import { WAVE_2_2023 } from "./waves/wave-2-2023.ts";
import { WAVE_2_2024 } from "./waves/wave-2-2024.ts";
import { WAVE_3_2021 } from "./waves/wave-3-2021.ts";
import { WAVE_3_2022 } from "./waves/wave-3-2022.ts";
import { WAVE_4_2019 } from "./waves/wave-4-2019.ts";
import { WAVE_4_2020 } from "./waves/wave-4-2020.ts";
import { WAVE_5_2017 } from "./waves/wave-5-2017.ts";
import { WAVE_5_2018 } from "./waves/wave-5-2018.ts";
import { WAVE_6_2015 } from "./waves/wave-6-2015.ts";
import { WAVE_6_2016 } from "./waves/wave-6-2016.ts";
import { WAVE_7_2013 } from "./waves/wave-7-2013.ts";
import { WAVE_7_2014 } from "./waves/wave-7-2014.ts";
import { WAVE_8_2012 } from "./waves/wave-8-2012.ts";
import { WAVE_8_CLASSICS } from "./waves/wave-8-classics.ts";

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
  {
    id: 2,
    title: {
      "zh-HK": "Wave 2 · 2023–2024 平面幾何與圓形精講",
      en: "Wave 2 · 2023–2024 Plane Geometry & Circles",
    },
    subtitle: {
      "zh-HK": "8 題 · 切線與圓內接四邊形、正方形與平行四邊形比例、正多邊形與畢氏定理逆定理",
      en: "8 questions · Tangents & cyclic quads, square/parallelogram ratios, polygons & converse of Pythagoras",
    },
  },
  {
    id: 3,
    title: {
      "zh-HK": "Wave 3 · 2021–2022 平面幾何與圓形精講",
      en: "Wave 3 · 2021–2022 Plane Geometry & Circles",
    },
    subtitle: {
      "zh-HK": "8 題 · 雙切線與直徑圓、等弦與圓心角、三角形面積比、等邊全等與正方形相似",
      en: "8 questions · Double tangents & diameters, equal chords & centre angles, area ratios, congruence & square similarity",
    },
  },
  {
    id: 4,
    title: {
      "zh-HK": "Wave 4 · 2019–2020 平面幾何與圓形精講",
      en: "Wave 4 · 2019–2020 Plane Geometry & Circles",
    },
    subtitle: {
      "zh-HK": "8 題 · 雙圓公切線、半圓圓周角逆定理、雙沙漏與平行四邊形面積比、等邊連鎖與菱形性質",
      en: "8 questions · Common tangents, converse of semi-circle, twin hourglasses & area subtraction, equilateral chain & rhombus",
    },
  },
  {
    id: 5,
    title: {
      "zh-HK": "Wave 5 · 2017–2018 平面幾何與圓形精講",
      en: "Wave 5 · 2017–2018 Plane Geometry & Circles",
    },
    subtitle: {
      "zh-HK": "8 題 · 切線等弦與半圓直徑、圓周角代數追蹤、平行四邊形面積差、菱形全等與一線三等角相似",
      en: "8 questions · Tangent & equal chords, diameters, algebraic angle chasing, parallelogram areas, rhombus SAS & 60° similarity",
    },
  },
  {
    id: 6,
    title: {
      "zh-HK": "Wave 6 · 2015–2016 平面幾何與圓形精講",
      en: "Wave 6 · 2015–2016 Plane Geometry & Circles",
    },
    subtitle: {
      "zh-HK": "8 題 · 雙切線與直徑圓、菱形配圓心角、三並排正方形面積比、雙蝴蝶與三連畢氏數組",
      en: "8 questions · Double tangents & diameters, rhombus & centre angles, three-square area ratio, twin butterflies & Pythagorean chains",
    },
  },
  {
    id: 7,
    title: {
      "zh-HK": "Wave 7 · 2013–2014 平面幾何與圓形精講",
      en: "Wave 7 · 2013–2014 Plane Geometry & Circles",
    },
    subtitle: {
      "zh-HK": "8 題 · 內心與切線交錯弓形、半圓輔助弦、正方形雙 SAS 全等、梯形面積比與等腰方位角",
      en: "8 questions · In-centre & alt. segment, diameter aux chord, square double-SAS, trapezium areas & bearing angle chase",
    },
  },
  {
    id: 8,
    title: {
      "zh-HK": "Wave 8 · 2012 全收官＋圓形與畢氏經典精講",
      en: "Wave 8 · 2012 Finale + Circle & Pythagoras Classics",
    },
    subtitle: {
      "zh-HK": "8 題 · 補齊全 15 年（2012–2026）！雙圓切線、半圓減弓形、圓內接四邊形雙畢氏、8-15-17 逆定理與等弦內心",
      en: "8 questions · Completes all 15 years (2012–2026)! Semicircle tangent, segment area, cyclic quad + AAA, 8-15-17 converse & equal-chord in-centre",
    },
  },
];

export const LAB_PROTOTYPES: LabPrototype[] = [
  ...WAVE_1_2026,
  ...WAVE_1_2025,
  ...WAVE_2_2024,
  ...WAVE_2_2023,
  ...WAVE_3_2022,
  ...WAVE_3_2021,
  ...WAVE_4_2020,
  ...WAVE_4_2019,
  ...WAVE_5_2018,
  ...WAVE_5_2017,
  ...WAVE_6_2016,
  ...WAVE_6_2015,
  ...WAVE_7_2014,
  ...WAVE_7_2013,
  ...WAVE_8_2012,
  ...WAVE_8_CLASSICS,
];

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
