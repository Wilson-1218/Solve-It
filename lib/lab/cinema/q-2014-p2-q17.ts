import type { LabPrototype } from "../types.ts";

export const Q_2014_P2_Q17: LabPrototype = {
  id: "dse-2014-p2-q17",
  questionId: "dse-2014-p2-q17",
  wave: 4,
  topicIds: ["jr-23", "jr-19"],
  strategy: "ratio-area",
  badge: {
    "zh-HK": "面積比例 · 建尺傳遞",
    en: "Area Ratios · Scale & Propagate",
  },
  title: {
    "zh-HK": "2014 P2 Q17 · 面積比例 · 三角形與平行線",
    en: "2014 P2 Q17 · Area Ratios · Triangle & Parallel Lines",
  },
  topicTag: {
    "zh-HK": "jr-23 / jr-19 平行線間同底同高三角形",
    en: "jr-23 / jr-19 Equal Base Between Parallels",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖中，$B$ 為 $AC$ 上的一點使得 ", en: "In the figure, $B$ is a point lying on $AC$ such that " },
    },
    {
      text: { "zh-HK": "$AB : BC = 3 : 2$", en: "$AB : BC = 3 : 2$" },
      givenId: "g-ab-bc",
    },
    {
      text: { "zh-HK": "。已知 ", en: ". It is given that " },
    },
    {
      text: { "zh-HK": "$AE \\parallel BD$", en: "$AE \\parallel BD$" },
      givenId: "g-ae-bd",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$\\triangle BCD$ 的面積及 $\\triangle CDE$ 的面積分別為 $4\\,\\mathrm{cm}^2$ 及 $8\\,\\mathrm{cm}^2$", en: "the area of $\\triangle BCD$ and the area of $\\triangle CDE$ are $4\\,\\mathrm{cm}^2$ and $8\\,\\mathrm{cm}^2$ respectively" },
      givenId: "g-areas",
    },
    {
      text: { "zh-HK": "，則", en: ", then " },
    },
    {
      text: { "zh-HK": "梯形 $ABDE$ 的面積是", en: "the area of the trapezium $ABDE$ is" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-ab-bc": {
      id: "g-ab-bc",
      caption: { "zh-HK": "AB : BC = 3 : 2", en: "AB : BC = 3 : 2" },
      segments: [
        { a: "A", b: "B", tone: "primary", label: "3k", labelOffset: [0, 18] },
        { a: "B", b: "C", tone: "primary", label: "2k", labelOffset: [0, 18] },
      ],
    },
    "g-ae-bd": {
      id: "g-ae-bd",
      caption: { "zh-HK": "AE // BD 形成等高平行帶", en: "AE // BD forms a constant-height parallel strip" },
      segments: [
        { a: "A", b: "E", tone: "primary", parallelCount: 1 },
        { a: "B", b: "D", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-areas": {
      id: "g-areas",
      caption: { "zh-HK": "已知 △BCD = 4 cm²，△CDE = 8 cm²", en: "Given Area(△BCD) = 4 cm², Area(△CDE) = 8 cm²" },
      polygons: [
        { points: ["B", "C", "D"], tone: "primary", label: "4 cm²", labelOffset: [74, -6], leader: true },
        { points: ["C", "D", "E"], tone: "secondary", label: "8 cm²", labelOffset: [6, 0] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-abde",
    caption: { "zh-HK": "所求梯形 ABDE 的面積", en: "Target area of trapezium ABDE" },
    polygons: [{ points: ["A", "B", "D", "E"], tone: "target", label: "?", labelOffset: [-18, -4] }],
  },
  partLabels: {
    setup: { "zh-HK": "① 建立比例尺", en: "① Build Ratio Scale" },
    solve: { "zh-HK": "② 面積傳遞推演", en: "② Area Propagation" },
  },
  frames: [
    // ── Part 1: Pure Ratio Scale & Parallel Structure ─────────────────────────
    {
      id: "s1-base-scale",
      phase: "setup",
      subtitle: {
        "zh-HK": "標好底邊 $AB = 3k, BC = 2k$；同時間 $AE \\parallel BD$ 鎖定梯形兩平行邊，為跨區轉移鋪橋！",
        en: "Mark base segments $AB = 3k, BC = 2k$, while $AE \\parallel BD$ marks the parallel band!",
      },
      highlight: {
        id: "h-s1-base-scale",
        caption: { "zh-HK": "標出底比 3k : 2k 與平行線 AE // BD", en: "Base scale 3k : 2k and parallels AE // BD" },
        segments: [
          { a: "A", b: "B", tone: "primary", label: "3k", labelOffset: [0, 18] },
          { a: "B", b: "C", tone: "primary", label: "2k", labelOffset: [0, 18] },
          { a: "A", b: "E", tone: "secondary", parallelCount: 1 },
          { a: "B", b: "D", tone: "secondary", parallelCount: 1 },
        ],
      },
      callout: {
        custom: { "zh-HK": "底邊比與平行線", en: "Base ratio & parallels" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "B", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, 18] },
          { a: "B", b: "C", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [0, 18] },
        ],
      },
    },
    {
      id: "s2-parallel-band",
      phase: "setup",
      subtitle: {
        "zh-HK": "注意看線條 $BD$ 與對面平行線 $AE$：$AE$ 上的每一點到 $BD$ 的垂直距離完全相同！",
        en: "Notice the parallel strip between $BD$ and $AE$: every point on $AE$ sits at the exact same height above $BD$!",
      },
      highlight: {
        id: "h-s2-parallel",
        caption: { "zh-HK": "AE // BD 令頂點可沿 AE 自由滑動", en: "Vertex can slide along AE at fixed height" },
        segments: [
          { a: "A", b: "E", tone: "primary", parallelCount: 1 },
          { a: "B", b: "D", tone: "secondary", parallelCount: 1 },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "A", b: "E", offset: [-20, 26] },
            to: { kind: "segment", a: "A", b: "E", offset: [22, -28] },
            tone: "secondary",
            dashed: true,
            curve: -24,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "平行線間等距特性", en: "Constant parallel distance" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2014-q17-slide",
        prompt: {
          "zh-HK": "動動腦：因為 $AE \\parallel BD$，若以 $BD$ 為共同底邊，點 $A$ 與線 $AE$ 上哪一個頂點到 $BD$ 的垂直高完全相等？",
          en: "Think: Since $AE \\parallel BD$, with base $BD$, which vertex on line $AE$ has the same perpendicular height to $BD$ as point $A$?",
        },
        options: [
          {
            id: "opt-c",
            label: { "zh-HK": "點 $C$", en: "Point $C$" },
            correct: false,
            hint: {
              "zh-HK": "點 $C$ 在底線 $AC$ 另一側，並不在平行線 $AE$ 上啊！",
              en: "Point $C$ lies on the extension of $AB$, not on the parallel line $AE$!",
            },
          },
          {
            id: "opt-e",
            label: { "zh-HK": "點 $E$", en: "Point $E$" },
            correct: true,
            hint: {
              "zh-HK": "答對了！點 $A$ 與點 $E$ 都在平行線 $AE$ 上，因此同底 $BD$ 對應的高完全相同！",
              en: "Spot on! Both $A$ and $E$ lie on $AE \\parallel BD$, so they share the exact same height!",
            },
          },
          {
            id: "opt-d",
            label: { "zh-HK": "點 $D$", en: "Point $D$" },
            correct: false,
            hint: {
              "zh-HK": "點 $D$ 本身就在底邊 $BD$ 上，高是 $0$！",
              en: "Point $D$ is already an endpoint of base $BD$!",
            },
          },
        ],
      },
      isRatioScalePersist: true,
    },

    // ── Part 2: Atomic Area Propagation ──────────────────────────────────────
    {
      id: "f1-bda",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：連輔助線 $AD$；$\\triangle BDA$ 與已知 $\\triangle BCD$（$4\\,\\mathrm{cm}^2$）共頂點 $D$，按底比 $3k : 2k$ 算出 $\\triangle BDA$！",
        en: "Step 1: Draw $AD$; $\\triangle BDA$ and $\\triangle BCD$ ($4\\,\\mathrm{cm}^2$) share vertex $D$, giving $\\triangle BDA$ by $3k : 2k$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle BDA) = 4 \\times \\frac{3k}{2k} = 6\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle BDA) = 4 \\times \\frac{3k}{2k} = 6\\,\\mathrm{cm}^2$",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "A", b: "D", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-f1-bda",
        caption: { "zh-HK": "同高底比 3k : 2k 得 △BDA = 6 cm²", en: "Base ratio 3k : 2k gives △BDA = 6 cm²" },
        polygons: [
          { points: ["B", "C", "D"], tone: "primary", label: "4 cm²", labelOffset: [74, -6], leader: true },
          { points: ["A", "B", "D"], tone: "derived", label: "6 cm²", labelOffset: [-34, -28], leader: true },
        ],
        segments: [
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "C", tone: "primary" },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["B", "C", "D"], offset: [0, -6] },
            to: { kind: "polygon", points: ["A", "B", "D"], offset: [8, -6] },
            tone: "derived",
            curve: 28,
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
          { points: ["B", "C", "D"], tone: "primary", strokeHidden: true, label: "4 cm²", labelOffset: [74, -6], leader: true },
          { points: ["C", "D", "E"], tone: "secondary", strokeHidden: true, label: "8 cm²", labelOffset: [6, 0] },
        ],
      },
    },
    {
      id: "f2-bde",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：由 $AE \\parallel BD$ 同底同高變形（把頂點 $A$ 沿平行線移至 $E$），立即得 $\\triangle BDE = \\triangle BDA = 6\\,\\mathrm{cm}^2$！",
        en: "Step 2: Slide vertex $A$ along $AE \\parallel BD$ to $E$ (equal base & height), giving $\\triangle BDE = 6\\,\\mathrm{cm}^2$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle BDA) = 6\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle BDA) = 6\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f2-bde",
        caption: { "zh-HK": "平行線同底同高轉移至 △BDE = 6 cm²", en: "Shearing between parallels gives △BDE = 6 cm²" },
        polygons: [
          { points: ["A", "B", "D"], tone: "secondary", label: "6 cm²", labelOffset: [-34, -28], leader: true },
          { points: ["B", "D", "E"], tone: "derived", label: "6 cm²", labelOffset: [15, -10] },
        ],
        segments: [
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
          { a: "A", b: "E", tone: "primary", parallelCount: 1 },
          { a: "B", b: "D", tone: "primary", parallelCount: 1 },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["A", "B", "D"], offset: [-12, -16] },
            to: { kind: "polygon", points: ["B", "D", "E"], offset: [-12, -8] },
            tone: "derived",
            curve: 34,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "同底同高變形", en: "Same base between parallels" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["B", "D", "E"], tone: "derived", strokeHidden: true, label: "6 cm²", labelOffset: [15, -10] },
        ],
      },
    },
    {
      id: "f3-bce",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：觀察右側三塊合拼：$\\triangle BCE$ 剛好由 $\\triangle BCD(4)$、$\\triangle CDE(8)$ 與剛算出的 $\\triangle BDE(6)$ 組成，共 $18\\,\\mathrm{cm}^2$！",
        en: "Step 3: Combine the three right regions into $\\triangle BCE = 4 + 8 + 6 = 18\\,\\mathrm{cm}^2$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle BCE) = 4 + 8 + 6 = 18\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle BCE) = 4 + 8 + 6 = 18\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f3-bce",
        caption: { "zh-HK": "三塊合併得 △BCE = 18 cm²", en: "Merge right three parts into △BCE = 18 cm²" },
        polygons: [
          { points: ["B", "C", "E"], tone: "derived", fillHidden: true, label: "△BCE = 18 cm²", labelOffset: [113, -46], leader: true },
        ],
      },
      callout: {
        custom: { "zh-HK": "三塊合拼得 △BCE", en: "Sum parts for △BCE" },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["B", "C", "D"] },
        { kind: "polygon", points: ["C", "D", "E"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["B", "C", "E"], tone: "derived", strokeHidden: true, label: "18 cm²", labelOffset: [22, 16] },
        ],
      },
    },
    {
      id: "f4-abe",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：$\\triangle ABE$（底 $3k$）與 $\\triangle BCE$（底 $2k$）共頂點 $E$，按底比 $3 : 2$ 算出左半 $\\triangle ABE = 27\\,\\mathrm{cm}^2$！",
        en: "Step 4: $\\triangle ABE$ ($3k$) and $\\triangle BCE$ ($2k$) share vertex $E$, giving $\\triangle ABE = 27\\,\\mathrm{cm}^2$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle ABE) = 18 \\times \\frac{3k}{2k} = 27\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle ABE) = 18 \\times \\frac{3k}{2k} = 27\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f4-abe",
        caption: { "zh-HK": "同高底比 3k : 2k 得 △ABE = 27 cm²", en: "Base ratio 3k : 2k gives △ABE = 27 cm²" },
        polygons: [
          { points: ["B", "C", "E"], tone: "secondary", label: "△BCE = 18 cm²", labelOffset: [113, -46], leader: true },
          { points: ["A", "B", "E"], tone: "derived", label: "27 cm²", labelOffset: [-14, -6] },
        ],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "C", tone: "secondary" },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["B", "C", "E"], offset: [70, -57] },
            to: { kind: "polygon", points: ["A", "B", "E"], offset: [10, -56] },
            tone: "derived",
            curve: 42,
            label: "× 3/2",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["B", "D", "E"] },
        { kind: "polygon", points: ["B", "C", "E"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["A", "B", "E"], tone: "derived", strokeHidden: true, label: "27 cm²", labelOffset: [-14, -6] },
        ],
      },
    },
    {
      id: "f5-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：把左邊 $\\triangle ABE$（$27$）與剛轉移出的 $\\triangle BDE$（$6$）相加，即得所求梯形 $ABDE$！（選 D）",
        en: "Step 5: Add $\\triangle ABE$ ($27$) and $\\triangle BDE$ ($6$) to get trapezium $ABDE$! (Ans: D)",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(ABDE) = 27 + 6 = 33\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(ABDE) = 27 + 6 = 33\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f5-final",
        caption: { "zh-HK": "得出所求梯形 ABDE = 33 cm²", en: "Final trapezium ABDE = 33 cm²" },
        polygons: [
          { points: ["A", "B", "D", "E"], tone: "target", label: "33 cm²", labelOffset: [-18, -4] },
        ],
      },
      callout: {
        custom: { "zh-HK": "合併得梯形 ABDE", en: "Combine △ABE + △BDE" },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["A", "B", "E"] },
        { kind: "polygon", points: ["B", "D", "E"] },
        { kind: "polygon", points: ["B", "C", "E"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["A", "B", "D", "E"], tone: "target", label: "33 cm²", labelOffset: [-18, -4] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "平行變形", en: "Parallel Shear" },
      text: {
        "zh-HK": "$AE \\parallel BD$ 鎖定同底同高變形關鍵：$\\triangle BDA$ 與 $\\triangle BDE$ 面積必相等！",
        en: "$AE \\parallel BD$ guarantees equal-base parallel shearing: $\\mathrm{Area}(\\triangle BDA) = \\mathrm{Area}(\\triangle BDE)$!",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "DSE 罕見「同底等高平行拉頂」名題！先借 $AD$ 算出 $\\triangle BDA = 6$ 再沿 $AE \\parallel BD$ 移為 $\\triangle BDE = 6$，右湊 $18$、左放 $27$ 即成 $33$！",
    en: "Classic parallel shearing problem: find $\\triangle BDA = 6$, shear to $\\triangle BDE = 6$, sum right side $18$, scale left to $27$, and add $27 + 6 = 33$!",
  },
};
