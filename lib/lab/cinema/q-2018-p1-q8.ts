import type { LabPrototype } from "../types.ts";

export const Q_2018_P1_Q8: LabPrototype = {
  id: "dse-2018-p1-q8",
  questionId: "dse-2018-p1-q8",
  wave: 11,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2018 P1 Q8 · 圓形求角 · 平行弦與相交弦",
    en: "2018 P1 Q8 · Circle Angles · Parallel & Intersecting Chords",
  },
  topicTag: {
    "zh-HK": "cp-11 圓的基本性質",
    en: "cp-11 Basic Properties of Circles",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖 1 中，", en: "In Figure 1, " },
    },
    {
      text: { "zh-HK": "$ABCDE$ 是一個圓", en: "$ABCDE$ is a circle" },
      givenId: "g-circle",
    },
    {
      text: { "zh-HK": "。已知 ", en: ". It is given that " },
    },
    {
      text: { "zh-HK": "$AB // ED$", en: "$AB // ED$" },
      givenId: "g-parallel",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$AD$ 與 $BE$ 相交於點 $F$",
        en: "$AD$ and $BE$ intersect at the point $F$",
      },
      givenId: "g-intersect",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "以 $\\theta$ 表示 $x$ 及 $y$",
        en: "Express $x$ and $y$ in terms of $\\theta$",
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
        "zh-HK": "圓周上五點 A, B, C, D, E",
        en: "Five concyclic points A, B, C, D, E",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
        { id: "E", tone: "primary" },
      ],
    },
    "g-parallel": {
      id: "g-parallel",
      caption: {
        "zh-HK": "已知平行弦 AB // ED",
        en: "Given parallel chords AB // ED",
      },
      segments: [
        { a: "A", b: "B", tone: "primary", parallelCount: 1 },
        { a: "E", b: "D", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-intersect": {
      id: "g-intersect",
      caption: {
        "zh-HK": "弦 AD 與 BE 相交於點 F",
        en: "Chords AD and BE intersect at F",
      },
      segments: [
        { a: "A", b: "D", tone: "primary" },
        { a: "B", b: "E", tone: "primary" },
      ],
      points: [{ id: "F", tone: "primary" }],
    },
  },
  targetHighlight: {
    id: "h-target-xy",
    caption: {
      "zh-HK": "以 θ 表示目標角 x 與 y",
      en: "Target angles x and y in terms of θ",
    },
    segments: [
      { a: "A", b: "B", tone: "target" },
      { a: "A", b: "D", tone: "target" },
      { a: "F", b: "E", tone: "target" },
    ],
    angles: [
      { vertex: "A", arm1: "B", arm2: "D", tone: "target", radius: 34, label: "x" },
      { vertex: "F", arm1: "E", arm2: "D", tone: "target", radius: 23, label: "y" },
    ],
  },
  targetLabel: {
    "zh-HK": "以 $\\theta$ 表示 $x$ 及 $y$",
    en: "$x$ and $y$ in terms of $\\theta$",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求角", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (ZERO derived tone, ZERO computed expressions on diagram) ─
    {
      id: "s1-targets",
      phase: "setup",
      subtitle: {
        "zh-HK": "目標是以 $\\theta$ 表示 $x$ 及 $y$。先留意 $x$（$\\angle BAD$）與 $\\theta$（$\\angle BCD$）同在圓上。",
        en: "Goal: express $x$ and $y$ in terms of $\\theta$. First compare $x$ ($\\angle BAD$) and $\\theta$ ($\\angle BCD$) on the circle.",
      },
      highlight: {
        id: "h-s1-targets",
        caption: {
          "zh-HK": "鎖定目標角 x 與 y，以及已知角 θ",
          en: "Targets x & y with given angle θ",
        },
        circles: [{ centerId: "O", tone: "primary" }],
        segments: [
          { a: "A", b: "B", tone: "target" },
          { a: "A", b: "D", tone: "target" },
          { a: "F", b: "E", tone: "target" },
          { a: "B", b: "C", tone: "primary" },
          { a: "C", b: "D", tone: "primary" },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "D", tone: "primary", radius: 25, label: "θ" },
          { vertex: "A", arm1: "B", arm2: "D", tone: "target", radius: 34, label: "x" },
          { vertex: "F", arm1: "E", arm2: "D", tone: "target", radius: 23, label: "y" },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定目標 x 與 y", en: "Targets x & y" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "C", arm1: "B", arm2: "D", tone: "primary", radius: 25, label: "θ" },
        ],
      },
      checkpoint: {
        id: "cp-2018-p1-q8-cyclic",
        prompt: {
          "zh-HK": "動動腦：哪一條圓形性質能一步連起 $x$ 與 $\\theta$？",
          en: "Think: which circle property links $x$ directly to $\\theta$?",
        },
        options: [
          {
            id: "opt-same-seg",
            label: {
              "zh-HK": "同弓形內的圓周角",
              en: "Angles in the same segment",
            },
            correct: false,
            hint: {
              "zh-HK": "$x$ 與 $\\theta$ 在弦 $BD$ 兩側，並非對著同一條弧。",
              en: "$x$ and $\\theta$ lie on opposite sides of chord $BD$, not on the same arc.",
            },
          },
          {
            id: "opt-cyclic-quad",
            label: {
              "zh-HK": "圓內接四邊形對角互補",
              en: "Opposite angles of a cyclic quadrilateral",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！$A, B, C, D$ 共圓，$x$ 與 $\\theta$ 正是一組對角！",
              en: "Correct! $A, B, C, D$ are concyclic, so $x$ and $\\theta$ are opposite angles!",
            },
          },
          {
            id: "opt-alt-lines",
            label: {
              "zh-HK": "平行線內錯角",
              en: "Alternate angles on parallel lines",
            },
            correct: false,
            hint: {
              "zh-HK": "$\\theta$ 的兩臂是 $BC$ 與 $CD$，未碰到平行弦 $ED$。",
              en: "The arms of $\\theta$ are $BC$ and $CD$, which do not meet $ED$.",
            },
          },
        ],
      },
    },
    {
      id: "s2-cyclic-plan",
      phase: "setup",
      subtitle: {
        "zh-HK": "$A, B, C, D$ 四點共圓，圓內接四邊形 $ABCD$ 的對角互補，直接就能由 $\\theta$ 表示出 $x$！",
        en: "$A, B, C, D$ form cyclic quadrilateral $ABCD$; opposite angles are supplementary, linking $x$ directly to $\\theta$!",
      },
      formula: {
        "zh-HK": "$x + \\theta = 180^{\\circ} \\implies x \\Longleftarrow \\theta$",
        en: "$x + \\theta = 180^{\\circ} \\implies x \\Longleftarrow \\theta$",
      },
      highlight: {
        id: "h-s2-cyclic-plan",
        caption: {
          "zh-HK": "圓內接四邊形 ABCD 對角互補",
          en: "Opposite angles of cyclic quadrilateral ABCD",
        },
        circles: [{ centerId: "O", tone: "primary" }],
        polygons: [{ points: ["A", "B", "C", "D"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "B", b: "C", tone: "secondary" },
          { a: "C", b: "D", tone: "secondary" },
          { a: "A", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "D", tone: "target", radius: 34, label: "x" },
          { vertex: "C", arm1: "B", arm2: "D", tone: "primary", radius: 25, label: "θ" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "B", arm2: "D", radius: 34, offset: [16, 0] },
            to: { kind: "angle", vertex: "C", arm1: "B", arm2: "D", radius: 25, offset: [-16, -4] },
            tone: "target",
            dashed: true,
            curve: -48,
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
      id: "s3-tri-fde",
      phase: "setup",
      subtitle: {
        "zh-HK": "接著倒推目標角 $y$：它位於 $\\triangle FDE$ 內，只要找到兩隻底角 $\\angle ADE$ 與 $\\angle BED$ 便能解出 $y$！",
        en: "Next plan backwards for $y$: inside $\\triangle FDE$, finding base angles $\\angle ADE$ and $\\angle BED$ determines $y$!",
      },
      formula: {
        "zh-HK": "$y = 180^{\\circ} - \\angle ADE - \\angle BED \\quad (\\triangle FDE)$",
        en: "$y = 180^{\\circ} - \\angle ADE - \\angle BED \\quad (\\triangle FDE)$",
      },
      highlight: {
        id: "h-s3-tri-fde",
        caption: {
          "zh-HK": "鎖定 △FDE 內角和求 y",
          en: "Angle sum of △FDE for target y",
        },
        polygons: [{ points: ["F", "D", "E"], tone: "secondary" }],
        segments: [
          { a: "F", b: "D", tone: "secondary" },
          { a: "F", b: "E", tone: "secondary" },
          { a: "E", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "F", arm1: "E", arm2: "D", tone: "target", radius: 23, label: "y" },
          { vertex: "D", arm1: "A", arm2: "E", tone: "secondary", radius: 26, label: "∠ADE" },
          { vertex: "E", arm1: "B", arm2: "D", tone: "secondary", radius: 26, label: "∠BED" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "F", arm1: "E", arm2: "D", radius: 23, offset: [14, 0] },
            to: { kind: "angle", vertex: "D", arm1: "A", arm2: "E", radius: 26, offset: [-16, -6] },
            tone: "secondary",
            dashed: true,
            curve: -14,
          },
          {
            from: { kind: "angle", vertex: "F", arm1: "E", arm2: "D", radius: 23, offset: [-14, 0] },
            to: { kind: "angle", vertex: "E", arm1: "B", arm2: "D", radius: 26, offset: [16, -6] },
            tone: "secondary",
            dashed: true,
            curve: 14,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "secondary",
      },
    },
    {
      id: "s4-alt-ade",
      phase: "setup",
      subtitle: {
        "zh-HK": "先找右底角 $\\angle ADE$：已知 $AB // ED$，沿截線 $AD$ 看 Z 字形內錯角（雙弧），直接連回 $x$！",
        en: "First find $\\angle ADE$: since $AB // ED$, alternate angles along transversal $AD$ (double arcs) link it straight back to $x$!",
      },
      formula: {
        "zh-HK": "$\\angle ADE \\Longleftarrow x \\quad (AB // ED)$",
        en: "$\\angle ADE \\Longleftarrow x \\quad (AB // ED)$",
      },
      highlight: {
        id: "h-s4-alt-ade",
        caption: {
          "zh-HK": "平行線內錯角 ∠ADE = x",
          en: "Alternate angles ∠ADE = x",
        },
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1 },
          { a: "E", b: "D", tone: "primary", parallelCount: 1 },
          { a: "A", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "secondary", radius: 26, doubleArc: true, label: "∠ADE" },
          { vertex: "A", arm1: "B", arm2: "D", tone: "target", radius: 34, doubleArc: true, label: "x" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "A", arm2: "E", radius: 26, offset: [-8, -14] },
            to: { kind: "angle", vertex: "A", arm1: "B", arm2: "D", radius: 34, offset: [16, 8] },
            tone: "secondary",
            dashed: true,
            curve: 58,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, AB // ED",
        },
        tone: "primary",
      },
    },
    {
      id: "s5-same-seg-bed",
      phase: "setup",
      subtitle: {
        "zh-HK": "再找左底角 $\\angle BED$：它與 $x$（$\\angle BAD$）同對弧 $BCD$！兩底角全接回 $x$，路線全通！",
        en: "Next find $\\angle BED$: it subtends the same arc $BCD$ as $x$ ($\\angle BAD$). Both base angles link back to $x$ — route closed!",
      },
      formula: {
        "zh-HK": "$\\angle BED \\Longleftarrow \\angle BAD = x \\quad (\\text{同對弧 } BCD)$",
        en: "$\\angle BED \\Longleftarrow \\angle BAD = x \\quad (\\text{same arc } BCD)$",
      },
      highlight: {
        id: "h-s5-same-seg-bed",
        caption: {
          "zh-HK": "同弧 BCD 上的圓周角 ∠BED = x",
          en: "Angles in the same segment on arc BCD",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "B",
            to: "D",
            tone: "secondary",
            label: { "zh-HK": "同弧 BCD", en: "Arc BCD" },
            labelOffset: [42, -48],
          },
        ],
        segments: [
          { a: "A", b: "B", tone: "target" },
          { a: "A", b: "D", tone: "target" },
          { a: "B", b: "E", tone: "secondary" },
          { a: "E", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "E", arm1: "B", arm2: "D", tone: "secondary", radius: 26, label: "∠BED" },
          { vertex: "A", arm1: "B", arm2: "D", tone: "target", radius: 34, label: "x" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "E", arm1: "B", arm2: "D", radius: 26, offset: [-16, -14] },
            to: { kind: "angle", vertex: "A", arm1: "B", arm2: "D", radius: 34, offset: [-6, 16] },
            tone: "secondary",
            dashed: true,
            curve: -54,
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

    // ── Part 2: Atomic Forward Solve (1 theorem per frame, solid transfer arrows) ─
    {
      id: "f1-find-x",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：在圓內接四邊形 $ABCD$ 中，對角 $x$ 與 $\\theta$ 互補，先用 $\\theta$ 表示出 $x$。",
        en: "Step 1: In cyclic quadrilateral $ABCD$, opposite angles $x$ and $\\theta$ are supplementary, giving $x$ in terms of $\\theta$.",
      },
      formula: {
        "zh-HK": "$x + \\theta = 180^{\\circ} \\implies x = 180^{\\circ} - \\theta$",
        en: "$x + \\theta = 180^{\\circ} \\implies x = 180^{\\circ} - \\theta$",
      },
      highlight: {
        id: "h-f1-find-x",
        caption: {
          "zh-HK": "圓內接四邊形對角得 x = 180° − θ",
          en: "Cyclic quadrilateral gives x = 180° − θ",
        },
        circles: [{ centerId: "O", tone: "primary" }],
        polygons: [{ points: ["A", "B", "C", "D"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "C", tone: "derived" },
          { a: "C", b: "D", tone: "derived" },
          { a: "A", b: "D", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "D", tone: "primary", radius: 25, label: "θ" },
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "target",
            radius: 34,
            label: "x = 180°−θ",
            labelOffset: [26, 2],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "B", arm2: "D", radius: 25, offset: [-16, -4] },
            to: { kind: "angle", vertex: "A", arm1: "B", arm2: "D", radius: 34, offset: [64, 4] },
            tone: "derived",
            curve: 48,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓內接四邊形對角",
          en: "opp. ∠s, cyclic quad.",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "target",
            radius: 34,
            label: "x = 180°−θ",
            labelOffset: [26, 2],
          },
        ],
      },
    },
    {
      id: "f2-find-ade",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：已知 $AB // ED$，由內錯角（雙弧）把 $x = 180^{\\circ} - \\theta$ 沿截線 $AD$ 搬至 $\\angle ADE$。",
        en: "Step 2: Since $AB // ED$, alternate angles (double arcs) along transversal $AD$ transfer $x = 180^{\\circ} - \\theta$ to $\\angle ADE$.",
      },
      formula: {
        "zh-HK": "$\\angle ADE = x = 180^{\\circ} - \\theta$",
        en: "$\\angle ADE = x = 180^{\\circ} - \\theta$",
      },
      highlight: {
        id: "h-f2-find-ade",
        caption: {
          "zh-HK": "內錯角傳遞 180°−θ 至 ∠ADE",
          en: "Alternate angles transfer 180°−θ to ∠ADE",
        },
        segments: [
          { a: "A", b: "B", tone: "derived", parallelCount: 1 },
          { a: "E", b: "D", tone: "derived", parallelCount: 1 },
          { a: "A", b: "D", tone: "derived" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "secondary",
            radius: 34,
            doubleArc: true,
            label: "180°−θ",
            labelOffset: [20, 2],
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "derived",
            radius: 26,
            doubleArc: true,
            label: "180°−θ",
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "B", arm2: "D", radius: 34, offset: [24, 14] },
            to: { kind: "angle", vertex: "D", arm1: "A", arm2: "E", radius: 26, offset: [-8, -14] },
            tone: "derived",
            curve: -58,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, AB // ED",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "derived",
            radius: 26,
            doubleArc: true,
            label: "180°−θ",
          },
        ],
      },
    },
    {
      id: "f3-find-bed",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：由同弓形內的圓周角（同對弧 $BCD$），再把 $x = 180^{\\circ} - \\theta$ 搬至 $\\angle BED$。",
        en: "Step 3: By angles in the same segment (arc $BCD$), carry $x = 180^{\\circ} - \\theta$ down to $\\angle BED$.",
      },
      formula: {
        "zh-HK": "$\\angle BED = \\angle BAD = x = 180^{\\circ} - \\theta$",
        en: "$\\angle BED = \\angle BAD = x = 180^{\\circ} - \\theta$",
      },
      highlight: {
        id: "h-f3-find-bed",
        caption: {
          "zh-HK": "同弓形圓周角傳遞 180°−θ 至 ∠BED",
          en: "Same-segment angles transfer 180°−θ to ∠BED",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "B",
            to: "D",
            tone: "secondary",
            label: { "zh-HK": "同弧 BCD", en: "Arc BCD" },
            labelOffset: [42, -48],
          },
        ],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "A", b: "D", tone: "derived" },
          { a: "B", b: "E", tone: "derived" },
          { a: "E", b: "D", tone: "derived" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "secondary",
            radius: 34,
            label: "180°−θ",
            labelOffset: [20, 2],
          },
          {
            vertex: "E",
            arm1: "B",
            arm2: "D",
            tone: "derived",
            radius: 26,
            label: "180°−θ",
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "B", arm2: "D", radius: 34, offset: [-4, 16] },
            to: { kind: "angle", vertex: "E", arm1: "B", arm2: "D", radius: 26, offset: [-16, -14] },
            tone: "derived",
            curve: 54,
          },
        ],
      },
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
            vertex: "E",
            arm1: "B",
            arm2: "D",
            tone: "derived",
            radius: 26,
            label: "180°−θ",
          },
        ],
      },
    },
    {
      id: "f4-find-y",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：在 $\\triangle FDE$ 用三角形內角和減去兩隻底角 $180^{\\circ} - \\theta$，得出 $y = 2\\theta - 180^{\\circ}$！",
        en: "Step 4: Apply the angle sum of $\\triangle FDE$ to subtract both base angles $180^{\\circ} - \\theta$, giving $y = 2\\theta - 180^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$y = 180^{\\circ} - 2(180^{\\circ} - \\theta) = 2\\theta - 180^{\\circ}$",
        en: "$y = 180^{\\circ} - 2(180^{\\circ} - \\theta) = 2\\theta - 180^{\\circ}$",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "D", arm1: "A", arm2: "E" },
        { kind: "angle", vertex: "E", arm1: "B", arm2: "D" },
      ],
      highlight: {
        id: "h-f4-find-y",
        caption: {
          "zh-HK": "得出 x = 180° − θ 與 y = 2θ − 180°",
          en: "Final answers: x = 180° − θ and y = 2θ − 180°",
        },
        polygons: [{ points: ["F", "D", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "target" },
          { a: "A", b: "D", tone: "target" },
          { a: "F", b: "E", tone: "target" },
          { a: "E", b: "D", tone: "derived" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "secondary",
            radius: 26,
            label: "180°−θ",
          },
          {
            vertex: "E",
            arm1: "B",
            arm2: "D",
            tone: "secondary",
            radius: 26,
            label: "180°−θ",
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "target",
            radius: 34,
            label: "x = 180°−θ",
            labelOffset: [26, 2],
          },
          {
            vertex: "F",
            arm1: "E",
            arm2: "D",
            tone: "target",
            radius: 23,
            label: "y = 2θ−180°",
            labelOffset: [0, -2],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "F",
            arm1: "E",
            arm2: "D",
            tone: "target",
            radius: 23,
            label: "y = 2θ−180°",
            labelOffset: [0, -2],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "圓內接四邊形", en: "Cyclic Quad." },
      text: {
        "zh-HK": "先由圓內接四邊形 $ABCD$ 對角互補，直接以 $\\theta$ 表示出 $x = 180^{\\circ} - \\theta$",
        en: "First use opposite angles of cyclic quadrilateral $ABCD$ to express $x = 180^{\\circ} - \\theta$",
      },
    },
    {
      badge: { zh: "雙路搬角", en: "Two-Route Transfer" },
      text: {
        "zh-HK": "再以平行線內錯角（$AB // ED$）與同弓形圓周角（弧 $BCD$）把 $x$ 同時搬進 $\\triangle FDE$ 兩隻底角，內角和即求 $y$",
        en: "Then carry $x$ into both base angles of $\\triangle FDE$ via alternate angles ($AB // ED$) and angles in the same segment (arc $BCD$), and apply angle sum of $\\triangle FDE$ for $y$",
      },
    },
  ],
  finalAnswers: [
    {
      text: {
        "zh-HK": "$x = 180^{\\circ} - \\theta$， $y = 2\\theta - 180^{\\circ}$",
        en: "$x = 180^{\\circ} - \\theta$, $y = 2\\theta - 180^{\\circ}$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓內見平行弦與相交弦：先用圓內接四邊形對角定出 $x = 180^{\\circ} - \\theta$，再用內錯角與同弓形圓周角把同一個 $x$ 雙路送進 $\\triangle FDE$ 底角，內角和一步解出 $y = 2\\theta - 180^{\\circ}$！",
    en: "With parallel and intersecting chords in a circle, first express $x = 180^{\\circ} - \\theta$ via cyclic quadrilateral $ABCD$, then transfer $x$ into both base angles of $\\triangle FDE$ (alternate angles & same-segment angles) to get $y = 2\\theta - 180^{\\circ}$.",
  },
};
