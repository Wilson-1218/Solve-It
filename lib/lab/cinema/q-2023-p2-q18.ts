import type { LabPrototype } from "../types.ts";

export const Q_2023_P2_Q18: LabPrototype = {
  id: "dse-2023-p2-q18",
  questionId: "dse-2023-p2-q18",
  wave: 14,
  topicIds: ["jr-19"],
  strategy: "backward",
  badge: {
    "zh-HK": "平行線求角 · 倒推找路",
    en: "Parallel Line Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2023 P2 Q18 · 平行線與角關係 · 多項判斷",
    en: "2023 P2 Q18 · Parallel Lines & Angle Relations · Statements I–III",
  },
  topicTag: {
    "zh-HK": "jr-19 與直線及直線圖形相關的角",
    en: "jr-19 Angles related to Straight Lines & Rectilinear Figures",
  },
  // Original template 2023-P2-Q18 has blank angle arcs (text:""); add authentic a, b, c, d labels cleanly on base figure.
  customBaseOps: [
    { op: "insertTemplate", id: "2023-P2-Q18" },
    { op: "addText", id: "txt_a", x: 228, y: 216, text: "$a$", size: 17 },
    { op: "addText", id: "txt_b", x: 457, y: 213, text: "$b$", size: 17 },
    { op: "addText", id: "txt_c", x: 263, y: 335, text: "$c$", size: 17 },
    { op: "addText", id: "txt_d", x: 405, y: 243, text: "$d$", size: 17 },
  ],
  stemSegments: [
    {
      text: { "zh-HK": "根據該圖（", en: "According to the figure (" },
    },
    {
      text: { "zh-HK": "兩鉛垂線平行", en: "two vertical lines are parallel" },
      givenId: "g-parallel",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: { "zh-HK": "頂角為 $90^{\\circ}$", en: "top angle is $90^{\\circ}$" },
      givenId: "g-right-top",
    },
    {
      text: { "zh-HK": "），", en: "), " },
    },
    {
      text: { "zh-HK": "下列何者必為正確？", en: "which of the following must be true?" },
      isTarget: true,
    },
    {
      text: { "zh-HK": "　", en: "  " },
    },
    {
      text: { "zh-HK": "I. $a + b = 90^{\\circ}$", en: "I. $a + b = 90^{\\circ}$" },
      givenId: "g-ab",
    },
    {
      text: { "zh-HK": "　", en: "  " },
    },
    {
      text: { "zh-HK": "II. $c + d = 180^{\\circ}$", en: "II. $c + d = 180^{\\circ}$" },
      givenId: "g-cd",
    },
    {
      text: { "zh-HK": "　", en: "  " },
    },
    {
      text: { "zh-HK": "III. $a + b + c = d$", en: "III. $a + b + c = d$" },
      givenId: "g-abcd",
    },
  ],
  givenHighlights: {
    "g-parallel": {
      id: "g-parallel",
      caption: {
        "zh-HK": "圖中帶箭頭的兩條鉛垂線互相平行",
        en: "The two arrowed vertical lines are parallel",
      },
      segments: [
        { a: "B1", b: "L1", tone: "primary" },
        { a: "B2", b: "R1", tone: "primary" },
      ],
    },
    "g-right-top": {
      id: "g-right-top",
      caption: {
        "zh-HK": "圖中頂端所標記的角為直角 90°",
        en: "The marked top angle is a right angle (90°)",
      },
      segments: [
        { a: "T", b: "L0", tone: "primary" },
        { a: "T", b: "R0", tone: "primary" },
      ],
      angles: [
        {
          vertex: "T",
          arm1: "L0",
          arm2: "R0",
          tone: "primary",
          rightAngle: true,
          radius: 20,
        },
      ],
    },
    "g-ab": {
      id: "g-ab",
      caption: {
        "zh-HK": "圖中上方兩標記角 a 與 b",
        en: "Marked upper angles a and b",
      },
      segments: [
        { a: "T", b: "L0", tone: "primary" },
        { a: "B1", b: "L1", tone: "primary" },
        { a: "T", b: "R0", tone: "primary" },
        { a: "B2", b: "R1", tone: "primary" },
      ],
      angles: [
        { vertex: "L1", arm1: "L0", arm2: "B1", tone: "primary", radius: 34 },
        { vertex: "R1", arm1: "B2", arm2: "R0", tone: "primary", radius: 34 },
      ],
    },
    "g-cd": {
      id: "g-cd",
      caption: {
        "zh-HK": "圖中下方兩標記角 c 與 d",
        en: "Marked lower angles c and d",
      },
      segments: [
        { a: "B1", b: "L1", tone: "primary" },
        { a: "B2", b: "R1", tone: "primary" },
        { a: "B1", b: "B2", tone: "primary" },
      ],
      angles: [
        { vertex: "B1", arm1: "L1", arm2: "B2", tone: "primary", radius: 36 },
        { vertex: "B2", arm1: "R1", arm2: "B1", tone: "primary", radius: 34 },
      ],
    },
    "g-abcd": {
      id: "g-abcd",
      caption: {
        "zh-HK": "圖中四個標記角 a, b, c, d",
        en: "All four marked angles a, b, c, d",
      },
      angles: [
        { vertex: "L1", arm1: "L0", arm2: "B1", tone: "primary", radius: 34 },
        { vertex: "R1", arm1: "B2", arm2: "R0", tone: "primary", radius: 34 },
        { vertex: "B1", arm1: "L1", arm2: "B2", tone: "primary", radius: 36 },
        { vertex: "B2", arm1: "R1", arm2: "B1", tone: "primary", radius: 34 },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-relations",
    caption: {
      "zh-HK": "判斷敘述 I、II、III 何者必為正確",
      en: "Determine which of I, II, III must be true",
    },
    segments: [
      { a: "B1", b: "L1", tone: "primary" },
      { a: "B2", b: "R1", tone: "primary" },
      { a: "T", b: "L0", tone: "secondary" },
      { a: "T", b: "R0", tone: "secondary" },
      { a: "B1", b: "B2", tone: "secondary" },
    ],
    angles: [
      {
        vertex: "T",
        arm1: "L0",
        arm2: "R0",
        tone: "target",
        rightAngle: true,
        radius: 20,
      },
    ],
  },
  targetLabel: {
    "zh-HK": "判斷敘述 I、II、III 何者必為正確",
    en: "Which of I, II, III must be true",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 逐項判斷", en: "② Verify I–III" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (ZERO derived tone, ZERO computed numbers!) ───────────
    {
      id: "s1-scan-givens",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "圖中兩鉛垂線平行、頂角 $90^{\\circ}$；$c$ 與 $d$ 直接夾在平行線間，但 $a$ 與 $b$ 離頂角較遠。",
        en: "$c, d$ lie between the parallel lines, while $a, b$ sit apart.",
      },
      highlight: {
        id: "h-s1-scan-givens",
        caption: {
          "zh-HK": "定位已知兩條平行鉛垂線與頂端直角 90°",
          en: "Locate the parallel vertical lines and top 90° angle",
        },
        segments: [
          { a: "B1", b: "L1", tone: "primary" },
          { a: "B2", b: "R1", tone: "primary" },
          { a: "T", b: "L0", tone: "target" },
          { a: "T", b: "R0", tone: "target" },
          { a: "B1", b: "B2", tone: "primary" },
        ],
        angles: [
          {
            vertex: "T",
            arm1: "L0",
            arm2: "R0",
            tone: "target",
            rightAngle: true,
            radius: 20,
          },
          { vertex: "L1", arm1: "L0", arm2: "B1", tone: "secondary", radius: 34 },
          { vertex: "R1", arm1: "B2", arm2: "R0", tone: "secondary", radius: 34 },
          { vertex: "B1", arm1: "L1", arm2: "B2", tone: "primary", radius: 36 },
          { vertex: "B2", arm1: "R1", arm2: "B1", tone: "primary", radius: 34 },
        ],
      },
      callout: {
        custom: { "zh-HK": "讀圖定位已知條件", en: "Locate figure givens" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "T",
            arm1: "L0",
            arm2: "R0",
            tone: "primary",
            rightAngle: true,
            radius: 20,
          },
        ],
      },
      checkpoint: {
        id: "cp-2023-q18-aux",
        prompt: {
          "zh-HK": "要連通 $a$、$b$ 與頂端 $90^{\\circ}$，最應怎樣做？",
          en: "How to link $a$, $b$ to the top $90^{\\circ}$?",
        },
        options: [
          {
            id: "opt-join-lr",
            label: {
              "zh-HK": "直接把 $a$ 與 $b$ 兩頂點連成橫線",
              en: "Join the vertices of $a$ and $b$",
            },
            correct: false,
            hint: {
              "zh-HK": "連橫線只多出三角形，仍難直接把 $a$、$b$ 搬到頂角。",
              en: "That forms a triangle without moving $a, b$ to the top.",
            },
          },
          {
            id: "opt-assume-flat",
            label: {
              "zh-HK": "假設底邊水平並當作直角處理",
              en: "Assume the bottom segment is flat",
            },
            correct: false,
            hint: {
              "zh-HK": "底邊沒有直角記號，不可憑外觀假設角度大小。",
              en: "Never assume right angles not marked on the diagram.",
            },
          },
          {
            id: "opt-aux-parallel",
            label: {
              "zh-HK": "過頂端直角畫平行線拆開 $90^{\\circ}$",
              en: "Draw a parallel line at the top",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！過頂角作平行線可拆開 $90^{\\circ}$，各自對接 $a$ 與 $b$。",
              en: "Yes! It splits $90^{\\circ}$ into two parts tied to $a$ and $b$.",
            },
          },
        ],
      },
    },
    {
      id: "s2-aux-parallel",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "先畫關鍵輔助線：過頂端直角頂點向下作一條與左右鉛垂線平行的虛線，把頂角 $90^{\\circ}$ 拆成左右兩角 $x$ 與 $y$。",
        en: "Draw the key auxiliary line: drop a vertical dashed line from the top vertex parallel to both arrowed lines, splitting $90^{\\circ}$ into $x$ and $y$.",
      },
      formula: {
        "zh-HK": "$\\text{過頂角作平行輔助線} \\Longrightarrow x + y = 90^{\\circ}$",
        en: "$\\text{Draw parallel aux line at top} \\Longrightarrow x + y = 90^{\\circ}$",
      },
      unlockAuxOps: [
        { op: "addPoint", id: "M", x: 330, y: 260, showDot: false },
        {
          op: "addSegment",
          id: "VM",
          a: "M",
          b: "T",
          style: "dashed",
          dashed: true,
          stroke: "#059669",
          color: "#059669",
          solutionStep: 1,
        },
        { op: "addParallelMark", segmentId: "VM", group: 0, solutionStep: 1 },
      ],
      highlight: {
        id: "h-s2-aux-parallel",
        caption: {
          "zh-HK": "過頂端直角頂點作鉛垂平行虛線，將直角拆成 x 與 y",
          en: "Draw a vertical parallel dashed line through the top vertex, splitting 90° into x and y",
        },
        segments: [
          {
            a: "M",
            b: "T",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "∥ 平行", en: "∥ Parallel" },
            labelOffset: [40, 32],
          },
          { a: "B1", b: "L1", tone: "primary" },
          { a: "B2", b: "R1", tone: "primary" },
          { a: "T", b: "L0", tone: "secondary" },
          { a: "T", b: "R0", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "T",
            arm1: "L0",
            arm2: "R0",
            tone: "primary",
            rightAngle: true,
            radius: 20,
          },
          { vertex: "T", arm1: "L1", arm2: "M", tone: "secondary", radius: 48, label: "x" },
          { vertex: "T", arm1: "M", arm2: "R1", tone: "secondary", radius: 56, label: "y" },
        ],
      },
      callout: {
        custom: { "zh-HK": "作平行輔助線", en: "Draw parallel aux line" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [{ a: "M", b: "T", tone: "auxiliary", dashed: true }],
      },
    },
    {
      id: "s3-plan-ab",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "看上半部：輔助虛線分別與左、右兩鉛垂線平行，兩條斜邊正是截線，用「平行線同位角」即可把 $a$ 與 $b$ 搬上頂角 $x$ 與 $y$！",
        en: "Look at the top: the dashed line is parallel to both vertical lines, so corresponding angles map $a$ to $x$ and $b$ to $y$ directly!",
      },
      formula: {
        "zh-HK": "$\\text{規劃：以平行線同位角得 } x = a,\\; y = b \\Longrightarrow \\text{檢驗 I}$",
        en: "$\\text{Plan: corr. }\\angle\\text{s give } x = a,\\; y = b \\Longrightarrow \\text{check I}$",
      },
      highlight: {
        id: "h-s3-plan-ab",
        caption: {
          "zh-HK": "規劃用平行線同位角將 a 與 b 搬到頂角 x 與 y",
          en: "Plan to map a to x and b to y via corresponding angles",
        },
        segments: [
          { a: "M", b: "T", tone: "auxiliary", dashed: true },
          { a: "B1", b: "L1", tone: "primary" },
          { a: "B2", b: "R1", tone: "primary" },
          { a: "T", b: "L0", tone: "secondary" },
          { a: "T", b: "R0", tone: "secondary" },
        ],
        angles: [
          { vertex: "L1", arm1: "L0", arm2: "B1", tone: "primary", radius: 34 },
          { vertex: "R1", arm1: "B2", arm2: "R0", tone: "primary", radius: 34 },
          { vertex: "T", arm1: "L1", arm2: "M", tone: "secondary", radius: 48, label: "x" },
          { vertex: "T", arm1: "M", arm2: "R1", tone: "secondary", radius: 56, label: "y" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "L1", arm1: "L0", arm2: "B1", radius: 34, offset: [8, -14] },
            to: { kind: "angle", vertex: "T", arm1: "L1", arm2: "M", radius: 48, offset: [-6, 12] },
            tone: "secondary",
            dashed: true,
            curve: 34,
          },
          {
            from: { kind: "angle", vertex: "R1", arm1: "B2", arm2: "R0", radius: 34, offset: [-10, -14] },
            to: { kind: "angle", vertex: "T", arm1: "M", arm2: "R1", radius: 56, offset: [8, 12] },
            tone: "secondary",
            dashed: true,
            curve: -34,
          },
        ],
      },
      callout: {
        theorem: { zh: "平行線同位角", en: "corr. ∠s, // lines" },
        tone: "secondary",
      },
    },
    {
      id: "s4-plan-cd",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "再看下半部：$c$ 與 $d$ 正好是兩條平行鉛垂線之間的同旁內角，必互補；路線全通，進入下半場逐一驗證敘述 I、II、III！",
        en: "At the bottom, $c$ and $d$ are interior angles between the two parallel vertical lines. Route closed — let's verify I, II, and III one by one!",
      },
      formula: {
        "zh-HK": "$c\\text{ 與 }d\\text{ 為平行線同旁內角} \\Longrightarrow \\text{進入下半場逐項判斷 I、II、III}$",
        en: "$c\\text{ and }d\\text{ are int. }\\angle\\text{s} \\Longrightarrow \\text{verify statements I, II, III next}$",
      },
      highlight: {
        id: "h-s4-plan-cd",
        caption: {
          "zh-HK": "識別下半部兩平行線與截線構成同旁內角 c 與 d",
          en: "Identify interior angles c and d between the two parallel lines",
        },
        segments: [
          { a: "B1", b: "L1", tone: "primary" },
          { a: "B2", b: "R1", tone: "primary" },
          { a: "B1", b: "B2", tone: "secondary" },
        ],
        angles: [
          { vertex: "B1", arm1: "L1", arm2: "B2", tone: "secondary", radius: 36 },
          { vertex: "B2", arm1: "R1", arm2: "B1", tone: "secondary", radius: 34 },
        ],
      },
      callout: {
        theorem: { zh: "平行線同旁內角", en: "int. ∠s, // lines" },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve & Statement-by-Statement Judgment (I, II, III) ─────────
    {
      id: "f1-corr-a",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 1 步：左鉛垂線與輔助虛線平行，以左上斜線為截線，由「平行線同位角」得頂角左半部 $x = a$。",
        en: "Step 1: The left vertical line is parallel to the dashed line with the left slanted line as transversal, so corresponding angles give $x = a$.",
      },
      formula: {
        "zh-HK": "$x = a \\quad (\\text{平行線同位角})$",
        en: "$x = a \\quad (\\text{corr. }\\angle\\text{s, }\\parallel\\text{ lines})$",
      },
      highlight: {
        id: "h-f1-corr-a",
        caption: {
          "zh-HK": "由平行線同位角將 a 傳遞至頂角左半部",
          en: "Transfer a to the left half of the top angle via corresponding angles",
        },
        segments: [
          { a: "B1", b: "L1", tone: "derived" },
          { a: "M", b: "T", tone: "auxiliary", dashed: true },
          { a: "T", b: "L0", tone: "derived" },
        ],
        angles: [
          { vertex: "L1", arm1: "L0", arm2: "B1", tone: "primary", radius: 34 },
          { vertex: "T", arm1: "L1", arm2: "M", tone: "derived", radius: 48, label: "a" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "L1", arm1: "L0", arm2: "B1", radius: 34, offset: [8, -14] },
            to: { kind: "angle", vertex: "T", arm1: "L1", arm2: "M", radius: 48, offset: [-6, 12] },
            tone: "derived",
            curve: 34,
          },
        ],
      },
      callout: {
        theorem: { zh: "平行線同位角", en: "corr. ∠s, // lines" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "T", arm1: "L1", arm2: "M", tone: "derived", radius: 48, label: "a" },
        ],
      },
    },
    {
      id: "f2-corr-b",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 2 步：右鉛垂線與輔助虛線平行，以右上斜線為截線，同樣由「平行線同位角」得頂角右半部 $y = b$。",
        en: "Step 2: The right vertical line is parallel to the dashed line with the right slanted line as transversal, so corresponding angles give $y = b$.",
      },
      formula: {
        "zh-HK": "$y = b \\quad (\\text{平行線同位角})$",
        en: "$y = b \\quad (\\text{corr. }\\angle\\text{s, }\\parallel\\text{ lines})$",
      },
      highlight: {
        id: "h-f2-corr-b",
        caption: {
          "zh-HK": "由平行線同位角將 b 傳遞至頂角右半部",
          en: "Transfer b to the right half of the top angle via corresponding angles",
        },
        segments: [
          { a: "B2", b: "R1", tone: "derived" },
          { a: "M", b: "T", tone: "auxiliary", dashed: true },
          { a: "T", b: "R0", tone: "derived" },
        ],
        angles: [
          { vertex: "R1", arm1: "B2", arm2: "R0", tone: "primary", radius: 34 },
          { vertex: "T", arm1: "M", arm2: "R1", tone: "derived", radius: 56, label: "b" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "R1", arm1: "B2", arm2: "R0", radius: 34, offset: [-10, -14] },
            to: { kind: "angle", vertex: "T", arm1: "M", arm2: "R1", radius: 56, offset: [8, 12] },
            tone: "derived",
            curve: -34,
          },
        ],
      },
      callout: {
        theorem: { zh: "平行線同位角", en: "corr. ∠s, // lines" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "T", arm1: "M", arm2: "R1", tone: "derived", radius: 56, label: "b" },
        ],
      },
    },
    {
      id: "f3-judge-i",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "判斷敘述 I：頂端直角被輔助線拆成 $a$ 與 $b$ 兩部分，兩角之和必然等於 $90^{\\circ}$，故敘述 I 必為正確 ✓！",
        en: "Check Statement I: The dashed line splits the top $90^{\\circ}$ angle into $a$ and $b$, so $a + b$ must equal $90^{\\circ}$ — Statement I is true ✓!",
      },
      formula: {
        "zh-HK": "$a + b = x + y = 90^{\\circ} \\Longrightarrow \\text{敘述 I 正確 } \\checkmark$",
        en: "$a + b = x + y = 90^{\\circ} \\Longrightarrow \\text{Statement I is true } \\checkmark$",
      },
      highlight: {
        id: "h-f3-judge-i",
        caption: {
          "zh-HK": "頂角左右兩部分合成直角：a + b = 90°（敘述 I 正確 ✓）",
          en: "Left and right parts form the top right angle: a + b = 90° (I ✓)",
        },
        segments: [
          { a: "T", b: "L0", tone: "derived" },
          { a: "T", b: "R0", tone: "derived" },
          { a: "M", b: "T", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "T",
            arm1: "L0",
            arm2: "R0",
            tone: "primary",
            rightAngle: true,
            radius: 20,
          },
          { vertex: "T", arm1: "L1", arm2: "M", tone: "derived", radius: 48, label: "a" },
          { vertex: "T", arm1: "M", arm2: "R1", tone: "derived", radius: 56, label: "b" },
        ],
      },
      callout: {
        custom: { "zh-HK": "敘述 I 必為正確 ✓", en: "Statement I is true ✓" },
        tone: "derived",
      },
    },
    {
      id: "f4-judge-ii",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "判斷敘述 II：左、右兩鉛垂線互相平行，配底部截線，由「平行線同旁內角」得 $c + d = 180^{\\circ}$，故敘述 II 必為正確 ✓！",
        en: "Check Statement II: The two vertical lines are parallel and cut by the bottom transversal, so interior angles give $c + d = 180^{\\circ}$ — Statement II is true ✓!",
      },
      formula: {
        "zh-HK": "$c + d = 180^{\\circ}\\;(\\text{平行線同旁內角}) \\Longrightarrow \\text{敘述 II 正確 } \\checkmark$",
        en: "$c + d = 180^{\\circ}\\;(\\text{int. }\\angle\\text{s, }\\parallel\\text{ lines}) \\Longrightarrow \\text{Statement II is true } \\checkmark$",
      },
      highlight: {
        id: "h-f4-judge-ii",
        caption: {
          "zh-HK": "平行線同旁內角互補：c + d = 180°（敘述 II 正確 ✓）",
          en: "Interior angles between parallel lines: c + d = 180° (II ✓)",
        },
        segments: [
          { a: "B1", b: "L1", tone: "derived" },
          { a: "B2", b: "R1", tone: "derived" },
          { a: "B1", b: "B2", tone: "derived" },
        ],
        angles: [
          { vertex: "B1", arm1: "L1", arm2: "B2", tone: "derived", radius: 36 },
          { vertex: "B2", arm1: "R1", arm2: "B1", tone: "derived", radius: 34 },
        ],
      },
      callout: {
        theorem: { zh: "平行線同旁內角", en: "int. ∠s, // lines" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "B1", arm1: "L1", arm2: "B2", tone: "derived", radius: 36 },
          { vertex: "B2", arm1: "R1", arm2: "B1", tone: "derived", radius: 34 },
        ],
      },
    },
    {
      id: "f5-judge-iii-final",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "判斷敘述 III：代入 $a + b = 90^{\\circ}$ 得 $90^{\\circ} + c = d$，但底線傾斜角沒固定（例如底線水平時 $c = d = 90^{\\circ}$，左式 $180^{\\circ} \\neq 90^{\\circ}$），故敘述 III 不必成立 ✗！選 A（只有 I 及 II）。",
        en: "Check Statement III: Substituting $a + b = 90^{\\circ}$ gives $90^{\\circ} + c = d$, which fails when the bottom slant changes (e.g. $c = d = 90^{\\circ}$ gives $180^{\\circ} \\neq 90^{\\circ}$), so III is false ✗. Answer: A (I and II only)!",
      },
      formula: {
        "zh-HK":
          "$a + b + c = 90^{\\circ} + c$\n$\\text{例：}c = d = 90^{\\circ}\\text{ 時 } 180^{\\circ} \\neq 90^{\\circ}$\n$\\Longrightarrow \\text{III 不必成立，選 A}$",
        en: "$a + b + c = 90^{\\circ} + c$\n$\\text{e.g. } c = d = 90^{\\circ}:\\; 180^{\\circ} \\neq 90^{\\circ}$\n$\\Longrightarrow \\text{III false, Ans: A}$",
      },
      highlight: {
        id: "h-f5-judge-iii-final",
        caption: {
          "zh-HK": "敘述 I ✓、II ✓、III ✗，最終答案為 A（只有 I 及 II）",
          en: "I ✓, II ✓, III ✗ — final answer A (I and II only)",
        },
        segments: [
          { a: "T", b: "L0", tone: "derived" },
          { a: "T", b: "R0", tone: "derived" },
          { a: "M", b: "T", tone: "auxiliary", dashed: true },
          { a: "B1", b: "L1", tone: "derived" },
          { a: "B2", b: "R1", tone: "derived" },
          { a: "B1", b: "B2", tone: "target" },
        ],
        angles: [
          {
            vertex: "T",
            arm1: "L0",
            arm2: "R0",
            tone: "primary",
            rightAngle: true,
            radius: 20,
          },
          { vertex: "T", arm1: "L1", arm2: "M", tone: "derived", radius: 48, label: "a" },
          { vertex: "T", arm1: "M", arm2: "R1", tone: "derived", radius: 56, label: "b" },
          { vertex: "B1", arm1: "L1", arm2: "B2", tone: "target", radius: 36 },
          { vertex: "B2", arm1: "R1", arm2: "B1", tone: "target", radius: 34 },
        ],
      },
      callout: {
        custom: { "zh-HK": "III 不必成立 ✗ · 選 A", en: "III need not hold ✗ · Ans A" },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "作平行輔助線", en: "Parallel aux line" },
      text: {
        "zh-HK": "過頂端 $90^{\\circ}$ 頂點作鉛垂平行虛線，將頂角拆成左右兩角 $x + y = 90^{\\circ}$。",
        en: "Draw a vertical dashed line through the top $90^{\\circ}$ vertex, splitting it into $x + y = 90^{\\circ}$.",
      },
    },
    {
      badge: { zh: "平行線連動", en: "Parallel-line links" },
      text: {
        "zh-HK": "上半部用「平行線同位角」把 $a$、$b$ 搬上頂角；下半部直接用「平行線同旁內角」鎖定 $c + d = 180^{\\circ}$。",
        en: "Use corresponding angles at the top to transfer $a, b$, and interior angles at the bottom to prove $c + d = 180^{\\circ}$.",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK":
      "遇上分散在平行線兩側的「必為正確」判斷題：先過頂角補一條平行虛線，用「平行線同位角」證出 $a + b = 90^{\\circ}$（I ✓），再由「平行線同旁內角」得 $c + d = 180^{\\circ}$（II ✓）；最後代一個合法特例（如底線水平 $c = d = 90^{\\circ}$）即證 III 不必成立（✗），穩取答案 A！",
    en: "For parallel-line 'must be true' questions, draw a parallel dashed line through the top $90^{\\circ}$ vertex: corresponding angles prove $a + b = 90^{\\circ}$ (I ✓), interior angles prove $c + d = 180^{\\circ}$ (II ✓), and testing one valid special case ($c = d = 90^{\\circ}$) refutes III (✗), confirming A.",
  },
};
