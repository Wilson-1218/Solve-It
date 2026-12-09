import type { LabPrototype } from "../types.ts";

export const Q_2022_P1_Q8: LabPrototype = {
  id: "dse-2022-p1-q8",
  questionId: "dse-2022-p1-q8",
  wave: 15,
  topicIds: ["jr-19"],
  strategy: "backward",
  badge: {
    "zh-HK": "卷一全等與求角 · 倒推找路",
    en: "Paper 1 Congruence · Plan Backwards",
  },
  title: {
    "zh-HK": "2022 P1 Q8 · 三角形全等與求角 · 四邊形內雙平行線",
    en: "2022 P1 Q8 · Congruence & Angles · Parallel Lines in a Quad.",
  },
  topicTag: {
    "zh-HK": "jr-19 三角形全等與求角",
    en: "jr-19 Triangle Congruence & Angles",
  },
  stemSegments: [
    {
      text: {
        "zh-HK": "圖 1 中，$A$ 是四邊形 $BCDE$ 內的一點，使得 ",
        en: "In Fig. 1, $A$ lies inside quad. $BCDE$ such that ",
      },
    },
    {
      text: { "zh-HK": "$AC // ED$", en: "$AC // ED$" },
      givenId: "g-ac-ed",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$AD // BC$", en: "$AD // BC$" },
      givenId: "g-ad-bc",
    },
    {
      text: { "zh-HK": "。已知 ", en: ". Given " },
    },
    {
      text: {
        "zh-HK": "$\\angle ABC = \\angle AED$",
        en: "$\\angle ABC = \\angle AED$",
      },
      givenId: "g-eq-angles",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$AB = AE$", en: "$AB = AE$" },
      givenId: "g-eq-sides",
    },
    {
      text: { "zh-HK": "。(a) ", en: ". (a) " },
    },
    {
      text: {
        "zh-HK": "證明 $\\triangle ABC \\cong \\triangle AED$",
        en: "Prove that $\\triangle ABC \\cong \\triangle AED$",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。(b) 若 ", en: ". (b) If " },
    },
    {
      text: {
        "zh-HK": "$\\angle ABC = 39^{\\circ}$",
        en: "$\\angle ABC = 39^{\\circ}$",
      },
      givenId: "g-abc-39",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$\\angle DAE = 87^{\\circ}$",
        en: "$\\angle DAE = 87^{\\circ}$",
      },
      givenId: "g-dae-87",
    },
    {
      text: { "zh-HK": "，", en: ", " },
    },
    {
      text: { "zh-HK": "求 $\\angle ACD$", en: "find $\\angle ACD$" },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。", en: "." },
    },
  ],
  givenHighlights: {
    "g-ac-ed": {
      id: "g-ac-ed",
      caption: {
        "zh-HK": "已知平行線 AC // ED",
        en: "Given parallel lines AC // ED",
      },
      segments: [
        { a: "A", b: "C", tone: "primary", parallelCount: 1 },
        { a: "E", b: "D", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-ad-bc": {
      id: "g-ad-bc",
      caption: {
        "zh-HK": "已知平行線 AD // BC",
        en: "Given parallel lines AD // BC",
      },
      segments: [
        { a: "A", b: "D", tone: "primary", parallelCount: 2 },
        { a: "B", b: "C", tone: "primary", parallelCount: 2 },
      ],
    },
    "g-eq-angles": {
      id: "g-eq-angles",
      caption: {
        "zh-HK": "已知 ∠ABC = ∠AED",
        en: "Given ∠ABC = ∠AED",
      },
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "B", b: "C", tone: "primary" },
        { a: "A", b: "E", tone: "primary" },
        { a: "E", b: "D", tone: "primary" },
      ],
      angles: [
        { vertex: "B", arm1: "A", arm2: "C", tone: "primary", radius: 44 },
        { vertex: "E", arm1: "A", arm2: "D", tone: "primary", radius: 44 },
      ],
    },
    "g-eq-sides": {
      id: "g-eq-sides",
      caption: {
        "zh-HK": "已知等邊 AB = AE",
        en: "Given equal sides AB = AE",
      },
      segments: [
        { a: "A", b: "B", tone: "primary", tickCount: 1 },
        { a: "A", b: "E", tone: "primary", tickCount: 1 },
      ],
    },
    "g-abc-39": {
      id: "g-abc-39",
      caption: {
        "zh-HK": "(b) 已知 ∠ABC = 39°",
        en: "(b) Given ∠ABC = 39°",
      },
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "B", b: "C", tone: "primary" },
      ],
      angles: [
        { vertex: "B", arm1: "A", arm2: "C", tone: "primary", radius: 44, label: "39°" },
      ],
    },
    "g-dae-87": {
      id: "g-dae-87",
      caption: {
        "zh-HK": "(b) 已知 ∠DAE = 87°",
        en: "(b) Given ∠DAE = 87°",
      },
      segments: [
        { a: "A", b: "D", tone: "primary" },
        { a: "A", b: "E", tone: "primary" },
      ],
      angles: [
        { vertex: "A", arm1: "D", arm2: "E", tone: "primary", radius: 34, label: "87°" },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-acd",
    caption: {
      "zh-HK": "(a) 證明 △ABC ≅ △AED；(b) 求目標角 ∠ACD",
      en: "(a) Prove △ABC ≅ △AED; (b) Find target angle ∠ACD",
    },
    segments: [
      { a: "A", b: "C", tone: "target" },
      { a: "C", b: "D", tone: "target" },
    ],
    angles: [
      { vertex: "C", arm1: "A", arm2: "D", tone: "target", radius: 44, label: "?" },
    ],
  },
  targetLabel: {
    "zh-HK": "(a) $\\triangle ABC \\cong \\triangle AED$ ｜ (b) $\\angle ACD$",
    en: "(a) $\\triangle ABC \\cong \\triangle AED$ | (b) $\\angle ACD$",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推拆解", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 分部推演", en: "② Solve Parts (a)–(b)" },
  },
  frames: [
    // ── Part 1: Backwards Planning (ZERO derived tone, ZERO computed values!) ──
    {
      id: "s1-spot-congruence",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "先看 (a)：在 $\\triangle ABC$ 與 $\\triangle AED$ 中已有一對等角 $\\angle ABC = \\angle AED$ 和一對等邊 $AB = AE$，只要再證 $\\angle ACB = \\angle ADE$ 即可全等！",
        en: "Start with (a): $\\triangle ABC$ and $\\triangle AED$ already share $\\angle ABC = \\angle AED$ and $AB = AE$, so proving $\\angle ACB = \\angle ADE$ finishes congruence!",
      },
      formula: {
        "zh-HK": "$\\angle ABC = \\angle AED,\\; AB = AE$\n$(\\text{尚欠 } \\angle ACB \\overset{?}{=} \\angle ADE)$",
        en: "$\\angle ABC = \\angle AED,\\; AB = AE$\n$(\\text{need } \\angle ACB \\overset{?}{=} \\angle ADE)$",
      },
      highlight: {
        id: "h-s1-spot-congruence",
        caption: {
          "zh-HK": "比對 △ABC 與 △AED 的已知等角、等邊及尚欠的角對",
          en: "Compare △ABC and △AED: given equal angle & side, plus target angle pair",
        },
        polygons: [
          { points: ["A", "B", "C"], tone: "secondary" },
          { points: ["A", "E", "D"], tone: "primary" },
        ],
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 1 },
          { a: "B", b: "C", tone: "secondary" },
          { a: "A", b: "C", tone: "secondary" },
          { a: "A", b: "E", tone: "primary", tickCount: 1 },
          { a: "E", b: "D", tone: "primary" },
          { a: "A", b: "D", tone: "primary" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "primary", radius: 44 },
          { vertex: "E", arm1: "A", arm2: "D", tone: "primary", radius: 44 },
          { vertex: "C", arm1: "A", arm2: "B", tone: "target", radius: 38, label: "?" },
          { vertex: "D", arm1: "A", arm2: "E", tone: "target", radius: 38, label: "?" },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定兩隻待證角", en: "Spot target angle pair" },
        tone: "target",
      },
    },
    {
      id: "s2-checkpoint-bridge",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "兩組平行線在中央夾出 $\\angle CAD$，正好接通 $\\angle ACB$ 與 $\\angle ADE$！",
        en: "Both parallel pairs meet at $\\angle CAD$, bridging $\\angle ACB$ and $\\angle ADE$.",
      },
      highlight: {
        id: "h-s2-checkpoint-bridge",
        caption: {
          "zh-HK": "AD // BC 與 AC // ED 以中央角 ∠CAD 搭橋連起 ∠ACB 與 ∠ADE",
          en: "AD // BC and AC // ED bridge ∠ACB and ∠ADE through central ∠CAD",
        },
        segments: [
          { a: "A", b: "D", tone: "primary", parallelCount: 2 },
          { a: "B", b: "C", tone: "primary", parallelCount: 2 },
          { a: "A", b: "C", tone: "secondary", parallelCount: 1 },
          { a: "E", b: "D", tone: "secondary", parallelCount: 1 },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "B", tone: "target", radius: 38, label: "?" },
          { vertex: "A", arm1: "C", arm2: "D", tone: "secondary", radius: 36, label: "?" },
          { vertex: "D", arm1: "A", arm2: "E", tone: "target", radius: 38, label: "?" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "A", arm2: "B", radius: 38, offset: [-10, 12] },
            to: { kind: "angle", vertex: "A", arm1: "C", arm2: "D", radius: 36, offset: [16, -2] },
            tone: "target",
            dashed: true,
            curve: -26,
          },
          {
            from: { kind: "angle", vertex: "D", arm1: "A", arm2: "E", radius: 38, offset: [10, 12] },
            to: { kind: "angle", vertex: "A", arm1: "C", arm2: "D", radius: 36, offset: [-16, -2] },
            tone: "target",
            dashed: true,
            curve: 26,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "雙平行線搭橋轉角", en: "Parallel lines bridge ∠s" },
        tone: "target",
      },
      checkpoint: {
        id: "cp-2022-p1-q8-bridge",
        prompt: {
          "zh-HK": "動動腦：哪條性質把 $\\angle ACB$ 傳到 $\\angle CAD$？",
          en: "Which property links $\\angle ACB$ to $\\angle CAD$?",
        },
        options: [
          {
            id: "opt-vert-opp",
            label: {
              "zh-HK": "對頂角相等",
              en: "Vertically opposite angles",
            },
            correct: false,
            hint: {
              "zh-HK": "兩角頂點分別在 $C$ 與 $A$，並非兩直線相交的對頂角。",
              en: "Their vertices are $C$ and $A$, not intersecting lines.",
            },
          },
          {
            id: "opt-alt-angles",
            label: {
              "zh-HK": "平行線內錯角",
              en: "Alternate angles on parallel lines",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！$AD // BC$ 截線 $AC$ 成 Z 字，得 $\\angle ACB = \\angle CAD$。",
              en: "Right! $AD // BC$ gives $\\angle ACB = \\angle CAD$ via Z-angles.",
            },
          },
          {
            id: "opt-int-angles",
            label: {
              "zh-HK": "平行線同旁內角",
              en: "Interior angles on parallel lines",
            },
            correct: false,
            hint: {
              "zh-HK": "兩角分處截線 $AC$ 兩側成 Z 字，不是同側的 C 字角。",
              en: "They lie on opposite sides of $AC$, forming a Z-shape.",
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
        "zh-HK": "再預覽 (b)：證完 (a) 全等後即得等腰 $\\triangle ACD$（$AC = AD$）；只要算出頂角 $\\angle CAD$，就能直接求底角 $\\angle ACD$！",
        en: "Preview (b): congruence from (a) makes $\\triangle ACD$ isosceles ($AC = AD$); finding apex $\\angle CAD$ immediately unlocks base angle $\\angle ACD$!",
      },
      formula: {
        "zh-HK": "$AC = AD \\implies \\angle ACD = \\dfrac{180^{\\circ} - \\angle CAD}{2}$",
        en: "$AC = AD \\implies \\angle ACD = \\dfrac{180^{\\circ} - \\angle CAD}{2}$",
      },
      highlight: {
        id: "h-s3-plan-part-b",
        caption: {
          "zh-HK": "倒推目標角 ∠ACD 至等腰 △ACD 的頂角 ∠CAD，配合已知 39° 與 87°",
          en: "Trace target ∠ACD back to apex ∠CAD of isosceles △ACD with givens 39° and 87°",
        },
        polygons: [{ points: ["A", "C", "D"], tone: "secondary" }],
        segments: [
          { a: "A", b: "C", tone: "secondary", tickCount: 2 },
          { a: "A", b: "D", tone: "secondary", tickCount: 2 },
          { a: "C", b: "D", tone: "target" },
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "C", tone: "primary" },
          { a: "A", b: "E", tone: "primary" },
          { a: "E", b: "D", tone: "primary" },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "D", tone: "target", radius: 44, label: "?" },
          { vertex: "A", arm1: "C", arm2: "D", tone: "secondary", radius: 36, label: "?" },
          { vertex: "B", arm1: "A", arm2: "C", tone: "primary", radius: 44, label: "39°" },
          { vertex: "A", arm1: "D", arm2: "E", tone: "primary", radius: 34, label: "87°" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "A", arm2: "D", radius: 44, offset: [-6, 10] },
            to: { kind: "angle", vertex: "A", arm1: "C", arm2: "D", radius: 36, offset: [8, -10] },
            tone: "target",
            dashed: true,
            curve: 24,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "倒推至頂角 ∠CAD", en: "Trace back to apex ∠CAD" },
        tone: "target",
      },
    },

    // ── Part 2: Forward Proofs & Calculations (strictly 1 theorem per frame) ──
    {
      id: "f1-alt-ad-bc",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 1 步（(a)）：由於 $AD // BC$，以 $AC$ 為截線形成 Z 字，由平行線內錯角得 $\\angle ACB = \\angle CAD$。",
        en: "Step 1 ((a)): Since $AD // BC$ with transversal $AC$, alternate angles give $\\angle ACB = \\angle CAD$.",
      },
      formula: {
        "zh-HK": "$AD // BC \\implies \\angle ACB = \\angle CAD$",
        en: "$AD // BC \\implies \\angle ACB = \\angle CAD$",
      },
      highlight: {
        id: "h-f1-alt-ad-bc",
        caption: {
          "zh-HK": "平行線 AD // BC 配截線 AC，得內錯角 ∠ACB = ∠CAD",
          en: "Parallel lines AD // BC with transversal AC give alternate angles ∠ACB = ∠CAD",
        },
        segments: [
          { a: "A", b: "D", tone: "primary", parallelCount: 2 },
          { a: "B", b: "C", tone: "primary", parallelCount: 2 },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 38, doubleArc: true },
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", radius: 36, doubleArc: true },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "A", arm2: "B", radius: 38, offset: [-8, 10] },
            to: { kind: "angle", vertex: "A", arm1: "C", arm2: "D", radius: 36, offset: [14, -4] },
            tone: "derived",
            curve: -26,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, // lines",
        },
        tone: "derived",
      },
    },
    {
      id: "f2-alt-ac-ed",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 2 步（(a)）：由於 $AC // ED$，以 $AD$ 為截線再成 Z 字，由平行線內錯角得 $\\angle CAD = \\angle ADE$，從而接通 $\\angle ACB = \\angle ADE$！",
        en: "Step 2 ((a)): Since $AC // ED$ with transversal $AD$, alternate angles give $\\angle CAD = \\angle ADE$, linking $\\angle ACB = \\angle ADE$!",
      },
      formula: {
        "zh-HK": "$AC // ED \\implies \\angle CAD = \\angle ADE$\n$\\implies \\angle ACB = \\angle ADE$",
        en: "$AC // ED \\implies \\angle CAD = \\angle ADE$\n$\\implies \\angle ACB = \\angle ADE$",
      },
      highlight: {
        id: "h-f2-alt-ac-ed",
        caption: {
          "zh-HK": "平行線 AC // ED 配截線 AD，得內錯角 ∠CAD = ∠ADE，接通 ∠ACB = ∠ADE",
          en: "Parallel lines AC // ED with transversal AD give ∠CAD = ∠ADE, linking ∠ACB = ∠ADE",
        },
        segments: [
          { a: "A", b: "C", tone: "primary", parallelCount: 1 },
          { a: "E", b: "D", tone: "primary", parallelCount: 1 },
          { a: "A", b: "D", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "secondary", radius: 36, doubleArc: true },
          { vertex: "D", arm1: "A", arm2: "E", tone: "derived", radius: 38, doubleArc: true },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "C", arm2: "D", radius: 36, offset: [-14, -4] },
            to: { kind: "angle", vertex: "D", arm1: "A", arm2: "E", radius: 38, offset: [8, 10] },
            tone: "derived",
            curve: -26,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, // lines",
        },
        tone: "derived",
      },
    },
    {
      id: "f3-congruence-aas",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 3 步（(a)）：集合已知 $\\angle ABC = \\angle AED$、$AB = AE$ 與剛證的 $\\angle ACB = \\angle ADE$，由 AAS 證得 $\\triangle ABC \\cong \\triangle AED$！",
        en: "Step 3 ((a)): Combining given $\\angle ABC = \\angle AED$, $AB = AE$, and $\\angle ACB = \\angle ADE$ proves $\\triangle ABC \\cong \\triangle AED$ by AAS!",
      },
      formula: {
        "zh-HK": "$\\angle ABC = \\angle AED,\\; \\angle ACB = \\angle ADE$\n$AB = AE$\n$\\implies \\triangle ABC \\cong \\triangle AED\\;(\\text{AAS})$",
        en: "$\\angle ABC = \\angle AED,\\; \\angle ACB = \\angle ADE$\n$AB = AE$\n$\\implies \\triangle ABC \\cong \\triangle AED\\;(\\text{AAS})$",
      },
      highlight: {
        id: "h-f3-congruence-aas",
        caption: {
          "zh-HK": "兩組對應角及一組非夾邊相等，由 AAS 證得 △ABC ≅ △AED",
          en: "Two pairs of equal angles and one non-included side establish △ABC ≅ △AED (AAS)",
        },
        polygons: [
          { points: ["A", "B", "C"], tone: "derived", label: "△ABC", labelOffset: [8, 8] },
          { points: ["A", "E", "D"], tone: "secondary", label: "△AED", labelOffset: [-8, 8] },
        ],
        segments: [
          { a: "A", b: "B", tone: "derived", tickCount: 1 },
          { a: "B", b: "C", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
          { a: "A", b: "E", tone: "secondary", tickCount: 1 },
          { a: "E", b: "D", tone: "secondary" },
          { a: "A", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "primary", radius: 44 },
          { vertex: "E", arm1: "A", arm2: "D", tone: "primary", radius: 44 },
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 38, doubleArc: true },
          { vertex: "D", arm1: "A", arm2: "E", tone: "derived", radius: 38, doubleArc: true },
        ],
      },
      callout: {
        theorem: {
          zh: "全等三角形 (AAS)",
          en: "AAS",
        },
        tone: "derived",
      },
    },
    {
      id: "f4-corr-angle-bac",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 4 步（(b)）：進入 (b)，已知 $\\angle ABC = 39^{\\circ}$ 及 $\\angle DAE = 87^{\\circ}$；由全等三角形對應角，把 $87^{\\circ}$ 搬到 $\\angle BAC = 87^{\\circ}$。",
        en: "Step 4 ((b)): In (b), $\\angle ABC = 39^{\\circ}$ and $\\angle DAE = 87^{\\circ}$; corresponding angles of congruent triangles carry $87^{\\circ}$ to $\\angle BAC$.",
      },
      formula: {
        "zh-HK": "$\\triangle ABC \\cong \\triangle AED$\n$\\implies \\angle BAC = \\angle DAE = 87^{\\circ}$",
        en: "$\\triangle ABC \\cong \\triangle AED$\n$\\implies \\angle BAC = \\angle DAE = 87^{\\circ}$",
      },
      highlight: {
        id: "h-f4-corr-angle-bac",
        caption: {
          "zh-HK": "由 △ABC ≅ △AED 得對應角 ∠BAC = ∠DAE = 87°",
          en: "From △ABC ≅ △AED, corresponding angles give ∠BAC = ∠DAE = 87°",
        },
        polygons: [
          { points: ["A", "E", "D"], tone: "secondary" },
          { points: ["A", "B", "C"], tone: "derived" },
        ],
        segments: [
          { a: "A", b: "E", tone: "secondary" },
          { a: "E", b: "D", tone: "secondary" },
          { a: "A", b: "D", tone: "secondary" },
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "C", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "E", tone: "primary", radius: 34, label: "87°" },
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 34, label: "87°" },
          { vertex: "B", arm1: "A", arm2: "C", tone: "primary", radius: 44, label: "39°" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "D", arm2: "E", radius: 34, offset: [0, -16] },
            to: { kind: "angle", vertex: "A", arm1: "B", arm2: "C", radius: 34, offset: [0, -16] },
            tone: "derived",
            curve: -36,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "全等三角形對應角",
          en: "corr. ∠s, ≅ △s",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "primary", radius: 44, label: "39°" },
          { vertex: "A", arm1: "D", arm2: "E", tone: "primary", radius: 34, label: "87°" },
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 34, label: "87°" },
        ],
      },
    },
    {
      id: "f5-angle-sum-abc",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 5 步（(b)）：在 $\\triangle ABC$ 中已知 $87^{\\circ}$ 與 $39^{\\circ}$，由三角形內角和算得 $\\angle ACB = 54^{\\circ}$。",
        en: "Step 5 ((b)): In $\\triangle ABC$, with $87^{\\circ}$ and $39^{\\circ}$ known, the angle sum of a triangle gives $\\angle ACB = 54^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle ACB = 180^{\\circ} - 87^{\\circ} - 39^{\\circ} = 54^{\\circ}$",
        en: "$\\angle ACB = 180^{\\circ} - 87^{\\circ} - 39^{\\circ} = 54^{\\circ}$",
      },
      highlight: {
        id: "h-f5-angle-sum-abc",
        caption: {
          "zh-HK": "在 △ABC 中由三角形內角和得 ∠ACB = 54°",
          en: "Angle sum of △ABC gives ∠ACB = 54°",
        },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "C", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "primary", radius: 44, label: "39°" },
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 34, label: "87°" },
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 38, label: "54°" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "D", arm2: "E" },
      ],
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 38, label: "54°" },
        ],
      },
    },
    {
      id: "f6-alt-cad-54",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 6 步（(b)）：由 $AD // BC$ 的平行線內錯角，把 $54^{\\circ}$ 搬到 $\\triangle ACD$ 的頂角 $\\angle CAD = 54^{\\circ}$！",
        en: "Step 6 ((b)): Using alternate angles on $AD // BC$, carry $54^{\\circ}$ to the apex $\\angle CAD = 54^{\\circ}$ of $\\triangle ACD$!",
      },
      formula: {
        "zh-HK": "$AD // BC \\implies \\angle CAD = \\angle ACB = 54^{\\circ}$",
        en: "$AD // BC \\implies \\angle CAD = \\angle ACB = 54^{\\circ}$",
      },
      highlight: {
        id: "h-f6-alt-cad-54",
        caption: {
          "zh-HK": "平行線 AD // BC 內錯角把 54° 傳至 ∠CAD = 54°",
          en: "Alternate angles on AD // BC transfer 54° to ∠CAD = 54°",
        },
        segments: [
          { a: "A", b: "D", tone: "primary", parallelCount: 2 },
          { a: "B", b: "C", tone: "primary", parallelCount: 2 },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "B", tone: "secondary", radius: 38, label: "54°" },
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", radius: 36, label: "54°" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "A", arm2: "B", radius: 38, offset: [-10, 14] },
            to: { kind: "angle", vertex: "A", arm1: "C", arm2: "D", radius: 36, offset: [16, -2] },
            tone: "derived",
            curve: -26,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "A", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "A", arm1: "B", arm2: "C" },
      ],
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, // lines",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", radius: 36, label: "54°" },
        ],
      },
    },
    {
      id: "f7-corr-sides-ac-ad",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 7 步（(b)）：再由全等三角形對應邊得 $AC = AD$，確認 $\\triangle ACD$ 是以 $A$ 為頂點的等腰三角形！",
        en: "Step 7 ((b)): By corresponding sides of congruent triangles, $AC = AD$, confirming that $\\triangle ACD$ is isosceles with apex $A$!",
      },
      formula: {
        "zh-HK": "$\\triangle ABC \\cong \\triangle AED \\implies AC = AD$",
        en: "$\\triangle ABC \\cong \\triangle AED \\implies AC = AD$",
      },
      highlight: {
        id: "h-f7-corr-sides-ac-ad",
        caption: {
          "zh-HK": "由 △ABC ≅ △AED 得對應邊 AC = AD，鎖定等腰 △ACD",
          en: "From △ABC ≅ △AED, corresponding sides give AC = AD in isosceles △ACD",
        },
        polygons: [
          { points: ["A", "B", "C"], tone: "secondary" },
          { points: ["A", "E", "D"], tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "B", b: "C", tone: "secondary" },
          { a: "A", b: "E", tone: "secondary" },
          { a: "E", b: "D", tone: "secondary" },
          { a: "A", b: "C", tone: "derived", tickCount: 2 },
          { a: "A", b: "D", tone: "derived", tickCount: 2 },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "A", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "A", arm1: "B", arm2: "C" },
        { kind: "angle", vertex: "C", arm1: "A", arm2: "B" },
      ],
      callout: {
        theorem: {
          zh: "全等三角形對應邊",
          en: "corr. sides, ≅ △s",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "C", tone: "derived", strokeHidden: true, tickCount: 2 },
          { a: "A", b: "D", tone: "derived", strokeHidden: true, tickCount: 2 },
        ],
      },
    },
    {
      id: "f8-isos-base-angles",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 8 步（(b)）：在等腰 $\\triangle ACD$ 中因 $AC = AD$，由等腰三角形底角得兩底角相等：$\\angle ACD = \\angle ADC$。",
        en: "Step 8 ((b)): In isosceles $\\triangle ACD$ with $AC = AD$, equal base angles give $\\angle ACD = \\angle ADC$.",
      },
      formula: {
        "zh-HK": "$AC = AD \\implies \\angle ACD = \\angle ADC$",
        en: "$AC = AD \\implies \\angle ACD = \\angle ADC$",
      },
      highlight: {
        id: "h-f8-isos-base-angles",
        caption: {
          "zh-HK": "等腰 △ACD 中 AC = AD，故兩底角 ∠ACD = ∠ADC",
          en: "In isosceles △ACD, AC = AD gives equal base angles ∠ACD = ∠ADC",
        },
        polygons: [{ points: ["A", "C", "D"], tone: "derived" }],
        segments: [
          { a: "A", b: "C", tone: "derived", tickCount: 2 },
          { a: "A", b: "D", tone: "derived", tickCount: 2 },
          { a: "C", b: "D", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "secondary", radius: 36, label: "54°" },
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 44, doubleArc: true },
          { vertex: "D", arm1: "A", arm2: "C", tone: "derived", radius: 44, doubleArc: true },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "A", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "A", arm1: "B", arm2: "C" },
        { kind: "angle", vertex: "C", arm1: "A", arm2: "B" },
      ],
      callout: {
        theorem: {
          zh: "等腰三角形底角",
          en: "base ∠s, isos. △",
        },
        tone: "derived",
      },
    },
    {
      id: "f9-final-acd",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 9 步（(b)）：在 $\\triangle ACD$ 內用三角形內角和平分餘角，求得目標角 $\\angle ACD = 63^{\\circ}$！",
        en: "Step 9 ((b)): Using the angle sum of $\\triangle ACD$, splitting the remaining angle gives $\\angle ACD = 63^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle ACD = \\dfrac{180^{\\circ} - 54^{\\circ}}{2} = 63^{\\circ}$",
        en: "$\\angle ACD = \\dfrac{180^{\\circ} - 54^{\\circ}}{2} = 63^{\\circ}$",
      },
      highlight: {
        id: "h-f9-final-acd",
        caption: {
          "zh-HK": "在等腰 △ACD 中由內角和算得目標角 ∠ACD = 63°",
          en: "Angle sum of isosceles △ACD yields target ∠ACD = 63°",
        },
        polygons: [{ points: ["A", "C", "D"], tone: "target" }],
        segments: [
          { a: "A", b: "C", tone: "target", tickCount: 2 },
          { a: "A", b: "D", tone: "secondary", tickCount: 2 },
          { a: "C", b: "D", tone: "target" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "secondary", radius: 36, label: "54°" },
          { vertex: "D", arm1: "A", arm2: "C", tone: "secondary", radius: 44, doubleArc: true, label: "63°" },
          { vertex: "C", arm1: "A", arm2: "D", tone: "target", radius: 44, doubleArc: true, label: "63°" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "A", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "A", arm1: "B", arm2: "C" },
        { kind: "angle", vertex: "C", arm1: "A", arm2: "B" },
      ],
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "(a) 雙平行搭橋", en: "(a) Parallel Bridge" },
      text: {
        "zh-HK": "先藉 $AD // BC$ 與 $AC // ED$ 兩次內錯角經 $\\angle CAD$ 證出 $\\angle ACB = \\angle ADE$，再合已知 $\\angle ABC = \\angle AED$ 與 $AB = AE$，由 AAS 證 $\\triangle ABC \\cong \\triangle AED$",
        en: "Use alternate angles on $AD // BC$ and $AC // ED$ via $\\angle CAD$ to prove $\\angle ACB = \\angle ADE$, then pair with given $\\angle ABC = \\angle AED$ and $AB = AE$ for $\\triangle ABC \\cong \\triangle AED$ (AAS)",
      },
    },
    {
      badge: { zh: "(b) 等腰拆角", en: "(b) Isosceles Split" },
      text: {
        "zh-HK": "由全等對應角得 $\\angle BAC = 87^{\\circ}$，算 $\\angle ACB$ 並傳至頂角 $\\angle CAD = 54^{\\circ}$；再由全等對應邊 $AC = AD$ 在等腰 $\\triangle ACD$ 求底角 $\\angle ACD$",
        en: "Transfer $\\angle BAC = 87^{\\circ}$ by congruence, find $\\angle ACB$ and carry it to apex $\\angle CAD = 54^{\\circ}$; then $AC = AD$ gives base angle $\\angle ACD$ in isosceles $\\triangle ACD$",
      },
    },
  ],
  finalAnswers: [
    {
      part: "(a)",
      text: {
        "zh-HK": "$\\triangle ABC \\cong \\triangle AED\\;(\\text{AAS})$",
        en: "$\\triangle ABC \\cong \\triangle AED\\;(\\text{AAS})$",
      },
    },
    {
      part: "(b)",
      text: {
        "zh-HK": "$\\angle ACD = 63^{\\circ}$",
        en: "$\\angle ACD = 63^{\\circ}$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "兩組平行線圍繞內點 $A$ 時，中央角 $\\angle CAD$ 就是最強的「內錯角中繼站」：先用兩次內錯角接通 $\\angle ACB = \\angle ADE$ 完成 (a) 的 AAS 證明；到 (b) 切記同時善用全等的兩大紅利——對應角搬 $87^{\\circ}$ 算頂角 $54^{\\circ}$，對應邊得 $AC = AD$ 鎖定等腰 $\\triangle ACD$，一舉解出 $\\angle ACD = 63^{\\circ}$！",
    en: "When two pairs of parallel lines meet at interior point $A$, the central angle $\\angle CAD$ acts as an alternate-angle relay: two Z-steps link $\\angle ACB = \\angle ADE$ to seal (a) by AAS. In (b), tap both payoffs of congruence—corresponding angles transfer $87^{\\circ}$ to find apex $54^{\\circ}$, and corresponding sides give $AC = AD$ so isosceles $\\triangle ACD$ yields $\\angle ACD = 63^{\\circ}$!",
  },
};
