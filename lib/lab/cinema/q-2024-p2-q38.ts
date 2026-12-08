import type { LabPrototype } from "../types.ts";

export const Q_2024_P2_Q38: LabPrototype = {
  id: "dse-2024-p2-q38",
  questionId: "dse-2024-p2-q38",
  wave: 5,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2024 P2 Q38 · 圓形求角 · 切線與延線交點",
    en: "2024 P2 Q38 · Circle Angles · Tangent & Produced Chords",
  },
  topicTag: {
    "zh-HK": "cp-11 圓的基本性質與切線",
    en: "cp-11 Circles & Tangents",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖中，", en: "In the figure, " },
    },
    {
      text: {
        "zh-HK": "$TA$ 是圓 $ABCDE$ 於點 $A$ 的切線",
        en: "$TA$ is the tangent to the circle $ABCDE$ at the point $A$",
      },
      givenId: "g-tangent",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$BC$ 的延線與 $ED$ 的延線相交於點 $P$",
        en: "$BC$ produced and $ED$ produced meet at the point $P$",
      },
      givenId: "g-produced",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$\\angle ACB = 43^{\\circ}$", en: "$\\angle ACB = 43^{\\circ}$" },
      givenId: "g-acb",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: { "zh-HK": "$\\angle DAT = 55^{\\circ}$", en: "$\\angle DAT = 55^{\\circ}$" },
      givenId: "g-dat",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$\\angle CPD = 29^{\\circ}$", en: "$\\angle CPD = 29^{\\circ}$" },
      givenId: "g-cpd",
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
    "g-tangent": {
      id: "g-tangent",
      caption: { "zh-HK": "圓 ABCDE 與切線 TA（切點 A）", en: "Circle ABCDE with tangent TA at A" },
      circles: [{ centerId: "O", tone: "primary" }],
      segments: [
        {
          a: "T",
          b: "A",
          tone: "primary",
          label: { "zh-HK": "切線", en: "Tangent" },
          labelOffset: [28, -14],
        },
      ],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
        { id: "E", tone: "primary" },
        { id: "T", tone: "primary" },
      ],
    },
    "g-produced": {
      id: "g-produced",
      caption: { "zh-HK": "BC 延線與 ED 延線相交於點 P", en: "BC produced and ED produced meet at P" },
      segments: [
        { a: "P", b: "B", tone: "primary" },
        { a: "P", b: "E", tone: "primary" },
      ],
      points: [
        { id: "P", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
      ],
    },
    "g-acb": {
      id: "g-acb",
      caption: { "zh-HK": "題幹已知 ∠ACB = 43°", en: "Given ∠ACB = 43°" },
      segments: [
        { a: "A", b: "C", tone: "primary" },
        { a: "C", b: "B", tone: "primary" },
      ],
      angles: [
        { vertex: "C", arm1: "A", arm2: "B", tone: "primary", radius: 40, label: "43°", labelOffset: [4, 2] },
      ],
    },
    "g-dat": {
      id: "g-dat",
      caption: { "zh-HK": "題幹已知 ∠DAT = 55°", en: "Given ∠DAT = 55°" },
      segments: [
        { a: "D", b: "A", tone: "primary" },
        { a: "T", b: "A", tone: "primary" },
      ],
      angles: [
        { vertex: "A", arm1: "D", arm2: "T", tone: "primary", radius: 30, label: "55°", labelOffset: [-2, -2] },
      ],
    },
    "g-cpd": {
      id: "g-cpd",
      caption: { "zh-HK": "題幹已知 ∠CPD = 29°", en: "Given ∠CPD = 29°" },
      segments: [
        { a: "P", b: "C", tone: "primary" },
        { a: "P", b: "D", tone: "primary" },
      ],
      angles: [
        { vertex: "P", arm1: "C", arm2: "D", tone: "primary", radius: 52, label: "29°", labelOffset: [4, 2] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-cbe",
    caption: { "zh-HK": "所求目標角 ∠CBE", en: "Target angle ∠CBE" },
    segments: [
      { a: "C", b: "B", tone: "target" },
      { a: "E", b: "B", tone: "target" },
    ],
    angles: [
      { vertex: "B", arm1: "C", arm2: "E", tone: "target", radius: 31, label: "?", labelOffset: [-2, -2] },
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
        "zh-HK": "目標角 $\\angle CBE$ 在右下方，而 $55^{\\circ}$ 與 $29^{\\circ}$ 在左上方，$C, D$ 之間正缺一條弦。",
        en: "Target $\\angle CBE$ sits on the right, while $55^{\\circ}$ and $29^{\\circ}$ sit on the left with a gap between $C$ and $D$.",
      },
      formula: {
        "zh-HK": "目標：$\\angle CBE$（連哪條弦能接通 $\\angle CPD$ 與切線 $TA$？）",
        en: "Goal: $\\angle CBE$ (which chord links it to $\\angle CPD$ and tangent $TA$?)",
      },
      highlight: {
        id: "h-s1-target",
        caption: { "zh-HK": "鎖定目標角 ∠CBE 與三個已知角", en: "Target angle ∠CBE and three givens" },
        segments: [
          { a: "C", b: "B", tone: "target" },
          { a: "E", b: "B", tone: "target" },
          { a: "T", b: "A", tone: "primary" },
        ],
        angles: [
          { vertex: "B", arm1: "C", arm2: "E", tone: "target", radius: 31, label: "∠CBE", labelOffset: [-2, -2] },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定目標角", en: "Target angle" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "C", arm1: "A", arm2: "B", tone: "primary", radius: 40, label: "43°", labelOffset: [4, 2] },
          { vertex: "A", arm1: "D", arm2: "T", tone: "primary", radius: 30, label: "55°", labelOffset: [-2, -2] },
          { vertex: "P", arm1: "C", arm2: "D", tone: "primary", radius: 52, label: "29°", labelOffset: [4, 2] },
        ],
      },
      checkpoint: {
        id: "cp-2024-q38-aux",
        prompt: {
          "zh-HK": "動動腦：連哪條弦，能同時打通 $\\angle CBE$、$\\angle CPD$ 與 $\\angle DAT$？",
          en: "Think: which chord links $\\angle CBE$, $\\angle CPD$, and $\\angle DAT$?",
        },
        options: [
          {
            id: "opt-ab",
            label: { "zh-HK": "連弦 $AB$", en: "Join chord $AB$" },
            correct: false,
            hint: {
              "zh-HK": "連 $AB$ 偏向右側，接不到點 $D$，也無法接通左方的 $\\angle CPD$。",
              en: "Chord $AB$ stays on the right and connects neither to $D$ nor to $\\angle CPD$.",
            },
          },
          {
            id: "opt-cd",
            label: { "zh-HK": "連弦 $CD$", en: "Join chord $CD$" },
            correct: true,
            hint: {
              "zh-HK": "答對！連 $CD$ 一次閉合圓內接四邊形 $BCDE$、$\\triangle PCD$ 與內接 $\\triangle ACD$！",
              en: "Spot on! Chord $CD$ closes cyclic quad. $BCDE$, $\\triangle PCD$, and inscribed $\\triangle ACD$ all at once!",
            },
          },
          {
            id: "opt-ce",
            label: { "zh-HK": "連弦 $CE$", en: "Join chord $CE$" },
            correct: false,
            hint: {
              "zh-HK": "連 $CE$ 沒接住弦 $AD$ 的端點 $D$，無法直接用上 $\\angle DAT$ 與 $\\angle CPD$。",
              en: "Chord $CE$ misses endpoint $D$ of chord $AD$, so it cannot directly use $\\angle DAT$ or $\\angle CPD$.",
            },
          },
        ],
      },
    },
    {
      id: "s2-aux-cd",
      phase: "setup",
      subtitle: {
        "zh-HK": "先畫出關鍵輔助線：連接弦 $CD$，一次把四邊形 $BCDE$、$\\triangle PCD$ 與 $\\triangle ACD$ 閉合！",
        en: "First draw the key auxiliary line: join chord $CD$ to close quad. $BCDE$, $\\triangle PCD$, and $\\triangle ACD$!",
      },
      formula: {
        "zh-HK": "作輔助弦 $CD$（連起圓上點 $C$ 與點 $D$）",
        en: "Construct auxiliary chord $CD$ (connecting $C$ and $D$ on the circle)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "C", b: "D", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-aux-cd",
        caption: { "zh-HK": "作輔助線 CD", en: "Draw auxiliary chord CD" },
        segments: [
          {
            a: "C",
            b: "D",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 CD", en: "Join CD" },
            labelOffset: [34, -18],
          },
          { a: "D", b: "A", tone: "primary" },
          { a: "C", b: "A", tone: "primary" },
        ],
        points: [
          { id: "C", tone: "auxiliary" },
          { id: "D", tone: "auxiliary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助線 CD", en: "Draw aux chord CD" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "C", b: "D", tone: "auxiliary", dashed: true },
        ],
      },
    },
    {
      id: "s3-ext-cyclic",
      phase: "setup",
      subtitle: {
        "zh-HK": "四邊形 $BCDE$ 內接於圓且 $ED$ 延長至 $P$，所以求 $\\angle CBE$ 等於改求外角 $\\angle PDC$！",
        en: "Quad. $BCDE$ is cyclic with $ED$ produced to $P$, so target $\\angle CBE$ equals exterior angle $\\angle PDC$!",
      },
      formula: {
        "zh-HK": "$\\angle CBE \\Longleftarrow \\angle PDC$",
        en: "$\\angle CBE \\Longleftarrow \\angle PDC$",
      },
      highlight: {
        id: "h-s3-ext-cyclic",
        caption: { "zh-HK": "圓內接四邊形外角 ∠CBE = ∠PDC", en: "Exterior angle of cyclic quad. BCDE: ∠CBE = ∠PDC" },
        circles: [{ centerId: "O", tone: "secondary" }],
        polygons: [{ points: ["B", "C", "D", "E"], tone: "secondary", dashed: true }],
        segments: [
          { a: "B", b: "C", tone: "target" },
          { a: "E", b: "B", tone: "target" },
          { a: "D", b: "E", tone: "secondary" },
          { a: "D", b: "P", tone: "secondary" },
          { a: "C", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "B", arm1: "C", arm2: "E", tone: "target", radius: 31, label: "∠CBE", labelOffset: [-2, -2] },
          { vertex: "D", arm1: "P", arm2: "C", tone: "secondary", radius: 36, label: "∠PDC", labelOffset: [-10, 4] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "C", arm2: "E", radius: 31, offset: [-6, -8] },
            to: { kind: "angle", vertex: "D", arm1: "P", arm2: "C", radius: 36, offset: [8, 2] },
            tone: "target",
            dashed: true,
            curve: 55,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓內接四邊形外角",
          en: "ext. ∠, cyclic quad.",
        },
        tone: "secondary",
      },
    },
    {
      id: "s4-tri-pcd",
      phase: "setup",
      subtitle: {
        "zh-HK": "鎖定 $\\triangle PCD$：已有 $\\angle CPD = 29^{\\circ}$，要求 $\\angle PDC$，只需先找出底角 $\\angle PCD$。",
        en: "In $\\triangle PCD$, $\\angle CPD = 29^{\\circ}$ is given, so finding $\\angle PDC$ reduces to finding $\\angle PCD$.",
      },
      formula: {
        "zh-HK": "$\\angle PDC = 180^{\\circ} - \\angle CPD - \\angle PCD$",
        en: "$\\angle PDC = 180^{\\circ} - \\angle CPD - \\angle PCD$",
      },
      highlight: {
        id: "h-s4-tri-pcd",
        caption: { "zh-HK": "鎖定 △PCD 內角和", en: "Angle sum of △PCD" },
        polygons: [{ points: ["P", "C", "D"], tone: "secondary" }],
        segments: [
          { a: "P", b: "C", tone: "secondary" },
          { a: "P", b: "D", tone: "secondary" },
          { a: "C", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "D", arm1: "P", arm2: "C", tone: "target", radius: 36, label: "∠PDC", labelOffset: [-10, 4] },
          { vertex: "P", arm1: "C", arm2: "D", tone: "primary", radius: 52, label: "29°", labelOffset: [4, 2] },
          { vertex: "C", arm1: "P", arm2: "D", tone: "secondary", radius: 28, label: "∠PCD", labelOffset: [-4, -2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "P", arm2: "C", radius: 36, offset: [-10, 10] },
            to: { kind: "angle", vertex: "C", arm1: "P", arm2: "D", radius: 28, offset: [-8, -8] },
            tone: "secondary",
            dashed: true,
            curve: 36,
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
      id: "s5-st-line",
      phase: "setup",
      subtitle: {
        "zh-HK": "再看直線 $PCB$：點 $C$ 上方已有已知角 $43^{\\circ}$，求 $\\angle PCD$ 只需再找到中間的 $\\angle ACD$。",
        en: "On straight line $PCB$, given $43^{\\circ}$ sits beside vertex $C$, so finding $\\angle PCD$ reduces to finding $\\angle ACD$.",
      },
      formula: {
        "zh-HK": "$\\angle PCD = 180^{\\circ} - \\angle ACB - \\angle ACD$",
        en: "$\\angle PCD = 180^{\\circ} - \\angle ACB - \\angle ACD$",
      },
      highlight: {
        id: "h-s5-st-line",
        caption: { "zh-HK": "直線 PCB 上的鄰角", en: "Adjacent angles on straight line PCB" },
        segments: [
          { a: "P", b: "B", tone: "primary" },
          { a: "C", b: "A", tone: "secondary" },
          { a: "C", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "C", arm1: "P", arm2: "D", tone: "target", radius: 28, label: "∠PCD", labelOffset: [-4, -2] },
          { vertex: "C", arm1: "D", arm2: "A", tone: "secondary", radius: 32, label: "∠ACD", labelOffset: [4, -4] },
          { vertex: "C", arm1: "A", arm2: "B", tone: "primary", radius: 40, label: "43°", labelOffset: [4, 2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "P", arm2: "D", radius: 28, offset: [-2, -12] },
            to: { kind: "angle", vertex: "C", arm1: "D", arm2: "A", radius: 32, offset: [0, -10] },
            tone: "secondary",
            dashed: true,
            curve: -30,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "直線上的鄰角",
          en: "adj. ∠s on st. line",
        },
        tone: "primary",
      },
    },
    {
      id: "s6-alt-seg",
      phase: "setup",
      subtitle: {
        "zh-HK": "切線 $TA$ 與弦 $DA$ 夾出的已知角 $55^{\\circ}$，正好等於對面弓形的 $\\angle ACD$，全線接通，開始順推！",
        en: "Tangent $TA$ and chord $DA$ form given $55^{\\circ}$, which directly equals $\\angle ACD$ in the alternate segment — route closed!",
      },
      formula: {
        "zh-HK": "$\\angle ACD \\Longleftarrow \\angle DAT = 55^{\\circ}$",
        en: "$\\angle ACD \\Longleftarrow \\angle DAT = 55^{\\circ}$",
      },
      highlight: {
        id: "h-s6-alt-seg",
        caption: { "zh-HK": "交錯弓形的圓周角 ∠ACD = ∠DAT", en: "Angle in alternate segment ∠ACD = ∠DAT" },
        polygons: [{ points: ["A", "C", "D"], tone: "secondary", dashed: true }],
        segments: [
          {
            a: "T",
            b: "A",
            tone: "secondary",
            label: { "zh-HK": "切線", en: "Tangent" },
            labelOffset: [28, -14],
          },
          { a: "D", b: "A", tone: "secondary" },
          { a: "C", b: "A", tone: "secondary" },
          { a: "C", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "C", arm1: "D", arm2: "A", tone: "secondary", radius: 32, label: "∠ACD", labelOffset: [4, -4] },
          { vertex: "A", arm1: "D", arm2: "T", tone: "primary", radius: 30, label: "55°", labelOffset: [-2, -2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "D", arm2: "A", radius: 32, offset: [4, -12] },
            to: { kind: "angle", vertex: "A", arm1: "D", arm2: "T", radius: 30, offset: [-10, 6] },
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

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-acd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：$TA$ 切圓於 $A$，由交錯弓形的圓周角，把 $55^{\\circ}$ 從 $\\angle DAT$ 搬到 $\\angle ACD$。",
        en: "Step 1: Since $TA$ is tangent at $A$, angle in the alternate segment transfers $55^{\\circ}$ from $\\angle DAT$ to $\\angle ACD$.",
      },
      formula: {
        "zh-HK": "$\\angle ACD = \\angle DAT = 55^{\\circ}$",
        en: "$\\angle ACD = \\angle DAT = 55^{\\circ}$",
      },
      highlight: {
        id: "h-f1-acd",
        caption: { "zh-HK": "交錯弓形的圓周角得 ∠ACD = 55°", en: "Angle in alternate segment gives ∠ACD = 55°" },
        polygons: [{ points: ["A", "C", "D"], tone: "secondary", dashed: true }],
        segments: [
          { a: "T", b: "A", tone: "derived" },
          { a: "D", b: "A", tone: "derived" },
          { a: "C", b: "A", tone: "derived" },
          { a: "C", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "T", tone: "primary", radius: 30, label: "55°", labelOffset: [-2, -2] },
          { vertex: "C", arm1: "D", arm2: "A", tone: "derived", radius: 32, label: "55°", labelOffset: [4, -4] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "D", arm2: "T", radius: 30, offset: [-10, 6] },
            to: { kind: "angle", vertex: "C", arm1: "D", arm2: "A", radius: 32, offset: [4, -12] },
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
          { vertex: "C", arm1: "D", arm2: "A", tone: "derived", radius: 32, label: "55°", labelOffset: [4, -4] },
        ],
      },
    },
    {
      id: "f2-pcd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：$P, C, B$ 共線，用直線上的鄰角減去 $55^{\\circ}$ 與 $43^{\\circ}$，算出 $\\angle PCD$。",
        en: "Step 2: Since $P, C, B$ is a straight line, subtract $55^{\\circ}$ and $43^{\\circ}$ from $180^{\\circ}$ to find $\\angle PCD$.",
      },
      formula: {
        "zh-HK": "$\\angle PCD = 180^{\\circ} - 55^{\\circ} - 43^{\\circ} = 82^{\\circ}$",
        en: "$\\angle PCD = 180^{\\circ} - 55^{\\circ} - 43^{\\circ} = 82^{\\circ}$",
      },
      highlight: {
        id: "h-f2-pcd",
        caption: { "zh-HK": "直線上的鄰角得 ∠PCD = 82°", en: "Adjacent angles on straight line give ∠PCD = 82°" },
        segments: [
          { a: "P", b: "B", tone: "derived" },
          { a: "C", b: "A", tone: "secondary" },
          { a: "C", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "B", tone: "primary", radius: 40, label: "43°", labelOffset: [4, 2] },
          { vertex: "C", arm1: "D", arm2: "A", tone: "secondary", radius: 32, label: "55°", labelOffset: [4, -4] },
          { vertex: "C", arm1: "P", arm2: "D", tone: "derived", radius: 28, label: "82°", labelOffset: [-4, -2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "D", arm2: "A", radius: 32, offset: [0, -10] },
            to: { kind: "angle", vertex: "C", arm1: "P", arm2: "D", radius: 28, offset: [-2, -12] },
            tone: "derived",
            curve: 30,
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
          { vertex: "C", arm1: "P", arm2: "D", tone: "derived", radius: 28, label: "82°", labelOffset: [-4, -2] },
        ],
      },
    },
    {
      id: "f3-pdc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在 $\\triangle PCD$ 內用三角形內角和，算出外角 $\\angle PDC$。",
        en: "Step 3: Apply the angle sum of $\\triangle PCD$ to calculate exterior angle $\\angle PDC$.",
      },
      formula: {
        "zh-HK": "$\\angle PDC = 180^{\\circ} - 29^{\\circ} - 82^{\\circ} = 69^{\\circ}$",
        en: "$\\angle PDC = 180^{\\circ} - 29^{\\circ} - 82^{\\circ} = 69^{\\circ}$",
      },
      highlight: {
        id: "h-f3-pdc",
        caption: { "zh-HK": "△PCD 內角和得 ∠PDC = 69°", en: "Angle sum of △PCD gives ∠PDC = 69°" },
        polygons: [{ points: ["P", "C", "D"], tone: "derived" }],
        segments: [
          { a: "P", b: "C", tone: "derived" },
          { a: "P", b: "D", tone: "derived" },
          { a: "C", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "P", arm1: "C", arm2: "D", tone: "primary", radius: 52, label: "29°", labelOffset: [4, 2] },
          { vertex: "C", arm1: "P", arm2: "D", tone: "secondary", radius: 28, label: "82°", labelOffset: [-4, -2] },
          { vertex: "D", arm1: "P", arm2: "C", tone: "derived", radius: 36, label: "69°", labelOffset: [-6, 4] },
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
          { vertex: "D", arm1: "P", arm2: "C", tone: "derived", radius: 36, label: "69°", labelOffset: [-6, 4] },
        ],
      },
    },
    {
      id: "f4-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：由圓內接四邊形 $BCDE$ 的外角相等，把 $69^{\\circ}$ 搬回目標角 $\\angle CBE$！（選 B）",
        en: "Step 4: Exterior angle of cyclic quad. $BCDE$ carries $69^{\\circ}$ straight to target $\\angle CBE$! (Ans: B)",
      },
      formula: {
        "zh-HK": "$\\angle CBE = \\angle PDC = 69^{\\circ}$",
        en: "$\\angle CBE = \\angle PDC = 69^{\\circ}$",
      },
      highlight: {
        id: "h-f4-final",
        caption: { "zh-HK": "得出所求角 ∠CBE = 69°", en: "Final answer ∠CBE = 69°" },
        circles: [{ centerId: "O", tone: "secondary" }],
        polygons: [{ points: ["B", "C", "D", "E"], tone: "secondary", dashed: true }],
        segments: [
          { a: "B", b: "C", tone: "target" },
          { a: "E", b: "B", tone: "target" },
          { a: "D", b: "E", tone: "derived" },
          { a: "D", b: "P", tone: "derived" },
          { a: "C", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "D", arm1: "P", arm2: "C", tone: "derived", radius: 36, label: "69°", labelOffset: [-6, 4] },
          { vertex: "B", arm1: "C", arm2: "E", tone: "target", radius: 31, label: "69°", labelOffset: [-2, -2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "P", arm2: "C", radius: 36, offset: [8, 2] },
            to: { kind: "angle", vertex: "B", arm1: "C", arm2: "E", radius: 31, offset: [-6, -8] },
            tone: "derived",
            curve: -55,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓內接四邊形外角",
          en: "ext. ∠, cyclic quad.",
        },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "D", arm2: "A" },
        { kind: "angle", vertex: "C", arm1: "P", arm2: "D" },
      ],
      persistOverlay: {
        angles: [
          { vertex: "B", arm1: "C", arm2: "E", tone: "target", radius: 31, label: "69°", labelOffset: [-2, -2] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "輔助弦", en: "Aux Chord" },
      text: {
        "zh-HK": "連輔助弦 $CD$（一次閉合圓內接四邊形 $BCDE$、$\\triangle PCD$ 與內接 $\\triangle ACD$，打通三處已知角）",
        en: "Join auxiliary chord $CD$ (closes cyclic quad. $BCDE$, $\\triangle PCD$, and inscribed $\\triangle ACD$ to connect all three givens)",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓形見「切線＋兩延線交點」：連一條輔助弦 $CD$，立刻串起「交錯弓形的圓周角 → 直線鄰角 → 三角形內角和 → 圓內接四邊形外角」四步直出！",
    en: "When a circle pairs a tangent with two produced chords, joining chord $CD$ chains alternate segment, straight line, triangle sum, and exterior angle of a cyclic quad. in four clean steps.",
  },
};
