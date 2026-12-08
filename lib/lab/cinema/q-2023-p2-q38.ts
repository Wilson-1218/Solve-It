import type { LabPrototype } from "../types.ts";

export const Q_2023_P2_Q38: LabPrototype = {
  id: "dse-2023-p2-q38",
  questionId: "dse-2023-p2-q38",
  wave: 5,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2023 P2 Q38 · 圓形求角 · 三切線環繞",
    en: "2023 P2 Q38 · Circle Angles · Three Tangents",
  },
  topicTag: {
    "zh-HK": "cp-11 圓與切線",
    en: "cp-11 Circles & Tangents",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖中，", en: "In the figure, " },
    },
    {
      text: {
        "zh-HK": "$P$、$Q$ 及 $R$ 是位於一圓上的點",
        en: "$P$, $Q$ and $R$ are points lying on a circle",
      },
      givenId: "g-circle",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$ST$、$TU$ 及 $SU$ 分別是該圓於 $P$、$Q$ 及 $R$ 的切線",
        en: "$ST$, $TU$ and $SU$ are the tangents to the circle at $P$, $Q$ and $R$ respectively",
      },
      givenId: "g-tangents",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$RQ$ 的延線與 $ST$ 的延線相交於點 $V$",
        en: "$RQ$ produced and $ST$ produced meet at the point $V$",
      },
      givenId: "g-intersect",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$\\angle PSR = 34^{\\circ}$", en: "$\\angle PSR = 34^{\\circ}$" },
      givenId: "g-psr",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$\\angle QPT = 46^{\\circ}$", en: "$\\angle QPT = 46^{\\circ}$" },
      givenId: "g-qpt",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle PVQ =$", en: "$\\angle PVQ =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-circle": {
      id: "g-circle",
      caption: { "zh-HK": "圓周上三點 P, Q, R", en: "Three points P, Q, R on the circle" },
      circles: [{ centerId: "O", tone: "primary" }],
      points: [
        { id: "P", tone: "primary" },
        { id: "Q", tone: "primary" },
        { id: "R", tone: "primary" },
      ],
    },
    "g-tangents": {
      id: "g-tangents",
      caption: {
        "zh-HK": "ST、TU、SU 分別切圓於 P、Q、R",
        en: "ST, TU, SU tangent to the circle at P, Q, R",
      },
      segments: [
        {
          a: "S",
          b: "T",
          tone: "primary",
          label: { "zh-HK": "切線", en: "Tangent" },
          labelOffset: [0, 18],
        },
        { a: "T", b: "U", tone: "primary" },
        { a: "S", b: "U", tone: "primary" },
      ],
      points: [
        { id: "P", tone: "primary" },
        { id: "Q", tone: "primary" },
        { id: "R", tone: "primary" },
      ],
    },
    "g-intersect": {
      id: "g-intersect",
      caption: { "zh-HK": "RQ 延線與 ST 延線交於點 V", en: "RQ produced meets ST produced at V" },
      segments: [
        { a: "R", b: "V", tone: "primary" },
        { a: "S", b: "V", tone: "primary" },
      ],
      points: [{ id: "V", tone: "primary" }],
    },
    "g-psr": {
      id: "g-psr",
      caption: { "zh-HK": "題幹已知 ∠PSR = 34°", en: "Given ∠PSR = 34°" },
      segments: [
        { a: "S", b: "P", tone: "primary" },
        { a: "S", b: "R", tone: "primary" },
      ],
      angles: [
        { vertex: "S", arm1: "P", arm2: "R", tone: "primary", radius: 34, label: "34°", labelOffset: [4, -2] },
      ],
    },
    "g-qpt": {
      id: "g-qpt",
      caption: { "zh-HK": "題幹已知 ∠QPT = 46°", en: "Given ∠QPT = 46°" },
      segments: [
        { a: "P", b: "Q", tone: "primary" },
        { a: "P", b: "T", tone: "primary" },
      ],
      angles: [
        { vertex: "P", arm1: "Q", arm2: "T", tone: "primary", radius: 26, label: "46°", labelOffset: [4, -2] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-pvq",
    caption: { "zh-HK": "所求目標角 ∠PVQ", en: "Target angle ∠PVQ" },
    segments: [
      { a: "P", b: "V", tone: "target" },
      { a: "Q", b: "V", tone: "target" },
    ],
    angles: [
      { vertex: "V", arm1: "P", arm2: "Q", tone: "target", radius: 38, label: "?", labelOffset: [-4, -1] },
    ],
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
        "zh-HK": "目標角 $\\angle PVQ$ 孤立在右角 $V$，遠離兩個已知角 $\\angle PSR$ 與 $\\angle QPT$。",
        en: "Target angle $\\angle PVQ$ sits isolated at corner $V$, apart from given angles $\\angle PSR$ and $\\angle QPT$.",
      },
      formula: {
        "zh-HK": "目標：$\\angle PVQ$（想想連哪條線能把它框進三角形，同時接通兩個已知角？）",
        en: "Goal: $\\angle PVQ$ (which line frames it in a triangle linked to both givens?)",
      },
      highlight: {
        id: "h-s1-target",
        caption: { "zh-HK": "鎖定目標角 ∠PVQ", en: "Lock target angle ∠PVQ" },
        segments: [
          { a: "P", b: "V", tone: "target" },
          { a: "Q", b: "V", tone: "target" },
        ],
        angles: [
          { vertex: "V", arm1: "P", arm2: "Q", tone: "target", radius: 42, label: "∠PVQ", labelOffset: [-8, -2] },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定目標角", en: "Target angle" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "S", arm1: "P", arm2: "R", tone: "primary", radius: 34, label: "34°", labelOffset: [4, -2] },
          { vertex: "P", arm1: "Q", arm2: "T", tone: "primary", radius: 26, label: "46°", labelOffset: [4, -2] },
        ],
      },
      checkpoint: {
        id: "cp-2023-q38-aux",
        prompt: {
          "zh-HK": "動動腦：連哪條輔助線，能把 $\\angle PVQ$ 框進三角形並接通兩個已知角？",
          en: "Think: which auxiliary line puts $\\angle PVQ$ in a triangle linking both given angles?",
        },
        options: [
          {
            id: "opt-sq",
            label: { "zh-HK": "連接 $SQ$", en: "Join $SQ$" },
            correct: false,
            hint: {
              "zh-HK": "$S$ 在圓外，連 $SQ$ 無法善用交錯弓形的圓周角，也連不到 $V$。",
              en: "$S$ lies outside the circle, so $SQ$ neither forms an inscribed triangle nor connects cleanly to $V$.",
            },
          },
          {
            id: "opt-pu",
            label: { "zh-HK": "連接 $PU$", en: "Join $PU$" },
            correct: false,
            hint: {
              "zh-HK": "點 $U$ 遠離已知角 $\\angle PSR$ 與目標角 $\\angle PVQ$，試試連圓上兩個切點。",
              en: "Point $U$ is far from both $\\angle PSR$ and $\\angle PVQ$; try joining two tangent points on the circle.",
            },
          },
          {
            id: "opt-pr",
            label: { "zh-HK": "連弦 $PR$", en: "Join chord $PR$" },
            correct: true,
            hint: {
              "zh-HK": "答對！連弦 $PR$ 一次造出 $\\triangle PRV$、內接 $\\triangle PQR$ 與等腰 $\\triangle SPR$！",
              en: "Spot on! Joining chord $PR$ forms $\\triangle PRV$, inscribed $\\triangle PQR$, and isosceles $\\triangle SPR$ at once!",
            },
          },
        ],
      },
    },
    {
      id: "s2-aux-pr",
      phase: "setup",
      subtitle: {
        "zh-HK": "先畫出關鍵輔助線：連接切點 $P$ 與 $R$，把目標角與兩個已知角一次串聯起來。",
        en: "First draw the key auxiliary chord: join tangent points $P$ and $R$ to connect the target and both givens.",
      },
      formula: {
        "zh-HK": "作輔助弦 $PR$（同時造出 $\\triangle PRV$、$\\triangle PQR$ 與 $\\triangle SPR$）",
        en: "Construct auxiliary chord $PR$ (forming $\\triangle PRV$, $\\triangle PQR$, and $\\triangle SPR$)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "P", b: "R", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-aux-pr",
        caption: { "zh-HK": "作輔助弦 PR", en: "Draw auxiliary chord PR" },
        segments: [
          {
            a: "P",
            b: "R",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 PR", en: "Join PR" },
            labelOffset: [-26, 2],
          },
          { a: "P", b: "V", tone: "primary" },
          { a: "R", b: "V", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助弦 PR", en: "Draw aux chord PR" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          {
            a: "P",
            b: "R",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 PR", en: "Join PR" },
            labelOffset: [-26, 2],
          },
        ],
      },
    },
    {
      id: "s3-ext-prv",
      phase: "setup",
      subtitle: {
        "zh-HK": "鎖定 $\\triangle PRV$：$SPV$ 共線，外角 $\\angle SPR$ 等於兩內對角 $\\angle PRV$ 與 $\\angle PVQ$ 之和。",
        en: "Focus on $\\triangle PRV$: since $S, P, V$ are collinear, exterior angle $\\angle SPR$ equals $\\angle PRV + \\angle PVQ$.",
      },
      formula: {
        "zh-HK": "$\\angle PVQ = \\angle SPR - \\angle PRV \\quad (\\text{只需先找 } \\angle SPR \\text{ 與 } \\angle PRV)$",
        en: "$\\angle PVQ = \\angle SPR - \\angle PRV \\quad (\\text{find } \\angle SPR \\text{ and } \\angle PRV)$",
      },
      highlight: {
        id: "h-s3-ext-prv",
        caption: { "zh-HK": "△PRV 外角關係 ∠SPR = ∠PRV + ∠PVQ", en: "Exterior angle of △PRV: ∠SPR = ∠PRV + ∠PVQ" },
        polygons: [{ points: ["P", "R", "V"], tone: "secondary" }],
        segments: [
          { a: "P", b: "R", tone: "auxiliary", dashed: true },
          { a: "R", b: "V", tone: "secondary" },
          { a: "S", b: "V", tone: "secondary" },
        ],
        angles: [
          { vertex: "V", arm1: "P", arm2: "Q", tone: "target", radius: 42, label: "∠PVQ", labelOffset: [-8, -2] },
          { vertex: "P", arm1: "S", arm2: "R", tone: "secondary", radius: 28, label: "∠SPR", labelOffset: [-4, -2] },
          { vertex: "R", arm1: "P", arm2: "V", tone: "secondary", radius: 30, label: "∠PRV", labelOffset: [6, 4] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "V", arm1: "P", arm2: "Q", radius: 42, offset: [-8, -2] },
            to: { kind: "angle", vertex: "P", arm1: "S", arm2: "R", radius: 28, offset: [-4, -2] },
            tone: "secondary",
            dashed: true,
            curve: 56,
          },
          {
            from: { kind: "angle", vertex: "V", arm1: "P", arm2: "Q", radius: 42, offset: [-8, -2] },
            to: { kind: "angle", vertex: "R", arm1: "P", arm2: "V", radius: 30, offset: [6, 4] },
            tone: "secondary",
            dashed: true,
            curve: -18,
          },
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
    {
      id: "s4-alt-seg",
      phase: "setup",
      subtitle: {
        "zh-HK": "先找 $\\angle PRV$（即 $\\angle PRQ$）：切線 $ST$ 與弦 $PQ$ 夾出已知角 $\\angle QPT$，由交錯弓形的圓周角直接連通！",
        en: "First find $\\angle PRV$ (i.e. $\\angle PRQ$): tangent $ST$ and chord $PQ$ form given $\\angle QPT$, directly matching $\\angle PRQ$!",
      },
      formula: {
        "zh-HK": "$\\angle PRV = \\angle PRQ \\Longleftarrow \\angle QPT = 46^{\\circ}$",
        en: "$\\angle PRV = \\angle PRQ \\Longleftarrow \\angle QPT = 46^{\\circ}$",
      },
      highlight: {
        id: "h-s4-alt-seg",
        caption: { "zh-HK": "交錯弓形的圓周角 ∠PRQ = ∠QPT", en: "Angle in the alternate segment ∠PRQ = ∠QPT" },
        polygons: [{ points: ["P", "Q", "R"], tone: "secondary", dashed: true }],
        segments: [
          {
            a: "S",
            b: "T",
            tone: "secondary",
            label: { "zh-HK": "切線", en: "Tangent" },
            labelOffset: [0, 18],
          },
          { a: "P", b: "Q", tone: "secondary" },
          { a: "Q", b: "R", tone: "secondary" },
          { a: "P", b: "R", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "R", arm1: "P", arm2: "Q", tone: "secondary", radius: 30, label: "∠PRQ", labelOffset: [6, 4] },
          { vertex: "P", arm1: "Q", arm2: "T", tone: "primary", radius: 26, label: "46°", labelOffset: [4, -2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "R", arm1: "P", arm2: "Q", radius: 30, offset: [6, 4] },
            to: { kind: "angle", vertex: "P", arm1: "Q", arm2: "T", radius: 26, offset: [4, -2] },
            tone: "secondary",
            dashed: true,
            curve: -48,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "交錯弓形的圓周角",
          en: "∠ in alt. segment",
        },
        tone: "secondary",
      },
    },
    {
      id: "s5-tangent-prop",
      phase: "setup",
      subtitle: {
        "zh-HK": "再找 $\\angle SPR$：$SP$ 與 $SR$ 是同圓切線所以等長，配上頂角 $\\angle PSR = 34^{\\circ}$，路線全通！",
        en: "Next find $\\angle SPR$: tangents $SP$ and $SR$ are equal, and with apex $\\angle PSR = 34^{\\circ}$ the whole route closes!",
      },
      formula: {
        "zh-HK": "$SP = SR \\;\\text{且}\\; \\angle PSR = 34^{\\circ} \\Longrightarrow \\text{可算出 } \\angle SPR$",
        en: "$SP = SR \\text{ and } \\angle PSR = 34^{\\circ} \\Longrightarrow \\text{ready to compute } \\angle SPR$",
      },
      highlight: {
        id: "h-s5-tangent-prop",
        caption: { "zh-HK": "切線性質 SP = SR，鎖定等腰 △SPR", en: "Tangent properties SP = SR in isosceles △SPR" },
        polygons: [{ points: ["S", "P", "R"], tone: "secondary" }],
        segments: [
          { a: "S", b: "P", tone: "primary", tickCount: 1 },
          { a: "S", b: "R", tone: "primary", tickCount: 1 },
          { a: "P", b: "R", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "S", arm1: "P", arm2: "R", tone: "primary", radius: 34, label: "34°", labelOffset: [4, -2] },
          { vertex: "P", arm1: "S", arm2: "R", tone: "secondary", radius: 28, doubleArc: true, label: "∠SPR", labelOffset: [-4, -2] },
          { vertex: "R", arm1: "S", arm2: "P", tone: "secondary", radius: 28, doubleArc: true, label: "∠SRP", labelOffset: [-2, 4] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "P", arm1: "S", arm2: "R", radius: 28, offset: [-4, -2] },
            to: { kind: "angle", vertex: "S", arm1: "P", arm2: "R", radius: 34, offset: [4, -2] },
            tone: "secondary",
            dashed: true,
            curve: 48,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "切線性質",
          en: "tangent properties",
        },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-tangent-eq",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：$SP$ 與 $SR$ 是由圓外一點 $S$ 所作的兩條切線，由切線性質得 $SP = SR$。",
        en: "Step 1: $SP$ and $SR$ are two tangents from external point $S$, so $SP = SR$ by tangent properties.",
      },
      formula: {
        "zh-HK": "$SP = SR$",
        en: "$SP = SR$",
      },
      highlight: {
        id: "h-f1-tangent-eq",
        caption: { "zh-HK": "切線性質得 SP = SR", en: "Tangent properties give SP = SR" },
        segments: [
          { a: "S", b: "P", tone: "derived", tickCount: 1 },
          { a: "S", b: "R", tone: "derived", tickCount: 1 },
          { a: "P", b: "R", tone: "auxiliary", dashed: true },
        ],
        points: [
          { id: "S", tone: "derived" },
          { id: "P", tone: "derived" },
          { id: "R", tone: "derived" },
        ],
      },
      callout: {
        theorem: {
          zh: "切線性質",
          en: "tangent properties",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "S", b: "P", tone: "derived", strokeHidden: true, tickCount: 1 },
          { a: "S", b: "R", tone: "derived", strokeHidden: true, tickCount: 1 },
        ],
      },
    },
    {
      id: "f2-isos-base",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：因為 $SP = SR$，在等腰 $\\triangle SPR$ 中，兩隻底角 $\\angle SPR$ 與 $\\angle SRP$ 相等。",
        en: "Step 2: Since $SP = SR$, the two base angles $\\angle SPR$ and $\\angle SRP$ of isosceles $\\triangle SPR$ are equal.",
      },
      formula: {
        "zh-HK": "$SP = SR \\Longrightarrow \\angle SPR = \\angle SRP$",
        en: "$SP = SR \\Longrightarrow \\angle SPR = \\angle SRP$",
      },
      highlight: {
        id: "h-f2-isos-base",
        caption: { "zh-HK": "等腰 △SPR 底角相等 ∠SPR = ∠SRP", en: "Base angles of isosceles △SPR are equal" },
        polygons: [{ points: ["S", "P", "R"], tone: "derived" }],
        segments: [
          { a: "S", b: "P", tone: "derived", tickCount: 1 },
          { a: "S", b: "R", tone: "derived", tickCount: 1 },
          { a: "P", b: "R", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "P", arm1: "S", arm2: "R", tone: "derived", radius: 28, doubleArc: true, label: "∠SPR", labelOffset: [-4, -2] },
          { vertex: "R", arm1: "S", arm2: "P", tone: "derived", radius: 28, doubleArc: true, label: "∠SRP", labelOffset: [-2, 4] },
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
      id: "f3-spr",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在 $\\triangle SPR$ 用三角形內角和，配合已知 $\\angle PSR = 34^{\\circ}$，算出底角 $\\angle SPR$。",
        en: "Step 3: Use the angle sum of $\\triangle SPR$ with given $\\angle PSR = 34^{\\circ}$ to calculate $\\angle SPR$.",
      },
      formula: {
        "zh-HK": "$\\angle SPR = \\dfrac{180^{\\circ} - 34^{\\circ}}{2} = 73^{\\circ}$",
        en: "$\\angle SPR = \\dfrac{180^{\\circ} - 34^{\\circ}}{2} = 73^{\\circ}$",
      },
      highlight: {
        id: "h-f3-spr",
        caption: { "zh-HK": "△SPR 內角和得 ∠SPR = 73°", en: "Angle sum of △SPR gives ∠SPR = 73°" },
        polygons: [{ points: ["S", "P", "R"], tone: "derived" }],
        segments: [
          { a: "S", b: "P", tone: "derived", tickCount: 1 },
          { a: "S", b: "R", tone: "derived", tickCount: 1 },
          { a: "P", b: "R", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "S", arm1: "P", arm2: "R", tone: "primary", radius: 34, label: "34°", labelOffset: [4, -2] },
          { vertex: "P", arm1: "S", arm2: "R", tone: "derived", radius: 28, doubleArc: true, label: "73°", labelOffset: [-4, -2] },
          { vertex: "R", arm1: "S", arm2: "P", tone: "secondary", radius: 28, doubleArc: true, label: "73°", labelOffset: [-2, 4] },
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
          { vertex: "P", arm1: "S", arm2: "R", tone: "derived", radius: 28, doubleArc: true, label: "73°", labelOffset: [-4, -2] },
        ],
      },
    },
    {
      id: "f4-prq",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：由交錯弓形的圓周角，把切線 $ST$ 與弦 $PQ$ 夾出的 $46^{\\circ}$ 搬到 $\\angle PRQ$（即 $\\angle PRV$）。",
        en: "Step 4: By angle in the alternate segment, transfer $46^{\\circ}$ from $\\angle QPT$ up to $\\angle PRQ$ (i.e. $\\angle PRV$).",
      },
      formula: {
        "zh-HK": "$\\angle PRV = \\angle PRQ = \\angle QPT = 46^{\\circ}$",
        en: "$\\angle PRV = \\angle PRQ = \\angle QPT = 46^{\\circ}$",
      },
      highlight: {
        id: "h-f4-prq",
        caption: { "zh-HK": "交錯弓形的圓周角傳遞 46° 至 ∠PRQ", en: "Angle in alternate segment transfers 46° to ∠PRQ" },
        polygons: [{ points: ["P", "Q", "R"], tone: "secondary", dashed: true }],
        segments: [
          { a: "S", b: "T", tone: "derived" },
          { a: "P", b: "Q", tone: "derived" },
          { a: "Q", b: "R", tone: "derived" },
          { a: "P", b: "R", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "P", arm1: "Q", arm2: "T", tone: "primary", radius: 26, label: "46°", labelOffset: [4, -2] },
          { vertex: "R", arm1: "P", arm2: "Q", tone: "derived", radius: 30, label: "46°", labelOffset: [6, 4] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "P", arm1: "Q", arm2: "T", radius: 26, offset: [4, -2] },
            to: { kind: "angle", vertex: "R", arm1: "P", arm2: "Q", radius: 30, offset: [6, 4] },
            tone: "derived",
            curve: 48,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "交錯弓形的圓周角",
          en: "∠ in alt. segment",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "R", arm1: "P", arm2: "Q", tone: "derived", radius: 30, label: "46°", labelOffset: [6, 4] },
        ],
      },
    },
    {
      id: "f5-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：在 $\\triangle PRV$ 中用三角形外角，外角 $73^{\\circ}$ 減內對角 $46^{\\circ}$，得出目標角 $\\angle PVQ = 27^{\\circ}$！（選 C）",
        en: "Step 5: By exterior angle of $\\triangle PRV$, subtract $46^{\\circ}$ from $73^{\\circ}$ to get target $\\angle PVQ = 27^{\\circ}$! (Ans: C)",
      },
      formula: {
        "zh-HK": "$\\angle PVQ = \\angle SPR - \\angle PRV = 73^{\\circ} - 46^{\\circ} = 27^{\\circ}$",
        en: "$\\angle PVQ = \\angle SPR - \\angle PRV = 73^{\\circ} - 46^{\\circ} = 27^{\\circ}$",
      },
      highlight: {
        id: "h-f5-final",
        caption: { "zh-HK": "得出所求目標角 ∠PVQ = 27°", en: "Final answer ∠PVQ = 27°" },
        polygons: [{ points: ["P", "R", "V"], tone: "derived" }],
        segments: [
          { a: "P", b: "R", tone: "auxiliary", dashed: true },
          { a: "R", b: "V", tone: "target" },
          { a: "S", b: "V", tone: "target" },
        ],
        angles: [
          { vertex: "P", arm1: "S", arm2: "R", tone: "secondary", radius: 28, doubleArc: true, label: "73°", labelOffset: [-4, -2] },
          { vertex: "R", arm1: "P", arm2: "V", tone: "secondary", radius: 30, label: "46°", labelOffset: [6, 4] },
          { vertex: "V", arm1: "P", arm2: "Q", tone: "target", radius: 38, label: "27°", labelOffset: [-4, -1] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "P", arm1: "S", arm2: "R", radius: 28, offset: [-4, -2] },
            to: { kind: "angle", vertex: "V", arm1: "P", arm2: "Q", radius: 38, offset: [-4, -1] },
            tone: "derived",
            curve: -56,
          },
          {
            from: { kind: "angle", vertex: "R", arm1: "P", arm2: "V", radius: 30, offset: [6, 4] },
            to: { kind: "angle", vertex: "V", arm1: "P", arm2: "Q", radius: 38, offset: [-4, -1] },
            tone: "derived",
            curve: 18,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形外角",
          en: "ext. ∠ of △",
        },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "P", arm1: "Q", arm2: "T" },
      ],
      persistOverlay: {
        angles: [
          { vertex: "V", arm1: "P", arm2: "Q", tone: "target", radius: 38, label: "27°", labelOffset: [-4, -1] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "輔助弦", en: "Aux Chord" },
      text: {
        "zh-HK": "連輔助弦 $PR$（在 $\\triangle PRV$ 內把目標角寫成外角差 $\\angle PVQ = \\angle SPR - \\angle PRV$）",
        en: "Join auxiliary chord $PR$ (in $\\triangle PRV$, express target as exterior-angle difference $\\angle PVQ = \\angle SPR - \\angle PRV$)",
      },
    },
    {
      badge: { zh: "雙路匯合", en: "Two Routes" },
      text: {
        "zh-HK": "切線性質 $SP = SR$ 算出 $\\angle SPR$，交錯弓形的圓周角把 $\\angle QPT$ 搬去 $\\angle PRV$",
        en: "Equal tangents $SP = SR$ give $\\angle SPR$, while angle in the alternate segment transfers $\\angle QPT$ to $\\angle PRV$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓形見「三切線環繞＋切點弦角」：連一條輔助弦 $PR$，左邊切線等長求外角 $\\angle SPR$，中間交錯弓形的圓周角搬出 $\\angle PRQ$，最後 $\\triangle PRV$ 外角一減即破題！",
    en: "When tangents surround a circle with a chord-tangent angle, joining chord $PR$ lets equal tangents find exterior angle $\\angle SPR$ and angle in the alternate segment transfer $\\angle PRQ$, solving $\\angle PVQ$ in one subtraction.",
  },
};
