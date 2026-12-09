import type { LabPrototype } from "../types.ts";

const SUPPRESS_PART_A_FOR_PARALLELS = [
  { kind: "angle" as const, vertex: "A", arm1: "C", arm2: "E" },
  { kind: "angle" as const, vertex: "D", arm1: "A", arm2: "B" },
  { kind: "angle" as const, vertex: "E", arm1: "A", arm2: "B" },
];

const SUPPRESS_PART_A_FOR_B = [
  { kind: "angle" as const, vertex: "A", arm1: "C", arm2: "E" },
  { kind: "angle" as const, vertex: "D", arm1: "A", arm2: "B" },
  { kind: "angle" as const, vertex: "E", arm1: "A", arm2: "B" },
  { kind: "angle" as const, vertex: "E", arm1: "B", arm2: "C" },
];

const SUPPRESS_FOR_FINAL_B = [
  { kind: "angle" as const, vertex: "A", arm1: "C", arm2: "E" },
  { kind: "angle" as const, vertex: "D", arm1: "A", arm2: "B" },
  { kind: "angle" as const, vertex: "E", arm1: "A", arm2: "B" },
  { kind: "angle" as const, vertex: "B", arm1: "D", arm2: "E" },
];

export const Q_2020_P1_Q8: LabPrototype = {
  id: "dse-2020-p1-q8",
  questionId: "dse-2020-p1-q8",
  wave: 15,
  topicIds: ["jr-19", "jr-21"],
  strategy: "backward",
  badge: {
    "zh-HK": "卷一求角與表示 · 倒推找路",
    en: "Paper 1 Angles · Plan Backwards",
  },
  title: {
    "zh-HK": "2020 P1 Q8 · 平行線與等腰求角 · 數值與代數表示",
    en: "2020 P1 Q8 · Parallel Lines & Isosceles Angles · Value & Expression",
  },
  topicTag: {
    "zh-HK": "jr-19 / jr-21 直線與三角形求角",
    en: "jr-19 / jr-21 Angles in Lines & Triangles",
  },
  vertexLabelOffsets: {
    F: [28, -2],
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖 1 中，", en: "In Figure 1, " },
    },
    {
      text: {
        "zh-HK": "$B$ 及 $D$ 分別是 $AC$ 及 $AE$ 上的點",
        en: "$B$ and $D$ lie on $AC$ and $AE$ respectively",
      },
      givenId: "g-on-sides",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$BE$ 與 $CD$ 相交於點 $F$",
        en: "$BE$ and $CD$ intersect at $F$",
      },
      givenId: "g-intersect",
    },
    {
      text: { "zh-HK": "。已知 ", en: ". Given " },
    },
    {
      text: { "zh-HK": "$AB = BE$", en: "$AB = BE$" },
      givenId: "g-isos",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: { "zh-HK": "$BD \\parallel CE$", en: "$BD \\parallel CE$" },
      givenId: "g-parallel",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: {
        "zh-HK": "$\\angle CAE = 30^{\\circ}$",
        en: "$\\angle CAE = 30^{\\circ}$",
      },
      givenId: "g-cae",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$\\angle ADB = 42^{\\circ}$",
        en: "$\\angle ADB = 42^{\\circ}$",
      },
      givenId: "g-adb",
    },
    {
      text: { "zh-HK": "。(a) ", en: ". (a) " },
    },
    {
      text: {
        "zh-HK": "求 $\\angle BEC$",
        en: "Find $\\angle BEC$",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。(b) 設 ", en: ". (b) Let " },
    },
    {
      text: {
        "zh-HK": "$\\angle BDC = \\theta$",
        en: "$\\angle BDC = \\theta$",
      },
      givenId: "g-theta",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "以 $\\theta$ 表示 $\\angle CFE$",
        en: "Express $\\angle CFE$ in terms of $\\theta$",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。", en: "." },
    },
  ],
  givenHighlights: {
    "g-on-sides": {
      id: "g-on-sides",
      caption: {
        "zh-HK": "點 B 與 D 分別在線段 AC 及 AE 上",
        en: "Points B and D lie on AC and AE respectively",
      },
      segments: [
        { a: "A", b: "C", tone: "primary" },
        { a: "A", b: "E", tone: "primary" },
      ],
      points: [
        { id: "B", tone: "primary" },
        { id: "D", tone: "primary" },
      ],
    },
    "g-intersect": {
      id: "g-intersect",
      caption: {
        "zh-HK": "線段 BE 與 CD 相交於點 F",
        en: "Segments BE and CD intersect at F",
      },
      segments: [
        { a: "B", b: "E", tone: "primary" },
        { a: "C", b: "D", tone: "primary" },
      ],
      points: [{ id: "F", tone: "primary" }],
    },
    "g-isos": {
      id: "g-isos",
      caption: {
        "zh-HK": "已知等長邊 AB = BE",
        en: "Given equal sides AB = BE",
      },
      segments: [
        { a: "A", b: "B", tone: "primary", tickCount: 1 },
        { a: "B", b: "E", tone: "primary", tickCount: 1 },
      ],
    },
    "g-parallel": {
      id: "g-parallel",
      caption: {
        "zh-HK": "已知平行線 BD // CE",
        en: "Given parallel lines BD // CE",
      },
      segments: [
        { a: "B", b: "D", tone: "primary", parallelCount: 1 },
        { a: "C", b: "E", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-cae": {
      id: "g-cae",
      caption: {
        "zh-HK": "已知 ∠CAE = 30°",
        en: "Given ∠CAE = 30°",
      },
      segments: [
        { a: "A", b: "C", tone: "primary" },
        { a: "A", b: "E", tone: "primary" },
      ],
      angles: [
        { vertex: "A", arm1: "C", arm2: "E", tone: "primary", radius: 42, label: "30°" },
      ],
    },
    "g-adb": {
      id: "g-adb",
      caption: {
        "zh-HK": "已知 ∠ADB = 42°",
        en: "Given ∠ADB = 42°",
      },
      segments: [
        { a: "A", b: "D", tone: "primary" },
        { a: "B", b: "D", tone: "primary" },
      ],
      angles: [
        { vertex: "D", arm1: "A", arm2: "B", tone: "primary", radius: 34, label: "42°" },
      ],
    },
    "g-theta": {
      id: "g-theta",
      caption: {
        "zh-HK": "(b) 設 ∠BDC = θ",
        en: "(b) Let ∠BDC = θ",
      },
      segments: [
        { a: "B", b: "D", tone: "primary" },
        { a: "C", b: "D", tone: "primary" },
      ],
      angles: [
        {
          vertex: "D",
          arm1: "B",
          arm2: "C",
          tone: "primary",
          radius: 36,
          label: "θ",
          labelOffset: [-38, 46],
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-bec-cfe",
    caption: {
      "zh-HK": "(a) 求 ∠BEC；(b) 以 θ 表示 ∠CFE",
      en: "(a) Find ∠BEC; (b) Express ∠CFE in terms of θ",
    },
    angles: [
      {
        vertex: "E",
        arm1: "B",
        arm2: "C",
        tone: "target",
        radius: 56,
        label: "?",
        labelOffset: [-46, 33],
      },
      {
        vertex: "F",
        arm1: "C",
        arm2: "E",
        tone: "target",
        radius: 18,
        label: "?",
        labelOffset: [-10, -8],
      },
    ],
  },
  targetLabel: {
    "zh-HK": "(a) $\\angle BEC$ ｜ (b) 以 $\\theta$ 表示 $\\angle CFE$",
    en: "(a) $\\angle BEC$ | (b) $\\angle CFE$ in terms of $\\theta$",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 分部推演", en: "② Solve Parts (a)–(b)" },
  },
  frames: [
    // ── Part 1: Backwards Planning (ZERO derived tone, ZERO computed values!) ──
    {
      id: "s1-plan-a-parallel",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "先看 (a)：目標是 $\\angle BEC$，配上平行線 $BD \\parallel CE$ 與截線 $BE$，轉求它的內錯角 $\\angle DBE$ 即可！",
        en: "Start with (a): $BD \\parallel CE$ with transversal $BE$ redirects target $\\angle BEC$ to its alternate angle $\\angle DBE$!",
      },
      formula: {
        "zh-HK": "$BD \\parallel CE$\n$\\implies \\angle BEC = \\angle DBE$",
        en: "$BD \\parallel CE$\n$\\implies \\angle BEC = \\angle DBE$",
      },
      highlight: {
        id: "h-s1-plan-a-parallel",
        caption: {
          "zh-HK": "由平行線 BD // CE 與截線 BE，將目標 ∠BEC 轉向內錯角 ∠DBE",
          en: "Parallel lines BD // CE with transversal BE link target ∠BEC to ∠DBE",
        },
        segments: [
          { a: "B", b: "D", tone: "primary", parallelCount: 1 },
          { a: "C", b: "E", tone: "primary", parallelCount: 1 },
          { a: "B", b: "E", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "B",
            arm2: "C",
            tone: "target",
            radius: 56,
            label: "?",
            labelOffset: [-46, 33],
          },
          {
            vertex: "B",
            arm1: "D",
            arm2: "E",
            tone: "secondary",
            radius: 48,
            label: "?",
            labelOffset: [62, -45],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "E", arm1: "B", arm2: "C", radius: 56, offset: [-46, 33] },
            to: { kind: "angle", vertex: "B", arm1: "D", arm2: "E", radius: 48, offset: [62, -45] },
            tone: "target",
            dashed: true,
            curve: 56,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "倒推轉求內錯角", en: "Trace to alt. angle" },
        tone: "target",
      },
    },
    {
      id: "s2-checkpoint-isos",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "在 $\\triangle BDE$ 已有外角 $\\angle ADB = 42^{\\circ}$，只差知道 $\\angle AEB$ 就能連通 $\\angle DBE$！",
        en: "Given $\\angle ADB = 42^{\\circ}$, finding $\\angle AEB$ unlocks $\\angle DBE$!",
      },
      highlight: {
        id: "h-s2-checkpoint-isos",
        caption: {
          "zh-HK": "聚焦 △ABE 與外角 ∠ADB = 42°，思考如何先求 ∠AEB",
          en: "Focus on △ABE and exterior ∠ADB = 42° to find ∠AEB",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 1 },
          { a: "B", b: "E", tone: "primary", tickCount: 1 },
          { a: "A", b: "E", tone: "secondary" },
          { a: "B", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "E", tone: "primary", radius: 42, label: "30°" },
          { vertex: "D", arm1: "A", arm2: "B", tone: "primary", radius: 34, label: "42°" },
          { vertex: "E", arm1: "A", arm2: "B", tone: "target", radius: 44, label: "?" },
        ],
      },
      callout: {
        custom: { "zh-HK": "找出 ∠AEB 的線索", en: "Find clue for ∠AEB" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "A", arm1: "C", arm2: "E", tone: "primary", radius: 42, label: "30°" },
          { vertex: "D", arm1: "A", arm2: "B", tone: "primary", radius: 34, label: "42°" },
        ],
      },
      checkpoint: {
        id: "cp-2020-p1-q8-isos",
        prompt: {
          "zh-HK": "動動腦：靠哪個條件可直接得知 $\\angle AEB$？",
          en: "Which given directly gives $\\angle AEB$?",
        },
        options: [
          {
            id: "opt-parallel",
            label: {
              "zh-HK": "平行線 $BD \\parallel CE$",
              en: "Parallel lines $BD \\parallel CE$",
            },
            correct: false,
            hint: {
              "zh-HK": "平行線連起 $\\angle BEC$ 與 $\\angle DBE$，試改看 $\\triangle ABE$。",
              en: "Parallel lines link $\\angle BEC$ and $\\angle DBE$; check $\\triangle ABE$.",
            },
          },
          {
            id: "opt-adb",
            label: {
              "zh-HK": "只用 $\\angle ADB = 42^{\\circ}$",
              en: "Using $\\angle ADB = 42^{\\circ}$ alone",
            },
            correct: false,
            hint: {
              "zh-HK": "單靠 $42^{\\circ}$ 仍欠一角，留意 $\\triangle ABE$ 哪兩條邊相等。",
              en: "Look at the two equal sides in $\\triangle ABE$ instead.",
            },
          },
          {
            id: "opt-isos",
            label: {
              "zh-HK": "等腰 $AB = BE$ 配 $\\angle CAE = 30^{\\circ}$",
              en: "$AB = BE$ with $\\angle CAE = 30^{\\circ}$",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！$\\triangle ABE$ 是等腰三角形，底角立刻對應 $\\angle AEB$。",
              en: "Correct! Isosceles $\\triangle ABE$ links $\\angle BAE$ to $\\angle AEB$.",
            },
          },
        ],
      },
    },
    {
      id: "s3-plan-b-vert",
      phase: "setup",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "再預覽 (b)：兩直線相交令 $\\angle CFE = \\angle BFD$；只要在 $\\triangle BFD$ 配上 $\\angle BDC = \\theta$ 與 (a) 的 $\\angle DBE$ 就能求出！",
        en: "Preview (b): crossing lines give $\\angle CFE = \\angle BFD$; in $\\triangle BFD$, $\\angle BDC = \\theta$ and $\\angle DBE$ from (a) finish it!",
      },
      formula: {
        "zh-HK": "$\\angle CFE = \\angle BFD$\n$\\implies \\angle CFE = 180^{\\circ} - \\angle DBE - \\theta$",
        en: "$\\angle CFE = \\angle BFD$\n$\\implies \\angle CFE = 180^{\\circ} - \\angle DBE - \\theta$",
      },
      highlight: {
        id: "h-s3-plan-b-vert",
        caption: {
          "zh-HK": "由對頂角將目標 ∠CFE 轉入 △BFD，配 ∠BDC = θ 與 ∠DBE",
          en: "Redirect target ∠CFE into △BFD via vertically opposite ∠BFD",
        },
        polygons: [{ points: ["B", "F", "D"], tone: "secondary" }],
        segments: [
          { a: "B", b: "E", tone: "secondary" },
          { a: "C", b: "D", tone: "secondary" },
          { a: "B", b: "D", tone: "primary" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "B",
            arm2: "C",
            tone: "primary",
            radius: 36,
            label: "θ",
            labelOffset: [-38, 46],
          },
          {
            vertex: "B",
            arm1: "D",
            arm2: "E",
            tone: "secondary",
            radius: 48,
            label: "?",
            labelOffset: [62, -45],
          },
          {
            vertex: "F",
            arm1: "B",
            arm2: "D",
            tone: "secondary",
            radius: 18,
            label: "?",
            labelOffset: [16, 6],
          },
          {
            vertex: "F",
            arm1: "C",
            arm2: "E",
            tone: "target",
            radius: 18,
            label: "?",
            labelOffset: [-10, -8],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "F", arm1: "C", arm2: "E", radius: 18, offset: [-10, -8] },
            to: { kind: "angle", vertex: "F", arm1: "B", arm2: "D", radius: 18, offset: [16, 6] },
            tone: "target",
            dashed: true,
            curve: 42,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "對頂角轉入 △BFD", en: "Mirror into △BFD" },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "C", arm2: "E" },
        { kind: "angle", vertex: "D", arm1: "A", arm2: "B" },
      ],
    },

    // ── Part 2: Forward Proofs & Calculations (1 theorem per frame) ──────────
    {
      id: "f1-isos-aeb",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 1 步（(a)）：在等腰 $\\triangle ABE$ 中 $AB = BE$，由等腰三角形底角得 $\\angle AEB = \\angle BAE = 30^{\\circ}$。",
        en: "Step 1 ((a)): In isosceles $\\triangle ABE$, $AB = BE$ gives $\\angle AEB = \\angle BAE = 30^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$AB = BE,\\; \\angle BAE = 30^{\\circ}$\n$\\implies \\angle AEB = \\angle BAE = 30^{\\circ}$",
        en: "$AB = BE,\\; \\angle BAE = 30^{\\circ}$\n$\\implies \\angle AEB = \\angle BAE = 30^{\\circ}$",
      },
      highlight: {
        id: "h-f1-isos-aeb",
        caption: {
          "zh-HK": "等腰 △ABE 中 AB = BE，兩底角 ∠BAE = ∠AEB = 30°",
          en: "In isosceles △ABE with AB = BE, base angles ∠BAE = ∠AEB = 30°",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 1 },
          { a: "B", b: "E", tone: "primary", tickCount: 1 },
          { a: "A", b: "E", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "E", tone: "primary", radius: 42, label: "30°" },
          { vertex: "E", arm1: "A", arm2: "B", tone: "derived", radius: 44, label: "30°" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "C", arm2: "E", radius: 42 },
            to: { kind: "angle", vertex: "E", arm1: "A", arm2: "B", radius: 44 },
            tone: "derived",
            curve: 76,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等腰三角形底角",
          en: "base ∠s, isos. △",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "E", arm1: "A", arm2: "B", tone: "derived", radius: 44, label: "30°" },
        ],
      },
    },
    {
      id: "f2-ext-dbe",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 2 步（(a)）：在 $\\triangle BDE$ 中，$\\angle ADB$ 是外角，等於兩內對角之和，故 $\\angle DBE = 42^{\\circ} - 30^{\\circ} = 12^{\\circ}$。",
        en: "Step 2 ((a)): In $\\triangle BDE$, exterior $\\angle ADB = \\angle AEB + \\angle DBE$, so $\\angle DBE = 42^{\\circ} - 30^{\\circ} = 12^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle AEB + \\angle DBE = \\angle ADB$\n$\\implies \\angle DBE = 42^{\\circ} - 30^{\\circ} = 12^{\\circ}$",
        en: "$\\angle AEB + \\angle DBE = \\angle ADB$\n$\\implies \\angle DBE = 42^{\\circ} - 30^{\\circ} = 12^{\\circ}$",
      },
      highlight: {
        id: "h-f2-ext-dbe",
        caption: {
          "zh-HK": "△BDE 的外角 ∠ADB = 42° 減去內對角 ∠AEB = 30°，得 ∠DBE = 12°",
          en: "Exterior ∠ADB = 42° of △BDE minus ∠AEB = 30° gives ∠DBE = 12°",
        },
        polygons: [{ points: ["B", "D", "E"], tone: "secondary" }],
        segments: [
          { a: "B", b: "D", tone: "derived" },
          { a: "B", b: "E", tone: "derived" },
          { a: "E", b: "D", tone: "derived" },
          { a: "D", b: "A", tone: "primary" },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "B", tone: "primary", radius: 34, label: "42°" },
          { vertex: "E", arm1: "A", arm2: "B", tone: "derived", radius: 44, label: "30°" },
          {
            vertex: "B",
            arm1: "D",
            arm2: "E",
            tone: "derived",
            radius: 48,
            label: "12°",
            labelOffset: [62, -45],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形外角",
          en: "ext. ∠ of △",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "D",
            arm2: "E",
            tone: "derived",
            radius: 48,
            label: "12°",
            labelOffset: [62, -45],
          },
        ],
      },
    },
    {
      id: "f3-alt-bec",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 3 步（(a)）：由於 $BD \\parallel CE$，截線 $BE$ 構成內錯角相等，得 $\\angle BEC = \\angle DBE = 12^{\\circ}$，完成 (a)！",
        en: "Step 3 ((a)): Since $BD \\parallel CE$ with transversal $BE$, alternate angles give $\\angle BEC = \\angle DBE = 12^{\\circ}$, completing (a)!",
      },
      formula: {
        "zh-HK": "$BD \\parallel CE$\n$\\implies \\angle BEC = \\angle DBE = 12^{\\circ}$",
        en: "$BD \\parallel CE$\n$\\implies \\angle BEC = \\angle DBE = 12^{\\circ}$",
      },
      highlight: {
        id: "h-f3-alt-bec",
        caption: {
          "zh-HK": "BD // CE 配截線 BE，內錯角相等得 ∠BEC = ∠DBE = 12°",
          en: "BD // CE with transversal BE gives alternate angles ∠BEC = ∠DBE = 12°",
        },
        segments: [
          { a: "B", b: "D", tone: "primary", parallelCount: 1 },
          { a: "C", b: "E", tone: "primary", parallelCount: 1 },
          { a: "B", b: "E", tone: "target" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "D",
            arm2: "E",
            tone: "derived",
            radius: 48,
            label: "12°",
            labelOffset: [62, -45],
          },
          {
            vertex: "E",
            arm1: "B",
            arm2: "C",
            tone: "target",
            radius: 56,
            label: "12°",
            labelOffset: [-46, 33],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "D", arm2: "E", radius: 48, offset: [62, -45] },
            to: { kind: "angle", vertex: "E", arm1: "B", arm2: "C", radius: 56, offset: [-46, 33] },
            tone: "target",
            curve: -56,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, // lines",
        },
        tone: "target",
      },
      suppressPersistent: SUPPRESS_PART_A_FOR_PARALLELS,
      persistOverlay: {
        angles: [
          {
            vertex: "E",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 56,
            label: "12°",
            labelOffset: [-46, 33],
          },
        ],
      },
    },
    {
      id: "f4-sum-bfd",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 4 步（(b)）：在 $\\triangle BFD$ 中已知 $\\angle DBF = 12^{\\circ}$ 與 $\\angle BDF = \\theta$，由內角和得 $\\angle BFD = 168^{\\circ} - \\theta$。",
        en: "Step 4 ((b)): In $\\triangle BFD$, $\\angle DBF = 12^{\\circ}$ and $\\angle BDF = \\theta$, so angle sum gives $\\angle BFD = 168^{\\circ} - \\theta$.",
      },
      formula: {
        "zh-HK": "$\\angle BFD = 180^{\\circ} - 12^{\\circ} - \\theta$\n$\\implies \\angle BFD = 168^{\\circ} - \\theta$",
        en: "$\\angle BFD = 180^{\\circ} - 12^{\\circ} - \\theta$\n$\\implies \\angle BFD = 168^{\\circ} - \\theta$",
      },
      highlight: {
        id: "h-f4-sum-bfd",
        caption: {
          "zh-HK": "在 △BFD 中由三角形內角和求得 ∠BFD = 168° − θ",
          en: "By angle sum of △BFD, ∠BFD = 168° − θ",
        },
        polygons: [{ points: ["B", "F", "D"], tone: "derived" }],
        segments: [
          { a: "B", b: "F", tone: "derived" },
          { a: "F", b: "D", tone: "derived" },
          { a: "B", b: "D", tone: "derived" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "D",
            arm2: "E",
            tone: "derived",
            radius: 48,
            label: "12°",
            labelOffset: [62, -45],
          },
          {
            vertex: "D",
            arm1: "B",
            arm2: "C",
            tone: "primary",
            radius: 36,
            label: "θ",
            labelOffset: [-38, 46],
          },
          {
            vertex: "F",
            arm1: "B",
            arm2: "D",
            tone: "derived",
            radius: 18,
            label: "168°−θ",
            labelOffset: [20, 6],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "derived",
      },
      suppressPersistent: SUPPRESS_PART_A_FOR_B,
      persistOverlay: {
        angles: [
          {
            vertex: "D",
            arm1: "B",
            arm2: "C",
            tone: "primary",
            radius: 36,
            label: "θ",
            labelOffset: [-38, 46],
          },
          {
            vertex: "F",
            arm1: "B",
            arm2: "D",
            tone: "derived",
            radius: 18,
            label: "168°−θ",
            labelOffset: [20, 6],
          },
        ],
      },
    },
    {
      id: "f5-vert-cfe",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 5 步（(b)）：直線 $BE$ 與 $CD$ 相交於 $F$，由對頂角得 $\\angle CFE = \\angle BFD = 168^{\\circ} - \\theta$，雙小題完成！",
        en: "Step 5 ((b)): Lines $BE$ and $CD$ cross at $F$, so vertically opposite angles give $\\angle CFE = \\angle BFD = 168^{\\circ} - \\theta$!",
      },
      formula: {
        "zh-HK": "$\\angle CFE = \\angle BFD$\n$\\implies \\angle CFE = 168^{\\circ} - \\theta$",
        en: "$\\angle CFE = \\angle BFD$\n$\\implies \\angle CFE = 168^{\\circ} - \\theta$",
      },
      highlight: {
        id: "h-f5-vert-cfe",
        caption: {
          "zh-HK": "相交線 BE 與 CD 構成對頂角 ∠CFE = ∠BFD = 168° − θ",
          en: "Intersecting lines BE and CD give vertically opposite ∠CFE = ∠BFD = 168° − θ",
        },
        segments: [
          { a: "B", b: "E", tone: "target" },
          { a: "C", b: "D", tone: "target" },
        ],
        angles: [
          {
            vertex: "F",
            arm1: "B",
            arm2: "D",
            tone: "derived",
            radius: 18,
            label: "168°−θ",
            labelOffset: [20, 6],
          },
          {
            vertex: "F",
            arm1: "C",
            arm2: "E",
            tone: "target",
            radius: 18,
            label: "168°−θ",
            labelOffset: [-16, -12],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "F", arm1: "B", arm2: "D", radius: 18, offset: [20, 6] },
            to: { kind: "angle", vertex: "F", arm1: "C", arm2: "E", radius: 18, offset: [-16, -12] },
            tone: "target",
            curve: 84,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "對頂角",
          en: "vert. opp. ∠s",
        },
        tone: "target",
      },
      suppressPersistent: SUPPRESS_FOR_FINAL_B,
    },
  ],
  setupSummary: [
    {
      badge: { zh: "(a) 等腰配外角轉內錯角", en: "(a) Isos. → Ext. ∠ → Alt. ∠s" },
      text: {
        "zh-HK": "先由等腰 $\\triangle ABE$ 得 $\\angle AEB$，配 $\\triangle BDE$ 外角求 $\\angle DBE$，再藉 $BD \\parallel CE$ 內錯角算出 $\\angle BEC$",
        en: "Find $\\angle AEB$ from isosceles $\\triangle ABE$, get $\\angle DBE$ via exterior $\\angle ADB$ of $\\triangle BDE$, then transfer to $\\angle BEC$ via $BD \\parallel CE$",
      },
    },
    {
      badge: { zh: "(b) 內角和配對頂角", en: "(b) ∠ Sum → Vert. Opp. ∠s" },
      text: {
        "zh-HK": "在 $\\triangle BFD$ 用 (a) 的 $\\angle DBE$ 與 $\\angle BDC = \\theta$ 求 $\\angle BFD$，再由對頂角直接寫出 $\\angle CFE$",
        en: "Use $\\angle DBE$ from (a) and $\\angle BDC = \\theta$ in $\\triangle BFD$ to find $\\angle BFD$, then mirror to $\\angle CFE$ via vertically opposite angles",
      },
    },
  ],
  finalAnswers: [
    {
      part: "(a)",
      text: {
        "zh-HK": "$\\angle BEC = 12^{\\circ}$",
        en: "$\\angle BEC = 12^{\\circ}$",
      },
    },
    {
      part: "(b)",
      text: {
        "zh-HK": "$\\angle CFE = 168^{\\circ} - \\theta$",
        en: "$\\angle CFE = 168^{\\circ} - \\theta$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "這類「等腰＋平行線」雙小題最順手的三步連招：先用等腰底角把已知 $30^{\\circ}$ 搬到 $\\angle AEB$，配外角 $42^{\\circ}$ 速扣出夾角 $\\angle DBE = 12^{\\circ}$，再藉平行線內錯角寫出 $\\angle BEC = 12^{\\circ}$；到 (b) 時記得 $\\angle DBE = 12^{\\circ}$ 已握在手中，在 $\\triangle BFD$ 一式內角和配上對頂角即秒出 $168^{\\circ} - \\theta$！",
    en: "For isosceles-plus-parallel two-part problems, follow a crisp three-step chain: copy $30^{\\circ}$ to $\\angle AEB$ via base angles, subtract from exterior $42^{\\circ}$ to get $\\angle DBE = 12^{\\circ}$, and transfer via alternate angles to $\\angle BEC = 12^{\\circ}$; in (b), reuse $\\angle DBE = 12^{\\circ}$ with $\\theta$ in $\\triangle BFD$ and mirror by vertically opposite angles to get $168^{\\circ} - \\theta$!",
  },
};
