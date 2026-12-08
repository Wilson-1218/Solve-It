import type { LabPrototype } from "../types.ts";

export const Q_2014_P2_Q41: LabPrototype = {
  id: "dse-2014-p2-q41",
  questionId: "dse-2014-p2-q41",
  wave: 7,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2014 P2 Q41 · 圓形求角 · 切線與內心",
    en: "2014 P2 Q41 · Circle Angles · Tangent & In-centre",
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
      text: { "zh-HK": "$PQS$ 為一圓", en: "$PQS$ is a circle" },
      givenId: "g-circle",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "把 $PQ$ 延長至 $R$ 使得 $RS$ 為該圓在 $S$ 的切線",
        en: "$PQ$ is produced to $R$ such that $RS$ is the tangent to the circle at $S$",
      },
      givenId: "g-tangent",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$I$ 為 $\\triangle QRS$ 的內心",
        en: "$I$ is the in-centre of $\\triangle QRS$",
      },
      givenId: "g-incentre",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$\\angle IRQ = 12^{\\circ}$",
        en: "$\\angle IRQ = 12^{\\circ}$",
      },
      givenId: "g-irq",
    },
    {
      text: { "zh-HK": " 且 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$\\angle PSQ = 70^{\\circ}$",
        en: "$\\angle PSQ = 70^{\\circ}$",
      },
      givenId: "g-psq",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle QPS =$", en: "$\\angle QPS =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-circle": {
      id: "g-circle",
      caption: {
        "zh-HK": "圓周上三點 P, Q, S",
        en: "Three points P, Q, S on the circle",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      points: [
        { id: "P", tone: "primary" },
        { id: "Q", tone: "primary" },
        { id: "S", tone: "primary" },
      ],
    },
    "g-tangent": {
      id: "g-tangent",
      caption: {
        "zh-HK": "PQ 延長至 R，RS 為圓在 S 的切線",
        en: "PQ produced to R; RS is tangent to the circle at S",
      },
      segments: [
        { a: "P", b: "R", tone: "primary" },
        {
          a: "R",
          b: "S",
          tone: "primary",
          label: { "zh-HK": "切線", en: "Tangent" },
          labelOffset: [22, -20],
        },
      ],
      points: [
        { id: "S", tone: "primary" },
        { id: "R", tone: "primary" },
      ],
    },
    "g-incentre": {
      id: "g-incentre",
      caption: {
        "zh-HK": "I 為 △QRS 的內心",
        en: "I is the in-centre of △QRS",
      },
      polygons: [{ points: ["Q", "R", "S"], tone: "primary" }],
      segments: [{ a: "I", b: "R", tone: "primary" }],
      points: [{ id: "I", tone: "primary" }],
    },
    "g-irq": {
      id: "g-irq",
      caption: {
        "zh-HK": "題幹已知 ∠IRQ = 12°",
        en: "Given ∠IRQ = 12°",
      },
      segments: [
        { a: "I", b: "R", tone: "primary" },
        { a: "Q", b: "R", tone: "primary" },
      ],
      angles: [
        {
          vertex: "R",
          arm1: "I",
          arm2: "Q",
          tone: "primary",
          radius: 62,
          label: "12°",
        },
      ],
    },
    "g-psq": {
      id: "g-psq",
      caption: {
        "zh-HK": "題幹已知 ∠PSQ = 70°",
        en: "Given ∠PSQ = 70°",
      },
      segments: [
        { a: "P", b: "S", tone: "primary" },
        { a: "S", b: "Q", tone: "primary" },
      ],
      angles: [
        {
          vertex: "S",
          arm1: "P",
          arm2: "Q",
          tone: "primary",
          radius: 34,
          label: "70°",
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-qps",
    caption: { "zh-HK": "所求目標角 ∠QPS", en: "Target angle ∠QPS" },
    segments: [
      { a: "P", b: "Q", tone: "target" },
      { a: "P", b: "S", tone: "target" },
    ],
    angles: [
      {
        vertex: "P",
        arm1: "Q",
        arm2: "S",
        tone: "target",
        radius: 38,
        label: "?",
      },
    ],
  },
  targetLabel: {
    "zh-HK": "$\\angle QPS$",
    en: "$\\angle QPS$",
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
        "zh-HK":
          "目標角 $\\angle QPS$ 落在左下方，先設 $\\angle QPS = x$；已知切線 $RS$ 碰上內接 $\\triangle PQS$，怎樣把 $x$ 搬去右邊？",
        en: "Target $\\angle QPS$ sits at lower-left—set $\\angle QPS = x$. With tangent $RS$ meeting inscribed $\\triangle PQS$, how do we move $x$ rightward?",
      },
      formula: {
        "zh-HK": "設目標角 $\\angle QPS = x$（想想哪條圓定理能把 $x$ 搬到切點 $S$？）",
        en: "Let $\\angle QPS = x$ (which circle theorem moves $x$ over to tangent point $S$?)",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "設目標角 ∠QPS = x，觀察切線 RS 與內接 △PQS",
          en: "Set target ∠QPS = x; observe tangent RS and inscribed △PQS",
        },
        segments: [
          { a: "P", b: "Q", tone: "target" },
          { a: "P", b: "S", tone: "target" },
          { a: "S", b: "Q", tone: "primary" },
          {
            a: "R",
            b: "S",
            tone: "primary",
            label: { "zh-HK": "切線", en: "Tangent" },
            labelOffset: [22, -20],
          },
        ],
        angles: [
          {
            vertex: "P",
            arm1: "Q",
            arm2: "S",
            tone: "target",
            radius: 38,
            label: "x",
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "設目標角為 x", en: "Set target = x" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "S",
            arm1: "P",
            arm2: "Q",
            tone: "primary",
            radius: 34,
            label: "70°",
          },
          {
            vertex: "R",
            arm1: "I",
            arm2: "Q",
            tone: "primary",
            radius: 62,
            label: "12°",
          },
        ],
      },
      checkpoint: {
        id: "cp-2014-q41-theorem",
        prompt: {
          "zh-HK":
            "動動腦：切線 $RS$ 碰上圓內接 $\\triangle PQS$，哪條定理能直接把 $\\angle QPS = x$ 搬到切點 $S$？",
          en: "Think: tangent $RS$ meets inscribed $\\triangle PQS$—which theorem moves $\\angle QPS = x$ straight to tangent point $S$?",
        },
        options: [
          {
            id: "opt-semi",
            label: {
              "zh-HK": "半圓上的圓周角",
              en: "Angle in a semi-circle",
            },
            correct: false,
            hint: {
              "zh-HK": "題幹沒有給出任何直徑，所以不能套用半圓上的圓周角。",
              en: "No chord is given as a diameter, so angle in a semi-circle does not apply.",
            },
          },
          {
            id: "opt-same",
            label: {
              "zh-HK": "同弓形內的圓周角",
              en: "Angles in the same segment",
            },
            correct: false,
            hint: {
              "zh-HK": "圓上只有 $P, Q, S$ 三點，沒有第四點共弧；留意切線 $RS$ 與弦 $SQ$！",
              en: "Only three points $P, Q, S$ lie on the circle—focus on tangent $RS$ and chord $SQ$ instead!",
            },
          },
          {
            id: "opt-alt-seg",
            label: {
              "zh-HK": "交錯弓形的圓周角",
              en: "Angle in the alternate segment",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！切線 $RS$ 與弦 $SQ$ 的夾角 $\\angle RSQ$，正等於對面弓形的圓周角 $\\angle QPS = x$！",
              en: "Spot on! $\\angle RSQ$ between tangent $RS$ and chord $SQ$ equals $\\angle QPS = x$ in the alternate segment!",
            },
          },
        ],
      },
    },
    {
      id: "s2-alt-seg",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "由交錯弓形的圓周角，切線 $RS$ 與弦 $SQ$ 夾出的 $\\angle RSQ$ 等於 $\\angle QPS$，直接標作 $x$！",
        en: "By angle in the alternate segment, $\\angle RSQ$ between tangent $RS$ and chord $SQ$ equals $\\angle QPS$, so mark it $x$!",
      },
      formula: {
        "zh-HK": "$\\angle RSQ = \\angle QPS = x$",
        en: "$\\angle RSQ = \\angle QPS = x$",
      },
      highlight: {
        id: "h-s2-alt-seg",
        caption: {
          "zh-HK": "交錯弓形的圓周角：∠RSQ = ∠QPS = x",
          en: "Angle in the alternate segment: ∠RSQ = ∠QPS = x",
        },
        polygons: [{ points: ["P", "Q", "S"], tone: "secondary", dashed: true }],
        segments: [
          { a: "P", b: "Q", tone: "secondary" },
          { a: "Q", b: "S", tone: "secondary" },
          { a: "P", b: "S", tone: "secondary" },
          {
            a: "R",
            b: "S",
            tone: "secondary",
            label: { "zh-HK": "切線", en: "Tangent" },
            labelOffset: [22, -20],
          },
        ],
        angles: [
          {
            vertex: "P",
            arm1: "Q",
            arm2: "S",
            tone: "target",
            radius: 38,
            label: "x",
          },
          {
            vertex: "S",
            arm1: "Q",
            arm2: "R",
            tone: "secondary",
            radius: 42,
            label: "x",
            labelOffset: [2, 0],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "P",
              arm1: "Q",
              arm2: "S",
              radius: 38,
              offset: [14, -10],
            },
            to: {
              kind: "angle",
              vertex: "S",
              arm1: "Q",
              arm2: "R",
              radius: 42,
              offset: [-12, 10],
            },
            tone: "secondary",
            dashed: true,
            curve: 56,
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
      id: "s3-tri-prs",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "放大看大 $\\triangle PRS$：頂角 $\\angle PSR$ 由 $70^{\\circ}$ 與 $x$ 合為 $70^{\\circ}+x$，只差右下角 $\\angle PRS$ 就能列方程！",
        en: "Zoom out to big $\\triangle PRS$: $\\angle PSR$ combines $70^{\\circ}$ and $x$ into $70^{\\circ}+x$, leaving only $\\angle PRS$ to close the equation!",
      },
      formula: {
        "zh-HK": "$\\triangle PRS:\\; x + (70^{\\circ} + x) + \\angle PRS = 180^{\\circ}$",
        en: "$\\triangle PRS:\\; x + (70^{\\circ} + x) + \\angle PRS = 180^{\\circ}$",
      },
      highlight: {
        id: "h-s3-tri-prs",
        caption: {
          "zh-HK": "鎖定大 △PRS，尚欠右下角 ∠PRS",
          en: "Focus on big △PRS; only ∠PRS remains",
        },
        polygons: [{ points: ["P", "R", "S"], tone: "secondary" }],
        segments: [
          { a: "P", b: "R", tone: "secondary" },
          { a: "R", b: "S", tone: "secondary" },
          { a: "P", b: "S", tone: "secondary" },
          { a: "S", b: "Q", tone: "primary" },
        ],
        angles: [
          {
            vertex: "P",
            arm1: "Q",
            arm2: "S",
            tone: "target",
            radius: 38,
            label: "x",
          },
          {
            vertex: "S",
            arm1: "P",
            arm2: "Q",
            tone: "primary",
            radius: 34,
            label: "70°",
          },
          {
            vertex: "S",
            arm1: "Q",
            arm2: "R",
            tone: "secondary",
            radius: 42,
            label: "x",
            labelOffset: [2, 0],
          },
          {
            vertex: "S",
            arm1: "P",
            arm2: "R",
            tone: "secondary",
            radius: 80,
            label: "70°+x",
            labelOffset: [-16, 2],
          },
          {
            vertex: "R",
            arm1: "S",
            arm2: "Q",
            tone: "secondary",
            radius: 112,
            label: "∠PRS",
            labelOffset: [-10, 22],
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
      id: "s4-incentre",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "如何求 $\\angle PRS$（即 $\\angle QRS$）？$I$ 是 $\\triangle QRS$ 的內心，故 $RI$ 平分 $\\angle QRS$；路線全通，進下半場順推！",
        en: "How do we find $\\angle PRS$ ($= \\angle QRS$)? $I$ is the in-centre of $\\triangle QRS$, so $RI$ bisects $\\angle QRS$. Route closed—solve forward!",
      },
      formula: {
        "zh-HK": "$I\\text{ 為內心} \\Longrightarrow RI\\text{ 平分 }\\angle QRS \\Longrightarrow \\angle PRS = 2\\angle IRQ$",
        en: "$I\\text{ is in-centre} \\Longrightarrow RI\\text{ bisects }\\angle QRS \\Longrightarrow \\angle PRS = 2\\angle IRQ$",
      },
      highlight: {
        id: "h-s4-incentre",
        caption: {
          "zh-HK": "內心 I 令 RI 平分 ∠QRS，路線全通",
          en: "In-centre I makes RI bisect ∠QRS; route closed",
        },
        polygons: [{ points: ["Q", "R", "S"], tone: "secondary" }],
        segments: [
          { a: "Q", b: "R", tone: "secondary" },
          { a: "R", b: "S", tone: "secondary" },
          { a: "Q", b: "S", tone: "secondary" },
          { a: "I", b: "R", tone: "primary" },
        ],
        points: [{ id: "I", tone: "primary" }],
        angles: [
          {
            vertex: "R",
            arm1: "I",
            arm2: "Q",
            tone: "primary",
            radius: 62,
            doubleArc: true,
            label: "12°",
          },
          {
            vertex: "R",
            arm1: "S",
            arm2: "I",
            tone: "secondary",
            radius: 62,
            doubleArc: true,
            label: "∠IRS",
            labelOffset: [4, -2],
          },
          {
            vertex: "R",
            arm1: "S",
            arm2: "Q",
            tone: "secondary",
            radius: 112,
            label: "∠QRS",
            labelOffset: [-10, 22],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "角平分線",
          en: "angle bisector",
        },
        tone: "primary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, clean algebraic x!) ──────
    {
      id: "f1-bisector",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 1 步：$I$ 是 $\\triangle QRS$ 的內心，故 $RI$ 平分 $\\angle QRS$；兩半角均為 $12^{\\circ}$，得整角 $\\angle PRS = 24^{\\circ}$。",
        en: "Step 1: Since $I$ is the in-centre of $\\triangle QRS$, $RI$ bisects $\\angle QRS$, giving two $12^{\\circ}$ halves and $\\angle PRS = 24^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle IRS = \\angle IRQ = 12^{\\circ} \\Longrightarrow \\angle PRS = \\angle QRS = 24^{\\circ}$",
        en: "$\\angle IRS = \\angle IRQ = 12^{\\circ} \\Longrightarrow \\angle PRS = \\angle QRS = 24^{\\circ}$",
      },
      highlight: {
        id: "h-f1-bisector",
        caption: {
          "zh-HK": "角平分線得 ∠IRS = 12° 及 ∠QRS = 24°",
          en: "Angle bisector gives ∠IRS = 12° and ∠QRS = 24°",
        },
        polygons: [{ points: ["Q", "R", "S"], tone: "derived" }],
        segments: [
          { a: "Q", b: "R", tone: "derived" },
          { a: "R", b: "S", tone: "derived" },
          { a: "Q", b: "S", tone: "derived" },
          { a: "I", b: "R", tone: "primary" },
        ],
        points: [{ id: "I", tone: "primary" }],
        angles: [
          {
            vertex: "R",
            arm1: "I",
            arm2: "Q",
            tone: "primary",
            radius: 62,
            doubleArc: true,
            label: "12°",
          },
          {
            vertex: "R",
            arm1: "S",
            arm2: "I",
            tone: "derived",
            radius: 62,
            doubleArc: true,
            label: "12°",
          },
          {
            vertex: "R",
            arm1: "S",
            arm2: "Q",
            tone: "derived",
            radius: 112,
            label: "24°",
            labelOffset: [-8, 22],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "角平分線",
          en: "angle bisector",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "R",
            arm1: "S",
            arm2: "Q",
            tone: "derived",
            radius: 112,
            label: "24°",
            labelOffset: [-8, 22],
          },
        ],
      },
    },
    {
      id: "f2-alt-seg",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 2 步：設 $\\angle QPS = x$；由切線 $RS$ 與弦 $SQ$ 的交錯弓形的圓周角，把 $x$ 搬到 $\\angle RSQ$。",
        en: "Step 2: Let $\\angle QPS = x$; by angle in the alternate segment (tangent $RS$, chord $SQ$), transfer $x$ to $\\angle RSQ$.",
      },
      formula: {
        "zh-HK": "$\\text{設 }\\angle QPS = x \\Longrightarrow \\angle RSQ = \\angle QPS = x$",
        en: "$\\text{Let }\\angle QPS = x \\Longrightarrow \\angle RSQ = \\angle QPS = x$",
      },
      highlight: {
        id: "h-f2-alt-seg",
        caption: {
          "zh-HK": "交錯弓形的圓周角傳遞 x 至 ∠RSQ",
          en: "Angle in the alternate segment transfers x to ∠RSQ",
        },
        polygons: [{ points: ["P", "Q", "S"], tone: "secondary", dashed: true }],
        segments: [
          { a: "P", b: "Q", tone: "derived" },
          { a: "Q", b: "S", tone: "derived" },
          { a: "P", b: "S", tone: "derived" },
          {
            a: "R",
            b: "S",
            tone: "derived",
            label: { "zh-HK": "切線", en: "Tangent" },
            labelOffset: [22, -20],
          },
        ],
        angles: [
          {
            vertex: "P",
            arm1: "Q",
            arm2: "S",
            tone: "target",
            radius: 38,
            label: "x",
          },
          {
            vertex: "S",
            arm1: "Q",
            arm2: "R",
            tone: "derived",
            radius: 42,
            label: "x",
            labelOffset: [2, 0],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "P",
              arm1: "Q",
              arm2: "S",
              radius: 38,
              offset: [14, -10],
            },
            to: {
              kind: "angle",
              vertex: "S",
              arm1: "Q",
              arm2: "R",
              radius: 42,
              offset: [-12, 10],
            },
            tone: "derived",
            curve: 56,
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
      suppressPersistent: [
        { kind: "angle", vertex: "R", arm1: "I", arm2: "Q" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "P",
            arm1: "Q",
            arm2: "S",
            tone: "target",
            radius: 38,
            label: "x",
          },
          {
            vertex: "S",
            arm1: "Q",
            arm2: "R",
            tone: "derived",
            radius: 42,
            label: "x",
            labelOffset: [2, 0],
          },
        ],
      },
    },
    {
      id: "f3-combine-psr",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 3 步：把頂點 $S$ 兩隻相鄰角 $70^{\\circ}$ 與 $x$ 合併，寫出大 $\\triangle PRS$ 的頂角 $\\angle PSR = 70^{\\circ}+x$。",
        en: "Step 3: Combine adjacent angles $70^{\\circ}$ and $x$ at vertex $S$ to form $\\angle PSR = 70^{\\circ}+x$ of $\\triangle PRS$.",
      },
      formula: {
        "zh-HK": "$\\angle PSR = \\angle PSQ + \\angle RSQ = 70^{\\circ} + x$",
        en: "$\\angle PSR = \\angle PSQ + \\angle RSQ = 70^{\\circ} + x$",
      },
      highlight: {
        id: "h-f3-combine-psr",
        caption: {
          "zh-HK": "合併頂點 S 兩角得 ∠PSR = 70°+x",
          en: "Combine angles at S to get ∠PSR = 70°+x",
        },
        segments: [
          { a: "P", b: "S", tone: "derived" },
          { a: "R", b: "S", tone: "derived" },
          { a: "S", b: "Q", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "S",
            arm1: "P",
            arm2: "Q",
            tone: "primary",
            radius: 34,
            label: "70°",
          },
          {
            vertex: "S",
            arm1: "Q",
            arm2: "R",
            tone: "secondary",
            radius: 42,
            label: "x",
            labelOffset: [2, 0],
          },
          {
            vertex: "S",
            arm1: "P",
            arm2: "R",
            tone: "derived",
            radius: 80,
            label: "70°+x",
            labelOffset: [-16, 2],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "合併頂角 ∠PSR", en: "Combine angles at S" },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "R", arm1: "I", arm2: "Q" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "S",
            arm1: "P",
            arm2: "R",
            tone: "derived",
            radius: 80,
            label: "70°+x",
            labelOffset: [-16, 2],
          },
        ],
      },
    },
    {
      id: "f4-final",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 4 步：在 $\\triangle PRS$ 用三角形內角和列方程，解出 $x = 43^{\\circ}$，即 $\\angle QPS = 43^{\\circ}$！（選 C）",
        en: "Step 4: Apply the angle sum of $\\triangle PRS$ to solve $x = 43^{\\circ}$, so $\\angle QPS = 43^{\\circ}$! (Ans: C)",
      },
      formula: {
        "zh-HK": "$x + (70^{\\circ} + x) + 24^{\\circ} = 180^{\\circ} \\Longrightarrow 2x = 86^{\\circ} \\Longrightarrow \\angle QPS = 43^{\\circ}$",
        en: "$x + (70^{\\circ} + x) + 24^{\\circ} = 180^{\\circ} \\Longrightarrow 2x = 86^{\\circ} \\Longrightarrow \\angle QPS = 43^{\\circ}$",
      },
      highlight: {
        id: "h-f4-final",
        caption: {
          "zh-HK": "△PRS 內角和解出目標角 ∠QPS = 43°",
          en: "Angle sum of △PRS gives target ∠QPS = 43°",
        },
        polygons: [{ points: ["P", "R", "S"], tone: "derived" }],
        segments: [
          { a: "P", b: "R", tone: "target" },
          { a: "P", b: "S", tone: "target" },
          { a: "R", b: "S", tone: "derived" },
        ],
        angles: [
          {
            vertex: "P",
            arm1: "Q",
            arm2: "S",
            tone: "target",
            radius: 38,
            label: "43°",
          },
          {
            vertex: "S",
            arm1: "P",
            arm2: "R",
            tone: "secondary",
            radius: 80,
            label: "70°+x",
            labelOffset: [-16, 2],
          },
          {
            vertex: "R",
            arm1: "S",
            arm2: "Q",
            tone: "secondary",
            radius: 112,
            label: "24°",
            labelOffset: [-8, 22],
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
      suppressPersistent: [
        { kind: "angle", vertex: "R", arm1: "I", arm2: "Q" },
        { kind: "angle", vertex: "S", arm1: "P", arm2: "Q" },
        { kind: "angle", vertex: "S", arm1: "Q", arm2: "R" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "P",
            arm1: "Q",
            arm2: "S",
            tone: "target",
            radius: 38,
            label: "43°",
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "設未知數", en: "Set Unknown" },
      text: {
        "zh-HK":
          "設 $\\angle QPS = x$，由交錯弓形的圓周角搬出 $\\angle RSQ = x$，合出 $\\triangle PRS$ 頂角 $\\angle PSR = 70^{\\circ} + x$",
        en: "Let $\\angle QPS = x$; angle in the alternate segment gives $\\angle RSQ = x$, forming $\\angle PSR = 70^{\\circ} + x$ in $\\triangle PRS$",
      },
    },
    {
      badge: { zh: "內心平分", en: "In-centre" },
      text: {
        "zh-HK":
          "$I$ 為 $\\triangle QRS$ 的內心，故 $RI$ 平分 $\\angle QRS$；先算出整角 $\\angle PRS$，即可在 $\\triangle PRS$ 用內角和解 $x$",
        en: "$I$ is the in-centre of $\\triangle QRS$, so $RI$ bisects $\\angle QRS$; finding $\\angle PRS$ lets the angle sum of $\\triangle PRS$ solve $x$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK":
      "圓形題見「切線＋內心＋單一未知角」：設目標角為 $x$，用交錯弓形的圓周角把 $x$ 搬到切點 $S$，再借內心角平分線翻倍右下角，直接在大 $\\triangle PRS$ 內角和一步解出 $x$！",
    en: "When a circle combines a tangent, an in-centre, and an isolated target angle, set the target to $x$, transfer $x$ to tangent point $S$ via angle in the alternate segment, double the bisected corner at $R$, and solve in big $\\triangle PRS$ in one equation.",
  },
};
