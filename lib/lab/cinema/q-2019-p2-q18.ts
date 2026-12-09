import type { LabPrototype } from "../types.ts";

export const Q_2019_P2_Q18: LabPrototype = {
  id: "dse-2019-p2-q18",
  questionId: "dse-2019-p2-q18",
  wave: 13,
  topicIds: ["jr-22", "jr-19"],
  strategy: "backward",
  badge: {
    "zh-HK": "相似與畢氏 · 倒推找路",
    en: "Similarity & Pythagoras · Backwards Plan",
  },
  title: {
    "zh-HK": "2019 P2 Q18 · 等腰三角形與平行線 · 邊長求解",
    en: "2019 P2 Q18 · Isosceles Triangle & Parallel Lines · Side Length",
  },
  topicTag: {
    "zh-HK": "jr-22 / jr-19 相似三角形與畢氏定理",
    en: "jr-22 / jr-19 Similar Triangles & Pythagoras' Theorem",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: {
        "zh-HK": "$ABC$ 是等腰三角形，且 $AB = AC$",
        en: "$ABC$ is an isosceles triangle with $AB = AC$",
      },
      givenId: "g-isos",
    },
    {
      text: {
        "zh-HK": "。$D$ 及 $E$ 是 $AB$ 上的點，使得 ",
        en: ". $D$ and $E$ are points lying on $AB$ such that ",
      },
    },
    {
      text: {
        "zh-HK": "$AD = DE = 2EB$",
        en: "$AD = DE = 2EB$",
      },
      givenId: "g-ratio",
    },
    {
      text: {
        "zh-HK": "，而 $F$ 是 $AC$ 上的點，使得 ",
        en: " while $F$ is a point lying on $AC$ such that ",
      },
    },
    {
      text: {
        "zh-HK": "$DF \\parallel EC$",
        en: "$DF \\parallel EC$",
      },
      givenId: "g-parallel",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$\\angle ADF = 90^{\\circ}$",
        en: "$\\angle ADF = 90^{\\circ}$",
      },
      givenId: "g-right-adf",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$CE = 60\\,\\mathrm{cm}$",
        en: "$CE = 60\\,\\mathrm{cm}$",
      },
      givenId: "g-ce",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$EF =$", en: "$EF =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-isos": {
      id: "g-isos",
      caption: {
        "zh-HK": "已知等腰三角形 △ABC，其中 AB = AC",
        en: "Given isosceles triangle △ABC with AB = AC",
      },
      polygons: [{ points: ["A", "B", "C"], tone: "primary" }],
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "A", b: "C", tone: "primary" },
        { a: "B", b: "C", tone: "secondary" },
      ],
    },
    "g-ratio": {
      id: "g-ratio",
      caption: {
        "zh-HK": "D、E 在 AB 上且 AD = DE = 2EB",
        en: "D and E lie on AB with AD = DE = 2EB",
      },
      segments: [
        { a: "A", b: "D", tone: "primary", tickCount: 1 },
        { a: "D", b: "E", tone: "primary", tickCount: 1 },
        { a: "E", b: "B", tone: "secondary" },
      ],
      points: [
        { id: "D", tone: "primary" },
        { id: "E", tone: "primary" },
      ],
    },
    "g-parallel": {
      id: "g-parallel",
      caption: {
        "zh-HK": "已知平行線 DF // EC",
        en: "Given parallel lines DF // EC",
      },
      segments: [
        { a: "D", b: "F", tone: "secondary", parallelCount: 1, parallelPos: 0.5 },
        { a: "E", b: "C", tone: "secondary", parallelCount: 1, parallelPos: 0.42 },
      ],
    },
    "g-right-adf": {
      id: "g-right-adf",
      caption: {
        "zh-HK": "已知直角 ∠ADF = 90°",
        en: "Given right angle ∠ADF = 90°",
      },
      segments: [
        { a: "A", b: "D", tone: "primary" },
        { a: "D", b: "F", tone: "primary" },
      ],
      angles: [
        { vertex: "D", arm1: "A", arm2: "F", tone: "primary", rightAngle: true, radius: 13 },
      ],
    },
    "g-ce": {
      id: "g-ce",
      caption: {
        "zh-HK": "已知線段 CE = 60 cm",
        en: "Given length CE = 60 cm",
      },
      segments: [
        { a: "E", b: "C", tone: "primary", label: "60 cm", labelOffset: [-32, 18] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-ef",
    caption: { "zh-HK": "所求目標邊長 EF", en: "Target side length EF" },
    segments: [
      { a: "E", b: "F", tone: "target", label: "?", labelOffset: [8, 22] },
    ],
    points: [
      { id: "E", tone: "target" },
      { id: "F", tone: "target" },
    ],
  },
  targetLabel: {
    "zh-HK": "線段 $EF$ 的長度",
    en: "Length of $EF$",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求長", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (ZERO derived tone, ZERO computed numbers!) ─
    {
      id: "s1-target",
      phase: "setup",
      subtitle: {
        "zh-HK": "鎖定目標邊 $EF$！已知 $\\angle ADF = 90^{\\circ}$，直線 $ADE$ 另一側 $\\angle EDF$ 也是直角，所以 $EF$ 正是直角 $\\triangle EDF$ 的斜邊！",
        en: "Lock target edge $EF$! With $\\angle ADF = 90^{\\circ}$ on straight line $ADE$, $\\angle EDF = 90^{\\circ}$ too, so $EF$ is the hypotenuse of right $\\triangle EDF$!",
      },
      formula: {
        "zh-HK": "目標：$EF$（先找直角 $\\triangle EDF$ 的兩條直角邊 $DE$ 與 $DF$）",
        en: "Goal: $EF$ (find legs $DE$ and $DF$ of right $\\triangle EDF$ first)",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "鎖定直角 △EDF，倒推需先求 DE 與 DF",
          en: "Lock right △EDF; need legs DE and DF first",
        },
        polygons: [{ points: ["E", "D", "F"], tone: "secondary" }],
        segments: [
          { a: "A", b: "D", tone: "primary" },
          { a: "D", b: "E", tone: "secondary" },
          { a: "D", b: "F", tone: "secondary", parallelCount: 1, parallelPos: 0.5 },
          { a: "E", b: "C", tone: "primary", parallelCount: 1, parallelPos: 0.42, label: "60 cm", labelOffset: [-32, 18] },
          { a: "E", b: "F", tone: "target", label: "?", labelOffset: [8, 22] },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "F", tone: "primary", rightAngle: true, radius: 13 },
          { vertex: "D", arm1: "E", arm2: "F", tone: "secondary", rightAngle: true, radius: 13 },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定直角 △EDF", en: "Lock right △EDF" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "D", b: "F", tone: "primary", strokeHidden: true, parallelCount: 1, parallelPos: 0.5 },
          { a: "E", b: "C", tone: "primary", strokeHidden: true, parallelCount: 1, parallelPos: 0.42, label: "60 cm", labelOffset: [-32, 18] },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "F", tone: "primary", rightAngle: true, radius: 13 },
        ],
      },
    },
    {
      id: "s2-checkpoint-aec",
      phase: "setup",
      subtitle: {
        "zh-HK": "先找直角邊 $DE$！設 $EB = x$，由連比及 $AB = AC$ 得 $AE = 4x$、$AC = 5x$，配 $CE = 60\\,\\mathrm{cm}$。",
        en: "Let $EB=x \\Rightarrow AE=4x, AC=5x$ with $CE=60\\,\\mathrm{cm}$.",
      },
      highlight: {
        id: "h-s2-checkpoint-aec",
        caption: {
          "zh-HK": "△AEC 三邊為 4x、5x 與 60 cm，觀察點 E 處的角",
          en: "△AEC has sides 4x, 5x and 60 cm; inspect the angle at E",
        },
        polygons: [{ points: ["A", "E", "C"], tone: "secondary" }],
        segments: [
          { a: "A", b: "E", tone: "secondary", label: "4x", labelOffset: [-54, -22] },
          { a: "E", b: "B", tone: "primary", label: "x", labelOffset: [-28, -10] },
          { a: "A", b: "C", tone: "secondary", label: "5x", labelOffset: [42, -48] },
          { a: "D", b: "F", tone: "primary", parallelCount: 1, parallelPos: 0.5 },
          { a: "E", b: "C", tone: "primary", parallelCount: 1, parallelPos: 0.42, label: "60 cm", labelOffset: [-32, 18] },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "F", tone: "primary", rightAngle: true, radius: 13 },
          { vertex: "E", arm1: "A", arm2: "C", tone: "target", radius: 22, label: "?", labelOffset: [6, -2] },
        ],
      },
      callout: {
        custom: { "zh-HK": "觀察 △AEC 的內角", en: "Check angle in △AEC" },
        tone: "target",
      },
      checkpoint: {
        id: "cp-2019-q18-aec",
        prompt: {
          "zh-HK": "動動腦：要在 $\\triangle AEC$ 求 $x$，還需哪個關鍵性質？",
          en: "Which property unlocks $x$ in $\\triangle AEC$?",
        },
        options: [
          {
            id: "opt-isos-base",
            label: {
              "zh-HK": "用等腰底角求出 $\\angle B$ 的度數",
              en: "Find $\\angle B$ via base angles",
            },
            correct: false,
            hint: {
              "zh-HK": "題幹沒給角度，改看 $DF \\parallel EC$ 對點 $E$ 的作用！",
              en: "No angle is given; check $DF \\parallel EC$ at $E$!",
            },
          },
          {
            id: "opt-corr-90",
            label: {
              "zh-HK": "由平行線同位角得 $\\angle AEC = 90^{\\circ}$",
              en: "Use $DF \\parallel EC$ for $\\angle AEC=90^{\\circ}$",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！同位角得 $\\angle AEC = 90^{\\circ}$，即可求 $x$！",
              en: "Spot on! $\\angle AEC=90^{\\circ}$ unlocks $x$!",
            },
          },
          {
            id: "opt-area-abc",
            label: {
              "zh-HK": "先求大三角形 $ABC$ 的總面積",
              en: "Find area of $\\triangle ABC$ first",
            },
            correct: false,
            hint: {
              "zh-HK": "底 $BC$ 與高皆未知，改看 $\\triangle AEC$ 的平行線！",
              en: "$BC$ and height are unknown; check $DF \\parallel EC$!",
            },
          },
        ],
      },
    },
    {
      id: "s3-plan-df",
      phase: "setup",
      subtitle: {
        "zh-HK": "再看另一條直角邊 $DF$：因為 $DF \\parallel EC$，得 $\\triangle ADF \\sim \\triangle AEC$，配 $AD = DE$ 即可由 $EC = 60\\,\\mathrm{cm}$ 直接推出 $DF$！",
        en: "Now chase leg $DF$: $DF \\parallel EC$ gives $\\triangle ADF \\sim \\triangle AEC$, so $AD = DE$ directly links $EC = 60\\,\\mathrm{cm}$ to $DF$!",
      },
      formula: {
        "zh-HK": "$DF \\parallel EC \\implies \\triangle ADF \\sim \\triangle AEC \\implies \\dfrac{DF}{EC} = \\dfrac{AD}{AE}$",
        en: "$DF \\parallel EC \\implies \\triangle ADF \\sim \\triangle AEC \\implies \\dfrac{DF}{EC} = \\dfrac{AD}{AE}$",
      },
      highlight: {
        id: "h-s3-plan-df",
        caption: {
          "zh-HK": "由平行線鎖定 △ADF ~ △AEC，從 EC 倒推 DF",
          en: "Parallel lines lock △ADF ~ △AEC, linking EC to DF",
        },
        polygons: [
          { points: ["A", "E", "C"], tone: "primary", fillHidden: true },
          { points: ["A", "D", "F"], tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "E", tone: "primary" },
          { a: "A", b: "C", tone: "primary" },
          { a: "E", b: "C", tone: "primary", parallelCount: 1, parallelPos: 0.42, label: "60 cm", labelOffset: [-32, 18] },
          { a: "A", b: "D", tone: "secondary", tickCount: 1 },
          { a: "D", b: "E", tone: "primary", tickCount: 1 },
          { a: "A", b: "F", tone: "secondary" },
          { a: "D", b: "F", tone: "target", parallelCount: 1, parallelPos: 0.5, label: "DF = ?", labelOffset: [4, -22] },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "F", tone: "primary", radius: 28, label: "∠A", labelOffset: [0, 8] },
          { vertex: "D", arm1: "A", arm2: "F", tone: "secondary", rightAngle: true, radius: 13 },
          { vertex: "E", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 13 },
          { vertex: "F", arm1: "A", arm2: "D", tone: "secondary", radius: 24, doubleArc: true },
          { vertex: "C", arm1: "A", arm2: "E", tone: "primary", radius: 32, doubleArc: true },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "E", b: "C", offset: [16, 4.7] },
            to: { kind: "segment", a: "D", b: "F", offset: [16, 4.7] },
            tone: "secondary",
            dashed: true,
            curve: 52,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "相似三角形",
          en: "AAA",
        },
        tone: "secondary",
      },
    },
    {
      id: "s4-plan-route",
      phase: "setup",
      subtitle: {
        "zh-HK": "全題路線打通！先在直角 $\\triangle AEC$ 算出 $x$ 得 $DE$，再靠 $\\triangle ADF \\sim \\triangle AEC$ 求 $DF$，最後在直角 $\\triangle EDF$ 算出 $EF$！",
        en: "Full route open! Solve $x$ for $DE$ in right $\\triangle AEC$, find $DF$ via $\\triangle ADF \\sim \\triangle AEC$, then compute $EF$ in right $\\triangle EDF$!",
      },
      formula: {
        "zh-HK": "路線：$\\triangle AEC \\to DE$；$\\triangle ADF \\sim \\triangle AEC \\to DF$；$\\triangle EDF \\to EF$",
        en: "Plan: $\\triangle AEC \\to DE$; $\\triangle ADF \\sim \\triangle AEC \\to DF$; $\\triangle EDF \\to EF$",
      },
      highlight: {
        id: "h-s4-plan-route",
        caption: {
          "zh-HK": "雙直角三角形 △AEC 與 △EDF 串起完整求解路線",
          en: "Twin right triangles △AEC and △EDF complete the route to EF",
        },
        polygons: [
          { points: ["A", "E", "C"], tone: "primary", fillHidden: true },
          { points: ["E", "D", "F"], tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "E", tone: "primary" },
          { a: "A", b: "C", tone: "primary" },
          { a: "E", b: "C", tone: "primary", parallelCount: 1, parallelPos: 0.42, label: "60 cm", labelOffset: [-32, 18] },
          { a: "D", b: "E", tone: "secondary" },
          { a: "D", b: "F", tone: "secondary", parallelCount: 1, parallelPos: 0.5 },
          { a: "E", b: "F", tone: "target", label: "?", labelOffset: [8, 22] },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "F", tone: "primary", rightAngle: true, radius: 13 },
          { vertex: "E", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 13 },
          { vertex: "D", arm1: "E", arm2: "F", tone: "secondary", rightAngle: true, radius: 13 },
        ],
      },
      callout: {
        custom: { "zh-HK": "打通雙直角路線", en: "Twin right-△ route" },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame!) ─────────
    {
      id: "f1-aec-90",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：因為 $DF \\parallel EC$ 且 $\\angle ADF = 90^{\\circ}$，由同位角相等得 $\\angle AEC = 90^{\\circ}$！",
        en: "Step 1: Since $DF \\parallel EC$ and $\\angle ADF = 90^{\\circ}$, corresponding angles give $\\angle AEC = 90^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$DF \\parallel EC \\implies \\angle AEC = \\angle ADF = 90^{\\circ}$",
        en: "$DF \\parallel EC \\implies \\angle AEC = \\angle ADF = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f1-aec-90",
        caption: {
          "zh-HK": "平行線同位角把 ∠ADF = 90° 搬至 ∠AEC = 90°",
          en: "Corresponding angles copy ∠ADF = 90° to ∠AEC = 90°",
        },
        segments: [
          { a: "A", b: "D", tone: "primary" },
          { a: "D", b: "E", tone: "primary" },
          { a: "D", b: "F", tone: "primary", parallelCount: 1, parallelPos: 0.5 },
          { a: "E", b: "C", tone: "derived", parallelCount: 1, parallelPos: 0.42, label: "60 cm", labelOffset: [-32, 18] },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "F", tone: "primary", rightAngle: true, radius: 13, label: "90°", labelOffset: [4, -4] },
          { vertex: "E", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 13, label: "90°", labelOffset: [20, 13] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "A", arm2: "F", radius: 16, offset: [4, 2] },
            to: { kind: "angle", vertex: "E", arm1: "A", arm2: "C", radius: 16, offset: [4, -6] },
            tone: "derived",
            curve: -28,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "同位角, DF // EC",
          en: "corr. ∠s, DF // EC",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "E", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 13 },
        ],
      },
    },
    {
      id: "f2-express-x",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：設 $EB = x$，由 $AD = DE = 2EB$ 得 $AD = DE = 2x$、$AE = 4x$ 及 $AB = 5x$；因等腰 $\\triangle ABC$ 中 $AB = AC$，故 $AC = 5x$！",
        en: "Step 2: Let $EB = x$. Then $AD = DE = 2x$, $AE = 4x$ and $AB = 5x$; since isosceles $\\triangle ABC$ has $AB = AC$, $AC = 5x$!",
      },
      formula: {
        "zh-HK": "$EB = x \\implies AD = DE = 2x,\\; AE = 4x,\\; AC = AB = 5x$",
        en: "$EB = x \\implies AD = DE = 2x,\\; AE = 4x,\\; AC = AB = 5x$",
      },
      highlight: {
        id: "h-f2-express-x",
        caption: {
          "zh-HK": "以 x 表示 AB 各段與等腰邊 AC = 5x",
          en: "Express segments on AB and equal side AC = 5x in terms of x",
        },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary", fillHidden: true }],
        segments: [
          { a: "A", b: "D", tone: "derived", tickCount: 1, label: "2x", labelOffset: [-34, -14] },
          { a: "D", b: "E", tone: "derived", tickCount: 1, label: "2x", labelOffset: [-34, -14] },
          { a: "E", b: "B", tone: "secondary", label: "x", labelOffset: [-28, -10] },
          { a: "A", b: "C", tone: "derived", label: "5x", labelOffset: [42, -48] },
          { a: "B", b: "C", tone: "secondary" },
        ],
      },
      callout: {
        theorem: {
          zh: "等腰三角形性質",
          en: "prop. of isos. △",
        },
        tone: "derived",
      },
    },
    {
      id: "f3-pyth-x",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在直角 $\\triangle AEC$ 中，$AE = 4x$、$CE = 60\\,\\mathrm{cm}$、斜邊 $AC = 5x$，用畢氏定理解出 $x = 20\\,\\mathrm{cm}$，故 $DE = 2x = 40\\,\\mathrm{cm}$！",
        en: "Step 3: In right $\\triangle AEC$, $AE = 4x$, $CE = 60\\,\\mathrm{cm}$ and hypotenuse $AC = 5x$. Pythagoras' theorem gives $x = 20\\,\\mathrm{cm}$, so $DE = 2x = 40\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$(4x)^2 + 60^2 = (5x)^2 \\implies 9x^2 = 3600 \\implies x = 20,\\; DE = 40\\,\\mathrm{cm}$",
        en: "$(4x)^2 + 60^2 = (5x)^2 \\implies 9x^2 = 3600 \\implies x = 20,\\; DE = 40\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f3-pyth-x",
        caption: {
          "zh-HK": "直角 △AEC 用畢氏定理得 x = 20 cm，故 DE = 40 cm",
          en: "Pythagoras in right △AEC gives x = 20 cm, hence DE = 40 cm",
        },
        polygons: [{ points: ["A", "E", "C"], tone: "derived" }],
        segments: [
          { a: "A", b: "E", tone: "derived", label: "4x", labelOffset: [-54, -22] },
          { a: "E", b: "C", tone: "primary", parallelCount: 1, parallelPos: 0.42, label: "60 cm", labelOffset: [-32, 18] },
          { a: "A", b: "C", tone: "derived", label: "5x", labelOffset: [42, -48] },
          { a: "D", b: "E", tone: "target", label: "40 cm", labelOffset: [-42, -12] },
        ],
        angles: [
          { vertex: "E", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 13 },
        ],
      },
      callout: {
        theorem: {
          zh: "畢氏定理",
          en: "Pyth. theorem",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "D", b: "E", tone: "derived", strokeHidden: true, label: "40 cm", labelOffset: [-42, -12] },
        ],
      },
    },
    {
      id: "f4-similar-adf-aec",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：在 $\\triangle ADF$ 與 $\\triangle AEC$ 中，共角 $\\angle A$ 且同位角 $\\angle ADF = \\angle AEC = 90^{\\circ}$、$\\angle AFD = \\angle ACE$，故 $\\triangle ADF \\sim \\triangle AEC$！",
        en: "Step 4: $\\triangle ADF$ and $\\triangle AEC$ share $\\angle A$ with corresponding angles $\\angle ADF = \\angle AEC = 90^{\\circ}$ and $\\angle AFD = \\angle ACE$, so $\\triangle ADF \\sim \\triangle AEC$!",
      },
      formula: {
        "zh-HK": "$\\angle A = \\angle A,\\; \\angle ADF = \\angle AEC$\n$\\angle AFD = \\angle ACE$\n$\\implies \\triangle ADF \\sim \\triangle AEC\\;(\\mathrm{AAA})$",
        en: "$\\angle A = \\angle A,\\; \\angle ADF = \\angle AEC$\n$\\angle AFD = \\angle ACE$\n$\\implies \\triangle ADF \\sim \\triangle AEC\\;(\\mathrm{AAA})$",
      },
      highlight: {
        id: "h-f4-similar-adf-aec",
        caption: {
          "zh-HK": "三組對應角相等，證得 △ADF ~ △AEC",
          en: "Three equal angle pairs establish △ADF ~ △AEC",
        },
        polygons: [
          { points: ["A", "E", "C"], tone: "secondary", fillHidden: true },
          { points: ["A", "D", "F"], tone: "derived" },
        ],
        segments: [
          { a: "A", b: "E", tone: "secondary" },
          { a: "A", b: "C", tone: "secondary" },
          { a: "E", b: "C", tone: "secondary", parallelCount: 1, parallelPos: 0.42, label: "60 cm", labelOffset: [-32, 18] },
          { a: "A", b: "D", tone: "derived", tickCount: 1 },
          { a: "D", b: "E", tone: "secondary", tickCount: 1, label: "40 cm", labelOffset: [-42, -12] },
          { a: "A", b: "F", tone: "derived" },
          { a: "D", b: "F", tone: "derived", parallelCount: 1, parallelPos: 0.5 },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "F", tone: "primary", radius: 28, label: "∠A", labelOffset: [0, 8] },
          { vertex: "D", arm1: "A", arm2: "F", tone: "derived", rightAngle: true, radius: 13 },
          { vertex: "E", arm1: "A", arm2: "C", tone: "secondary", rightAngle: true, radius: 13 },
          { vertex: "F", arm1: "A", arm2: "D", tone: "derived", radius: 24, doubleArc: true },
          { vertex: "C", arm1: "A", arm2: "E", tone: "secondary", radius: 32, doubleArc: true },
        ],
      },
      callout: {
        theorem: {
          zh: "相似三角形",
          en: "AAA",
        },
        tone: "derived",
      },
    },
    {
      id: "f5-find-df",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：因 $AD = DE$，相似比 $\\dfrac{AD}{AE} = \\dfrac{1}{2}$，由對應邊成比例得 $DF = 60 \\times \\dfrac{1}{2} = 30\\,\\mathrm{cm}$！",
        en: "Step 5: Since $AD = DE$, the scale ratio is $\\dfrac{AD}{AE} = \\dfrac{1}{2}$. By corresponding sides of similar triangles, $DF = 60 \\times \\dfrac{1}{2} = 30\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$\\dfrac{DF}{EC} = \\dfrac{AD}{AE} = \\dfrac{1}{2} \\implies DF = 60 \\times \\dfrac{1}{2} = 30\\,\\mathrm{cm}$",
        en: "$\\dfrac{DF}{EC} = \\dfrac{AD}{AE} = \\dfrac{1}{2} \\implies DF = 60 \\times \\dfrac{1}{2} = 30\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f5-find-df",
        caption: {
          "zh-HK": "對應邊比例 × 1/2：EC(60 cm) → DF(30 cm)",
          en: "Corresponding side scale × 1/2: EC(60 cm) → DF(30 cm)",
        },
        polygons: [
          { points: ["A", "E", "C"], tone: "secondary", fillHidden: true },
          { points: ["A", "D", "F"], tone: "derived" },
        ],
        segments: [
          { a: "A", b: "E", tone: "secondary" },
          { a: "A", b: "C", tone: "secondary" },
          { a: "E", b: "C", tone: "primary", parallelCount: 1, parallelPos: 0.42, label: "60 cm", labelOffset: [-32, 18] },
          { a: "A", b: "D", tone: "derived", tickCount: 1 },
          { a: "D", b: "E", tone: "secondary", tickCount: 1, label: "40 cm", labelOffset: [-42, -12] },
          { a: "A", b: "F", tone: "derived" },
          { a: "D", b: "F", tone: "derived", parallelCount: 1, parallelPos: 0.5, label: "30 cm", labelOffset: [4, -22] },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "E", b: "C", offset: [16, 4.7] },
            to: { kind: "segment", a: "D", b: "F", offset: [16, 4.7] },
            tone: "derived",
            curve: 52,
            label: "× 1/2",
            labelOffset: [18, -2],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "相似三角形對應邊",
          en: "corr. sides, ~ △s",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "D", b: "F", tone: "derived", strokeHidden: true, label: "30 cm", labelOffset: [4, -22] },
        ],
      },
    },
    {
      id: "f6-edf-90",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 6 步：因為 $ADE$ 是一條直線且 $\\angle ADF = 90^{\\circ}$，由直線上的鄰角互補得 $\\angle EDF = 90^{\\circ}$！",
        en: "Step 6: Since $ADE$ is a straight line and $\\angle ADF = 90^{\\circ}$, adjacent angles on a straight line give $\\angle EDF = 90^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle EDF = 180^{\\circ} - \\angle ADF = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$",
        en: "$\\angle EDF = 180^{\\circ} - \\angle ADF = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f6-edf-90",
        caption: {
          "zh-HK": "直線 ADE 上的鄰角得 ∠EDF = 90°",
          en: "Adjacent angles on straight line ADE give ∠EDF = 90°",
        },
        segments: [
          { a: "A", b: "D", tone: "primary" },
          { a: "D", b: "E", tone: "derived", label: "40 cm", labelOffset: [-42, -12] },
          { a: "D", b: "F", tone: "derived", label: "30 cm", labelOffset: [4, -22] },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "F", tone: "primary", rightAngle: true, radius: 13 },
          { vertex: "D", arm1: "E", arm2: "F", tone: "derived", rightAngle: true, radius: 13, label: "90°", labelOffset: [8, 4] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "A", arm2: "F", radius: 15, offset: [6, -2] },
            to: { kind: "angle", vertex: "D", arm1: "E", arm2: "F", radius: 15, offset: [6, 2] },
            tone: "derived",
            curve: -26,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "E", arm1: "A", arm2: "C" },
      ],
      callout: {
        theorem: {
          zh: "直線上的鄰角",
          en: "adj. ∠s on st. line",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "D", arm1: "E", arm2: "F", tone: "derived", rightAngle: true, radius: 13 },
        ],
      },
    },
    {
      id: "f7-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 7 步：在直角 $\\triangle EDF$ 中，兩直角邊為 $DE = 40\\,\\mathrm{cm}$ 與 $DF = 30\\,\\mathrm{cm}$，由畢氏定理求得 $EF = 50\\,\\mathrm{cm}$！（選 D）",
        en: "Step 7: In right $\\triangle EDF$, legs $DE = 40\\,\\mathrm{cm}$ and $DF = 30\\,\\mathrm{cm}$ give hypotenuse $EF = 50\\,\\mathrm{cm}$ by Pythagoras' theorem! (Ans: D)",
      },
      formula: {
        "zh-HK": "$EF = \\sqrt{DE^2 + DF^2} = \\sqrt{40^2 + 30^2} = \\sqrt{2500} = 50\\,\\mathrm{cm}$",
        en: "$EF = \\sqrt{DE^2 + DF^2} = \\sqrt{40^2 + 30^2} = \\sqrt{2500} = 50\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f7-final",
        caption: {
          "zh-HK": "直角 △EDF 用畢氏定理得 EF = 50 cm",
          en: "Pythagoras in right △EDF gives EF = 50 cm",
        },
        polygons: [{ points: ["E", "D", "F"], tone: "target" }],
        segments: [
          { a: "D", b: "E", tone: "derived", label: "40 cm", labelOffset: [-42, -12] },
          { a: "D", b: "F", tone: "derived", label: "30 cm", labelOffset: [4, -22] },
          { a: "E", b: "F", tone: "target", label: "50 cm", labelOffset: [8, 22] },
        ],
        angles: [
          { vertex: "D", arm1: "E", arm2: "F", tone: "derived", rightAngle: true, radius: 13 },
        ],
        points: [
          { id: "E", tone: "target" },
          { id: "F", tone: "target" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "D", arm1: "A", arm2: "F" },
        { kind: "angle", vertex: "E", arm1: "A", arm2: "C" },
      ],
      callout: {
        theorem: {
          zh: "畢氏定理",
          en: "Pyth. theorem",
        },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "E", b: "F", tone: "target", label: "50 cm", labelOffset: [8, 22] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "同位搬直角", en: "Copy 90°" },
      text: {
        "zh-HK": "由 $DF \\parallel EC$ 與 $\\angle ADF = 90^{\\circ}$ 得 $\\angle AEC = 90^{\\circ}$；設 $EB = x$ 配 $AB = AC$ 得 $AE = 4x$、$AC = 5x$，在直角 $\\triangle AEC$ 求 $x$ 與 $DE$",
        en: "$DF \\parallel EC$ and $\\angle ADF = 90^{\\circ}$ give $\\angle AEC = 90^{\\circ}$; letting $EB = x$ with $AB = AC$ gives $AE = 4x$, $AC = 5x$ to solve $x$ and $DE$ in right $\\triangle AEC$",
      },
    },
    {
      badge: { zh: "相似配畢氏", en: "Sim. + Pyth." },
      text: {
        "zh-HK": "由 $\\triangle ADF \\sim \\triangle AEC$ 及 $AD = DE$ 得 $DF = \\frac{1}{2}EC$，最後在直角 $\\triangle EDF$ 用畢氏定理一次求出 $EF$",
        en: "$\\triangle ADF \\sim \\triangle AEC$ with $AD = DE$ gives $DF = \\frac{1}{2}EC$, then Pythagoras' theorem in right $\\triangle EDF$ yields $EF$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "見「等腰三角形＋平行線＋邊段連比」：先設最短段 $EB = x$ 把腰長寫成 $AE = 4x$、$AC = 5x$，再用同位角搬出直角 $\\angle AEC = 90^{\\circ}$ 配畢氏定理秒解 $3\\text{-}4\\text{-}5$ 直角三角形得 $DE = 40\\,\\mathrm{cm}$；接著由 $\\triangle ADF \\sim \\triangle AEC$ 取半得 $DF = 30\\,\\mathrm{cm}$，最後在直角 $\\triangle EDF$ 算出 $EF = 50\\,\\mathrm{cm}$！",
    en: "With an isosceles triangle, parallel lines, and segment ratios, set $EB = x$ so $AE = 4x$ and $AC = 5x$, copy $\\angle AEC = 90^{\\circ}$ by corresponding angles to solve the $3\\text{-}4\\text{-}5$ right $\\triangle AEC$ for $DE = 40\\,\\mathrm{cm}$, halve $EC$ via $\\triangle ADF \\sim \\triangle AEC$ for $DF = 30\\,\\mathrm{cm}$, and apply Pythagoras' theorem in right $\\triangle EDF$ to get $EF = 50\\,\\mathrm{cm}$!",
  },
};
