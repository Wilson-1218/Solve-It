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
    "zh-HK": "2026 P2 Q18 · 面積比例 · 梯形與相似三角形",
    en: "2026 P2 Q18 · Area Ratios · Trapezium & Similar Triangles",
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
    // ── Part 1: Atomic Edge Ratio Scale (1 theorem / 1 move per frame, ZERO area equations!) ─
    {
      id: "s1-alt-angles",
      phase: "setup",
      subtitle: {
        "zh-HK": "先由兩組平行線（$AB // EF$、$AD // BF$）沿對角線 $BD$ 配出兩對等角（單弧、雙弧）。",
        en: "First use the two parallel pairs ($AB // EF$, $AD // BF$) along transversal $BD$ to match two pairs of equal angles.",
      },
      formula: {
        "zh-HK": "$\\angle BEF = \\angle ABD$（單弧），$\\;\\angle EBF = \\angle ADB$（雙弧）",
        en: "$\\angle BEF = \\angle ABD$ (single arc), $\\;\\angle EBF = \\angle ADB$ (double arc)",
      },
      highlight: {
        id: "h-s1-alt-angles",
        caption: { "zh-HK": "兩組平行線得兩對內錯角", en: "Two parallel pairs give two pairs of alternate angles" },
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1 },
          { a: "E", b: "F", tone: "primary", parallelCount: 1 },
          { a: "A", b: "D", tone: "secondary", parallelCount: 2 },
          { a: "B", b: "F", tone: "secondary", parallelCount: 2 },
          { a: "B", b: "D", tone: "primary" },
        ],
        angles: [
          { vertex: "E", arm1: "B", arm2: "F", tone: "primary", radius: 22 },
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", radius: 26 },
          { vertex: "B", arm1: "E", arm2: "F", tone: "secondary", radius: 32, doubleArc: true },
          { vertex: "D", arm1: "A", arm2: "E", tone: "secondary", radius: 32, doubleArc: true },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, // lines",
        },
        tone: "primary",
      },
    },
    {
      id: "s2-sim-aaa",
      phase: "setup",
      subtitle: {
        "zh-HK": "兩對角相等即證 $\\triangle EBF \\sim \\triangle BDA$；且整條 $BD = 2 + 3 = 5$ 份，得出 $EF : AB = 2 : 5$（即 $AB : EF = 5 : 2$）！",
        en: "Two equal angle pairs prove $\\triangle EBF \\sim \\triangle BDA$; with $BD = 2 + 3 = 5$ parts, we get $EF : AB = 2 : 5$ (i.e. $AB : EF = 5 : 2$)!",
      },
      formula: {
        "zh-HK": "$\\triangle EBF \\sim \\triangle BDA \\Longrightarrow \\frac{EF}{AB} = \\frac{BE}{BD} = \\frac{2}{5}$，即 $AB : EF = 5 : 2$",
        en: "$\\triangle EBF \\sim \\triangle BDA \\Longrightarrow \\frac{EF}{AB} = \\frac{BE}{BD} = \\frac{2}{5}$ (i.e. $AB : EF = 5 : 2$)",
      },
      highlight: {
        id: "h-s2-sim-aaa",
        caption: { "zh-HK": "AAA 相似得出 AB : EF = 5 : 2", en: "AAA similarity gives AB : EF = 5 : 2" },
        polygons: [
          { points: ["E", "B", "F"], tone: "secondary" },
          { points: ["B", "D", "A"], tone: "primary" },
        ],
        segments: [
          { a: "E", b: "F", tone: "secondary" },
          { a: "A", b: "B", tone: "primary" },
          { a: "A", b: "D", tone: "primary" },
          { a: "B", b: "E", tone: "secondary" },
          { a: "B", b: "D", tone: "primary" },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "A", b: "B", offset: [-14, 0] },
            to: { kind: "segment", a: "E", b: "F", offset: [0, 0] },
            tone: "secondary",
            dashed: true,
            curve: 34,
            label: "5 : 2",
          },
        ],
      },
      callout: {
        theorem: {
          zh: "相似三角形 (AAA)",
          en: "AAA",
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
      id: "s3-unify-checkpoint",
      phase: "setup",
      subtitle: {
        "zh-HK": "手上有兩組獨立比例：$AB : EF = 5 : 2$ 與 $AB : CD = 3 : 5$，準備把公共邊 $AB$ 統一！",
        en: "We have two ratios: $AB : EF = 5 : 2$ and $AB : CD = 3 : 5$. Let's unify common base $AB$!",
      },
      highlight: {
        id: "h-s3-unify",
        caption: { "zh-HK": "統一公共邊 AB 的連比", en: "Unify ratios on common base AB" },
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1 },
          { a: "E", b: "F", tone: "secondary", parallelCount: 1 },
          { a: "C", b: "D", tone: "secondary", parallelCount: 1 },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "A", b: "B", offset: [-14, 0] },
            to: { kind: "segment", a: "E", b: "F", offset: [0, 0] },
            tone: "secondary",
            dashed: true,
            curve: 34,
            label: "5 : 2",
          },
          {
            from: { kind: "segment", a: "A", b: "B", offset: [64, 0] },
            to: { kind: "segment", a: "C", b: "D", offset: [130, 0] },
            tone: "primary",
            dashed: true,
            curve: -260,
            label: "3 : 5",
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "通分公共邊 AB", en: "Unify common base AB" },
        tone: "primary",
      },
      checkpoint: {
        id: "cp-q18-lcm",
        prompt: {
          "zh-HK": "動動腦：$AB : EF = 5 : 2$，$AB : CD = 3 : 5$，應把公共邊 $AB$ 統一設為幾多 $k$ 才免分數？",
          en: "Think: with $AB : EF = 5 : 2$ and $AB : CD = 3 : 5$, what should common base $AB$ be to avoid fractions?",
        },
        options: [
          {
            id: "opt-5k",
            label: { "zh-HK": "設 $AB = 5k$", en: "Let $AB = 5k$" },
            correct: false,
            hint: {
              "zh-HK": "再檢查第二組比 $AB : CD = 3 : 5$，$5$ 無法被 $3$ 整除，會變成分數！",
              en: "Check $AB : CD = 3 : 5$: $5$ is not divisible by $3$, which produces fractions!",
            },
          },
          {
            id: "opt-10k",
            label: { "zh-HK": "設 $AB = 10k$", en: "Let $AB = 10k$" },
            correct: false,
            hint: {
              "zh-HK": "$10$ 還是不能被 $3$ 整除！再試試能同時被 $5$ 和 $3$ 整除的倍數。",
              en: "$10$ is still not divisible by $3$ — pick a multiple divisible by both $5$ and $3$.",
            },
          },
          {
            id: "opt-15k",
            label: { "zh-HK": "設 $AB = 15k$", en: "Let $AB = 15k$" },
            correct: true,
            hint: {
              "zh-HK": "漂亮！第一組乘 $3$、第二組乘 $5$，三條平行邊即時變整數 $6k : 15k : 25k$！",
              en: "Nailed it! Multiply the first by $3$ and second by $5$ for clean integers $6k : 15k : 25k$!",
            },
          },
        ],
      },
    },
    {
      id: "s4-scale-pinned",
      phase: "setup",
      subtitle: {
        "zh-HK": "兩組比例各自通分，把統一後的青色比例尺 $6k, 15k, 25k$ 永久釘在圖上備用！",
        en: "Scale both ratios so $AB$ aligns at $15k$, pinning the unified cyan scale $6k, 15k, 25k$ onto the edges!",
      },
      visualRatioAlign: [
        { left: "AB : EF = 5 : 2", multiplier: "\\times 3", right: "15k : 6k", highlightToken: "15k" },
        { left: "AB : CD = 3 : 5", multiplier: "\\times 5", right: "15k : 25k", highlightToken: "15k" },
      ],
      highlight: {
        id: "h-s4-scale",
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
          { a: "E", b: "F", tone: "primary", strokeHidden: true, label: "6k", labelOffset: [0, -24] },
          { a: "C", b: "D", tone: "primary", strokeHidden: true, label: "25k", labelOffset: [0, 22] },
        ],
      },
      isRatioScalePersist: true,
    },

    // ── Part 2: Atomic Area Propagation (Cyan scale stays on edges + solid purple transfer arrows!) ─
    {
      id: "f1-bcd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：$AB // DC$ 令 $\\triangle BCD$ 與 $\\triangle ABD$ 同高，沿青色底比 $CD : AB = 25k : 15k$ 傳遞面積！",
        en: "Step 1: $AB // DC$ gives equal heights for $\\triangle BCD$ and $\\triangle ABD$ — propagate area via base ratio $CD : AB = 25k : 15k$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle BCD) = 225 \\times \\frac{25k}{15k} = 225 \\times \\frac{5}{3} = 375\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle BCD) = 225 \\times \\frac{25k}{15k} = 225 \\times \\frac{5}{3} = 375\\,\\mathrm{cm}^2$",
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
        arrows: [
          {
            from: { kind: "polygon", points: ["A", "B", "D"], offset: [-12, 4] },
            to: { kind: "polygon", points: ["B", "C", "D"], offset: [32, 10] },
            tone: "derived",
            curve: 36,
            label: "× 5/3",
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
        polygons: [
          { points: ["A", "B", "D"], tone: "primary", strokeHidden: true, fillHidden: true, label: "225 cm²", labelOffset: [-18, -8] },
        ],
      },
    },
    {
      id: "f2-aux-ec",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：作輔助線 $EC$，把目標梯形 $CDEF$ 乾淨切成兩塊三角形 $\\triangle EDC$ 與 $\\triangle EFC$。",
        en: "Step 2: Draw auxiliary segment $EC$ to split target trapezium $CDEF$ cleanly into $\\triangle EDC$ and $\\triangle EFC$.",
      },
      formula: {
        "zh-HK": "作輔助線 $EC \\Longrightarrow \\mathrm{Area}(CDEF) = \\mathrm{Area}(\\triangle EDC) + \\mathrm{Area}(\\triangle EFC)$",
        en: "Draw aux $EC \\Longrightarrow \\mathrm{Area}(CDEF) = \\mathrm{Area}(\\triangle EDC) + \\mathrm{Area}(\\triangle EFC)$",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "E", b: "C", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-f2-aux-ec",
        caption: { "zh-HK": "作輔助線 EC 切開梯形 CDEF", en: "Draw auxiliary EC to split CDEF" },
        polygons: [
          { points: ["E", "D", "C"], tone: "secondary" },
          { points: ["E", "F", "C"], tone: "primary" },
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
        custom: { "zh-HK": "作輔助線 EC 切分梯形", en: "Draw aux EC to split trapezium" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "E", b: "C", tone: "auxiliary", dashed: true },
        ],
      },
    },
    {
      id: "f3-edc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：$\\triangle EDC$ 與 $\\triangle BCD$ 共頂點 $C$ 同高，沿對角線 $BD$ 讀出底比 $ED : BD = 3 : 5$。",
        en: "Step 3: $\\triangle EDC$ and $\\triangle BCD$ share vertex $C$ (equal heights) with bases $ED : BD = 3 : 5$.",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle EDC) = \\mathrm{Area}(\\triangle BCD) \\times \\frac{3}{5} = 375 \\times \\frac{3}{5} = 225\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle EDC) = \\mathrm{Area}(\\triangle BCD) \\times \\frac{3}{5} = 375 \\times \\frac{3}{5} = 225\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f3-edc",
        caption: { "zh-HK": "共頂點 C 同高算出 △EDC = 225 cm²", en: "Shared vertex C gives Area(△EDC) = 225 cm²" },
        polygons: [
          { points: ["E", "D", "C"], tone: "derived", label: "225 cm²", labelOffset: [-22, 12] },
          {
            points: ["B", "C", "D"],
            tone: "secondary",
            dashed: true,
            fillHidden: true,
            label: "△BCD = 375 cm²",
            labelOffset: [222, -87],
          },
        ],
        segments: [
          { a: "E", b: "C", tone: "auxiliary", dashed: true },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["B", "C", "D"], offset: [212, -71] },
            to: { kind: "polygon", points: ["E", "D", "C"], offset: [18, 12] },
            tone: "derived",
            curve: -120,
            label: "× 3/5",
            labelOffset: [-56, 22],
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
        polygons: [
          { points: ["E", "D", "C"], tone: "derived", strokeHidden: true, label: "225 cm²", labelOffset: [-22, 12] },
        ],
      },
    },
    {
      id: "f4-efc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：$EF // DC$ 令 $\\triangle EFC$ 與 $\\triangle EDC$ 同高，直接讀青色比例尺 $6k : 25k$！",
        en: "Step 4: $EF // DC$ gives equal heights for $\\triangle EFC$ and $\\triangle EDC$ — read cyan scale $6k : 25k$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle EFC) = 225 \\times \\frac{6k}{25k} = 54\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle EFC) = 225 \\times \\frac{6k}{25k} = 54\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f4-efc",
        caption: { "zh-HK": "同高底比 6k : 25k 得 △EFC = 54 cm²", en: "Equal heights (6k : 25k) give Area(△EFC) = 54 cm²" },
        polygons: [
          { points: ["E", "F", "C"], tone: "derived", label: "54 cm²", labelOffset: [118, 3], leader: true },
          { points: ["E", "D", "C"], tone: "secondary", label: "225 cm²", labelOffset: [-22, 12] },
        ],
        segments: [
          { a: "E", b: "F", tone: "derived", parallelCount: 1 },
          { a: "C", b: "D", tone: "secondary", parallelCount: 1 },
          { a: "E", b: "C", tone: "auxiliary", dashed: true },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["E", "D", "C"], offset: [-12, 3] },
            to: { kind: "polygon", points: ["E", "F", "C"], offset: [-2, -10] },
            tone: "derived",
            curve: 36,
            label: "× 6/25",
            labelOffset: [-12, 12],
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
        polygons: [
          { points: ["E", "F", "C"], tone: "derived", strokeHidden: true, label: "54 cm²", labelOffset: [118, 3], leader: true },
        ],
      },
    },
    {
      id: "f5-total",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：將兩塊相鄰三角形 $\\triangle EDC$ 與 $\\triangle EFC$ 面積相加，即得梯形 $CDEF$！（選 C）",
        en: "Step 5: Add the two adjacent triangles $\\triangle EDC$ and $\\triangle EFC$ to get trapezium $CDEF$! (Ans: C)",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(CDEF) = 225 + 54 = 279\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(CDEF) = 225 + 54 = 279\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f5-total",
        caption: { "zh-HK": "梯形 CDEF 面積 = 279 cm²", en: "Area of trapezium CDEF = 279 cm²" },
        polygons: [
          { points: ["C", "D", "E", "F"], tone: "target", label: "279 cm²", labelOffset: [42, -22] },
        ],
        segments: [
          { a: "E", b: "C", tone: "auxiliary", dashed: true },
        ],
      },
      callout: {
        custom: { "zh-HK": "兩塊面積相加", en: "Sum of two triangles" },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["A", "B", "D"] },
        { kind: "polygon", points: ["E", "D", "C"] },
        { kind: "polygon", points: ["E", "F", "C"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["C", "D", "E", "F"], tone: "target", label: "279 cm²", labelOffset: [42, -22] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "比例尺", en: "Ratio Scale" },
      text: {
        "zh-HK": "$\\triangle EBF \\sim \\triangle BDA\\;(\\mathrm{AAA}) \\Longrightarrow$ 統一連比 $EF : AB : CD = 6k : 15k : 25k$",
        en: "$\\triangle EBF \\sim \\triangle BDA\\;(\\mathrm{AAA}) \\Longrightarrow$ unified scale $EF : AB : CD = 6k : 15k : 25k$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "梯形面積比例題核心：上半場先把平行底邊統一成無分數比例尺（$6k : 15k : 25k$）釘在圖上；下半場只需連 $EC$ 切成兩塊，沿同高底比順推即秒殺！",
    en: "Trapezium area ratio playbook: build an integer ratio scale ($6k : 15k : 25k$) on the parallel bases first, then split $CDEF$ with $EC$ and propagate areas via equal-height base ratios.",
  },
};
