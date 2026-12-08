import type { LabPrototype } from "../types.ts";

export const Q_2025_P2_Q17: LabPrototype = {
  id: "dse-2025-p2-q17",
  questionId: "dse-2025-p2-q17",
  wave: 2,
  topicIds: ["jr-23", "jr-19"],
  strategy: "ratio-area",
  badge: {
    "zh-HK": "面積比例 · 建尺傳遞",
    en: "Area Ratios · Scale & Propagate",
  },
  title: {
    "zh-HK": "2025 P2 Q17 · 面積比例 · 平行四邊形與延伸線",
    en: "2025 P2 Q17 · Area Ratios · Parallelogram & Produced Lines",
  },
  topicTag: {
    "zh-HK": "jr-23 / jr-19 相似與平行四邊形面積",
    en: "jr-23 / jr-19 Similarity & Parallelogram Areas",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$ABCD$ 為一平行四邊形", en: "$ABCD$ is a parallelogram" },
      givenId: "g-abcd",
    },
    {
      text: { "zh-HK": "。令 $E$、$F$ 及 $G$ 分別為位於 $AB$、$AD$ 及 $CD$ 上的點，使得 ", en: ". Let $E$, $F$ and $G$ be points on $AB$, $AD$ and $CD$ respectively such that " },
    },
    {
      text: { "zh-HK": "$BE = 3AE$", en: "$BE = 3AE$" },
      givenId: "g-be-3ae",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: { "zh-HK": "$2DF = 3AF$", en: "$2DF = 3AF$" },
      givenId: "g-df-af",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$DG = 2CG$", en: "$DG = 2CG$" },
      givenId: "g-dg-2cg",
    },
    {
      text: { "zh-HK": "。已知 $BC$ 的延線與 $EG$ 的延線相交於點 $H$。若 ", en: ". It is given that $BC$ produced and $EG$ produced meet at $H$. If " },
    },
    {
      text: { "zh-HK": "$\\triangle CGH$ 的面積為 $16\\,\\mathrm{cm}^2$", en: "the area of $\\triangle CGH$ is $16\\,\\mathrm{cm}^2$" },
      givenId: "g-area-cgh",
    },
    {
      text: { "zh-HK": "，則", en: ", then " },
    },
    {
      text: { "zh-HK": "四邊形 $DFEG$ 的面積為", en: "the area of quadrilateral $DFEG$ is" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-abcd": {
      id: "g-abcd",
      caption: { "zh-HK": "ABCD 為平行四邊形", en: "ABCD is a parallelogram" },
      polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
      segments: [
        { a: "A", b: "B", tone: "primary", parallelCount: 1 },
        { a: "D", b: "C", tone: "primary", parallelCount: 1 },
        { a: "A", b: "D", tone: "primary", parallelCount: 2 },
        { a: "B", b: "C", tone: "primary", parallelCount: 2 },
      ],
    },
    "g-be-3ae": {
      id: "g-be-3ae",
      caption: { "zh-HK": "AE : EB = 1 : 3", en: "AE : EB = 1 : 3" },
      segments: [
        { a: "A", b: "E", tone: "primary", label: "1", labelOffset: [0, 18] },
        { a: "E", b: "B", tone: "primary", label: "3", labelOffset: [0, 18] },
      ],
    },
    "g-df-af": {
      id: "g-df-af",
      caption: { "zh-HK": "AF : FD = 2 : 3", en: "AF : FD = 2 : 3" },
      segments: [
        { a: "A", b: "F", tone: "primary", label: "2", labelOffset: [-22, -4] },
        { a: "F", b: "D", tone: "primary", label: "3", labelOffset: [-22, -4] },
      ],
    },
    "g-dg-2cg": {
      id: "g-dg-2cg",
      caption: { "zh-HK": "CG : GD = 1 : 2", en: "CG : GD = 1 : 2" },
      segments: [
        { a: "C", b: "G", tone: "primary", label: "1", labelOffset: [0, -18] },
        { a: "G", b: "D", tone: "primary", label: "2", labelOffset: [0, -18] },
      ],
    },
    "g-area-cgh": {
      id: "g-area-cgh",
      caption: { "zh-HK": "已知 △CGH 面積 = 16 cm²", en: "Given Area(△CGH) = 16 cm²" },
      polygons: [{ points: ["C", "G", "H"], tone: "primary", label: "16 cm²", labelOffset: [0, 4] }],
    },
  },
  targetHighlight: {
    id: "h-target-dfeg",
    caption: { "zh-HK": "所求四邊形 DFEG 的面積", en: "Target area of quadrilateral DFEG" },
    polygons: [{ points: ["D", "F", "E", "G"], tone: "target", label: "?", labelOffset: [10, -6] }],
  },
  partLabels: {
    setup: { "zh-HK": "① 建立比例尺", en: "① Build Ratio Scale" },
    solve: { "zh-HK": "② 面積傳遞推演", en: "② Area Propagation" },
  },
  frames: [
    // ── Part 1: Build Pure Edge Ratio Scale (NO Area / 面積 anywhere!) ─────
    {
      id: "s1-split-ab-cd",
      phase: "setup",
      subtitle: {
        "zh-HK": "$AB$ 被分成 $1 + 3 = 4$ 份，對邊 $CD$ 被分成 $1 + 2 = 3$ 份；先讀出兩邊各自比例。",
        en: "$AB$ is split into $1 + 3 = 4$ parts while opposite $CD$ is split into $1 + 2 = 3$ parts.",
      },
      formula: {
        "zh-HK": "$AE : EB = 1 : 3\\;(\\text{共 }4\\text{ 份}),\\quad CG : GD = 1 : 2\\;(\\text{共 }3\\text{ 份})$",
        en: "$AE : EB = 1 : 3\\;(4\\text{ parts}),\\quad CG : GD = 1 : 2\\;(3\\text{ parts})$",
      },
      highlight: {
        id: "h-s1-ab-cd",
        caption: { "zh-HK": "對邊 AB 與 CD 各自比例", en: "Individual ratios on opposite sides AB & CD" },
        segments: [
          { a: "A", b: "E", tone: "primary", label: "1", labelOffset: [0, 18] },
          { a: "E", b: "B", tone: "primary", label: "3", labelOffset: [0, 18] },
          { a: "C", b: "G", tone: "secondary", label: "1", labelOffset: [0, -18] },
          { a: "G", b: "D", tone: "secondary", label: "2", labelOffset: [0, -18] },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "A", b: "B", offset: [0, -6] },
            to: { kind: "segment", a: "D", b: "C", offset: [0, 6] },
            tone: "secondary",
            dashed: true,
            curve: 40,
          },
        ],
      },
      callout: {
        theorem: { zh: "平行四邊形對邊", en: "opp. sides of //gram" },
        tone: "primary",
      },
    },
    {
      id: "s2-unify-cp",
      phase: "setup",
      subtitle: {
        "zh-HK": "因為平行四邊形對邊 $AB = CD$，準備把 $4$ 份與 $3$ 份統一在同一把比例尺上！",
        en: "Since opposite sides $AB = CD$, let's align $4$ parts and $3$ parts on a single integer scale!",
      },
      highlight: {
        id: "h-s2-unify",
        caption: { "zh-HK": "統一平行四邊形對邊 AB = CD", en: "Unify opposite equal bases AB = CD" },
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1 },
          { a: "D", b: "C", tone: "secondary", parallelCount: 1 },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "A", b: "B", offset: [10, 0] },
            to: { kind: "segment", a: "D", b: "C", offset: [10, 0] },
            tone: "primary",
            dashed: true,
            curve: -45,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "統一對邊比例尺", en: "Unify equal bases AB = CD" },
        tone: "primary",
      },
      checkpoint: {
        id: "cp-2025-q17-scale",
        prompt: {
          "zh-HK": "動動腦：$AB$ 共 $4$ 份、$CD$ 共 $3$ 份，應設 $AB = CD$ 為幾多 $k$ 才能讓每段皆為整數？",
          en: "Think: $AB$ has $4$ parts and $CD$ has $3$ parts — what integer $k$ should $AB = CD$ be?",
        },
        options: [
          {
            id: "opt-6k",
            label: { "zh-HK": "設 $AB = CD = 6k$", en: "Let $AB = CD = 6k$" },
            correct: false,
            hint: {
              "zh-HK": "$6$ 不能被 $4$ 整除，算 $AE$ 時會變成分數！",
              en: "$6$ is not divisible by $4$, leaving $AE$ as a fraction!",
            },
          },
          {
            id: "opt-8k",
            label: { "zh-HK": "設 $AB = CD = 8k$", en: "Let $AB = CD = 8k$" },
            correct: false,
            hint: {
              "zh-HK": "$8$ 能分成 $4$ 份，但無法整除 $CD$ 的 $3$ 份！",
              en: "$8$ splits cleanly by $4$, but not by $CD$'s $3$ parts!",
            },
          },
          {
            id: "opt-12k",
            label: { "zh-HK": "設 $AB = CD = 12k$", en: "Let $AB = CD = 12k$" },
            correct: true,
            hint: {
              "zh-HK": "答對！設 $12k$ 後立即得出 $AE = 3k, EB = 9k, CG = 4k, GD = 8k$ 全整數！",
              en: "Spot on! Setting $12k$ yields clean integers $AE = 3k, EB = 9k, CG = 4k, GD = 8k$!",
            },
          },
        ],
      },
    },
    {
      id: "s3-sim-bc-scale",
      phase: "setup",
      subtitle: {
        "zh-HK": "$CG // EB$ 令 $\\triangle CGH \\sim \\triangle BEH$，得 $CH : BH = 4k : 9k = 4 : 9$，配合 $AF : FD = 2 : 3$ 釘好兩組比例尺！",
        en: "$CG // EB$ gives $\\triangle CGH \\sim \\triangle BEH$, so $CH : BH = 4k : 9k = 4 : 9$, pairing with $AF : FD = 2 : 3$!",
      },
      visualRatioAlign: [
        { left: "AB = CD = 12k", multiplier: "\\implies", right: "3k, 9k \\mid 4k, 8k", highlightToken: "12k" },
        { left: "CH : BH = 4 : 9", multiplier: "CB = 5m", right: "AF:FD:CH = 2m:3m:4m", highlightToken: "4m" },
      ],
      highlight: {
        id: "h-s3-sim-bc",
        caption: { "zh-HK": "相似與平行邊完整比例尺", en: "Complete scale across horizontal and slanted edges" },
        polygons: [
          { points: ["C", "G", "H"], tone: "secondary" },
          { points: ["B", "E", "H"], tone: "primary" },
        ],
        segments: [
          { a: "C", b: "G", tone: "secondary", parallelCount: 1 },
          { a: "E", b: "B", tone: "primary", parallelCount: 1 },
          { a: "A", b: "F", tone: "primary" },
          { a: "F", b: "D", tone: "primary" },
          { a: "B", b: "C", tone: "primary" },
          { a: "C", b: "H", tone: "secondary" },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "C", b: "G", offset: [0, 0] },
            to: { kind: "segment", a: "E", b: "B", offset: [0, 0] },
            tone: "secondary",
            dashed: true,
            curve: 32,
            label: "4 : 9",
          },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形 (AAA)", en: "AAA" },
        tone: "secondary",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "E", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, 20] },
          { a: "E", b: "B", tone: "primary", strokeHidden: true, label: "9k", labelOffset: [0, 20] },
          { a: "C", b: "G", tone: "primary", strokeHidden: true, label: "4k", labelOffset: [0, -18] },
          { a: "G", b: "D", tone: "primary", strokeHidden: true, label: "8k", labelOffset: [0, -18] },
          { a: "A", b: "F", tone: "primary", strokeHidden: true, label: "2m", labelOffset: [-24, -4] },
          { a: "F", b: "D", tone: "primary", strokeHidden: true, label: "3m", labelOffset: [-24, -4] },
          { a: "B", b: "C", tone: "primary", strokeHidden: true, label: "5m", labelOffset: [-24, 2] },
          { a: "C", b: "H", tone: "primary", strokeHidden: true, label: "4m", labelOffset: [26, 4] },
        ],
      },
      isRatioScalePersist: true,
    },

    // ── Part 2: Atomic Area Propagation ──────────────────────────────────────
    {
      id: "f1-ebh",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：由 $\\triangle CGH \\sim \\triangle BEH$ 且邊比為 $4 : 9$，面積比等於邊比平方，算出 $\\triangle BEH$！",
        en: "Step 1: Since $\\triangle CGH \\sim \\triangle BEH$ with side ratio $4 : 9$, square the ratio to find $\\triangle BEH$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle BEH) = 16 \\times \\left(\\frac{9}{4}\\right)^2 = 16 \\times \\frac{81}{16} = 81\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle BEH) = 16 \\times \\left(\\frac{9}{4}\\right)^2 = 16 \\times \\frac{81}{16} = 81\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f1-ebh",
        caption: { "zh-HK": "相似面積比求得 △BEH = 81 cm²", en: "Area(△BEH) = 81 cm² via squared side ratio" },
        polygons: [
          { points: ["C", "G", "H"], tone: "primary", label: "16 cm²", labelOffset: [0, 4] },
          { points: ["E", "B", "H"], tone: "derived", label: "81 cm²", labelOffset: [164, -30], leader: true },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["C", "G", "H"], offset: [-12, 10] },
            to: { kind: "polygon", points: ["E", "B", "H"], offset: [-30, 30] },
            tone: "derived",
            curve: 44,
            label: "× 81/16",
          },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形面積比", en: "ratio of areas of ~ △s = (ratio of sides)²" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["C", "G", "H"], tone: "primary", strokeHidden: true, fillHidden: true, label: "16 cm²", labelOffset: [0, 4] },
          { points: ["E", "B", "H"], tone: "derived", strokeHidden: true, fillHidden: true, label: "△BEH = 81 cm²", labelOffset: [164, -30], leader: true },
        ],
      },
    },
    {
      id: "f2-ebcg",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：整塊 $\\triangle BEH$（$81$）扣去頂端 $\\triangle CGH$（$16$），得四邊形 $EBCG$ 面積。",
        en: "Step 2: Subtract top $\\triangle CGH$ ($16$) from $\\triangle BEH$ ($81$) to get quadrilateral $EBCG$.",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(EBCG) = 81 - 16 = 65\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(EBCG) = 81 - 16 = 65\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f2-ebcg",
        caption: { "zh-HK": "EBCG = 81 − 16 = 65 cm²", en: "Area(EBCG) = 81 − 16 = 65 cm²" },
        polygons: [
          { points: ["E", "B", "C", "G"], tone: "derived", label: "65 cm²", labelOffset: [-6, 4] },
          { points: ["C", "G", "H"], tone: "secondary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "大減小得 EBCG", en: "Subtract △CGH" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["E", "B", "C", "G"], tone: "derived", strokeHidden: true, label: "65 cm²", labelOffset: [-6, 4] },
        ],
      },
    },
    {
      id: "f3-ebc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：連輔助線 $EC$，從外框大三角形 $\\triangle BEH$（$81\\,\\mathrm{cm}^2$）沿青色底比 $5m : 9m$ 拆出 $\\triangle EBC$！",
        en: "Step 3: Draw $EC$ to split $\\triangle EBC$ from outer $\\triangle BEH$ ($81\\,\\mathrm{cm}^2$) using base ratio $5m : 9m$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle EBC) = \\mathrm{Area}(\\triangle BEH) \\times \\frac{5m}{9m} = 81 \\times \\frac{5}{9} = 45\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle EBC) = \\mathrm{Area}(\\triangle BEH) \\times \\frac{5m}{9m} = 81 \\times \\frac{5}{9} = 45\\,\\mathrm{cm}^2$",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "E", b: "C", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-f3-ebc",
        caption: { "zh-HK": "從 △BEH 拆出 △EBC = 45 cm²", en: "Split △EBC = 45 cm² from △BEH" },
        polygons: [
          { points: ["E", "B", "H"], tone: "secondary", dashed: true, fillHidden: true, label: "△BEH = 81 cm²", labelOffset: [164, -30], leader: true },
          { points: ["E", "B", "C"], tone: "derived", label: "45 cm²", labelOffset: [0, 8] },
        ],
        segments: [
          { a: "E", b: "C", tone: "auxiliary", dashed: true },
          { a: "B", b: "C", tone: "derived" },
          { a: "B", b: "H", tone: "secondary" },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["E", "B", "H"], offset: [152, -28] },
            to: { kind: "polygon", points: ["E", "B", "C"], offset: [12, -14] },
            tone: "derived",
            curve: 34,
            label: "× 5/9",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["E", "B", "C", "G"] },
        { kind: "polygon", points: ["C", "G", "H"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["E", "B", "C"], tone: "derived", strokeHidden: true, label: "45 cm²", labelOffset: [0, 8] },
        ],
      },
    },
    {
      id: "f4-abcd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：$\\triangle EBC$（底 $9k$）與平行四邊形 $ABCD$（底 $12k$）同高，乘 $2 \\times \\frac{12}{9}$ 即得整塊 $ABCD$！",
        en: "Step 4: $\\triangle EBC$ (base $9k$) shares the height of parallelogram $ABCD$ (base $12k$), giving total $ABCD$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(ABCD) = 2 \\times 45 \\times \\frac{12k}{9k} = 120\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(ABCD) = 2 \\times 45 \\times \\frac{12k}{9k} = 120\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f4-abcd",
        caption: { "zh-HK": "求得整塊平行四邊形 ABCD = 120 cm²", en: "Parallelogram ABCD = 120 cm²" },
        polygons: [
          { points: ["A", "B", "C", "D"], tone: "derived", label: "ABCD = 120 cm²", labelOffset: [-60, -28] },
          { points: ["E", "B", "C"], tone: "secondary", label: "45 cm²", labelOffset: [0, 8] },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["E", "B", "C"], offset: [-16, -6] },
            to: { kind: "polygon", points: ["A", "B", "C", "D"], offset: [-28, -22] },
            tone: "derived",
            curve: 30,
            label: "× 8/3",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
    },
    {
      id: "f5-aegd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：用整塊 $ABCD$（$120$）減去剛算出的右側 $EBCG$（$65$），立即鎖定左側梯形 $AEGD$！",
        en: "Step 5: Subtract $EBCG$ ($65$) from parallelogram $ABCD$ ($120$) to isolate left trapezium $AEGD$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(AEGD) = 120 - 65 = 55\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(AEGD) = 120 - 65 = 55\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f5-aegd",
        caption: { "zh-HK": "鎖定左側梯形 AEGD = 55 cm²", en: "Trapezium AEGD = 55 cm²" },
        polygons: [
          { points: ["A", "E", "G", "D"], tone: "derived", label: "55 cm²", labelOffset: [0, 0] },
          { points: ["E", "B", "C", "G"], tone: "secondary", label: "65 cm²", labelOffset: [-6, 4] },
        ],
      },
      callout: {
        custom: { "zh-HK": "扣去右側得 AEGD", en: "Subtract right region" },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["E", "B", "H"] },
        { kind: "polygon", points: ["E", "B", "C"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["A", "E", "G", "D"], tone: "derived", strokeHidden: true, label: "55 cm²", labelOffset: [0, 0] },
        ],
      },
    },
    {
      id: "f6-ade",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 6 步：連輔助線 $DE$；$\\triangle ADE$（底 $3k$）與 $\\triangle EBC$（底 $9k$）同夾於 $AB // DC$，面積按底比 $3k : 9k$！",
        en: "Step 6: Draw $DE$; $\\triangle ADE$ (base $3k$) and $\\triangle EBC$ (base $9k$) share height between $AB // DC$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle ADE) = 45 \\times \\frac{3k}{9k} = 15\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle ADE) = 45 \\times \\frac{3k}{9k} = 15\\,\\mathrm{cm}^2$",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "D", b: "E", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-f6-ade",
        caption: { "zh-HK": "同高底比 3k : 9k 得 △ADE = 15 cm²", en: "Equal heights (3k : 9k) give △ADE = 15 cm²" },
        polygons: [
          { points: ["E", "B", "C"], tone: "secondary", label: "45 cm²", labelOffset: [0, 8] },
          { points: ["A", "D", "E"], tone: "derived", label: "15 cm²", labelOffset: [6, 12] },
        ],
        segments: [
          { a: "D", b: "E", tone: "auxiliary", dashed: true },
          { a: "A", b: "E", tone: "derived" },
          { a: "E", b: "B", tone: "secondary" },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["E", "B", "C"], offset: [-16, 4] },
            to: { kind: "polygon", points: ["A", "D", "E"], offset: [18, 4] },
            tone: "derived",
            curve: 30,
            label: "× 1/3",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["A", "E", "G", "D"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["A", "D", "E"], tone: "derived", strokeHidden: true, label: "15 cm²", labelOffset: [6, 12] },
        ],
      },
    },
    {
      id: "f7-afe",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 7 步：沿斜邊青色比 $2m : 5m$，從 $\\triangle ADE$（$15$）拆出左上小角 $\\triangle AFE$！",
        en: "Step 7: Using $2m : 5m$ along $AD$, split $\\triangle AFE$ from $\\triangle ADE$ ($15$)!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle AFE) = 15 \\times \\frac{2m}{5m} = 6\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle AFE) = 15 \\times \\frac{2m}{5m} = 6\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f7-afe",
        caption: { "zh-HK": "拆出小角 △AFE = 6 cm²", en: "Split corner △AFE = 6 cm²" },
        polygons: [
          { points: ["A", "D", "E"], tone: "secondary", dashed: true, fillHidden: true, label: "△ADE = 15 cm²", labelOffset: [-38, -191], leader: true },
          { points: ["A", "F", "E"], tone: "derived", label: "6 cm²", labelOffset: [-92, 18], leader: true },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["A", "D", "E"], offset: [-80, -180] },
            to: { kind: "polygon", points: ["A", "F", "E"], offset: [8, -8] },
            tone: "derived",
            curve: 98,
            label: "× 2/5",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["A", "D", "E"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["A", "F", "E"], tone: "derived", strokeHidden: true, label: "6 cm²", labelOffset: [-92, 18], leader: true },
        ],
      },
    },
    {
      id: "f8-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 8 步：用梯形 $AEGD$（$55$）減去左下角 $\\triangle AFE$（$6$），即得所求四邊形 $DFEG$！（選 B）",
        en: "Step 8: Subtract $\\triangle AFE$ ($6$) from trapezium $AEGD$ ($55$) to obtain quadrilateral $DFEG$! (Ans: B)",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(DFEG) = 55 - 6 = 49\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(DFEG) = 55 - 6 = 49\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f8-final",
        caption: { "zh-HK": "得出所求四邊形 DFEG = 49 cm²", en: "Final quadrilateral DFEG = 49 cm²" },
        polygons: [
          { points: ["D", "F", "E", "G"], tone: "target", label: "49 cm²", labelOffset: [10, -6] },
          { points: ["A", "F", "E"], tone: "secondary", label: "6 cm²", labelOffset: [-92, 18], leader: true },
        ],
      },
      callout: {
        custom: { "zh-HK": "總塊扣去小角", en: "Subtract corner triangle" },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["A", "D", "E"] },
        { kind: "polygon", points: ["A", "F", "E"] },
        { kind: "polygon", points: ["E", "B", "C"] },
        { kind: "polygon", points: ["E", "B", "H"] },
        { kind: "polygon", points: ["C", "G", "H"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["D", "F", "E", "G"], tone: "target", label: "49 cm²", labelOffset: [10, -6] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "雙比例尺", en: "Dual Scale" },
      text: {
        "zh-HK": "對邊統一為 $AB = CD = 12k$（$3k, 9k$ ／ $4k, 8k$），再由 $\\triangle CGH \\sim \\triangle BEH$ 接出 $AF:FD:CB:CH = 2m:3m:5m:4m$",
        en: "Unify $AB = CD = 12k$ ($3k, 9k$ / $4k, 8k$), then $\\triangle CGH \\sim \\triangle BEH$ chains $AF:FD:CB:CH = 2m:3m:5m:4m$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "平行四邊形配外延線題：先統一對邊（$12k$）及斜邊（$m$）兩組無分數比例尺，再「先外框平方倍、後整體 $120$ 扣去 $EBCG$ 與小角 $AFE$」即穩解！",
    en: "Unify opposite sides ($12k$) and slanted segments ($m$) first, then scale up $\\triangle BEH$, find full parallelogram $120$, and subtract $EBCG$ and corner $\\triangle AFE$.",
  },
};
