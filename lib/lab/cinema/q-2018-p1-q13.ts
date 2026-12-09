import type { LabPrototype } from "../types.ts";

const SUPPRESS_PART_A_ANGLES = [
  { kind: "angle" as const, vertex: "E", arm1: "A", arm2: "B" },
  { kind: "angle" as const, vertex: "A", arm1: "B", arm2: "E" },
  { kind: "angle" as const, vertex: "E", arm1: "C", arm2: "D" },
  { kind: "angle" as const, vertex: "D", arm1: "C", arm2: "E" },
];

export const Q_2018_P1_Q13: LabPrototype = {
  id: "dse-2018-p1-q13",
  questionId: "dse-2018-p1-q13",
  wave: 16,
  topicIds: ["jr-22", "jr-23"],
  strategy: "backward",
  badge: {
    "zh-HK": "卷一相似與面積 · 倒推拆解",
    en: "Paper 1 Similarity · Plan Backwards",
  },
  title: {
    "zh-HK": "2018 P1 Q13 · 梯形與直角 · 相似三角形與面積距離",
    en: "2018 P1 Q13 · Trapezium · Similar Triangles, Area & Distance",
  },
  topicTag: {
    "zh-HK": "jr-22 / jr-23 相似三角形、梯形與畢氏定理",
    en: "jr-22 / jr-23 Similar Triangles, Trapezium & Pythagoras' Theorem",
  },
  stemSegments: [
    {
      text: {
        "zh-HK": "在圖 2 中，$ABCD$ 為梯形，其中 ",
        en: "In Fig. 2, $ABCD$ is a trapezium with ",
      },
    },
    {
      text: {
        "zh-HK": "$\\angle ABC = 90^{\\circ}$",
        en: "$\\angle ABC = 90^{\\circ}$",
      },
      givenId: "g-abc-90",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$AB \\parallel DC$",
        en: "$AB \\parallel DC$",
      },
      givenId: "g-parallel",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$E$ 在 $BC$ 上且 $\\angle AED = 90^{\\circ}$",
        en: "$E$ lies on $BC$ with $\\angle AED = 90^{\\circ}$",
      },
      givenId: "g-aed-90",
    },
    {
      text: { "zh-HK": "。(a) ", en: ". (a) " },
    },
    {
      text: {
        "zh-HK": "證明 $\\triangle ABE \\sim \\triangle ECD$",
        en: "Prove that $\\triangle ABE \\sim \\triangle ECD$",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。(b) 已知 ", en: ". (b) Given " },
    },
    {
      text: { "zh-HK": "$AB = 15\\,\\mathrm{cm}$", en: "$AB = 15\\,\\mathrm{cm}$" },
      givenId: "g-ab",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: { "zh-HK": "$AE = 25\\,\\mathrm{cm}$", en: "$AE = 25\\,\\mathrm{cm}$" },
      givenId: "g-ae",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$CE = 36\\,\\mathrm{cm}$", en: "$CE = 36\\,\\mathrm{cm}$" },
      givenId: "g-ce",
    },
    {
      text: { "zh-HK": "：", en: ": " },
    },
    {
      text: {
        "zh-HK": "(i) 求 $CD$；(ii) 求 $\\triangle ADE$ 面積；(iii) $AD$ 上是否有點 $F$ 使 $EF < 23\\,\\mathrm{cm}$？",
        en: "(i) find $CD$; (ii) find area of $\\triangle ADE$; (iii) is there $F$ on $AD$ with $EF < 23\\,\\mathrm{cm}$?",
      },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-abc-90": {
      id: "g-abc-90",
      caption: {
        "zh-HK": "已知直角 ∠ABC = 90°",
        en: "Given right angle ∠ABC = 90°",
      },
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "B", b: "C", tone: "primary" },
      ],
      angles: [
        {
          vertex: "B",
          arm1: "A",
          arm2: "C",
          tone: "primary",
          rightAngle: true,
          radius: 18,
          label: "90°",
        },
      ],
    },
    "g-parallel": {
      id: "g-parallel",
      caption: {
        "zh-HK": "已知平行邊 AB // DC",
        en: "Given parallel sides AB // DC",
      },
      segments: [
        { a: "A", b: "B", tone: "primary", parallelCount: 1 },
        { a: "D", b: "C", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-aed-90": {
      id: "g-aed-90",
      caption: {
        "zh-HK": "已知 E 在 BC 上且 ∠AED = 90°",
        en: "Given E lies on BC with ∠AED = 90°",
      },
      segments: [
        { a: "A", b: "E", tone: "primary" },
        { a: "E", b: "D", tone: "primary" },
        { a: "B", b: "C", tone: "secondary" },
      ],
      points: [{ id: "E", tone: "primary" }],
      angles: [
        {
          vertex: "E",
          arm1: "A",
          arm2: "D",
          tone: "primary",
          rightAngle: true,
          radius: 18,
          label: "90°",
        },
      ],
    },
    "g-ab": {
      id: "g-ab",
      caption: {
        "zh-HK": "(b) 已知 AB = 15 cm",
        en: "(b) Given AB = 15 cm",
      },
      segments: [
        { a: "A", b: "B", tone: "primary", label: "15 cm", labelOffset: [-34, 0] },
      ],
    },
    "g-ae": {
      id: "g-ae",
      caption: {
        "zh-HK": "(b) 已知 AE = 25 cm",
        en: "(b) Given AE = 25 cm",
      },
      segments: [
        { a: "A", b: "E", tone: "primary", label: "25 cm", labelOffset: [-18, 18] },
      ],
    },
    "g-ce": {
      id: "g-ce",
      caption: {
        "zh-HK": "(b) 已知 CE = 36 cm",
        en: "(b) Given CE = 36 cm",
      },
      segments: [
        { a: "C", b: "E", tone: "primary", label: "36 cm", labelOffset: [0, 22] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-ade",
    caption: {
      "zh-HK": "(a) 證明 △ABE ~ △ECD；(b) 求 CD、△ADE 面積及判斷最短距離",
      en: "(a) Prove △ABE ~ △ECD; (b) Find CD, area of △ADE & test shortest distance",
    },
    polygons: [{ points: ["A", "D", "E"], tone: "target" }],
    segments: [{ a: "D", b: "C", tone: "target" }],
  },
  targetLabel: {
    "zh-HK": "(a) 證相似｜(b) $CD$、面積與最短距",
    en: "(a) Similarity | (b) $CD$, Area, Dist.",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推拆解", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 分部推演", en: "② Solve Parts (a)–(b)" },
  },
  frames: [
    // ── Part 1: Backwards Planning (ZERO derived tone, ZERO computed values!) ──
    {
      id: "s1-spot-k-shape",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "先看 (a)：底邊 $BC$ 上夾出 $\\triangle ABE$ 與 $\\triangle ECD$，配已知 $AB \\parallel DC$ 及雙直角 $\\angle ABC = \\angle AED = 90^{\\circ}$，正適合倒角證相似！",
        en: "Start with (a): $\\triangle ABE$ and $\\triangle ECD$ sit along $BC$ with $AB \\parallel DC$ and right angles at $B$ and $E$ — chase angles for similarity!",
      },
      formula: {
        "zh-HK": "$AB \\parallel DC,\\; \\angle ABC = \\angle AED = 90^{\\circ}$",
        en: "$AB \\parallel DC,\\; \\angle ABC = \\angle AED = 90^{\\circ}$",
      },
      highlight: {
        id: "h-s1-spot-k-shape",
        caption: {
          "zh-HK": "鎖定平行線 AB // DC、雙直角與兩個目標三角形 △ABE、△ECD",
          en: "Spot parallel AB // DC, two right angles, and △ABE, △ECD",
        },
        polygons: [
          { points: ["A", "B", "E"], tone: "secondary" },
          { points: ["E", "C", "D"], tone: "target" },
        ],
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1 },
          { a: "D", b: "C", tone: "primary", parallelCount: 1 },
          { a: "B", b: "C", tone: "secondary" },
          { a: "A", b: "E", tone: "secondary" },
          { a: "E", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 18 },
          { vertex: "E", arm1: "A", arm2: "D", tone: "primary", rightAngle: true, radius: 18 },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定雙直角與兩三角形", en: "Spot right ∠s & two △s" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "B", tone: "primary", strokeHidden: true, parallelCount: 1 },
          { a: "D", b: "C", tone: "primary", strokeHidden: true, parallelCount: 1 },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 18 },
          { vertex: "E", arm1: "A", arm2: "D", tone: "primary", rightAngle: true, radius: 18 },
        ],
      },
    },
    {
      id: "s2-checkpoint-angle-dce",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "已知 $AB // DC$ 及 $\\angle B = 90^{\\circ}$，先找 $\\angle DCE$。",
        en: "With $AB // DC$ and $\\angle B = 90^{\\circ}$, find $\\angle DCE$.",
      },
      highlight: {
        id: "h-s2-checkpoint-angle-dce",
        caption: {
          "zh-HK": "觀察平行線 AB // DC 與底邊截線 BC 夾出的 ∠ABE 與 ∠DCE",
          en: "Inspect ∠ABE and ∠DCE formed by AB // DC and transversal BC",
        },
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1 },
          { a: "D", b: "C", tone: "primary", parallelCount: 1 },
          { a: "B", b: "C", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "E",
            tone: "primary",
            rightAngle: true,
            radius: 18,
            label: "90°",
          },
          {
            vertex: "C",
            arm1: "D",
            arm2: "E",
            tone: "target",
            radius: 30,
            label: "?",
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "觀察平行線與底角", en: "Check parallel base ∠s" },
        tone: "target",
      },
      checkpoint: {
        id: "cp-2018-p1-q13-int-angles",
        prompt: {
          "zh-HK": "動動腦：憑哪條性質連起 $\\angle B$ 與 $\\angle C$？",
          en: "What links $\\angle B$ and $\\angle C$?",
        },
        options: [
          {
            id: "opt-alt",
            label: {
              "zh-HK": "平行線內錯角相等",
              en: "Alternate angles are equal",
            },
            correct: false,
            hint: {
              "zh-HK": "兩角都在截線 $BC$ 同側，並非左右交錯的 Z 字角。",
              en: "Both angles sit on the same side of $BC$.",
            },
          },
          {
            id: "opt-corr",
            label: {
              "zh-HK": "平行線同位角相等",
              en: "Corresponding angles are equal",
            },
            correct: false,
            hint: {
              "zh-HK": "兩角都夾在 $AB$ 與 $DC$ 之間，並非成 F 字的同位角。",
              en: "Both lie inside $AB$ and $DC$, not in an F-shape.",
            },
          },
          {
            id: "opt-int",
            label: {
              "zh-HK": "平行線同旁內角互補",
              en: "Interior angles sum to 180°",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！兩角在截線同側成 C 字，互補即得直角。",
              en: "Correct! Same-side interior angles sum to 180°.",
            },
          },
        ],
      },
    },
    {
      id: "s3-plan-part-b",
      phase: "setup",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "再預覽 (b)：證完相似後，由 $AB = 15$、$AE = 25$、$CE = 36\\,\\mathrm{cm}$ 依次算出 $CD$、$ED$、$\\triangle ADE$ 面積與斜邊 $AD$，最後用等積法檢驗最短垂距是否少於 $23\\,\\mathrm{cm}$！",
        en: "Preview (b): using similarity with $AB = 15$, $AE = 25$, $CE = 36\\,\\mathrm{cm}$, find $CD$, $ED$, area of $\\triangle ADE$, and $AD$, then compare the shortest height to $23\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$\\triangle ABE \\sim \\triangle ECD \\implies CD,\\; ED$\n$\\implies \\mathrm{Area}(\\triangle ADE),\\; AD$\n$\\implies EF \\overset{?}{<} 23\\,\\mathrm{cm}$",
        en: "$\\triangle ABE \\sim \\triangle ECD \\implies CD,\\; ED$\n$\\implies \\mathrm{Area}(\\triangle ADE),\\; AD$\n$\\implies EF \\overset{?}{<} 23\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-s3-plan-part-b",
        caption: {
          "zh-HK": "串聯已知 AB = 15、AE = 25、CE = 36 cm，規劃 (b)(i)–(iii) 三連步",
          en: "Map out (b)(i)–(iii) from given AB = 15, AE = 25, CE = 36 cm",
        },
        polygons: [{ points: ["A", "D", "E"], tone: "target" }],
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1, label: "15 cm", labelOffset: [-34, 0] },
          { a: "A", b: "E", tone: "primary", label: "25 cm", labelOffset: [-18, 18] },
          { a: "C", b: "E", tone: "primary", label: "36 cm", labelOffset: [0, 22] },
          { a: "D", b: "C", tone: "target", parallelCount: 1, label: "?", labelOffset: [34, 0] },
          { a: "E", b: "D", tone: "target", label: "?", labelOffset: [22, 16] },
          { a: "A", b: "D", tone: "target", label: "?", labelOffset: [-10, -22] },
        ],
      },
      callout: {
        custom: { "zh-HK": "由相似連貫三小題", en: "Chain all 3 subparts" },
        tone: "target",
      },
    },

    // ── Part 2: Forward Proofs & Calculations (strictly 1 step = 1 theorem) ──
    {
      id: "f1-int-angles-dce",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 1 步（(a)）：由於 $AB \\parallel DC$ 且 $\\angle ABE = 90^{\\circ}$，由平行線同旁內角得 $\\angle DCE = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$，湊出第一對等角！",
        en: "Step 1 ((a)): Since $AB \\parallel DC$ and $\\angle ABE = 90^{\\circ}$, interior angles on parallel lines give $\\angle DCE = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$ — first equal pair!",
      },
      formula: {
        "zh-HK": "$\\angle DCE = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$\n$\\implies \\angle ABE = \\angle DCE$",
        en: "$\\angle DCE = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$\n$\\implies \\angle ABE = \\angle DCE$",
      },
      highlight: {
        id: "h-f1-int-angles-dce",
        caption: {
          "zh-HK": "平行線 AB // DC 配底邊 BC，由同旁內角得 ∠DCE = 90° = ∠ABE",
          en: "Parallel AB // DC with BC gives interior angle ∠DCE = 90° = ∠ABE",
        },
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1 },
          { a: "D", b: "C", tone: "primary", parallelCount: 1 },
          { a: "B", b: "C", tone: "derived" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "E",
            tone: "primary",
            rightAngle: true,
            radius: 18,
            label: "90°",
          },
          {
            vertex: "C",
            arm1: "D",
            arm2: "E",
            tone: "derived",
            rightAngle: true,
            radius: 18,
            label: "90°",
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "A", arm2: "E", radius: 18, offset: [8, -12] },
            to: { kind: "angle", vertex: "C", arm1: "D", arm2: "E", radius: 18, offset: [-8, -12] },
            tone: "derived",
            curve: -85,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線同旁內角",
          en: "int. ∠s, // lines",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "C", arm1: "D", arm2: "E", tone: "derived", rightAngle: true, radius: 18 },
        ],
      },
    },
    {
      id: "f2-angle-sum-abe",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 2 步（(a)）：設 $\\angle AEB = x$，在直角 $\\triangle ABE$ 內用三角形內角和，即得頂角 $\\angle BAE = 90^{\\circ} - x$！",
        en: "Step 2 ((a)): Let $\\angle AEB = x$; by the angle sum of right-angled $\\triangle ABE$, we get $\\angle BAE = 90^{\\circ} - x$!",
      },
      formula: {
        "zh-HK": "$\\text{設 }\\angle AEB = x$\n$\\angle BAE = 180^{\\circ} - 90^{\\circ} - x = 90^{\\circ} - x$",
        en: "$\\text{Let }\\angle AEB = x$\n$\\angle BAE = 180^{\\circ} - 90^{\\circ} - x = 90^{\\circ} - x$",
      },
      highlight: {
        id: "h-f2-angle-sum-abe",
        caption: {
          "zh-HK": "在 △ABE 中設 ∠AEB = x，由三角形內角和得 ∠BAE = 90° − x",
          en: "Let ∠AEB = x in △ABE; angle sum gives ∠BAE = 90° − x",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "E", tone: "derived" },
          { a: "A", b: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 18 },
          { vertex: "E", arm1: "A", arm2: "B", tone: "secondary", radius: 38, label: "x" },
          {
            vertex: "A",
            arm1: "B",
            arm2: "E",
            tone: "derived",
            radius: 30,
            doubleArc: true,
            label: "90°−x",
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
      persistOverlay: {
        angles: [
          { vertex: "E", arm1: "A", arm2: "B", tone: "secondary", radius: 38, label: "x" },
          {
            vertex: "A",
            arm1: "B",
            arm2: "E",
            tone: "derived",
            radius: 30,
            doubleArc: true,
            label: "90°−x",
          },
        ],
      },
    },
    {
      id: "f3-adj-line-ced",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 3 步（(a)）：在直線 $BC$ 上，已知 $\\angle AED = 90^{\\circ}$ 與 $\\angle AEB = x$，由直線上的鄰角得 $\\angle CED = 90^{\\circ} - x = \\angle BAE$！",
        en: "Step 3 ((a)): On straight line $BC$ with $\\angle AED = 90^{\\circ}$ and $\\angle AEB = x$, adjacent angles give $\\angle CED = 90^{\\circ} - x = \\angle BAE$!",
      },
      formula: {
        "zh-HK": "$\\angle CED = 180^{\\circ} - 90^{\\circ} - x = 90^{\\circ} - x$\n$\\implies \\angle BAE = \\angle CED$",
        en: "$\\angle CED = 180^{\\circ} - 90^{\\circ} - x = 90^{\\circ} - x$\n$\\implies \\angle BAE = \\angle CED$",
      },
      highlight: {
        id: "h-f3-adj-line-ced",
        caption: {
          "zh-HK": "直線 BC 上三鄰角之和為 180°，得 ∠CED = 90° − x = ∠BAE",
          en: "Adjacent angles on straight line BC give ∠CED = 90° − x = ∠BAE",
        },
        segments: [
          { a: "B", b: "C", tone: "derived" },
          { a: "A", b: "E", tone: "secondary" },
          { a: "E", b: "D", tone: "secondary" },
        ],
        points: [{ id: "E", tone: "derived" }],
        angles: [
          { vertex: "E", arm1: "A", arm2: "B", tone: "secondary", radius: 38, label: "x" },
          { vertex: "E", arm1: "A", arm2: "D", tone: "primary", rightAngle: true, radius: 18 },
          {
            vertex: "E",
            arm1: "C",
            arm2: "D",
            tone: "derived",
            radius: 32,
            doubleArc: true,
            label: "90°−x",
          },
        ],
      },
      callout: {
        theorem: {
          zh: "直線上的鄰角",
          en: "adj. ∠s on st. line",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "E",
            arm1: "C",
            arm2: "D",
            tone: "derived",
            radius: 32,
            doubleArc: true,
            label: "90°−x",
          },
        ],
      },
    },
    {
      id: "f4-angle-sum-ecd",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 4 步（(a)）：在直角 $\\triangle ECD$ 內，由三角形內角和算出 $\\angle CDE = 180^{\\circ} - 90^{\\circ} - (90^{\\circ} - x) = x = \\angle AEB$！",
        en: "Step 4 ((a)): In right-angled $\\triangle ECD$, the angle sum gives $\\angle CDE = 180^{\\circ} - 90^{\\circ} - (90^{\\circ} - x) = x = \\angle AEB$!",
      },
      formula: {
        "zh-HK": "$\\angle CDE = 180^{\\circ} - 90^{\\circ} - (90^{\\circ} - x)$\n$= x = \\angle AEB$",
        en: "$\\angle CDE = 180^{\\circ} - 90^{\\circ} - (90^{\\circ} - x)$\n$= x = \\angle AEB$",
      },
      highlight: {
        id: "h-f4-angle-sum-ecd",
        caption: {
          "zh-HK": "在 △ECD 中由三角形內角和得 ∠CDE = x = ∠AEB",
          en: "Angle sum of △ECD gives ∠CDE = x = ∠AEB",
        },
        polygons: [{ points: ["E", "C", "D"], tone: "derived" }],
        segments: [
          { a: "E", b: "C", tone: "derived" },
          { a: "C", b: "D", tone: "derived" },
          { a: "E", b: "D", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "D", arm2: "E", tone: "secondary", rightAngle: true, radius: 18 },
          {
            vertex: "E",
            arm1: "C",
            arm2: "D",
            tone: "secondary",
            radius: 32,
            doubleArc: true,
            label: "90°−x",
          },
          { vertex: "D", arm1: "C", arm2: "E", tone: "derived", radius: 44, label: "x" },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "D", arm1: "C", arm2: "E", tone: "derived", radius: 44, label: "x" },
        ],
      },
    },
    {
      id: "f5-similar-aaa",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 5 步（(a)）：三組對應角全數相等（$A \\leftrightarrow E$、$B \\leftrightarrow C$、$E \\leftrightarrow D$），由 AAA 證得 $\\triangle ABE \\sim \\triangle ECD$，(a) 證畢！",
        en: "Step 5 ((a)): All three corresponding angle pairs match ($A \\leftrightarrow E$, $B \\leftrightarrow C$, $E \\leftrightarrow D$), proving $\\triangle ABE \\sim \\triangle ECD$! Part (a) done!",
      },
      formula: {
        "zh-HK":
          "$\\angle ABE = \\angle DCE,\\; \\angle BAE = \\angle CED$\n$\\angle AEB = \\angle CDE$\n$\\implies \\triangle ABE \\sim \\triangle ECD\\;(\\text{AAA})$",
        en: "$\\angle ABE = \\angle DCE,\\; \\angle BAE = \\angle CED$\n$\\angle AEB = \\angle CDE$\n$\\implies \\triangle ABE \\sim \\triangle ECD\\;(\\text{AAA})$",
      },
      highlight: {
        id: "h-f5-similar-aaa",
        caption: {
          "zh-HK": "三組對應角相等，證得 △ABE ~ △ECD (AAA)",
          en: "Three pairs of equal angles establish △ABE ~ △ECD (AAA)",
        },
        polygons: [
          { points: ["A", "B", "E"], tone: "derived" },
          { points: ["E", "C", "D"], tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "B", tone: "derived", parallelCount: 1 },
          { a: "B", b: "E", tone: "derived" },
          { a: "A", b: "E", tone: "derived" },
          { a: "E", b: "C", tone: "secondary" },
          { a: "D", b: "C", tone: "secondary", parallelCount: 1 },
          { a: "E", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 18 },
          { vertex: "C", arm1: "D", arm2: "E", tone: "primary", rightAngle: true, radius: 18 },
          {
            vertex: "A",
            arm1: "B",
            arm2: "E",
            tone: "derived",
            radius: 30,
            doubleArc: true,
            label: "90°−x",
          },
          {
            vertex: "E",
            arm1: "C",
            arm2: "D",
            tone: "derived",
            radius: 32,
            doubleArc: true,
            label: "90°−x",
          },
          { vertex: "E", arm1: "A", arm2: "B", tone: "secondary", radius: 38, label: "x" },
          { vertex: "D", arm1: "C", arm2: "E", tone: "secondary", radius: 44, label: "x" },
        ],
      },
      callout: {
        theorem: {
          zh: "相似三角形 (AAA)",
          en: "AAA",
        },
        tone: "derived",
      },
    },
    {
      id: "f6-pyth-be",
      phase: "solve",
      partTag: "(b)(i)",
      subtitle: {
        "zh-HK": "第 6 步（(b)(i)）：進入 (b)，已知 $AB = 15\\,\\mathrm{cm}$ 與斜邊 $AE = 25\\,\\mathrm{cm}$；在直角 $\\triangle ABE$ 中用畢氏定理算得 $BE = 20\\,\\mathrm{cm}$！",
        en: "Step 6 ((b)(i)): In (b), with $AB = 15\\,\\mathrm{cm}$ and hypotenuse $AE = 25\\,\\mathrm{cm}$, Pythagoras' theorem in right $\\triangle ABE$ gives $BE = 20\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$BE = \\sqrt{AE^2 - AB^2}$\n$= \\sqrt{25^2 - 15^2} = 20\\,\\mathrm{cm}$",
        en: "$BE = \\sqrt{AE^2 - AB^2}$\n$= \\sqrt{25^2 - 15^2} = 20\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f6-pyth-be",
        caption: {
          "zh-HK": "在直角 △ABE 中由畢氏定理求得 BE = 20 cm",
          en: "Pythagoras' theorem in right △ABE yields BE = 20 cm",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1, label: "15 cm", labelOffset: [-34, 0] },
          { a: "A", b: "E", tone: "primary", label: "25 cm", labelOffset: [-18, 18] },
          { a: "B", b: "E", tone: "derived", label: "20 cm", labelOffset: [0, 22] },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 18 },
        ],
      },
      suppressPersistent: SUPPRESS_PART_A_ANGLES,
      callout: {
        theorem: {
          zh: "畢氏定理",
          en: "Pyth. theorem",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "B", tone: "primary", strokeHidden: true, label: "15 cm", labelOffset: [-34, 0] },
          { a: "A", b: "E", tone: "primary", strokeHidden: true, label: "25 cm", labelOffset: [-18, 18] },
          { a: "B", b: "E", tone: "derived", strokeHidden: true, label: "20 cm", labelOffset: [0, 22] },
        ],
      },
    },
    {
      id: "f7-sim-cd",
      phase: "solve",
      partTag: "(b)(i)",
      subtitle: {
        "zh-HK": "第 7 步（(b)(i)）：由 (a) 知 $\\triangle ABE \\sim \\triangle ECD$，對應邊倍率 $\\dfrac{CE}{AB} = \\dfrac{36}{15} = \\dfrac{12}{5}$，將 $BE = 20\\,\\mathrm{cm}$ 放大即得 $CD = 48\\,\\mathrm{cm}$！",
        en: "Step 7 ((b)(i)): Since $\\triangle ABE \\sim \\triangle ECD$, scale factor $\\dfrac{CE}{AB} = \\dfrac{36}{15} = \\dfrac{12}{5}$ scales $BE = 20\\,\\mathrm{cm}$ to $CD = 48\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK":
          "$\\dfrac{CD}{BE} = \\dfrac{CE}{AB} = \\dfrac{36}{15} = \\dfrac{12}{5}$\n$\\implies CD = 20 \\times \\dfrac{12}{5} = 48\\,\\mathrm{cm}$",
        en: "$\\dfrac{CD}{BE} = \\dfrac{CE}{AB} = \\dfrac{36}{15} = \\dfrac{12}{5}$\n$\\implies CD = 20 \\times \\dfrac{12}{5} = 48\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f7-sim-cd",
        caption: {
          "zh-HK": "相似對應邊倍率 × 12/5：BE(20 cm) → CD(48 cm)",
          en: "Corresponding side scale × 12/5: BE(20 cm) → CD(48 cm)",
        },
        polygons: [
          { points: ["A", "B", "E"], tone: "secondary" },
          { points: ["E", "C", "D"], tone: "derived" },
        ],
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1, label: "15 cm", labelOffset: [-34, 0] },
          { a: "A", b: "E", tone: "secondary" },
          { a: "B", b: "E", tone: "secondary", label: "20 cm", labelOffset: [0, 22] },
          { a: "C", b: "E", tone: "primary", label: "36 cm", labelOffset: [0, 22] },
          { a: "E", b: "D", tone: "secondary" },
          { a: "D", b: "C", tone: "derived", parallelCount: 1, label: "48 cm", labelOffset: [34, 0] },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "B", b: "E" },
            to: { kind: "segment", a: "D", b: "C" },
            tone: "derived",
            curve: -60,
            label: "× 12/5",
            labelOffset: [-12, -16],
          },
        ],
      },
      suppressPersistent: SUPPRESS_PART_A_ANGLES,
      callout: {
        theorem: {
          zh: "相似三角形對應邊",
          en: "corr. sides, ~ △s",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "C", b: "E", tone: "primary", strokeHidden: true, label: "36 cm", labelOffset: [0, 22] },
          { a: "D", b: "C", tone: "derived", strokeHidden: true, label: "48 cm", labelOffset: [34, 0] },
        ],
      },
    },
    {
      id: "f8-sim-ed",
      phase: "solve",
      partTag: "(b)(ii)",
      subtitle: {
        "zh-HK": "第 8 步（(b)(ii)）：繼續用同一相似倍率 $\\dfrac{12}{5}$，將斜邊 $AE = 25\\,\\mathrm{cm}$ 對應放大，秒得 $ED = 25 \\times \\dfrac{12}{5} = 60\\,\\mathrm{cm}$！",
        en: "Step 8 ((b)(ii)): Applying the same scale factor $\\dfrac{12}{5}$ to hypotenuse $AE = 25\\,\\mathrm{cm}$ immediately yields $ED = 25 \\times \\dfrac{12}{5} = 60\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK":
          "$\\dfrac{ED}{AE} = \\dfrac{CE}{AB} = \\dfrac{12}{5}$\n$\\implies ED = 25 \\times \\dfrac{12}{5} = 60\\,\\mathrm{cm}$",
        en: "$\\dfrac{ED}{AE} = \\dfrac{CE}{AB} = \\dfrac{12}{5}$\n$\\implies ED = 25 \\times \\dfrac{12}{5} = 60\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f8-sim-ed",
        caption: {
          "zh-HK": "對應斜邊倍率 × 12/5：AE(25 cm) → ED(60 cm)",
          en: "Corresponding hypotenuse scale × 12/5: AE(25 cm) → ED(60 cm)",
        },
        polygons: [
          { points: ["A", "B", "E"], tone: "secondary" },
          { points: ["E", "C", "D"], tone: "derived" },
        ],
        segments: [
          { a: "A", b: "B", tone: "secondary", parallelCount: 1 },
          { a: "B", b: "E", tone: "secondary" },
          { a: "A", b: "E", tone: "primary", label: "25 cm", labelOffset: [-18, 18] },
          { a: "C", b: "E", tone: "secondary" },
          { a: "D", b: "C", tone: "secondary", parallelCount: 1 },
          { a: "E", b: "D", tone: "derived", label: "60 cm", labelOffset: [22, 16] },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "A", b: "E" },
            to: { kind: "segment", a: "E", b: "D" },
            tone: "derived",
            curve: -48,
            label: "× 12/5",
            labelOffset: [-4, -14],
          },
        ],
      },
      suppressPersistent: SUPPRESS_PART_A_ANGLES,
      callout: {
        theorem: {
          zh: "相似三角形對應邊",
          en: "corr. sides, ~ △s",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "E", b: "D", tone: "derived", strokeHidden: true, label: "60 cm", labelOffset: [22, 16] },
        ],
      },
    },
    {
      id: "f9-area-ade",
      phase: "solve",
      partTag: "(b)(ii)",
      subtitle: {
        "zh-HK": "第 9 步（(b)(ii)）：因已知 $\\angle AED = 90^{\\circ}$，$AE = 25\\,\\mathrm{cm}$ 與 $ED = 60\\,\\mathrm{cm}$ 正好是直角 $\\triangle ADE$ 的兩條直角邊，直接求得面積為 $750\\,\\mathrm{cm}^2$！",
        en: "Step 9 ((b)(ii)): Since $\\angle AED = 90^{\\circ}$, $AE = 25\\,\\mathrm{cm}$ and $ED = 60\\,\\mathrm{cm}$ are perpendicular legs of $\\triangle ADE$, giving area $= 750\\,\\mathrm{cm}^2$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle ADE) = \\dfrac{1}{2} \\times AE \\times ED$\n$= \\dfrac{1}{2} \\times 25 \\times 60 = 750\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle ADE) = \\dfrac{1}{2} \\times AE \\times ED$\n$= \\dfrac{1}{2} \\times 25 \\times 60 = 750\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f9-area-ade",
        caption: {
          "zh-HK": "直角 △ADE 兩直角邊 25 cm 與 60 cm，面積 = 750 cm²",
          en: "Right △ADE with legs 25 cm and 60 cm has area 750 cm²",
        },
        polygons: [
          { points: ["A", "D", "E"], tone: "derived", label: "750 cm²", labelOffset: [16, -6] },
        ],
        segments: [
          { a: "A", b: "E", tone: "primary", label: "25 cm", labelOffset: [-18, 18] },
          { a: "E", b: "D", tone: "derived", label: "60 cm", labelOffset: [22, 16] },
          { a: "A", b: "D", tone: "derived" },
        ],
        angles: [
          { vertex: "E", arm1: "A", arm2: "D", tone: "primary", rightAngle: true, radius: 18 },
        ],
      },
      suppressPersistent: SUPPRESS_PART_A_ANGLES,
      callout: {
        custom: { "zh-HK": "直角三角形面積", en: "Area of right-angled △" },
        tone: "derived",
      },
    },
    {
      id: "f10-pyth-ad",
      phase: "solve",
      partTag: "(b)(iii)",
      subtitle: {
        "zh-HK": "第 10 步（(b)(iii)）：進入最後一問，在直角 $\\triangle ADE$ 中用畢氏定理求斜邊 $AD = \\sqrt{25^2 + 60^2} = 65\\,\\mathrm{cm}$（經典 $5\\text{-}12\\text{-}13$ 倍數）！",
        en: "Step 10 ((b)(iii)): In right-angled $\\triangle ADE$, Pythagoras' theorem gives hypotenuse $AD = \\sqrt{25^2 + 60^2} = 65\\,\\mathrm{cm}$ (a $5\\text{-}12\\text{-}13$ triple)!",
      },
      formula: {
        "zh-HK": "$AD = \\sqrt{AE^2 + ED^2}$\n$= \\sqrt{25^2 + 60^2} = 65\\,\\mathrm{cm}$",
        en: "$AD = \\sqrt{AE^2 + ED^2}$\n$= \\sqrt{25^2 + 60^2} = 65\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f10-pyth-ad",
        caption: {
          "zh-HK": "在直角 △ADE 中由畢氏定理求得斜邊 AD = 65 cm",
          en: "Pythagoras' theorem in right △ADE gives hypotenuse AD = 65 cm",
        },
        polygons: [{ points: ["A", "D", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "E", tone: "primary", label: "25 cm", labelOffset: [-18, 18] },
          { a: "E", b: "D", tone: "secondary", label: "60 cm", labelOffset: [22, 16] },
          { a: "A", b: "D", tone: "derived", label: "65 cm", labelOffset: [-10, -22] },
        ],
        angles: [
          { vertex: "E", arm1: "A", arm2: "D", tone: "primary", rightAngle: true, radius: 18 },
        ],
      },
      suppressPersistent: SUPPRESS_PART_A_ANGLES,
      callout: {
        theorem: {
          zh: "畢氏定理",
          en: "Pyth. theorem",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "D", tone: "derived", strokeHidden: true, label: "65 cm", labelOffset: [-10, -22] },
        ],
      },
    },
    {
      id: "f11-shortest-ef",
      phase: "solve",
      partTag: "(b)(iii)",
      subtitle: {
        "zh-HK": "第 11 步（(b)(iii)）：作 $EF \\perp AD$（$F$ 在 $AD$ 上），垂線 $EF$ 即 $E$ 至 $AD$ 最短距離；由 $\\triangle ADE$ 等積法算得 $EF = \\dfrac{300}{13} \\approx 23.08\\,\\mathrm{cm}$！",
        en: "Step 11 ((b)(iii)): Drop $EF \\perp AD$ ($F$ on $AD$); the shortest distance is altitude $EF$. Using $\\mathrm{Area}(\\triangle ADE) = 750$ gives $EF = \\dfrac{300}{13} \\approx 23.08\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$\\dfrac{1}{2} \\times 65 \\times EF = 750$\n$\\implies EF = \\dfrac{300}{13} \\approx 23.08\\,\\mathrm{cm}$",
        en: "$\\dfrac{1}{2} \\times 65 \\times EF = 750$\n$\\implies EF = \\dfrac{300}{13} \\approx 23.08\\,\\mathrm{cm}$",
      },
      unlockAuxOps: [
        { op: "addPoint", id: "F", x: 240.42, y: 205.24, showDot: true },
        { op: "addSegment", a: "E", b: "F", dashed: true, stroke: "#059669" },
        { op: "addLabel", pointId: "F", text: "F", ox: -10, oy: -16 },
      ],
      highlight: {
        id: "h-f11-shortest-ef",
        caption: {
          "zh-HK": "作垂線 EF ⊥ AD，由等積法求得最短距離 EF = 300/13 ≈ 23.08 cm",
          en: "Draw altitude EF ⊥ AD; area formula gives shortest distance EF = 300/13 ≈ 23.08 cm",
        },
        polygons: [{ points: ["A", "D", "E"], tone: "secondary" }],
        segments: [
          { a: "A", b: "D", tone: "secondary", label: "65 cm", labelOffset: [-10, -22] },
          {
            a: "E",
            b: "F",
            tone: "auxiliary",
            dashed: true,
            label: "≈ 23.08 cm",
            labelOffset: [34, -6],
          },
        ],
        points: [{ id: "F", tone: "auxiliary" }],
        angles: [
          { vertex: "F", arm1: "E", arm2: "D", tone: "auxiliary", rightAngle: true, radius: 14 },
        ],
      },
      suppressPersistent: SUPPRESS_PART_A_ANGLES,
      callout: {
        custom: { "zh-HK": "等積法求最短垂距", en: "Shortest dist. via area" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "F", arm1: "E", arm2: "D", tone: "auxiliary", rightAngle: true, radius: 14 },
        ],
      },
    },
    {
      id: "f12-verdict",
      phase: "solve",
      partTag: "(b)(iii)",
      subtitle: {
        "zh-HK": "第 12 步（(b)(iii)）：最短垂距 $EF \\approx 23.08\\,\\mathrm{cm} > 23\\,\\mathrm{cm}$，故 $AD$ 上沒有使 $EF < 23\\,\\mathrm{cm}$ 的點 $F$（否）！",
        en: "Step 12 ((b)(iii)): Shortest distance $EF \\approx 23.08\\,\\mathrm{cm} > 23\\,\\mathrm{cm}$, so no such point $F$ exists (No)!",
      },
      formula: {
        "zh-HK": "$EF = \\frac{300}{13} \\approx 23.08\\,\\mathrm{cm} > 23\\,\\mathrm{cm}$\n$\\implies \\text{否，沒有點 } F \\text{ 使 } EF < 23\\,\\mathrm{cm}$",
        en: "$EF = \\frac{300}{13} \\approx 23.08\\,\\mathrm{cm} > 23\\,\\mathrm{cm}$\n$\\implies \\text{No such } F \\text{ with } EF < 23\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f12-verdict",
        caption: {
          "zh-HK": "最短垂距 EF ≈ 23.08 cm > 23 cm，故 AD 上沒有合條件的點 F（否）",
          en: "Shortest distance EF ≈ 23.08 cm > 23 cm, so no valid point F exists (No)",
        },
        polygons: [{ points: ["A", "D", "E"], tone: "target" }],
        segments: [
          { a: "A", b: "D", tone: "secondary", label: "65 cm", labelOffset: [-10, -22] },
          {
            a: "E",
            b: "F",
            tone: "target",
            dashed: true,
            label: "≈ 23.08 cm",
            labelOffset: [34, -6],
          },
        ],
        points: [{ id: "F", tone: "target" }],
        angles: [
          { vertex: "F", arm1: "E", arm2: "D", tone: "target", rightAngle: true, radius: 14 },
        ],
      },
      suppressPersistent: SUPPRESS_PART_A_ANGLES,
      callout: {
        custom: { "zh-HK": "垂距大於 23 cm（否）", en: "Min dist. > 23 cm (No)" },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "(a) 一線三直角相似", en: "(a) Three Right Angles" },
      text: {
        "zh-HK": "由 $AB \\parallel DC$ 同旁內角得 $\\angle DCE = 90^{\\circ}$，再設 $\\angle AEB = x$ 沿直線 $BC$ 與內角和配出三組等角，證得 $\\triangle ABE \\sim \\triangle ECD$（AAA）",
        en: "Interior angles on $AB \\parallel DC$ give $\\angle DCE = 90^{\\circ}$; letting $\\angle AEB = x$ matches all three angle pairs along $BC$ to prove $\\triangle ABE \\sim \\triangle ECD$ (AAA)",
      },
    },
    {
      badge: { zh: "(b) 相似、面積與垂距", en: "(b) Scale, Area & Altitude" },
      text: {
        "zh-HK": "先由畢氏定理求 $BE = 20\\,\\mathrm{cm}$，按相似倍率 $\\frac{12}{5}$ 得 $CD = 48\\,\\mathrm{cm}$ 與 $ED = 60\\,\\mathrm{cm}$；藉 $\\angle AED = 90^{\\circ}$ 算得面積 $750\\,\\mathrm{cm}^2$ 與斜邊 $AD = 65\\,\\mathrm{cm}$，最後以等積法得最短垂距 $\\frac{300}{13} \\approx 23.08 > 23\\,\\mathrm{cm}$",
        en: "Find $BE = 20\\,\\mathrm{cm}$ by Pythagoras, scale by $\\frac{12}{5}$ to get $CD = 48\\,\\mathrm{cm}$ and $ED = 60\\,\\mathrm{cm}$; use $\\angle AED = 90^{\\circ}$ for area $750\\,\\mathrm{cm}^2$ and $AD = 65\\,\\mathrm{cm}$, then area equality gives shortest height $\\frac{300}{13} \\approx 23.08 > 23\\,\\mathrm{cm}$",
      },
    },
  ],
  finalAnswers: [
    {
      part: "(a)",
      text: {
        "zh-HK": "$\\triangle ABE \\sim \\triangle ECD\\;(\\mathrm{AAA})$",
        en: "$\\triangle ABE \\sim \\triangle ECD\\;(\\mathrm{AAA})$",
      },
    },
    {
      part: "(b)(i)–(ii)",
      text: {
        "zh-HK": "$CD = 48\\,\\mathrm{cm}$；面積 $750\\,\\mathrm{cm}^2$",
        en: "$CD = 48\\,\\mathrm{cm}$; area $750\\,\\mathrm{cm}^2$",
      },
    },
    {
      part: "(b)(iii)",
      text: {
        "zh-HK": "否；最短距 $\\frac{300}{13} \\approx 23.08 > 23\\,\\mathrm{cm}$",
        en: "No; min dist. $\\frac{300}{13} \\approx 23.08 > 23\\,\\mathrm{cm}$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "梯形雙直角配底邊直角的「一線三直角」模型是 DSE 相似證明常客：設一角為 $x$，互餘角 $90^{\\circ}-x$ 立刻貫穿兩個直角三角形！進入 (b) 時別忘了 $\\triangle ADE$ 本身就是直角三角形（$\\angle AED = 90^{\\circ}$），求出 $ED = 60\\,\\mathrm{cm}$ 後，面積 $\\frac{1}{2}(25)(60) = 750\\,\\mathrm{cm}^2$ 與斜邊 $AD = 65\\,\\mathrm{cm}$ 雙雙秒殺，最後「點至直線最短距離＝垂線高」用等積法 $\\frac{2 \\times 750}{65} = \\frac{300}{13} \\approx 23.08 > 23\\,\\mathrm{cm}$ 一錘定音！",
    en: "The three-right-angles-on-a-line pattern in a trapezium is a classic DSE similarity setup: setting one acute angle to $x$ immediately links complementary $90^{\\circ}-x$ across both triangles! In (b), remember $\\triangle ADE$ itself is right-angled at $E$: once $ED = 60\\,\\mathrm{cm}$, both area $\\frac{1}{2}(25)(60) = 750\\,\\mathrm{cm}^2$ and hypotenuse $AD = 65\\,\\mathrm{cm}$ fall out cleanly, and area equality gives shortest distance $EF = \\frac{300}{13} \\approx 23.08 > 23\\,\\mathrm{cm}$!",
  },
};
