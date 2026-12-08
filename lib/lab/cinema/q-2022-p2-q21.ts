import type { LabPrototype } from "../types.ts";

export const Q_2022_P2_Q21: LabPrototype = {
  id: "dse-2022-p2-q21",
  questionId: "dse-2022-p2-q21",
  wave: 6,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2022 P2 Q21 · 圓形求角 · 圓心與半徑",
    en: "2022 P2 Q21 · Circle Angles · Centre & Radii",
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
        "zh-HK": "$O$ 是圓 $ABC$ 的圓心",
        en: "$O$ is the centre of the circle $ABC$",
      },
      givenId: "g-circle",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$\\angle ABO = 36^{\\circ}$",
        en: "$\\angle ABO = 36^{\\circ}$",
      },
      givenId: "g-abo",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$\\angle BOC = 164^{\\circ}$",
        en: "$\\angle BOC = 164^{\\circ}$",
      },
      givenId: "g-boc",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle ACO =$", en: "$\\angle ACO =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-circle": {
      id: "g-circle",
      caption: {
        "zh-HK": "圓心 O 與圓周上三點 A, B, C",
        en: "Centre O and concyclic points A, B, C",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      points: [
        { id: "O", tone: "primary" },
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
      ],
    },
    "g-abo": {
      id: "g-abo",
      caption: {
        "zh-HK": "題幹已知 ∠ABO = 36°",
        en: "Given ∠ABO = 36°",
      },
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "O", b: "B", tone: "primary" },
      ],
      angles: [
        {
          vertex: "B",
          arm1: "A",
          arm2: "O",
          tone: "primary",
          radius: 44,
          label: "36°",
        },
      ],
    },
    "g-boc": {
      id: "g-boc",
      caption: {
        "zh-HK": "題幹已知 ∠BOC = 164°",
        en: "Given ∠BOC = 164°",
      },
      segments: [
        { a: "O", b: "B", tone: "primary" },
        { a: "O", b: "C", tone: "primary" },
      ],
      angles: [
        {
          vertex: "O",
          arm1: "B",
          arm2: "C",
          tone: "primary",
          radius: 28,
          label: "164°",
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-aco",
    caption: {
      "zh-HK": "所求目標角 ∠ACO",
      en: "Target angle ∠ACO",
    },
    segments: [
      { a: "A", b: "C", tone: "target" },
      { a: "O", b: "C", tone: "target" },
    ],
    angles: [
      {
        vertex: "C",
        arm1: "A",
        arm2: "O",
        tone: "target",
        radius: 44,
        label: "?",
      },
    ],
  },
  vertexLabelOffsets: {
    O: [-18, -2],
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
        "zh-HK": "目標角 $\\angle ACO$ 孤立在左側，而已知的 $36^{\\circ}$ 與 $164^{\\circ}$ 都在右側與下方。",
        en: "Target $\\angle ACO$ sits alone on the left, while given $36^{\\circ}$ and $164^{\\circ}$ sit on the right and below.",
      },
      formula: {
        "zh-HK": "目標：$\\angle ACO$（$O$ 是圓心，怎樣把 $A, B, C$ 都放進等腰半徑三角形？）",
        en: "Goal: $\\angle ACO$ ($O$ is the centre — how can we form isosceles radii triangles?)",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "鎖定目標角 ∠ACO",
          en: "Lock target angle ∠ACO",
        },
        segments: [
          { a: "A", b: "C", tone: "target" },
          { a: "O", b: "C", tone: "target" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "O",
            tone: "target",
            radius: 44,
            label: "∠ACO",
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
            vertex: "B",
            arm1: "A",
            arm2: "O",
            tone: "primary",
            radius: 44,
            label: "36°",
          },
          {
            vertex: "O",
            arm1: "B",
            arm2: "C",
            tone: "primary",
            radius: 28,
            label: "164°",
          },
        ],
      },
      checkpoint: {
        id: "cp-q21-aux",
        prompt: {
          "zh-HK": "動動腦：補哪條輔助線，能同時把 $\\angle ACO$ 與 $\\angle ABO$ 放進等腰三角形？",
          en: "Think: which auxiliary line puts both $\\angle ACO$ and $\\angle ABO$ into isosceles triangles?",
        },
        options: [
          {
            id: "opt-bc",
            label: { "zh-HK": "連弦 $BC$", en: "Join chord $BC$" },
            correct: false,
            hint: {
              "zh-HK": "連弦 $BC$ 只封出等腰 $\\triangle OBC$，無法直接把 $\\angle ACO$ 放進半徑等腰三角形，試試從圓心連去頂點 $A$。",
              en: "Joining chord $BC$ only closes isosceles $\\triangle OBC$ and leaves $\\angle ACO$ outside — try linking the centre to $A$.",
            },
          },
          {
            id: "opt-tan",
            label: { "zh-HK": "過 $A$ 作圓的切線", en: "Draw tangent at $A$" },
            correct: false,
            hint: {
              "zh-HK": "題目沒給任何切線角，多畫切線反而徒增未知角；試試利用圓心 $O$ 到圓周等距的性質！",
              en: "No tangent angle is given here — use the equal distance from centre $O$ to the circle instead!",
            },
          },
          {
            id: "opt-oa",
            label: { "zh-HK": "連半徑 $OA$", en: "Join radius $OA$" },
            correct: true,
            hint: {
              "zh-HK": "答對！連起半徑 $OA$，立刻構成 $OA = OC$ 與 $OA = OB$ 兩個等腰三角形！",
              en: "Spot on! Joining radius $OA$ forms two isosceles triangles with $OA = OC$ and $OA = OB$!",
            },
          },
        ],
      },
    },
    {
      id: "s2-aux-oa",
      phase: "setup",
      subtitle: {
        "zh-HK": "畫出關鍵輔助線：連接半徑 $OA$，一線同時封出 $\\triangle OAC$ 與 $\\triangle OAB$。",
        en: "Draw the key auxiliary line: join radius $OA$ to close both $\\triangle OAC$ and $\\triangle OAB$ at once.",
      },
      formula: {
        "zh-HK": "作輔助半徑 $OA$（連接圓心 $O$ 與圓周點 $A$）",
        en: "Construct auxiliary radius $OA$ (connecting centre $O$ to point $A$)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "O", b: "A", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-aux-oa",
        caption: {
          "zh-HK": "作輔助半徑 OA",
          en: "Draw auxiliary radius OA",
        },
        segments: [
          {
            a: "O",
            b: "A",
            tone: "auxiliary",
            dashed: true,
            tickCount: 1,
            tickPos: 0.48,
            label: { "zh-HK": "連 OA", en: "Join OA" },
            labelOffset: [44, 34],
          },
          { a: "O", b: "B", tone: "primary", tickCount: 1 },
          { a: "O", b: "C", tone: "primary", tickCount: 1 },
        ],
        points: [
          { id: "O", tone: "primary" },
          { id: "A", tone: "auxiliary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助半徑 OA", en: "Draw aux radius OA" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          {
            a: "O",
            b: "A",
            tone: "auxiliary",
            dashed: true,
          },
        ],
      },
    },
    {
      id: "s3-isos-oac",
      phase: "setup",
      subtitle: {
        "zh-HK": "在 $\\triangle OAC$ 中，雙半徑 $OA = OC$ 構成等腰三角形，要求 $\\angle ACO$，改求頂部底角 $\\angle OAC$ 就夠！",
        en: "In $\\triangle OAC$, equal radii $OA = OC$ form an isosceles triangle: finding $\\angle OAC$ at the top solves $\\angle ACO$!",
      },
      formula: {
        "zh-HK": "$\\angle ACO \\Longleftarrow \\angle OAC \\quad (OA = OC)$",
        en: "$\\angle ACO \\Longleftarrow \\angle OAC \\quad (OA = OC)$",
      },
      highlight: {
        id: "h-s3-isos-oac",
        caption: {
          "zh-HK": "等腰 △OAC 底角 ∠ACO = ∠OAC",
          en: "Base angles of isosceles △OAC: ∠ACO = ∠OAC",
        },
        polygons: [{ points: ["O", "A", "C"], tone: "secondary" }],
        segments: [
          {
            a: "O",
            b: "A",
            tone: "auxiliary",
            dashed: true,
            tickCount: 1,
            tickPos: 0.48,
          },
          { a: "O", b: "C", tone: "secondary", tickCount: 1 },
          { a: "A", b: "C", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "O",
            tone: "target",
            radius: 44,
            label: "∠ACO",
          },
          {
            vertex: "A",
            arm1: "O",
            arm2: "C",
            tone: "secondary",
            radius: 68,
            label: "∠OAC",
            labelOffset: [-2, 0],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "A", arm2: "O", radius: 44 },
            to: { kind: "angle", vertex: "A", arm1: "O", arm2: "C", radius: 68 },
            tone: "target",
            dashed: true,
            curve: 24,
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
      id: "s4-split-a",
      phase: "setup",
      subtitle: {
        "zh-HK": "看頂點 $A$：半徑 $OA$ 把大角 $\\angle BAC$ 分成左右兩半，求出 $\\angle BAC$ 與 $\\angle OAB$ 相減即得 $\\angle OAC$。",
        en: "At vertex $A$, radius $OA$ splits $\\angle BAC$ into two parts: finding $\\angle BAC$ and $\\angle OAB$ gives $\\angle OAC$.",
      },
      formula: {
        "zh-HK": "$\\angle OAC = \\angle BAC - \\angle OAB$",
        en: "$\\angle OAC = \\angle BAC - \\angle OAB$",
      },
      highlight: {
        id: "h-s4-split-a",
        caption: {
          "zh-HK": "在頂點 A 拆角：∠OAC = ∠BAC − ∠OAB",
          en: "Split at A: ∠OAC = ∠BAC − ∠OAB",
        },
        segments: [
          { a: "A", b: "C", tone: "secondary" },
          { a: "A", b: "B", tone: "primary" },
          { a: "O", b: "A", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "primary",
            radius: 108,
            label: "∠BAC",
            labelOffset: [32, -6],
          },
          {
            vertex: "A",
            arm1: "O",
            arm2: "C",
            tone: "target",
            radius: 68,
            label: "∠OAC",
            labelOffset: [-2, 0],
          },
          {
            vertex: "A",
            arm1: "O",
            arm2: "B",
            tone: "secondary",
            radius: 68,
            label: "∠OAB",
            labelOffset: [2, 0],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "拆成兩角之差", en: "Split into difference" },
        tone: "secondary",
      },
    },
    {
      id: "s5-centre-twice",
      phase: "setup",
      subtitle: {
        "zh-HK": "先找大角 $\\angle BAC$：它與已知圓心角 $\\angle BOC = 164^{\\circ}$ 同對劣弧 $BC$，由圓心角兩倍於圓周角立即可求！",
        en: "First find $\\angle BAC$: it shares minor arc $BC$ with centre angle $\\angle BOC = 164^{\\circ}$, unlocking $\\angle BAC$ directly!",
      },
      formula: {
        "zh-HK": "$\\angle BAC \\Longleftarrow \\dfrac{1}{2}\\angle BOC \\quad (\\text{同對劣弧 } BC)$",
        en: "$\\angle BAC \\Longleftarrow \\dfrac{1}{2}\\angle BOC \\quad (\\text{same minor arc } BC)$",
      },
      highlight: {
        id: "h-s5-centre-twice",
        caption: {
          "zh-HK": "圓心角 ∠BOC 與圓周角 ∠BAC 同對劣弧 BC",
          en: "Centre angle ∠BOC and inscribed angle ∠BAC on minor arc BC",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "B",
            to: "C",
            tone: "secondary",
            major: false,
            label: { "zh-HK": "劣弧 BC", en: "Minor arc BC" },
            labelOffset: [0, 2],
          },
        ],
        segments: [
          { a: "O", b: "B", tone: "primary" },
          { a: "O", b: "C", tone: "primary" },
          { a: "A", b: "B", tone: "secondary" },
          { a: "A", b: "C", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "B",
            arm2: "C",
            tone: "primary",
            radius: 28,
            label: "164°",
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "secondary",
            radius: 108,
            label: "∠BAC",
            labelOffset: [32, -6],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "A",
              arm1: "B",
              arm2: "C",
              radius: 108,
              offset: [32, -6],
            },
            to: { kind: "angle", vertex: "O", arm1: "B", arm2: "C", radius: 28 },
            tone: "secondary",
            dashed: true,
            curve: -44,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓心角兩倍於圓周角",
          en: "∠ at centre twice ∠ at circumference",
        },
        tone: "primary",
      },
    },
    {
      id: "s6-isos-oab",
      phase: "setup",
      subtitle: {
        "zh-HK": "再找右半 $\\angle OAB$：在 $\\triangle OAB$ 中雙半徑 $OA = OB$，底角等於已知的 $36^{\\circ}$！兩路全通，進下半場順推！",
        en: "Next find $\\angle OAB$: equal radii $OA = OB$ make $\\triangle OAB$ isosceles, matching given $36^{\\circ}$! Route complete!",
      },
      formula: {
        "zh-HK": "$\\angle OAB \\Longleftarrow \\angle ABO = 36^{\\circ} \\quad (OA = OB)$",
        en: "$\\angle OAB \\Longleftarrow \\angle ABO = 36^{\\circ} \\quad (OA = OB)$",
      },
      highlight: {
        id: "h-s6-isos-oab",
        caption: {
          "zh-HK": "等腰 △OAB 底角 ∠OAB = ∠ABO = 36°",
          en: "Base angles of isosceles △OAB: ∠OAB = ∠ABO = 36°",
        },
        polygons: [{ points: ["O", "A", "B"], tone: "secondary" }],
        segments: [
          {
            a: "O",
            b: "A",
            tone: "auxiliary",
            dashed: true,
            tickCount: 1,
            tickPos: 0.48,
          },
          { a: "O", b: "B", tone: "primary", tickCount: 1 },
          { a: "A", b: "B", tone: "primary" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "O",
            tone: "primary",
            radius: 44,
            doubleArc: true,
            label: "36°",
          },
          {
            vertex: "A",
            arm1: "O",
            arm2: "B",
            tone: "secondary",
            radius: 68,
            doubleArc: true,
            label: "∠OAB",
            labelOffset: [2, 0],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "O", arm2: "B", radius: 68 },
            to: { kind: "angle", vertex: "B", arm1: "A", arm2: "O", radius: 44 },
            tone: "secondary",
            dashed: true,
            curve: -14,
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

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-bac",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：劣弧 $BC$ 所對的圓心角為 $164^{\\circ}$，由圓心角兩倍於圓周角算出大角 $\\angle BAC$。",
        en: "Step 1: Minor arc $BC$ subtends centre angle $164^{\\circ}$, giving inscribed angle $\\angle BAC$.",
      },
      formula: {
        "zh-HK": "$\\angle BAC = \\dfrac{164^{\\circ}}{2} = 82^{\\circ}$",
        en: "$\\angle BAC = \\dfrac{164^{\\circ}}{2} = 82^{\\circ}$",
      },
      highlight: {
        id: "h-f1-bac",
        caption: {
          "zh-HK": "圓心角兩倍於圓周角得 ∠BAC = 82°",
          en: "Angle at centre twice angle at circumference: ∠BAC = 82°",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "B",
            to: "C",
            tone: "secondary",
            major: false,
            label: { "zh-HK": "劣弧 BC", en: "Minor arc BC" },
            labelOffset: [0, 2],
          },
        ],
        segments: [
          { a: "O", b: "B", tone: "primary" },
          { a: "O", b: "C", tone: "primary" },
          { a: "A", b: "B", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "B",
            arm2: "C",
            tone: "primary",
            radius: 28,
            label: "164°",
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 108,
            label: "82°",
            labelOffset: [26, -4],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "O", arm1: "B", arm2: "C", radius: 28 },
            to: {
              kind: "angle",
              vertex: "A",
              arm1: "B",
              arm2: "C",
              radius: 108,
              offset: [26, -4],
            },
            tone: "derived",
            curve: 44,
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
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 108,
            label: "82°",
            labelOffset: [26, -4],
          },
        ],
      },
    },
    {
      id: "f2-oab",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：在 $\\triangle OAB$ 中，因同圓半徑 $OA = OB$，等腰三角形底角相等，直接得 $\\angle OAB$。",
        en: "Step 2: In $\\triangle OAB$, equal radii $OA = OB$ make it isosceles, giving base angle $\\angle OAB$.",
      },
      formula: {
        "zh-HK": "$\\angle OAB = \\angle ABO = 36^{\\circ}$",
        en: "$\\angle OAB = \\angle ABO = 36^{\\circ}$",
      },
      highlight: {
        id: "h-f2-oab",
        caption: {
          "zh-HK": "等腰 △OAB 底角 ∠OAB = 36°",
          en: "Base angle of isosceles △OAB: ∠OAB = 36°",
        },
        polygons: [{ points: ["O", "A", "B"], tone: "derived" }],
        segments: [
          {
            a: "O",
            b: "A",
            tone: "auxiliary",
            dashed: true,
            tickCount: 1,
            tickPos: 0.48,
          },
          { a: "O", b: "B", tone: "derived", tickCount: 1 },
          { a: "A", b: "B", tone: "derived" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "O",
            tone: "primary",
            radius: 44,
            doubleArc: true,
            label: "36°",
          },
          {
            vertex: "A",
            arm1: "O",
            arm2: "B",
            tone: "derived",
            radius: 68,
            doubleArc: true,
            label: "36°",
            labelOffset: [2, 0],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "A", arm2: "O", radius: 44 },
            to: { kind: "angle", vertex: "A", arm1: "O", arm2: "B", radius: 68 },
            tone: "derived",
            curve: 14,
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
            vertex: "A",
            arm1: "O",
            arm2: "B",
            tone: "derived",
            radius: 68,
            doubleArc: true,
            label: "36°",
            labelOffset: [2, 0],
          },
        ],
      },
    },
    {
      id: "f3-oac",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在頂點 $A$，用大角 $\\angle BAC = 82^{\\circ}$ 減去右半 $\\angle OAB = 36^{\\circ}$，算出 $\\angle OAC$。",
        en: "Step 3: At vertex $A$, subtract right part $\\angle OAB = 36^{\\circ}$ from whole angle $\\angle BAC = 82^{\\circ}$ to get $\\angle OAC$.",
      },
      formula: {
        "zh-HK": "$\\angle OAC = 82^{\\circ} - 36^{\\circ} = 46^{\\circ}$",
        en: "$\\angle OAC = 82^{\\circ} - 36^{\\circ} = 46^{\\circ}$",
      },
      highlight: {
        id: "h-f3-oac",
        caption: {
          "zh-HK": "頂點 A 相減得 ∠OAC = 46°",
          en: "Subtract at A: ∠OAC = 46°",
        },
        segments: [
          { a: "A", b: "C", tone: "derived" },
          { a: "A", b: "B", tone: "secondary" },
          { a: "O", b: "A", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "secondary",
            radius: 108,
            label: "82°",
            labelOffset: [26, -4],
          },
          {
            vertex: "A",
            arm1: "O",
            arm2: "B",
            tone: "secondary",
            radius: 68,
            doubleArc: true,
            label: "36°",
            labelOffset: [2, 0],
          },
          {
            vertex: "A",
            arm1: "O",
            arm2: "C",
            tone: "derived",
            radius: 68,
            label: "46°",
            labelOffset: [-2, 0],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "大角減去子角", en: "Whole minus part" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "A",
            arm1: "O",
            arm2: "C",
            tone: "derived",
            radius: 68,
            label: "46°",
            labelOffset: [-2, 0],
          },
        ],
      },
    },
    {
      id: "f4-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：在 $\\triangle OAC$ 中，雙半徑 $OA = OC$，等腰底角相等，把 $46^{\\circ}$ 送至目標角 $\\angle ACO$！（選 B）",
        en: "Step 4: In $\\triangle OAC$, equal radii $OA = OC$ carry $46^{\\circ}$ directly to target $\\angle ACO$! (Ans: B)",
      },
      formula: {
        "zh-HK": "$\\angle ACO = \\angle OAC = 46^{\\circ}$",
        en: "$\\angle ACO = \\angle OAC = 46^{\\circ}$",
      },
      highlight: {
        id: "h-f4-final",
        caption: {
          "zh-HK": "得出所求角 ∠ACO = 46°",
          en: "Final answer ∠ACO = 46°",
        },
        polygons: [{ points: ["O", "A", "C"], tone: "derived" }],
        segments: [
          {
            a: "O",
            b: "A",
            tone: "auxiliary",
            dashed: true,
            tickCount: 1,
            tickPos: 0.48,
          },
          { a: "O", b: "C", tone: "target", tickCount: 1 },
          { a: "A", b: "C", tone: "target" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "O",
            arm2: "C",
            tone: "derived",
            radius: 68,
            label: "46°",
            labelOffset: [-2, 0],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "O",
            tone: "target",
            radius: 44,
            label: "46°",
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "O", arm2: "C", radius: 68 },
            to: { kind: "angle", vertex: "C", arm1: "A", arm2: "O", radius: 44 },
            tone: "derived",
            curve: -24,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等腰三角形底角",
          en: "base ∠s, isos. △",
        },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "B", arm2: "C" },
        { kind: "angle", vertex: "A", arm1: "O", arm2: "B" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "O",
            tone: "target",
            radius: 44,
            label: "46°",
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "輔助半徑", en: "Aux Radius" },
      text: {
        "zh-HK": "連半徑 $OA$，造出兩隻等腰半徑三角形 $\\triangle OAB$ 與 $\\triangle OAC$",
        en: "Join radius $OA$ to form two isosceles radii triangles $\\triangle OAB$ and $\\triangle OAC$",
      },
    },
    {
      badge: { zh: "求角路線", en: "Angle Route" },
      text: {
        "zh-HK": "由圓心角 $\\angle BOC$ 求大角 $\\angle BAC$，減去底角 $\\angle OAB$ 得 $\\angle OAC$，再轉得 $\\angle ACO$",
        en: "Find $\\angle BAC$ from centre angle $\\angle BOC$, subtract $\\angle OAB$ for $\\angle OAC$, then match $\\angle ACO$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓形見「圓心 $O$＋兩條已知半徑 $OB, OC$」，即刻補連第三條半徑 $OA$ 造出雙等腰三角形，配合圓心角兩倍於圓周角（或圓心同頂角 $360^{\\circ}$），四步輕鬆求出目標角！",
    en: "When a circle shows centre $O$ with two radii $OB, OC$, join the third radius $OA$ to form two isosceles triangles — pair it with the angle at centre theorem (or $360^{\\circ}$ at $O$) for a clean four-step solve!",
  },
};
