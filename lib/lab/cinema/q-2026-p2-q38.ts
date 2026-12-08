import type { LabPrototype } from "../types.ts";

export const Q_2026_P2_Q38: LabPrototype = {
  id: "dse-2026-p2-q38",
  questionId: "dse-2026-p2-q38",
  wave: 1,
  topicIds: ["cp-11", "cp-12"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2026 P2 Q38 · 圓形求角 · 切線與平行線",
    en: "2026 P2 Q38 · Circle Angles · Tangent & Parallel Lines",
  },
  topicTag: {
    "zh-HK": "cp-11 / cp-12 圓與切線",
    en: "cp-11 / cp-12 Circles & Tangents",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$ABCD$ 是一個圓", en: "$ABCD$ is a circle" },
      givenId: "g-circle",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: { "zh-HK": "$AC$ 與 $BD$ 相交於點 $E$", en: "$AC$ and $BD$ intersect at $E$" },
      givenId: "g-intersect",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "把 $BD$ 延長至 $T$，使 $TC$ 為該圓的切線",
        en: "$BD$ is produced to $T$ so that $TC$ is tangent to the circle",
      },
      givenId: "g-tangent",
    },
    {
      text: { "zh-HK": "。已知 ", en: ". Given " },
    },
    {
      text: { "zh-HK": "$AB // TC$", en: "$AB // TC$" },
      givenId: "g-parallel",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$\\angle AED = 85^{\\circ}$", en: "$\\angle AED = 85^{\\circ}$" },
      givenId: "g-aed",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$\\angle CTE = 23^{\\circ}$", en: "$\\angle CTE = 23^{\\circ}$" },
      givenId: "g-cte",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle ADE =$", en: "$\\angle ADE =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-circle": {
      id: "g-circle",
      caption: { "zh-HK": "圓周上四點 A, B, C, D", en: "Four concyclic points A, B, C, D" },
      circles: [{ centerId: "O", tone: "primary" }],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
      ],
    },
    "g-intersect": {
      id: "g-intersect",
      caption: { "zh-HK": "弦 AC 與 BD 相交於點 E", en: "Chords AC and BD intersect at E" },
      segments: [
        { a: "A", b: "C", tone: "primary" },
        { a: "B", b: "D", tone: "primary" },
      ],
      points: [{ id: "E", tone: "primary" }],
    },
    "g-tangent": {
      id: "g-tangent",
      caption: { "zh-HK": "BD 延長至 T，TC 切圓於 C", en: "BD produced to T; TC tangent at C" },
      segments: [
        { a: "B", b: "T", tone: "primary" },
        {
          a: "C",
          b: "T",
          tone: "primary",
          label: { "zh-HK": "切線", en: "Tangent" },
          labelOffset: [16, 14],
        },
      ],
      points: [
        { id: "C", tone: "primary" },
        { id: "T", tone: "primary" },
      ],
    },
    "g-parallel": {
      id: "g-parallel",
      caption: { "zh-HK": "已知平行線 AB // TC", en: "Given parallel lines AB // TC" },
      segments: [
        { a: "A", b: "B", tone: "primary", parallelCount: 1 },
        { a: "C", b: "T", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-aed": {
      id: "g-aed",
      caption: { "zh-HK": "題幹已知 ∠AED = 85°", en: "Given ∠AED = 85°" },
      segments: [
        { a: "A", b: "E", tone: "primary" },
        { a: "E", b: "D", tone: "primary" },
      ],
      angles: [
        { vertex: "E", arm1: "A", arm2: "D", tone: "primary", radius: 22, label: "85°", labelOffset: [-10, -14] },
      ],
    },
    "g-cte": {
      id: "g-cte",
      caption: { "zh-HK": "題幹已知 ∠CTE = 23°", en: "Given ∠CTE = 23°" },
      segments: [
        { a: "E", b: "T", tone: "primary" },
        { a: "C", b: "T", tone: "primary" },
      ],
      angles: [
        { vertex: "T", arm1: "E", arm2: "C", tone: "primary", radius: 52, label: "23°", labelOffset: [-16, 4] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-ade",
    caption: { "zh-HK": "所求目標角 ∠ADE", en: "Target angle ∠ADE" },
    segments: [
      { a: "A", b: "D", tone: "target" },
      { a: "E", b: "D", tone: "target" },
    ],
    angles: [
      { vertex: "D", arm1: "A", arm2: "E", tone: "target", radius: 22, label: "?", labelOffset: [2, 4] },
    ],
  },
  vertexLabelOffsets: {
    E: [-4, 4],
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
        "zh-HK": "點 $E$ 在 $BD$ 上，所以目標角 $\\angle ADE$ 就是對著弧 $AB$ 的圓周角 $\\angle ADB$。",
        en: "Since $E$ lies on $BD$, target $\\angle ADE$ is the inscribed angle $\\angle ADB$ on arc $AB$.",
      },
      formula: {
        "zh-HK": "目標：$\\angle ADE = \\angle ADB$（想想連哪條弦能把它搬近切線 $TC$？）",
        en: "Goal: $\\angle ADE = \\angle ADB$ (which chord moves it toward tangent $TC$?)",
      },
      highlight: {
        id: "h-s1-target",
        caption: { "zh-HK": "鎖定目標角 ∠ADE = ∠ADB", en: "Target angle ∠ADE = ∠ADB" },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "B",
            tone: "secondary",
            label: { "zh-HK": "弧 AB", en: "Arc AB" },
            labelOffset: [-14, -8],
          },
        ],
        segments: [
          { a: "A", b: "D", tone: "target" },
          { a: "B", b: "D", tone: "target" },
          { a: "C", b: "T", tone: "primary" },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "target", radius: 26, label: "∠ADE", labelOffset: [-2, -14] },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定目標角", en: "Target angle" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "E", arm1: "A", arm2: "D", tone: "primary", radius: 26, label: "85°", labelOffset: [4, -10] },
          { vertex: "T", arm1: "E", arm2: "C", tone: "primary", radius: 52, label: "23°", labelOffset: [-16, 4] },
        ],
      },
      checkpoint: {
        id: "cp-q38-aux",
        prompt: {
          "zh-HK": "動動腦：連哪條輔助線，可以把 $\\angle ADB$ 搬到切點 $C$ 附近？",
          en: "Think: which auxiliary chord transfers $\\angle ADB$ over to tangent point $C$?",
        },
        options: [
          {
            id: "opt-cd",
            label: { "zh-HK": "連弦 $CD$", en: "Join chord $CD$" },
            correct: false,
            hint: {
              "zh-HK": "連 $CD$ 無法把對著弧 $AB$ 的 $\\angle ADB$ 搬走，再看哪條弦跟 $AC$ 一起對著弧 $AB$？",
              en: "$CD$ does not subtend arc $AB$ with $AC$ — which chord shares arc $AB$ with $\\angle ADB$?",
            },
          },
          {
            id: "opt-bc",
            label: { "zh-HK": "連弦 $BC$", en: "Join chord $BC$" },
            correct: true,
            hint: {
              "zh-HK": "答對！連 $BC$ 就能做出同弧 $AB$ 上的圓周角 $\\angle ACB$！",
              en: "Spot on! Joining $BC$ forms inscribed angle $\\angle ACB$ on the same arc $AB$!",
            },
          },
          {
            id: "opt-at",
            label: { "zh-HK": "連 $AT$", en: "Join $AT$" },
            correct: false,
            hint: {
              "zh-HK": "$T$ 在圓外，連 $AT$ 不能用圓周角定理，試試連圓上兩點。",
              en: "$T$ lies outside the circle, so $AT$ cannot form an inscribed angle.",
            },
          },
        ],
      },
    },
    {
      id: "s2-aux-bc",
      phase: "setup",
      subtitle: {
        "zh-HK": "先畫出關鍵輔助線：連接弦 $BC$，形成接住切點 $C$ 的 $\\triangle ABC$。",
        en: "First draw the key auxiliary line: join chord $BC$ to form $\\triangle ABC$ touching tangent point $C$.",
      },
      formula: {
        "zh-HK": "作輔助弦 $BC$（連起圓上點 $B$ 與切點 $C$）",
        en: "Construct auxiliary chord $BC$ (connecting $B$ and tangent point $C$)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "B", b: "C", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-aux-bc",
        caption: { "zh-HK": "作輔助線 BC", en: "Draw auxiliary chord BC" },
        segments: [
          {
            a: "B",
            b: "C",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 BC", en: "Join BC" },
            labelOffset: [-16, 16],
          },
          { a: "A", b: "B", tone: "primary" },
          { a: "A", b: "C", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助線 BC", en: "Draw aux chord BC" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          {
            a: "B",
            b: "C",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 BC", en: "Join BC" },
            labelOffset: [-16, 16],
          },
        ],
      },
    },
    {
      id: "s3-same-seg",
      phase: "setup",
      subtitle: {
        "zh-HK": "$\\angle ADE$ 與 $\\angle ACB$ 對著同一條弧 $AB$，改求 $\\angle ACB$ 就等於答案！",
        en: "$\\angle ADE$ and $\\angle ACB$ subtend the same arc $AB$, so finding $\\angle ACB$ solves the target!",
      },
      formula: {
        "zh-HK": "$\\angle ADE = \\angle ADB \\Longleftarrow \\angle ACB$",
        en: "$\\angle ADE = \\angle ADB \\Longleftarrow \\angle ACB$",
      },
      highlight: {
        id: "h-s3-same-seg",
        caption: { "zh-HK": "同弧 AB 上的圓周角 ∠ADE = ∠ACB", en: "Angles in the same segment on arc AB" },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "B",
            tone: "secondary",
            label: { "zh-HK": "同弧 AB", en: "Arc AB" },
            labelOffset: [-14, -8],
          },
        ],
        segments: [
          { a: "A", b: "D", tone: "target" },
          { a: "B", b: "D", tone: "target" },
          { a: "A", b: "C", tone: "secondary" },
          { a: "B", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "target", radius: 26, label: "∠ADE", labelOffset: [-2, -14] },
          { vertex: "C", arm1: "A", arm2: "B", tone: "secondary", radius: 32, label: "∠ACB", labelOffset: [-4, -2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "A", arm2: "E", radius: 26, offset: [2, 12] },
            to: { kind: "angle", vertex: "C", arm1: "A", arm2: "B", radius: 34, offset: [18, -6] },
            tone: "target",
            dashed: true,
            curve: -56,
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
      id: "s4-tri-abc",
      phase: "setup",
      subtitle: {
        "zh-HK": "鎖定 $\\triangle ABC$：要求頂角 $\\angle ACB$，拆成先找另外兩隻角 $\\angle BAC$ 與 $\\angle ABC$。",
        en: "In $\\triangle ABC$, finding $\\angle ACB$ splits into finding the other two angles $\\angle BAC$ and $\\angle ABC$.",
      },
      formula: {
        "zh-HK": "$\\angle ACB = 180^{\\circ} - \\angle BAC - \\angle ABC$",
        en: "$\\angle ACB = 180^{\\circ} - \\angle BAC - \\angle ABC$",
      },
      highlight: {
        id: "h-s4-tri-abc",
        caption: { "zh-HK": "鎖定 △ABC 內角和", en: "Angle sum of △ABC" },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "primary" },
          { a: "A", b: "C", tone: "primary" },
          { a: "B", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "B", tone: "target", radius: 32, label: "∠ACB", labelOffset: [-4, -2] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "primary", radius: 30, label: "∠BAC", labelOffset: [-4, 6] },
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", radius: 32, label: "∠ABC", labelOffset: [4, 0] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "A", arm2: "B", radius: 34, offset: [-8, -14] },
            to: { kind: "angle", vertex: "A", arm1: "B", arm2: "C", radius: 30, offset: [-16, 22] },
            tone: "secondary",
            dashed: true,
            curve: -28,
          },
          {
            from: { kind: "angle", vertex: "C", arm1: "A", arm2: "B", radius: 34, offset: [-18, -8] },
            to: { kind: "angle", vertex: "B", arm1: "A", arm2: "C", radius: 34, offset: [18, -12] },
            tone: "secondary",
            dashed: true,
            curve: 24,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "primary",
      },
    },
    {
      id: "s5-alt-lines",
      phase: "setup",
      subtitle: {
        "zh-HK": "先找 $\\angle BAC$：已知 $AB // TC$，沿實線截線 $AC$ 看 Z 字形內錯角（雙弧），直接連去 $\\angle TCA$（即 $\\angle TCE$）！",
        en: "First find $\\angle BAC$: $AB // TC$ cut by chord $AC$ gives alternate angles (double arcs), linking to $\\angle TCA$ (i.e. $\\angle TCE$)!",
      },
      formula: {
        "zh-HK": "$\\angle BAC \\Longleftarrow \\angle TCA = \\angle TCE \\quad (AB // TC)$",
        en: "$\\angle BAC \\Longleftarrow \\angle TCA = \\angle TCE \\quad (AB // TC)$",
      },
      highlight: {
        id: "h-s5-alt-lines",
        caption: { "zh-HK": "平行線內錯角 ∠BAC = ∠TCA", en: "Alternate angles ∠BAC = ∠TCA" },
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1 },
          { a: "A", b: "C", tone: "primary" },
          { a: "C", b: "T", tone: "primary", parallelCount: 1 },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "primary", radius: 30, doubleArc: true, label: "∠BAC", labelOffset: [-4, 6] },
          { vertex: "C", arm1: "E", arm2: "T", tone: "secondary", radius: 30, doubleArc: true, label: "∠TCE", labelOffset: [4, -2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "B", arm2: "C", radius: 30, offset: [-16, 26] },
            to: { kind: "angle", vertex: "C", arm1: "E", arm2: "T", radius: 32, offset: [10, -14] },
            tone: "secondary",
            dashed: true,
            curve: 68,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, AB // TC",
        },
        tone: "primary",
      },
    },
    {
      id: "s6-alt-seg",
      phase: "setup",
      subtitle: {
        "zh-HK": "再找 $\\angle ABC$：切線 $TC$ 與弦 $AC$ 夾出的 $\\angle TCA$（即 $\\angle TCE$），等於對面弓形的 $\\angle ABC$！",
        en: "Next find $\\angle ABC$: tangent $TC$ and chord $AC$ form $\\angle TCA$ (i.e. $\\angle TCE$), equaling $\\angle ABC$ in the alternate segment!",
      },
      formula: {
        "zh-HK": "$\\angle ABC \\Longleftarrow \\angle TCA = \\angle TCE$",
        en: "$\\angle ABC \\Longleftarrow \\angle TCA = \\angle TCE$",
      },
      highlight: {
        id: "h-s6-alt-seg",
        caption: { "zh-HK": "交錯弓形的圓周角 ∠ABC = ∠TCA", en: "Angle in the alternate segment ∠ABC = ∠TCA" },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary", dashed: true }],
        segments: [
          {
            a: "C",
            b: "T",
            tone: "secondary",
            label: { "zh-HK": "切線", en: "Tangent" },
            labelOffset: [18, 16],
          },
          { a: "A", b: "C", tone: "secondary" },
          { a: "A", b: "B", tone: "secondary" },
          { a: "B", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", radius: 32, label: "∠ABC", labelOffset: [4, 0] },
          { vertex: "C", arm1: "E", arm2: "T", tone: "secondary", radius: 30, label: "∠TCE", labelOffset: [4, -2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "A", arm2: "C", radius: 32, offset: [18, 0] },
            to: { kind: "angle", vertex: "C", arm1: "E", arm2: "T", radius: 30, offset: [4, -10] },
            tone: "secondary",
            dashed: true,
            curve: 52,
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
      id: "s7-bridge-cet",
      phase: "setup",
      subtitle: {
        "zh-HK": "兩條路竟全匯合於橋樑角 $\\angle TCE$！看實線 $\\triangle CET$，旁邊已有 $85^{\\circ}$ 與 $23^{\\circ}$，進下半場順推！",
        en: "Both routes meet at bridge angle $\\angle TCE$! In solid $\\triangle CET$, given $85^{\\circ}$ and $23^{\\circ}$ close the loop!",
      },
      formula: {
        "zh-HK": "$\\angle AED = 85^{\\circ},\\; \\angle CTE = 23^{\\circ} \\Longrightarrow \\text{可先算出 } \\angle TCE$",
        en: "$\\angle AED = 85^{\\circ},\\; \\angle CTE = 23^{\\circ} \\Longrightarrow \\text{ready to compute } \\angle TCE$",
      },
      highlight: {
        id: "h-s7-bridge-cet",
        caption: { "zh-HK": "在 △CET 鎖定橋樑角 ∠TCE", en: "Lock bridge angle ∠TCE in △CET" },
        polygons: [{ points: ["C", "E", "T"], tone: "secondary" }],
        segments: [
          { a: "A", b: "C", tone: "primary" },
          { a: "E", b: "T", tone: "secondary" },
          { a: "C", b: "T", tone: "secondary" },
        ],
        angles: [
          { vertex: "E", arm1: "A", arm2: "D", tone: "primary", radius: 26, label: "85°", labelOffset: [4, -10] },
          { vertex: "T", arm1: "E", arm2: "C", tone: "primary", radius: 52, label: "23°", labelOffset: [-16, 4] },
          { vertex: "C", arm1: "E", arm2: "T", tone: "secondary", radius: 30, label: "∠TCE", labelOffset: [4, -2] },
        ],
      },
      callout: {
        custom: { "zh-HK": "路線全通：鎖定橋樑角", en: "Route closed: bridge angle" },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-cet",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：$A, E, C$ 共線，先用直線上的鄰角把 $85^{\\circ}$ 送進 $\\triangle CET$。",
        en: "Step 1: $A, E, C$ is a straight line; adjacent angles on a straight line bring $85^{\\circ}$ into $\\triangle CET$.",
      },
      formula: {
        "zh-HK": "$\\angle CET = 180^{\\circ} - 85^{\\circ} = 95^{\\circ}$",
        en: "$\\angle CET = 180^{\\circ} - 85^{\\circ} = 95^{\\circ}$",
      },
      highlight: {
        id: "h-f1-cet",
        caption: { "zh-HK": "直線上的鄰角 ∠CET = 95°", en: "Adjacent angles on straight line: ∠CET = 95°" },
        segments: [
          { a: "A", b: "C", tone: "derived" },
          { a: "E", b: "T", tone: "derived" },
        ],
        angles: [
          { vertex: "E", arm1: "A", arm2: "D", tone: "primary", radius: 26, label: "85°", labelOffset: [4, -10] },
          { vertex: "E", arm1: "C", arm2: "T", tone: "derived", radius: 26, label: "95°", labelOffset: [4, 4] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "E", arm1: "A", arm2: "D", radius: 26, offset: [10, -6] },
            to: { kind: "angle", vertex: "E", arm1: "C", arm2: "T", radius: 28, offset: [14, 10] },
            tone: "derived",
            curve: -28,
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
          { vertex: "E", arm1: "C", arm2: "T", tone: "derived", radius: 26, label: "95°", labelOffset: [4, 4] },
        ],
      },
    },
    {
      id: "f2-tce",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：在 $\\triangle CET$ 內用三角形內角和，算出橋樑角 $\\angle TCE$。",
        en: "Step 2: Use the angle sum of $\\triangle CET$ to calculate bridge angle $\\angle TCE$.",
      },
      formula: {
        "zh-HK": "$\\angle TCE = 180^{\\circ} - 95^{\\circ} - 23^{\\circ} = 62^{\\circ}$",
        en: "$\\angle TCE = 180^{\\circ} - 95^{\\circ} - 23^{\\circ} = 62^{\\circ}$",
      },
      highlight: {
        id: "h-f2-tce",
        caption: { "zh-HK": "△CET 內角和得 ∠TCE = 62°", en: "Angle sum of △CET gives ∠TCE = 62°" },
        polygons: [{ points: ["C", "E", "T"], tone: "derived" }],
        angles: [
          { vertex: "E", arm1: "C", arm2: "T", tone: "secondary", radius: 26, label: "95°", labelOffset: [4, 4] },
          { vertex: "T", arm1: "E", arm2: "C", tone: "primary", radius: 52, label: "23°", labelOffset: [-16, 4] },
          { vertex: "C", arm1: "E", arm2: "T", tone: "derived", radius: 30, label: "62°", labelOffset: [3, -2] },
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
          { vertex: "C", arm1: "E", arm2: "T", tone: "derived", radius: 30, label: "62°", labelOffset: [3, -2] },
        ],
      },
    },
    {
      id: "f3-bac",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：由 $AB // TC$ 的內錯角（雙弧），把 $62^{\\circ}$ 從 $\\angle TCA$（即 $\\angle TCE$）搬去 $\\angle BAC$。",
        en: "Step 3: Alternate angles ($AB // TC$, double arcs) transfer $62^{\\circ}$ from $\\angle TCA$ (i.e. $\\angle TCE$) up to $\\angle BAC$.",
      },
      formula: {
        "zh-HK": "$\\angle BAC = \\angle TCA = \\angle TCE = 62^{\\circ}$",
        en: "$\\angle BAC = \\angle TCA = \\angle TCE = 62^{\\circ}$",
      },
      highlight: {
        id: "h-f3-bac",
        caption: { "zh-HK": "內錯角傳遞 62° 至 ∠BAC", en: "Alternate angles transfer 62° to ∠BAC" },
        segments: [
          { a: "A", b: "B", tone: "derived", parallelCount: 1 },
          { a: "C", b: "T", tone: "derived", parallelCount: 1 },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "E", arm2: "T", tone: "secondary", radius: 30, doubleArc: true, label: "62°", labelOffset: [3, -2] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 30, doubleArc: true, label: "62°", labelOffset: [-4, 6] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "E", arm2: "T", radius: 32, offset: [12, -14] },
            to: { kind: "angle", vertex: "A", arm1: "B", arm2: "C", radius: 30, offset: [-16, 26] },
            tone: "derived",
            curve: -68,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, AB // TC",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 30, doubleArc: true, label: "62°", labelOffset: [-4, 6] },
        ],
      },
    },
    {
      id: "f4-abc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：再由交錯弓形的圓周角，把同一個 $62^{\\circ}$ 從 $\\angle TCA$（即 $\\angle TCE$）搬去 $\\angle ABC$！",
        en: "Step 4: By angle in the alternate segment, transfer the same $62^{\\circ}$ from $\\angle TCA$ (i.e. $\\angle TCE$) over to $\\angle ABC$!",
      },
      formula: {
        "zh-HK": "$\\angle ABC = \\angle TCA = \\angle TCE = 62^{\\circ}$",
        en: "$\\angle ABC = \\angle TCA = \\angle TCE = 62^{\\circ}$",
      },
      highlight: {
        id: "h-f4-abc",
        caption: { "zh-HK": "交錯弓形圓周角傳遞 62° 至 ∠ABC", en: "Alternate segment transfers 62° to ∠ABC" },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary", dashed: true }],
        segments: [
          { a: "C", b: "T", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "C", arm1: "E", arm2: "T", tone: "secondary", radius: 30, label: "62°", labelOffset: [3, -2] },
          { vertex: "B", arm1: "A", arm2: "C", tone: "derived", radius: 32, label: "62°", labelOffset: [2, 0] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "E", arm2: "T", radius: 30, offset: [4, -10] },
            to: { kind: "angle", vertex: "B", arm1: "A", arm2: "C", radius: 32, offset: [18, 0] },
            tone: "derived",
            curve: -52,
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
          { vertex: "B", arm1: "A", arm2: "C", tone: "derived", radius: 32, label: "62°", labelOffset: [2, 0] },
        ],
      },
    },
    {
      id: "f5-acb",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：在 $\\triangle ABC$ 內用三角形內角和，算出 $\\angle ACB$。",
        en: "Step 5: Apply the angle sum of $\\triangle ABC$ to find $\\angle ACB$.",
      },
      formula: {
        "zh-HK": "$\\angle ACB = 180^{\\circ} - 62^{\\circ} - 62^{\\circ} = 56^{\\circ}$",
        en: "$\\angle ACB = 180^{\\circ} - 62^{\\circ} - 62^{\\circ} = 56^{\\circ}$",
      },
      highlight: {
        id: "h-f5-acb",
        caption: { "zh-HK": "△ABC 內角和算出 ∠ACB = 56°", en: "Angle sum of △ABC gives ∠ACB = 56°" },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 30, doubleArc: true, label: "62°", labelOffset: [-4, 6] },
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", radius: 32, label: "62°", labelOffset: [2, 0] },
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 32, label: "56°", labelOffset: [-4, -2] },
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
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 32, label: "56°", labelOffset: [-4, -2] },
        ],
      },
    },
    {
      id: "f6-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 6 步：由同弧 $AB$ 上的圓周角相等，把 $56^{\\circ}$ 搬回目標角 $\\angle ADE$！（選 B）",
        en: "Step 6: Angles in the same segment (arc $AB$) carry $56^{\\circ}$ straight to target $\\angle ADE$! (Ans: B)",
      },
      formula: {
        "zh-HK": "$\\angle ACB = 56^{\\circ} \\Longrightarrow \\angle ADE = 56^{\\circ}$",
        en: "$\\angle ACB = 56^{\\circ} \\Longrightarrow \\angle ADE = 56^{\\circ}$",
      },
      highlight: {
        id: "h-f6-final",
        caption: { "zh-HK": "得出所求角 ∠ADE = 56°", en: "Final answer ∠ADE = 56°" },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "B",
            tone: "secondary",
            label: { "zh-HK": "同弧 AB", en: "Arc AB" },
            labelOffset: [-14, -8],
          },
        ],
        segments: [
          { a: "A", b: "C", tone: "derived" },
          { a: "B", b: "C", tone: "auxiliary", dashed: true },
          { a: "A", b: "D", tone: "target" },
          { a: "B", b: "D", tone: "target" },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 32, label: "56°", labelOffset: [-4, -2] },
          { vertex: "D", arm1: "A", arm2: "E", tone: "target", radius: 26, label: "56°", labelOffset: [-8, -14] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "A", arm2: "B", radius: 34, offset: [18, -6] },
            to: { kind: "angle", vertex: "D", arm1: "A", arm2: "E", radius: 26, offset: [2, 12] },
            tone: "derived",
            curve: 56,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "同弓形內的圓周角",
          en: "∠s in the same segment",
        },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "E", arm1: "C", arm2: "T" },
      ],
      persistOverlay: {
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "target", radius: 26, label: "56°", labelOffset: [-8, -14] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "輔助弦", en: "Aux Chord" },
      text: {
        "zh-HK": "連輔助弦 $BC$（用同弓形內的圓周角把 $\\angle ADE$ 轉成 $\\angle ACB$，接通 $\\angle TCE$）",
        en: "Join auxiliary chord $BC$ (transfer $\\angle ADE$ to $\\angle ACB$ in the same segment, linking to $\\angle TCE$)",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓形見「切線＋平行線＋孤立圓周角」：連一條輔助弦 $BC$，同弓形搬角＋兩路齊匯橋樑角 $\\angle TCE$，全程無需設未知數 $x$！",
    en: "When a circle combines a tangent, parallel lines, and an isolated inscribed angle, joining chord $BC$ routes both paths into bridge angle $\\angle TCE$ with zero algebra.",
  },
};
