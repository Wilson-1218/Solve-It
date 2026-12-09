import type { LabPrototype } from "../types.ts";

export const Q_2024_P2_Q19: LabPrototype = {
  id: "dse-2024-p2-q19",
  questionId: "dse-2024-p2-q19",
  wave: 14,
  topicIds: ["jr-19"],
  strategy: "backward",
  badge: {
    "zh-HK": "平行線求角 · 倒推找路",
    en: "Parallel Line Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2024 P2 Q19 · 平行線求角 · 折線多角關係",
    en: "2024 P2 Q19 · Parallel Line Angles · Zigzag Angle Relation",
  },
  topicTag: {
    "zh-HK": "jr-19 與直線及直線圖形相關的角",
    en: "jr-19 Angles related to Straight Lines & Rectilinear Figures",
  },
  // Exact 2024-P2-Q19 coordinates (P0..P5) with explicit p, q, r, s labels on the four given angle arcs
  customBaseOps: [
    { op: "setMeta", autoScaleText: false, hideExportPoints: true },
    { op: "addPoint", id: "P0", x: 150, y: 148, showDot: false },
    { op: "addPoint", id: "P1", x: 435, y: 90, showDot: false },
    { op: "addPoint", id: "P2", x: 305, y: 188, showDot: false },
    { op: "addPoint", id: "P3", x: 430, y: 218, showDot: false },
    { op: "addPoint", id: "P4", x: 382, y: 298, showDot: false },
    { op: "addPoint", id: "P5", x: 188, y: 348, showDot: false },
    { op: "addSegment", id: "S1", a: "P0", b: "P1" },
    { op: "addSegment", a: "P1", b: "P2" },
    { op: "addSegment", a: "P2", b: "P3" },
    { op: "addSegment", a: "P3", b: "P4" },
    { op: "addSegment", id: "S5", a: "P5", b: "P4" },
    { op: "addParallelMark", segmentId: "S1", group: 0 },
    { op: "addParallelMark", segmentId: "S5", group: 0 },
    { op: "addReflex", vertex: "P1", arm1: "P0", arm2: "P2", size: 18, text: "$p$" },
    { op: "addAngleArc", vertex: "P2", arm1: "P1", arm2: "P3", size: 20, text: "$q$" },
    { op: "addReflex", vertex: "P3", arm1: "P2", arm2: "P4", size: 18, text: "$r$" },
    { op: "addAngleArc", vertex: "P4", arm1: "P3", arm2: "P5", size: 20, text: "$s$" },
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
      text: {
        "zh-HK": "下列何者必為正確？",
        en: "which of the following must be true?",
      },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-figure": {
      id: "g-figure",
      caption: {
        "zh-HK": "上下兩直線平行，圖中標示四角 p、q、r、s",
        en: "Top and bottom lines are parallel with marked angles p, q, r, s",
      },
      segments: [
        { a: "P0", b: "P1", tone: "primary", parallelCount: 1, parallelPos: 0.62 },
        { a: "P5", b: "P4", tone: "primary", parallelCount: 1, parallelPos: 0.62 },
      ],
      angles: [
        { vertex: "P1", arm1: "P0", arm2: "P2", tone: "primary", radius: 25, reflex: true, label: "p" },
        { vertex: "P2", arm1: "P1", arm2: "P3", tone: "primary", radius: 28, label: "q" },
        { vertex: "P3", arm1: "P2", arm2: "P4", tone: "primary", radius: 25, reflex: true, label: "r" },
        { vertex: "P4", arm1: "P3", arm2: "P5", tone: "primary", radius: 28, label: "s" },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-pqrs",
    caption: {
      "zh-HK": "求 p、q、r、s 四角之間的必真關係",
      en: "Find the relation among angles p, q, r, s",
    },
    angles: [
      { vertex: "P1", arm1: "P0", arm2: "P2", tone: "target", radius: 25, reflex: true, label: "p" },
      { vertex: "P2", arm1: "P1", arm2: "P3", tone: "target", radius: 28, label: "q" },
      { vertex: "P3", arm1: "P2", arm2: "P4", tone: "target", radius: 25, reflex: true, label: "r" },
      { vertex: "P4", arm1: "P3", arm2: "P5", tone: "target", radius: 28, label: "s" },
    ],
  },
  targetLabel: {
    "zh-HK": "$p,\\; q,\\; r,\\; s$ 的關係",
    en: "Relation of $p,\\; q,\\; r,\\; s$",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推列式", en: "② Derive Relation" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (0 derived tones, 0 computed numbers) ──
    {
      id: "s1-spot-bends",
      phase: "setup",
      subtitle: {
        "zh-HK": "上下兩線平行，但中間折線彎了兩次，四個角 $p、q、r、s$ 暫時無法直接相連。",
        en: "Two bends disconnect $p, q, r, s$ between the two parallel lines.",
      },
      highlight: {
        id: "h-s1-spot-bends",
        caption: {
          "zh-HK": "兩條平行線之間有兩個中間折點",
          en: "Two bends lie between the top and bottom parallel lines",
        },
        segments: [
          { a: "P0", b: "P1", tone: "primary", parallelCount: 1, parallelPos: 0.62 },
          { a: "P5", b: "P4", tone: "primary", parallelCount: 1, parallelPos: 0.62 },
          { a: "P1", b: "P2", tone: "secondary" },
          { a: "P2", b: "P3", tone: "secondary" },
          { a: "P3", b: "P4", tone: "secondary" },
        ],
        points: [
          { id: "P2", tone: "secondary" },
          { id: "P3", tone: "secondary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "折線求角策略", en: "Zigzag angle strategy" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2024-q19-bends",
        prompt: {
          "zh-HK": "怎樣把 $p、q、r、s$ 用平行線角關係串起來？",
          en: "How to link $p, q, r, s$ by parallels?",
        },
        options: [
          {
            id: "opt-connect-ends",
            label: {
              "zh-HK": "連起上下兩平行線的左端點",
              en: "Join the two left endpoints",
            },
            correct: false,
            hint: {
              "zh-HK": "那會多出未知新角，反令折線更難處理。",
              en: "That adds unknown angles and does not unlock the bends.",
            },
          },
          {
            id: "opt-draw-parallels",
            label: {
              "zh-HK": "過中間兩個折點各畫平行線",
              en: "Draw parallels at both bends",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！過折點畫平行線即可逐層用內錯角與同旁內角串連！",
              en: "Right! Parallels at both bends link all four angles!",
            },
          },
          {
            id: "opt-assume-equal",
            label: {
              "zh-HK": "直接當作 $q = s$ 及 $p = r$",
              en: "Assume $q = s$ and $p = r$ directly",
            },
            correct: false,
            hint: {
              "zh-HK": "折線各段斜度無關，各角大小並不相等。",
              en: "The zigzag segments are not parallel, so angles differ.",
            },
          },
        ],
      },
    },
    {
      id: "s2-aux-l1",
      phase: "setup",
      subtitle: {
        "zh-HK": "先過上方折點向右畫平行線 $L_1$（虛線），把角 $q$ 拆成上下兩部分。",
        en: "First draw dashed parallel line $L_1$ rightwards at the upper bend to split angle $q$.",
      },
      formula: {
        "zh-HK": "作 $L_1 \\parallel$ 上方平行線（將 $q$ 拆成上下兩角）",
        en: "Draw $L_1 \\parallel$ top line (splitting $q$ into two parts)",
      },
      unlockAuxOps: [
        { op: "addPoint", id: "M2", x: 455, y: 155, showDot: false },
        { op: "addSegment", id: "auxL1", a: "P2", b: "M2", dashed: true, stroke: "#059669" },
        { op: "addLabel", pointId: "M2", text: "L₁", ox: 10, oy: -2 },
      ],
      highlight: {
        id: "h-s2-aux-l1",
        caption: {
          "zh-HK": "過上方折點畫平行輔助線 L₁",
          en: "Draw auxiliary parallel line L₁ through upper bend",
        },
        segments: [
          { a: "P0", b: "P1", tone: "primary", parallelCount: 1, parallelPos: 0.62 },
          { a: "P2", b: "M2", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.75 },
          { a: "P5", b: "P4", tone: "primary", parallelCount: 1, parallelPos: 0.62 },
          { a: "P1", b: "P2", tone: "secondary" },
          { a: "P2", b: "P3", tone: "secondary" },
        ],
        points: [{ id: "P2", tone: "auxiliary" }],
      },
      callout: {
        custom: { "zh-HK": "作平行輔助線 L₁", en: "Draw parallel aux. line L₁" },
        tone: "auxiliary",
      },
    },
    {
      id: "s3-aux-l2",
      phase: "setup",
      subtitle: {
        "zh-HK": "再過下方折點向左畫平行線 $L_2$（虛線），把 $r$ 旁的內角也一分為二；四線全平行，準備順推！",
        en: "Next draw dashed parallel line $L_2$ leftwards at the lower bend to split the angle beside $r$. All four lines are now parallel!",
      },
      formula: {
        "zh-HK": "四線平行：$\\text{上線} \\parallel L_1 \\parallel L_2 \\parallel \\text{下線}$",
        en: "Four parallels: $\\text{top} \\parallel L_1 \\parallel L_2 \\parallel \\text{bottom}$",
      },
      unlockAuxOps: [
        { op: "addPoint", id: "M3", x: 270, y: 253, showDot: false },
        { op: "addSegment", id: "auxL2", a: "P3", b: "M3", dashed: true, stroke: "#059669" },
        { op: "addLabel", pointId: "M3", text: "L₂", ox: -12, oy: 4 },
      ],
      highlight: {
        id: "h-s3-aux-l2",
        caption: {
          "zh-HK": "過下方折點畫平行輔助線 L₂，形成四條平行線",
          en: "Draw auxiliary parallel line L₂ through lower bend",
        },
        segments: [
          { a: "P0", b: "P1", tone: "primary", parallelCount: 1, parallelPos: 0.62 },
          { a: "P2", b: "M2", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.75 },
          { a: "M3", b: "P3", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.28 },
          { a: "P5", b: "P4", tone: "primary", parallelCount: 1, parallelPos: 0.62 },
        ],
        points: [{ id: "P3", tone: "auxiliary" }],
      },
      callout: {
        custom: { "zh-HK": "作平行輔助線 L₂", en: "Draw parallel aux. line L₂" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "P2", b: "M2", tone: "auxiliary", dashed: true, strokeHidden: true, parallelCount: 1, parallelPos: 0.75 },
          { a: "M3", b: "P3", tone: "auxiliary", dashed: true, strokeHidden: true, parallelCount: 1, parallelPos: 0.28 },
        ],
      },
    },

    // ── Part 2: Atomic Forward Derivation (1 theorem / 1 move per frame) ────
    {
      id: "f1-p1-interior",
      phase: "solve",
      subtitle: {
        "zh-HK": "先看最頂端折點：優角 $p$ 與內側銳角圍成周角 $360^{\\circ}$，故內側角為 $360^{\\circ} - p$。",
        en: "At the top bend, reflex angle $p$ and its interior angle make a full turn $360^{\\circ}$, giving $360^{\\circ} - p$.",
      },
      formula: {
        "zh-HK": "$\\text{頂點內角} = 360^{\\circ} - p$",
        en: "$\\text{top interior } \\angle = 360^{\\circ} - p$",
      },
      highlight: {
        id: "h-f1-p1-interior",
        caption: {
          "zh-HK": "同頂角得頂端內角 = 360° − p",
          en: "Angles at a point give top interior angle = 360° − p",
        },
        segments: [
          { a: "P0", b: "P1", tone: "primary" },
          { a: "P1", b: "P2", tone: "primary" },
        ],
        angles: [
          { vertex: "P1", arm1: "P0", arm2: "P2", tone: "primary", radius: 25, reflex: true, label: "p" },
          {
            vertex: "P1",
            arm1: "P0",
            arm2: "P2",
            tone: "derived",
            radius: 34,
            label: "360°−p",
            labelOffset: [-24, 11],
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
            vertex: "P1",
            arm1: "P0",
            arm2: "P2",
            tone: "derived",
            radius: 34,
            label: "360°−p",
            labelOffset: [-24, 11],
          },
        ],
      },
    },
    {
      id: "f2-alt-to-p2",
      phase: "solve",
      subtitle: {
        "zh-HK": "由上方平行線 $\\parallel L_1$，沿斜截線看 Z 字內錯角，把 $360^{\\circ} - p$ 傳到 $q$ 的上半角。",
        en: "Since top line $\\parallel L_1$, alternate angles along the transversal carry $360^{\\circ} - p$ to the upper part of $q$.",
      },
      formula: {
        "zh-HK": "$q \\text{ 上半角} = 360^{\\circ} - p$",
        en: "$\\text{upper part of } q = 360^{\\circ} - p$",
      },
      highlight: {
        id: "h-f2-alt-to-p2",
        caption: {
          "zh-HK": "平行線內錯角把 360° − p 傳至 q 上半角",
          en: "Alternate angles transfer 360° − p to upper part of q",
        },
        segments: [
          { a: "P0", b: "P1", tone: "primary", parallelCount: 1, parallelPos: 0.62 },
          { a: "P1", b: "P2", tone: "primary" },
          { a: "P2", b: "M2", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.75 },
        ],
        angles: [
          {
            vertex: "P1",
            arm1: "P0",
            arm2: "P2",
            tone: "primary",
            radius: 34,
            doubleArc: true,
            label: "360°−p",
            labelOffset: [-24, 11],
          },
          {
            vertex: "P2",
            arm1: "P1",
            arm2: "M2",
            tone: "derived",
            radius: 44,
            doubleArc: true,
            label: "360°−p",
            labelOffset: [22, -14],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "P1", arm1: "P0", arm2: "P2", radius: 34, offset: [6, 18] },
            to: { kind: "angle", vertex: "P2", arm1: "P1", arm2: "M2", radius: 44, offset: [32, -22] },
            tone: "derived",
            curve: -18,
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
            vertex: "P2",
            arm1: "P1",
            arm2: "M2",
            tone: "derived",
            radius: 44,
            label: "360°−p",
            labelOffset: [22, -14],
          },
        ],
      },
    },
    {
      id: "f3-split-q",
      phase: "solve",
      subtitle: {
        "zh-HK": "整隻角 $q$ 減去上半角 $(360^{\\circ} - p)$，即得 $q$ 的下半角為 $p + q - 360^{\\circ}$。",
        en: "Subtracting the upper part $(360^{\\circ} - p)$ from $q$ leaves the lower part $p + q - 360^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$q \\text{ 下半角} = q - (360^{\\circ} - p) = p + q - 360^{\\circ}$",
        en: "$\\text{lower part of } q = q - (360^{\\circ} - p) = p + q - 360^{\\circ}$",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "P1", arm1: "P0", arm2: "P2" },
      ],
      highlight: {
        id: "h-f3-split-q",
        caption: {
          "zh-HK": "折點拆角得 q 下半角 = p + q − 360°",
          en: "Splitting q gives lower part = p + q − 360°",
        },
        segments: [
          { a: "P2", b: "P1", tone: "primary" },
          { a: "P2", b: "M2", tone: "auxiliary", dashed: true },
          { a: "P2", b: "P3", tone: "derived" },
        ],
        angles: [
          {
            vertex: "P2",
            arm1: "P1",
            arm2: "M2",
            tone: "primary",
            radius: 44,
            label: "360°−p",
            labelOffset: [22, -14],
          },
          {
            vertex: "P2",
            arm1: "M2",
            arm2: "P3",
            tone: "derived",
            radius: 48,
            label: "p+q−360°",
            labelOffset: [38, 4],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "折點拆角", en: "Split angle q" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "P2",
            arm1: "M2",
            arm2: "P3",
            tone: "derived",
            radius: 48,
            label: "p+q−360°",
            labelOffset: [38, 4],
          },
        ],
      },
    },
    {
      id: "f4-alt-to-p3",
      phase: "solve",
      subtitle: {
        "zh-HK": "因 $L_1 \\parallel L_2$，沿中間截線再用 Z 字內錯角，把 $p + q - 360^{\\circ}$ 傳到下方折點的上半角。",
        en: "Since $L_1 \\parallel L_2$, alternate angles along the middle transversal carry $p + q - 360^{\\circ}$ to the upper part at the lower bend.",
      },
      formula: {
        "zh-HK": "$r \\text{ 旁上半角} = p + q - 360^{\\circ}$",
        en: "$\\text{upper } \\angle \\text{ beside } r = p + q - 360^{\\circ}$",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "P1", arm1: "P0", arm2: "P2" },
        { kind: "angle", vertex: "P2", arm1: "P1", arm2: "M2" },
      ],
      highlight: {
        id: "h-f4-alt-to-p3",
        caption: {
          "zh-HK": "平行線內錯角把 p + q − 360° 傳至下方折點上半角",
          en: "Alternate angles transfer p + q − 360° to upper angle at lower bend",
        },
        segments: [
          { a: "P2", b: "M2", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.75 },
          { a: "P2", b: "P3", tone: "primary" },
          { a: "M3", b: "P3", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.28 },
        ],
        angles: [
          {
            vertex: "P2",
            arm1: "M2",
            arm2: "P3",
            tone: "primary",
            radius: 48,
            doubleArc: true,
            label: "p+q−360°",
            labelOffset: [38, 4],
          },
          {
            vertex: "P3",
            arm1: "P2",
            arm2: "M3",
            tone: "derived",
            radius: 38,
            doubleArc: true,
            label: "p+q−360°",
            labelOffset: [-42, 0],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "P2", arm1: "M2", arm2: "P3", radius: 48, offset: [56, 11] },
            to: { kind: "angle", vertex: "P3", arm1: "P2", arm2: "M3", radius: 38, offset: [10, 4] },
            tone: "derived",
            curve: -22,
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
            vertex: "P3",
            arm1: "P2",
            arm2: "M3",
            tone: "derived",
            radius: 38,
            label: "p+q−360°",
            labelOffset: [-42, 0],
          },
        ],
      },
    },
    {
      id: "f5-int-from-s",
      phase: "solve",
      subtitle: {
        "zh-HK": "看最下方：$L_2 \\parallel$ 下方平行線，同旁內角互補，故 $r$ 旁下半角為 $180^{\\circ} - s$。",
        en: "At the bottom, $L_2 \\parallel$ bottom line, so interior angles sum to $180^{\\circ}$, giving $180^{\\circ} - s$.",
      },
      formula: {
        "zh-HK": "$r \\text{ 旁下半角} + s = 180^{\\circ} \\implies r \\text{ 旁下半角} = 180^{\\circ} - s$",
        en: "$\\text{lower } \\angle + s = 180^{\\circ} \\implies \\text{lower } \\angle = 180^{\\circ} - s$",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "P1", arm1: "P0", arm2: "P2" },
        { kind: "angle", vertex: "P2", arm1: "P1", arm2: "M2" },
        { kind: "angle", vertex: "P2", arm1: "M2", arm2: "P3" },
      ],
      highlight: {
        id: "h-f5-int-from-s",
        caption: {
          "zh-HK": "平行線同旁內角得 r 旁下半角 = 180° − s",
          en: "Interior angles between parallels give 180° − s",
        },
        segments: [
          { a: "M3", b: "P3", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.28 },
          { a: "P3", b: "P4", tone: "primary" },
          { a: "P5", b: "P4", tone: "primary", parallelCount: 1, parallelPos: 0.62 },
        ],
        angles: [
          { vertex: "P4", arm1: "P3", arm2: "P5", tone: "primary", radius: 28, label: "s" },
          {
            vertex: "P3",
            arm1: "M3",
            arm2: "P4",
            tone: "derived",
            radius: 34,
            label: "180°−s",
            labelOffset: [-14, 8],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "P4", arm1: "P3", arm2: "P5", radius: 28, offset: [4, -12] },
            to: { kind: "angle", vertex: "P3", arm1: "M3", arm2: "P4", radius: 34, offset: [-29, 16] },
            tone: "derived",
            curve: -18,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線同旁內角",
          en: "int. ∠s, // lines",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "P3",
            arm1: "M3",
            arm2: "P4",
            tone: "derived",
            radius: 34,
            label: "180°−s",
            labelOffset: [-14, 8],
          },
        ],
      },
    },
    {
      id: "f6-angles-at-p3-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "三個角在下方折點圍成周角 $360^{\\circ}$：合併化簡得 $p + q + r - s = 540^{\\circ}$，選 D！",
        en: "The three angles around the lower bend sum to $360^{\\circ}$, simplifying to $p + q + r - s = 540^{\\circ}$ (D)!",
      },
      formula: {
        "zh-HK": "$(p + q - 360^{\\circ}) + (180^{\\circ} - s) + r = 360^{\\circ} \\implies p + q + r - s = 540^{\\circ}$",
        en: "$(p + q - 360^{\\circ}) + (180^{\\circ} - s) + r = 360^{\\circ} \\implies p + q + r - s = 540^{\\circ}$",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "P1", arm1: "P0", arm2: "P2" },
        { kind: "angle", vertex: "P2", arm1: "P1", arm2: "M2" },
        { kind: "angle", vertex: "P2", arm1: "M2", arm2: "P3" },
      ],
      highlight: {
        id: "h-f6-angles-at-p3-final",
        caption: {
          "zh-HK": "下方折點同頂角之和 = 360°，化簡得 p + q + r − s = 540°（答案 D）",
          en: "Angles at the lower bend sum to 360°, giving p + q + r − s = 540° (Answer D)",
        },
        segments: [
          { a: "P2", b: "P3", tone: "primary" },
          { a: "M3", b: "P3", tone: "auxiliary", dashed: true },
          { a: "P3", b: "P4", tone: "primary" },
        ],
        angles: [
          {
            vertex: "P3",
            arm1: "P2",
            arm2: "M3",
            tone: "derived",
            radius: 38,
            label: "p+q−360°",
            labelOffset: [-42, 0],
          },
          {
            vertex: "P3",
            arm1: "M3",
            arm2: "P4",
            tone: "derived",
            radius: 34,
            label: "180°−s",
            labelOffset: [-14, 8],
          },
          {
            vertex: "P3",
            arm1: "P2",
            arm2: "P4",
            tone: "target",
            radius: 25,
            reflex: true,
            label: "r",
          },
        ],
      },
      callout: {
        theorem: {
          zh: "同頂角",
          en: "∠s at a pt.",
        },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "平行輔助線", en: "Aux. Parallels" },
      text: {
        "zh-HK": "過兩個中間折點各作平行線 $L_1、L_2$，使 $\\text{上線} \\parallel L_1 \\parallel L_2 \\parallel \\text{下線}$。",
        en: "Draw parallel lines $L_1$ and $L_2$ through the two bends so $\\text{top} \\parallel L_1 \\parallel L_2 \\parallel \\text{bottom}$.",
      },
    },
    {
      badge: { zh: "串角路線", en: "Angle Chain" },
      text: {
        "zh-HK": "先由 $p$ 得內角 $360^{\\circ} - p$，沿平行線逐層傳至下方折點，再與 $s$ 的同旁內角及 $r$ 湊成周角 $360^{\\circ}$。",
        en: "Convert $p$ to $360^{\\circ} - p$, chain alternate angles to the lower bend, then combine with $180^{\\circ} - s$ and $r$ to sum to $360^{\\circ}$.",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "遇見平行線間的多段折線，過每個中間折點畫平行輔助線，再逐層用「內錯角」與「同旁內角」把各角匯聚到同一折點列式即可。",
    en: "For any zigzag between parallel lines, draw a parallel line through each bend, then chain alternate and interior angles to one bend to form a single equation.",
  },
};
