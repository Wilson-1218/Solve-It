import type { LabPrototype } from "../types.ts";

export const Q_2026_P2_Q18: LabPrototype = {
  id: "dse-2026-p2-q18",
  questionId: "dse-2026-p2-q18",
  wave: 1,
  topicIds: ["jr-19", "jr-22"],
  strategy: "ratio-area",
  badge: {
    "zh-HK": "面積比例 · 建尺傳遞",
    en: "Area Ratios · Scale & Propagate",
  },
  title: {
    "zh-HK": "2026 P2 Q18 · 統一連比 6k : 15k : 25k 推梯形面積",
    en: "2026 P2 Q18 · Unify 6k : 15k : 25k Scale to Propagate Trapezium Area",
  },
  topicTag: {
    "zh-HK": "jr-19 / jr-22 相似與面積比",
    en: "jr-19 / jr-22 Similarity & Area Ratios",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖中，$ABCD$ 是一個梯形，其中 ", en: "In the figure, $ABCD$ is a trapezium with " },
    },
    {
      text: { "zh-HK": "$AB // DC$ 且 $AB : CD = 3 : 5$", en: "$AB // DC$ and $AB : CD = 3 : 5$" },
      givenId: "g-ab-cd",
    },
    {
      text: { "zh-HK": "。$E$ 在 $BD$ 上使 ", en: ". $E$ lies on $BD$ such that " },
    },
    {
      text: { "zh-HK": "$BE : ED = 2 : 3$", en: "$BE : ED = 2 : 3$" },
      givenId: "g-be-ed",
    },
    {
      text: { "zh-HK": "，且 ", en: ", with " },
    },
    {
      text: { "zh-HK": "$AB // EF$ 及 $AD // BF$", en: "$AB // EF$ and $AD // BF$" },
      givenId: "g-parallel-ef-bf",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$\\triangle ABD$ 的面積為 $225\\,\\mathrm{cm}^2$",
        en: "the area of $\\triangle ABD$ is $225\\,\\mathrm{cm}^2$",
      },
      givenId: "g-area-abd",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "梯形 $CDEF$ 的面積為", en: "the area of trapezium $CDEF$ is" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-ab-cd": {
      id: "g-ab-cd",
      caption: { "zh-HK": "梯形上下底 AB // DC，比例 3 : 5", en: "Parallel bases AB // DC in ratio 3 : 5" },
      segments: [
        {
          a: "A",
          b: "B",
          tone: "primary",
          parallelCount: 1,
          label: { "zh-HK": "3 份", en: "3 parts" },
          labelOffset: [0, -20],
        },
        {
          a: "C",
          b: "D",
          tone: "primary",
          parallelCount: 1,
          label: { "zh-HK": "5 份", en: "5 parts" },
          labelOffset: [0, 22],
        },
      ],
    },
    "g-be-ed": {
      id: "g-be-ed",
      caption: { "zh-HK": "對角線分段 BE : ED = 2 : 3", en: "Diagonal split BE : ED = 2 : 3" },
      segments: [
        { a: "B", b: "E", tone: "secondary", label: "2", labelOffset: [-18, -14] },
        { a: "E", b: "D", tone: "secondary", label: "3", labelOffset: [-20, -14] },
      ],
    },
    "g-parallel-ef-bf": {
      id: "g-parallel-ef-bf",
      caption: { "zh-HK": "兩組平行線 AB // EF 及 AD // BF", en: "Parallel pairs AB // EF and AD // BF" },
      segments: [
        { a: "A", b: "B", tone: "primary", parallelCount: 1 },
        { a: "E", b: "F", tone: "primary", parallelCount: 1 },
        { a: "A", b: "D", tone: "secondary", parallelCount: 2 },
        { a: "B", b: "F", tone: "secondary", parallelCount: 2 },
      ],
    },
    "g-area-abd": {
      id: "g-area-abd",
      caption: { "zh-HK": "已知 △ABD 的面積 = 225 cm²", en: "Given Area(△ABD) = 225 cm²" },
      polygons: [
        { points: ["A", "B", "D"], tone: "primary", label: "225 cm²", labelOffset: [-18, -8] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-cdef",
    caption: { "zh-HK": "所求梯形 CDEF 面積", en: "Target area of trapezium CDEF" },
    polygons: [
      { points: ["C", "D", "E", "F"], tone: "target", label: "?", labelOffset: [16, 16] },
    ],
  },
  partLabels: {
    setup: { "zh-HK": "① 建立比例尺", en: "① Build Ratio Scale" },
    solve: { "zh-HK": "② 面積傳遞推演", en: "② Area Propagation" },
  },
  frames: [
    // ── Part 1: Build Pure Edge Ratio Scale (ZERO area equations!) ──────
    {
      id: "s1-sim-ebf-bda",
      phase: "setup",
      subtitle: {
        "zh-HK": "兩組平行線配對出兩對內錯角（單弧、雙弧）證出相似；且整條 BD = 2 + 3 = 5 份！",
        en: "Two parallel pairs give matching alternate angles (single & double arcs) for AAA similarity, and BD = 2 + 3 = 5 parts!",
      },
      formula: {
        "zh-HK": "△EBF ∼ △BDA (AAA) ⟹ EF : AB = BE : BD = 2 : (2 + 3) = 2 : 5",
        en: "△EBF ∼ △BDA (AAA) ⟹ EF : AB = BE : BD = 2 : (2 + 3) = 2 : 5",
      },
      highlight: {
        id: "h-s1-sim",
        caption: { "zh-HK": "兩對內錯角證出 △EBF ∼ △BDA (AAA)", en: "Matching alternate angles prove △EBF ∼ △BDA (AAA)" },
        polygons: [
          { points: ["E", "B", "F"], tone: "secondary" },
          { points: ["B", "D", "A"], tone: "primary", dashed: true },
        ],
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1 },
          { a: "E", b: "F", tone: "secondary", parallelCount: 1 },
          { a: "A", b: "D", tone: "primary", parallelCount: 2 },
          { a: "B", b: "F", tone: "secondary", parallelCount: 2 },
        ],
        angles: [
          // Pair 1 (single arc, AB // EF cut by BD): ∠BEF = ∠ABD
          { vertex: "E", arm1: "B", arm2: "F", tone: "primary", radius: 22 },
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", radius: 26 },
          // Pair 2 (double arc, AD // BF cut by BD): ∠EBF = ∠ADB
          { vertex: "B", arm1: "E", arm2: "F", tone: "secondary", radius: 32, doubleArc: true },
          { vertex: "D", arm1: "A", arm2: "E", tone: "secondary", radius: 32, doubleArc: true },
        ],
      },
      callout: {
        theorem: {
          zh: "內錯角 + 相似三角形 (AAA)",
          en: "alt. ∠s + AAA",
        },
        tone: "secondary",
      },
      persistOverlay: {
        segments: [
          { a: "B", b: "E", tone: "primary", strokeHidden: true, label: "2", labelOffset: [-18, -14] },
          { a: "E", b: "D", tone: "primary", strokeHidden: true, label: "3", labelOffset: [-20, -14] },
        ],
      },
      isRatioScalePersist: true,
    },
    {
      id: "s2-unify-checkpoint",
      phase: "setup",
      subtitle: {
        "zh-HK": "手上有兩組獨立比例：EF : AB = 2 : 5 與 AB : CD = 3 : 5，需要把公共邊 AB 統一！",
        en: "We have two separate ratios: EF : AB = 2 : 5 and AB : CD = 3 : 5. Let's unify common base AB!",
      },
      highlight: {
        id: "h-s2-unify",
        caption: { "zh-HK": "統一公共邊 AB 的連比", en: "Unify ratios on common base AB" },
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1 },
          { a: "E", b: "F", tone: "secondary", parallelCount: 1 },
          { a: "C", b: "D", tone: "secondary", parallelCount: 1 },
        ],
      },
      callout: {
        custom: { "zh-HK": "通分公共邊 AB", en: "Unify common side AB" },
        tone: "primary",
      },
      checkpoint: {
        id: "cp-q18-lcm",
        prompt: {
          "zh-HK": "動動腦：EF : AB = 2 : 5，AB : CD = 3 : 5，應把公共邊 AB 統一設為幾多 k 才免分數？",
          en: "Think: with EF : AB = 2 : 5 and AB : CD = 3 : 5, what should common base AB be to avoid fractions?",
        },
        options: [
          {
            id: "opt-15k",
            label: { "zh-HK": "設 AB = 15k（3 與 5 的最小公倍數）", en: "Let AB = 15k (LCM of 3 and 5)" },
            correct: true,
            hint: {
              "zh-HK": "漂亮！第一組乘 3、第二組乘 5，三條平行邊即時變成整數 6k : 15k : 25k！",
              en: "Nailed it! Multiply the first by 3 and second by 5 to get clean integers 6k : 15k : 25k!",
            },
          },
          {
            id: "opt-5k",
            label: { "zh-HK": "設 AB = 5k（因為兩邊都有 5）", en: "Let AB = 5k (both ratios contain 5)" },
            correct: false,
            hint: {
              "zh-HK": "看清楚！在 AB : CD = 3 : 5 裡 AB 佔 3 份（5 是 CD！），所以要取 AB 的 3 和 5 的公倍數。",
              en: "Careful! In AB : CD = 3 : 5, AB is 3 parts (CD is 5), so take the LCM of 3 and 5.",
            },
          },
          {
            id: "opt-10k",
            label: { "zh-HK": "設 AB = 10k（2 × 5）", en: "Let AB = 10k (2 × 5)" },
            correct: false,
            hint: {
              "zh-HK": "10 不能被 3 整除，換成 3 與 5 的最小公倍數才不會出現分數！",
              en: "10 is not divisible by 3 — pick the LCM of 3 and 5 to keep all bases integers.",
            },
          },
        ],
      },
    },
    {
      id: "s3-scale-pinned",
      phase: "setup",
      subtitle: {
        "zh-HK": "兩組比例各自通分，把統一後的青色比例尺 6k、15k、25k 永久釘在圖上備用！",
        en: "Scale both ratios so AB aligns at 15k, pinning the unified cyan scale 6k, 15k, 25k onto the figure!",
      },
      visualRatioAlign: [
        { left: "EF : AB = 2 : 5", multiplier: "× 3", right: "6k : 15k", highlightToken: "15k" },
        { left: "AB : CD = 3 : 5", multiplier: "× 5", right: "15k : 25k", highlightToken: "15k" },
      ],
      highlight: {
        id: "h-s3-scale",
        caption: { "zh-HK": "三條平行邊比例尺 6k : 15k : 25k", en: "Unified parallel base scale 6k : 15k : 25k" },
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1 },
          { a: "E", b: "F", tone: "primary", parallelCount: 1 },
          { a: "C", b: "D", tone: "primary", parallelCount: 1 },
        ],
      },
      callout: {
        custom: { "zh-HK": "統一連比 6 : 15 : 25", en: "Unified scale 6 : 15 : 25" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "B", tone: "primary", strokeHidden: true, label: "15k", labelOffset: [0, -20] },
          { a: "E", b: "F", tone: "primary", strokeHidden: true, label: "6k", labelOffset: [0, -18] },
          { a: "C", b: "D", tone: "primary", strokeHidden: true, label: "25k", labelOffset: [0, 22] },
        ],
      },
      isRatioScalePersist: true,
    },

    // ── Part 2: Area Propagation (Cyan scale stays on edges throughout!) ─
    {
      id: "f1-bcd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：AB // DC 令 △BCD 與 △ABD 同高，直接讀出青色底邊比 15k : 25k（即 3 : 5）！",
        en: "Step 1: AB // DC gives equal heights for △BCD and △ABD — read bases 15k : 25k (= 3 : 5) straight off the figure!",
      },
      formula: {
        "zh-HK": "Area(△BCD) = 225 × (25k / 15k) = 225 × 5/3 = 375 cm²",
        en: "Area(△BCD) = 225 × (25k / 15k) = 225 × 5/3 = 375 cm²",
      },
      highlight: {
        id: "h-f1-bcd",
        caption: { "zh-HK": "同高底比 15k : 25k 算出 △BCD = 375 cm²", en: "Equal heights (15k : 25k) give Area(△BCD) = 375 cm²" },
        polygons: [
          { points: ["A", "B", "D"], tone: "primary", label: "225 cm²", labelOffset: [-18, -8] },
          { points: ["B", "C", "D"], tone: "derived", label: "375 cm²", labelOffset: [46, 14] },
        ],
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1 },
          { a: "C", b: "D", tone: "derived", parallelCount: 1 },
        ],
      },
      callout: {
        theorem: {
          zh: "同高三角形面積比",
          en: "equal heights, area ratio = base ratio",
        },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["A", "B", "D"], tone: "primary", strokeHidden: true, fillHidden: true, label: "225 cm²", labelOffset: [-18, -8] },
        ],
      },
    },
    {
      id: "f2-edc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：連輔助線 EC 切出兩塊三角形！△EDC 與 △BCD 共頂點 C 同高，沿 BD 讀出 3 : 5。",
        en: "Step 2: Join auxiliary EC to split trapezium CDEF! △EDC and △BCD share vertex C (equal heights) with bases 3 : 5.",
      },
      formula: {
        "zh-HK": "Area(△EDC) = 375 × 3 / (2 + 3) = 375 × 3/5 = 225 cm²",
        en: "Area(△EDC) = 375 × 3 / (2 + 3) = 375 × 3/5 = 225 cm²",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "E", b: "C", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-f2-edc",
        caption: { "zh-HK": "連 EC，共頂點 C 同高算出 △EDC = 225 cm²", en: "Join EC; shared vertex C gives Area(△EDC) = 225 cm²" },
        polygons: [
          { points: ["E", "D", "C"], tone: "derived", label: "225 cm²", labelOffset: [-22, 12] },
          { points: ["B", "C", "D"], tone: "secondary", dashed: true, fillHidden: true },
        ],
        segments: [
          {
            a: "E",
            b: "C",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 EC", en: "Join EC" },
            labelOffset: [18, 12],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "同高三角形面積比",
          en: "equal heights, area ratio = base ratio",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          {
            a: "E",
            b: "C",
            tone: "auxiliary",
            dashed: true,
          },
        ],
        polygons: [
          { points: ["E", "D", "C"], tone: "derived", strokeHidden: true, label: "225 cm²", labelOffset: [-22, 12] },
        ],
      },
    },
    {
      id: "f3-efc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：EF // DC 令 △EFC 與 △EDC 同高，對照青色比例尺 EF : DC = 6k : 25k！",
        en: "Step 3: EF // DC gives equal heights for △EFC and △EDC — read cyan scale EF : DC = 6k : 25k!",
      },
      formula: {
        "zh-HK": "Area(△EFC) = 225 × (6k / 25k) = 54 cm²",
        en: "Area(△EFC) = 225 × (6k / 25k) = 54 cm²",
      },
      highlight: {
        id: "h-f3-efc",
        caption: { "zh-HK": "同高底比 6k : 25k 得 △EFC = 54 cm²", en: "Equal heights (6k : 25k) give Area(△EFC) = 54 cm²" },
        polygons: [
          { points: ["E", "F", "C"], tone: "derived", label: "54 cm²", labelOffset: [22, -10] },
          { points: ["E", "D", "C"], tone: "secondary", label: "225 cm²", labelOffset: [-22, 12] },
        ],
        segments: [
          { a: "E", b: "F", tone: "derived", parallelCount: 1 },
          { a: "C", b: "D", tone: "secondary", parallelCount: 1 },
          { a: "E", b: "C", tone: "auxiliary", dashed: true },
        ],
      },
      callout: {
        theorem: {
          zh: "同高三角形面積比",
          en: "equal heights, area ratio = base ratio",
        },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["E", "F", "C"], tone: "derived", strokeHidden: true, label: "54 cm²", labelOffset: [22, -10] },
        ],
      },
    },
    {
      id: "f4-total",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：把兩塊相鄰三角形 △EDC 與 △EFC 面積相加，即得梯形 CDEF！（選 C）",
        en: "Step 4: Add the two adjacent triangles △EDC and △EFC to get trapezium CDEF! (Ans: C)",
      },
      formula: {
        "zh-HK": "Area(CDEF) = 225 + 54 = 279 cm²",
        en: "Area(CDEF) = 225 + 54 = 279 cm²",
      },
      highlight: {
        id: "h-f4-total",
        caption: { "zh-HK": "梯形 CDEF 面積 = 279 cm²", en: "Area of trapezium CDEF = 279 cm²" },
        polygons: [
          { points: ["C", "D", "E", "F"], tone: "target", label: "279 cm²", labelOffset: [20, 14] },
        ],
      },
      callout: {
        custom: { "zh-HK": "兩塊面積相加", en: "Sum of areas" },
        tone: "target",
      },
      persistOverlay: {
        polygons: [
          { points: ["C", "D", "E", "F"], tone: "target", label: "279 cm²", labelOffset: [20, 14] },
        ],
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "梯形面積比例題核心：上半場先把平行底邊統一成無分數比例尺（6k : 15k : 25k）釘在圖上；下半場只需連 EC 切成兩塊，沿同高底比順推即秒殺！",
    en: "Trapezium area ratio playbook: build an integer ratio scale (6k : 15k : 25k) on the parallel bases first, then split CDEF with EC and propagate areas via equal-height base ratios.",
  },
};
