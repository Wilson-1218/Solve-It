import type { LabPrototype } from "../types.ts";

export const Q_2015_P2_Q17: LabPrototype = {
  id: "dse-2015-p2-q17",
  questionId: "dse-2015-p2-q17",
  wave: 4,
  topicIds: ["jr-23", "jr-19"],
  strategy: "ratio-area",
  badge: {
    "zh-HK": "面積比例 · 建尺傳遞",
    en: "Area Ratios · Scale & Propagate",
  },
  title: {
    "zh-HK": "2015 P2 Q17 · 面積比例 · 平行四邊形雙延線",
    en: "2015 P2 Q17 · Area Ratios · Parallelogram & Twin Extensions",
  },
  topicTag: {
    "zh-HK": "jr-23 / jr-19 雙漏斗相似與同高轉移",
    en: "jr-23 / jr-19 Twin Hourglass Similarity",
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
      text: { "zh-HK": "。$E$ 是 $CD$ 上的一點，使得 ", en: ". $E$ is a point lying on $CD$ such that " },
    },
    {
      text: { "zh-HK": "$DE : EC = 2 : 3$", en: "$DE : EC = 2 : 3$" },
      givenId: "g-de-ec",
    },
    {
      text: {
        "zh-HK": "。$AD$ 的延長線與 $BE$ 的延長線相交於 $F$。$AE$ 的延長線與 $BC$ 的延長線相交於 $G$。若 ",
        en: ". $AD$ produced and $BE$ produced meet at $F$, while $AE$ produced and $BC$ produced meet at $G$. If ",
      },
    },
    {
      text: { "zh-HK": "$\\triangle DEF$ 的面積是 $8\\,\\mathrm{cm}^2$", en: "the area of $\\triangle DEF$ is $8\\,\\mathrm{cm}^2$" },
      givenId: "g-area-def",
    },
    {
      text: { "zh-HK": "，則", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\triangle CEG$ 的面積是", en: "the area of $\\triangle CEG$ is" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-abcd": {
      id: "g-abcd",
      caption: { "zh-HK": "ABCD 是平行四邊形 (AD // BC)", en: "ABCD is a parallelogram (AD // BC)" },
      polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
      segments: [
        { a: "A", b: "D", tone: "primary", parallelCount: 1 },
        { a: "B", b: "C", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-de-ec": {
      id: "g-de-ec",
      caption: { "zh-HK": "DE : EC = 2 : 3", en: "DE : EC = 2 : 3" },
      segments: [
        { a: "D", b: "E", tone: "primary", label: "2k", labelOffset: [-22, 6] },
        { a: "E", b: "C", tone: "primary", label: "3k", labelOffset: [-22, 6] },
      ],
    },
    "g-area-def": {
      id: "g-area-def",
      caption: { "zh-HK": "已知 △DEF 面積 = 8 cm²", en: "Given Area(△DEF) = 8 cm²" },
      polygons: [
        { points: ["D", "E", "F"], tone: "primary", label: "8 cm²", labelOffset: [0, -4] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-ceg",
    caption: { "zh-HK": "所求 △CEG 的面積", en: "Target area of △CEG" },
    polygons: [{ points: ["C", "E", "G"], tone: "target", label: "?", labelOffset: [0, 6] }],
  },
  partLabels: {
    setup: { "zh-HK": "① 建立比例尺", en: "① Build Ratio Scale" },
    solve: { "zh-HK": "② 面積傳遞推演", en: "② Area Propagation" },
  },
  frames: [
    // ── Part 1: Pure Ratio Scale ─────────────────────────────────────────────
    {
      id: "s1-de-ec",
      phase: "setup",
      subtitle: {
        "zh-HK": "先標好分點 $DE = 2k, EC = 3k$；由於 $ABCD$ 為平行四邊形，$AD // BC$ 且 $DF // BG$！",
        en: "Mark $DE = 2k, EC = 3k$; parallelogram $ABCD$ ensures $AD // BC$ and collinear extensions $DF // BG$!",
      },
      highlight: {
        id: "h-s1-de-ec",
        caption: { "zh-HK": "標出斜邊比 DE : EC = 2k : 3k", en: "Mark slanted edge ratio 2k : 3k" },
        segments: [
          { a: "D", b: "E", tone: "primary", label: "2k", labelOffset: [-22, 6] },
          { a: "E", b: "C", tone: "primary", label: "3k", labelOffset: [-22, 6] },
          { a: "A", b: "F", tone: "secondary", parallelCount: 1 },
          { a: "B", b: "G", tone: "secondary", parallelCount: 1 },
        ],
      },
      callout: {
        theorem: { zh: "平行四邊形對邊", en: "opp. sides of //gram" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "D", b: "E", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [-22, 6] },
          { a: "E", b: "C", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [-22, 6] },
        ],
      },
    },
    {
      id: "s2-sim-df-bc",
      phase: "setup",
      subtitle: {
        "zh-HK": "利用右上漏斗 $\\triangle DEF \\sim \\triangle CEB$（$2k : 3k$），把平行四邊形底邊與延伸段 $DF : BC$ 換成第二組比例尺！",
        en: "Using hourglass $\\triangle DEF \\sim \\triangle CEB$ ($2k : 3k$), lock the horizontal scale $DF : BC$!",
      },
      highlight: {
        id: "h-s2-df-bc",
        caption: { "zh-HK": "漏斗相似 △DEF ~ △CEB 鎖定水平線段", en: "Hourglass △DEF ~ △CEB locks horizontal bases" },
        polygons: [
          { points: ["D", "E", "F"], tone: "primary" },
          { points: ["C", "E", "B"], tone: "secondary", dashed: true },
        ],
        segments: [
          { a: "D", b: "F", tone: "primary", parallelCount: 1 },
          { a: "B", b: "C", tone: "secondary", parallelCount: 1 },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "D", b: "F", offset: [0, 0] },
            to: { kind: "segment", a: "B", b: "C", offset: [0, 0] },
            tone: "secondary",
            dashed: true,
            curve: 34,
            label: "2 : 3",
          },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形 (AAA)", en: "AAA" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2015-q17-ad",
        prompt: {
          "zh-HK": "動動腦：若按 $\\triangle DEF \\sim \\triangle CEB$ 設 $DF = 2m$、$BC = 3m$，則左上方對邊 $AD$ 的長度是幾多 $m$？",
          en: "Think: If $\\triangle DEF \\sim \\triangle CEB$ gives $DF = 2m$ and $BC = 3m$, how many $m$ is $AD$?",
        },
        options: [
          {
            id: "opt-2m",
            label: { "zh-HK": "$AD = 2m$", en: "$AD = 2m$" },
            correct: false,
            hint: {
              "zh-HK": "$2m$ 是向右延出去的 $DF$，$AD$ 是平行四邊形對邊，等於 $BC$ 啊！",
              en: "$2m$ is the extension $DF$; opposite side $AD$ equals $BC$!",
            },
          },
          {
            id: "opt-5m",
            label: { "zh-HK": "$AD = 5m$", en: "$AD = 5m$" },
            correct: false,
            hint: {
              "zh-HK": "$5m$ 是整條 $AF = AD + DF$ 的總長，不是單段 $AD$！",
              en: "$5m$ is the combined segment $AF = AD + DF$, not $AD$ alone!",
            },
          },
          {
            id: "opt-3m",
            label: { "zh-HK": "$AD = 3m$", en: "$AD = 3m$" },
            correct: true,
            hint: {
              "zh-HK": "答對了！$AD = BC = 3m$，馬上串起頂邊 $AD : DF = 3m : 2m$！",
              en: "Spot on! $AD = BC = 3m$, directly chaining top segments $AD : DF = 3m : 2m$!",
            },
          },
        ],
      },
      persistOverlay: {
        segments: [
          { a: "D", b: "E", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [-22, 6] },
          { a: "E", b: "C", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [-22, 6] },
          { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "3m", labelOffset: [0, -18] },
          { a: "D", b: "F", tone: "primary", strokeHidden: true, label: "2m", labelOffset: [0, -18] },
          { a: "B", b: "C", tone: "primary", strokeHidden: true, label: "3m", labelOffset: [0, 18] },
        ],
      },
    },
    {
      id: "s3-sim-dea-ceg",
      phase: "setup",
      subtitle: {
        "zh-HK": "同時鎖定目標橋樑：因 $AD // CG$，第二對漏斗 $\\triangle DEA \\sim \\triangle CEG$，對應邊比同樣是 $2k : 3k$！",
        en: "Also spot our bridge: $AD // CG$ gives hourglass $\\triangle DEA \\sim \\triangle CEG$ with side ratio $2k : 3k$!",
      },
      highlight: {
        id: "h-s3-sim-ceg",
        caption: { "zh-HK": "第二組漏斗相似 △DEA ~ △CEG", en: "Second hourglass △DEA ~ △CEG" },
        polygons: [
          { points: ["D", "E", "A"], tone: "primary" },
          { points: ["C", "E", "G"], tone: "secondary", dashed: true },
        ],
        segments: [
          { a: "A", b: "D", tone: "primary", parallelCount: 1 },
          { a: "C", b: "G", tone: "secondary", parallelCount: 1 },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形 (AAA)", en: "AAA" },
        tone: "secondary",
      },
      isRatioScalePersist: true,
    },

    // ── Part 2: Atomic Area Propagation ──────────────────────────────────────
    {
      id: "f1-dea",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：$\\triangle DEA$ 與已知 $\\triangle DEF$（$8\\,\\mathrm{cm}^2$）共頂點 $E$ 且底邊共線，沿頂邊比 $3m : 2m$ 算出 $\\triangle DEA$！",
        en: "Step 1: $\\triangle DEA$ and $\\triangle DEF$ ($8\\,\\mathrm{cm}^2$) share vertex $E$ along $AF$ ($3m : 2m$), giving $\\triangle DEA$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle DEA) = 8 \\times \\frac{3m}{2m} = 12\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle DEA) = 8 \\times \\frac{3m}{2m} = 12\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f1-dea",
        caption: { "zh-HK": "同高底比 3m : 2m 得 △DEA = 12 cm²", en: "Base ratio 3m : 2m gives △DEA = 12 cm²" },
        polygons: [
          { points: ["D", "E", "F"], tone: "primary", label: "8 cm²", labelOffset: [0, -4] },
          { points: ["D", "E", "A"], tone: "derived", label: "12 cm²", labelOffset: [0, -2] },
        ],
        segments: [
          { a: "A", b: "D", tone: "derived" },
          { a: "D", b: "F", tone: "primary" },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["D", "E", "F"], offset: [-12, 4] },
            to: { kind: "polygon", points: ["D", "E", "A"], offset: [18, 4] },
            tone: "derived",
            curve: -30,
            label: "× 3/2",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["D", "E", "F"], tone: "primary", strokeHidden: true, label: "8 cm²", labelOffset: [0, -4] },
          { points: ["D", "E", "A"], tone: "derived", strokeHidden: true, label: "12 cm²", labelOffset: [0, -2] },
        ],
      },
    },
    {
      id: "f2-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：由 $\\triangle DEA \\sim \\triangle CEG$（邊比 $2k : 3k$），面積按平方比 $(3/2)^2$ 放大，即得所求 $\\triangle CEG$！（選 D）",
        en: "Step 2: $\\triangle DEA \\sim \\triangle CEG$ ($2k : 3k$); scale by $(3/2)^2$ to find $\\triangle CEG$! (Ans: D)",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle CEG) = 12 \\times \\left(\\frac{3}{2}\\right)^2 = 12 \\times \\frac{9}{4} = 27\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle CEG) = 12 \\times \\left(\\frac{3}{2}\\right)^2 = 12 \\times \\frac{9}{4} = 27\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f2-ceg",
        caption: { "zh-HK": "相似面積平方倍得 △CEG = 27 cm²", en: "Final target △CEG = 27 cm²" },
        polygons: [
          { points: ["D", "E", "A"], tone: "secondary", dashed: true, label: "12 cm²", labelOffset: [0, -2] },
          { points: ["C", "E", "G"], tone: "target", label: "27 cm²", labelOffset: [0, 6] },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["D", "E", "A"], offset: [24, -4] },
            to: { kind: "polygon", points: ["C", "E", "G"], offset: [-12, -22] },
            tone: "target",
            curve: -52,
            label: "× 9/4",
          },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形面積比", en: "ratio of areas of ~ △s = (ratio of sides)²" },
        tone: "target",
      },
      persistOverlay: {
        polygons: [
          { points: ["C", "E", "G"], tone: "target", label: "27 cm²", labelOffset: [0, 6] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "雙漏斗橋", en: "Twin Hourglass" },
      text: {
        "zh-HK": "第一對漏斗鎖出頂邊 $AD : DF = 3m : 2m$，第二對漏斗 $\\triangle DEA \\sim \\triangle CEG$ 邊比為 $2k : 3k$",
        en: "First hourglass locks $AD : DF = 3m : 2m$, then $\\triangle DEA \\sim \\triangle CEG$ carries side ratio $2k : 3k$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "零輔助線兩步瞬殺！先用頂邊 $3:2$ 把 $\\triangle DEF(8)$ 換成 $\\triangle DEA(12)$，再平方倍 $(3/2)^2$ 直達 $\\triangle CEG = 27$！",
    en: "Two-step kill with zero aux lines: $8 \\times \\frac{3}{2} = 12$ for $\\triangle DEA$, then $12 \\times (\\frac{3}{2})^2 = 27$!",
  },
};
