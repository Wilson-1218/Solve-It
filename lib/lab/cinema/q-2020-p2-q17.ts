import type { LabPrototype } from "../types.ts";

export const Q_2020_P2_Q17: LabPrototype = {
  id: "dse-2020-p2-q17",
  questionId: "dse-2020-p2-q17",
  wave: 3,
  topicIds: ["jr-23", "jr-19"],
  strategy: "ratio-area",
  badge: {
    "zh-HK": "面積比例 · 設份推算",
    en: "Area Ratios · Unit Scaling",
  },
  title: {
    "zh-HK": "2020 P2 Q17 · 面積比例 · 平行線截三角形",
    en: "2020 P2 Q17 · Area Ratios · Parallel Segments in Triangle",
  },
  topicTag: {
    "zh-HK": "jr-23 / jr-19 相似三角形面積比",
    en: "jr-23 / jr-19 Similar Triangle Area Ratio",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，$P$ 及 $Q$ 為 $OR$ 上的點，而 $U$ 及 $T$ 為 $OS$ 上的點，使得 ", en: "In the figure, $P$ and $Q$ are points lying on $OR$ while $U$ and $T$ are points lying on $OS$ such that " },
    },
    {
      text: { "zh-HK": "$OP = PQ = QR$", en: "$OP = PQ = QR$" },
      givenId: "g-op-pq-qr",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$PU \\parallel QT \\parallel RS$", en: "$PU \\parallel QT \\parallel RS$" },
      givenId: "g-parallel",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: { "zh-HK": "梯形 $PQTU$ 的面積與梯形 $QRST$ 的面積之比是", en: "The ratio of the area of the trapezium $PQTU$ to the area of the trapezium $QRST$ is" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-op-pq-qr": {
      id: "g-op-pq-qr",
      caption: { "zh-HK": "OP = PQ = QR = k", en: "OP = PQ = QR = k" },
      segments: [
        { a: "O", b: "P", tone: "primary", label: "k", labelOffset: [-22, -8] },
        { a: "P", b: "Q", tone: "primary", label: "k", labelOffset: [-22, -8] },
        { a: "Q", b: "R", tone: "primary", label: "k", labelOffset: [-22, -8] },
      ],
    },
    "g-parallel": {
      id: "g-parallel",
      caption: { "zh-HK": "PU // QT // RS 形成三層相似三角形", en: "PU // QT // RS forms nested similar triangles" },
      segments: [
        { a: "P", b: "U", tone: "primary", parallelCount: 1 },
        { a: "Q", b: "T", tone: "primary", parallelCount: 1 },
        { a: "R", b: "S", tone: "primary", parallelCount: 1 },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-ratios",
    caption: { "zh-HK": "所求梯形 PQTU 與梯形 QRST 面積之比", en: "Target ratio Area(PQTU) : Area(QRST)" },
    polygons: [
      { points: ["P", "Q", "T", "U"], tone: "target", label: "?", labelOffset: [0, 0] },
      { points: ["Q", "R", "S", "T"], tone: "derived", label: "?", labelOffset: [0, 0] },
    ],
  },
  partLabels: {
    setup: { "zh-HK": "① 建立比例尺", en: "① Build Ratio Scale" },
    solve: { "zh-HK": "② 面積傳遞推演", en: "② Area Propagation" },
  },
  frames: [
    // ── Part 1: Pure Ratio Scale ─────────────────────────────────────────────
    {
      id: "s1-edge-parts",
      phase: "setup",
      subtitle: {
        "zh-HK": "由 $OP = PQ = QR$ 設每段為 $k$，立即從頂點 $O$ 讀出三層邊長分別為 $OP = k$、$OQ = 2k$、$OR = 3k$！",
        en: "Since $OP = PQ = QR = k$, the three triangle sides from $O$ are $OP = k$, $OQ = 2k$, and $OR = 3k$!",
      },
      visualRatioAlign: [
        { left: "OP = PQ = QR = k", multiplier: "\\implies", right: "OP : OQ : OR = 1k : 2k : 3k", highlightToken: "3k" },
      ],
      highlight: {
        id: "h-s1-edge-parts",
        caption: { "zh-HK": "沿 OR 標出三段等長 k", en: "Mark equal lengths k along OR" },
        segments: [
          { a: "O", b: "P", tone: "primary", label: "k", labelOffset: [-22, -8] },
          { a: "P", b: "Q", tone: "primary", label: "k", labelOffset: [-22, -8] },
          { a: "Q", b: "R", tone: "primary", label: "k", labelOffset: [-22, -8] },
        ],
      },
      callout: {
        custom: { "zh-HK": "等分邊長設比例尺", en: "Equal segments k-scale" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "O", b: "P", tone: "primary", strokeHidden: true, label: "k", labelOffset: [-22, -8] },
          { a: "P", b: "Q", tone: "primary", strokeHidden: true, label: "k", labelOffset: [-22, -8] },
          { a: "Q", b: "R", tone: "primary", strokeHidden: true, label: "k", labelOffset: [-22, -8] },
        ],
      },
    },
    {
      id: "s2-sim-nested",
      phase: "setup",
      subtitle: {
        "zh-HK": "因 $PU \\parallel QT \\parallel RS$，巢狀 $\\triangle OPU \\sim \\triangle OQT \\sim \\triangle ORS$，邊長比鎖定為 $1 : 2 : 3$！",
        en: "Since $PU \\parallel QT \\parallel RS$, nested $\\triangle OPU \\sim \\triangle OQT \\sim \\triangle ORS$ have side ratio $1 : 2 : 3$!",
      },
      highlight: {
        id: "h-s2-sim-nested",
        caption: { "zh-HK": "三組平行底構成巢狀相似三角形", en: "Parallel bases give nested similar triangles" },
        polygons: [
          { points: ["O", "P", "U"], tone: "primary" },
          { points: ["O", "Q", "T"], tone: "secondary", dashed: true },
          { points: ["O", "R", "S"], tone: "secondary", dashed: true, fillHidden: true },
        ],
        segments: [
          { a: "P", b: "U", tone: "primary", parallelCount: 1 },
          { a: "Q", b: "T", tone: "secondary", parallelCount: 1 },
          { a: "R", b: "S", tone: "secondary", parallelCount: 1 },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形 (AAA)", en: "AAA" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2020-q17-ratio",
        prompt: {
          "zh-HK": "動動腦：三層相似三角形 $\\triangle OPU$、$\\triangle OQT$、$\\triangle ORS$ 的對應邊長比 $OP : OQ : OR$ 是多少？",
          en: "Think: What is the corresponding side ratio $OP : OQ : OR$ of the three similar triangles?",
        },
        options: [
          {
            id: "opt-124",
            label: { "zh-HK": "$1 : 2 : 4$", en: "$1 : 2 : 4$" },
            correct: false,
            hint: {
              "zh-HK": "整條 $OR$ 是 $3$ 段 $k$（$k + k + k$），不是 $4$ 段啊！",
              en: "Full $OR$ consists of $3$ equal segments of $k$, not $4$!",
            },
          },
          {
            id: "opt-111",
            label: { "zh-HK": "$1 : 1 : 1$", en: "$1 : 1 : 1$" },
            correct: false,
            hint: {
              "zh-HK": "$1 : 1 : 1$ 是分開的三小段 $OP : PQ : QR$，大三角形的邊必須從頂點 $O$ 量起！",
              en: "$1 : 1 : 1$ is $OP : PQ : QR$, whereas triangle sides start from vertex $O$!",
            },
          },
          {
            id: "opt-123",
            label: { "zh-HK": "$1 : 2 : 3$", en: "$1 : 2 : 3$" },
            correct: true,
            hint: {
              "zh-HK": "對了！從頂點 $O$ 數起分別佔 $1k$、$2k$、$3k$，邊長比是 $1 : 2 : 3$！",
              en: "Correct! Measuring from $O$ gives $1k$, $2k$, $3k$, so the ratio is $1 : 2 : 3$!",
            },
          },
        ],
      },
      isRatioScalePersist: true,
    },

    // ── Part 2: Normalized Area Propagation ──────────────────────────────────
    {
      id: "f1-let-opu",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：題目只求面積之比，設最頂端 $\\triangle OPU$ 的面積為 $a$ 作為基準單位！",
        en: "Step 1: Since only an area ratio is asked, let the top $\\triangle OPU$ have area $a$!",
      },
      formula: {
        "zh-HK": "$\\text{設 } \\mathrm{Area}(\\triangle OPU) = a$",
        en: "$\\text{Let } \\mathrm{Area}(\\triangle OPU) = a$",
      },
      highlight: {
        id: "h-f1-opu",
        caption: { "zh-HK": "設頂部 △OPU = a", en: "Set top △OPU = a" },
        polygons: [
          { points: ["O", "P", "U"], tone: "derived", label: "a", labelOffset: [4, 6] },
        ],
      },
      callout: {
        custom: { "zh-HK": "設基準面積單位", en: "Set base area unit a" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["O", "P", "U"], tone: "derived", strokeHidden: true, label: "a", labelOffset: [4, 6] },
        ],
      },
    },
    {
      id: "f2-oqt",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：$\\triangle OPU \\sim \\triangle OQT$（邊比 $1 : 2$），面積比為 $1^2 : 2^2 = 1 : 4$，故整塊 $\\triangle OQT = 4a$。",
        en: "Step 2: $\\triangle OPU \\sim \\triangle OQT$ ($1 : 2$), so $\\mathrm{Area}(\\triangle OQT) = 2^2 a = 4a$.",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle OQT) = a \\times \\left(\\frac{2k}{1k}\\right)^2 = 4a$",
        en: "$\\mathrm{Area}(\\triangle OQT) = a \\times \\left(\\frac{2k}{1k}\\right)^2 = 4a$",
      },
      highlight: {
        id: "h-f2-oqt",
        caption: { "zh-HK": "平方放大得整塊 △OQT = 4a", en: "Squared ratio gives △OQT = 4a" },
        polygons: [
          { points: ["O", "P", "U"], tone: "secondary", label: "a", labelOffset: [4, 6] },
          { points: ["O", "Q", "T"], tone: "derived", fillHidden: true, label: "△OQT = 4a", labelOffset: [110, -10], leader: true },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["O", "P", "U"], offset: [18, 0] },
            to: { kind: "polygon", points: ["O", "Q", "T"], offset: [94, -10] },
            tone: "derived",
            curve: -30,
            label: "× 4",
          },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形面積比", en: "ratio of areas of ~ △s = (ratio of sides)²" },
        tone: "derived",
      },
    },
    {
      id: "f3-pqtu",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：整塊 $\\triangle OQT$（$4a$）扣去頂部 $\\triangle OPU$（$a$），得出中間梯形 $PQTU = 3a$！",
        en: "Step 3: Subtract $\\triangle OPU$ ($a$) from $\\triangle OQT$ ($4a$) to get trapezium $PQTU = 3a$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(PQTU) = 4a - a = 3a$",
        en: "$\\mathrm{Area}(PQTU) = 4a - a = 3a$",
      },
      highlight: {
        id: "h-f3-pqtu",
        caption: { "zh-HK": "大減小鎖定梯形 PQTU = 3a", en: "Trapezium PQTU = 3a" },
        polygons: [
          { points: ["O", "Q", "T"], tone: "secondary", dashed: true, fillHidden: true, label: "△OQT = 4a", labelOffset: [110, -10], leader: true },
          { points: ["P", "Q", "T", "U"], tone: "derived", label: "3a", labelOffset: [0, 4] },
        ],
      },
      callout: {
        custom: { "zh-HK": "大減小得中間梯形", en: "Subtract top triangle" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["P", "Q", "T", "U"], tone: "derived", strokeHidden: true, label: "3a", labelOffset: [0, 4] },
        ],
      },
    },
    {
      id: "f4-ors",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：$\\triangle OPU \\sim \\triangle ORS$（邊比 $1 : 3$），面積比為 $1^2 : 3^2 = 1 : 9$，故整塊大三角形 $\\triangle ORS = 9a$。",
        en: "Step 4: $\\triangle OPU \\sim \\triangle ORS$ ($1 : 3$), so full $\\triangle ORS = 3^2 a = 9a$.",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle ORS) = a \\times \\left(\\frac{3k}{1k}\\right)^2 = 9a$",
        en: "$\\mathrm{Area}(\\triangle ORS) = a \\times \\left(\\frac{3k}{1k}\\right)^2 = 9a$",
      },
      highlight: {
        id: "h-f4-ors",
        caption: { "zh-HK": "平方放大得整塊大 △ORS = 9a", en: "Squared ratio gives full △ORS = 9a" },
        polygons: [
          { points: ["O", "P", "U"], tone: "secondary", label: "a", labelOffset: [4, 6] },
          { points: ["O", "R", "S"], tone: "derived", fillHidden: true, label: "△ORS = 9a", labelOffset: [126, 20], leader: true },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["O", "P", "U"], offset: [20, 4] },
            to: { kind: "polygon", points: ["O", "R", "S"], offset: [110, 16] },
            tone: "derived",
            curve: -28,
            label: "× 9",
          },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形面積比", en: "ratio of areas of ~ △s = (ratio of sides)²" },
        tone: "derived",
      },
    },
    {
      id: "f5-qrst",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：整塊大 $\\triangle ORS$（$9a$）扣去上層 $\\triangle OQT$（$4a$），得出底層梯形 $QRST = 5a$！",
        en: "Step 5: Subtract $\\triangle OQT$ ($4a$) from full $\\triangle ORS$ ($9a$) to get bottom trapezium $QRST = 5a$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(QRST) = 9a - 4a = 5a$",
        en: "$\\mathrm{Area}(QRST) = 9a - 4a = 5a$",
      },
      highlight: {
        id: "h-f5-qrst",
        caption: { "zh-HK": "大減小鎖定底層梯形 QRST = 5a", en: "Bottom trapezium QRST = 5a" },
        polygons: [
          { points: ["O", "R", "S"], tone: "secondary", dashed: true, fillHidden: true, label: "△ORS = 9a", labelOffset: [126, 20], leader: true },
          { points: ["Q", "R", "S", "T"], tone: "derived", label: "5a", labelOffset: [0, 4] },
        ],
      },
      callout: {
        custom: { "zh-HK": "大減小得底層梯形", en: "Subtract upper △OQT" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["Q", "R", "S", "T"], tone: "derived", strokeHidden: true, label: "5a", labelOffset: [0, 4] },
        ],
      },
    },
    {
      id: "f6-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 6 步：直接比較兩塊梯形的面積份數，得出 $\\mathrm{Area}(PQTU) : \\mathrm{Area}(QRST) = 3a : 5a = 3 : 5$！（選 C）",
        en: "Step 6: Compare the two trapezia directly: $\\mathrm{Area}(PQTU) : \\mathrm{Area}(QRST) = 3a : 5a = 3 : 5$! (Ans: C)",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(PQTU) : \\mathrm{Area}(QRST) = 3a : 5a = 3 : 5$",
        en: "$\\mathrm{Area}(PQTU) : \\mathrm{Area}(QRST) = 3a : 5a = 3 : 5$",
      },
      highlight: {
        id: "h-f6-final",
        caption: { "zh-HK": "面積比為 3 : 5", en: "Final ratio 3 : 5" },
        polygons: [
          { points: ["P", "Q", "T", "U"], tone: "target", label: "3a", labelOffset: [0, 4] },
          { points: ["Q", "R", "S", "T"], tone: "primary", label: "5a", labelOffset: [0, 4] },
        ],
      },
      callout: {
        custom: { "zh-HK": "比值即得 3 : 5", en: "Ratio is 3 : 5" },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "三層相似", en: "Nested Ratio" },
      text: {
        "zh-HK": "由頂點 $O$ 數起，$\\triangle OPU : \\triangle OQT : \\triangle ORS$ 的對應邊比為 $1 : 2 : 3$",
        en: "Measuring from apex $O$, the side ratio of nested similar triangles is $1 : 2 : 3$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "平行等分巢狀三角形必考「$1^2 : 2^2 : 3^2 = 1 : 4 : 9$」口訣：逐層減去上方即得「$1 : 3 : 5$」梯形面積份數！",
    en: "Classic $1^2 : 2^2 : 3^2 = 1 : 4 : 9$ nested areas! Subtracting upper regions gives consecutive layers $1 : 3 : 5$.",
  },
};
