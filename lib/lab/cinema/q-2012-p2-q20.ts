import type { LabPrototype } from "../types.ts";

export const Q_2012_P2_Q20: LabPrototype = {
  id: "dse-2012-p2-q20",
  questionId: "dse-2012-p2-q20",
  wave: 6,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2012 P2 Q20 · 圓形求角 · 圓心與多弦折角",
    en: "2012 P2 Q20 · Circle Angles · Centre & Chords",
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
      text: { "zh-HK": "$O$ 是圓 $ABCD$ 的圓心", en: "$O$ is the centre of the circle $ABCD$" },
      givenId: "g-circle",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$\\angle BAO = 28^{\\circ}$", en: "$\\angle BAO = 28^{\\circ}$" },
      givenId: "g-bao",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: { "zh-HK": "$\\angle BCD = 114^{\\circ}$", en: "$\\angle BCD = 114^{\\circ}$" },
      givenId: "g-bcd",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$\\angle CDO = 42^{\\circ}$", en: "$\\angle CDO = 42^{\\circ}$" },
      givenId: "g-cdo",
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
    "g-circle": {
      id: "g-circle",
      caption: { "zh-HK": "圓心 O 與圓周上四點 A, B, C, D", en: "Centre O and concyclic points A, B, C, D" },
      circles: [{ centerId: "O", tone: "primary" }],
      points: [
        { id: "O", tone: "primary" },
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
      ],
    },
    "g-bao": {
      id: "g-bao",
      caption: { "zh-HK": "題幹已知 ∠BAO = 28°", en: "Given ∠BAO = 28°" },
      segments: [
        { a: "B", b: "A", tone: "primary" },
        { a: "A", b: "O", tone: "primary" },
      ],
      angles: [
        { vertex: "A", arm1: "B", arm2: "O", tone: "primary", radius: 36, label: "28°" },
      ],
    },
    "g-bcd": {
      id: "g-bcd",
      caption: { "zh-HK": "題幹已知 ∠BCD = 114°", en: "Given ∠BCD = 114°" },
      segments: [
        { a: "B", b: "C", tone: "primary" },
        { a: "C", b: "D", tone: "primary" },
      ],
      angles: [
        { vertex: "C", arm1: "B", arm2: "D", tone: "primary", radius: 34, label: "114°" },
      ],
    },
    "g-cdo": {
      id: "g-cdo",
      caption: { "zh-HK": "題幹已知 ∠CDO = 42°", en: "Given ∠CDO = 42°" },
      segments: [
        { a: "C", b: "D", tone: "primary" },
        { a: "D", b: "O", tone: "primary" },
      ],
      angles: [
        { vertex: "D", arm1: "C", arm2: "O", tone: "primary", radius: 36, label: "42°" },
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
      { vertex: "B", arm1: "A", arm2: "C", tone: "target", radius: 96, label: "?", labelOffset: [10, -4] },
    ],
  },
  vertexLabelOffsets: {
    O: [-3, 40],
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
        "zh-HK": "目標角 $\\angle ABC$ 懸在上方，而已知的 $28^{\\circ}$ 與 $42^{\\circ}$ 都緊貼圓心 $O$ 引出的半徑 $OA$、$OD$。",
        en: "Target $\\angle ABC$ sits at the top, while given $28^{\\circ}$ and $42^{\\circ}$ sit beside radii $OA$ and $OD$.",
      },
      formula: {
        "zh-HK": "目標：$\\angle ABC$（怎樣把圓心 $O$ 的半徑性質連到頂點 $B$ 與 $C$？）",
        en: "Goal: $\\angle ABC$ (how can we link centre $O$ to vertices $B$ and $C$?)",
      },
      highlight: {
        id: "h-s1-target",
        caption: { "zh-HK": "鎖定目標角 ∠ABC 與圓心 O", en: "Lock target angle ∠ABC and centre O" },
        segments: [
          { a: "A", b: "B", tone: "target" },
          { a: "B", b: "C", tone: "target" },
          { a: "O", b: "A", tone: "primary" },
          { a: "O", b: "D", tone: "primary" },
        ],
        points: [{ id: "O", tone: "primary" }],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "target", radius: 34, label: "∠ABC" },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定目標角", en: "Target angle" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "A", arm1: "B", arm2: "O", tone: "primary", radius: 36, label: "28°" },
          { vertex: "C", arm1: "B", arm2: "D", tone: "primary", radius: 34, label: "114°" },
          { vertex: "D", arm1: "C", arm2: "O", tone: "primary", radius: 36, label: "42°" },
        ],
      },
      checkpoint: {
        id: "cp-q20-aux",
        prompt: {
          "zh-HK": "動動腦：加畫哪組輔助線，可以把圓心 $O$ 旁的 $28^{\\circ}$ 與 $42^{\\circ}$ 傳去 $\\angle ABC$？",
          en: "Think: which auxiliary lines carry $28^{\\circ}$ and $42^{\\circ}$ near centre $O$ toward $\\angle ABC$?",
        },
        options: [
          {
            id: "opt-ac",
            label: { "zh-HK": "連弦 $AC$", en: "Join chord $AC$" },
            correct: false,
            hint: {
              "zh-HK": "弦 $AC$ 不經過圓心 $O$，無法直接用到 $OA$ 與 $OD$ 等長的半徑性質。",
              en: "Chord $AC$ misses centre $O$, so it cannot use the equal radii $OA$ and $OD$.",
            },
          },
          {
            id: "opt-bd",
            label: { "zh-HK": "連弦 $BD$", en: "Join chord $BD$" },
            correct: false,
            hint: {
              "zh-HK": "弦 $BD$ 同樣不經過圓心 $O$，未能把 $28^{\\circ}$ 與 $42^{\\circ}$ 放進等腰三角形。",
              en: "Chord $BD$ also misses centre $O$, leaving $28^{\\circ}$ and $42^{\\circ}$ out of isosceles triangles.",
            },
          },
          {
            id: "opt-ob-oc",
            label: { "zh-HK": "連半徑 $OB$ 與 $OC$", en: "Join radii $OB$ and $OC$" },
            correct: true,
            hint: {
              "zh-HK": "答對！連起半徑 $OB$ 與 $OC$，即可圍出三個等腰三角形，把已知角一路傳去 $\\angle ABC$！",
              en: "Spot on! Joining radii $OB$ and $OC$ forms three isosceles triangles linking the givens to $\\angle ABC$!",
            },
          },
        ],
      },
    },
    {
      id: "s2-aux-ob",
      phase: "setup",
      subtitle: {
        "zh-HK": "先作第一條輔助線：連接半徑 $OB$，把目標角 $\\angle ABC$ 拆開，同時圍出 $\\triangle OAB$。",
        en: "First auxiliary line: join radius $OB$ to split target $\\angle ABC$ and close $\\triangle OAB$.",
      },
      formula: {
        "zh-HK": "作輔助半徑 $OB$（連起圓心 $O$ 與頂點 $B$）",
        en: "Construct auxiliary radius $OB$ (connecting centre $O$ to vertex $B$)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "O", b: "B", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-aux-ob",
        caption: { "zh-HK": "作輔助半徑 OB", en: "Draw auxiliary radius OB" },
        segments: [
          {
            a: "O",
            b: "B",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 OB", en: "Join OB" },
            labelOffset: [-34, 0],
          },
          { a: "O", b: "A", tone: "primary" },
          { a: "A", b: "B", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助半徑 OB", en: "Draw aux radius OB" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "O", b: "B", tone: "auxiliary", dashed: true },
        ],
      },
    },
    {
      id: "s3-split-b",
      phase: "setup",
      subtitle: {
        "zh-HK": "在點 $B$ 處，半徑 $OB$ 把大角 $\\angle ABC$ 分成兩份：分別找 $\\angle ABO$ 與 $\\angle OBC$ 再相加。",
        en: "At vertex $B$, radius $OB$ splits $\\angle ABC$ into two parts: find $\\angle ABO$ and $\\angle OBC$, then add.",
      },
      formula: {
        "zh-HK": "$\\angle ABC = \\angle ABO + \\angle OBC$",
        en: "$\\angle ABC = \\angle ABO + \\angle OBC$",
      },
      highlight: {
        id: "h-s3-split-b",
        caption: { "zh-HK": "在點 B 拆角：∠ABC = ∠ABO + ∠OBC", en: "Split at B: ∠ABC = ∠ABO + ∠OBC" },
        segments: [
          { a: "A", b: "B", tone: "target" },
          { a: "B", b: "C", tone: "target" },
          { a: "O", b: "B", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "target", radius: 96, label: "∠ABC", labelOffset: [10, -4] },
          { vertex: "B", arm1: "A", arm2: "O", tone: "primary", radius: 56, label: "∠ABO" },
          { vertex: "B", arm1: "O", arm2: "C", tone: "secondary", radius: 48, label: "∠OBC" },
        ],
      },
      callout: {
        custom: { "zh-HK": "拆成兩角之和", en: "Split into sum of angles" },
        tone: "target",
      },
    },
    {
      id: "s4-isos-oab",
      phase: "setup",
      subtitle: {
        "zh-HK": "先找左半 $\\angle ABO$：雙半徑 $OA = OB$ 構成等腰 $\\triangle OAB$，底角直接接上已知的 $28^{\\circ}$！",
        en: "First find $\\angle ABO$: equal radii $OA = OB$ make $\\triangle OAB$ isosceles, linking straight to $28^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$OA = OB \\Longrightarrow \\angle ABO \\Longleftarrow \\angle BAO = 28^{\\circ}$",
        en: "$OA = OB \\Longrightarrow \\angle ABO \\Longleftarrow \\angle BAO = 28^{\\circ}$",
      },
      highlight: {
        id: "h-s4-isos-oab",
        caption: { "zh-HK": "等腰 △OAB 鎖定 ∠ABO = ∠BAO", en: "Isosceles △OAB links ∠ABO = ∠BAO" },
        polygons: [{ points: ["O", "A", "B"], tone: "primary" }],
        segments: [
          { a: "O", b: "A", tone: "primary", tickCount: 1 },
          { a: "O", b: "B", tone: "auxiliary", dashed: true, tickCount: 1 },
          { a: "A", b: "B", tone: "primary" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "O", tone: "primary", radius: 36, doubleArc: true, label: "28°", labelOffset: [3, -3] },
          { vertex: "B", arm1: "A", arm2: "O", tone: "secondary", radius: 56, doubleArc: true, label: "∠ABO", labelOffset: [0, 4] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "A", arm2: "O", radius: 56 },
            to: { kind: "angle", vertex: "A", arm1: "B", arm2: "O", radius: 36 },
            tone: "secondary",
            dashed: true,
            curve: -36,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等腰三角形底角",
          en: "base ∠s, isos. △",
        },
        tone: "primary",
      },
    },
    {
      id: "s5-aux-oc",
      phase: "setup",
      subtitle: {
        "zh-HK": "再作第二條輔助線：連接半徑 $OC$，一次圍出 $\\triangle OBC$ 與 $\\triangle OCD$，接通右側兩隻已知角！",
        en: "Second auxiliary line: join radius $OC$ to close both $\\triangle OBC$ and $\\triangle OCD$!",
      },
      formula: {
        "zh-HK": "作輔助半徑 $OC$（連起圓心 $O$ 與頂點 $C$）",
        en: "Construct auxiliary radius $OC$ (connecting centre $O$ to vertex $C$)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "O", b: "C", dashed: true, stroke: "#059669" },
        { op: "remove", type: "angleArc", id: "arc_0013" },
      ],
      highlight: {
        id: "h-s5-aux-oc",
        caption: { "zh-HK": "作輔助半徑 OC", en: "Draw auxiliary radius OC" },
        segments: [
          {
            a: "O",
            b: "C",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 OC", en: "Join OC" },
            labelOffset: [26, 22],
          },
          { a: "O", b: "B", tone: "auxiliary", dashed: true },
          { a: "O", b: "D", tone: "primary" },
          { a: "B", b: "C", tone: "primary" },
          { a: "C", b: "D", tone: "primary" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "D" },
      ],
      callout: {
        custom: { "zh-HK": "作輔助半徑 OC", en: "Draw aux radius OC" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "O", b: "C", tone: "auxiliary", dashed: true },
        ],
      },
    },
    {
      id: "s6-isos-obc",
      phase: "setup",
      subtitle: {
        "zh-HK": "找右半 $\\angle OBC$：雙半徑 $OB = OC$ 令 $\\triangle OBC$ 等腰，改求它的另一底角 $\\angle BCO$！",
        en: "To find $\\angle OBC$: equal radii $OB = OC$ make $\\triangle OBC$ isosceles, so find its other base angle $\\angle BCO$!",
      },
      formula: {
        "zh-HK": "$OB = OC \\Longrightarrow \\angle OBC \\Longleftarrow \\angle BCO$",
        en: "$OB = OC \\Longrightarrow \\angle OBC \\Longleftarrow \\angle BCO$",
      },
      highlight: {
        id: "h-s6-isos-obc",
        caption: { "zh-HK": "等腰 △OBC 鎖定 ∠OBC = ∠BCO", en: "Isosceles △OBC links ∠OBC = ∠BCO" },
        polygons: [{ points: ["O", "B", "C"], tone: "secondary" }],
        segments: [
          { a: "O", b: "B", tone: "auxiliary", dashed: true, tickCount: 1 },
          { a: "O", b: "C", tone: "auxiliary", dashed: true, tickCount: 1 },
          { a: "B", b: "C", tone: "secondary" },
        ],
        angles: [
          { vertex: "B", arm1: "O", arm2: "C", tone: "secondary", radius: 48, doubleArc: true, label: "∠OBC", labelOffset: [3, 3] },
          { vertex: "C", arm1: "B", arm2: "O", tone: "secondary", radius: 46, doubleArc: true, label: "∠BCO", labelOffset: [-4, 1] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "O", arm2: "C", radius: 48 },
            to: { kind: "angle", vertex: "C", arm1: "B", arm2: "O", radius: 46 },
            tone: "secondary",
            dashed: true,
            curve: 32,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "D" },
      ],
      callout: {
        theorem: {
          zh: "等腰三角形底角",
          en: "base ∠s, isos. △",
        },
        tone: "secondary",
      },
    },
    {
      id: "s7-split-c",
      phase: "setup",
      subtitle: {
        "zh-HK": "在點 $C$ 處，半徑 $OC$ 把大角 $\\angle BCD = 114^{\\circ}$ 拆開：只差 $\\angle OCD$ 就能相減算出 $\\angle BCO$。",
        en: "At vertex $C$, radius $OC$ splits $\\angle BCD = 114^{\\circ}$: finding $\\angle OCD$ gives $\\angle BCO$ by subtraction.",
      },
      formula: {
        "zh-HK": "$\\angle BCO = \\angle BCD - \\angle OCD = 114^{\\circ} - \\angle OCD$",
        en: "$\\angle BCO = \\angle BCD - \\angle OCD = 114^{\\circ} - \\angle OCD$",
      },
      highlight: {
        id: "h-s7-split-c",
        caption: { "zh-HK": "在點 C 拆角：∠BCO = 114° − ∠OCD", en: "Split at C: ∠BCO = 114° − ∠OCD" },
        segments: [
          { a: "B", b: "C", tone: "primary" },
          { a: "C", b: "D", tone: "primary" },
          { a: "O", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "D", tone: "primary", radius: 96, label: "114°", labelOffset: [10, 10] },
          { vertex: "C", arm1: "B", arm2: "O", tone: "secondary", radius: 46, label: "∠BCO" },
          { vertex: "C", arm1: "O", arm2: "D", tone: "secondary", radius: 52, label: "∠OCD" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "D" },
      ],
      callout: {
        custom: { "zh-HK": "拆成兩角之差", en: "Split into difference" },
        tone: "secondary",
      },
    },
    {
      id: "s8-isos-ocd",
      phase: "setup",
      subtitle: {
        "zh-HK": "最後看 $\\triangle OCD$：雙半徑 $OC = OD$ 構成等腰三角形，$\\angle OCD$ 直接接上 $42^{\\circ}$！路線全通！",
        en: "Finally in $\\triangle OCD$: equal radii $OC = OD$ make it isosceles, linking $\\angle OCD$ to $42^{\\circ}$! Route complete!",
      },
      formula: {
        "zh-HK": "$OC = OD \\Longrightarrow \\angle OCD \\Longleftarrow \\angle CDO = 42^{\\circ}$",
        en: "$OC = OD \\Longrightarrow \\angle OCD \\Longleftarrow \\angle CDO = 42^{\\circ}$",
      },
      highlight: {
        id: "h-s8-isos-ocd",
        caption: { "zh-HK": "等腰 △OCD 鎖定 ∠OCD = ∠CDO", en: "Isosceles △OCD links ∠OCD = ∠CDO" },
        polygons: [{ points: ["O", "C", "D"], tone: "primary" }],
        segments: [
          { a: "O", b: "C", tone: "auxiliary", dashed: true, tickCount: 1 },
          { a: "O", b: "D", tone: "primary", tickCount: 1 },
          { a: "C", b: "D", tone: "primary" },
        ],
        angles: [
          { vertex: "C", arm1: "O", arm2: "D", tone: "secondary", radius: 52, doubleArc: true, label: "∠OCD", labelOffset: [-2, 4] },
          { vertex: "D", arm1: "C", arm2: "O", tone: "primary", radius: 36, doubleArc: true, label: "42°", labelOffset: [-3, -3] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "O", arm2: "D", radius: 52 },
            to: { kind: "angle", vertex: "D", arm1: "C", arm2: "O", radius: 36 },
            tone: "secondary",
            dashed: true,
            curve: 32,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "D" },
      ],
      callout: {
        theorem: {
          zh: "等腰三角形底角",
          en: "base ∠s, isos. △",
        },
        tone: "primary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame) ─────────
    {
      id: "f1-abo",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：在等腰 $\\triangle OAB$ 中（$OA = OB$），由等腰三角形底角相等，把 $28^{\\circ}$ 搬去 $\\angle ABO$。",
        en: "Step 1: In isosceles $\\triangle OAB$ ($OA = OB$), equal base angles carry $28^{\\circ}$ to $\\angle ABO$.",
      },
      formula: {
        "zh-HK": "$\\angle ABO = \\angle BAO = 28^{\\circ}$",
        en: "$\\angle ABO = \\angle BAO = 28^{\\circ}$",
      },
      highlight: {
        id: "h-f1-abo",
        caption: { "zh-HK": "等腰 △OAB 底角得 ∠ABO = 28°", en: "Base angles of isosceles △OAB give ∠ABO = 28°" },
        polygons: [{ points: ["O", "A", "B"], tone: "derived" }],
        segments: [
          { a: "O", b: "A", tone: "derived", tickCount: 1 },
          { a: "O", b: "B", tone: "auxiliary", dashed: true, tickCount: 1 },
          { a: "A", b: "B", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "O", tone: "primary", radius: 36, doubleArc: true, label: "28°", labelOffset: [3, -3] },
          { vertex: "B", arm1: "A", arm2: "O", tone: "derived", radius: 52, doubleArc: true, label: "28°", labelOffset: [0, 4] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "B", arm2: "O", radius: 36 },
            to: { kind: "angle", vertex: "B", arm1: "A", arm2: "O", radius: 52 },
            tone: "derived",
            curve: 36,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "D" },
      ],
      callout: {
        theorem: {
          zh: "等腰三角形底角",
          en: "base ∠s, isos. △",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "B", arm1: "A", arm2: "O", tone: "derived", radius: 52, label: "28°" },
        ],
      },
    },
    {
      id: "f2-ocd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：在等腰 $\\triangle OCD$ 中（$OC = OD$），同樣由等腰三角形底角相等，把 $42^{\\circ}$ 搬去 $\\angle OCD$。",
        en: "Step 2: In isosceles $\\triangle OCD$ ($OC = OD$), equal base angles carry $42^{\\circ}$ to $\\angle OCD$.",
      },
      formula: {
        "zh-HK": "$\\angle OCD = \\angle CDO = 42^{\\circ}$",
        en: "$\\angle OCD = \\angle CDO = 42^{\\circ}$",
      },
      highlight: {
        id: "h-f2-ocd",
        caption: { "zh-HK": "等腰 △OCD 底角得 ∠OCD = 42°", en: "Base angles of isosceles △OCD give ∠OCD = 42°" },
        polygons: [{ points: ["O", "C", "D"], tone: "derived" }],
        segments: [
          { a: "O", b: "C", tone: "auxiliary", dashed: true, tickCount: 1 },
          { a: "O", b: "D", tone: "derived", tickCount: 1 },
          { a: "C", b: "D", tone: "derived" },
        ],
        angles: [
          { vertex: "D", arm1: "C", arm2: "O", tone: "primary", radius: 36, doubleArc: true, label: "42°", labelOffset: [-3, -3] },
          { vertex: "C", arm1: "O", arm2: "D", tone: "derived", radius: 52, doubleArc: true, label: "42°", labelOffset: [-2, 4] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "C", arm2: "O", radius: 36 },
            to: { kind: "angle", vertex: "C", arm1: "O", arm2: "D", radius: 52 },
            tone: "derived",
            curve: -32,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "D" },
      ],
      callout: {
        theorem: {
          zh: "等腰三角形底角",
          en: "base ∠s, isos. △",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "C", arm1: "O", arm2: "D", tone: "derived", radius: 52, label: "42°" },
        ],
      },
    },
    {
      id: "f3-bco",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：回到點 $C$，用大角 $\\angle BCD = 114^{\\circ}$ 減去 $\\angle OCD = 42^{\\circ}$，算出 $\\angle BCO$。",
        en: "Step 3: At vertex $C$, subtract $\\angle OCD = 42^{\\circ}$ from $\\angle BCD = 114^{\\circ}$ to find $\\angle BCO$.",
      },
      formula: {
        "zh-HK": "$\\angle BCO = 114^{\\circ} - 42^{\\circ} = 72^{\\circ}$",
        en: "$\\angle BCO = 114^{\\circ} - 42^{\\circ} = 72^{\\circ}$",
      },
      highlight: {
        id: "h-f3-bco",
        caption: { "zh-HK": "點 C 兩角相減得 ∠BCO = 72°", en: "Angle subtraction at C gives ∠BCO = 72°" },
        segments: [
          { a: "B", b: "C", tone: "derived" },
          { a: "C", b: "D", tone: "secondary" },
          { a: "O", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "D", tone: "primary", radius: 96, label: "114°", labelOffset: [10, 10] },
          { vertex: "C", arm1: "O", arm2: "D", tone: "secondary", radius: 52, label: "42°" },
          { vertex: "C", arm1: "B", arm2: "O", tone: "derived", radius: 46, label: "72°" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "D" },
      ],
      callout: {
        custom: { "zh-HK": "兩角相減求角", en: "Angle subtraction" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "C", arm1: "B", arm2: "O", tone: "derived", radius: 46, label: "72°" },
        ],
      },
    },
    {
      id: "f4-obc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：在等腰 $\\triangle OBC$ 中（$OB = OC$），由等腰三角形底角相等，把 $72^{\\circ}$ 搬去 $\\angle OBC$。",
        en: "Step 4: In isosceles $\\triangle OBC$ ($OB = OC$), equal base angles carry $72^{\\circ}$ over to $\\angle OBC$.",
      },
      formula: {
        "zh-HK": "$\\angle OBC = \\angle BCO = 72^{\\circ}$",
        en: "$\\angle OBC = \\angle BCO = 72^{\\circ}$",
      },
      highlight: {
        id: "h-f4-obc",
        caption: { "zh-HK": "等腰 △OBC 底角得 ∠OBC = 72°", en: "Base angles of isosceles △OBC give ∠OBC = 72°" },
        polygons: [{ points: ["O", "B", "C"], tone: "derived" }],
        segments: [
          { a: "O", b: "B", tone: "auxiliary", dashed: true, tickCount: 1 },
          { a: "O", b: "C", tone: "auxiliary", dashed: true, tickCount: 1 },
          { a: "B", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "O", tone: "secondary", radius: 46, doubleArc: true, label: "72°", labelOffset: [-4, 1] },
          { vertex: "B", arm1: "O", arm2: "C", tone: "derived", radius: 48, doubleArc: true, label: "72°", labelOffset: [3, 3] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "B", arm2: "O", radius: 46 },
            to: { kind: "angle", vertex: "B", arm1: "O", arm2: "C", radius: 48 },
            tone: "derived",
            curve: -32,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "D" },
        { kind: "angle", vertex: "C", arm1: "O", arm2: "D" },
      ],
      callout: {
        theorem: {
          zh: "等腰三角形底角",
          en: "base ∠s, isos. △",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "B", arm1: "O", arm2: "C", tone: "derived", radius: 48, label: "72°" },
        ],
      },
    },
    {
      id: "f5-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：回到點 $B$，把兩隻子角 $28^{\\circ}$ 與 $72^{\\circ}$ 相加，即得目標角 $\\angle ABC = 100^{\\circ}$！（選 C）",
        en: "Step 5: Back at vertex $B$, add $28^{\\circ}$ and $72^{\\circ}$ to get target $\\angle ABC = 100^{\\circ}$! (Ans: C)",
      },
      formula: {
        "zh-HK": "$\\angle ABC = 28^{\\circ} + 72^{\\circ} = 100^{\\circ}$",
        en: "$\\angle ABC = 28^{\\circ} + 72^{\\circ} = 100^{\\circ}$",
      },
      highlight: {
        id: "h-f5-final",
        caption: { "zh-HK": "得出所求角 ∠ABC = 100°", en: "Final answer ∠ABC = 100°" },
        segments: [
          { a: "A", b: "B", tone: "target" },
          { a: "B", b: "C", tone: "target" },
          { a: "O", b: "B", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "target", radius: 96, label: "100°", labelOffset: [10, -4] },
          { vertex: "B", arm1: "A", arm2: "O", tone: "secondary", radius: 52, label: "28°" },
          { vertex: "B", arm1: "O", arm2: "C", tone: "secondary", radius: 48, label: "72°" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "D" },
        { kind: "angle", vertex: "C", arm1: "B", arm2: "O" },
        { kind: "angle", vertex: "C", arm1: "O", arm2: "D" },
      ],
      callout: {
        custom: { "zh-HK": "兩角相加求角", en: "Angle addition" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "target", radius: 96, label: "100°", labelOffset: [10, -4] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "輔助半徑", en: "Aux Radii" },
      text: {
        "zh-HK": "連半徑 $OB$ 與 $OC$，把目標角 $\\angle ABC$ 拆成 $\\angle ABO + \\angle OBC$，同時構成三個雙半徑等腰三角形",
        en: "Join radii $OB$ and $OC$ to split target $\\angle ABC = \\angle ABO + \\angle OBC$ and form three isosceles triangles of radii",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓形見「圓心 $O$ ＋兩條半徑＋折線多角」：補齊半徑 $OB$ 與 $OC$，拆出三個等腰三角形連續轉角（$28^{\\circ}$、$42^{\\circ} \\to 72^{\\circ}$），最後在點 $B$ 一加即得 $100^{\\circ}$，全程免設未知數！",
    en: "When a circle pairs centre $O$ with outer chords, joining radii $OB$ and $OC$ forms three isosceles triangles ($28^{\\circ}$, $42^{\\circ} \\to 72^{\\circ}$), giving $\\angle ABC = 28^{\\circ} + 72^{\\circ} = 100^{\\circ}$ with zero algebra.",
  },
};
