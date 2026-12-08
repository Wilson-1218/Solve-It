import type { LabPrototype } from "../types.ts";

export const Q_2023_P2_Q17: LabPrototype = {
  id: "dse-2023-p2-q17",
  questionId: "dse-2023-p2-q17",
  wave: 2,
  topicIds: ["jr-23", "jr-19"],
  strategy: "ratio-area",
  badge: {
    "zh-HK": "面積比例 · 建尺列式",
    en: "Area Ratios · Scale & Equation",
  },
  title: {
    "zh-HK": "2023 P2 Q17 · 面積比例 · 平行四邊形與對角線",
    en: "2023 P2 Q17 · Area Ratios · Parallelogram & Diagonal",
  },
  topicTag: {
    "zh-HK": "jr-23 / jr-19 邊長比 1 : r 與二次方程",
    en: "jr-23 / jr-19 Edge Scale 1 : r & Quadratic",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$PQRS$ 為一平行四邊形", en: "$PQRS$ is a parallelogram" },
      givenId: "g-pqrs",
    },
    {
      text: { "zh-HK": "。令 $X$ 為位於 $PQ$ 上的一點。把 $PR$ 與 $SX$ 的交點記為 $Y$。若 ", en: ". Let $X$ be a point on $PQ$, and $Y$ be the intersection of $PR$ and $SX$. If " },
    },
    {
      text: { "zh-HK": "$\\triangle PXY$ 的面積", en: "the area of $\\triangle PXY$" },
      givenId: "g-pxy",
    },
    {
      text: { "zh-HK": "及", en: " and " },
    },
    {
      text: { "zh-HK": "四邊形 $QRYX$ 的面積", en: "the area of quadrilateral $QRYX$" },
      givenId: "g-qryx",
    },
    {
      text: { "zh-HK": "分別為 $32\\,\\mathrm{cm}^2$ 及 $58\\,\\mathrm{cm}^2$，則", en: " are $32\\,\\mathrm{cm}^2$ and $58\\,\\mathrm{cm}^2$ respectively, then " },
    },
    {
      text: { "zh-HK": "$\\triangle RSY$ 的面積為", en: "the area of $\\triangle RSY$ is" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-pqrs": {
      id: "g-pqrs",
      caption: { "zh-HK": "PQRS 為平行四邊形 (PQ // SR 且對角線 PR 平分面積)", en: "PQRS is a parallelogram (PQ // SR)" },
      polygons: [{ points: ["P", "Q", "R", "S"], tone: "primary" }],
      segments: [
        { a: "P", b: "Q", tone: "primary", parallelCount: 1 },
        { a: "S", b: "R", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-pxy": {
      id: "g-pxy",
      caption: { "zh-HK": "已知 △PXY 面積 = 32 cm²", en: "Given Area(△PXY) = 32 cm²" },
      polygons: [{ points: ["P", "X", "Y"], tone: "primary", label: "32 cm²", labelOffset: [0, 6] }],
    },
    "g-qryx": {
      id: "g-qryx",
      caption: { "zh-HK": "已知四邊形 QRYX 面積 = 58 cm²", en: "Given Area(QRYX) = 58 cm²" },
      polygons: [{ points: ["Q", "R", "Y", "X"], tone: "primary", label: "58 cm²", labelOffset: [16, -6] }],
    },
  },
  targetHighlight: {
    id: "h-target-rsy",
    caption: { "zh-HK": "所求 △RSY 的面積", en: "Target area of △RSY" },
    polygons: [{ points: ["R", "S", "Y"], tone: "target", label: "?", labelOffset: [0, 0] }],
  },
  partLabels: {
    setup: { "zh-HK": "① 建立比例尺", en: "① Build Ratio Scale" },
    solve: { "zh-HK": "② 面積傳遞推演", en: "② Area Propagation" },
  },
  frames: [
    // ── Part 1: Pure Geometric Similarity & Edge Ratio 1 : r (ZERO Area!) ─────
    {
      id: "s1-sim-aaa",
      phase: "setup",
      subtitle: {
        "zh-HK": "題目完全沒給邊長比！先從平行對邊 $PQ // SR$ 認出蝴蝶形相似三角形 $\\triangle PXY \\sim \\triangle RSY$。",
        en: "No edge ratio is given! First spot the butterfly similar triangles $\\triangle PXY \\sim \\triangle RSY$ from $PQ // SR$.",
      },
      formula: {
        "zh-HK": "$PQ // SR \\Longrightarrow \\triangle PXY \\sim \\triangle RSY\\;(\\mathrm{AAA})$",
        en: "$PQ // SR \\Longrightarrow \\triangle PXY \\sim \\triangle RSY\\;(\\mathrm{AAA})$",
      },
      highlight: {
        id: "h-s1-sim",
        caption: { "zh-HK": "△PXY ~ △RSY (AAA)", en: "△PXY ~ △RSY (AAA)" },
        polygons: [
          { points: ["P", "X", "Y"], tone: "primary" },
          { points: ["R", "S", "Y"], tone: "secondary" },
        ],
        segments: [
          { a: "P", b: "X", tone: "primary", parallelCount: 1 },
          { a: "S", b: "R", tone: "secondary", parallelCount: 1 },
          { a: "X", b: "Y", tone: "primary" },
          { a: "S", b: "Y", tone: "secondary" },
          { a: "P", b: "Y", tone: "primary" },
          { a: "R", b: "Y", tone: "secondary" },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形 (AAA)", en: "AAA" },
        tone: "secondary",
      },
    },
    {
      id: "s2-ratio-cp",
      phase: "setup",
      subtitle: {
        "zh-HK": "既然 $\\triangle PXY \\sim \\triangle RSY$，我們需要一個未知比例尺來連結截線 $SY$ 與 $XY$！",
        en: "Since $\\triangle PXY \\sim \\triangle RSY$, we need a clean ratio variable to link $SY$ and $XY$!",
      },
      highlight: {
        id: "h-s2-cp",
        caption: { "zh-HK": "設相似三角形邊長比", en: "Set similarity edge ratio" },
        segments: [
          { a: "X", b: "Y", tone: "primary" },
          { a: "S", b: "Y", tone: "secondary" },
          { a: "P", b: "X", tone: "primary", parallelCount: 1 },
          { a: "S", b: "R", tone: "secondary", parallelCount: 1 },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "X", b: "Y", offset: [0, 0] },
            to: { kind: "segment", a: "S", b: "Y", offset: [0, 0] },
            tone: "secondary",
            dashed: true,
            curve: -36,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "設相似邊長比", en: "Set similarity scale" },
        tone: "primary",
      },
      checkpoint: {
        id: "cp-2023-q17-ratio",
        prompt: {
          "zh-HK": "動動腦：題幹沒有給任何邊長數字，應把 $\\triangle PXY$ 與 $\\triangle RSY$ 的對應邊比 $XY : SY$ 設成甚麼？",
          en: "Think: with no edge numbers given, how should we represent the corresponding ratio $XY : SY$?",
        },
        options: [
          {
            id: "opt-1-1",
            label: { "zh-HK": "設 $XY : SY = 1 : 1$", en: "Let $XY : SY = 1 : 1$" },
            correct: false,
            hint: {
              "zh-HK": "$X$ 只是 $PQ$ 上任意一點，不一定令 $PX = RS$，不能假設邊長相等！",
              en: "$X$ is any point on $PQ$, so $PX$ need not equal $RS$ — do not assume $1 : 1$!",
            },
          },
          {
            id: "opt-1-2",
            label: { "zh-HK": "設 $XY : SY = 1 : 2$", en: "Let $XY : SY = 1 : 2$" },
            correct: false,
            hint: {
              "zh-HK": "題目沒說明 $X$ 是 $PQ$ 中點，不能把比值固定為 $1 : 2$！",
              en: "$X$ is not given as the midpoint of $PQ$, so you cannot fix the ratio to $1 : 2$!",
            },
          },
          {
            id: "opt-1-r",
            label: { "zh-HK": "設 $XY : SY = 1 : r$", en: "Let $XY : SY = 1 : r$" },
            correct: true,
            hint: {
              "zh-HK": "答對！設為 $1 : r$ 後，待會只需一條方程解出 $r$ 就能直求答案！",
              en: "Spot on! Setting $1 : r$ lets us solve for $r$ in one clean equation!",
            },
          },
        ],
      },
    },
    {
      id: "s3-scale-pinned",
      phase: "setup",
      subtitle: {
        "zh-HK": "把統一相似邊長比 $1 : r$ 釘在圖上：對應邊 $XY : SY = PY : RY = PX : RS = 1 : r$。",
        en: "Pin the unified scale $1 : r$ onto the figure: $XY : SY = PY : RY = PX : RS = 1 : r$.",
      },
      formula: {
        "zh-HK": "$XY : SY = PY : RY = PX : RS = 1 : r$",
        en: "$XY : SY = PY : RY = PX : RS = 1 : r$",
      },
      highlight: {
        id: "h-s3-pinned",
        caption: { "zh-HK": "相似邊長比 1 : r 上圖", en: "Similarity ratio 1 : r pinned on figure" },
        segments: [
          { a: "X", b: "Y", tone: "primary" },
          { a: "S", b: "Y", tone: "primary" },
          { a: "P", b: "X", tone: "primary" },
          { a: "S", b: "R", tone: "primary" },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形對應邊", en: "corr. sides, ~ △s" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "X", b: "Y", tone: "primary", strokeHidden: true, label: { "zh-HK": "1 份", en: "1 part" }, labelOffset: [-20, 12] },
          { a: "S", b: "Y", tone: "primary", strokeHidden: true, label: { "zh-HK": "r 份", en: "r parts" }, labelOffset: [-22, 12] },
          { a: "P", b: "X", tone: "primary", strokeHidden: true, label: { "zh-HK": "1 份", en: "1 part" }, labelOffset: [0, 20] },
          { a: "S", b: "R", tone: "primary", strokeHidden: true, label: { "zh-HK": "r 份", en: "r parts" }, labelOffset: [0, -18] },
        ],
      },
      isRatioScalePersist: true,
    },

    // ── Part 2: Diagonal Half + 1:r Propagation + Quadratic ──────────────────
    {
      id: "f1-pqr",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：把下半邊相鄰的 $\\triangle PXY$（$32$）與四邊形 $QRYX$（$58$）合體，得出對角線切開的一半 $\\triangle PQR$！",
        en: "Step 1: Combine $\\triangle PXY$ ($32$) and $QRYX$ ($58$) to find the lower half $\\triangle PQR$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle PQR) = 32 + 58 = 90\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle PQR) = 32 + 58 = 90\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f1-pqr",
        caption: { "zh-HK": "合併得半邊 △PQR = 90 cm²", en: "Merge lower half △PQR = 90 cm²" },
        polygons: [
          { points: ["P", "X", "Y"], tone: "primary", label: "32 cm²", labelOffset: [0, 6] },
          { points: ["Q", "R", "Y", "X"], tone: "primary", label: "58 cm²", labelOffset: [16, -6] },
          { points: ["P", "Q", "R"], tone: "derived", fillHidden: true, label: "△PQR = 90 cm²", labelOffset: [164, 50], leader: true },
        ],
      },
      callout: {
        custom: { "zh-HK": "合併求半邊 △PQR", en: "Merge lower half △PQR" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["P", "X", "Y"], tone: "primary", strokeHidden: true, label: "32 cm²", labelOffset: [0, 6] },
        ],
      },
    },
    {
      id: "f2-prs",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：平行四邊形對角線 $PR$ 平分總面積，所以上半邊 $\\triangle PRS$ 亦等於 $90\\,\\mathrm{cm}^2$！",
        en: "Step 2: Parallelogram diagonal $PR$ bisects total area, so upper half $\\triangle PRS$ is also $90\\,\\mathrm{cm}^2$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle PRS) = \\mathrm{Area}(\\triangle PQR) = 90\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle PRS) = \\mathrm{Area}(\\triangle PQR) = 90\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f2-prs",
        caption: { "zh-HK": "對角線平分得 △PRS = 90 cm²", en: "Diagonal bisects: △PRS = 90 cm²" },
        polygons: [
          { points: ["P", "Q", "R"], tone: "secondary", dashed: true, fillHidden: true, label: "△PQR = 90 cm²", labelOffset: [164, 50], leader: true },
          { points: ["P", "R", "S"], tone: "derived", label: "△PRS = 90 cm²", labelOffset: [-156, -34], leader: true },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["P", "Q", "R"], offset: [-10, 10] },
            to: { kind: "polygon", points: ["P", "R", "S"], offset: [10, -10] },
            tone: "derived",
            curve: 34,
            label: "× 1",
          },
        ],
      },
      callout: {
        theorem: { zh: "平行四邊形性質", en: "prop. of //gram" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["P", "R", "S"], tone: "secondary", fillHidden: true, strokeHidden: true, label: "△PRS = 90 cm²", labelOffset: [-156, -34], leader: true },
        ],
      },
    },
    {
      id: "f3-psy",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：看共直線 $XS$ 上同高的 $\\triangle PSY$ 與 $\\triangle PXY$，沿青色比例尺 $1 : r$，得 $\\mathrm{Area}(\\triangle PSY) = 32r$！",
        en: "Step 3: $\\triangle PSY$ and $\\triangle PXY$ share height on line $XS$ with ratio $r : 1$, so $\\mathrm{Area}(\\triangle PSY) = 32r$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle PSY) = 32 \\times \\frac{SY}{XY} = 32r$",
        en: "$\\mathrm{Area}(\\triangle PSY) = 32 \\times \\frac{SY}{XY} = 32r$",
      },
      highlight: {
        id: "h-f3-psy",
        caption: { "zh-HK": "同高底比 1 : r 得 △PSY = 32r", en: "Equal heights (1 : r) give △PSY = 32r" },
        polygons: [
          { points: ["P", "X", "Y"], tone: "primary", label: "32 cm²", labelOffset: [0, 6] },
          { points: ["P", "S", "Y"], tone: "derived", label: "32r", labelOffset: [-6, 0] },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["P", "X", "Y"], offset: [-14, -10] },
            to: { kind: "polygon", points: ["P", "S", "Y"], offset: [10, 18] },
            tone: "derived",
            curve: -32,
            label: "× r",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["P", "S", "Y"], tone: "derived", strokeHidden: true, label: "32r", labelOffset: [-6, 0] },
        ],
      },
    },
    {
      id: "f4-rsy-r2",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：由 $\\triangle PXY \\sim \\triangle RSY$（邊長比 $1 : r$），面積比等於邊比平方 $1 : r^2$，得 $\\mathrm{Area}(\\triangle RSY) = 32r^2$！",
        en: "Step 4: Since $\\triangle PXY \\sim \\triangle RSY$ ($1 : r$), area ratio is $1 : r^2$, so $\\mathrm{Area}(\\triangle RSY) = 32r^2$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle RSY) = 32 \\times r^2 = 32r^2$",
        en: "$\\mathrm{Area}(\\triangle RSY) = 32 \\times r^2 = 32r^2$",
      },
      highlight: {
        id: "h-f4-rsy",
        caption: { "zh-HK": "相似面積比得 △RSY = 32r²", en: "Area(△RSY) = 32r² via squared ratio" },
        polygons: [
          { points: ["P", "X", "Y"], tone: "primary", label: "32 cm²", labelOffset: [0, 6] },
          { points: ["R", "S", "Y"], tone: "derived", label: "32r²", labelOffset: [0, 0] },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["P", "X", "Y"], offset: [8, -16] },
            to: { kind: "polygon", points: ["R", "S", "Y"], offset: [12, 16] },
            tone: "derived",
            curve: 40,
            label: "× r²",
          },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形面積比", en: "ratio of areas of ~ △s = (ratio of sides)²" },
        tone: "derived",
      },
    },
    {
      id: "f5-solve-r",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：上半邊 $\\triangle PRS$（$90$）剛好由 $\\triangle PSY$（$32r$）與 $\\triangle RSY$（$32r^2$）組成，列二次方程解出 $r$！",
        en: "Step 5: Upper half $\\triangle PRS$ ($90$) consists of $\\triangle PSY$ ($32r$) and $\\triangle RSY$ ($32r^2$) — solve the quadratic for $r$!",
      },
      formula: {
        "zh-HK": "$32r^2 + 32r = 90 \\Longrightarrow 16r^2 + 16r - 45 = 0 \\Longrightarrow (4r - 5)(4r + 9) = 0 \\Longrightarrow r = \\frac{5}{4}$",
        en: "$32r^2 + 32r = 90 \\Longrightarrow 16r^2 + 16r - 45 = 0 \\Longrightarrow (4r - 5)(4r + 9) = 0 \\Longrightarrow r = \\frac{5}{4}$",
      },
      highlight: {
        id: "h-f5-solve-r",
        caption: { "zh-HK": "列方程解出邊長比例 r = 5/4", en: "Solve quadratic to get r = 5/4" },
        polygons: [
          { points: ["P", "R", "S"], tone: "secondary", dashed: true, fillHidden: true, label: "△PRS = 90 cm²", labelOffset: [-156, -34], leader: true },
          { points: ["P", "S", "Y"], tone: "derived", label: "32r", labelOffset: [-6, 0] },
          { points: ["R", "S", "Y"], tone: "derived", label: "32r²", labelOffset: [0, 0] },
        ],
      },
      callout: {
        custom: { "zh-HK": "半邊總和解出 r", en: "Solve quadratic for r" },
        tone: "derived",
      },
    },
    {
      id: "f6-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 6 步：代回 $r = \\frac{5}{4}$，算出目標面積 $\\triangle RSY = 32 \\times \\left(\\frac{5}{4}\\right)^2 = 50\\,\\mathrm{cm}^2$！（選 B）",
        en: "Step 6: Substitute $r = \\frac{5}{4}$ to get target $\\mathrm{Area}(\\triangle RSY) = 32 \\times \\left(\\frac{5}{4}\\right)^2 = 50\\,\\mathrm{cm}^2$! (Ans: B)",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle RSY) = 32 \\times \\left(\\frac{5}{4}\\right)^2 = 32 \\times \\frac{25}{16} = 50\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle RSY) = 32 \\times \\left(\\frac{5}{4}\\right)^2 = 32 \\times \\frac{25}{16} = 50\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f6-final",
        caption: { "zh-HK": "代回 r = 5/4 得 △RSY = 50 cm²", en: "Final Area(△RSY) = 50 cm²" },
        polygons: [
          { points: ["R", "S", "Y"], tone: "target", label: "50 cm²", labelOffset: [0, 0] },
        ],
      },
      callout: {
        custom: { "zh-HK": "代回 r 求面積", en: "Evaluate final area" },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["P", "S", "Y"] },
        { kind: "polygon", points: ["P", "R", "S"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["R", "S", "Y"], tone: "target", label: "50 cm²", labelOffset: [0, 0] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "邊長比 1 : r", en: "Scale 1 : r" },
      text: {
        "zh-HK": "$PQ // SR \\Longrightarrow \\triangle PXY \\sim \\triangle RSY\\;(\\mathrm{AAA})$，設邊長比 $XY : SY = PX : RS = 1 : r$",
        en: "$PQ // SR \\Longrightarrow \\triangle PXY \\sim \\triangle RSY\\;(\\mathrm{AAA})$; set edge scale $XY : SY = PX : RS = 1 : r$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "沒給邊長比例時別慌！先設相似邊長比 $1 : r$，用平行四邊形對角線半邊總和 $32r + 32r^2 = 90$ 解出 $r = \\frac{5}{4}$，立即得 $\\triangle RSY = 50$！",
    en: "When no edge ratio is given, set similarity ratio $1 : r$, equate the parallelogram half-diagonal sum $32r + 32r^2 = 90$ to find $r = \\frac{5}{4}$, and evaluate $32r^2 = 50$.",
  },
};
