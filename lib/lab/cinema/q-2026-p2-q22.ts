import type { LabPrototype } from "../types.ts";

export const Q_2026_P2_Q22: LabPrototype = {
  id: "dse-2026-p2-q22",
  questionId: "dse-2026-p2-q22",
  wave: 14,
  topicIds: ["jr-19"],
  strategy: "backward",
  badge: {
    "zh-HK": "平行折線求角 · 倒推找路",
    en: "Parallel Zigzag Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2026 P2 Q22 · 直線求角 · 雙直角與折線角",
    en: "2026 P2 Q22 · Straight-Line Angles · Right Angles & Zigzag",
  },
  topicTag: {
    "zh-HK": "jr-19 與直線及直線圖形相關的角",
    en: "jr-19 Angles related to Straight Lines & Rectilinear Figures",
  },
  customBaseOps: [
    { op: "setMeta", autoScaleText: false, hideExportPoints: true },
    { op: "addPoint", id: "TL", x: 170, y: 110, showDot: false },
    { op: "addPoint", id: "BL", x: 170, y: 345, showDot: false },
    { op: "addPoint", id: "TR", x: 405, y: 110, showDot: false },
    { op: "addPoint", id: "M", x: 330, y: 185, showDot: false },
    { op: "addPoint", id: "BR", x: 465, y: 345, showDot: false },
    { op: "addSegment", a: "TL", b: "BL" },
    { op: "addSegment", a: "TL", b: "TR" },
    { op: "addSegment", a: "TR", b: "M" },
    { op: "addSegment", a: "M", b: "BR" },
    { op: "addSegment", a: "BL", b: "BR" },
    { op: "addRightAngle", vertex: "TL", arm1: "BL", arm2: "TR", size: 16 },
    { op: "addRightAngle", vertex: "BL", arm1: "TL", arm2: "BR", size: 16 },
    { op: "addAngleArc", vertex: "TR", arm1: "TL", arm2: "M", size: 24, text: "p" },
    { op: "addAngleArc", vertex: "M", arm1: "TR", arm2: "BR", size: 24, text: "q" },
    { op: "addAngleArc", vertex: "BR", arm1: "M", arm2: "BL", size: 26, text: "r" },
  ],
  stemSegments: [
    {
      text: { "zh-HK": "根據該圖", en: "According to the figure" },
      givenId: "g-figure",
    },
    {
      text: { "zh-HK": "，", en: ", " },
    },
    {
      text: { "zh-HK": "下列何者必為正確？", en: "which of the following must be true?" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-figure": {
      id: "g-figure",
      caption: {
        "zh-HK": "題圖已知左側雙直角及右側三角 p、q、r",
        en: "Given two left right angles and right-side angles p, q, r",
      },
      segments: [
        { a: "TL", b: "BL", tone: "primary" },
        { a: "TL", b: "TR", tone: "primary" },
        { a: "BL", b: "BR", tone: "primary" },
      ],
      angles: [
        { vertex: "TL", arm1: "BL", arm2: "TR", tone: "primary", rightAngle: true, radius: 22 },
        { vertex: "BL", arm1: "TL", arm2: "BR", tone: "primary", rightAngle: true, radius: 22 },
        { vertex: "TR", arm1: "TL", arm2: "M", tone: "primary", radius: 34 },
        { vertex: "M", arm1: "TR", arm2: "BR", tone: "primary", radius: 34 },
        { vertex: "BR", arm1: "M", arm2: "BL", tone: "primary", radius: 36 },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-pqr",
    caption: {
      "zh-HK": "找出角 p、q、r 之間的恆等關係",
      en: "Find the exact relation among angles p, q, and r",
    },
    segments: [
      { a: "TR", b: "M", tone: "target" },
      { a: "M", b: "BR", tone: "target" },
    ],
    angles: [
      { vertex: "TR", arm1: "TL", arm2: "M", tone: "target", radius: 34 },
      { vertex: "M", arm1: "TR", arm2: "BR", tone: "target", radius: 34 },
      { vertex: "BR", arm1: "M", arm2: "BL", tone: "target", radius: 36 },
    ],
  },
  targetLabel: {
    "zh-HK": "$p, q, r$ 之間的恆等關係",
    en: "Exact relation among $p, q, r$",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推證式", en: "② Derive Forward" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (1 move / 1 theorem per frame, ZERO derived tone, ZERO computed numbers) ─
    {
      id: "s1-parallel-setup",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "要連通 $p$、$q$、$r$，先看左側兩隻直角：上下兩條水平邊與左邊同成直角，同旁內角互補，故上下兩邊互相平行！",
        en: "To link $p$, $q$, and $r$, inspect the two left right angles: both horizontal edges meet the left edge perpendicularly, so they are parallel!",
      },
      formula: {
        "zh-HK": "$\\text{左側兩角皆為直角} \\implies \\text{上邊} // \\text{下邊}$",
        en: "$\\text{Both left corners are right angles} \\implies \\text{top edge} // \\text{bottom edge}$",
      },
      highlight: {
        id: "h-s1-parallel-setup",
        caption: {
          "zh-HK": "左側雙直角推出上下兩邊平行",
          en: "Two left right angles imply top and bottom edges are parallel",
        },
        segments: [
          { a: "TL", b: "BL", tone: "primary" },
          { a: "TL", b: "TR", tone: "secondary", parallelCount: 1, parallelPos: 0.45 },
          { a: "BL", b: "BR", tone: "secondary", parallelCount: 1, parallelPos: 0.45 },
        ],
        angles: [
          { vertex: "TL", arm1: "BL", arm2: "TR", tone: "primary", rightAngle: true, radius: 22 },
          { vertex: "BL", arm1: "TL", arm2: "BR", tone: "primary", rightAngle: true, radius: 22 },
        ],
      },
      callout: {
        theorem: {
          zh: "同旁內角互補",
          en: "int. ∠s supp.",
        },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "TL", b: "TR", tone: "secondary", strokeHidden: true, parallelCount: 1, parallelPos: 0.45 },
          { a: "BL", b: "BR", tone: "secondary", strokeHidden: true, parallelCount: 1, parallelPos: 0.45 },
        ],
      },
    },
    {
      id: "s2-spot-notch",
      phase: "setup",
      subtitle: {
        "zh-HK": "上下兩邊已平行，但右側在角 $q$ 處向內彎折，$p$ 與 $r$ 無法直連。",
        en: "Top and bottom are parallel, yet the right side bends at $q$.",
      },
      highlight: {
        id: "h-s2-spot-notch",
        caption: {
          "zh-HK": "右側在角 q 折點向內彎折",
          en: "The right side bends inward at angle q",
        },
        segments: [
          { a: "TL", b: "TR", tone: "secondary", parallelCount: 1, parallelPos: 0.45 },
          { a: "BL", b: "BR", tone: "secondary", parallelCount: 1, parallelPos: 0.45 },
          { a: "TR", b: "M", tone: "target" },
          { a: "M", b: "BR", tone: "target" },
        ],
        angles: [
          { vertex: "TR", arm1: "TL", arm2: "M", tone: "primary", radius: 34 },
          { vertex: "M", arm1: "TR", arm2: "BR", tone: "target", radius: 34 },
          { vertex: "BR", arm1: "M", arm2: "BL", tone: "primary", radius: 36 },
        ],
        points: [{ id: "M", tone: "target" }],
      },
      callout: {
        custom: { "zh-HK": "折點阻隔兩平行邊", en: "Bend breaks parallel link" },
        tone: "target",
      },
      checkpoint: {
        id: "cp-2026-q22-aux",
        prompt: {
          "zh-HK": "動動腦：怎樣處理折角 $q$，才能接通上下平行邊？",
          en: "How do we bridge the bend at $q$?",
        },
        options: [
          {
            id: "opt-connect-ends",
            label: {
              "zh-HK": "把角 $p$ 與角 $r$ 的頂點連成直線",
              en: "Join the vertices of $p$ and $r$",
            },
            correct: false,
            hint: {
              "zh-HK": "連起這兩點只會多出斜線，未能拆開角 $q$ 來對接 $p$ 與 $r$。",
              en: "That adds a slanted chord and leaves $q$ unsplit.",
            },
          },
          {
            id: "opt-drop-perp",
            label: {
              "zh-HK": "過折點向下作鉛垂線",
              en: "Drop a vertical line at the bend",
            },
            correct: false,
            hint: {
              "zh-HK": "鉛垂線與水平邊垂直，未能直接把 $p$、$r$ 各自搬進角 $q$ 內。",
              en: "A vertical cut cannot directly carry $p$ and $r$ into $q$.",
            },
          },
          {
            id: "opt-draw-parallel",
            label: {
              "zh-HK": "過折點畫水平平行線",
              en: "Draw a horizontal parallel line",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！過折點畫水平平行線，剛好把 $q$ 拆成上下兩角對接 $p$ 與 $r$！",
              en: "Spot on! It splits $q$ cleanly to meet $p$ and $r$!",
            },
          },
        ],
      },
    },
    {
      id: "s3-aux-parallel",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "先畫出關鍵輔助線：過角 $q$ 的折點向右畫一條平行於上下邊的水平虛線，把角 $q$ 清晰拆成上半角 $q_1$ 與下半角 $q_2$。",
        en: "Draw the key auxiliary line: draw a horizontal dashed line rightward through the vertex of $q$, parallel to both edges, splitting $q$ into $q_1$ and $q_2$.",
      },
      formula: {
        "zh-HK": "$q = q_1 + q_2$",
        en: "$q = q_1 + q_2$",
      },
      unlockAuxOps: [
        { op: "addPoint", id: "MR", x: 470, y: 185, hidden: true },
        {
          op: "addSegment",
          a: "M",
          b: "MR",
          style: "dashed",
          color: "#059669",
          dashed: true,
          stroke: "#059669",
        },
      ],
      highlight: {
        id: "h-s3-aux-parallel",
        caption: {
          "zh-HK": "過折點作水平平行輔助線，把 q 拆成 q₁ 與 q₂",
          en: "Draw horizontal parallel aux line through bend, splitting q into q₁ and q₂",
        },
        segments: [
          { a: "M", b: "MR", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.8 },
          { a: "TL", b: "TR", tone: "secondary", parallelCount: 1, parallelPos: 0.45 },
          { a: "BL", b: "BR", tone: "secondary", parallelCount: 1, parallelPos: 0.45 },
          { a: "TR", b: "M", tone: "primary" },
          { a: "M", b: "BR", tone: "primary" },
        ],
        angles: [
          { vertex: "M", arm1: "TR", arm2: "MR", tone: "auxiliary", radius: 62, label: "q₁" },
          { vertex: "M", arm1: "MR", arm2: "BR", tone: "secondary", radius: 66, label: "q₂" },
        ],
        points: [{ id: "M", tone: "auxiliary" }],
      },
      callout: {
        custom: { "zh-HK": "過折點作平行輔助線", en: "Draw parallel aux line" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "M", b: "MR", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.8 },
        ],
      },
    },
    {
      id: "s4-plan-upper",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "先看上半部：上邊與輔助虛線平行，配搭上方斜截線形成 Z 字形，因此上半角 $q_1$ 直接對應到 $p$！",
        en: "Look at the upper half: the top edge and the dashed line are parallel across the upper slanted transversal, forming a Z-shape that links $q_1$ to $p$!",
      },
      formula: {
        "zh-HK": "$q_1 \\Longleftarrow p$",
        en: "$q_1 \\Longleftarrow p$",
      },
      highlight: {
        id: "h-s4-plan-upper",
        caption: {
          "zh-HK": "上半部平行線內錯角連通 q₁ 與 p",
          en: "Upper alternate angles link q₁ with p",
        },
        segments: [
          { a: "TL", b: "TR", tone: "primary", parallelCount: 1, parallelPos: 0.45 },
          { a: "TR", b: "M", tone: "secondary" },
          { a: "M", b: "MR", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.8 },
        ],
        angles: [
          { vertex: "TR", arm1: "TL", arm2: "M", tone: "primary", radius: 34 },
          { vertex: "M", arm1: "TR", arm2: "MR", tone: "secondary", radius: 62, label: "q₁" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "M", arm1: "TR", arm2: "MR", radius: 62 },
            to: { kind: "angle", vertex: "TR", arm1: "TL", arm2: "M", radius: 34 },
            tone: "target",
            dashed: true,
            curve: 34,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, // lines",
        },
        tone: "secondary",
      },
    },
    {
      id: "s5-plan-lower",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "再看下半部：輔助虛線與下邊平行，配搭下方斜截線形成 Z 字形，下半角 $q_2$ 直接對應到 $r$！路線全通，進下半場順推！",
        en: "Now the lower half: the dashed line and bottom edge are parallel across the lower slanted transversal, linking $q_2$ to $r$! Route complete — let's derive forward!",
      },
      formula: {
        "zh-HK": "$q_2 \\Longleftarrow r$",
        en: "$q_2 \\Longleftarrow r$",
      },
      highlight: {
        id: "h-s5-plan-lower",
        caption: {
          "zh-HK": "下半部平行線內錯角連通 q₂ 與 r",
          en: "Lower alternate angles link q₂ with r",
        },
        segments: [
          { a: "M", b: "MR", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.8 },
          { a: "M", b: "BR", tone: "secondary" },
          { a: "BL", b: "BR", tone: "primary", parallelCount: 1, parallelPos: 0.45 },
        ],
        angles: [
          { vertex: "BR", arm1: "M", arm2: "BL", tone: "primary", radius: 36 },
          { vertex: "M", arm1: "MR", arm2: "BR", tone: "secondary", radius: 66, label: "q₂" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "M", arm1: "MR", arm2: "BR", radius: 66 },
            to: { kind: "angle", vertex: "BR", arm1: "M", arm2: "BL", radius: 36 },
            tone: "target",
            dashed: true,
            curve: -42,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, // lines",
        },
        tone: "secondary",
      },
    },

    // ── Part 2: Forward Derivation (1 theorem / 1 move per frame) ────────────────────────────
    {
      id: "f1-prove-parallel",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 1 步：左側上下兩隻直角之和為 $90^{\\circ} + 90^{\\circ} = 180^{\\circ}$，由同旁內角互補確立上邊、輔助虛線與下邊三線互相平行。",
        en: "Step 1: The two left right angles sum to $90^{\\circ} + 90^{\\circ} = 180^{\\circ}$, so supplementary interior angles confirm the top edge, dashed line, and bottom edge are all parallel.",
      },
      formula: {
        "zh-HK":
          "$90^{\\circ} + 90^{\\circ} = 180^{\\circ}$\n$\\implies \\text{上邊} // \\text{輔助虛線} // \\text{下邊}$",
        en: "$90^{\\circ} + 90^{\\circ} = 180^{\\circ}$\n$\\implies \\text{top edge} // \\text{aux line} // \\text{bottom edge}$",
      },
      highlight: {
        id: "h-f1-prove-parallel",
        caption: {
          "zh-HK": "90° + 90° = 180° 確立三條水平線互相平行",
          en: "90° + 90° = 180° confirms all three horizontal lines are parallel",
        },
        segments: [
          { a: "TL", b: "BL", tone: "primary" },
          { a: "TL", b: "TR", tone: "derived", parallelCount: 1, parallelPos: 0.45 },
          { a: "M", b: "MR", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.8 },
          { a: "BL", b: "BR", tone: "derived", parallelCount: 1, parallelPos: 0.45 },
        ],
        angles: [
          {
            vertex: "TL",
            arm1: "BL",
            arm2: "TR",
            tone: "primary",
            rightAngle: true,
            radius: 22,
            label: "90°",
            labelOffset: [6, 4],
          },
          {
            vertex: "BL",
            arm1: "TL",
            arm2: "BR",
            tone: "primary",
            rightAngle: true,
            radius: 22,
            label: "90°",
            labelOffset: [6, -4],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "同旁內角互補",
          en: "int. ∠s supp.",
        },
        tone: "derived",
      },
    },
    {
      id: "f2-upper-alt",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 2 步：由上邊平行於輔助虛線，配搭上方斜截線，利用平行線內錯角把 $p$ 搬入折點上半角，得 $q_1 = p$！",
        en: "Step 2: Since the top edge is parallel to the dashed line across the upper slanted transversal, alternate angles carry $p$ into the upper split angle, giving $q_1 = p$!",
      },
      formula: {
        "zh-HK": "$q_1 = p$",
        en: "$q_1 = p$",
      },
      highlight: {
        id: "h-f2-upper-alt",
        caption: {
          "zh-HK": "平行線內錯角得上半角 q₁ = p",
          en: "Alternate angles give upper part q₁ = p",
        },
        segments: [
          { a: "TL", b: "TR", tone: "primary", parallelCount: 1, parallelPos: 0.45 },
          { a: "TR", b: "M", tone: "derived" },
          { a: "M", b: "MR", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.8 },
        ],
        angles: [
          { vertex: "TR", arm1: "TL", arm2: "M", tone: "primary", radius: 34 },
          { vertex: "M", arm1: "TR", arm2: "MR", tone: "derived", radius: 62, label: "p" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "TR", arm1: "TL", arm2: "M", radius: 34 },
            to: { kind: "angle", vertex: "M", arm1: "TR", arm2: "MR", radius: 62 },
            tone: "derived",
            dashed: false,
            curve: -34,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, // lines",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "M", arm1: "TR", arm2: "MR", tone: "derived", radius: 62, label: "p" },
        ],
      },
    },
    {
      id: "f3-lower-alt",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 3 步：由輔助虛線平行於下邊，配搭下方斜截線，利用平行線內錯角把 $r$ 搬入折點下半角，得 $q_2 = r$！",
        en: "Step 3: Since the dashed line is parallel to the bottom edge across the lower slanted transversal, alternate angles carry $r$ into the lower split angle, giving $q_2 = r$!",
      },
      formula: {
        "zh-HK": "$q_2 = r$",
        en: "$q_2 = r$",
      },
      highlight: {
        id: "h-f3-lower-alt",
        caption: {
          "zh-HK": "平行線內錯角得下半角 q₂ = r",
          en: "Alternate angles give lower part q₂ = r",
        },
        segments: [
          { a: "M", b: "MR", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.8 },
          { a: "M", b: "BR", tone: "derived" },
          { a: "BL", b: "BR", tone: "primary", parallelCount: 1, parallelPos: 0.45 },
        ],
        angles: [
          { vertex: "BR", arm1: "M", arm2: "BL", tone: "primary", radius: 36 },
          {
            vertex: "M",
            arm1: "MR",
            arm2: "BR",
            tone: "derived",
            radius: 66,
            doubleArc: true,
            label: "r",
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "BR", arm1: "M", arm2: "BL", radius: 36 },
            to: { kind: "angle", vertex: "M", arm1: "MR", arm2: "BR", radius: 66 },
            tone: "derived",
            dashed: false,
            curve: 42,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, // lines",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "M",
            arm1: "MR",
            arm2: "BR",
            tone: "derived",
            radius: 66,
            doubleArc: true,
            label: "r",
          },
        ],
      },
    },
    {
      id: "f4-final",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 4 步：把折點上下兩角合回整個角 $q$，即時得出 $p + r = q$！（選 C）",
        en: "Step 4: Combine the upper and lower parts back into the full angle $q$ to obtain $p + r = q$! (Ans: C)",
      },
      formula: {
        "zh-HK": "$q = q_1 + q_2 = p + r \\implies p + r = q$",
        en: "$q = q_1 + q_2 = p + r \\implies p + r = q$",
      },
      highlight: {
        id: "h-f4-final",
        caption: {
          "zh-HK": "折點上下兩角相加得出 p + r = q",
          en: "Summing the upper and lower split angles gives p + r = q",
        },
        segments: [
          { a: "TR", b: "M", tone: "target" },
          { a: "M", b: "BR", tone: "target" },
          { a: "M", b: "MR", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.8 },
        ],
        angles: [
          { vertex: "M", arm1: "TR", arm2: "BR", tone: "target", radius: 34 },
          { vertex: "M", arm1: "TR", arm2: "MR", tone: "derived", radius: 62, label: "p" },
          {
            vertex: "M",
            arm1: "MR",
            arm2: "BR",
            tone: "derived",
            radius: 66,
            doubleArc: true,
            label: "r",
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "兩角相加得 p + r = q", en: "Sum parts: p + r = q" },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "M", arm1: "TR", arm2: "MR" },
        { kind: "angle", vertex: "M", arm1: "MR", arm2: "BR" },
      ],
      persistOverlay: {
        angles: [
          { vertex: "M", arm1: "TR", arm2: "BR", tone: "target", radius: 34 },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "雙直角推平行", en: "Right ∠s → Parallel" },
      text: {
        "zh-HK":
          "左側兩隻直角之和為 $180^{\\circ}$，由同旁內角互補確立上下兩邊平行。",
        en: "The two left right angles sum to $180^{\\circ}$, so supplementary interior angles confirm the top and bottom edges are parallel.",
      },
    },
    {
      badge: { zh: "過折點拆角", en: "Split at Bend" },
      text: {
        "zh-HK":
          "過角 $q$ 折點作水平平行線，把 $q$ 拆成上下兩角 $q_1 + q_2$，再各用平行線內錯角分別連通 $p$ 與 $r$。",
        en: "Drawing a horizontal parallel line through the vertex of $q$ splits $q = q_1 + q_2$, linking $q_1$ to $p$ and $q_2$ to $r$ via alternate angles.",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK":
      "見「平行線夾折線角」：先由左側雙直角確立上下平行，再過折點畫平行輔助線把 $q$ 拆成上下兩半，各用內錯角搬入 $p$ 與 $r$，即得 $p + r = q$！",
    en: "For a zigzag between parallel lines, confirm the parallel edges from the two right angles, draw a parallel line through the bend to split $q$, and carry $p$ and $r$ in by alternate angles to get $p + r = q$.",
  },
};
