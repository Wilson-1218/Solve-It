import type { LabPrototype } from "../types.ts";

export const Q_2020_P2_Q20: LabPrototype = {
  id: "dse-2020-p2-q20",
  questionId: "dse-2020-p2-q20",
  wave: 13,
  topicIds: ["jr-19", "jr-21"],
  strategy: "backward",
  badge: {
    "zh-HK": "三角形求角 · 倒推找路",
    en: "Triangle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2020 P2 Q20 · 三角形求角 · 等邊與等腰三角形",
    en: "2020 P2 Q20 · Triangle Angles · Equilateral & Isosceles",
  },
  topicTag: {
    "zh-HK": "jr-19 / jr-21 等邊、等腰三角形與同頂角",
    en: "jr-19 / jr-21 Equilateral, Isosceles △ & Angles at a Point",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$ABC$ 是一個等邊三角形", en: "$ABC$ is an equilateral triangle" },
      givenId: "g-equil-abc",
    },
    {
      text: { "zh-HK": "，而 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$CDE$ 是等腰三角形且 $CD = CE$",
        en: "$CDE$ is an isosceles triangle with $CD = CE$",
      },
      givenId: "g-isos-cde",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$\\angle DCE = 78^{\\circ}$", en: "$\\angle DCE = 78^{\\circ}$" },
      givenId: "g-dce",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$\\angle ADC = \\angle CAD = 40^{\\circ}$",
        en: "$\\angle ADC = \\angle CAD = 40^{\\circ}$",
      },
      givenId: "g-adc-cad",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle CBE =$", en: "$\\angle CBE =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-equil-abc": {
      id: "g-equil-abc",
      caption: {
        "zh-HK": "△ABC 為等邊三角形，三邊相等且三內角相等",
        en: "△ABC is equilateral with three equal sides and equal angles",
      },
      polygons: [{ points: ["A", "B", "C"], tone: "primary" }],
      segments: [
        { a: "A", b: "B", tone: "primary", tickCount: 1 },
        { a: "B", b: "C", tone: "primary", tickCount: 1 },
        { a: "C", b: "A", tone: "primary", tickCount: 1 },
      ],
      angles: [
        { vertex: "A", arm1: "B", arm2: "C", tone: "primary", radius: 24 },
        { vertex: "B", arm1: "A", arm2: "C", tone: "primary", radius: 26 },
        { vertex: "C", arm1: "A", arm2: "B", tone: "primary", radius: 34 },
      ],
    },
    "g-isos-cde": {
      id: "g-isos-cde",
      caption: {
        "zh-HK": "△CDE 為等腰三角形且 CD = CE",
        en: "△CDE is isosceles with CD = CE",
      },
      polygons: [{ points: ["C", "D", "E"], tone: "secondary" }],
      segments: [
        { a: "C", b: "D", tone: "secondary", tickCount: 1 },
        { a: "C", b: "E", tone: "secondary", tickCount: 1 },
        { a: "D", b: "E", tone: "secondary" },
      ],
    },
    "g-dce": {
      id: "g-dce",
      caption: { "zh-HK": "題幹已知 ∠DCE = 78°", en: "Given ∠DCE = 78°" },
      segments: [
        { a: "C", b: "D", tone: "primary" },
        { a: "C", b: "E", tone: "primary" },
      ],
      angles: [
        {
          vertex: "C",
          arm1: "D",
          arm2: "E",
          tone: "primary",
          radius: 36,
          label: "78°",
          labelOffset: [4, -2],
        },
      ],
    },
    "g-adc-cad": {
      id: "g-adc-cad",
      caption: {
        "zh-HK": "題幹已知 ∠ADC = ∠CAD = 40°",
        en: "Given ∠ADC = ∠CAD = 40°",
      },
      segments: [
        { a: "A", b: "D", tone: "primary" },
        { a: "A", b: "C", tone: "primary" },
        { a: "D", b: "C", tone: "primary" },
      ],
      angles: [
        {
          vertex: "A",
          arm1: "C",
          arm2: "D",
          tone: "primary",
          radius: 36,
          label: "40°",
          labelOffset: [6, 4],
        },
        {
          vertex: "D",
          arm1: "A",
          arm2: "C",
          tone: "primary",
          radius: 36,
          label: "40°",
          labelOffset: [-6, 4],
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-cbe",
    caption: { "zh-HK": "所求目標角 ∠CBE", en: "Target angle ∠CBE" },
    segments: [
      { a: "C", b: "B", tone: "target" },
      { a: "B", b: "E", tone: "target" },
    ],
    angles: [
      {
        vertex: "B",
        arm1: "C",
        arm2: "E",
        tone: "target",
        radius: 50,
        label: "?",
        labelOffset: [6, 0],
      },
    ],
  },
  targetLabel: {
    "zh-HK": "$\\angle CBE$",
    en: "$\\angle CBE$",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求角", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (1 move / 1 theorem per frame, ZERO computed numbers!) ─
    {
      id: "s1-target",
      phase: "setup",
      subtitle: {
        "zh-HK": "目標 $\\angle CBE$ 落在 $\\triangle BCE$ 內；已知等邊 $\\triangle ABC$ 及 $CD = CE$。",
        en: "Target $\\angle CBE$ lies in $\\triangle BCE$; we are given equilateral $\\triangle ABC$ and $CD = CE$.",
      },
      highlight: {
        id: "h-s1-target",
        caption: { "zh-HK": "鎖定目標角 ∠CBE 與已知等邊", en: "Target ∠CBE and given equal sides" },
        polygons: [{ points: ["B", "C", "E"], tone: "target" }],
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 1 },
          { a: "B", b: "C", tone: "primary", tickCount: 1 },
          { a: "C", b: "A", tone: "primary", tickCount: 1 },
          { a: "C", b: "D", tone: "secondary", tickCount: 1 },
          { a: "C", b: "E", tone: "secondary", tickCount: 1 },
          { a: "D", b: "E", tone: "secondary" },
          { a: "B", b: "E", tone: "target" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "target",
            radius: 50,
            label: "∠CBE",
            labelOffset: [10, 0],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定目標角", en: "Target angle" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "C",
            arm1: "D",
            arm2: "E",
            tone: "primary",
            radius: 36,
            label: "78°",
            labelOffset: [4, -2],
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 36,
            label: "40°",
            labelOffset: [6, 4],
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "C",
            tone: "primary",
            radius: 36,
            label: "40°",
            labelOffset: [-6, 4],
          },
        ],
      },
      checkpoint: {
        id: "cp-2020-q20-isos",
        prompt: {
          "zh-HK": "動動腦：我們已有 $BC = AC$ 與 $CD = CE$，哪一步能證明 $\\triangle BCE$ 是等腰三角形？",
          en: "Think: We know $BC = AC$ and $CD = CE$. Which step proves $\\triangle BCE$ is isosceles?",
        },
        options: [
          {
            id: "opt-compare-angles",
            label: {
              "zh-HK": "比較 $\\angle DCE$ 與 $\\triangle ABC$ 的內角",
              en: "Compare $\\angle DCE$ with angles of $\\triangle ABC$",
            },
            correct: false,
            hint: {
              "zh-HK": "只比較不同三角形的內角，無法直接推出兩條邊相等。",
              en: "Comparing angles from separate triangles alone does not prove two sides equal.",
            },
          },
          {
            id: "opt-use-78",
            label: {
              "zh-HK": "利用 $\\triangle CDE$ 已知的頂角 $78^{\\circ}$",
              en: "Use the given vertex angle $78^{\\circ}$ in $\\triangle CDE$",
            },
            correct: false,
            hint: {
              "zh-HK": "$78^{\\circ}$ 留在 $\\triangle CDE$ 內部，仍未把左方和右方的等邊接通。",
              en: "$78^{\\circ}$ stays inside $\\triangle CDE$ and does not link the left and right sides.",
            },
          },
          {
            id: "opt-bridge-ac-cd",
            label: {
              "zh-HK": "由 $\\angle CAD = \\angle ADC$ 推出 $AC = CD$",
              en: "Deduce $AC = CD$ from $\\angle CAD = \\angle ADC$",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！補上 $AC = CD$ 這道橋，立即串起 $BC = AC = CD = CE$，鎖定 $\\triangle BCE$ 為等腰！",
              en: "Spot on! Bridging $AC = CD$ chains $BC = AC = CD = CE$, confirming $\\triangle BCE$ is isosceles!",
            },
          },
        ],
      },
    },
    {
      id: "s2-equal-sides",
      phase: "setup",
      subtitle: {
        "zh-HK": "在 $\\triangle ACD$ 中，兩底角同為 $40^{\\circ}$，所以 $CA = CD$，串起 $CB = CA = CD = CE$！",
        en: "In $\\triangle ACD$, equal $40^{\\circ}$ angles give $CA = CD$, chaining $CB = CA = CD = CE$!",
      },
      formula: {
        "zh-HK": "$\\angle CAD = \\angle ADC \\implies CA = CD = CB = CE$",
        en: "$\\angle CAD = \\angle ADC \\implies CA = CD = CB = CE$",
      },
      highlight: {
        id: "h-s2-equal-sides",
        caption: {
          "zh-HK": "等角對邊相等得 CA = CD，串出 CB = CE",
          en: "Sides opp. eq. angles give CA = CD, chaining CB = CE",
        },
        polygons: [
          { points: ["A", "C", "D"], tone: "primary" },
          { points: ["B", "C", "E"], tone: "secondary", dashed: true },
        ],
        segments: [
          { a: "A", b: "D", tone: "primary" },
          { a: "A", b: "C", tone: "primary", tickCount: 1 },
          { a: "C", b: "D", tone: "primary", tickCount: 1 },
          { a: "C", b: "B", tone: "secondary", tickCount: 1 },
          { a: "C", b: "E", tone: "secondary", tickCount: 1 },
          { a: "B", b: "E", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 36,
            label: "40°",
            labelOffset: [6, 4],
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "C",
            tone: "primary",
            radius: 36,
            label: "40°",
            labelOffset: [-6, 4],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等角對邊相等",
          en: "sides opp. eq. ∠s",
        },
        tone: "primary",
      },
    },
    {
      id: "s3-isos-plan",
      phase: "setup",
      subtitle: {
        "zh-HK": "鎖定等腰 $\\triangle BCE$（$CB = CE$）：兩隻底角相等，改求頂角 $\\angle BCE$ 就能算出 $\\angle CBE$！",
        en: "In isosceles $\\triangle BCE$ ($CB = CE$), both base angles are equal, so finding vertex $\\angle BCE$ solves $\\angle CBE$!",
      },
      formula: {
        "zh-HK": "$\\angle CBE = \\angle CEB \\Longleftarrow \\angle BCE$",
        en: "$\\angle CBE = \\angle CEB \\Longleftarrow \\angle BCE$",
      },
      highlight: {
        id: "h-s3-isos-plan",
        caption: {
          "zh-HK": "等腰 △BCE 底角相等，倒推轉求頂角 ∠BCE",
          en: "Equal base angles in isosceles △BCE redirect target to ∠BCE",
        },
        polygons: [{ points: ["B", "C", "E"], tone: "secondary" }],
        segments: [
          { a: "C", b: "B", tone: "secondary", tickCount: 1 },
          { a: "C", b: "E", tone: "secondary", tickCount: 1 },
          { a: "B", b: "E", tone: "target" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "target",
            radius: 50,
            doubleArc: true,
            label: "∠CBE",
            labelOffset: [10, 0],
          },
          {
            vertex: "E",
            arm1: "C",
            arm2: "B",
            tone: "secondary",
            radius: 50,
            doubleArc: true,
            label: "∠CEB",
            labelOffset: [-10, 0],
          },
          {
            vertex: "C",
            arm1: "B",
            arm2: "E",
            tone: "secondary",
            radius: 44,
            label: "∠BCE",
            labelOffset: [0, 3],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "C", arm2: "E", radius: 50, offset: [28, -10] },
            to: { kind: "angle", vertex: "C", arm1: "B", arm2: "E", radius: 44, offset: [-26, 2] },
            tone: "target",
            dashed: true,
            curve: -24,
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
      id: "s4-at-point-plan",
      phase: "setup",
      subtitle: {
        "zh-HK": "圍繞點 $C$ 有四隻同頂角：已有 $78^{\\circ}$，補回 $\\angle ACB$ 與 $\\angle ACD$ 就可扣出 $\\angle BCE$，進下半場順推！",
        en: "Four angles meet at $C$: with $78^{\\circ}$ given, finding $\\angle ACB$ and $\\angle ACD$ closes the route!",
      },
      formula: {
        "zh-HK": "$\\angle BCE = 360^{\\circ} - \\angle ACB - \\angle ACD - \\angle DCE$",
        en: "$\\angle BCE = 360^{\\circ} - \\angle ACB - \\angle ACD - \\angle DCE$",
      },
      highlight: {
        id: "h-s4-at-point-plan",
        caption: {
          "zh-HK": "點 C 四周同頂角匯合，路線全通",
          en: "Angles around point C close the plan",
        },
        segments: [
          { a: "C", b: "A", tone: "primary" },
          { a: "C", b: "B", tone: "primary" },
          { a: "C", b: "D", tone: "primary" },
          { a: "C", b: "E", tone: "primary" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "primary",
            radius: 36,
            label: "∠ACB",
            labelOffset: [-8, -2],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "D",
            tone: "primary",
            radius: 30,
            label: "∠ACD",
            labelOffset: [0, -2],
          },
          {
            vertex: "C",
            arm1: "D",
            arm2: "E",
            tone: "primary",
            radius: 36,
            label: "78°",
            labelOffset: [4, -2],
          },
          {
            vertex: "C",
            arm1: "B",
            arm2: "E",
            tone: "target",
            radius: 44,
            label: "∠BCE",
            labelOffset: [0, 3],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "同頂角",
          en: "∠s at a pt.",
        },
        tone: "primary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple highlights!) ─
    {
      id: "f1-equil-acb",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：$\\triangle ABC$ 是等邊三角形，三個內角皆為 $60^{\\circ}$，故 $\\angle ACB = 60^{\\circ}$。",
        en: "Step 1: Since $\\triangle ABC$ is equilateral, each interior angle is $60^{\\circ}$, so $\\angle ACB = 60^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$AB = BC = CA \\implies \\angle ACB = 60^{\\circ}$",
        en: "$AB = BC = CA \\implies \\angle ACB = 60^{\\circ}$",
      },
      highlight: {
        id: "h-f1-equil-acb",
        caption: {
          "zh-HK": "等邊 △ABC 性質得 ∠ACB = 60°",
          en: "Equilateral △ABC gives ∠ACB = 60°",
        },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived", tickCount: 1 },
          { a: "B", b: "C", tone: "derived", tickCount: 1 },
          { a: "C", b: "A", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 24 },
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", radius: 26 },
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "derived",
            radius: 36,
            label: "60°",
            labelOffset: [-6, -2],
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
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "derived",
            radius: 36,
            label: "60°",
            labelOffset: [-6, -2],
          },
        ],
      },
    },
    {
      id: "f2-acd-sum",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：在 $\\triangle ACD$ 內用三角形內角和，算出頂角 $\\angle ACD$。",
        en: "Step 2: Apply the angle sum of $\\triangle ACD$ to find $\\angle ACD$.",
      },
      formula: {
        "zh-HK": "$\\angle ACD = 180^{\\circ} - 40^{\\circ} - 40^{\\circ} = 100^{\\circ}$",
        en: "$\\angle ACD = 180^{\\circ} - 40^{\\circ} - 40^{\\circ} = 100^{\\circ}$",
      },
      highlight: {
        id: "h-f2-acd-sum",
        caption: {
          "zh-HK": "△ACD 內角和得 ∠ACD = 100°",
          en: "Angle sum of △ACD gives ∠ACD = 100°",
        },
        polygons: [{ points: ["A", "C", "D"], tone: "derived" }],
        segments: [
          { a: "A", b: "D", tone: "derived" },
          { a: "A", b: "C", tone: "derived", tickCount: 1 },
          { a: "C", b: "D", tone: "derived", tickCount: 1 },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 36,
            label: "40°",
            labelOffset: [6, 4],
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "C",
            tone: "primary",
            radius: 36,
            label: "40°",
            labelOffset: [-6, 4],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 30,
            label: "100°",
            labelOffset: [0, -2],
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
          {
            vertex: "C",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 30,
            label: "100°",
            labelOffset: [0, -2],
          },
        ],
      },
    },
    {
      id: "f3-bce-pt",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：點 $C$ 四周同頂角之和為 $360^{\\circ}$，扣去三隻角即得 $\\angle BCE$。",
        en: "Step 3: Angles around point $C$ sum to $360^{\\circ}$; subtract the three angles to find $\\angle BCE$.",
      },
      formula: {
        "zh-HK": "$\\angle BCE = 360^{\\circ} - 60^{\\circ} - 100^{\\circ} - 78^{\\circ} = 122^{\\circ}$",
        en: "$\\angle BCE = 360^{\\circ} - 60^{\\circ} - 100^{\\circ} - 78^{\\circ} = 122^{\\circ}$",
      },
      highlight: {
        id: "h-f3-bce-pt",
        caption: {
          "zh-HK": "同頂角算出 ∠BCE = 122°",
          en: "Angles at point C give ∠BCE = 122°",
        },
        segments: [
          { a: "C", b: "A", tone: "secondary" },
          { a: "C", b: "D", tone: "secondary" },
          { a: "C", b: "B", tone: "derived" },
          { a: "C", b: "E", tone: "derived" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "secondary",
            radius: 36,
            label: "60°",
            labelOffset: [-6, -2],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            radius: 30,
            label: "100°",
            labelOffset: [0, -2],
          },
          {
            vertex: "C",
            arm1: "D",
            arm2: "E",
            tone: "primary",
            radius: 36,
            label: "78°",
            labelOffset: [4, -2],
          },
          {
            vertex: "C",
            arm1: "B",
            arm2: "E",
            tone: "derived",
            radius: 44,
            label: "122°",
            labelOffset: [0, 3],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "同頂角",
          en: "∠s at a pt.",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "C",
            arm1: "B",
            arm2: "E",
            tone: "derived",
            radius: 44,
            label: "122°",
            labelOffset: [0, 3],
          },
        ],
      },
    },
    {
      id: "f4-isos-base",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：由 $CB = CA = CD = CE$ 知 $\\triangle BCE$ 是等腰三角形，故兩底角 $\\angle CBE = \\angle CEB$。",
        en: "Step 4: Since $CB = CA = CD = CE$, $\\triangle BCE$ is isosceles, so its base angles $\\angle CBE = \\angle CEB$.",
      },
      formula: {
        "zh-HK": "$CB = CA = CD = CE \\implies \\angle CBE = \\angle CEB$",
        en: "$CB = CA = CD = CE \\implies \\angle CBE = \\angle CEB$",
      },
      highlight: {
        id: "h-f4-isos-base",
        caption: {
          "zh-HK": "等腰 △BCE 兩底角 ∠CBE = ∠CEB",
          en: "Isosceles △BCE has equal base angles ∠CBE = ∠CEB",
        },
        polygons: [{ points: ["B", "C", "E"], tone: "derived" }],
        segments: [
          { a: "C", b: "B", tone: "derived", tickCount: 1 },
          { a: "C", b: "E", tone: "derived", tickCount: 1 },
          { a: "B", b: "E", tone: "derived" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "target",
            radius: 50,
            doubleArc: true,
            label: "∠CBE",
            labelOffset: [10, 0],
          },
          {
            vertex: "E",
            arm1: "C",
            arm2: "B",
            tone: "derived",
            radius: 50,
            doubleArc: true,
            label: "∠CEB",
            labelOffset: [-10, 0],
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
    },
    {
      id: "f5-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：在 $\\triangle BCE$ 內用三角形內角和，把餘角平分給兩底角，即得 $\\angle CBE = 29^{\\circ}$！（選 D）",
        en: "Step 5: By the angle sum of $\\triangle BCE$, split the remaining angle equally to get $\\angle CBE = 29^{\\circ}$! (Ans: D)",
      },
      formula: {
        "zh-HK": "$\\angle CBE = \\frac{180^{\\circ} - 122^{\\circ}}{2} = 29^{\\circ}$",
        en: "$\\angle CBE = \\frac{180^{\\circ} - 122^{\\circ}}{2} = 29^{\\circ}$",
      },
      highlight: {
        id: "h-f5-final",
        caption: {
          "zh-HK": "得出所求角 ∠CBE = 29°",
          en: "Final answer ∠CBE = 29°",
        },
        polygons: [{ points: ["B", "C", "E"], tone: "derived" }],
        segments: [
          { a: "C", b: "B", tone: "target", tickCount: 1 },
          { a: "C", b: "E", tone: "derived", tickCount: 1 },
          { a: "B", b: "E", tone: "target" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "B",
            arm2: "E",
            tone: "secondary",
            radius: 44,
            label: "122°",
            labelOffset: [0, 3],
          },
          {
            vertex: "E",
            arm1: "C",
            arm2: "B",
            tone: "derived",
            radius: 50,
            doubleArc: true,
            label: "29°",
            labelOffset: [-10, 0],
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "target",
            radius: 50,
            doubleArc: true,
            label: "29°",
            labelOffset: [10, 0],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "B", arm2: "E", radius: 44, offset: [-26, 2] },
            to: { kind: "angle", vertex: "B", arm1: "C", arm2: "E", radius: 50, offset: [28, -10] },
            tone: "derived",
            curve: 24,
          },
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
        { kind: "angle", vertex: "C", arm1: "A", arm2: "B" },
        { kind: "angle", vertex: "C", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "C", arm1: "D", arm2: "E" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "target",
            radius: 50,
            doubleArc: true,
            label: "29°",
            labelOffset: [10, 0],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "等邊串連", en: "Equal-Side Chain" },
      text: {
        "zh-HK": "由等邊 $\\triangle ABC$、$\\angle CAD = \\angle ADC = 40^{\\circ}$ 與 $CD = CE$，串起 $CB = CA = CD = CE$，確認 $\\triangle BCE$ 為等腰",
        en: "From equilateral $\\triangle ABC$, $\\angle CAD = \\angle ADC = 40^{\\circ}$, and $CD = CE$, chain $CB = CA = CD = CE$ to confirm $\\triangle BCE$ is isosceles",
      },
    },
    {
      badge: { zh: "同頂角路線", en: "Point-C Route" },
      text: {
        "zh-HK": "先求點 $C$ 周圍的 $\\angle ACB$ 與 $\\angle ACD$，用同頂角算出 $\\angle BCE$，再求底角 $\\angle CBE$",
        en: "Find $\\angle ACB$ and $\\angle ACD$ around $C$, subtract from $360^{\\circ}$ for $\\angle BCE$, then find base angle $\\angle CBE$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "遇上多個共頂點的等邊／等腰三角形，先把所有相等邊打上同一記號——隱藏的等腰 $\\triangle BCE$（$CB = CE$）立即現形，再圍繞共頂點 $C$ 用同頂角一氣呵成算出答案！",
    en: "When equilateral and isosceles triangles share a vertex, mark every equal side first — the hidden isosceles $\\triangle BCE$ ($CB = CE$) appears immediately, and angles at point $C$ finish the solve!",
  },
};
