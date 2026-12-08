import type { LabPrototype } from "../types.ts";

export const Q_2026_P2_Q25: LabPrototype = {
  id: "dse-2026-p2-q25",
  questionId: "dse-2026-p2-q25",
  wave: 5,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2026 P2 Q25 · 圓形求角 · 圓心與交弦",
    en: "2026 P2 Q25 · Circle Angles · Centre & Intersecting Lines",
  },
  topicTag: {
    "zh-HK": "cp-11 圓的基本性質",
    en: "cp-11 Basic Properties of Circles",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$O$ 是圓 $PQRS$ 的圓心", en: "$O$ is the centre of the circle $PQRS$" },
      givenId: "g-circle",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: { "zh-HK": "$PR$ 與 $OQ$ 相交於點 $T$", en: "$PR$ and $OQ$ intersect at $T$" },
      givenId: "g-intersect",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$\\angle POT = 82^{\\circ}$", en: "$\\angle POT = 82^{\\circ}$" },
      givenId: "g-pot",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$\\angle PTQ = 104^{\\circ}$", en: "$\\angle PTQ = 104^{\\circ}$" },
      givenId: "g-ptq",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle QSR =$", en: "$\\angle QSR =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-circle": {
      id: "g-circle",
      caption: { "zh-HK": "圓心 O 與圓周上四點 P, Q, R, S", en: "Centre O and concyclic points P, Q, R, S" },
      circles: [{ centerId: "O", tone: "primary" }],
      points: [
        { id: "O", tone: "primary" },
        { id: "P", tone: "primary" },
        { id: "Q", tone: "primary" },
        { id: "R", tone: "primary" },
        { id: "S", tone: "primary" },
      ],
    },
    "g-intersect": {
      id: "g-intersect",
      caption: { "zh-HK": "PR 與 OQ 相交於點 T", en: "PR and OQ intersect at T" },
      segments: [
        { a: "P", b: "R", tone: "primary" },
        { a: "O", b: "Q", tone: "primary" },
      ],
      points: [{ id: "T", tone: "primary" }],
    },
    "g-pot": {
      id: "g-pot",
      caption: { "zh-HK": "題幹已知 ∠POT = 82°", en: "Given ∠POT = 82°" },
      segments: [
        { a: "O", b: "P", tone: "primary" },
        { a: "O", b: "T", tone: "primary" },
      ],
      angles: [
        { vertex: "O", arm1: "P", arm2: "T", tone: "primary", radius: 22, label: "82°" },
      ],
    },
    "g-ptq": {
      id: "g-ptq",
      caption: { "zh-HK": "題幹已知 ∠PTQ = 104°", en: "Given ∠PTQ = 104°" },
      segments: [
        { a: "P", b: "T", tone: "primary" },
        { a: "T", b: "Q", tone: "primary" },
      ],
      angles: [
        { vertex: "T", arm1: "P", arm2: "Q", tone: "primary", radius: 28, label: "104°", labelOffset: [0, 6] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-qsr",
    caption: { "zh-HK": "所求目標角 ∠QSR", en: "Target angle ∠QSR" },
    segments: [
      { a: "S", b: "Q", tone: "target" },
      { a: "S", b: "R", tone: "target" },
    ],
    angles: [
      { vertex: "S", arm1: "Q", arm2: "R", tone: "target", radius: 38, label: "?", labelOffset: [2, 0] },
    ],
  },
  vertexLabelOffsets: {
    T: [-6, -2],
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
        "zh-HK": "目標角 $\\angle QSR$ 對著弧 $QR$，但已知的 $82^{\\circ}$ 與 $104^{\\circ}$ 都在右側 $O, P, T, Q$ 附近。",
        en: "Target $\\angle QSR$ stands on arc $QR$, while given $82^{\\circ}$ and $104^{\\circ}$ sit near $O, P, T, Q$.",
      },
      formula: {
        "zh-HK": "目標：$\\angle QSR$（對著弧 $QR$，怎樣把它搬去點 $P$ 附近？）",
        en: "Goal: $\\angle QSR$ (on arc $QR$ — how can we transfer it near $P$?)",
      },
      highlight: {
        id: "h-s1-target",
        caption: { "zh-HK": "鎖定目標角 ∠QSR 與所對弧 QR", en: "Lock target angle ∠QSR on arc QR" },
        circleArcs: [
          {
            centerId: "O",
            from: "Q",
            to: "R",
            tone: "secondary",
            label: { "zh-HK": "弧 QR", en: "Arc QR" },
            labelOffset: [10, 0],
          },
        ],
        segments: [
          { a: "S", b: "Q", tone: "target" },
          { a: "S", b: "R", tone: "target" },
        ],
        angles: [
          { vertex: "S", arm1: "Q", arm2: "R", tone: "target", radius: 38, label: "∠QSR", labelOffset: [4, 0] },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定目標角", en: "Target angle" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "O", arm1: "P", arm2: "T", tone: "primary", radius: 22, label: "82°" },
          { vertex: "T", arm1: "P", arm2: "Q", tone: "primary", radius: 28, label: "104°", labelOffset: [0, 6] },
        ],
      },
      checkpoint: {
        id: "cp-q25-aux",
        prompt: {
          "zh-HK": "動動腦：連哪條輔助線，既能把 $\\angle QSR$ 搬去點 $P$，又能圍出以 $O$ 為頂點的等腰三角形？",
          en: "Think: which auxiliary line transfers $\\angle QSR$ to vertex $P$ and closes an isosceles triangle at $O$?",
        },
        options: [
          {
            id: "opt-qr",
            label: { "zh-HK": "連弦 $QR$", en: "Join chord $QR$" },
            correct: false,
            hint: {
              "zh-HK": "連 $QR$ 只是把弧 $QR$ 封成弦，無法在點 $P$ 做出對著弧 $QR$ 的圓周角。",
              en: "Joining $QR$ only closes the chord across arc $QR$ — it does not form an inscribed angle at $P$.",
            },
          },
          {
            id: "opt-pq",
            label: { "zh-HK": "連弦 $PQ$", en: "Join chord $PQ$" },
            correct: true,
            hint: {
              "zh-HK": "答對！連 $PQ$ 既做出對著弧 $QR$ 的 $\\angle QPR$，又圍出雙半徑等腰 $\\triangle OPQ$！",
              en: "Spot on! Joining $PQ$ forms $\\angle QPR$ on arc $QR$ and closes isosceles $\\triangle OPQ$!",
            },
          },
          {
            id: "opt-os",
            label: { "zh-HK": "連半徑 $OS$", en: "Join radius $OS$" },
            correct: false,
            hint: {
              "zh-HK": "$OS$ 落在圖的左側，遠離已知的 $82^{\\circ}$ 與 $104^{\\circ}$，試試連起兩條已知半徑的端點！",
              en: "Radius $OS$ lies on the left away from $82^{\\circ}$ and $104^{\\circ}$ — try joining the endpoints of the two drawn radii!",
            },
          },
        ],
      },
    },
    {
      id: "s2-aux-pq",
      phase: "setup",
      subtitle: {
        "zh-HK": "先畫出關鍵輔助線：連接弦 $PQ$，一線兩得——接出 $\\angle QPR$，同時封閉 $\\triangle OPQ$。",
        en: "Draw the key auxiliary line: join chord $PQ$ to form $\\angle QPR$ and close $\\triangle OPQ$ at once.",
      },
      formula: {
        "zh-HK": "作輔助弦 $PQ$（連起圓上兩點 $P$ 與 $Q$）",
        en: "Construct auxiliary chord $PQ$ (connecting $P$ and $Q$ on the circle)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "P", b: "Q", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-aux-pq",
        caption: { "zh-HK": "作輔助線 PQ", en: "Draw auxiliary chord PQ" },
        segments: [
          {
            a: "P",
            b: "Q",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 PQ", en: "Join PQ" },
            labelOffset: [4, 18],
          },
          { a: "O", b: "P", tone: "primary" },
          { a: "O", b: "Q", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助線 PQ", en: "Draw aux chord PQ" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          {
            a: "P",
            b: "Q",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 PQ", en: "Join PQ" },
            labelOffset: [4, 18],
          },
        ],
      },
    },
    {
      id: "s3-same-seg",
      phase: "setup",
      subtitle: {
        "zh-HK": "$\\angle QSR$ 與 $\\angle QPR$ 對著同一條弧 $QR$，改求 $\\angle QPR$ 就等於答案！",
        en: "$\\angle QSR$ and $\\angle QPR$ subtend the same arc $QR$, so finding $\\angle QPR$ solves the target!",
      },
      formula: {
        "zh-HK": "$\\angle QSR \\Longleftarrow \\angle QPR$",
        en: "$\\angle QSR \\Longleftarrow \\angle QPR$",
      },
      highlight: {
        id: "h-s3-same-seg",
        caption: { "zh-HK": "同弧 QR 上的圓周角 ∠QSR = ∠QPR", en: "Angles in the same segment on arc QR" },
        circleArcs: [
          {
            centerId: "O",
            from: "Q",
            to: "R",
            tone: "secondary",
            label: { "zh-HK": "同弧 QR", en: "Arc QR" },
            labelOffset: [10, 0],
          },
        ],
        segments: [
          { a: "S", b: "Q", tone: "target" },
          { a: "S", b: "R", tone: "target" },
          { a: "P", b: "R", tone: "secondary" },
          { a: "P", b: "Q", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "S", arm1: "Q", arm2: "R", tone: "target", radius: 38, label: "∠QSR", labelOffset: [4, 0] },
          { vertex: "P", arm1: "Q", arm2: "R", tone: "secondary", radius: 44, label: "∠QPR", labelOffset: [2, 2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "S", arm1: "Q", arm2: "R", radius: 38, offset: [2, 14] },
            to: { kind: "angle", vertex: "P", arm1: "Q", arm2: "R", radius: 44, offset: [-18, -10] },
            tone: "target",
            dashed: true,
            curve: 44,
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
    {
      id: "s4-split-p",
      phase: "setup",
      subtitle: {
        "zh-HK": "在點 $P$ 處，$PT$ 把大角 $\\angle OPQ$ 拆開：分別求出 $\\angle OPQ$ 與 $\\angle OPT$，相減即得 $\\angle QPR$。",
        en: "At vertex $P$, $PT$ splits $\\angle OPQ$: finding $\\angle OPQ$ and $\\angle OPT$ gives $\\angle QPR$ by subtraction.",
      },
      formula: {
        "zh-HK": "$\\angle QPR = \\angle OPQ - \\angle OPT$",
        en: "$\\angle QPR = \\angle OPQ - \\angle OPT$",
      },
      highlight: {
        id: "h-s4-split-p",
        caption: { "zh-HK": "在點 P 拆角：∠QPR = ∠OPQ − ∠OPT", en: "Split at P: ∠QPR = ∠OPQ − ∠OPT" },
        segments: [
          { a: "O", b: "P", tone: "primary" },
          { a: "P", b: "R", tone: "secondary" },
          { a: "P", b: "Q", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "P", arm1: "O", arm2: "Q", tone: "primary", radius: 120, label: "∠OPQ", labelOffset: [10, 8] },
          { vertex: "P", arm1: "O", arm2: "T", tone: "secondary", radius: 58, label: "∠OPT", labelOffset: [5, -5] },
          { vertex: "P", arm1: "Q", arm2: "R", tone: "target", radius: 44, label: "∠QPR", labelOffset: [8, 2] },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "T", arm1: "P", arm2: "Q" },
      ],
      callout: {
        custom: { "zh-HK": "拆成兩角之差", en: "Split into difference" },
        tone: "secondary",
      },
    },
    {
      id: "s5-isos-opq",
      phase: "setup",
      subtitle: {
        "zh-HK": "先找 $\\angle OPQ$：$O$ 是圓心，雙半徑 $OP = OQ$ 令 $\\triangle OPQ$ 等腰，頂角 $82^{\\circ}$ 已知，底角立刻可求！",
        en: "First find $\\angle OPQ$: radii $OP = OQ$ make $\\triangle OPQ$ isosceles with known apex $82^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$OP = OQ\\ \\text{（半徑）} \\Longrightarrow \\text{在等腰 } \\triangle OPQ \\text{ 可先求 } \\angle OPQ$",
        en: "$OP = OQ\\ (\\text{radii}) \\Longrightarrow \\text{find } \\angle OPQ \\text{ in isosceles } \\triangle OPQ$",
      },
      highlight: {
        id: "h-s5-isos-opq",
        caption: { "zh-HK": "雙半徑 OP = OQ 構成等腰 △OPQ", en: "Equal radii OP = OQ form isosceles △OPQ" },
        polygons: [{ points: ["O", "P", "Q"], tone: "primary" }],
        segments: [
          { a: "O", b: "P", tone: "primary", tickCount: 1 },
          { a: "O", b: "Q", tone: "primary", tickCount: 1 },
          { a: "P", b: "Q", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "O", arm1: "P", arm2: "Q", tone: "primary", radius: 22, label: "82°" },
          { vertex: "P", arm1: "O", arm2: "Q", tone: "secondary", radius: 44, doubleArc: true, label: "∠OPQ", labelOffset: [10, -6] },
          { vertex: "Q", arm1: "O", arm2: "P", tone: "secondary", radius: 38, doubleArc: true },
        ],
      },
      callout: {
        theorem: {
          zh: "同圓半徑相等",
          en: "radii",
        },
        tone: "primary",
      },
    },
    {
      id: "s6-ext-opt",
      phase: "setup",
      subtitle: {
        "zh-HK": "再找 $\\angle OPT$：$O, T, Q$ 共線，$\\angle PTQ = 104^{\\circ}$ 正是 $\\triangle OPT$ 的外角！兩路齊通，進下半場順推！",
        en: "Next find $\\angle OPT$: $O, T, Q$ is a straight line, so $\\angle PTQ = 104^{\\circ}$ is the exterior angle of $\\triangle OPT$!",
      },
      formula: {
        "zh-HK": "$\\angle OPT + \\angle POT = \\angle PTQ \\Longrightarrow \\text{可算出 } \\angle OPT$",
        en: "$\\angle OPT + \\angle POT = \\angle PTQ \\Longrightarrow \\text{ready to compute } \\angle OPT$",
      },
      highlight: {
        id: "h-s6-ext-opt",
        caption: { "zh-HK": "△OPT 外角 ∠PTQ = 104° 接通 ∠OPT", en: "Exterior angle ∠PTQ of △OPT unlocks ∠OPT" },
        polygons: [{ points: ["O", "P", "T"], tone: "secondary" }],
        segments: [
          { a: "O", b: "P", tone: "secondary" },
          { a: "P", b: "T", tone: "secondary" },
          { a: "O", b: "Q", tone: "primary" },
        ],
        angles: [
          { vertex: "O", arm1: "P", arm2: "T", tone: "primary", radius: 22, label: "82°" },
          { vertex: "T", arm1: "P", arm2: "Q", tone: "primary", radius: 28, label: "104°", labelOffset: [0, 6] },
          { vertex: "P", arm1: "O", arm2: "T", tone: "secondary", radius: 92, label: "∠OPT", labelOffset: [6, -7] },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形外角",
          en: "ext. ∠ of △",
        },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame) ─────────
    {
      id: "f1-opq",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：在等腰 $\\triangle OPQ$ 中（$OP = OQ$），由頂角 $\\angle POQ = 82^{\\circ}$ 算出底角 $\\angle OPQ$。",
        en: "Step 1: In isosceles $\\triangle OPQ$ ($OP = OQ$), apex $\\angle POQ = 82^{\\circ}$ gives base angle $\\angle OPQ$.",
      },
      formula: {
        "zh-HK": "$\\angle OPQ = \\dfrac{180^{\\circ} - 82^{\\circ}}{2} = 49^{\\circ}$",
        en: "$\\angle OPQ = \\dfrac{180^{\\circ} - 82^{\\circ}}{2} = 49^{\\circ}$",
      },
      highlight: {
        id: "h-f1-opq",
        caption: { "zh-HK": "等腰 △OPQ 底角 ∠OPQ = 49°", en: "Base angle of isosceles △OPQ: ∠OPQ = 49°" },
        polygons: [{ points: ["O", "P", "Q"], tone: "derived" }],
        segments: [
          { a: "O", b: "P", tone: "derived", tickCount: 1 },
          { a: "O", b: "Q", tone: "derived", tickCount: 1 },
          { a: "P", b: "Q", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "O", arm1: "P", arm2: "Q", tone: "primary", radius: 22, label: "82°" },
          { vertex: "P", arm1: "O", arm2: "Q", tone: "derived", radius: 46, doubleArc: true, label: "49°", labelOffset: [4, 2] },
          { vertex: "Q", arm1: "O", arm2: "P", tone: "derived", radius: 38, doubleArc: true, label: "49°", labelOffset: [-4, 4] },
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
          { vertex: "P", arm1: "O", arm2: "Q", tone: "derived", radius: 46, doubleArc: true, label: "49°", labelOffset: [4, 2] },
        ],
      },
    },
    {
      id: "f2-opt",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：在 $\\triangle OPT$ 中，$O, T, Q$ 共線，由三角形外角等於兩內對角之和，算出 $\\angle OPT$。",
        en: "Step 2: In $\\triangle OPT$, $O, T, Q$ is a straight line, so the exterior angle gives $\\angle OPT$.",
      },
      formula: {
        "zh-HK": "$\\angle OPT = \\angle PTQ - \\angle POT = 104^{\\circ} - 82^{\\circ} = 22^{\\circ}$",
        en: "$\\angle OPT = \\angle PTQ - \\angle POT = 104^{\\circ} - 82^{\\circ} = 22^{\\circ}$",
      },
      highlight: {
        id: "h-f2-opt",
        caption: { "zh-HK": "△OPT 外角算出 ∠OPT = 22°", en: "Exterior angle of △OPT gives ∠OPT = 22°" },
        polygons: [{ points: ["O", "P", "T"], tone: "derived" }],
        segments: [
          { a: "O", b: "P", tone: "derived" },
          { a: "P", b: "T", tone: "derived" },
          { a: "O", b: "Q", tone: "derived" },
        ],
        angles: [
          { vertex: "O", arm1: "P", arm2: "T", tone: "primary", radius: 22, label: "82°" },
          { vertex: "T", arm1: "P", arm2: "Q", tone: "primary", radius: 28, label: "104°", labelOffset: [0, 6] },
          { vertex: "P", arm1: "O", arm2: "T", tone: "derived", radius: 56, label: "22°" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "P", arm1: "O", arm2: "Q" },
      ],
      callout: {
        theorem: {
          zh: "三角形外角",
          en: "ext. ∠ of △",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "P", arm1: "O", arm2: "T", tone: "derived", radius: 56, label: "22°" },
        ],
      },
    },
    {
      id: "f3-qpr",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：回到點 $P$，用大角 $\\angle OPQ$ 減去 $\\angle OPT$，算出 $\\angle QPR$。",
        en: "Step 3: Back at vertex $P$, subtract $\\angle OPT$ from $\\angle OPQ$ to find $\\angle QPR$.",
      },
      formula: {
        "zh-HK": "$\\angle QPR = \\angle OPQ - \\angle OPT = 49^{\\circ} - 22^{\\circ} = 27^{\\circ}$",
        en: "$\\angle QPR = \\angle OPQ - \\angle OPT = 49^{\\circ} - 22^{\\circ} = 27^{\\circ}$",
      },
      highlight: {
        id: "h-f3-qpr",
        caption: { "zh-HK": "點 P 兩角相減得 ∠QPR = 27°", en: "Angle subtraction at P gives ∠QPR = 27°" },
        segments: [
          { a: "O", b: "P", tone: "secondary" },
          { a: "P", b: "R", tone: "derived" },
          { a: "P", b: "Q", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "P", arm1: "O", arm2: "Q", tone: "secondary", radius: 114, doubleArc: true, label: "49°", labelOffset: [10, 4] },
          { vertex: "P", arm1: "O", arm2: "T", tone: "secondary", radius: 58, label: "22°", labelOffset: [3, -2] },
          { vertex: "P", arm1: "Q", arm2: "R", tone: "derived", radius: 44, label: "27°", labelOffset: [6, 2] },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "T", arm1: "P", arm2: "Q" },
      ],
      callout: {
        custom: { "zh-HK": "兩角相減求角", en: "Angle subtraction" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "P", arm1: "Q", arm2: "R", tone: "derived", radius: 44, label: "27°", labelOffset: [2, 2] },
        ],
      },
    },
    {
      id: "f4-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：由同弧 $QR$ 上的圓周角相等，把 $27^{\\circ}$ 搬去目標角 $\\angle QSR$！（選 B）",
        en: "Step 4: Angles in the same segment (arc $QR$) carry $27^{\\circ}$ straight to target $\\angle QSR$! (Ans: B)",
      },
      formula: {
        "zh-HK": "$\\angle QPR = 27^{\\circ} \\Longrightarrow \\angle QSR = 27^{\\circ}$",
        en: "$\\angle QPR = 27^{\\circ} \\Longrightarrow \\angle QSR = 27^{\\circ}$",
      },
      highlight: {
        id: "h-f4-final",
        caption: { "zh-HK": "得出所求角 ∠QSR = 27°", en: "Final answer ∠QSR = 27°" },
        circleArcs: [
          {
            centerId: "O",
            from: "Q",
            to: "R",
            tone: "secondary",
            label: { "zh-HK": "同弧 QR", en: "Arc QR" },
            labelOffset: [10, 0],
          },
        ],
        segments: [
          { a: "P", b: "R", tone: "derived" },
          { a: "P", b: "Q", tone: "auxiliary", dashed: true },
          { a: "S", b: "Q", tone: "target" },
          { a: "S", b: "R", tone: "target" },
        ],
        angles: [
          { vertex: "P", arm1: "Q", arm2: "R", tone: "derived", radius: 44, label: "27°", labelOffset: [2, 2] },
          { vertex: "S", arm1: "Q", arm2: "R", tone: "target", radius: 38, label: "27°", labelOffset: [4, 0] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "P", arm1: "Q", arm2: "R", radius: 44, offset: [-18, -10] },
            to: { kind: "angle", vertex: "S", arm1: "Q", arm2: "R", radius: 38, offset: [2, 14] },
            tone: "derived",
            curve: -44,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "P", arm1: "O", arm2: "Q" },
        { kind: "angle", vertex: "P", arm1: "O", arm2: "T" },
      ],
      callout: {
        theorem: {
          zh: "同弓形內的圓周角",
          en: "∠s in the same segment",
        },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "S", arm1: "Q", arm2: "R", tone: "target", radius: 38, label: "27°", labelOffset: [4, 0] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "輔助弦", en: "Aux Chord" },
      text: {
        "zh-HK": "連輔助弦 $PQ$（同弓形內的圓周角把 $\\angle QSR$ 轉成 $\\angle QPR$，同時圍出雙半徑等腰 $\\triangle OPQ$）",
        en: "Join auxiliary chord $PQ$ (transfers $\\angle QSR$ to $\\angle QPR$ in the same segment while closing isosceles $\\triangle OPQ$)",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓形見「圓心雙半徑＋孤立圓周角」：連弦 $PQ$ 一箭雙鵰——等腰半徑算大角 $49^{\\circ}$、$\\triangle OPT$ 外角算小角 $22^{\\circ}$，相減再同弓形搬角即得 $27^{\\circ}$！",
    en: "When a circle pairs two drawn radii with an isolated inscribed angle, joining chord $PQ$ unlocks both isosceles $\\triangle OPQ$ ($49^{\\circ}$) and same-segment transfer, while the exterior angle of $\\triangle OPT$ ($22^{\\circ}$) finishes the subtraction to $27^{\\circ}$.",
  },
};
