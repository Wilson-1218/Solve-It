import { Q_2016_P1_Q20_BUILD } from "./build/q-2016-p1-q20-build.ts";
import { Q_2018_P1_Q19_BUILD } from "./build/q-2018-p1-q19-build.ts";
import type { WaveMeta } from "./prototypes.ts";
import type { LabPrototype } from "./types.ts";

export const LAB_BUILD_WAVES: WaveMeta[] = [
  {
    id: 1,
    title: {
      "zh-HK": "試作波段 · 無附圖長題（空白起手 ➔ 逐句起圖）",
      en: "Pilot · Figureless Long Questions (Blank Start ➔ Progressive Build)",
    },
    subtitle: {
      "zh-HK": "2 題實戰範本：2018 P1 Q19 與 2016 P1 Q20（支援未來獨立非 DSE 題）",
      en: "2 pilot questions: 2018 P1 Q19 & 2016 P1 Q20 (supports future standalone non-DSE problems)",
    },
  },
];

export const LAB_BUILD_PROTOTYPES: LabPrototype[] = [
  Q_2018_P1_Q19_BUILD,
  Q_2016_P1_Q20_BUILD,
];
