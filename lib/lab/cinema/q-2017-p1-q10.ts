import type { LabPrototype } from "../types.ts";

export const Q_2017_P1_Q10: LabPrototype = {
  id: "dse-2017-p1-q10",
  questionId: "dse-2017-p1-q10",
  wave: 11,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "卷一扇形 · 倒推拆解",
    en: "Paper 1 Sector · Plan Backwards",
  },
  title: {
    "zh-HK": "2017 P1 Q10 · 圓與扇形 · 全等證明與扇形面積",
    en: "2017 P1 Q10 · Circles & Sectors · Congruence & Sector Area",
  },
  topicTag: {
    "zh-HK": "cp-11 圓的基本性質與扇形面積",
    en: "cp-11 Basic Properties of Circles & Sector Area",
  },
  stemSegments: [
    {
      text: {
        "zh-HK": "在圖中，四邊形 $OPQR$ 滿足 ",
        en: "In the figure, quad. $OPQR$ has ",
      },
    },
    {
      text: {
        "zh-HK": "$OP = OQ = OR$",
        en: "$OP = OQ = OR$",
      },
      givenId: "g-equal-radii",
    },
    {
      text: {
        "zh-HK": "，$OQ$ 與 $PR$ 相交於 $S$，且 ",
        en: ", $OQ$ and $PR$ meet at $S$, with ",
      },
    },
    {
      text: {
        "zh-HK": "$S$ 是 $PR$ 的中點",
        en: "$S$ the mid-point of $PR$",
      },
      givenId: "g-mid-s",
    },
    {
      text: { "zh-HK": "。(a) ", en: ". (a) " },
    },
    {
      text: {
        "zh-HK": "證明 $\\triangle OPS \\cong \\triangle ORS$",
        en: "Prove $\\triangle OPS \\cong \\triangle ORS$",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。(b) ", en: ". (b) " },
    },
    {
      text: {
        "zh-HK": "$O$ 是過 $P, Q, R$ 之圓的圓心",
        en: "$O$ is the centre of circle $PQR$",
      },
      givenId: "g-centre-o",
    },
    {
      text: { "zh-HK": "；若 ", en: "; if " },
    },
    {
      text: {
        "zh-HK": "$OQ = 6\\,\\mathrm{cm}$",
        en: "$OQ = 6\\,\\mathrm{cm}$",
      },
      givenId: "g-oq-len",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$\\angle PRQ = 10^{\\circ}$",
        en: "$\\angle PRQ = 10^{\\circ}$",
      },
      givenId: "g-angle-prq",
    },
    {
      text: { "zh-HK": "，求", en: ", find " },
    },
    {
      text: {
        "zh-HK": "扇形 $OPQR$ 的面積",
        en: "the area of sector $OPQR$",
      },
      isTarget: true,
    },
    {
      text: {
        "zh-HK": "（以 $\\pi$ 表示）。",
        en: " in terms of $\\pi$.",
      },
    },
  ],
  givenHighlights: {
    "g-equal-radii": {
      id: "g-equal-radii",
      caption: {
        "zh-HK": "已知三段等長：OP = OQ = OR",
        en: "Given equal lengths: OP = OQ = OR",
      },
      segments: [
        { a: "O", b: "P", tone: "primary", tickCount: 1, tickPos: 0.48 },
        { a: "O", b: "Q", tone: "primary", tickCount: 1, tickPos: 0.54 },
        { a: "O", b: "R", tone: "primary", tickCount: 1, tickPos: 0.5 },
      ],
    },
    "g-mid-s": {
      id: "g-mid-s",
      caption: {
        "zh-HK": "已知 S 是 PR 的中點（PS = RS）",
        en: "Given S is the mid-point of PR (PS = RS)",
      },
      segments: [
        { a: "P", b: "S", tone: "secondary", tickCount: 2, tickPos: 0.5 },
        { a: "R", b: "S", tone: "secondary", tickCount: 2, tickPos: 0.5 },
      ],
      points: [{ id: "S", tone: "secondary" }],
    },
    "g-centre-o": {
      id: "g-centre-o",
      caption: {
        "zh-HK": "已知 O 是經過 P、Q、R 之圓的圓心",
        en: "Given O is the centre of the circle through P, Q and R",
      },
      circleArcs: [{ centerId: "O", from: "P", to: "R", tone: "secondary" }],
      points: [
        { id: "O", tone: "secondary" },
        { id: "P", tone: "secondary" },
        { id: "Q", tone: "secondary" },
        { id: "R", tone: "secondary" },
      ],
    },
    "g-oq-len": {
      id: "g-oq-len",
      caption: {
        "zh-HK": "已知半徑 OQ = 6 cm",
        en: "Given radius OQ = 6 cm",
      },
      segments: [
        { a: "O", b: "Q", tone: "primary", label: "6 cm", labelOffset: [-6, -18] },
      ],
    },
    "g-angle-prq": {
      id: "g-angle-prq",
      caption: {
        "zh-HK": "已知圓周角 ∠PRQ = 10°",
        en: "Given inscribed angle ∠PRQ = 10°",
      },
      segments: [
        { a: "R", b: "P", tone: "primary" },
        { a: "R", b: "Q", tone: "primary" },
      ],
      angles: [
        {
          vertex: "R",
          arm1: "P",
          arm2: "Q",
          tone: "primary",
          radius: 56,
          label: "10°",
          labelOffset: [50, 92],
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-sector-opqr",
    caption: {
      "zh-HK": "(a) 證 △OPS ≅ △ORS；(b) 求扇形 OPQR 面積",
      en: "(a) Prove △OPS ≅ △ORS; (b) Find area of sector OPQR",
    },
    sectors: [
      {
        kind: "sector",
        centerId: "O",
        from: "P",
        to: "R",
        via: "Q",
        tone: "target",
        label: "?",
        labelOffset: [22, -26],
      },
    ],
    segments: [
      { a: "O", b: "P", tone: "target" },
      { a: "O", b: "R", tone: "target" },
    ],
    circleArcs: [{ centerId: "O", from: "P", to: "R", tone: "target" }],
  },
  targetLabel: {
    "zh-HK": "(a) 證全等 ｜ (b) 扇形 $OPQR$ 面積",
    en: "(a) Prove ≅ △s | (b) Area of sector $OPQR$",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推拆解", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推證明與求解", en: "② Prove & Solve" },
  },
  frames: [
    // ── Part 1: Backwards Planning (ZERO computed values, ZERO derived tone!) ──
    {
      id: "s1-part-a-plan",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "先看 (a)：要證 $\\triangle OPS \\cong \\triangle ORS$，檢查兩三角形三邊——已知 $OP = OR$、$PS = RS$，加上公共邊 $OS$，三組邊齊備！",
        en: "Start with (a): to prove $\\triangle OPS \\cong \\triangle ORS$, inspect their sides — given $OP = OR$, $PS = RS$, plus common side $OS$ give all three pairs!",
      },
      formula: {
        "zh-HK": "$OP = OR,\\; PS = RS,\\; OS = OS \\implies \\triangle OPS \\cong \\triangle ORS\\;(\\text{SSS})$",
        en: "$OP = OR,\\; PS = RS,\\; OS = OS \\implies \\triangle OPS \\cong \\triangle ORS\\;(\\mathrm{SSS})$",
      },
      highlight: {
        id: "h-s1-part-a-plan",
        caption: {
          "zh-HK": "△OPS 與 △ORS 具三組等邊：OP = OR、PS = RS 及公共邊 OS",
          en: "△OPS and △ORS share OP = OR, PS = RS, and common side OS",
        },
        polygons: [
          { points: ["O", "P", "S"], tone: "primary" },
          { points: ["O", "R", "S"], tone: "secondary" },
        ],
        segments: [
          { a: "O", b: "P", tone: "primary", tickCount: 1, tickPos: 0.48 },
          { a: "O", b: "R", tone: "primary", tickCount: 1, tickPos: 0.5 },
          { a: "P", b: "S", tone: "secondary", tickCount: 2, tickPos: 0.5 },
          { a: "R", b: "S", tone: "secondary", tickCount: 2, tickPos: 0.5 },
          {
            a: "O",
            b: "S",
            tone: "auxiliary",
            label: { "zh-HK": "公共邊", en: "Common" },
            labelOffset: [-4, -18],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定三組等邊", en: "Spot 3 matching sides" },
        tone: "primary",
      },
    },
    {
      id: "s2-sector-plan",
      phase: "setup",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "再倒推 (b)：求扇形 $OPQR$ 面積需知半徑 $r$ 與圓心角 $\\angle POR$。半徑 $OQ = 6\\,\\mathrm{cm}$ 已知，故核心目標是求出 $\\angle POR$！",
        en: "Plan (b) backwards: sector $OPQR$ needs radius $r$ and central angle $\\angle POR$. Radius $OQ = 6\\,\\mathrm{cm}$ is given, so our target is $\\angle POR$!",
      },
      formula: {
        "zh-HK": "$\\text{扇形面積} = \\pi r^{2} \\times \\dfrac{\\angle POR}{360^{\\circ}} \\quad (r = 6\\,\\mathrm{cm})$",
        en: "$\\mathrm{Sector\\ Area} = \\pi r^{2} \\times \\dfrac{\\angle POR}{360^{\\circ}} \\quad (r = 6\\,\\mathrm{cm})$",
      },
      highlight: {
        id: "h-s2-sector-plan",
        caption: {
          "zh-HK": "半徑 6 cm 已知，倒推鎖定扇形圓心角 ∠POR",
          en: "Radius 6 cm is given — work backwards to target central angle ∠POR",
        },
        sectors: [
          {
            kind: "sector",
            centerId: "O",
            from: "P",
            to: "R",
            via: "Q",
            tone: "target",
            dashed: true,
            label: "?",
            labelOffset: [22, -26],
          },
        ],
        segments: [
          { a: "O", b: "P", tone: "target" },
          { a: "O", b: "R", tone: "target" },
          { a: "O", b: "Q", tone: "primary", label: "6 cm", labelOffset: [-6, -18] },
        ],
        circleArcs: [{ centerId: "O", from: "P", to: "R", tone: "target" }],
        angles: [
          {
            vertex: "O",
            arm1: "P",
            arm2: "R",
            tone: "target",
            radius: 66,
            label: "?",
            labelOffset: [6, -2],
          },
          {
            vertex: "R",
            arm1: "P",
            arm2: "Q",
            tone: "primary",
            radius: 56,
            label: "10°",
            labelOffset: [50, 92],
          },
        ],
        arrows: [
          {
            from: {
              kind: "sector",
              centerId: "O",
              from: "P",
              to: "R",
              via: "Q",
              offset: [-14, 10],
            },
            to: {
              kind: "angle",
              vertex: "O",
              arm1: "P",
              arm2: "R",
              radius: 66,
              offset: [10, -2],
            },
            tone: "target",
            dashed: true,
            curve: 20,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定扇形圓心角", en: "Target central angle ∠POR" },
        tone: "target",
      },
    },
    {
      id: "s3-checkpoint-central",
      phase: "setup",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "$O$ 是過 $P, Q, R$ 之圓的圓心，圓周角 $\\angle PRQ = 10^{\\circ}$ 與圓心角 $\\angle POQ$ 同對弧 $PQ$，兩者有何關係？",
        en: "$O$ is the centre of circle $PQR$. Both $\\angle PRQ = 10^{\\circ}$ and $\\angle POQ$ subtend arc $PQ$ — how are they related?",
      },
      highlight: {
        id: "h-s3-checkpoint-central",
        caption: {
          "zh-HK": "比較同對弧 PQ 的圓心角 ∠POQ 與圓周角 ∠PRQ = 10°",
          en: "Relate central ∠POQ and inscribed ∠PRQ = 10° on arc PQ",
        },
        circleArcs: [{ centerId: "O", from: "P", to: "Q", tone: "secondary" }],
        segments: [
          { a: "O", b: "P", tone: "target" },
          { a: "O", b: "Q", tone: "target" },
          { a: "R", b: "P", tone: "primary" },
          { a: "R", b: "Q", tone: "primary" },
        ],
        angles: [
          {
            vertex: "R",
            arm1: "P",
            arm2: "Q",
            tone: "primary",
            radius: 56,
            label: "10°",
            labelOffset: [50, 92],
          },
          {
            vertex: "O",
            arm1: "P",
            arm2: "Q",
            tone: "target",
            radius: 46,
            label: "?",
            labelOffset: [-4, -6],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "O",
              arm1: "P",
              arm2: "Q",
              radius: 46,
              offset: [10, -2],
            },
            to: {
              kind: "angle",
              vertex: "R",
              arm1: "P",
              arm2: "Q",
              radius: 56,
              offset: [32, 92],
            },
            tone: "target",
            dashed: true,
            curve: -26,
          },
        ],
      },
      callout: {
        custom: {
          "zh-HK": "同弧圓心角與圓周角",
          en: "Same arc PQ: centre vs circumference",
        },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2017-p1-q10-central",
        prompt: {
          "zh-HK": "同對弧 $PQ$ 時，$\\angle POQ$ 與 $\\angle PRQ$ 有何關係？",
          en: "On the same arc $PQ$, how does $\\angle POQ$ compare to $\\angle PRQ$?",
        },
        options: [
          {
            id: "opt-equal",
            label: {
              "zh-HK": "$\\angle POQ$ 等於 $\\angle PRQ$",
              en: "$\\angle POQ$ equals $\\angle PRQ$",
            },
            correct: false,
            hint: {
              "zh-HK": "$O$ 是圓心而非圓周上的點，兩角並不相等。",
              en: "$O$ is the centre, not on the circumference — the angles are not equal.",
            },
          },
          {
            id: "opt-twice",
            label: {
              "zh-HK": "$\\angle POQ$ 是 $\\angle PRQ$ 的兩倍",
              en: "$\\angle POQ$ is twice $\\angle PRQ$",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！圓心角為圓周角兩倍，再配合 (a) 全等即得整個 $\\angle POR$！",
              en: "Spot on! Centre is twice circumference, then (a) doubles it to $\\angle POR$!",
            },
          },
          {
            id: "opt-half",
            label: {
              "zh-HK": "$\\angle POQ$ 是 $\\angle PRQ$ 的一半",
              en: "$\\angle POQ$ is half of $\\angle PRQ$",
            },
            correct: false,
            hint: {
              "zh-HK": "反轉了！對著同一段弧時，圓心角比圓周角更大。",
              en: "Reversed! For the same arc, the angle at the centre is larger.",
            },
          },
        ],
      },
    },

    // ── Part 2: Forward Proof & Calculation (1 theorem per frame!) ──
    {
      id: "f1-prove-congruent",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 1 步（(a)）：在 $\\triangle OPS$ 與 $\\triangle ORS$ 中，$OP = OR$（已知）、$PS = RS$（$S$ 為中點）及 $OS = OS$（公共邊），故兩三角形全等！",
        en: "Step 1 ((a)): In $\\triangle OPS$ and $\\triangle ORS$, $OP = OR$ (given), $PS = RS$ ($S$ is mid-point), and $OS = OS$ (common side), so the triangles are congruent!",
      },
      formula: {
        "zh-HK": "$OP = OR,\\; PS = RS,\\; OS = OS \\implies \\triangle OPS \\cong \\triangle ORS\\;(\\text{SSS})$",
        en: "$OP = OR,\\; PS = RS,\\; OS = OS \\implies \\triangle OPS \\cong \\triangle ORS\\;(\\mathrm{SSS})$",
      },
      highlight: {
        id: "h-f1-prove-congruent",
        caption: {
          "zh-HK": "由 SSS 證得 △OPS ≅ △ORS",
          en: "Prove △OPS ≅ △ORS by SSS",
        },
        polygons: [
          {
            points: ["O", "P", "S"],
            tone: "derived",
            label: "△OPS",
            labelOffset: [-14, -18],
          },
          {
            points: ["O", "R", "S"],
            tone: "derived",
            label: "△ORS",
            labelOffset: [-14, 18],
          },
        ],
        segments: [
          { a: "O", b: "P", tone: "primary", tickCount: 1, tickPos: 0.48 },
          { a: "O", b: "R", tone: "primary", tickCount: 1, tickPos: 0.5 },
          { a: "P", b: "S", tone: "secondary", tickCount: 2, tickPos: 0.5 },
          { a: "R", b: "S", tone: "secondary", tickCount: 2, tickPos: 0.5 },
          { a: "O", b: "S", tone: "derived" },
        ],
      },
      callout: {
        theorem: { zh: "全等三角形", en: "SSS" },
        tone: "derived",
      },
    },
    {
      id: "f2-angle-poq",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 2 步（(b)）：$O$ 為過 $P, Q, R$ 之圓的圓心，圓心角 $\\angle POQ$ 與圓周角 $\\angle PRQ = 10^{\\circ}$ 同對弧 $PQ$，故 $\\angle POQ = 2 \\times 10^{\\circ} = 20^{\\circ}$！",
        en: "Step 2 ((b)): With centre $O$, central $\\angle POQ$ and inscribed $\\angle PRQ = 10^{\\circ}$ both subtend arc $PQ$, so $\\angle POQ = 2 \\times 10^{\\circ} = 20^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle POQ = 2 \\times \\angle PRQ = 2 \\times 10^{\\circ} = 20^{\\circ}$",
        en: "$\\angle POQ = 2 \\times \\angle PRQ = 2 \\times 10^{\\circ} = 20^{\\circ}$",
      },
      highlight: {
        id: "h-f2-angle-poq",
        caption: {
          "zh-HK": "同對弧 PQ：圓心角 ∠POQ = 2 × 10° = 20°",
          en: "Subtending arc PQ: central ∠POQ = 2 × 10° = 20°",
        },
        circleArcs: [{ centerId: "O", from: "P", to: "Q", tone: "secondary" }],
        segments: [
          { a: "O", b: "P", tone: "derived" },
          { a: "O", b: "Q", tone: "derived" },
          { a: "R", b: "P", tone: "primary" },
          { a: "R", b: "Q", tone: "primary" },
        ],
        angles: [
          {
            vertex: "R",
            arm1: "P",
            arm2: "Q",
            tone: "primary",
            radius: 56,
            label: "10°",
            labelOffset: [50, 92],
          },
          {
            vertex: "O",
            arm1: "P",
            arm2: "Q",
            tone: "derived",
            radius: 46,
            label: "20°",
            labelOffset: [-4, -6],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "R",
              arm1: "P",
              arm2: "Q",
              radius: 56,
              offset: [32, 92],
            },
            to: {
              kind: "angle",
              vertex: "O",
              arm1: "P",
              arm2: "Q",
              radius: 46,
              offset: [10, -2],
            },
            tone: "derived",
            curve: 26,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓心角兩倍於圓周角",
          en: "∠ at centre twice ∠ at circumference",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "R",
            arm1: "P",
            arm2: "Q",
            tone: "primary",
            radius: 56,
            label: "10°",
            labelOffset: [50, 92],
          },
          {
            vertex: "O",
            arm1: "P",
            arm2: "Q",
            tone: "derived",
            radius: 46,
            label: "20°",
            labelOffset: [-4, -6],
          },
        ],
      },
    },
    {
      id: "f3-angle-qor",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 3 步（(b)）：由 (a) 已證 $\\triangle OPS \\cong \\triangle ORS$，全等三角形對應角相等，故 $\\angle QOR = \\angle POQ = 20^{\\circ}$！",
        en: "Step 3 ((b)): From (a), $\\triangle OPS \\cong \\triangle ORS$, so corresponding angles give $\\angle QOR = \\angle POQ = 20^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle QOR = \\angle ROS = \\angle POS = \\angle POQ = 20^{\\circ}$",
        en: "$\\angle QOR = \\angle ROS = \\angle POS = \\angle POQ = 20^{\\circ}$",
      },
      highlight: {
        id: "h-f3-angle-qor",
        caption: {
          "zh-HK": "由 △OPS ≅ △ORS 得對應角 ∠QOR = ∠POQ = 20°",
          en: "From △OPS ≅ △ORS, corresponding angle ∠QOR = ∠POQ = 20°",
        },
        polygons: [
          { points: ["O", "P", "S"], tone: "primary" },
          { points: ["O", "R", "S"], tone: "derived" },
        ],
        segments: [
          { a: "O", b: "P", tone: "primary" },
          { a: "P", b: "S", tone: "primary" },
          { a: "O", b: "S", tone: "secondary" },
          { a: "O", b: "R", tone: "derived" },
          { a: "R", b: "S", tone: "derived" },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "P",
            arm2: "Q",
            tone: "primary",
            radius: 46,
            label: "20°",
            labelOffset: [-4, -6],
          },
          {
            vertex: "O",
            arm1: "Q",
            arm2: "R",
            tone: "derived",
            radius: 46,
            label: "20°",
            labelOffset: [6, 2],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "O",
              arm1: "P",
              arm2: "Q",
              radius: 46,
              offset: [8, 2],
            },
            to: {
              kind: "angle",
              vertex: "O",
              arm1: "Q",
              arm2: "R",
              radius: 46,
              offset: [8, -2],
            },
            tone: "derived",
            curve: -18,
          },
        ],
      },
      callout: {
        theorem: { zh: "全等三角形對應角", en: "corr. ∠s, ≅ △s" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "O",
            arm1: "Q",
            arm2: "R",
            tone: "derived",
            radius: 46,
            label: "20°",
            labelOffset: [6, 2],
          },
        ],
      },
    },
    {
      id: "f4-angle-por",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 4 步（(b)）：把兩個相鄰圓心角相加，即得整個扇形 $OPQR$ 的圓心角 $\\angle POR = 20^{\\circ} + 20^{\\circ} = 40^{\\circ}$！",
        en: "Step 4 ((b)): Add the two adjacent central angles to get the full sector angle $\\angle POR = 20^{\\circ} + 20^{\\circ} = 40^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle POR = \\angle POQ + \\angle QOR = 20^{\\circ} + 20^{\\circ} = 40^{\\circ}$",
        en: "$\\angle POR = \\angle POQ + \\angle QOR = 20^{\\circ} + 20^{\\circ} = 40^{\\circ}$",
      },
      highlight: {
        id: "h-f4-angle-por",
        caption: {
          "zh-HK": "合併圓心角得 ∠POR = 20° + 20° = 40°",
          en: "Combine central angles to get ∠POR = 20° + 20° = 40°",
        },
        segments: [
          { a: "O", b: "P", tone: "derived" },
          { a: "O", b: "Q", tone: "primary" },
          { a: "O", b: "R", tone: "derived" },
        ],
        circleArcs: [{ centerId: "O", from: "P", to: "R", tone: "derived" }],
        angles: [
          {
            vertex: "O",
            arm1: "P",
            arm2: "Q",
            tone: "primary",
            radius: 42,
            label: "20°",
            labelOffset: [-6, -8],
          },
          {
            vertex: "O",
            arm1: "Q",
            arm2: "R",
            tone: "primary",
            radius: 42,
            label: "20°",
            labelOffset: [4, 4],
          },
          {
            vertex: "O",
            arm1: "P",
            arm2: "R",
            tone: "derived",
            radius: 96,
            doubleArc: true,
            label: "40°",
            labelOffset: [18, -4],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "O", arm1: "P", arm2: "Q" },
        { kind: "angle", vertex: "O", arm1: "Q", arm2: "R" },
      ],
      callout: {
        custom: { "zh-HK": "合併扇形圓心角", en: "Combine central angles" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "O",
            arm1: "P",
            arm2: "R",
            tone: "derived",
            radius: 66,
            label: "40°",
            labelOffset: [6, -2],
          },
        ],
      },
    },
    {
      id: "f5-sector-area",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 5 步（(b)）：半徑 $r = OQ = 6\\,\\mathrm{cm}$、圓心角 $\\angle POR = 40^{\\circ}$，代入扇形面積公式即得 $4\\pi\\,\\mathrm{cm}^{2}$！",
        en: "Step 5 ((b)): With radius $r = OQ = 6\\,\\mathrm{cm}$ and central angle $\\angle POR = 40^{\\circ}$, the sector area formula gives $4\\pi\\,\\mathrm{cm}^{2}$!",
      },
      formula: {
        "zh-HK": "$\\text{扇形 } OPQR \\text{ 面積} = \\pi(6)^{2} \\times \\dfrac{40^{\\circ}}{360^{\\circ}} = 36\\pi \\times \\dfrac{1}{9} = 4\\pi\\,\\mathrm{cm}^{2}$",
        en: "$\\mathrm{Area\\ of\\ sector}\\;OPQR = \\pi(6)^{2} \\times \\dfrac{40^{\\circ}}{360^{\\circ}} = 36\\pi \\times \\dfrac{1}{9} = 4\\pi\\,\\mathrm{cm}^{2}$",
      },
      highlight: {
        id: "h-f5-sector-area",
        caption: {
          "zh-HK": "扇形 OPQR 面積 = π(6)² × 40°/360° = 4π cm²",
          en: "Area of sector OPQR = π(6)² × 40°/360° = 4π cm²",
        },
        sectors: [
          {
            kind: "sector",
            centerId: "O",
            from: "P",
            to: "R",
            via: "Q",
            tone: "target",
            label: "4π cm²",
            labelOffset: [22, -26],
          },
        ],
        segments: [
          {
            a: "O",
            b: "P",
            tone: "target",
            label: "r = 6 cm",
            labelOffset: [-38, -18],
          },
          { a: "O", b: "R", tone: "target" },
        ],
        circleArcs: [{ centerId: "O", from: "P", to: "R", tone: "target" }],
        angles: [
          {
            vertex: "O",
            arm1: "P",
            arm2: "R",
            tone: "derived",
            radius: 66,
            label: "40°",
            labelOffset: [6, -2],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "R", arm1: "P", arm2: "Q" },
        { kind: "angle", vertex: "O", arm1: "P", arm2: "Q" },
        { kind: "angle", vertex: "O", arm1: "Q", arm2: "R" },
        { kind: "angle", vertex: "O", arm1: "P", arm2: "R" },
      ],
      callout: {
        theorem: { zh: "扇形面積公式", en: "Area of sector" },
        tone: "target",
      },
      persistOverlay: {
        sectors: [
          {
            kind: "sector",
            centerId: "O",
            from: "P",
            to: "R",
            via: "Q",
            tone: "target",
            label: "4π cm²",
            labelOffset: [22, -26],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "(a) 三邊全等", en: "(a) SSS Proof" },
      text: {
        "zh-HK": "$\\triangle OPS$ 與 $\\triangle ORS$ 具 $OP = OR$（已知）、$PS = RS$（中點）及公共邊 $OS = OS$，直接以 SSS 證得全等",
        en: "$\\triangle OPS$ and $\\triangle ORS$ share $OP = OR$ (given), $PS = RS$ (mid-point), and common side $OS = OS$, proving congruence by SSS",
      },
    },
    {
      badge: { zh: "(b) 鎖定圓心角", en: "(b) Central Angle" },
      text: {
        "zh-HK": "半徑 $r = OQ = 6\\,\\mathrm{cm}$ 已知，求扇形 $OPQR$ 面積只需兩步：由圓周角 $\\angle PRQ = 10^{\\circ}$ 倍增得 $\\angle POQ$，再藉全等對稱倍增得 $\\angle POR$",
        en: "With radius $r = OQ = 6\\,\\mathrm{cm}$ given, sector $OPQR$ needs two steps: double inscribed $\\angle PRQ = 10^{\\circ}$ to $\\angle POQ$, then double by congruence to $\\angle POR$",
      },
    },
  ],
  finalAnswers: [
    {
      part: "(a)",
      text: {
        "zh-HK": "$\\triangle OPS \\cong \\triangle ORS$（SSS）",
        en: "$\\triangle OPS \\cong \\triangle ORS$ (SSS)",
      },
    },
    {
      part: "(b)",
      text: {
        "zh-HK": "扇形 $OPQR$ 面積 $= 4\\pi\\,\\mathrm{cm}^2$",
        en: "Area of sector $OPQR = 4\\pi\\,\\mathrm{cm}^2$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "卷一分部題 (a) 往往就是 (b) 的關鍵橋樑！先用 SSS 證明 $\\triangle OPS \\cong \\triangle ORS$，立刻得到 $OQ$ 平分圓心角 $\\angle POR$；在圓內由圓周角轉圓心角切記「乘以 $2$」：$\\angle POQ = 2 \\times 10^{\\circ} = 20^{\\circ}$，再對稱相加得 $\\angle POR = 40^{\\circ}$，代入扇形面積公式即穩拿 $4\\pi\\,\\mathrm{cm}^2$！",
    en: "In Paper 1 multi-part questions, part (a) unlocks part (b)! Proving $\\triangle OPS \\cong \\triangle ORS$ (SSS) shows $OQ$ bisects central angle $\\angle POR$. Remember the factor of $2$ from circumference to centre: $\\angle POQ = 2 \\times 10^{\\circ} = 20^{\\circ}$, symmetry gives $\\angle POR = 40^{\\circ}$, and $\\pi(6)^2 \\times \\frac{40^{\\circ}}{360^{\\circ}} = 4\\pi\\,\\mathrm{cm}^2$!",
  },
};
