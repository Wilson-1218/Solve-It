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
    "zh-HK": "2026 P2 Q38 · 連弦 BC 雙路鎖定橋樑角",
    en: "2026 P2 Q38 · Join Chord BC to Unlock the Bridge Angle",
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
        { vertex: "E", arm1: "A", arm2: "D", tone: "primary", radius: 26, label: "85°", labelOffset: [4, -10] },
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
      { a: "B", b: "D", tone: "target" },
    ],
    angles: [
      { vertex: "D", arm1: "A", arm2: "E", tone: "target", radius: 26, label: "?", labelOffset: [-8, -14] },
    ],
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求角", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Setup / Plan Backwards (ZERO computed numbers!) ──────────
    {
      id: "s1-target",
      phase: "setup",
      subtitle: {
        "zh-HK": "點 E 在 BD 上，所以目標角 ∠ADE 就是圓周角 ∠ADB（對著弧 AB）。",
        en: "Since E lies on BD, target ∠ADE is the inscribed angle ∠ADB subtended by arc AB.",
      },
      formula: {
        "zh-HK": "目標：∠ADE = ∠ADB（先想想連哪條輔助線把它搬近切線 TC？）",
        en: "Goal: ∠ADE = ∠ADB (which auxiliary chord moves it closer to tangent TC?)",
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
          { vertex: "D", arm1: "A", arm2: "E", tone: "target", radius: 26, label: "∠ADE", labelOffset: [-10, -14] },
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
          "zh-HK": "動動腦：連哪條輔助線，可以把 ∠ADB 搬到切點 C 附近？",
          en: "Think: which auxiliary line transfers ∠ADB over to the tangent point C?",
        },
        options: [
          {
            id: "opt-bc",
            label: { "zh-HK": "連弦 BC", en: "Join chord BC" },
            correct: true,
            hint: {
              "zh-HK": "答對！連 BC 即出現同弧 AB 上的 ∠ACB，還構成接住切線 TC 的 △ABC！",
              en: "Spot on! Joining BC creates ∠ACB on arc AB and forms △ABC touching tangent TC!",
            },
          },
          {
            id: "opt-cd",
            label: { "zh-HK": "連弦 CD", en: "Join chord CD" },
            correct: false,
            hint: {
              "zh-HK": "連 CD 無法把對著弧 AB 的 ∠ADB 搬走，再看哪條弦能跟 AC 一起對著弧 AB？",
              en: "CD does not subtend arc AB with AC — which chord shares arc AB with ∠ADB?",
            },
          },
          {
            id: "opt-at",
            label: { "zh-HK": "連 AT", en: "Join AT" },
            correct: false,
            hint: {
              "zh-HK": "T 在圓外，連 AT 不能使用圓周角定理，試試連圓上兩點。",
              en: "T lies outside the circle, so AT cannot form an inscribed angle.",
            },
          },
        ],
      },
    },
    {
      id: "s2-same-seg",
      phase: "setup",
      subtitle: {
        "zh-HK": "連起輔助線 BC！∠ADE 和 ∠ACB 對著同一條弧 AB，所以只要算出 ∠ACB 就完成。",
        en: "With chord BC joined, ∠ADE and ∠ACB stand on the same arc AB, so finding ∠ACB solves it.",
      },
      formula: {
        "zh-HK": "∠ADE = ∠ADB = ∠ACB",
        en: "∠ADE = ∠ADB = ∠ACB",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "B", b: "C", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-same-seg",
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
          {
            a: "B",
            b: "C",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 BC", en: "Join BC" },
            labelOffset: [-16, 16],
          },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "target", radius: 26, label: "∠ADE", labelOffset: [-10, -14] },
          { vertex: "C", arm1: "A", arm2: "B", tone: "secondary", radius: 34, label: "∠ACB", labelOffset: [-16, -10] },
        ],
      },
      callout: {
        theorem: {
          zh: "同弓形內的圓周角",
          en: "∠s in the same segment",
        },
        tone: "secondary",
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
      id: "s3-tri-abc",
      phase: "setup",
      subtitle: {
        "zh-HK": "看 △ABC：要求 ∠ACB，只需要找出另外兩隻角 ∠BAC 與 ∠ABC。",
        en: "Focus on △ABC: to find ∠ACB, we only need the other two angles ∠BAC and ∠ABC.",
      },
      formula: {
        "zh-HK": "∠ACB = 180° − ∠BAC − ∠ABC",
        en: "∠ACB = 180° − ∠BAC − ∠ABC",
      },
      highlight: {
        id: "h-s3-tri-abc",
        caption: { "zh-HK": "鎖定 △ABC 內角和", en: "Angle sum of △ABC" },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "primary" },
          { a: "A", b: "C", tone: "primary" },
          { a: "B", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "B", tone: "target", radius: 34, label: "∠ACB", labelOffset: [-16, -10] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "primary", radius: 30, label: "∠BAC", labelOffset: [-24, 22] },
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", radius: 34, label: "∠ABC", labelOffset: [16, -24] },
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
      id: "s4-alt-lines",
      phase: "setup",
      subtitle: {
        "zh-HK": "先找 ∠BAC：已知 AB // TC，沿實線截線 AC 看 Z 字形內錯角（雙弧），直接連到 ∠TCE！",
        en: "For ∠BAC: AB // TC cut by solid chord AC forms a Z-shape (double arcs), linking ∠BAC to ∠TCE!",
      },
      formula: {
        "zh-HK": "AB // TC ⟹ ∠BAC = ∠TCE",
        en: "AB // TC ⟹ ∠BAC = ∠TCE",
      },
      highlight: {
        id: "h-s4-alt-lines",
        caption: { "zh-HK": "平行線內錯角 ∠BAC = ∠TCE", en: "Alternate angles ∠BAC = ∠TCE" },
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1 },
          { a: "A", b: "C", tone: "primary" },
          { a: "C", b: "T", tone: "primary", parallelCount: 1 },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "primary", radius: 30, doubleArc: true, label: "∠BAC", labelOffset: [-24, 22] },
          { vertex: "C", arm1: "E", arm2: "T", tone: "primary", radius: 32, doubleArc: true, label: "∠TCE", labelOffset: [22, -6] },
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
      id: "s5-alt-seg",
      phase: "setup",
      subtitle: {
        "zh-HK": "再找 ∠ABC：TC 在 C 點切圓，弦 AC 與切線夾出的 ∠TCE 正好等於對面弓形的 ∠ABC！",
        en: "For ∠ABC: tangent TC at C and chord AC form ∠TCE, which equals ∠ABC in the alternate segment!",
      },
      formula: {
        "zh-HK": "∠ABC = ∠TCE（兩隻角竟然都指回同一隻橋樑角 ∠TCE！）",
        en: "∠ABC = ∠TCE (both angles point to the exact same bridge angle ∠TCE!)",
      },
      highlight: {
        id: "h-s5-alt-seg",
        caption: { "zh-HK": "交錯弓形的圓周角 ∠ABC = ∠TCE", en: "Angle in the alternate segment ∠ABC = ∠TCE" },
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
          { a: "B", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", radius: 34, label: "∠ABC", labelOffset: [16, -24] },
          { vertex: "C", arm1: "E", arm2: "T", tone: "secondary", radius: 32, label: "∠TCE", labelOffset: [22, -6] },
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
      id: "s6-bridge-cet",
      phase: "setup",
      subtitle: {
        "zh-HK": "路線全通！看看實線 △CET，旁邊已有 85° 與 23°，立刻就能算出橋樑角 ∠TCE。",
        en: "The route closes! In solid △CET, given 85° and 23° immediately unlock bridge angle ∠TCE.",
      },
      formula: {
        "zh-HK": "已知 ∠AED = 85°、∠CTE = 23° ⟹ 進下半場順推算出 ∠TCE！",
        en: "Given ∠AED = 85° & ∠CTE = 23° ⟹ enter Part 2 to compute ∠TCE!",
      },
      highlight: {
        id: "h-s6-bridge-cet",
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
          { vertex: "C", arm1: "E", arm2: "T", tone: "secondary", radius: 32, label: "∠TCE", labelOffset: [22, -6] },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定橋樑角 ∠TCE", en: "Bridge angle ∠TCE" },
        tone: "secondary",
      },
    },

    // ── Part 2: Solve Forward (Progressive purple values pinned!) ────────
    {
      id: "f1-cet",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：A、E、C 共線，用鄰補角先把 85° 送進 △CET 裡面。",
        en: "Step 1: A, E, C is a straight line, bringing given 85° into △CET.",
      },
      formula: {
        "zh-HK": "∠CET = 180° − 85° = 95°",
        en: "∠CET = 180° − 85° = 95°",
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
          { vertex: "E", arm1: "C", arm2: "T", tone: "derived", radius: 28, label: "95°", labelOffset: [12, 14] },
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
          { vertex: "E", arm1: "C", arm2: "T", tone: "derived", radius: 28, label: "95°", labelOffset: [12, 14] },
        ],
      },
    },
    {
      id: "f2-tce",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：在 △CET 內用三角形內角和，算出橋樑角 ∠TCE。",
        en: "Step 2: Use the angle sum of △CET to calculate bridge angle ∠TCE.",
      },
      formula: {
        "zh-HK": "∠TCE = 180° − 95° − 23° = 62°",
        en: "∠TCE = 180° − 95° − 23° = 62°",
      },
      highlight: {
        id: "h-f2-tce",
        caption: { "zh-HK": "△CET 內角和得 ∠TCE = 62°", en: "Angle sum of △CET gives ∠TCE = 62°" },
        polygons: [{ points: ["C", "E", "T"], tone: "derived" }],
        angles: [
          { vertex: "E", arm1: "C", arm2: "T", tone: "secondary", radius: 28, label: "95°", labelOffset: [12, 14] },
          { vertex: "T", arm1: "E", arm2: "C", tone: "primary", radius: 52, label: "23°", labelOffset: [-16, 4] },
          { vertex: "C", arm1: "E", arm2: "T", tone: "derived", radius: 32, label: "62°", labelOffset: [18, -6] },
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
          { vertex: "C", arm1: "E", arm2: "T", tone: "derived", radius: 32, label: "62°", labelOffset: [18, -6] },
        ],
      },
    },
    {
      id: "f3-transfer",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：平行線內錯角＋交錯弓形圓周角，雙路把 62° 送進 △ABC 的 ∠BAC 與 ∠ABC！",
        en: "Step 3: Alternate angles and alternate segment transfer 62° to both ∠BAC and ∠ABC!",
      },
      formula: {
        "zh-HK": "∠BAC = ∠TCE = 62°，∠ABC = ∠TCE = 62°",
        en: "∠BAC = ∠TCE = 62°,  ∠ABC = ∠TCE = 62°",
      },
      highlight: {
        id: "h-f3-transfer",
        caption: { "zh-HK": "雙路傳遞 62° 至 ∠BAC 與 ∠ABC", en: "Transfer 62° to both ∠BAC and ∠ABC" },
        segments: [
          { a: "A", b: "B", tone: "derived", parallelCount: 1 },
          { a: "C", b: "T", tone: "derived", parallelCount: 1 },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "E", arm2: "T", tone: "secondary", radius: 32, label: "62°", labelOffset: [18, -6] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 30, doubleArc: true, label: "62°", labelOffset: [-24, 22] },
          { vertex: "B", arm1: "A", arm2: "C", tone: "derived", radius: 34, label: "62°", labelOffset: [14, -24] },
        ],
      },
      callout: {
        theorem: {
          zh: "內錯角 + 交錯弓形圓周角",
          en: "alt. ∠s + ∠ in alt. segment",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 30, doubleArc: true, label: "62°", labelOffset: [-24, 22] },
          { vertex: "B", arm1: "A", arm2: "C", tone: "derived", radius: 34, label: "62°", labelOffset: [14, -24] },
        ],
      },
    },
    {
      id: "f4-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：在 △ABC 算出 ∠ACB = 56°，再由同弧 AB 圓周角即得所求 ∠ADE = 56°！（選 B）",
        en: "Step 4: Angle sum of △ABC gives ∠ACB = 56°, and angles in the same segment give ∠ADE = 56°! (Ans: B)",
      },
      formula: {
        "zh-HK": "∠ADE = ∠ACB = 180° − 62° − 62° = 56°",
        en: "∠ADE = ∠ACB = 180° − 62° − 62° = 56°",
      },
      highlight: {
        id: "h-f4-final",
        caption: { "zh-HK": "得出所求角 ∠ADE = 56°", en: "Final answer ∠ADE = 56°" },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        segments: [
          { a: "A", b: "D", tone: "target" },
          { a: "D", b: "E", tone: "target" },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 34, label: "56°", labelOffset: [-16, -10] },
          { vertex: "D", arm1: "A", arm2: "E", tone: "target", radius: 26, label: "56°", labelOffset: [-8, -14] },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形內角和 + 同弓形圓周角",
          en: "∠ sum of △ + ∠s in same seg.",
        },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 34, label: "56°", labelOffset: [-16, -10] },
          { vertex: "D", arm1: "A", arm2: "E", tone: "target", radius: 26, label: "56°", labelOffset: [-8, -14] },
        ],
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓形見「切線＋平行線＋孤立圓周角」：連一條輔助弦 BC，同弓形搬角＋兩路齊匯橋樑角 ∠TCE，全程無需設未知數 x！",
    en: "When a circle combines a tangent, parallel lines, and an isolated inscribed angle, joining chord BC routes both paths into bridge angle ∠TCE with zero algebra.",
  },
};
