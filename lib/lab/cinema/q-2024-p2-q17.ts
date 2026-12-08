import type { LabPrototype } from "../types.ts";

export const Q_2024_P2_Q17: LabPrototype = {
  id: "dse-2024-p2-q17",
  questionId: "dse-2024-p2-q17",
  wave: 2,
  topicIds: ["jr-23", "jr-19"],
  strategy: "ratio-area",
  badge: {
    "zh-HK": "面積比例 · 建尺傳遞",
    en: "Area Ratios · Scale & Propagate",
  },
  title: {
    "zh-HK": "2024 P2 Q17 · 面積比例 · 正方形與平行線",
    en: "2024 P2 Q17 · Area Ratios · Square & Parallel Lines",
  },
  topicTag: {
    "zh-HK": "jr-23 / jr-19 正方形全等與相似",
    en: "jr-23 / jr-19 Square Congruence & Similarity",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$ABCD$ 是一個正方形", en: "$ABCD$ is a square" },
      givenId: "g-abcd",
    },
    {
      text: { "zh-HK": "。令 ", en: ". Let " },
    },
    {
      text: { "zh-HK": "$M$ 為 $BC$ 的中點", en: "$M$ be the mid-point of $BC$" },
      givenId: "g-m-mid",
    },
    {
      text: { "zh-HK": "。$E$ 是位於 $AD$ 上的一點，使得 ", en: ". $E$ is a point on $AD$ such that " },
    },
    {
      text: { "zh-HK": "$AE : ED = 3 : 1$", en: "$AE : ED = 3 : 1$" },
      givenId: "g-ae-ed",
    },
    {
      text: { "zh-HK": "。$F$ 是位於 $BC$ 的延線上的一點，使得 ", en: ". $F$ lies on $BC$ produced such that " },
    },
    {
      text: { "zh-HK": "$EF // AM$", en: "$EF // AM$" },
      givenId: "g-ef-am",
    },
    {
      text: { "zh-HK": "。$CD$ 與 $EF$ 相交於點 $G$，而 $AM$ 與 $BG$ 相交於點 $H$。若 ", en: ". $CD$ cuts $EF$ at $G$, while $AM$ cuts $BG$ at $H$. If " },
    },
    {
      text: { "zh-HK": "$\\triangle BMH$ 的面積是 $4\\,\\mathrm{cm}^2$", en: "the area of $\\triangle BMH$ is $4\\,\\mathrm{cm}^2$" },
      givenId: "g-area-bmh",
    },
    {
      text: { "zh-HK": "，則", en: ", then " },
    },
    {
      text: { "zh-HK": "梯形 $AEGH$ 的面積是", en: "the area of trapezium $AEGH$ is" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-abcd": {
      id: "g-abcd",
      caption: { "zh-HK": "ABCD 為正方形，四邊等長且四角 90°", en: "ABCD is a square (equal sides & 90° angles)" },
      polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
      segments: [
        { a: "A", b: "B", tone: "primary", tickCount: 1 },
        { a: "B", b: "C", tone: "primary", tickCount: 1 },
        { a: "C", b: "D", tone: "primary", tickCount: 1 },
        { a: "D", b: "A", tone: "primary", tickCount: 1 },
      ],
    },
    "g-m-mid": {
      id: "g-m-mid",
      caption: { "zh-HK": "M 為 BC 中點（BM = MC）", en: "M is the mid-point of BC (BM = MC)" },
      segments: [
        { a: "B", b: "M", tone: "primary", tickCount: 2 },
        { a: "M", b: "C", tone: "primary", tickCount: 2 },
      ],
      points: [{ id: "M", tone: "primary" }],
    },
    "g-ae-ed": {
      id: "g-ae-ed",
      caption: { "zh-HK": "AE : ED = 3 : 1", en: "AE : ED = 3 : 1" },
      segments: [
        { a: "A", b: "E", tone: "primary", label: "3", labelOffset: [0, -18] },
        { a: "E", b: "D", tone: "primary", label: "1", labelOffset: [0, -18] },
      ],
    },
    "g-ef-am": {
      id: "g-ef-am",
      caption: { "zh-HK": "EF // AM", en: "EF // AM" },
      segments: [
        { a: "A", b: "M", tone: "primary", parallelCount: 1 },
        { a: "E", b: "F", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-area-bmh": {
      id: "g-area-bmh",
      caption: { "zh-HK": "已知 △BMH 面積 = 4 cm²", en: "Given Area(△BMH) = 4 cm²" },
      polygons: [{ points: ["B", "M", "H"], tone: "primary", label: "4 cm²", labelOffset: [0, 6] }],
    },
  },
  targetHighlight: {
    id: "h-target-aegh",
    caption: { "zh-HK": "所求梯形 AEGH 的面積", en: "Target area of trapezium AEGH" },
    polygons: [{ points: ["A", "E", "G", "H"], tone: "target", label: "?", labelOffset: [0, 0] }],
  },
  partLabels: {
    setup: { "zh-HK": "① 建立比例尺", en: "① Build Ratio Scale" },
    solve: { "zh-HK": "② 面積傳遞推演", en: "② Area Propagation" },
  },
  frames: [
    // ── Part 1: Build Edge Scale + Discover G Midpoint + Perpendicularity ─────
    {
      id: "s1-scale-cp",
      phase: "setup",
      subtitle: {
        "zh-HK": "$AE : ED = 3 : 1$（共 $4$ 份），而 $M$ 是對邊 $BC$ 的中點（平分 $2$ 份）；統一正方形邊長最乾淨！",
        en: "$AE : ED = 3 : 1$ ($4$ parts), while $M$ bisects opposite side $BC$ ($2$ parts); let's unify the square side!",
      },
      highlight: {
        id: "h-s1-scale",
        caption: { "zh-HK": "統一正方形邊長比例尺", en: "Unify square side ratio scale" },
        segments: [
          { a: "A", b: "E", tone: "primary", label: "3", labelOffset: [0, -18] },
          { a: "E", b: "D", tone: "primary", label: "1", labelOffset: [0, -18] },
          { a: "B", b: "M", tone: "secondary", tickCount: 1 },
          { a: "M", b: "C", tone: "secondary", tickCount: 1 },
        ],
      },
      callout: {
        theorem: { zh: "正方形性質", en: "prop. of square" },
        tone: "primary",
      },
      checkpoint: {
        id: "cp-2024-q17-side",
        prompt: {
          "zh-HK": "動動腦：$AD$ 分成 $3 + 1 = 4$ 份、$BC$ 被中點 $M$ 平分，設正方形邊長為幾多 $k$ 即可免分數？",
          en: "Think: $AD$ has $3 + 1 = 4$ parts and $M$ halves $BC$ — what side length $k$ avoids fractions?",
        },
        options: [
          {
            id: "opt-2k",
            label: { "zh-HK": "設正方形邊長 $= 2k$", en: "Let square side $= 2k$" },
            correct: false,
            hint: {
              "zh-HK": "$2k$ 無法被 $AD$ 的 $4$ 份整除，會令 $ED$ 變成分數！",
              en: "$2k$ is not divisible by $4$, leaving $ED$ as a fraction!",
            },
          },
          {
            id: "opt-4k",
            label: { "zh-HK": "設正方形邊長 $= 4k$", en: "Let square side $= 4k$" },
            correct: true,
            hint: {
              "zh-HK": "對！立即得到 $AE = 3k, ED = k$ 及 $BM = MC = 2k$ 全整數！",
              en: "Exact! That gives $AE = 3k, ED = k$, and $BM = MC = 2k$ in clean integers!",
            },
          },
          {
            id: "opt-6k",
            label: { "zh-HK": "設正方形邊長 $= 6k$", en: "Let square side $= 6k$" },
            correct: false,
            hint: {
              "zh-HK": "$6k$ 也不能被 $4$ 整除，試試能同時被 $4$ 和 $2$ 整除的最小數。",
              en: "$6k$ is not divisible by $4$ — pick a multiple divisible by both $4$ and $2$.",
            },
          },
        ],
      },
    },
    {
      id: "s2-cf-pgram",
      phase: "setup",
      subtitle: {
        "zh-HK": "$AE // MF$ 且 $EF // AM$，故 $AEFM$ 是平行四邊形！得出 $MF = AE = 3k$，扣除 $MC = 2k$ 即得 $CF = k$。",
        en: "$AE // MF$ and $EF // AM$ make $AEFM$ a parallelogram! So $MF = AE = 3k$, leaving $CF = 3k - 2k = k$.",
      },
      formula: {
        "zh-HK": "$MF = AE = 3k \\Longrightarrow CF = 3k - 2k = k = ED$",
        en: "$MF = AE = 3k \\Longrightarrow CF = 3k - 2k = k = ED$",
      },
      highlight: {
        id: "h-s2-aefm",
        caption: { "zh-HK": "AEFM 為平行四邊形得 CF = k", en: "Parallelogram AEFM gives CF = k" },
        polygons: [{ points: ["A", "E", "F", "M"], tone: "secondary" }],
        segments: [
          { a: "A", b: "M", tone: "primary", parallelCount: 1 },
          { a: "E", b: "F", tone: "primary", parallelCount: 1 },
          { a: "A", b: "E", tone: "secondary" },
          { a: "M", b: "F", tone: "secondary" },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "A", b: "E", offset: [0, 0] },
            to: { kind: "segment", a: "M", b: "F", offset: [0, 0] },
            tone: "secondary",
            dashed: true,
            curve: 30,
          },
        ],
      },
      callout: {
        theorem: { zh: "平行四邊形對邊", en: "opp. sides of //gram" },
        tone: "secondary",
      },
    },
    {
      id: "s3-g-midpoint",
      phase: "setup",
      subtitle: {
        "zh-HK": "$CF = k = ED$ 且 $BF // AD$，因此 $\\triangle GCF \\cong \\triangle GDE\\;(\\mathrm{AAS})$，即 $G$ 正好是 $CD$ 中點！",
        en: "Since $CF = k = ED$ and $BF // AD$, $\\triangle GCF \\cong \\triangle GDE\\;(\\mathrm{AAS})$, so $G$ bisects $CD$!",
      },
      formula: {
        "zh-HK": "$\\triangle GCF \\cong \\triangle GDE\\;(\\mathrm{AAS}) \\Longrightarrow CG = GD = 2k$",
        en: "$\\triangle GCF \\cong \\triangle GDE\\;(\\mathrm{AAS}) \\Longrightarrow CG = GD = 2k$",
      },
      highlight: {
        id: "h-s3-g-mid",
        caption: { "zh-HK": "全等得 G 為 CD 中點 (CG = GD = 2k)", en: "Congruence proves CG = GD = 2k" },
        polygons: [
          { points: ["G", "C", "F"], tone: "secondary" },
          { points: ["G", "D", "E"], tone: "primary" },
        ],
        segments: [
          { a: "C", b: "F", tone: "secondary" },
          { a: "E", b: "D", tone: "primary" },
          { a: "C", b: "G", tone: "secondary", tickCount: 1 },
          { a: "G", b: "D", tone: "primary", tickCount: 1 },
        ],
      },
      callout: {
        theorem: { zh: "全等三角形 (AAS)", en: "AAS" },
        tone: "secondary",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "B", tone: "primary", strokeHidden: true, label: "4k", labelOffset: [-24, 0] },
          { a: "A", b: "E", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, -18] },
          { a: "E", b: "D", tone: "primary", strokeHidden: true, label: "k", labelOffset: [0, -18] },
          { a: "B", b: "M", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [0, 20] },
          { a: "M", b: "C", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [0, 20] },
          { a: "C", b: "F", tone: "primary", strokeHidden: true, label: "k", labelOffset: [0, 20] },
          { a: "C", b: "G", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [22, 0] },
          { a: "G", b: "D", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [22, 0] },
        ],
      },
      isRatioScalePersist: true,
    },
    {
      id: "s4-perp-h",
      phase: "setup",
      subtitle: {
        "zh-HK": "$\\triangle ABM$ 與 $\\triangle BCG$ 同為「$4k, 2k, 90^{\\circ}$」全等（$\\mathrm{SAS}$），互餘角推得 $AM \\perp BG$（$\\angle BHM = 90^{\\circ}$）！",
        en: "$\\triangle ABM \\cong \\triangle BCG\\;(\\mathrm{SAS})$ ($4k, 2k, 90^{\\circ}$), making $AM \\perp BG$ ($\\angle BHM = 90^{\\circ}$)!",
      },
      formula: {
        "zh-HK": "$\\triangle ABM \\cong \\triangle BCG\\;(\\mathrm{SAS}) \\Longrightarrow \\angle BHM = 90^{\\circ}$",
        en: "$\\triangle ABM \\cong \\triangle BCG\\;(\\mathrm{SAS}) \\Longrightarrow \\angle BHM = 90^{\\circ}$",
      },
      highlight: {
        id: "h-s4-perp",
        caption: { "zh-HK": "SAS 全等證得 AM ⊥ BG", en: "SAS congruence proves AM ⊥ BG" },
        polygons: [
          { points: ["A", "B", "M"], tone: "primary" },
          { points: ["B", "C", "G"], tone: "secondary" },
        ],
        angles: [
          { vertex: "H", arm1: "B", arm2: "M", tone: "target", rightAngle: true, radius: 14 },
        ],
      },
      callout: {
        theorem: { zh: "全等三角形 (SAS)", en: "SAS" },
        tone: "primary",
      },
      persistOverlay: {
        angles: [
          { vertex: "H", arm1: "B", arm2: "M", tone: "primary", rightAngle: true, radius: 14 },
        ],
      },
    },

    // ── Part 2: Atomic Area Propagation ──────────────────────────────────────
    {
      id: "f1-abh",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：直角三角形 $\\triangle BMH \\sim \\triangle ABH$（兩角相等），對應斜邊比 $BM : AB = 2k : 4k = 1 : 2$！",
        en: "Step 1: Right triangles $\\triangle BMH \\sim \\triangle ABH$ ($\\mathrm{AAA}$) have hypotenuse ratio $BM : AB = 2k : 4k = 1 : 2$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle ABH) = 4 \\times \\left(\\frac{4k}{2k}\\right)^2 = 4 \\times 4 = 16\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle ABH) = 4 \\times \\left(\\frac{4k}{2k}\\right)^2 = 4 \\times 4 = 16\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f1-abh",
        caption: { "zh-HK": "相似面積比求得 △ABH = 16 cm²", en: "Area(△ABH) = 16 cm² via ~ △s" },
        polygons: [
          { points: ["B", "M", "H"], tone: "primary", label: "4 cm²", labelOffset: [0, 6] },
          { points: ["A", "B", "H"], tone: "derived", label: "16 cm²", labelOffset: [4, 0] },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["B", "M", "H"], offset: [-12, -8] },
            to: { kind: "polygon", points: ["A", "B", "H"], offset: [10, 14] },
            tone: "derived",
            curve: -28,
            label: "× 4",
          },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形面積比", en: "ratio of areas of ~ △s = (ratio of sides)²" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["A", "B", "H"], tone: "derived", strokeHidden: true, label: "16 cm²", labelOffset: [4, 0] },
        ],
      },
    },
    {
      id: "f2-abm-abcd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：合併得 $\\triangle ABM = 4 + 16 = 20\\,\\mathrm{cm}^2$；且 $\\triangle BCG \\cong \\triangle ABM$ 同為 $20\\,\\mathrm{cm}^2$！",
        en: "Step 2: Combining gives $\\triangle ABM = 4 + 16 = 20\\,\\mathrm{cm}^2$, so congruent $\\triangle BCG$ is also $20\\,\\mathrm{cm}^2$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle ABM) = \\mathrm{Area}(\\triangle BCG) = 4 + 16 = 20\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle ABM) = \\mathrm{Area}(\\triangle BCG) = 4 + 16 = 20\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f2-abm-bcg",
        caption: { "zh-HK": "△ABM = △BCG = 20 cm²", en: "Area(△ABM) = Area(△BCG) = 20 cm²" },
        polygons: [
          { points: ["A", "B", "M"], tone: "secondary", label: "△ABM = 20 cm²", labelOffset: [-96, -10], leader: true },
          { points: ["B", "C", "G"], tone: "derived", label: "20 cm²", labelOffset: [34, 10] },
        ],
      },
      callout: {
        custom: { "zh-HK": "全等得 △BCG = 20", en: "Congruence gives △BCG = 20" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["B", "C", "G"], tone: "derived", strokeHidden: true, label: "20 cm²", labelOffset: [34, 10] },
        ],
      },
    },
    {
      id: "f3-square",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：$\\triangle ABM$ 佔底邊一半（$2k : 4k$）兼高度為正方形全高，故正方形面積為 $\\triangle ABM$ 的 $4$ 倍！",
        en: "Step 3: $\\triangle ABM$ takes half the base ($2k : 4k$) and full height, so square $ABCD$ is $4 \\times \\mathrm{Area}(\\triangle ABM)$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(ABCD) = 4 \\times 20 = 80\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(ABCD) = 4 \\times 20 = 80\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f3-square",
        caption: { "zh-HK": "整塊正方形 ABCD = 80 cm²", en: "Square ABCD = 80 cm²" },
        polygons: [
          { points: ["A", "B", "C", "D"], tone: "derived", label: "ABCD = 80 cm²", labelOffset: [-18, -32] },
          { points: ["A", "B", "M"], tone: "secondary", dashed: true, label: "20 cm²", labelOffset: [-96, -10], leader: true },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["A", "B", "M"], offset: [-70, -10] },
            to: { kind: "polygon", points: ["A", "B", "C", "D"], offset: [-16, -24] },
            tone: "derived",
            curve: 24,
            label: "× 4",
          },
        ],
      },
      callout: {
        theorem: { zh: "正方形性質", en: "prop. of square" },
        tone: "derived",
      },
    },
    {
      id: "f4-edg",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：看右上角 $\\triangle EDG$，兩直角邊分別佔正方形邊長的 $\\frac{1}{4}$（$k$）與 $\\frac{1}{2}$（$2k$）！",
        en: "Step 4: Corner $\\triangle EDG$ has legs $\\frac{1}{4}$ ($k$) and $\\frac{1}{2}$ ($2k$) of the square side!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle EDG) = 80 \\times \\frac{1}{2} \\times \\frac{k}{4k} \\times \\frac{2k}{4k} = 5\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle EDG) = 80 \\times \\frac{1}{2} \\times \\frac{k}{4k} \\times \\frac{2k}{4k} = 5\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f4-edg",
        caption: { "zh-HK": "右上角 △EDG = 5 cm²", en: "Corner △EDG = 5 cm²" },
        polygons: [
          { points: ["E", "D", "G"], tone: "derived", label: "5 cm²", labelOffset: [74, -6], leader: true },
        ],
      },
      callout: {
        theorem: { zh: "正方形性質", en: "prop. of square" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["E", "D", "G"], tone: "derived", strokeHidden: true, label: "5 cm²", labelOffset: [74, -6], leader: true },
        ],
      },
    },
    {
      id: "f5-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：從正方形 $ABCD$（$80$）扣去周圍三塊 $\\triangle ABH$（$16$）、$\\triangle BCG$（$20$）與 $\\triangle EDG$（$5$），即得 $AEGH$！（選 C）",
        en: "Step 5: Subtract the three outer triangles ($16$, $20$, $5$) from square $ABCD$ ($80$) to obtain $AEGH$! (Ans: C)",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(AEGH) = 80 - 16 - 20 - 5 = 39\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(AEGH) = 80 - 16 - 20 - 5 = 39\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f5-final",
        caption: { "zh-HK": "得出所求梯形 AEGH = 39 cm²", en: "Final trapezium AEGH = 39 cm²" },
        polygons: [
          { points: ["A", "E", "G", "H"], tone: "target", label: "39 cm²", labelOffset: [0, 0] },
        ],
      },
      callout: {
        custom: { "zh-HK": "正方形減三塊", en: "Square minus 3 triangles" },
        tone: "target",
      },
      persistOverlay: {
        polygons: [
          { points: ["A", "E", "G", "H"], tone: "target", label: "39 cm²", labelOffset: [0, 0] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "比例＋垂直", en: "Scale & ⊥" },
      text: {
        "zh-HK": "設正方形邊長 $= 4k$，由 $AEFM$ 與 $\\triangle GCF \\cong \\triangle GDE$ 得 $G$ 為中點，再以 $\\triangle ABM \\cong \\triangle BCG$ 證 $AM \\perp BG$",
        en: "Set side $= 4k$; parallelogram $AEFM$ & $\\triangle GCF \\cong \\triangle GDE$ prove $G$ bisects $CD$, and $\\triangle ABM \\cong \\triangle BCG$ proves $AM \\perp BG$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "正方形常見「一倍半邊直角網」：先定邊長 $4k$ 找出各點位置並證 $AM \\perp BG$，再算出整塊正方形 $80$ 扣去外圍三塊直角三角形即秒殺！",
    en: "Set square side $= 4k$, prove $G$ is midpoint and $AM \\perp BG$, scale up to full square $80$, then subtract the three outer right triangles.",
  },
};
