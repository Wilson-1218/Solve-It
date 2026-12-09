import type { LabPrototype } from "../types.ts";

export const Q_2017_P2_Q18: LabPrototype = {
  id: "dse-2017-p2-q18",
  questionId: "dse-2017-p2-q18",
  wave: 13,
  topicIds: ["jr-19"],
  strategy: "backward",
  badge: {
    "zh-HK": "幾何求角 · 倒推找路",
    en: "Geometry Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2017 P2 Q18 · 幾何求角 · 平行線與雙等腰三角形",
    en: "2017 P2 Q18 · Geometry Angles · Parallel Lines & Isosceles Triangles",
  },
  topicTag: {
    "zh-HK": "jr-19 平行線與等腰三角形",
    en: "jr-19 Parallel Lines & Isosceles Triangles",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中", en: "In the figure" },
      givenId: "g-cde",
    },
    {
      text: { "zh-HK": "，", en: ", " },
    },
    {
      text: { "zh-HK": "$AB = BC$", en: "$AB = BC$" },
      givenId: "g-ab-bc",
    },
    {
      text: { "zh-HK": "，且 ", en: " and " },
    },
    {
      text: { "zh-HK": "$D$ 為 $AE$ 上的一點", en: "$D$ is a point lying on $AE$" },
      givenId: "g-collinear",
    },
    {
      text: { "zh-HK": "，使 ", en: " such that " },
    },
    {
      text: { "zh-HK": "$AC = AD$", en: "$AC = AD$" },
      givenId: "g-ac-ad",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$AE \\parallel BC$", en: "$AE \\parallel BC$" },
      givenId: "g-parallel",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle ABC =$", en: "$\\angle ABC =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-cde": {
      id: "g-cde",
      caption: { "zh-HK": "圖中已知 ∠CDE = 124°", en: "Given in figure: ∠CDE = 124°" },
      segments: [
        { a: "C", b: "D", tone: "primary" },
        { a: "D", b: "E", tone: "primary" },
      ],
      angles: [
        { vertex: "D", arm1: "C", arm2: "E", tone: "primary", radius: 23, label: "124°", labelOffset: [4, -7] },
      ],
    },
    "g-ab-bc": {
      id: "g-ab-bc",
      caption: { "zh-HK": "已知 AB = BC（等腰 △ABC）", en: "Given AB = BC (isosceles △ABC)" },
      segments: [
        { a: "A", b: "B", tone: "primary", tickCount: 1 },
        { a: "B", b: "C", tone: "primary", tickCount: 1 },
      ],
    },
    "g-collinear": {
      id: "g-collinear",
      caption: { "zh-HK": "點 D 在直線 AE 上（A、D、E 共線）", en: "Point D lies on straight line AE" },
      segments: [
        { a: "A", b: "E", tone: "primary" },
      ],
      points: [
        { id: "D", tone: "primary" },
      ],
    },
    "g-ac-ad": {
      id: "g-ac-ad",
      caption: { "zh-HK": "已知 AC = AD（等腰 △ACD）", en: "Given AC = AD (isosceles △ACD)" },
      segments: [
        { a: "A", b: "C", tone: "primary", tickCount: 2 },
        { a: "A", b: "D", tone: "primary", tickCount: 2 },
      ],
    },
    "g-parallel": {
      id: "g-parallel",
      caption: { "zh-HK": "已知平行線 AE // BC", en: "Given parallel lines AE // BC" },
      segments: [
        { a: "B", b: "C", tone: "primary", parallelCount: 1 },
        { a: "A", b: "E", tone: "primary", parallelCount: 1 },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-abc",
    caption: { "zh-HK": "所求目標角 ∠ABC", en: "Target angle ∠ABC" },
    segments: [
      { a: "A", b: "B", tone: "target" },
      { a: "B", b: "C", tone: "target" },
    ],
    angles: [
      { vertex: "B", arm1: "A", arm2: "C", tone: "target", radius: 34, label: "?", labelOffset: [0, 0] },
    ],
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求角", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (1 move / 1 theorem per frame, ZERO computed numbers!) ─
    {
      id: "s1-target-isos",
      phase: "setup",
      subtitle: {
        "zh-HK": "$\\angle ABC$ 是等腰 $\\triangle ABC$（$AB=BC$）的頂角，先找底角 $\\angle ACB$ 即可。",
        en: "$\\angle ABC$ is the apex of isos. $\\triangle ABC$ ($AB=BC$); find base $\\angle ACB$ first.",
      },
      highlight: {
        id: "h-s1-target-isos",
        caption: { "zh-HK": "等腰 △ABC 中 ∠BAC = ∠ACB", en: "Equal base angles ∠BAC = ∠ACB in △ABC" },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 1 },
          { a: "B", b: "C", tone: "primary", tickCount: 1 },
          { a: "A", b: "C", tone: "secondary" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "target", radius: 34, label: "?", labelOffset: [0, 0] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 32, label: "∠BAC", labelOffset: [-2, -4] },
          { vertex: "C", arm1: "B", arm2: "A", tone: "secondary", radius: 32, label: "∠ACB", labelOffset: [-4, 2] },
        ],
      },
      callout: {
        theorem: {
          zh: "等腰三角形底角",
          en: "base ∠s, isos. △",
        },
        tone: "secondary",
      },
      persistOverlay: {
        angles: [
          { vertex: "D", arm1: "C", arm2: "E", tone: "primary", radius: 23, label: "124°", labelOffset: [4, -7] },
        ],
      },
      checkpoint: {
        id: "cp-2017-q18-link",
        prompt: {
          "zh-HK": "如何把 $\\angle ACB$ 連通到 $\\triangle ACD$？",
          en: "How to link $\\angle ACB$ into $\\triangle ACD$?",
        },
        options: [
          {
            id: "opt-bisect",
            label: {
              "zh-HK": "用 $AB = BC$ 平分 $\\angle CDE$",
              en: "Use $AB = BC$ to bisect $\\angle CDE$",
            },
            correct: false,
            hint: {
              "zh-HK": "$\\angle CDE$ 在 $\\triangle ABC$ 之外，$AB = BC$ 不能作用於它。",
              en: "$\\angle CDE$ is outside $\\triangle ABC$, so $AB = BC$ doesn't apply.",
            },
          },
          {
            id: "opt-alt",
            label: {
              "zh-HK": "用 $AE // BC$ 得 $\\angle ACB = \\angle CAD$",
              en: "Use $AE // BC$: $\\angle ACB = \\angle CAD$",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！沿截線 $AC$ 的內錯角把 $\\angle ACB$ 轉到 $\\angle CAD$！",
              en: "Right! Alternate angles on $AC$ link $\\angle ACB$ to $\\angle CAD$!",
            },
          },
          {
            id: "opt-isos-jump",
            label: {
              "zh-HK": "用 $AC = AD$ 得 $\\angle ABC = \\angle ADC$",
              en: "Use $AC = AD$: $\\angle ABC = \\angle ADC$",
            },
            correct: false,
            hint: {
              "zh-HK": "$AC = AD$ 只管 $\\triangle ACD$ 的底角，未能跨入 $\\triangle ABC$。",
              en: "$AC = AD$ only relates base angles inside $\\triangle ACD$.",
            },
          },
        ],
      },
    },
    {
      id: "s2-alt-angles",
      phase: "setup",
      subtitle: {
        "zh-HK": "已知 $AE // BC$，沿截線 $AC$ 看 Z 字形內錯角（雙弧），把目標轉成求 $\\triangle ACD$ 的頂角 $\\angle CAD$。",
        en: "Since $AE // BC$, alternate angles along transversal $AC$ (double arcs) shift our goal to $\\angle CAD$ in $\\triangle ACD$.",
      },
      formula: {
        "zh-HK": "$\\angle ACB \\Longleftarrow \\angle CAD \\quad (AE // BC)$",
        en: "$\\angle ACB \\Longleftarrow \\angle CAD \\quad (AE // BC)$",
      },
      highlight: {
        id: "h-s2-alt-angles",
        caption: { "zh-HK": "內錯角 ∠ACB = ∠CAD (AE // BC)", en: "Alternate angles ∠ACB = ∠CAD (AE // BC)" },
        segments: [
          { a: "B", b: "C", tone: "primary", parallelCount: 1 },
          { a: "A", b: "E", tone: "primary", parallelCount: 1 },
          { a: "A", b: "C", tone: "primary" },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "A", tone: "secondary", radius: 32, doubleArc: true, label: "∠ACB", labelOffset: [-4, 2] },
          { vertex: "A", arm1: "C", arm2: "D", tone: "secondary", radius: 34, doubleArc: true, label: "∠CAD", labelOffset: [4, 2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "B", arm2: "A", radius: 32, offset: [-4, 8] },
            to: { kind: "angle", vertex: "A", arm1: "C", arm2: "D", radius: 34, offset: [8, -4] },
            tone: "secondary",
            dashed: true,
            curve: -44,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "內錯角, AE // BC",
          en: "alt. ∠s, AE // BC",
        },
        tone: "primary",
      },
    },
    {
      id: "s3-isos-acd",
      phase: "setup",
      subtitle: {
        "zh-HK": "在等腰 $\\triangle ACD$（$AC = AD$）中，兩隻底角 $\\angle ACD = \\angle ADC$，改求底角 $\\angle ADC$ 就夠！",
        en: "In isosceles $\\triangle ACD$ ($AC = AD$), base angles $\\angle ACD = \\angle ADC$, so finding $\\angle ADC$ determines apex $\\angle CAD$!",
      },
      formula: {
        "zh-HK": "$AC = AD \\Longrightarrow \\angle ACD = \\angle ADC$",
        en: "$AC = AD \\Longrightarrow \\angle ACD = \\angle ADC$",
      },
      highlight: {
        id: "h-s3-isos-acd",
        caption: { "zh-HK": "等腰 △ACD 兩底角相等 ∠ACD = ∠ADC", en: "Equal base angles ∠ACD = ∠ADC in △ACD" },
        polygons: [{ points: ["A", "C", "D"], tone: "secondary" }],
        segments: [
          { a: "A", b: "C", tone: "primary", tickCount: 2 },
          { a: "A", b: "D", tone: "primary", tickCount: 2 },
          { a: "C", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "secondary", radius: 34, label: "∠CAD", labelOffset: [4, 2] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "primary", radius: 36, label: "∠ACD", labelOffset: [0, 0] },
          { vertex: "D", arm1: "C", arm2: "A", tone: "primary", radius: 30, label: "∠ADC", labelOffset: [-2, -2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "C", arm2: "D", radius: 34, offset: [12, -4] },
            to: { kind: "angle", vertex: "D", arm1: "C", arm2: "A", radius: 30, offset: [-12, -4] },
            tone: "secondary",
            dashed: true,
            curve: -52,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等腰三角形底角",
          en: "base ∠s, isos. △",
        },
        tone: "secondary",
      },
    },
    {
      id: "s4-st-line-close",
      phase: "setup",
      subtitle: {
        "zh-HK": "點 $D$ 在直線 $AE$ 上，$\\angle ADC$ 緊鄰已知的 $124^{\\circ}$——倒推路線全通，進下半場順推！",
        en: "Since $D$ lies on straight line $AE$, $\\angle ADC$ sits right beside the given $124^{\\circ}$ — backwards route closed!",
      },
      formula: {
        "zh-HK": "$\\angle ADC \\Longleftarrow \\angle CDE = 124^{\\circ} \\quad (A,D,E\\text{ 共線})$",
        en: "$\\angle ADC \\Longleftarrow \\angle CDE = 124^{\\circ} \\quad (A,D,E\\text{ collinear})$",
      },
      highlight: {
        id: "h-s4-st-line-close",
        caption: { "zh-HK": "直線 AE 上的鄰角連通 124°", en: "Adjacent angles on line AE connect to 124°" },
        segments: [
          { a: "A", b: "E", tone: "primary" },
          { a: "C", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "D", arm1: "C", arm2: "A", tone: "secondary", radius: 30, label: "∠ADC", labelOffset: [-2, -2] },
          { vertex: "D", arm1: "C", arm2: "E", tone: "primary", radius: 23, label: "124°", labelOffset: [4, -7] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "C", arm2: "A", radius: 30, offset: [2, -10] },
            to: { kind: "angle", vertex: "D", arm1: "C", arm2: "E", radius: 23, offset: [-2, -10] },
            tone: "secondary",
            dashed: true,
            curve: -40,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "直線上的鄰角",
          en: "adj. ∠s on st. line",
        },
        tone: "primary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-adc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：$A, D, E$ 共線，由直線上的鄰角算出 $\\triangle ACD$ 的底角 $\\angle ADC$。",
        en: "Step 1: Since $A, D, E$ are collinear, adjacent angles on a straight line give base angle $\\angle ADC$.",
      },
      formula: {
        "zh-HK": "$\\angle ADC = 180^{\\circ} - 124^{\\circ} = 56^{\\circ}$",
        en: "$\\angle ADC = 180^{\\circ} - 124^{\\circ} = 56^{\\circ}$",
      },
      highlight: {
        id: "h-f1-adc",
        caption: { "zh-HK": "直線上的鄰角得 ∠ADC = 56°", en: "Adjacent angles on line AE give ∠ADC = 56°" },
        segments: [
          { a: "A", b: "E", tone: "derived" },
          { a: "C", b: "D", tone: "derived" },
        ],
        angles: [
          { vertex: "D", arm1: "C", arm2: "E", tone: "primary", radius: 23, label: "124°", labelOffset: [4, -7] },
          { vertex: "D", arm1: "C", arm2: "A", tone: "derived", radius: 30, label: "56°", labelOffset: [-2, -2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "C", arm2: "E", radius: 23, offset: [-2, -10] },
            to: { kind: "angle", vertex: "D", arm1: "C", arm2: "A", radius: 30, offset: [2, -10] },
            tone: "derived",
            curve: 40,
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
          { vertex: "D", arm1: "C", arm2: "A", tone: "derived", radius: 30, label: "56°", labelOffset: [-2, -2] },
        ],
      },
    },
    {
      id: "f2-acd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：在等腰 $\\triangle ACD$ 中（$AC = AD$），把 $56^{\\circ}$ 傳給另一隻底角 $\\angle ACD$。",
        en: "Step 2: In isosceles $\\triangle ACD$ ($AC = AD$), copy $56^{\\circ}$ to the other base angle $\\angle ACD$.",
      },
      formula: {
        "zh-HK": "$AC = AD \\Longrightarrow \\angle ACD = \\angle ADC = 56^{\\circ}$",
        en: "$AC = AD \\Longrightarrow \\angle ACD = \\angle ADC = 56^{\\circ}$",
      },
      highlight: {
        id: "h-f2-acd",
        caption: { "zh-HK": "等腰 △ACD 底角 ∠ACD = 56°", en: "Base angle of isosceles △ACD: ∠ACD = 56°" },
        polygons: [{ points: ["A", "C", "D"], tone: "secondary" }],
        segments: [
          { a: "A", b: "C", tone: "derived", tickCount: 2 },
          { a: "A", b: "D", tone: "derived", tickCount: 2 },
        ],
        angles: [
          { vertex: "D", arm1: "C", arm2: "A", tone: "secondary", radius: 30, label: "56°", labelOffset: [-2, -2] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 36, label: "56°", labelOffset: [0, 0] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "C", arm2: "A", radius: 30, offset: [-8, -8] },
            to: { kind: "angle", vertex: "C", arm1: "A", arm2: "D", radius: 36, offset: [4, 12] },
            tone: "derived",
            curve: -42,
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
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 36, label: "56°", labelOffset: [0, 0] },
        ],
      },
    },
    {
      id: "f3-cad",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在 $\\triangle ACD$ 內用三角形內角和，算出頂角 $\\angle CAD$。",
        en: "Step 3: Use the angle sum of $\\triangle ACD$ to find apex angle $\\angle CAD$.",
      },
      formula: {
        "zh-HK": "$\\angle CAD = 180^{\\circ} - 56^{\\circ} - 56^{\\circ} = 68^{\\circ}$",
        en: "$\\angle CAD = 180^{\\circ} - 56^{\\circ} - 56^{\\circ} = 68^{\\circ}$",
      },
      highlight: {
        id: "h-f3-cad",
        caption: { "zh-HK": "△ACD 內角和得 ∠CAD = 68°", en: "Angle sum of △ACD gives ∠CAD = 68°" },
        polygons: [{ points: ["A", "C", "D"], tone: "derived" }],
        angles: [
          { vertex: "D", arm1: "C", arm2: "A", tone: "secondary", radius: 30, label: "56°", labelOffset: [-2, -2] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "secondary", radius: 36, label: "56°", labelOffset: [0, 0] },
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", radius: 34, label: "68°", labelOffset: [4, 2] },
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
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", radius: 34, label: "68°", labelOffset: [4, 2] },
        ],
      },
    },
    {
      id: "f4-acb",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：由 $AE // BC$ 的內錯角（雙弧），把 $68^{\\circ}$ 沿截線 $AC$ 送入 $\\triangle ABC$ 的 $\\angle ACB$！",
        en: "Step 4: Alternate angles ($AE // BC$, double arcs) carry $68^{\\circ}$ along transversal $AC$ into $\\angle ACB$!",
      },
      formula: {
        "zh-HK": "$\\angle ACB = \\angle CAD = 68^{\\circ}$",
        en: "$\\angle ACB = \\angle CAD = 68^{\\circ}$",
      },
      highlight: {
        id: "h-f4-acb",
        caption: { "zh-HK": "內錯角傳遞 68° 至 ∠ACB", en: "Alternate angles transfer 68° to ∠ACB" },
        segments: [
          { a: "B", b: "C", tone: "derived", parallelCount: 1 },
          { a: "A", b: "E", tone: "derived", parallelCount: 1 },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "secondary", radius: 34, doubleArc: true, label: "68°", labelOffset: [4, 2] },
          { vertex: "C", arm1: "B", arm2: "A", tone: "derived", radius: 32, doubleArc: true, label: "68°", labelOffset: [-4, 2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "C", arm2: "D", radius: 34, offset: [8, -4] },
            to: { kind: "angle", vertex: "C", arm1: "B", arm2: "A", radius: 32, offset: [-4, 8] },
            tone: "derived",
            curve: 44,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "內錯角, AE // BC",
          en: "alt. ∠s, AE // BC",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "C", arm1: "B", arm2: "A", tone: "derived", radius: 32, doubleArc: true, label: "68°", labelOffset: [-4, 2] },
        ],
      },
    },
    {
      id: "f5-bac",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：在等腰 $\\triangle ABC$ 中（$AB = BC$），把 $68^{\\circ}$ 傳給另一隻底角 $\\angle BAC$。",
        en: "Step 5: In isosceles $\\triangle ABC$ ($AB = BC$), copy $68^{\\circ}$ to the other base angle $\\angle BAC$.",
      },
      formula: {
        "zh-HK": "$AB = BC \\Longrightarrow \\angle BAC = \\angle ACB = 68^{\\circ}$",
        en: "$AB = BC \\Longrightarrow \\angle BAC = \\angle ACB = 68^{\\circ}$",
      },
      highlight: {
        id: "h-f5-bac",
        caption: { "zh-HK": "等腰 △ABC 底角 ∠BAC = 68°", en: "Base angle of isosceles △ABC: ∠BAC = 68°" },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "derived", tickCount: 1 },
          { a: "B", b: "C", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "A", tone: "secondary", radius: 32, label: "68°", labelOffset: [-4, 2] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 32, label: "68°", labelOffset: [-2, -4] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "B", arm2: "A", radius: 32, offset: [-12, 6] },
            to: { kind: "angle", vertex: "A", arm1: "B", arm2: "C", radius: 32, offset: [-4, -10] },
            tone: "derived",
            curve: 46,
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
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 32, label: "68°", labelOffset: [-2, -4] },
        ],
      },
    },
    {
      id: "f6-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 6 步：最後在 $\\triangle ABC$ 內用三角形內角和，算出目標角 $\\angle ABC$！（選 A）",
        en: "Step 6: Apply the angle sum of $\\triangle ABC$ to finish target angle $\\angle ABC$! (Ans: A)",
      },
      formula: {
        "zh-HK": "$\\angle ABC = 180^{\\circ} - 68^{\\circ} - 68^{\\circ} = 44^{\\circ}$",
        en: "$\\angle ABC = 180^{\\circ} - 68^{\\circ} - 68^{\\circ} = 44^{\\circ}$",
      },
      highlight: {
        id: "h-f6-final",
        caption: { "zh-HK": "得出所求角 ∠ABC = 44°", en: "Final answer ∠ABC = 44°" },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 32, label: "68°", labelOffset: [-2, -4] },
          { vertex: "C", arm1: "B", arm2: "A", tone: "secondary", radius: 32, label: "68°", labelOffset: [-4, 2] },
          { vertex: "B", arm1: "A", arm2: "C", tone: "target", radius: 34, label: "44°", labelOffset: [0, 0] },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "D", arm1: "C", arm2: "A" },
        { kind: "angle", vertex: "C", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "A", arm1: "C", arm2: "D" },
      ],
      persistOverlay: {
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "target", radius: 34, label: "44°", labelOffset: [0, 0] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "平行橋接", en: "Parallel Link" },
      text: {
        "zh-HK": "以 $AE // BC$ 的內錯角（$\\angle ACB = \\angle CAD$）打通兩個等腰三角形 $\\triangle ABC$ 與 $\\triangle ACD$",
        en: "Bridge isosceles $\\triangle ABC$ and $\\triangle ACD$ via alternate angles $\\angle ACB = \\angle CAD$ ($AE // BC$)",
      },
    },
    {
      badge: { zh: "起點切入", en: "Entry Angle" },
      text: {
        "zh-HK": "從直線 $AE$ 上的鄰角 $\\angle CDE = 124^{\\circ}$ 切入，先解 $\\triangle ACD$ 再順推 $\\triangle ABC$",
        en: "Start from $\\angle CDE = 124^{\\circ}$ on straight line $AE$, solve $\\triangle ACD$, then propagate into $\\triangle ABC$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "遇「雙等腰三角形＋一組平行線」：先從已知外角用鄰補角切入第一個等腰三角形，再用平行線內錯角把頂角搬入第二個等腰三角形，全程一步一角直出答案！",
    en: "With two isosceles triangles linked by parallel lines, enter the first triangle via the straight-line exterior angle, transfer its apex via alternate angles, and finish the second triangle cleanly.",
  },
};
