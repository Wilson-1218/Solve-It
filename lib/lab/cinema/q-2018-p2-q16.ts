import type { LabPrototype } from "../types.ts";

export const Q_2018_P2_Q16: LabPrototype = {
  id: "dse-2018-p2-q16",
  questionId: "dse-2018-p2-q16",
  wave: 3,
  topicIds: ["jr-23", "jr-19"],
  strategy: "ratio-area",
  badge: {
    "zh-HK": "面積比例 · 建尺傳遞",
    en: "Area Ratios · Scale & Propagate",
  },
  title: {
    "zh-HK": "2018 P2 Q16 · 面積比例 · 平行四邊形與對角線",
    en: "2018 P2 Q16 · Area Ratios · Parallelogram & Diagonal",
  },
  topicTag: {
    "zh-HK": "jr-23 / jr-19 相似三角形與平行四邊形",
    en: "jr-23 / jr-19 Similarity & Parallelogram",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$ABCD$ 是平行四邊形", en: "$ABCD$ is a parallelogram" },
      givenId: "g-abcd",
    },
    {
      text: { "zh-HK": "。$E$ 是 $BC$ 上的一點，使得 ", en: ". $E$ is a point lying on $BC$ such that " },
    },
    {
      text: { "zh-HK": "$BE : EC = 5 : 3$", en: "$BE : EC = 5 : 3$" },
      givenId: "g-be-ec",
    },
    {
      text: { "zh-HK": "。$AE$ 與 $BD$ 相交於點 $F$。若 ", en: ". $AE$ and $BD$ intersect at $F$. If " },
    },
    {
      text: { "zh-HK": "$\\triangle ABF$ 的面積是 $120\\,\\mathrm{cm}^2$", en: "the area of $\\triangle ABF$ is $120\\,\\mathrm{cm}^2$" },
      givenId: "g-area-abf",
    },
    {
      text: { "zh-HK": "，則", en: ", then " },
    },
    {
      text: { "zh-HK": "四邊形 $CDFE$ 的面積是", en: "the area of quadrilateral $CDFE$ is" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-abcd": {
      id: "g-abcd",
      caption: { "zh-HK": "ABCD 是平行四邊形 (AD // BC)", en: "ABCD is a parallelogram (AD // BC)" },
      polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
      segments: [
        { a: "B", b: "C", tone: "primary", parallelCount: 1 },
        { a: "A", b: "D", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-be-ec": {
      id: "g-be-ec",
      caption: { "zh-HK": "BE : EC = 5 : 3", en: "BE : EC = 5 : 3" },
      segments: [
        { a: "B", b: "E", tone: "primary", label: "5k", labelOffset: [0, 18] },
        { a: "E", b: "C", tone: "primary", label: "3k", labelOffset: [0, 18] },
      ],
    },
    "g-area-abf": {
      id: "g-area-abf",
      caption: { "zh-HK": "已知 △ABF 面積 = 120 cm²", en: "Given Area(△ABF) = 120 cm²" },
      polygons: [
        { points: ["A", "B", "F"], tone: "primary", label: "120 cm²", labelOffset: [-6, 0] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-cdfe",
    caption: { "zh-HK": "所求四邊形 CDFE 的面積", en: "Target area of quadrilateral CDFE" },
    polygons: [{ points: ["C", "D", "F", "E"], tone: "target", label: "?", labelOffset: [8, 6] }],
  },
  partLabels: {
    setup: { "zh-HK": "① 建立比例尺", en: "① Build Ratio Scale" },
    solve: { "zh-HK": "② 面積傳遞推演", en: "② Area Propagation" },
  },
  frames: [
    // ── Part 1: Pure Ratio Scale ─────────────────────────────────────────────
    {
      id: "s1-opp-ad",
      phase: "setup",
      subtitle: {
        "zh-HK": "由 $BE : EC = 5 : 3$ 設 $BE = 5k, EC = 3k$；平行四邊形對邊相等，故上底 $AD = BC = 8k$！",
        en: "Let $BE = 5k, EC = 3k$; opposite side $AD = BC = 8k$!",
      },
      visualRatioAlign: [
        { left: "BE = 5k, EC = 3k", multiplier: "AD = BC", right: "AD = 8k", highlightToken: "8k" },
      ],
      highlight: {
        id: "h-s1-opp-ad",
        caption: { "zh-HK": "平行四邊形對邊鎖定 AD = 8k", en: "Opposite sides fix AD = 8k" },
        segments: [
          { a: "B", b: "E", tone: "primary", label: "5k", labelOffset: [0, 18], parallelCount: 1 },
          { a: "E", b: "C", tone: "primary", label: "3k", labelOffset: [0, 18], parallelCount: 1 },
          { a: "A", b: "D", tone: "secondary", label: "8k", labelOffset: [0, -18], parallelCount: 1 },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "B", b: "C", offset: [0, -6] },
            to: { kind: "segment", a: "A", b: "D", offset: [0, 6] },
            tone: "secondary",
            dashed: true,
            curve: 36,
          },
        ],
      },
      callout: {
        theorem: { zh: "平行四邊形對邊", en: "opp. sides of //gram" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "B", b: "E", tone: "primary", strokeHidden: true, label: "5k", labelOffset: [0, 18] },
          { a: "E", b: "C", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, 18] },
          { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "8k", labelOffset: [0, -18] },
        ],
      },
    },
    {
      id: "s2-sim-ef-fa",
      phase: "setup",
      subtitle: {
        "zh-HK": "因 $BE // AD$，漏斗形 $\\triangle BEF \\sim \\triangle DAF$，立即把斜線 $AE$ 按底比鎖出比例尺！",
        en: "Since $BE // AD$, hourglass $\\triangle BEF \\sim \\triangle DAF$ locks the slanted scale along $AE$!",
      },
      highlight: {
        id: "h-s2-sim-ef-fa",
        caption: { "zh-HK": "漏斗相似 △BEF ~ △DAF 鎖定 AE 比例", en: "Similarity △BEF ~ △DAF locks EF : FA" },
        polygons: [
          { points: ["B", "E", "F"], tone: "primary" },
          { points: ["D", "A", "F"], tone: "secondary" },
        ],
        segments: [
          { a: "B", b: "E", tone: "primary", parallelCount: 1 },
          { a: "A", b: "D", tone: "secondary", parallelCount: 1 },
          { a: "E", b: "F", tone: "primary" },
          { a: "F", b: "A", tone: "secondary" },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "B", b: "E", offset: [0, 0] },
            to: { kind: "segment", a: "A", b: "D", offset: [0, 0] },
            tone: "secondary",
            dashed: true,
            curve: 34,
          },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形 (AAA)", en: "AAA" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2018-q16-ratio",
        prompt: {
          "zh-HK": "動動腦：由 $\\triangle BEF \\sim \\triangle DAF$，交點 $F$ 把斜線段分成 $EF : FA$ 等於哪個比例？",
          en: "Think: From $\\triangle BEF \\sim \\triangle DAF$, what is the ratio $EF : FA$?",
        },
        options: [
          {
            id: "opt-53",
            label: { "zh-HK": "$5 : 3$", en: "$5 : 3$" },
            correct: false,
            hint: {
              "zh-HK": "注意上邊是整條 $AD = 8k$，不是 $EC = 3k$！",
              en: "Notice the opposite side is full $AD = 8k$, not $EC = 3k$!",
            },
          },
          {
            id: "opt-58",
            label: { "zh-HK": "$5 : 8$", en: "$5 : 8$" },
            correct: true,
            hint: {
              "zh-HK": "答對了！$EF : FA = BE : AD = 5 : 8$（可設為 $5m : 8m$）！",
              en: "Correct! $EF : FA = BE : AD = 5 : 8$ (so $EF = 5m, FA = 8m$)!",
            },
          },
          {
            id: "opt-38",
            label: { "zh-HK": "$3 : 8$", en: "$3 : 8$" },
            correct: false,
            hint: {
              "zh-HK": "$\\triangle BEF$ 的底是 $BE = 5k$，而不是 $EC = 3k$！",
              en: "The base of $\\triangle BEF$ is $BE = 5k$, not $EC = 3k$!",
            },
          },
        ],
      },
    },
    {
      id: "s3-scale-pinned",
      phase: "setup",
      subtitle: {
        "zh-HK": "由 $BE : AD = 5 : 8$ 設斜線 $EF = 5m, FA = 8m$，把雙組青色比例尺同步釘上圖！",
        en: "From $BE : AD = 5 : 8$, set $EF = 5m, FA = 8m$ and lock both cyan scales!",
      },
      visualRatioAlign: [
        { left: "BE : AD = 5k : 8k", multiplier: "\\implies", right: "EF : FA = 5m : 8m", highlightToken: "5m" },
      ],
      highlight: {
        id: "h-s3-scale-pinned",
        caption: { "zh-HK": "鎖定雙組比例尺 (k, m)", en: "Dual scales locked (k, m)" },
        segments: [
          { a: "B", b: "E", tone: "primary", parallelCount: 1 },
          { a: "A", b: "D", tone: "secondary", parallelCount: 1 },
          { a: "E", b: "F", tone: "primary" },
          { a: "F", b: "A", tone: "secondary" },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "B", b: "E", offset: [0, 0] },
            to: { kind: "segment", a: "A", b: "D", offset: [0, 0] },
            tone: "secondary",
            dashed: true,
            curve: 56,
            label: "5 : 8",
            labelOffset: [16, 10],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定雙組比例尺", en: "Dual scales locked" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "B", b: "E", tone: "primary", strokeHidden: true, label: "5k", labelOffset: [0, 18] },
          { a: "E", b: "C", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, 18] },
          { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "8k", labelOffset: [0, -18] },
          { a: "E", b: "F", tone: "primary", strokeHidden: true, label: "5m", labelOffset: [-26, 6] },
          { a: "F", b: "A", tone: "primary", strokeHidden: true, label: "8m", labelOffset: [-26, -6] },
        ],
      },
      isRatioScalePersist: true,
    },

    // ── Part 2: Atomic Area Propagation ──────────────────────────────────────
    {
      id: "f1-bef",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：$\\triangle BEF$ 與 $\\triangle ABF$ 共頂點 $B$、同高於線段 $AE$，按 $5m : 8m$ 立即算出 $\\triangle BEF$！",
        en: "Step 1: $\\triangle BEF$ and $\\triangle ABF$ share vertex $B$ along $AE$ ($5m : 8m$), giving $\\triangle BEF$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle BEF) = 120 \\times \\frac{5m}{8m} = 75\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle BEF) = 120 \\times \\frac{5m}{8m} = 75\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f1-bef",
        caption: { "zh-HK": "同高底比 5m : 8m 得 △BEF = 75 cm²", en: "Base ratio 5m : 8m gives △BEF = 75 cm²" },
        polygons: [
          { points: ["A", "B", "F"], tone: "primary", label: "120 cm²", labelOffset: [-6, 0] },
          { points: ["B", "E", "F"], tone: "derived", label: "75 cm²", labelOffset: [0, 4] },
        ],
        segments: [
          { a: "F", b: "A", tone: "primary" },
          { a: "E", b: "F", tone: "derived" },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["A", "B", "F"], offset: [0, 12] },
            to: { kind: "polygon", points: ["B", "E", "F"], offset: [-10, -8] },
            tone: "derived",
            curve: 34,
            label: "× 5/8",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["A", "B", "F"], tone: "primary", strokeHidden: true, label: "120 cm²", labelOffset: [-6, 0] },
          { points: ["B", "E", "F"], tone: "derived", strokeHidden: true, label: "75 cm²", labelOffset: [0, 4] },
        ],
      },
    },
    {
      id: "f2-daf",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：由 $\\triangle BEF \\sim \\triangle DAF$（邊比 $5k : 8k$），面積按平方比 $(8/5)^2$ 放大得 $\\triangle DAF$！",
        en: "Step 2: $\\triangle BEF \\sim \\triangle DAF$ ($5k : 8k$); square the ratio $(8/5)^2$ to find $\\triangle DAF$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle DAF) = 75 \\times \\left(\\frac{8}{5}\\right)^2 = 75 \\times \\frac{64}{25} = 192\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle DAF) = 75 \\times \\left(\\frac{8}{5}\\right)^2 = 75 \\times \\frac{64}{25} = 192\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f2-daf",
        caption: { "zh-HK": "相似面積平方倍得 △DAF = 192 cm²", en: "Area(△DAF) = 192 cm² via squared ratio" },
        polygons: [
          { points: ["B", "E", "F"], tone: "secondary", label: "75 cm²", labelOffset: [0, 4] },
          { points: ["D", "A", "F"], tone: "derived", label: "192 cm²", labelOffset: [0, 0] },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["B", "E", "F"], offset: [12, -10] },
            to: { kind: "polygon", points: ["D", "A", "F"], offset: [-16, 10] },
            tone: "derived",
            curve: 54,
            label: "× 64/25",
            labelOffset: [28, 8],
          },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形面積比", en: "ratio of areas of ~ △s = (ratio of sides)²" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["D", "A", "F"], tone: "derived", strokeHidden: true, label: "192 cm²", labelOffset: [0, 0] },
        ],
      },
    },
    {
      id: "f3-abd-bcd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：左半 $\\triangle ABD = 120 + 192 = 312\\,\\mathrm{cm}^2$，對角線 $BD$ 平分平行四邊形，故右半 $\\triangle BCD = 312\\,\\mathrm{cm}^2$！",
        en: "Step 3: Left half $\\triangle ABD = 120 + 192 = 312\\,\\mathrm{cm}^2$, so diagonal $BD$ gives right half $\\triangle BCD = 312\\,\\mathrm{cm}^2$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle BCD) = \\mathrm{Area}(\\triangle ABD) = 120 + 192 = 312\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle BCD) = \\mathrm{Area}(\\triangle ABD) = 120 + 192 = 312\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f3-bcd",
        caption: { "zh-HK": "對角線 BD 平分得 △BCD = 312 cm²", en: "Diagonal BD bisects //gram so △BCD = 312 cm²" },
        polygons: [
          { points: ["A", "B", "D"], tone: "secondary" },
          { points: ["B", "C", "D"], tone: "derived", label: "△BCD = 312 cm²", labelOffset: [224, 26], leader: true },
        ],
      },
      callout: {
        theorem: { zh: "平行四邊形性質", en: "prop. of //gram" },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["A", "B", "F"] },
        { kind: "polygon", points: ["D", "A", "F"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["B", "C", "D"], tone: "derived", strokeHidden: true, fillHidden: true, label: "△BCD = 312 cm²", labelOffset: [224, 26], leader: true },
        ],
      },
    },
    {
      id: "f4-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：從右半 $\\triangle BCD$（$312$）扣去左下角 $\\triangle BEF$（$75$），即得所求四邊形 $CDFE$！（選 A）",
        en: "Step 4: Subtract corner $\\triangle BEF$ ($75$) from $\\triangle BCD$ ($312$) to obtain quadrilateral $CDFE$! (Ans: A)",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(CDFE) = 312 - 75 = 237\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(CDFE) = 312 - 75 = 237\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f4-final",
        caption: { "zh-HK": "得出所求四邊形 CDFE = 237 cm²", en: "Final quadrilateral CDFE = 237 cm²" },
        polygons: [
          { points: ["B", "C", "D"], tone: "secondary", dashed: true, fillHidden: true, label: "△BCD = 312 cm²", labelOffset: [224, 26], leader: true },
          { points: ["B", "E", "F"], tone: "secondary", label: "75 cm²", labelOffset: [0, 4] },
          { points: ["C", "D", "F", "E"], tone: "target", label: "237 cm²", labelOffset: [-4, -18] },
        ],
      },
      callout: {
        custom: { "zh-HK": "大減小得 CDFE", en: "Subtract △BEF" },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["B", "C", "D"] },
        { kind: "polygon", points: ["B", "E", "F"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["C", "D", "F", "E"], tone: "target", label: "237 cm²", labelOffset: [-4, -18] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "漏斗雙尺", en: "Hourglass Scale" },
      text: {
        "zh-HK": "對邊鎖出 $AD = 8k$，漏斗 $\\triangle BEF \\sim \\triangle DAF$ 立即接出斜線 $EF : FA = 5m : 8m$",
        en: "Opposite side $AD = 8k$ and $\\triangle BEF \\sim \\triangle DAF$ lock slanted segments $EF : FA = 5m : 8m$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "平行四邊形「對角線平分＋大減小」經典結構：先由 $5:8$ 算出小角 $75$ 與上角 $192$，半塊 $312 - 75 = 237$ 一擊命中！",
    en: "Classic diagonal split + subtraction: find $\\triangle BEF = 75$ and $\\triangle DAF = 192$, then $\\triangle BCD (312) - 75 = 237$!",
  },
};
