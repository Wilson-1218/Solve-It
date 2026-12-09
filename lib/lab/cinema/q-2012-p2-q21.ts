import type { LabPrototype } from "../types.ts";

export const Q_2012_P2_Q21: LabPrototype = {
  id: "dse-2012-p2-q21",
  questionId: "dse-2012-p2-q21",
  wave: 10,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形面積 · 倒推拆塊",
    en: "Circle Area · Backwards Split",
  },
  title: {
    "zh-HK": "2012 P2 Q21 · 圓形面積 · 直徑與弦",
    en: "2012 P2 Q21 · Circle Area · Diameter & Chord",
  },
  topicTag: {
    "zh-HK": "cp-11 圓的基本性質",
    en: "cp-11 Basic Properties of Circles",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: {
        "zh-HK": "$AB$ 是圓 $ABCD$ 的直徑",
        en: "$AB$ is a diameter of the circle $ABCD$",
      },
      givenId: "g-diameter",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$AB = 12\\,\\mathrm{cm}$",
        en: "$AB = 12\\,\\mathrm{cm}$",
      },
      givenId: "g-ab",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$CD = 6\\,\\mathrm{cm}$",
        en: "$CD = 6\\,\\mathrm{cm}$",
      },
      givenId: "g-cd",
    },
    {
      text: { "zh-HK": "，則", en: ", then " },
    },
    {
      text: {
        "zh-HK": "陰影區域的面積",
        en: "the area of the shaded region",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "是", en: " is" },
    },
  ],
  givenHighlights: {
    "g-diameter": {
      id: "g-diameter",
      caption: {
        "zh-HK": "AB 是圓 ABCD 的直徑",
        en: "AB is a diameter of circle ABCD",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      segments: [
        {
          a: "A",
          b: "B",
          tone: "primary",
          label: { "zh-HK": "直徑", en: "Diameter" },
          labelOffset: [-10, -24],
        },
      ],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
      ],
    },
    "g-ab": {
      id: "g-ab",
      caption: {
        "zh-HK": "題幹已知直徑 AB = 12 cm",
        en: "Given diameter AB = 12 cm",
      },
      segments: [
        {
          a: "A",
          b: "B",
          tone: "primary",
          label: "12 cm",
          labelOffset: [-10, -24],
        },
      ],
    },
    "g-cd": {
      id: "g-cd",
      caption: {
        "zh-HK": "題幹已知弦 CD = 6 cm",
        en: "Given chord CD = 6 cm",
      },
      segments: [
        {
          a: "C",
          b: "D",
          tone: "primary",
          label: "6 cm",
          labelOffset: [16, 38],
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-shaded",
    caption: {
      "zh-HK": "所求陰影區域的面積",
      en: "Target area of the shaded region",
    },
    sectors: [
      {
        kind: "sector",
        centerId: "O",
        from: "D",
        to: "A",
        tone: "target",
        strokeHidden: true,
      },
      {
        kind: "sector",
        centerId: "O",
        from: "B",
        to: "C",
        tone: "target",
        strokeHidden: true,
      },
    ],
    polygons: [
      {
        points: ["O", "C", "D"],
        tone: "target",
        strokeHidden: true,
      },
    ],
    segments: [
      { a: "A", b: "B", tone: "target" },
      { a: "C", b: "D", tone: "target" },
    ],
    circleArcs: [
      { centerId: "O", from: "D", to: "A", tone: "target" },
      { centerId: "O", from: "B", to: "C", tone: "target" },
    ],
  },
  targetLabel: {
    "zh-HK": "陰影區域的面積",
    en: "Area of the shaded region",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推拆塊", en: "① Plan & Split" },
    solve: { "zh-HK": "② 順推求面積", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Backwards Plan & Split (ZERO derived tone, ZERO computed numbers!) ──
    {
      id: "s1-target",
      phase: "setup",
      subtitle: {
        "zh-HK": "陰影區由圓弧與弦圍成；已知直徑 $AB = 12\\,\\mathrm{cm}$ 與弦 $CD = 6\\,\\mathrm{cm}$。",
        en: "The shaded region is bounded by arcs and chords, with $AB = 12\\,\\mathrm{cm}$ and $CD = 6\\,\\mathrm{cm}$.",
      },
      formula: {
        "zh-HK": "目標：陰影面積（怎樣拆塊計算？）",
        en: "Goal: Shaded area (how to split it?)",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "鎖定陰影區域與已知邊長",
          en: "Lock target shaded region and given lengths",
        },
        sectors: [
          {
            kind: "sector",
            centerId: "O",
            from: "D",
            to: "A",
            tone: "target",
            strokeHidden: true,
          },
          {
            kind: "sector",
            centerId: "O",
            from: "B",
            to: "C",
            tone: "target",
            strokeHidden: true,
          },
        ],
        polygons: [
          {
            points: ["O", "C", "D"],
            tone: "target",
            strokeHidden: true,
          },
        ],
        segments: [
          {
            a: "A",
            b: "B",
            tone: "primary",
            label: "12 cm",
            labelOffset: [-10, -24],
          },
          {
            a: "C",
            b: "D",
            tone: "primary",
            label: "6 cm",
            labelOffset: [16, 38],
          },
        ],
        circleArcs: [
          { centerId: "O", from: "D", to: "A", tone: "target" },
          { centerId: "O", from: "B", to: "C", tone: "target" },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定陰影區域", en: "Target shaded region" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          {
            a: "C",
            b: "D",
            tone: "primary",
            strokeHidden: true,
            label: "6 cm",
            labelOffset: [16, 38],
          },
        ],
      },
      checkpoint: {
        id: "cp-2012-q21-split",
        prompt: {
          "zh-HK": "由直徑中點 $O$ 出發，連哪組線能把陰影拆成扇形與三角形？",
          en: "From midpoint $O$ of $AB$, which lines split the region into sectors and a $\\triangle$?",
        },
        options: [
          {
            id: "opt-ac-bd",
            label: { "zh-HK": "連弦 $AC$ 與 $BD$", en: "Join chords $AC$ and $BD$" },
            correct: false,
            hint: {
              "zh-HK": "連弦會留下弓形，試由圓心 $O$ 連半徑！",
              en: "Chords leave curved segments — draw radii from $O$!",
            },
          },
          {
            id: "opt-oc-od",
            label: { "zh-HK": "連半徑 $OC$ 與 $OD$", en: "Join radii $OC$ and $OD$" },
            correct: true,
            hint: {
              "zh-HK": "答對！$OC, OD$ 把陰影拆成兩塊扇形與 $\\triangle OCD$！",
              en: "Right! $OC, OD$ split the shaded region into two sectors and $\\triangle OCD$!",
            },
          },
          {
            id: "opt-perp-cd",
            label: { "zh-HK": "只作 $O$ 至 $CD$ 的垂線", en: "Draw only the perpendicular to $CD$" },
            correct: false,
            hint: {
              "zh-HK": "單作垂線未能界出扇形，應連 $O$ 至 $C, D$！",
              en: "A perpendicular forms no sectors — join $O$ to $C$ and $D$!",
            },
          },
        ],
      },
    },
    {
      id: "s2-join-radii",
      phase: "setup",
      subtitle: {
        "zh-HK": "標出直徑 $AB$ 的中點作圓心 $O$，連半徑 $OC$ 與 $OD$；同圓四條半徑 $OA = OB = OC = OD$ 全相等。",
        en: "Mark midpoint $O$ of diameter $AB$ as the centre and join radii $OC, OD$; all four radii $OA = OB = OC = OD$ are equal.",
      },
      formula: {
        "zh-HK": "$OA = OB = OC = OD = r$",
        en: "$OA = OB = OC = OD = r$",
      },
      unlockAuxOps: [
        { op: "addLabel", pointId: "O", text: "O", ox: -7, oy: -15 },
        { op: "addSegment", a: "O", b: "C", dashed: true, stroke: "#059669" },
        { op: "addSegment", a: "O", b: "D", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-join-radii",
        caption: {
          "zh-HK": "標圓心 O 並連半徑 OC、OD",
          en: "Mark centre O and join radii OC, OD",
        },
        points: [{ id: "O", tone: "auxiliary" }],
        segments: [
          { a: "O", b: "A", tone: "primary", tickCount: 1 },
          { a: "O", b: "B", tone: "primary", tickCount: 1 },
          { a: "O", b: "C", tone: "auxiliary", dashed: true, tickCount: 1 },
          { a: "O", b: "D", tone: "auxiliary", dashed: true, tickCount: 1 },
        ],
      },
      callout: {
        theorem: {
          zh: "同圓半徑相等",
          en: "radii",
        },
        tone: "auxiliary",
      },
      persistOverlay: {
        points: [{ id: "O", tone: "auxiliary" }],
        segments: [
          { a: "O", b: "C", tone: "auxiliary", strokeHidden: true, tickCount: 1 },
          { a: "O", b: "D", tone: "auxiliary", strokeHidden: true, tickCount: 1 },
        ],
      },
    },
    {
      id: "s3-split-plan",
      phase: "setup",
      subtitle: {
        "zh-HK": "陰影區剛好拆成「兩側扇形 $OAD$、$OBC$」加上「$\\triangle OCD$」；先找半徑 $r$ 與 $\\angle COD$，再相加即完！",
        en: "The shaded region splits into side sectors $OAD, OBC$ plus $\\triangle OCD$ — find radius $r$ and $\\angle COD$, then sum all parts!",
      },
      formula: {
        "zh-HK": "陰影面積 $= \\text{扇形 } OAD + \\text{扇形 } OBC + \\triangle OCD$",
        en: "$\\mathrm{Shaded\\ Area} = \\mathrm{Sector}\\; OAD + \\mathrm{Sector}\\; OBC + \\triangle OCD$",
      },
      highlight: {
        id: "h-s3-split-plan",
        caption: {
          "zh-HK": "陰影拆成兩側扇形加 △OCD",
          en: "Split shaded area into two sectors plus △OCD",
        },
        sectors: [
          {
            kind: "sector",
            centerId: "O",
            from: "D",
            to: "A",
            tone: "secondary",
            label: { "zh-HK": "扇形 OAD", en: "Sector OAD" },
            labelOffset: [-14, 4],
          },
          {
            kind: "sector",
            centerId: "O",
            from: "B",
            to: "C",
            tone: "secondary",
            label: { "zh-HK": "扇形 OBC", en: "Sector OBC" },
            labelOffset: [8, -10],
          },
        ],
        polygons: [
          {
            points: ["O", "C", "D"],
            tone: "primary",
            label: "△OCD",
            labelOffset: [4, 14],
          },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "C",
            arm2: "D",
            tone: "secondary",
            radius: 34,
            label: "?",
            labelOffset: [0, 0],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "拆成兩扇形加三角形", en: "Split into 2 sectors + △" },
        tone: "secondary",
      },
    },

    // ── Part 2: Forward Calculation (1 atomic theorem/step per frame!) ──
    {
      id: "f1-radius",
      phase: "solve",
      subtitle: {
        "zh-HK": "由直徑 $AB = 12\\,\\mathrm{cm}$ 除以 $2$，得半徑 $r = OA = OB = OC = OD = 6\\,\\mathrm{cm}$。",
        en: "Halving diameter $AB = 12\\,\\mathrm{cm}$ gives radius $r = OA = OB = OC = OD = 6\\,\\mathrm{cm}$.",
      },
      formula: {
        "zh-HK": "$r = OC = OD = \\dfrac{AB}{2} = \\dfrac{12}{2} = 6\\,\\mathrm{cm}$",
        en: "$r = OC = OD = \\dfrac{AB}{2} = \\dfrac{12}{2} = 6\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f1-radius",
        caption: {
          "zh-HK": "直徑 12 cm 得半徑 OC = OD = 6 cm",
          en: "Diameter 12 cm gives radii OC = OD = 6 cm",
        },
        points: [{ id: "O", tone: "primary" }],
        segments: [
          {
            a: "A",
            b: "B",
            tone: "primary",
            label: { "zh-HK": "直徑 AB = 12 cm", en: "Diameter AB = 12 cm" },
            labelOffset: [-22, -74],
          },
          {
            a: "O",
            b: "C",
            tone: "derived",
            tickCount: 1,
            label: "6 cm",
            labelOffset: [28, -12],
          },
          {
            a: "O",
            b: "D",
            tone: "derived",
            tickCount: 1,
            label: "6 cm",
            labelOffset: [-32, 34],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "同圓半徑相等",
          en: "radii",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          {
            a: "O",
            b: "C",
            tone: "derived",
            strokeHidden: true,
            label: "6 cm",
            labelOffset: [28, -12],
          },
          {
            a: "O",
            b: "D",
            tone: "derived",
            strokeHidden: true,
            label: "6 cm",
            labelOffset: [-32, 34],
          },
        ],
      },
    },
    {
      id: "f2-equilateral-ocd",
      phase: "solve",
      subtitle: {
        "zh-HK": "在 $\\triangle OCD$ 中，三邊 $OC = OD = CD = 6\\,\\mathrm{cm}$ 全等，故它是等邊三角形，得 $\\angle COD = 60^{\\circ}$！",
        en: "In $\\triangle OCD$, all three sides equal $6\\,\\mathrm{cm}$ ($OC = OD = CD$), so it is equilateral and $\\angle COD = 60^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$OC = OD = CD = 6\\,\\mathrm{cm} \\Longrightarrow \\triangle OCD\\text{ 等邊} \\Longrightarrow \\angle COD = 60^{\\circ}$",
        en: "$OC = OD = CD = 6\\,\\mathrm{cm} \\Longrightarrow \\triangle OCD\\text{ is equilateral} \\Longrightarrow \\angle COD = 60^{\\circ}$",
      },
      highlight: {
        id: "h-f2-equilateral-ocd",
        caption: {
          "zh-HK": "等邊 △OCD 得圓心角 ∠COD = 60°",
          en: "Equilateral △OCD gives central angle ∠COD = 60°",
        },
        polygons: [{ points: ["O", "C", "D"], tone: "derived" }],
        segments: [
          { a: "O", b: "C", tone: "derived", tickCount: 1 },
          { a: "O", b: "D", tone: "derived", tickCount: 1 },
          { a: "C", b: "D", tone: "primary", tickCount: 1 },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "C",
            arm2: "D",
            tone: "derived",
            radius: 34,
            label: "60°",
            labelOffset: [0, 0],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等邊三角形性質",
          en: "prop. of equil. △",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "C", b: "D", tone: "primary", strokeHidden: true, tickCount: 1 },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "C",
            arm2: "D",
            tone: "derived",
            radius: 34,
            label: "60°",
            labelOffset: [0, 0],
          },
        ],
      },
    },
    {
      id: "f3-side-angles",
      phase: "solve",
      subtitle: {
        "zh-HK": "直徑 $AOB$ 成一直線，扣去中間 $\\angle COD = 60^{\\circ}$，兩側扇形的圓心角合計 $\\angle AOD + \\angle BOC = 120^{\\circ}$！",
        en: "Along straight diameter $AOB$, removing $\\angle COD = 60^{\\circ}$ leaves combined side central angles $\\angle AOD + \\angle BOC = 120^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle AOD + \\angle BOC = 180^{\\circ} - 60^{\\circ} = 120^{\\circ}$",
        en: "$\\angle AOD + \\angle BOC = 180^{\\circ} - 60^{\\circ} = 120^{\\circ}$",
      },
      highlight: {
        id: "h-f3-side-angles",
        caption: {
          "zh-HK": "直線上鄰角得 ∠AOD + ∠BOC = 120°",
          en: "Adjacent angles on straight line AB give ∠AOD + ∠BOC = 120°",
        },
        segments: [
          { a: "O", b: "A", tone: "primary" },
          { a: "O", b: "B", tone: "primary" },
          { a: "O", b: "C", tone: "derived" },
          { a: "O", b: "D", tone: "derived" },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 34,
            label: "60°",
            labelOffset: [0, 0],
          },
          {
            vertex: "O",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 36,
            doubleArc: true,
          },
          {
            vertex: "O",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 36,
            doubleArc: true,
          },
        ],
        sectors: [
          {
            kind: "sector",
            centerId: "O",
            from: "C",
            to: "D",
            tone: "derived",
            fillHidden: true,
            strokeHidden: true,
            label: "∠AOD + ∠BOC = 120°",
            labelOffset: [-68, -206],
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
    },
    {
      id: "f4-sectors-area",
      phase: "solve",
      subtitle: {
        "zh-HK": "兩側扇形半徑同為 $6\\,\\mathrm{cm}$、圓心角合計 $120^{\\circ}$，拼起來剛好佔整圓的 $\\frac{1}{3}$，總面積為 $12\\pi\\,\\mathrm{cm}^{2}$！",
        en: "Both side sectors share radius $6\\,\\mathrm{cm}$ and sum to $120^{\\circ}$, forming $\\frac{1}{3}$ of the circle with combined area $12\\pi\\,\\mathrm{cm}^{2}$!",
      },
      formula: {
        "zh-HK": "$\\text{兩側扇形面積} = \\pi(6)^{2} \\times \\dfrac{120^{\\circ}}{360^{\\circ}} = 12\\pi\\,\\mathrm{cm}^{2}$",
        en: "$\\mathrm{Two\\ sectors} = \\pi(6)^{2} \\times \\dfrac{120^{\\circ}}{360^{\\circ}} = 12\\pi\\,\\mathrm{cm}^{2}$",
      },
      highlight: {
        id: "h-f4-sectors-area",
        caption: {
          "zh-HK": "兩側扇形合計面積 = 12π cm²",
          en: "Combined area of both side sectors = 12π cm²",
        },
        sectors: [
          {
            kind: "sector",
            centerId: "O",
            from: "D",
            to: "A",
            tone: "derived",
          },
          {
            kind: "sector",
            centerId: "O",
            from: "B",
            to: "C",
            tone: "derived",
          },
          {
            kind: "sector",
            centerId: "O",
            from: "C",
            to: "D",
            tone: "derived",
            fillHidden: true,
            strokeHidden: true,
            label: { "zh-HK": "兩扇形合計 = 12π cm²", en: "Two sectors = 12π cm²" },
            labelOffset: [-68, -206],
          },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "A",
            arm2: "D",
            tone: "primary",
            radius: 36,
            doubleArc: true,
          },
          {
            vertex: "O",
            arm1: "B",
            arm2: "C",
            tone: "primary",
            radius: 36,
            doubleArc: true,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "扇形面積公式",
          en: "Area of sector",
        },
        tone: "derived",
      },
      persistOverlay: {
        sectors: [
          {
            kind: "sector",
            centerId: "O",
            from: "D",
            to: "A",
            tone: "derived",
            strokeHidden: true,
          },
          {
            kind: "sector",
            centerId: "O",
            from: "B",
            to: "C",
            tone: "derived",
            strokeHidden: true,
          },
          {
            kind: "sector",
            centerId: "O",
            from: "C",
            to: "D",
            tone: "derived",
            fillHidden: true,
            strokeHidden: true,
            label: { "zh-HK": "兩扇形 = 12π cm²", en: "2 sectors = 12π cm²" },
            labelOffset: [-68, -206],
          },
        ],
        circleArcs: [
          { centerId: "O", from: "D", to: "A", tone: "derived" },
          { centerId: "O", from: "B", to: "C", tone: "derived" },
        ],
      },
    },
    {
      id: "f5-triangle-area",
      phase: "solve",
      subtitle: {
        "zh-HK": "再計中間等邊 $\\triangle OCD$ 的面積：兩邊 $OC = OD = 6\\,\\mathrm{cm}$、夾角 $60^{\\circ}$，面積為 $9\\sqrt{3}\\,\\mathrm{cm}^{2}$！",
        en: "Next compute equilateral $\\triangle OCD$: two sides $OC = OD = 6\\,\\mathrm{cm}$ with included angle $60^{\\circ}$ give area $9\\sqrt{3}\\,\\mathrm{cm}^{2}$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle OCD) = \\dfrac{1}{2}(6)(6)\\sin 60^{\\circ} = 9\\sqrt{3}\\,\\mathrm{cm}^{2}$",
        en: "$\\mathrm{Area}(\\triangle OCD) = \\dfrac{1}{2}(6)(6)\\sin 60^{\\circ} = 9\\sqrt{3}\\,\\mathrm{cm}^{2}$",
      },
      highlight: {
        id: "h-f5-triangle-area",
        caption: {
          "zh-HK": "等邊 △OCD 面積 = 9√3 cm²",
          en: "Area of equilateral △OCD = 9√3 cm²",
        },
        polygons: [
          {
            points: ["O", "C", "D"],
            tone: "derived",
            label: "9√3 cm²",
            labelOffset: [4, 14],
          },
        ],
        segments: [
          { a: "O", b: "C", tone: "primary" },
          { a: "O", b: "D", tone: "primary" },
          { a: "C", b: "D", tone: "primary" },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 34,
            label: "60°",
            labelOffset: [0, 0],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形面積公式",
          en: "Area of △ = ½ab sin C",
        },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          {
            points: ["O", "C", "D"],
            tone: "derived",
            label: "9√3 cm²",
            labelOffset: [4, 14],
          },
        ],
      },
    },
    {
      id: "f6-final-sum",
      phase: "solve",
      subtitle: {
        "zh-HK": "把兩側扇形 $12\\pi$ 與等邊 $\\triangle OCD$ 面積 $9\\sqrt{3}$ 相加，即得陰影區域總面積 $(12\\pi + 9\\sqrt{3})\\,\\mathrm{cm}^{2}$，答案選 D！",
        en: "Adding the two side sectors ($12\\pi$) and equilateral $\\triangle OCD$ ($9\\sqrt{3}$) gives total shaded area $(12\\pi + 9\\sqrt{3})\\,\\mathrm{cm}^{2}$ — Choice D!",
      },
      formula: {
        "zh-HK": "$\\text{陰影面積} = (12\\pi + 9\\sqrt{3})\\,\\mathrm{cm}^{2}\\quad\\text{（選 D）}$",
        en: "$\\mathrm{Shaded\\ Area} = (12\\pi + 9\\sqrt{3})\\,\\mathrm{cm}^{2}\\quad(\\text{Ans: D})$",
      },
      highlight: {
        id: "h-f6-final-sum",
        caption: {
          "zh-HK": "陰影區域面積 = (12π + 9√3) cm²（選 D）",
          en: "Shaded area = (12π + 9√3) cm² (Ans: D)",
        },
        sectors: [
          {
            kind: "sector",
            centerId: "O",
            from: "D",
            to: "A",
            tone: "target",
            strokeHidden: true,
          },
          {
            kind: "sector",
            centerId: "O",
            from: "B",
            to: "C",
            tone: "target",
            strokeHidden: true,
          },
          {
            kind: "sector",
            centerId: "O",
            from: "C",
            to: "D",
            tone: "target",
            fillHidden: true,
            strokeHidden: true,
            label: "(12π + 9√3) cm²",
            labelOffset: [-68, -206],
          },
        ],
        polygons: [
          {
            points: ["O", "C", "D"],
            tone: "target",
            strokeHidden: true,
          },
        ],
        segments: [
          { a: "A", b: "B", tone: "target" },
          { a: "C", b: "D", tone: "target" },
        ],
        circleArcs: [
          { centerId: "O", from: "D", to: "A", tone: "target" },
          { centerId: "O", from: "B", to: "C", tone: "target" },
        ],
      },
      suppressPersistent: [
        { kind: "sector", kindMode: "sector", centerId: "O", from: "D", to: "A" },
        { kind: "sector", kindMode: "sector", centerId: "O", from: "B", to: "C" },
        { kind: "sector", kindMode: "sector", centerId: "O", from: "C", to: "D" },
        { kind: "polygon", points: ["O", "C", "D"] },
        { kind: "angle", vertex: "O", arm1: "C", arm2: "D" },
      ],
      callout: {
        custom: { "zh-HK": "總面積 = (12π + 9√3) cm²", en: "Total = (12π + 9√3) cm²" },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "連半徑", en: "Join Radii" },
      text: {
        "zh-HK": "取直徑 $AB$ 中點作圓心 $O$ 並連半徑 $OC, OD$，把陰影區直拆成「兩側扇形 $OAD$、$OBC$」加「$\\triangle OCD$」",
        en: "Take midpoint $O$ of diameter $AB$ as centre and join radii $OC, OD$ to split the shaded region into side sectors $OAD, OBC$ plus $\\triangle OCD$",
      },
    },
    {
      badge: { zh: "等邊與補角", en: "Equilateral & Line" },
      text: {
        "zh-HK": "因半徑 $r = 6\\,\\mathrm{cm} = CD$ 鎖定等邊 $\\triangle OCD$（$\\angle COD = 60^{\\circ}$），順帶由直徑 $AOB$ 得出兩側扇形圓心角總和 $120^{\\circ}$",
        en: "Radius $r = 6\\,\\mathrm{cm} = CD$ fixes equilateral $\\triangle OCD$ ($\\angle COD = 60^{\\circ}$), immediately giving combined side sector angle $120^{\\circ}$ along diameter $AOB$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓內遇到「直徑配弦的弓形陰影」，直接從圓心 $O$ 連兩條半徑到弦的端點 $C, D$：立刻看清半徑與弦長相等形成等邊 $\\triangle OCD$（$60^{\\circ}$），不用個別猜兩側扇形的角度，只需用直徑 $180^{\\circ} - 60^{\\circ} = 120^{\\circ}$ 把兩扇形合併成 $\\frac{1}{3}$ 圓（$12\\pi$），再加等邊三角形（$9\\sqrt{3}$）便秒得答案 D！",
    en: "For a shaded region bounded by a diameter and a chord, draw radii from centre $O$ to chord endpoints $C$ and $D$: matching $r = CD = 6\\,\\mathrm{cm}$ immediately reveals equilateral $\\triangle OCD$ ($60^{\\circ}$), and straight line $AOB$ combines both side sectors into $120^{\\circ} = \\frac{1}{3}$ of the circle ($12\\pi$), plus $\\triangle OCD$ ($9\\sqrt{3}$) for Choice D!",
  },
};
