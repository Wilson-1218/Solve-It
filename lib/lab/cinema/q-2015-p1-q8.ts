import type { LabPrototype } from "../types.ts";

export const Q_2015_P1_Q8: LabPrototype = {
  id: "dse-2015-p1-q8",
  questionId: "dse-2015-p1-q8",
  wave: 11,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2015 P1 Q8 · 圓形求角 · 圓上四點與兩組等邊",
    en: "2015 P1 Q8 · Circle Angles · Four Concyclic Points & Equal Sides",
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
      text: { "zh-HK": "$ABCD$ 是一圓", en: "$ABCD$ is a circle" },
      givenId: "g-circle",
    },
    {
      text: {
        "zh-HK": "。$E$ 為 $AC$ 上一點，使 ",
        en: ". $E$ lies on $AC$ such that ",
      },
    },
    {
      text: { "zh-HK": "$BC = CE$", en: "$BC = CE$" },
      givenId: "g-bc-ce",
    },
    {
      text: { "zh-HK": "。已知 ", en: ". Given " },
    },
    {
      text: { "zh-HK": "$AB = AD$", en: "$AB = AD$" },
      givenId: "g-ab-ad",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: {
        "zh-HK": "$\\angle ADB = 58^{\\circ}$",
        en: "$\\angle ADB = 58^{\\circ}$",
      },
      givenId: "g-adb",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$\\angle CBD = 25^{\\circ}$",
        en: "$\\angle CBD = 25^{\\circ}$",
      },
      givenId: "g-cbd",
    },
    {
      text: { "zh-HK": "。求 ", en: ". Find " },
    },
    {
      text: {
        "zh-HK": "$\\angle BDC$ 及 $\\angle ABE$",
        en: "$\\angle BDC$ and $\\angle ABE$",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。", en: "." },
    },
  ],
  givenHighlights: {
    "g-circle": {
      id: "g-circle",
      caption: {
        "zh-HK": "四點 A、B、C、D 共圓",
        en: "Points A, B, C, and D lie on a circle",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
      ],
    },
    "g-bc-ce": {
      id: "g-bc-ce",
      caption: {
        "zh-HK": "點 E 在 AC 上且 BC = CE",
        en: "Point E lies on AC with BC = CE",
      },
      segments: [
        { a: "B", b: "C", tone: "primary", tickCount: 2 },
        { a: "C", b: "E", tone: "primary", tickCount: 2 },
      ],
      points: [{ id: "E", tone: "primary" }],
    },
    "g-ab-ad": {
      id: "g-ab-ad",
      caption: {
        "zh-HK": "題幹已知等邊 AB = AD",
        en: "Given equal sides AB = AD",
      },
      segments: [
        { a: "A", b: "B", tone: "primary", tickCount: 1 },
        { a: "A", b: "D", tone: "primary", tickCount: 1 },
      ],
    },
    "g-adb": {
      id: "g-adb",
      caption: {
        "zh-HK": "題幹已知 ∠ADB = 58°",
        en: "Given ∠ADB = 58°",
      },
      segments: [
        { a: "D", b: "A", tone: "primary" },
        { a: "D", b: "B", tone: "primary" },
      ],
      angles: [
        {
          vertex: "D",
          arm1: "A",
          arm2: "B",
          tone: "primary",
          radius: 34,
          label: "58°",
          labelOffset: [-6, -6],
        },
      ],
    },
    "g-cbd": {
      id: "g-cbd",
      caption: {
        "zh-HK": "題幹已知 ∠CBD = 25°",
        en: "Given ∠CBD = 25°",
      },
      segments: [
        { a: "B", b: "C", tone: "primary" },
        { a: "B", b: "D", tone: "primary" },
      ],
      angles: [
        {
          vertex: "B",
          arm1: "C",
          arm2: "D",
          tone: "primary",
          radius: 50,
          label: "25°",
          labelOffset: [-11, -2],
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-bdc-abe",
    caption: {
      "zh-HK": "所求目標角 ∠BDC 及 ∠ABE",
      en: "Target angles ∠BDC and ∠ABE",
    },
    segments: [
      { a: "D", b: "B", tone: "target" },
      { a: "D", b: "C", tone: "target" },
      { a: "B", b: "A", tone: "target" },
      { a: "B", b: "E", tone: "target" },
    ],
    angles: [
      {
        vertex: "D",
        arm1: "B",
        arm2: "C",
        tone: "target",
        radius: 34,
        label: "?",
        labelOffset: [0, 2],
      },
      {
        vertex: "B",
        arm1: "A",
        arm2: "E",
        tone: "target",
        radius: 76,
        label: "?",
        labelOffset: [0, 0],
      },
    ],
  },
  targetLabel: {
    "zh-HK": "$\\angle BDC$ 及 $\\angle ABE$",
    en: "$\\angle BDC$ and $\\angle ABE$",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求角", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (ZERO derived tone, ZERO computed numbers!) ──
    {
      id: "s1-targets-givens",
      phase: "setup",
      subtitle: {
        "zh-HK": "標齊兩目標 $\\angle BDC$、$\\angle ABE$ 與已知條件：兩組等邊 $AB = AD$、$BC = CE$ 及 $58^{\\circ}$、$25^{\\circ}$。",
        en: "Mark both targets $\\angle BDC$, $\\angle ABE$ and the givens: equal sides $AB = AD$, $BC = CE$, plus $58^{\\circ}$ and $25^{\\circ}$.",
      },
      formula: {
        "zh-HK": "目標：$\\angle BDC$ 及 $\\angle ABE$（分兩段倒推）",
        en: "Goals: $\\angle BDC$ and $\\angle ABE$ (plan in two stages)",
      },
      highlight: {
        id: "h-s1-targets-givens",
        caption: {
          "zh-HK": "鎖定兩目標角與全部已知條件",
          en: "Lock both target angles and all given conditions",
        },
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 1 },
          { a: "A", b: "D", tone: "primary", tickCount: 1 },
          { a: "B", b: "C", tone: "primary", tickCount: 2 },
          { a: "C", b: "E", tone: "primary", tickCount: 2 },
          { a: "D", b: "B", tone: "target" },
          { a: "D", b: "C", tone: "target" },
          { a: "B", b: "E", tone: "target" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "primary",
            radius: 34,
            label: "58°",
            labelOffset: [-6, -6],
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 50,
            label: "25°",
            labelOffset: [-11, -2],
          },
          {
            vertex: "D",
            arm1: "B",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "∠BDC",
            labelOffset: [0, 2],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "E",
            tone: "target",
            radius: 76,
            label: "∠ABE",
            labelOffset: [0, 0],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定兩目標角", en: "Lock Both Targets" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "B", tone: "primary", strokeHidden: true, tickCount: 1 },
          { a: "A", b: "D", tone: "primary", strokeHidden: true, tickCount: 1 },
          { a: "B", b: "C", tone: "primary", strokeHidden: true, tickCount: 2 },
          { a: "C", b: "E", tone: "primary", strokeHidden: true, tickCount: 2 },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "primary",
            radius: 34,
            label: "58°",
            labelOffset: [-6, -6],
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 50,
            label: "25°",
            labelOffset: [-11, -2],
          },
        ],
      },
    },
    {
      id: "s2-bdc-checkpoint",
      phase: "setup",
      subtitle: {
        "zh-HK": "先倒推 $\\angle BDC$：$A, B, C, D$ 共圓，且 $\\triangle ABD$ 中 $AB = AD$ 與 $\\angle ADB = 58^{\\circ}$ 已知。",
        en: "Plan for $\\angle BDC$ first: $A, B, C, D$ are concyclic, with $AB = AD$ and $\\angle ADB = 58^{\\circ}$ in $\\triangle ABD$.",
      },
      highlight: {
        id: "h-s2-bdc-checkpoint",
        caption: {
          "zh-HK": "觀察圓內接四邊形 ABCD 與 ∠BDC",
          en: "Inspect cyclic quadrilateral ABCD and ∠BDC",
        },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 1 },
          { a: "A", b: "D", tone: "primary", tickCount: 1 },
          { a: "B", b: "C", tone: "secondary" },
          { a: "C", b: "D", tone: "target" },
          { a: "B", b: "D", tone: "target" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "primary",
            radius: 34,
            label: "58°",
            labelOffset: [-6, -6],
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 50,
            label: "25°",
            labelOffset: [-11, -2],
          },
          {
            vertex: "D",
            arm1: "B",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "∠BDC",
            labelOffset: [0, 2],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "倒推 ∠BDC", en: "Plan for ∠BDC" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2015-p1-q8-bdc",
        prompt: {
          "zh-HK": "哪組幾何關係能把 $\\angle BDC$ 直接與 $\\angle ABC$ 連起來？",
          en: "Which geometric relation directly links $\\angle BDC$ to $\\angle ABC$?",
        },
        options: [
          {
            id: "opt-same-seg",
            label: {
              "zh-HK": "$\\angle BDC = \\angle ABC$",
              en: "$\\angle BDC = \\angle ABC$",
            },
            correct: false,
            hint: {
              "zh-HK": "兩角並非對著同一條弧，改看四點共圓的對角！",
              en: "They do not stand on the same arc — check opposite angles of $ABCD$!",
            },
          },
          {
            id: "opt-isos-bcd",
            label: {
              "zh-HK": "$\\triangle BCD$ 為等腰三角形",
              en: "$\\triangle BCD$ is isosceles",
            },
            correct: false,
            hint: {
              "zh-HK": "已知是 $BC = CE$ 而非 $BC = CD$，改看四點共圓的 $ABCD$！",
              en: "Given is $BC = CE$, not $BC = CD$ — look at cyclic $ABCD$!",
            },
          },
          {
            id: "opt-cyclic-opp",
            label: {
              "zh-HK": "圓內接四邊形 $ABCD$ 對角互補",
              en: "Opposite angles of cyclic quad $ABCD$",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！先由 $AB = AD$ 湊出 $\\angle ABC$，即可經對角互補鎖定 $\\angle BDC$！",
              en: "Right! $AB = AD$ yields $\\angle ABC$, then opposite angles unlock $\\angle BDC$!",
            },
          },
        ],
      },
    },
    {
      id: "s3-cyclic-route",
      phase: "setup",
      subtitle: {
        "zh-HK": "在圓內接四邊形 $ABCD$ 中，對角 $\\angle ADC$ 與 $\\angle ABC$ 互補；由 $AB = AD$ 先鎖定 $\\angle ABD$，即可求 $\\angle BDC$！",
        en: "In cyclic quad $ABCD$, opposite $\\angle ADC$ and $\\angle ABC$ are supplementary; $AB = AD$ locks $\\angle ABD$ to find $\\angle BDC$!",
      },
      formula: {
        "zh-HK": "$\\angle ABC + (\\angle ADB + \\angle BDC) = 180^{\\circ}$",
        en: "$\\angle ABC + (\\angle ADB + \\angle BDC) = 180^{\\circ}$",
      },
      highlight: {
        id: "h-s3-cyclic-route",
        caption: {
          "zh-HK": "圓內接四邊形對角把 ∠BDC 連回 ∠ABC",
          en: "Opposite angles of cyclic quad link ∠BDC back to ∠ABC",
        },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "B", b: "C", tone: "secondary" },
          { a: "C", b: "D", tone: "target" },
          { a: "D", b: "A", tone: "secondary" },
          { a: "B", b: "D", tone: "target" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "B",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "∠BDC",
            labelOffset: [0, 2],
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "primary",
            radius: 34,
            label: "58°",
            labelOffset: [-6, -6],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            radius: 88,
            label: "∠ABC",
            labelOffset: [8, -4],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "D",
              arm1: "B",
              arm2: "C",
              radius: 34,
              offset: [-14, 0],
            },
            to: {
              kind: "angle",
              vertex: "B",
              arm1: "A",
              arm2: "C",
              radius: 88,
              offset: [16, 4],
            },
            tone: "secondary",
            dashed: true,
            curve: 28,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓內接四邊形對角",
          en: "opp. ∠s, cyclic quad.",
        },
        tone: "secondary",
      },
    },
    {
      id: "s4-abe-plan",
      phase: "setup",
      subtitle: {
        "zh-HK": "再倒推第二個目標 $\\angle ABE$：在頂點 $B$ 處 $\\angle ABE = \\angle ABC - \\angle CBE$，只需進等腰 $\\triangle BCE$ 找底角 $\\angle CBE$！",
        en: "Next plan for $\\angle ABE$: at vertex $B$, $\\angle ABE = \\angle ABC - \\angle CBE$, so we only need base angle $\\angle CBE$ in isosceles $\\triangle BCE$!",
      },
      formula: {
        "zh-HK": "$\\angle ABE = \\angle ABC - \\angle CBE \\quad (BC = CE)$",
        en: "$\\angle ABE = \\angle ABC - \\angle CBE \\quad (BC = CE)$",
      },
      highlight: {
        id: "h-s4-abe-plan",
        caption: {
          "zh-HK": "把目標 ∠ABE 轉化為求等腰 △BCE 的底角 ∠CBE",
          en: "Reduce target ∠ABE to base angle ∠CBE of isosceles △BCE",
        },
        polygons: [{ points: ["B", "C", "E"], tone: "secondary" }],
        segments: [
          { a: "B", b: "A", tone: "target" },
          { a: "B", b: "E", tone: "target" },
          { a: "B", b: "C", tone: "primary", tickCount: 2 },
          { a: "C", b: "E", tone: "primary", tickCount: 2 },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "E",
            tone: "target",
            radius: 76,
            label: "∠ABE",
            labelOffset: [0, 0],
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "secondary",
            radius: 44,
            label: "∠CBE",
            labelOffset: [12, -12],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "B",
              arm1: "A",
              arm2: "E",
              radius: 76,
              offset: [4, 14],
            },
            to: {
              kind: "angle",
              vertex: "B",
              arm1: "C",
              arm2: "E",
              radius: 44,
              offset: [14, -22],
            },
            tone: "secondary",
            dashed: true,
            curve: -16,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "C", arm2: "D" },
      ],
      callout: {
        custom: { "zh-HK": "鎖定等腰 △BCE", en: "Target Isos. △BCE" },
        tone: "secondary",
      },
    },
    {
      id: "s5-same-seg-plan",
      phase: "setup",
      subtitle: {
        "zh-HK": "等腰 $\\triangle BCE$ 只要頂角 $\\angle BCE$ 就全解！$\\angle ACB$ 與已知 $\\angle ADB$ 同對弧 $AB$，兩角相等，全線貫通！",
        en: "Isosceles $\\triangle BCE$ only needs apex $\\angle BCE$! $\\angle ACB$ and given $\\angle ADB$ share arc $AB$, so they are equal — route complete!",
      },
      formula: {
        "zh-HK": "$\\angle BCE = \\angle ACB = \\angle ADB \\quad (\\text{進下半場順推})$",
        en: "$\\angle BCE = \\angle ACB = \\angle ADB \\quad (\\text{solve forward!})$",
      },
      highlight: {
        id: "h-s5-same-seg-plan",
        caption: {
          "zh-HK": "同弧 AB 上的圓周角 ∠ACB = ∠ADB 打通等腰 △BCE",
          en: "Angles in the same segment on arc AB link ∠ACB to ∠ADB",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "B",
            tone: "secondary",
            label: { "zh-HK": "同弧 AB", en: "Arc AB" },
            labelOffset: [-34, -12],
          },
        ],
        segments: [
          { a: "D", b: "A", tone: "primary" },
          { a: "D", b: "B", tone: "primary" },
          { a: "C", b: "A", tone: "secondary" },
          { a: "C", b: "B", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "primary",
            radius: 34,
            label: "58°",
            labelOffset: [-6, -6],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "secondary",
            radius: 32,
            label: "∠BCE",
            labelOffset: [-4, -4],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "C",
              arm1: "A",
              arm2: "B",
              radius: 32,
              offset: [14, -10],
            },
            to: {
              kind: "angle",
              vertex: "D",
              arm1: "A",
              arm2: "B",
              radius: 34,
              offset: [-14, 12],
            },
            tone: "secondary",
            dashed: true,
            curve: -24,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "同弓形內的圓周角",
          en: "∠s in the same segment",
        },
        tone: "secondary",
      },
    },

    // ── Part 2: Forward Execution (1 atomic theorem / move per frame) ──────────────
    {
      id: "f1-isos-abd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：在 $\\triangle ABD$ 中已知 $AB = AD$，由等腰三角形底角立即得 $\\angle ABD = \\angle ADB = 58^{\\circ}$。",
        en: "Step 1: In $\\triangle ABD$, since $AB = AD$, base angles of an isosceles triangle give $\\angle ABD = \\angle ADB = 58^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle ABD = \\angle ADB = 58^{\\circ}$",
        en: "$\\angle ABD = \\angle ADB = 58^{\\circ}$",
      },
      highlight: {
        id: "h-f1-isos-abd",
        caption: {
          "zh-HK": "等腰 △ABD 底角得 ∠ABD = 58°",
          en: "Base angles of isosceles △ABD give ∠ABD = 58°",
        },
        polygons: [{ points: ["A", "B", "D"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 1 },
          { a: "A", b: "D", tone: "primary", tickCount: 1 },
          { a: "B", b: "D", tone: "derived" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "primary",
            radius: 34,
            label: "58°",
            labelOffset: [-6, -6],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 34,
            label: "58°",
            labelOffset: [-4, -4],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "D",
              arm1: "A",
              arm2: "B",
              radius: 34,
              offset: [-22, -6],
            },
            to: {
              kind: "angle",
              vertex: "B",
              arm1: "A",
              arm2: "D",
              radius: 34,
              offset: [18, -6],
            },
            tone: "derived",
            curve: 42,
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
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 34,
            label: "58°",
            labelOffset: [-4, -4],
          },
        ],
      },
    },
    {
      id: "f2-sum-abc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：在頂點 $B$ 把相鄰兩角合併，即得圓內接四邊形的內角 $\\angle ABC = 58^{\\circ} + 25^{\\circ} = 83^{\\circ}$。",
        en: "Step 2: Adding the two adjacent angles at $B$ gives the cyclic quadrilateral angle $\\angle ABC = 58^{\\circ} + 25^{\\circ} = 83^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle ABC = \\angle ABD + \\angle CBD = 58^{\\circ} + 25^{\\circ} = 83^{\\circ}$",
        en: "$\\angle ABC = \\angle ABD + \\angle CBD = 58^{\\circ} + 25^{\\circ} = 83^{\\circ}$",
      },
      highlight: {
        id: "h-f2-sum-abc",
        caption: {
          "zh-HK": "合併頂點 B 相鄰兩角得 ∠ABC = 83°",
          en: "Combine adjacent angles at B to get ∠ABC = 83°",
        },
        segments: [
          { a: "B", b: "A", tone: "derived" },
          { a: "B", b: "D", tone: "secondary" },
          { a: "B", b: "C", tone: "derived" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            radius: 34,
            label: "58°",
            labelOffset: [-4, -4],
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 50,
            label: "25°",
            labelOffset: [-11, -2],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "derived",
            radius: 88,
            doubleArc: true,
            label: "83°",
            labelOffset: [8, -4],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "頂點 B 相鄰角相加", en: "Adjacent ∠s at B" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "derived",
            radius: 88,
            doubleArc: true,
            label: "83°",
            labelOffset: [8, -4],
          },
        ],
      },
    },
    {
      id: "f3-cyclic-bdc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在圓內接四邊形 $ABCD$ 中，對角 $\\angle ABC + \\angle ADC = 180^{\\circ}$，代入即求得第一個目標 $\\angle BDC = 39^{\\circ}$！",
        en: "Step 3: In cyclic quadrilateral $ABCD$, opposite angles satisfy $\\angle ABC + \\angle ADC = 180^{\\circ}$, giving the first target $\\angle BDC = 39^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$83^{\\circ} + (58^{\\circ} + \\angle BDC) = 180^{\\circ} \\implies \\angle BDC = 39^{\\circ}$",
        en: "$83^{\\circ} + (58^{\\circ} + \\angle BDC) = 180^{\\circ} \\implies \\angle BDC = 39^{\\circ}$",
      },
      highlight: {
        id: "h-f3-cyclic-bdc",
        caption: {
          "zh-HK": "圓內接四邊形對角互補求出 ∠BDC = 39°",
          en: "Opposite angles of cyclic quad ABCD give ∠BDC = 39°",
        },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "C", tone: "derived" },
          { a: "C", b: "D", tone: "target" },
          { a: "D", b: "A", tone: "derived" },
          { a: "B", b: "D", tone: "target" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "derived",
            radius: 88,
            doubleArc: true,
            label: "83°",
            labelOffset: [8, -4],
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "primary",
            radius: 34,
            label: "58°",
            labelOffset: [-6, -6],
          },
          {
            vertex: "D",
            arm1: "B",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "39°",
            labelOffset: [0, 2],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "B",
              arm1: "A",
              arm2: "C",
              radius: 88,
              offset: [16, 4],
            },
            to: {
              kind: "angle",
              vertex: "D",
              arm1: "B",
              arm2: "C",
              radius: 34,
              offset: [-14, 0],
            },
            tone: "derived",
            curve: -28,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
      ],
      callout: {
        theorem: {
          zh: "圓內接四邊形對角",
          en: "opp. ∠s, cyclic quad.",
        },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "D",
            arm1: "B",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "39°",
            labelOffset: [0, 2],
          },
        ],
      },
    },
    {
      id: "f4-same-seg-bce",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：轉攻 $\\angle ABE$！$\\angle ACB$ 與已知 $\\angle ADB$ 同對弧 $AB$，由同弓形內的圓周角得 $\\angle BCE = \\angle ACB = 58^{\\circ}$。",
        en: "Step 4: Now for $\\angle ABE$! $\\angle ACB$ and $\\angle ADB$ stand on arc $AB$, so angles in the same segment give $\\angle BCE = \\angle ACB = 58^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle BCE = \\angle ACB = \\angle ADB = 58^{\\circ}$",
        en: "$\\angle BCE = \\angle ACB = \\angle ADB = 58^{\\circ}$",
      },
      highlight: {
        id: "h-f4-same-seg-bce",
        caption: {
          "zh-HK": "同弓形內的圓周角把 58° 搬到 ∠BCE",
          en: "Angles in the same segment transfer 58° to ∠BCE",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "B",
            tone: "derived",
            label: { "zh-HK": "同弧 AB", en: "Arc AB" },
            labelOffset: [-34, -12],
          },
        ],
        segments: [
          { a: "D", b: "A", tone: "primary" },
          { a: "D", b: "B", tone: "primary" },
          { a: "C", b: "A", tone: "derived" },
          { a: "C", b: "B", tone: "derived" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "primary",
            radius: 34,
            label: "58°",
            labelOffset: [-6, -6],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "derived",
            radius: 32,
            label: "58°",
            labelOffset: [-2, -2],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "D",
              arm1: "A",
              arm2: "B",
              radius: 34,
              offset: [-14, 12],
            },
            to: {
              kind: "angle",
              vertex: "C",
              arm1: "A",
              arm2: "B",
              radius: 32,
              offset: [14, -10],
            },
            tone: "derived",
            curve: 24,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
      ],
      callout: {
        theorem: {
          zh: "同弓形內的圓周角",
          en: "∠s in the same segment",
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
            radius: 32,
            label: "58°",
            labelOffset: [-2, -2],
          },
        ],
      },
    },
    {
      id: "f5-isos-bce",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：在 $\\triangle BCE$ 中已知 $BC = CE$，由等腰三角形底角知兩底角相等，設 $\\angle CBE = \\angle BEC = x$。",
        en: "Step 5: In $\\triangle BCE$, since $BC = CE$, base angles of an isosceles triangle are equal, so let $\\angle CBE = \\angle BEC = x$.",
      },
      formula: {
        "zh-HK": "$BC = CE \\implies \\angle CBE = \\angle BEC = x$",
        en: "$BC = CE \\implies \\angle CBE = \\angle BEC = x$",
      },
      highlight: {
        id: "h-f5-isos-bce",
        caption: {
          "zh-HK": "等腰 △BCE 兩底角相等，設為 x",
          en: "Base angles of isosceles △BCE are equal, set to x",
        },
        polygons: [{ points: ["B", "C", "E"], tone: "derived" }],
        segments: [
          { a: "B", b: "C", tone: "primary", tickCount: 2 },
          { a: "C", b: "E", tone: "primary", tickCount: 2 },
          { a: "B", b: "E", tone: "derived" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "E",
            arm2: "B",
            tone: "secondary",
            radius: 32,
            label: "58°",
            labelOffset: [-2, -2],
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "derived",
            radius: 44,
            doubleArc: true,
            label: "x",
            labelOffset: [4, -10],
          },
          {
            vertex: "E",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 32,
            doubleArc: true,
            label: "x",
            labelOffset: [0, 0],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "D" },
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
      id: "f6-angle-sum-bce",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 6 步：在 $\\triangle BCE$ 內用三角形內角和，從 $180^{\\circ}$ 減去頂角 $58^{\\circ}$ 再平分，即得 $\\angle CBE = 61^{\\circ}$！",
        en: "Step 6: Using the angle sum of $\\triangle BCE$, subtracting apex $58^{\\circ}$ from $180^{\\circ}$ and halving gives $\\angle CBE = 61^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$2x + 58^{\\circ} = 180^{\\circ} \\implies \\angle CBE = \\frac{180^{\\circ} - 58^{\\circ}}{2} = 61^{\\circ}$",
        en: "$2x + 58^{\\circ} = 180^{\\circ} \\implies \\angle CBE = \\frac{180^{\\circ} - 58^{\\circ}}{2} = 61^{\\circ}$",
      },
      highlight: {
        id: "h-f6-angle-sum-bce",
        caption: {
          "zh-HK": "△BCE 內角和解出 ∠CBE = ∠BEC = 61°",
          en: "Angle sum of △BCE gives ∠CBE = ∠BEC = 61°",
        },
        polygons: [{ points: ["B", "C", "E"], tone: "derived" }],
        segments: [
          { a: "B", b: "C", tone: "derived", tickCount: 2 },
          { a: "C", b: "E", tone: "derived", tickCount: 2 },
          { a: "B", b: "E", tone: "derived" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "E",
            arm2: "B",
            tone: "secondary",
            radius: 32,
            label: "58°",
            labelOffset: [-2, -2],
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "derived",
            radius: 44,
            doubleArc: true,
            label: "61°",
            labelOffset: [4, -10],
          },
          {
            vertex: "E",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 32,
            doubleArc: true,
            label: "61°",
            labelOffset: [0, 0],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "D" },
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
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "derived",
            radius: 44,
            doubleArc: true,
            label: "61°",
            labelOffset: [4, -10],
          },
        ],
      },
    },
    {
      id: "f7-final-abe",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 7 步：回到頂點 $B$，用 $\\angle ABC = 83^{\\circ}$ 減去 $\\angle CBE = 61^{\\circ}$ 得 $\\angle ABE = 22^{\\circ}$；連同 $\\angle BDC = 39^{\\circ}$，兩角全解！",
        en: "Step 7: Back at $B$, $\\angle ABE = \\angle ABC - \\angle CBE = 83^{\\circ} - 61^{\\circ} = 22^{\\circ}$; together with $\\angle BDC = 39^{\\circ}$, both targets are solved!",
      },
      formula: {
        "zh-HK": "$\\angle ABE = 83^{\\circ} - 61^{\\circ} = 22^{\\circ} \\quad (\\text{且 } \\angle BDC = 39^{\\circ})$",
        en: "$\\angle ABE = 83^{\\circ} - 61^{\\circ} = 22^{\\circ} \\quad (\\text{and } \\angle BDC = 39^{\\circ})$",
      },
      highlight: {
        id: "h-f7-final-abe",
        caption: {
          "zh-HK": "頂點 B 角度相減求出 ∠ABE = 22°，與 ∠BDC = 39° 雙解落幕",
          en: "Subtracting at B yields ∠ABE = 22°, completing both answers with ∠BDC = 39°",
        },
        segments: [
          { a: "B", b: "A", tone: "target" },
          { a: "B", b: "E", tone: "target" },
          { a: "B", b: "C", tone: "derived" },
          { a: "D", b: "B", tone: "target" },
          { a: "D", b: "C", tone: "target" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            radius: 88,
            label: "83°",
            labelOffset: [8, -4],
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "derived",
            radius: 44,
            doubleArc: true,
            label: "61°",
            labelOffset: [4, -10],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "E",
            tone: "target",
            radius: 76,
            label: "22°",
            labelOffset: [0, 0],
          },
          {
            vertex: "D",
            arm1: "B",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "39°",
            labelOffset: [0, 2],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "D", arm1: "A", arm2: "B" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "A", arm2: "B" },
        { kind: "angle", vertex: "D", arm1: "B", arm2: "C" },
      ],
      callout: {
        custom: { "zh-HK": "頂點 B 角度相減", en: "Subtract ∠s at B" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "E",
            tone: "target",
            radius: 76,
            label: "22°",
            labelOffset: [0, 0],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "求 ∠BDC", en: "Find ∠BDC" },
      text: {
        "zh-HK": "先由等腰 $\\triangle ABD$ 湊出 $\\angle ABC$，再用圓內接四邊形 $ABCD$ 對角互補直接解出 $\\angle BDC$",
        en: "Use isosceles $\\triangle ABD$ to form $\\angle ABC$, then opposite angles of cyclic quad $ABCD$ directly yield $\\angle BDC$",
      },
    },
    {
      badge: { zh: "求 ∠ABE", en: "Find ∠ABE" },
      text: {
        "zh-HK": "由同弓形圓周角把 $\\angle ADB$ 搬到 $\\angle BCE$，解出等腰 $\\triangle BCE$ 底角 $\\angle CBE$，再於頂點 $B$ 用 $\\angle ABC - \\angle CBE$ 得 $\\angle ABE$",
        en: "Transfer $\\angle ADB$ to $\\angle BCE$ via angles in the same segment, solve base angle $\\angle CBE$ of isosceles $\\triangle BCE$, then take $\\angle ABC - \\angle CBE$ at $B$",
      },
    },
  ],
  finalAnswers: [
    {
      text: {
        "zh-HK": "$\\angle BDC = 39^{\\circ}$， $\\angle ABE = 22^{\\circ}$",
        en: "$\\angle BDC = 39^{\\circ}$, $\\angle ABE = 22^{\\circ}$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓形多角題善用「共用大角」：先以等腰 $\\triangle ABD$ 拼出 $\\angle ABC = 83^{\\circ}$ 並藉圓內接四邊形秒解 $\\angle BDC = 39^{\\circ}$；再靠同弧 $AB$ 的圓周角把 $58^{\\circ}$ 搬進等腰 $\\triangle BCE$ 求出 $\\angle CBE = 61^{\\circ}$，最後於頂點 $B$ 直接相減 $83^{\\circ} - 61^{\\circ} = 22^{\\circ}$ 乾淨收官！",
    en: "In multi-angle circle problems, reuse the composite angle: isosceles $\\triangle ABD$ gives $\\angle ABC = 83^{\\circ}$ and cyclic quad $ABCD$ yields $\\angle BDC = 39^{\\circ}$; transferring $58^{\\circ}$ across arc $AB$ into isosceles $\\triangle BCE$ gives $\\angle CBE = 61^{\\circ}$, and subtracting $83^{\\circ} - 61^{\\circ} = 22^{\\circ}$ at $B$ finishes cleanly!",
  },
};
