import type { LabPrototype } from "../types.ts";

export const Q_2024_P2_Q21: LabPrototype = {
  id: "dse-2024-p2-q21",
  questionId: "dse-2024-p2-q21",
  wave: 15,
  topicIds: ["jr-19", "jr-23"],
  strategy: "backward",
  badge: {
    "zh-HK": "菱形與長方形 · 倒推找路",
    en: "Rhombus & Rectangle · Backwards Plan",
  },
  title: {
    "zh-HK": "2024 P2 Q21 · 菱形與長方形 · 三敘述判斷",
    en: "2024 P2 Q21 · Rhombus & Rectangle · Statements I–III",
  },
  topicTag: {
    "zh-HK": "jr-19 直線圖形與角 · jr-23 四邊形性質",
    en: "jr-19 Rectilinear Figures & Angles · jr-23 Quadrilaterals",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$ABCD$ 是菱形", en: "$ABCD$ is a rhombus" },
      givenId: "g-rhombus",
    },
    {
      text: { "zh-HK": "，", en: ", " },
    },
    {
      text: { "zh-HK": "$AC$ 與 $BD$ 交於 $E$", en: "$AC$ meets $BD$ at $E$" },
      givenId: "g-diagonals",
    },
    {
      text: { "zh-HK": "，", en: ", " },
    },
    {
      text: { "zh-HK": "$BH \\parallel EF$", en: "$BH \\parallel EF$" },
      givenId: "g-parallel",
    },
    {
      text: { "zh-HK": "，", en: ", " },
    },
    {
      text: { "zh-HK": "$CFHG$ 是長方形", en: "$CFHG$ is a rectangle" },
      givenId: "g-rect",
    },
    {
      text: { "zh-HK": "（", en: " (" },
    },
    {
      text: {
        "zh-HK": "$G, H$ 分別在 $AC, BC$ 延線上",
        en: "$G, H$ on $AC, BC$ produced",
      },
      givenId: "g-produced",
    },
    {
      text: { "zh-HK": "），", en: "), and " },
    },
    {
      text: { "zh-HK": "$CD$ 與 $EF$ 交於 $I$", en: "$CD$ meets $EF$ at $I$" },
      givenId: "g-intersect-i",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "下列何者必為正確？",
        en: "Which must be true?",
      },
      isTarget: true,
    },
    {
      text: {
        "zh-HK":
          "　I. $CI = FI$　II. $\\angle ABE = \\angle GCH$　III. $\\triangle ADE \\cong \\triangle HCF$",
        en: "  I. $CI = FI$   II. $\\angle ABE = \\angle GCH$   III. $\\triangle ADE \\cong \\triangle HCF$",
      },
    },
  ],
  givenHighlights: {
    "g-rhombus": {
      id: "g-rhombus",
      caption: {
        "zh-HK": "已知四邊形 ABCD 是菱形（四邊相等）",
        en: "Given quadrilateral ABCD is a rhombus (four equal sides)",
      },
      polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
      segments: [
        { a: "A", b: "B", tone: "primary", tickCount: 1 },
        { a: "B", b: "C", tone: "primary", tickCount: 1 },
        { a: "C", b: "D", tone: "primary", tickCount: 1 },
        { a: "D", b: "A", tone: "primary", tickCount: 1 },
      ],
    },
    "g-diagonals": {
      id: "g-diagonals",
      caption: {
        "zh-HK": "已知對角線 AC 與 BD 交於點 E",
        en: "Given diagonals AC and BD intersect at point E",
      },
      segments: [
        { a: "A", b: "C", tone: "primary" },
        { a: "B", b: "D", tone: "primary" },
      ],
      points: [{ id: "E", tone: "primary" }],
    },
    "g-parallel": {
      id: "g-parallel",
      caption: {
        "zh-HK": "已知直線 BH 平行於線段 EF",
        en: "Given line BH is parallel to segment EF",
      },
      segments: [
        { a: "B", b: "H", tone: "primary", parallelCount: 1, parallelPos: 0.25 },
        { a: "E", b: "F", tone: "primary", parallelCount: 1, parallelPos: 0.35 },
      ],
    },
    "g-rect": {
      id: "g-rect",
      caption: {
        "zh-HK": "已知四邊形 CFHG 是長方形（四個內角為 90°）",
        en: "Given quadrilateral CFHG is a rectangle (four 90° interior angles)",
      },
      polygons: [{ points: ["C", "F", "H", "G"], tone: "primary" }],
      segments: [
        { a: "C", b: "F", tone: "primary" },
        { a: "F", b: "H", tone: "primary" },
        { a: "H", b: "G", tone: "primary" },
        { a: "G", b: "C", tone: "primary" },
      ],
      angles: [
        { vertex: "C", arm1: "F", arm2: "G", tone: "primary", rightAngle: true, radius: 14 },
        { vertex: "F", arm1: "C", arm2: "H", tone: "primary", rightAngle: true, radius: 14 },
        { vertex: "H", arm1: "F", arm2: "G", tone: "primary", rightAngle: true, radius: 14 },
        { vertex: "G", arm1: "H", arm2: "C", tone: "primary", rightAngle: true, radius: 14 },
      ],
    },
    "g-produced": {
      id: "g-produced",
      caption: {
        "zh-HK": "已知 G 在 AC 延線上（A-E-C-G 共線），H 在 BC 延線上（B-C-H 共線）",
        en: "Given G lies on AC produced (A-E-C-G collinear) and H lies on BC produced (B-C-H collinear)",
      },
      segments: [
        { a: "A", b: "G", tone: "secondary" },
        { a: "B", b: "H", tone: "secondary" },
      ],
      points: [
        { id: "G", tone: "primary" },
        { id: "H", tone: "primary" },
      ],
    },
    "g-intersect-i": {
      id: "g-intersect-i",
      caption: {
        "zh-HK": "已知線段 CD 與 EF 交於點 I",
        en: "Given segments CD and EF intersect at point I",
      },
      segments: [
        { a: "C", b: "D", tone: "secondary" },
        { a: "E", b: "F", tone: "secondary" },
      ],
      points: [{ id: "I", tone: "primary" }],
    },
  },
  targetHighlight: {
    id: "h-target-statements",
    caption: {
      "zh-HK": "逐一檢驗敘述 I（CI = FI）、II（∠ABE = ∠GCH）與 III（△ADE ≅ △HCF）",
      en: "Verify Statements I (CI = FI), II (∠ABE = ∠GCH), and III (△ADE ≅ △HCF)",
    },
    polygons: [
      { points: ["A", "D", "E"], tone: "target" },
      { points: ["H", "C", "F"], tone: "target" },
    ],
    segments: [
      { a: "C", b: "I", tone: "secondary" },
      { a: "F", b: "I", tone: "secondary" },
    ],
  },
  targetLabel: {
    "zh-HK": "判斷 I、II、III 何者必真",
    en: "Which of I, II, III must be true",
  },
  vertexLabelOffsets: {
    E: [-2, 12],
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 推導與判斷", en: "② Derive & Verify" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (ZERO derived tone, ZERO computed numbers) ─
    {
      id: "s1-spot-bridge",
      phase: "setup",
      subtitle: {
        "zh-HK": "要判斷三項敘述，須先打通菱形 $ABCD$ 與長方形 $CFHG$ 之間的角和邊。",
        en: "To test I–III, we must link rhombus $ABCD$ and rectangle $CFHG$.",
      },
      highlight: {
        id: "h-s1-spot-bridge",
        caption: {
          "zh-HK": "觀察菱形 ABCD 與長方形 CFHG 共用頂點 C，並由共線與平行線連通",
          en: "Observe rhombus ABCD and rectangle CFHG meeting at C with lines connecting them",
        },
        polygons: [
          { points: ["A", "B", "C", "D"], tone: "primary" },
          { points: ["C", "F", "H", "G"], tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "G", tone: "secondary" },
          { a: "B", b: "H", tone: "primary", parallelCount: 1, parallelPos: 0.25 },
          { a: "E", b: "F", tone: "primary", parallelCount: 1, parallelPos: 0.35 },
        ],
        points: [{ id: "C", tone: "target" }],
      },
      callout: {
        custom: { "zh-HK": "先找兩圖形橋樑", en: "Find the bridge" },
        tone: "target",
      },
      checkpoint: {
        id: "cp-2024-q21-bridge",
        prompt: {
          "zh-HK": "哪個已知條件把 $E$ 與長方形連通？",
          en: "Which given links $E$ to the rectangle?",
        },
        options: [
          {
            id: "opt-separate-shapes",
            label: {
              "zh-HK": "只靠菱形四邊相等與長方形直角",
              en: "Only equal rhombus sides and 90°",
            },
            correct: false,
            hint: {
              "zh-HK": "兩圖形只共點 $C$，單靠各自性質無法互相連通。",
              en: "Separate shapes sharing only $C$ cannot link angles.",
            },
          },
          {
            id: "opt-lines-parallel",
            label: {
              "zh-HK": "共線 $ACG$、$BCH$ 與平行線 $BH \\parallel EF$",
              en: "Lines $ACG$, $BCH$ and $BH \\parallel EF$",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！共線與平行線能把菱形的角和邊搬過去！",
              en: "Right! Straight lines and $BH \\parallel EF$ link both!",
            },
          },
          {
            id: "opt-assume-square",
            label: {
              "zh-HK": "直接把菱形 $ABCD$ 當作正方形計算",
              en: "Treat rhombus $ABCD$ as a square",
            },
            correct: false,
            hint: {
              "zh-HK": "菱形內角不一定是直角，不能當作正方形！",
              en: "A rhombus need not have $90^{\\circ}$ corners.",
            },
          },
        ],
      },
    },
    {
      id: "s2-plan-angle-x",
      phase: "setup",
      subtitle: {
        "zh-HK": "先設關鍵基準角 $\\angle BCE = x$，之後沿共線 $ACG$、$BCH$ 與平行線 $BH \\parallel EF$，把各角全部以 $x$ 表示。",
        en: "Set anchor angle $\\angle BCE = x$, then express key angles across $ACG$, $BCH$, and $BH \\parallel EF$ in terms of $x$.",
      },
      formula: {
        "zh-HK": "設 $\\angle BCE = x$，沿共線與平行線追蹤各角",
        en: "Let $\\angle BCE = x$; chase angles via straight and parallel lines",
      },
      highlight: {
        id: "h-s2-plan-angle-x",
        caption: {
          "zh-HK": "設 ∠BCE = x，標定平行線 BH ∥ EF 與共線 A-E-C-G",
          en: "Set ∠BCE = x and mark parallel lines BH ∥ EF with straight line A-E-C-G",
        },
        segments: [
          { a: "B", b: "H", tone: "primary", parallelCount: 1, parallelPos: 0.25 },
          { a: "E", b: "F", tone: "primary", parallelCount: 1, parallelPos: 0.35 },
          { a: "A", b: "G", tone: "secondary" },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "E", tone: "primary", radius: 46, label: "x" },
        ],
      },
      callout: {
        custom: { "zh-HK": "設角 x 串連全圖", en: "Track angles via x" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "B", b: "H", tone: "primary", strokeHidden: true, parallelCount: 1, parallelPos: 0.25 },
          { a: "E", b: "F", tone: "primary", strokeHidden: true, parallelCount: 1, parallelPos: 0.35 },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "E", tone: "primary", radius: 46, label: "x" },
        ],
      },
    },
    {
      id: "s3-plan-three-checks",
      phase: "setup",
      subtitle: {
        "zh-HK": "鎖定三步路線：先用 $x$ 驗敘述 I（$CI = FI$）與敘述 II（$\\angle ABE$ 對 $\\angle GCH$），再靠全等搬邊驗敘述 III（$\\triangle ADE \\cong \\triangle HCF$）。",
        en: "Three-part plan: use $x$ to test I ($CI = FI$) and II ($\\angle ABE$ vs $\\angle GCH$), then transfer a side to test III ($\\triangle ADE \\cong \\triangle HCF$).",
      },
      formula: {
        "zh-HK": "先以 $x$ 檢驗 I、II\n$\\implies$ 再藉全等搬邊檢驗 III",
        en: "Chase $x$ to test I & II\n$\\implies$ transfer a side via congruence for III",
      },
      highlight: {
        id: "h-s3-plan-three-checks",
        caption: {
          "zh-HK": "總覽三個檢驗目標：線段 CI 與 FI、角 ∠ABE 與 ∠GCH、三角形 △ADE 與 △HCF",
          en: "Overview of all three targets: CI vs FI, ∠ABE vs ∠GCH, and △ADE vs △HCF",
        },
        polygons: [
          { points: ["A", "D", "E"], tone: "secondary" },
          { points: ["H", "C", "F"], tone: "secondary" },
        ],
        segments: [
          { a: "C", b: "I", tone: "target" },
          { a: "F", b: "I", tone: "target" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "secondary", radius: 34 },
          { vertex: "C", arm1: "G", arm2: "H", tone: "secondary", radius: 46 },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定三項檢驗路線", en: "Map out checks I–III" },
        tone: "target",
      },
    },

    // ── Part 2: Atomic Derivation & Independent I / II / III Checks ─────────────
    {
      id: "f1-rhombus-bisect",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步（先攻敘述 I）：在菱形 $ABCD$ 中，對角線 $AC$ 平分 $\\angle BCD$，故 $\\angle DCE = \\angle BCE = x$。",
        en: "Step 1 (for Statement I): In rhombus $ABCD$, diagonal $AC$ bisects $\\angle BCD$, giving $\\angle DCE = \\angle BCE = x$.",
      },
      formula: {
        "zh-HK": "$\\angle DCE = \\angle BCE = x$",
        en: "$\\angle DCE = \\angle BCE = x$",
      },
      highlight: {
        id: "h-f1-rhombus-bisect",
        caption: {
          "zh-HK": "由菱形性質，對角線 AC 平分 ∠BCD，得 ∠DCE = x",
          en: "By property of rhombus, diagonal AC bisects ∠BCD, so ∠DCE = x",
        },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
        segments: [
          { a: "B", b: "C", tone: "primary" },
          { a: "C", b: "D", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "E", tone: "primary", radius: 46, label: "x" },
          { vertex: "C", arm1: "D", arm2: "E", tone: "derived", radius: 48, label: "x" },
        ],
      },
      callout: {
        theorem: {
          zh: "菱形性質",
          en: "prop. of rhombus",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "C", arm1: "D", arm2: "E", tone: "derived", radius: 48, label: "x" },
        ],
      },
    },
    {
      id: "f2-adj-ecf",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：長方形 $CFHG$ 給出 $\\angle FCG = 90^{\\circ}$；因 $E, C, G$ 共線，直線上的鄰角得 $\\angle ECF = 90^{\\circ}$。",
        en: "Step 2: Rectangle $CFHG$ gives $\\angle FCG = 90^{\\circ}$. Since $E, C, G$ are collinear, adjacent angles give $\\angle ECF = 90^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle ECF = 180^{\\circ} - \\angle FCG$\n$\\implies \\angle ECF = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$",
        en: "$\\angle ECF = 180^{\\circ} - \\angle FCG$\n$\\implies \\angle ECF = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f2-adj-ecf",
        caption: {
          "zh-HK": "直線 E-C-G 上 ∠FCG = 90°，由直線上的鄰角得 ∠ECF = 90°",
          en: "On straight line E-C-G with ∠FCG = 90°, adjacent angles give ∠ECF = 90°",
        },
        segments: [
          { a: "E", b: "G", tone: "primary" },
          { a: "C", b: "F", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "F", arm2: "G", tone: "primary", rightAngle: true, radius: 14 },
          { vertex: "C", arm1: "E", arm2: "F", tone: "derived", rightAngle: true, radius: 14 },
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
          { vertex: "C", arm1: "E", arm2: "F", tone: "derived", rightAngle: true, radius: 14 },
        ],
      },
    },
    {
      id: "f3-split-icf",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：把直角 $\\angle ECF = 90^{\\circ}$ 減去 $\\angle DCE = x$，立即得出 $\\angle ICF = 90^{\\circ} - x$。",
        en: "Step 3: Subtract $\\angle DCE = x$ from right angle $\\angle ECF = 90^{\\circ}$ to obtain $\\angle ICF = 90^{\\circ} - x$.",
      },
      formula: {
        "zh-HK": "$\\angle ICF = \\angle ECF - \\angle DCE$\n$\\implies \\angle ICF = 90^{\\circ} - x$",
        en: "$\\angle ICF = \\angle ECF - \\angle DCE$\n$\\implies \\angle ICF = 90^{\\circ} - x$",
      },
      highlight: {
        id: "h-f3-split-icf",
        caption: {
          "zh-HK": "由直角 ∠ECF = 90° 減去 ∠DCE = x，得 ∠ICF = 90° − x",
          en: "Subtracting ∠DCE = x from right angle ∠ECF = 90° gives ∠ICF = 90° − x",
        },
        segments: [
          { a: "C", b: "E", tone: "primary" },
          { a: "C", b: "I", tone: "derived" },
          { a: "C", b: "F", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "E", arm2: "F", tone: "primary", rightAngle: true, radius: 14 },
          { vertex: "C", arm1: "D", arm2: "E", tone: "primary", radius: 48, label: "x" },
          { vertex: "C", arm1: "I", arm2: "F", tone: "derived", radius: 34, label: "90° − x", labelOffset: [-14, 2] },
        ],
      },
      callout: {
        custom: { "zh-HK": "拆分直角求 ∠ICF", en: "Split right angle for ∠ICF" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "C", arm1: "I", arm2: "F", tone: "derived", radius: 34, label: "90° − x", labelOffset: [-14, 2] },
        ],
      },
    },
    {
      id: "f4-alt-fec",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：因 $BH \\parallel EF$（即 $BC \\parallel EF$），配合截線 $EC$，平行線內錯角得 $\\angle FEC = \\angle BCE = x$。",
        en: "Step 4: Since $BH \\parallel EF$ (so $BC \\parallel EF$) with transversal $EC$, alternate angles give $\\angle FEC = \\angle BCE = x$.",
      },
      formula: {
        "zh-HK": "$BC \\parallel EF$\n$\\implies \\angle FEC = \\angle BCE = x$",
        en: "$BC \\parallel EF$\n$\\implies \\angle FEC = \\angle BCE = x$",
      },
      highlight: {
        id: "h-f4-alt-fec",
        caption: {
          "zh-HK": "平行線 BC ∥ EF 配截線 EC，內錯角得 ∠FEC = x",
          en: "Parallel lines BC ∥ EF with transversal EC give alternate angle ∠FEC = x",
        },
        segments: [
          { a: "B", b: "C", tone: "primary", parallelCount: 1, parallelPos: 0.5 },
          { a: "E", b: "F", tone: "primary", parallelCount: 1, parallelPos: 0.35 },
          { a: "E", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "E", tone: "primary", radius: 46, label: "x" },
          { vertex: "E", arm1: "F", arm2: "C", tone: "derived", radius: 46, label: "x" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "B", arm2: "E", radius: 46, offset: [-14, 8] },
            to: { kind: "angle", vertex: "E", arm1: "F", arm2: "C", radius: 46, offset: [16, 4] },
            tone: "derived",
            curve: -26,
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
          { vertex: "E", arm1: "F", arm2: "C", tone: "derived", radius: 46, label: "x" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "I", arm2: "F" },
      ],
    },
    {
      id: "f5-sum-ifc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：在 $\\triangle CEF$ 中，已知 $\\angle ECF = 90^{\\circ}$ 及 $\\angle FEC = x$，由三角形內角和得 $\\angle IFC = 90^{\\circ} - x$。",
        en: "Step 5: In $\\triangle CEF$ with $\\angle ECF = 90^{\\circ}$ and $\\angle FEC = x$, angle sum of triangle gives $\\angle IFC = 90^{\\circ} - x$.",
      },
      formula: {
        "zh-HK": "$\\angle IFC = 180^{\\circ} - 90^{\\circ} - x$\n$\\implies \\angle IFC = 90^{\\circ} - x$",
        en: "$\\angle IFC = 180^{\\circ} - 90^{\\circ} - x$\n$\\implies \\angle IFC = 90^{\\circ} - x$",
      },
      highlight: {
        id: "h-f5-sum-ifc",
        caption: {
          "zh-HK": "在 △CEF 中由三角形內角和求得 ∠IFC = 90° − x",
          en: "Angle sum in △CEF gives ∠IFC = 90° − x",
        },
        polygons: [{ points: ["C", "E", "F"], tone: "secondary" }],
        segments: [
          { a: "C", b: "E", tone: "primary" },
          { a: "E", b: "F", tone: "derived" },
          { a: "C", b: "F", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "E", arm2: "F", tone: "primary", rightAngle: true, radius: 14 },
          { vertex: "E", arm1: "F", arm2: "C", tone: "primary", radius: 46, label: "x" },
          { vertex: "F", arm1: "I", arm2: "C", tone: "derived", radius: 32, label: "90° − x" },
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
          { vertex: "F", arm1: "I", arm2: "C", tone: "derived", radius: 32, label: "90° − x" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "I", arm2: "F" },
      ],
    },
    {
      id: "f6-check-stmt-1",
      phase: "solve",
      subtitle: {
        "zh-HK": "驗證敘述 I：在 $\\triangle CIF$ 中，$\\angle ICF = \\angle IFC = 90^{\\circ} - x$，等角對邊相等，故 $CI = FI$，敘述 I 必為正確（✓）！",
        en: "Check Statement I: In $\\triangle CIF$, $\\angle ICF = \\angle IFC = 90^{\\circ} - x$, so sides opposite equal angles give $CI = FI$ — Statement I is true (✓)!",
      },
      formula: {
        "zh-HK": "$\\angle ICF = \\angle IFC = 90^{\\circ} - x$\n$\\implies CI = FI$　（敘述 I ✓）",
        en: "$\\angle ICF = \\angle IFC = 90^{\\circ} - x$\n$\\implies CI = FI$  (Statement I ✓)",
      },
      highlight: {
        id: "h-f6-check-stmt-1",
        caption: {
          "zh-HK": "在 △CIF 中兩底角均為 90° − x，等角對邊相等得 CI = FI（敘述 I ✓）",
          en: "Equal base angles 90° − x in △CIF give CI = FI (Statement I ✓)",
        },
        polygons: [{ points: ["C", "I", "F"], tone: "derived" }],
        segments: [
          { a: "C", b: "I", tone: "derived", tickCount: 1 },
          { a: "F", b: "I", tone: "derived", tickCount: 1 },
          { a: "C", b: "F", tone: "secondary" },
        ],
        angles: [
          { vertex: "C", arm1: "I", arm2: "F", tone: "derived", radius: 34, label: "90° − x", labelOffset: [-14, 2] },
          { vertex: "F", arm1: "I", arm2: "C", tone: "derived", radius: 32, label: "90° − x" },
        ],
      },
      callout: {
        theorem: {
          zh: "等角對邊相等",
          en: "sides opp. eq. ∠s",
        },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "E", arm2: "F" },
        { kind: "angle", vertex: "E", arm1: "F", arm2: "C" },
      ],
    },
    {
      id: "f7-vert-opp-gch",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 7 步（轉攻敘述 II）：直線 $AG$ 與直線 $BH$ 交於點 $C$，對頂角相等，故 $\\angle GCH = \\angle BCE = x$。",
        en: "Step 7 (for Statement II): Straight lines $AG$ and $BH$ intersect at $C$, so vertically opposite angles give $\\angle GCH = \\angle BCE = x$.",
      },
      formula: {
        "zh-HK": "$\\angle GCH = \\angle BCE = x$",
        en: "$\\angle GCH = \\angle BCE = x$",
      },
      highlight: {
        id: "h-f7-vert-opp-gch",
        caption: {
          "zh-HK": "直線 AG 與 BH 交於 C，對頂角得 ∠GCH = ∠BCE = x",
          en: "Straight lines AG and BH meet at C, so vertically opposite ∠GCH = x",
        },
        segments: [
          { a: "E", b: "G", tone: "primary" },
          { a: "B", b: "H", tone: "primary" },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "E", tone: "primary", radius: 46, label: "x" },
          { vertex: "C", arm1: "G", arm2: "H", tone: "derived", radius: 46, label: "x" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "B", arm2: "E", radius: 46, offset: [12, 6] },
            to: { kind: "angle", vertex: "C", arm1: "G", arm2: "H", radius: 46, offset: [14, 14] },
            tone: "derived",
            curve: 112,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "對頂角",
          en: "vert. opp. ∠s",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "C", arm1: "G", arm2: "H", tone: "derived", radius: 46, label: "x" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "E", arm2: "F" },
        { kind: "angle", vertex: "C", arm1: "I", arm2: "F" },
        { kind: "angle", vertex: "E", arm1: "F", arm2: "C" },
        { kind: "angle", vertex: "F", arm1: "I", arm2: "C" },
      ],
    },
    {
      id: "f8-rhombus-diagonals",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 8 步：菱形 $ABCD$ 的對角線互相垂直平分且平分對角，得 $AC \\perp BD$、$BE = DE$ 及 $\\angle BAE = \\angle DAE = x$。",
        en: "Step 8: Rhombus diagonals bisect each other perpendicularly and bisect interior angles, giving $AC \\perp BD$, $BE = DE$, and $\\angle BAE = \\angle DAE = x$.",
      },
      formula: {
        "zh-HK": "$AC \\perp BD,\\; BE = DE$\n$\\implies \\angle AEB = \\angle BEC = \\angle AED = 90^{\\circ}$\n$\\angle BAE = \\angle DAE = x$",
        en: "$AC \\perp BD,\\; BE = DE$\n$\\implies \\angle AEB = \\angle BEC = \\angle AED = 90^{\\circ}$\n$\\angle BAE = \\angle DAE = x$",
      },
      highlight: {
        id: "h-f8-rhombus-diagonals",
        caption: {
          "zh-HK": "菱形對角線垂直平分：AC ⊥ BD、BE = DE 且 ∠BAE = ∠DAE = x",
          en: "Rhombus diagonals bisect perpendicularly: AC ⊥ BD, BE = DE, and ∠BAE = ∠DAE = x",
        },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
        segments: [
          { a: "A", b: "C", tone: "derived" },
          { a: "B", b: "E", tone: "derived", tickCount: 2 },
          { a: "D", b: "E", tone: "derived", tickCount: 2 },
        ],
        angles: [
          { vertex: "E", arm1: "A", arm2: "D", tone: "derived", rightAngle: true, radius: 13 },
          { vertex: "E", arm1: "B", arm2: "C", tone: "derived", rightAngle: true, radius: 13 },
          { vertex: "A", arm1: "B", arm2: "E", tone: "derived", radius: 48, label: "x" },
          { vertex: "A", arm1: "D", arm2: "E", tone: "derived", radius: 48, label: "x" },
        ],
      },
      callout: {
        theorem: {
          zh: "菱形性質",
          en: "prop. of rhombus",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "E", arm1: "A", arm2: "D", tone: "derived", rightAngle: true, radius: 13 },
          { vertex: "E", arm1: "B", arm2: "C", tone: "derived", rightAngle: true, radius: 13 },
          { vertex: "A", arm1: "D", arm2: "E", tone: "derived", radius: 48, label: "x" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "E", arm2: "F" },
        { kind: "angle", vertex: "C", arm1: "I", arm2: "F" },
        { kind: "angle", vertex: "E", arm1: "F", arm2: "C" },
        { kind: "angle", vertex: "F", arm1: "I", arm2: "C" },
        { kind: "angle", vertex: "C", arm1: "G", arm2: "H" },
      ],
    },
    {
      id: "f9-check-stmt-2",
      phase: "solve",
      subtitle: {
        "zh-HK": "驗證敘述 II：在 $\\triangle ABE$ 中，$\\angle ABE = 90^{\\circ} - x$，而 $\\angle GCH = x$；取反例 $x = 30^{\\circ}$ 得 $60^{\\circ} \\neq 30^{\\circ}$，故敘述 II 錯誤（✗）！",
        en: "Check Statement II: In $\\triangle ABE$, $\\angle ABE = 90^{\\circ} - x$, whereas $\\angle GCH = x$. For $x = 30^{\\circ}$, $60^{\\circ} \\neq 30^{\\circ}$ — Statement II is false (✗)!",
      },
      formula: {
        "zh-HK": "$\\angle ABE = 90^{\\circ} - x,\\; \\angle GCH = x$\n$\\implies x = 30^{\\circ}$ 時 $60^{\\circ} \\neq 30^{\\circ}$　（敘述 II ✗）",
        en: "$\\angle ABE = 90^{\\circ} - x,\\; \\angle GCH = x$\n$\\implies$ at $x = 30^{\\circ}$, $60^{\\circ} \\neq 30^{\\circ}$  (Statement II ✗)",
      },
      highlight: {
        id: "h-f9-check-stmt-2",
        caption: {
          "zh-HK": "在 △ABE 中求得 ∠ABE = 90° − x，與 ∠GCH = x 一般不等（敘述 II ✗）",
          en: "In △ABE, ∠ABE = 90° − x, which need not equal ∠GCH = x (Statement II ✗)",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "E", tone: "derived" },
          { a: "E", b: "A", tone: "primary" },
          { a: "C", b: "G", tone: "secondary" },
          { a: "C", b: "H", tone: "secondary" },
        ],
        angles: [
          { vertex: "E", arm1: "A", arm2: "B", tone: "primary", rightAngle: true, radius: 12 },
          { vertex: "A", arm1: "B", arm2: "E", tone: "primary", radius: 48, label: "x" },
          { vertex: "B", arm1: "A", arm2: "E", tone: "derived", radius: 34, label: "90° − x" },
          { vertex: "C", arm1: "G", arm2: "H", tone: "secondary", radius: 46, label: "x" },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "secondary",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "E", arm2: "F" },
        { kind: "angle", vertex: "C", arm1: "I", arm2: "F" },
        { kind: "angle", vertex: "E", arm1: "F", arm2: "C" },
        { kind: "angle", vertex: "F", arm1: "I", arm2: "C" },
        { kind: "angle", vertex: "E", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "E", arm1: "B", arm2: "C" },
        { kind: "angle", vertex: "A", arm1: "D", arm2: "E" },
      ],
    },
    {
      id: "f10-cong-bec-fce",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 10 步（轉攻敘述 III）：對照 $\\triangle BEC$ 與 $\\triangle FCE$，直角相等、公共邊 $EC = CE$ 且內錯角 $\\angle BCE = \\angle FEC = x$，兩三角形全等！",
        en: "Step 10 (for Statement III): Compare $\\triangle BEC$ and $\\triangle FCE$: equal right angles, common side $EC$, and $\\angle BCE = \\angle FEC = x$ give congruence!",
      },
      formula: {
        "zh-HK": "$\\angle BEC = \\angle FCE = 90^{\\circ},\\; EC = CE$\n$\\angle BCE = \\angle FEC = x$\n$\\implies \\triangle BEC \\cong \\triangle FCE\\;(\\text{ASA})$",
        en: "$\\angle BEC = \\angle FCE = 90^{\\circ},\\; EC = CE$\n$\\angle BCE = \\angle FEC = x$\n$\\implies \\triangle BEC \\cong \\triangle FCE\\;(\\text{ASA})$",
      },
      highlight: {
        id: "h-f10-cong-bec-fce",
        caption: {
          "zh-HK": "△BEC 與 △FCE 滿足 ASA 條件，故 △BEC ≅ △FCE",
          en: "△BEC and △FCE satisfy ASA, so △BEC ≅ △FCE",
        },
        polygons: [
          { points: ["B", "E", "C"], tone: "primary" },
          { points: ["F", "C", "E"], tone: "derived" },
        ],
        segments: [
          { a: "B", b: "E", tone: "primary" },
          { a: "B", b: "C", tone: "primary" },
          { a: "E", b: "C", tone: "target" },
          { a: "F", b: "C", tone: "derived" },
          { a: "F", b: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "E", arm1: "B", arm2: "C", tone: "primary", rightAngle: true, radius: 13 },
          { vertex: "C", arm1: "E", arm2: "F", tone: "derived", rightAngle: true, radius: 14 },
          { vertex: "C", arm1: "B", arm2: "E", tone: "primary", radius: 46, label: "x" },
          { vertex: "E", arm1: "F", arm2: "C", tone: "derived", radius: 46, label: "x" },
        ],
      },
      callout: {
        theorem: {
          zh: "全等三角形 (ASA)",
          en: "ASA",
        },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "I", arm2: "F" },
        { kind: "angle", vertex: "F", arm1: "I", arm2: "C" },
        { kind: "angle", vertex: "C", arm1: "G", arm2: "H" },
        { kind: "angle", vertex: "E", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "A", arm1: "D", arm2: "E" },
      ],
    },
    {
      id: "f11-corr-cf-de",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 11 步：由 $\\triangle BEC \\cong \\triangle FCE$ 的對應邊相等得 $CF = BE$；接上菱形對角線 $BE = DE$，成功搬出等邊 $DE = CF$！",
        en: "Step 11: Corresponding sides of $\\triangle BEC \\cong \\triangle FCE$ give $CF = BE$. Combined with $BE = DE$, we transfer $DE = CF$!",
      },
      formula: {
        "zh-HK": "$CF = BE$ 且 $BE = DE$\n$\\implies DE = CF$",
        en: "$CF = BE$ and $BE = DE$\n$\\implies DE = CF$",
      },
      highlight: {
        id: "h-f11-corr-cf-de",
        caption: {
          "zh-HK": "全等三角形對應邊得 CF = BE，結合 BE = DE 得 DE = CF",
          en: "Corresponding sides give CF = BE; combined with BE = DE, we get DE = CF",
        },
        segments: [
          { a: "B", b: "E", tone: "primary", tickCount: 2 },
          { a: "D", b: "E", tone: "derived", tickCount: 2 },
          { a: "C", b: "F", tone: "derived", tickCount: 2 },
        ],
      },
      callout: {
        theorem: {
          zh: "全等三角形對應邊",
          en: "corr. sides, ≅ △s",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "D", b: "E", tone: "derived", strokeHidden: true, tickCount: 2 },
          { a: "C", b: "F", tone: "derived", strokeHidden: true, tickCount: 2 },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "E", arm2: "F" },
        { kind: "angle", vertex: "C", arm1: "I", arm2: "F" },
        { kind: "angle", vertex: "E", arm1: "F", arm2: "C" },
        { kind: "angle", vertex: "F", arm1: "I", arm2: "C" },
        { kind: "angle", vertex: "C", arm1: "G", arm2: "H" },
        { kind: "angle", vertex: "E", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "E", arm1: "B", arm2: "C" },
        { kind: "angle", vertex: "A", arm1: "D", arm2: "E" },
      ],
    },
    {
      id: "f12-alt-chf",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 12 步：在長方形 $CFHG$ 中對邊平行 $FH \\parallel CG$，配截線 $CH$，平行線內錯角得 $\\angle CHF = \\angle GCH = x$。",
        en: "Step 12: In rectangle $CFHG$, $FH \\parallel CG$; with transversal $CH$, alternate angles give $\\angle CHF = \\angle GCH = x$.",
      },
      formula: {
        "zh-HK": "$FH \\parallel CG$\n$\\implies \\angle CHF = \\angle GCH = x$",
        en: "$FH \\parallel CG$\n$\\implies \\angle CHF = \\angle GCH = x$",
      },
      highlight: {
        id: "h-f12-alt-chf",
        caption: {
          "zh-HK": "長方形對邊 FH ∥ CG 配截線 CH，內錯角得 ∠CHF = x",
          en: "Parallel sides FH ∥ CG with transversal CH give alternate angle ∠CHF = x",
        },
        segments: [
          { a: "F", b: "H", tone: "primary", parallelCount: 2, parallelPos: 0.45 },
          { a: "C", b: "G", tone: "primary", parallelCount: 2, parallelPos: 0.55 },
          { a: "C", b: "H", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "G", arm2: "H", tone: "primary", radius: 46, label: "x" },
          { vertex: "H", arm1: "C", arm2: "F", tone: "derived", radius: 48, label: "x" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "G", arm2: "H", radius: 46, offset: [2, -16] },
            to: { kind: "angle", vertex: "H", arm1: "C", arm2: "F", radius: 48, offset: [-2, 16] },
            tone: "derived",
            curve: -28,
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
          { vertex: "H", arm1: "C", arm2: "F", tone: "derived", radius: 48, label: "x" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "E", arm2: "F" },
        { kind: "angle", vertex: "C", arm1: "I", arm2: "F" },
        { kind: "angle", vertex: "E", arm1: "F", arm2: "C" },
        { kind: "angle", vertex: "F", arm1: "I", arm2: "C" },
        { kind: "angle", vertex: "E", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "E", arm1: "B", arm2: "C" },
        { kind: "angle", vertex: "A", arm1: "D", arm2: "E" },
      ],
    },
    {
      id: "f13-check-stmt-3",
      phase: "solve",
      subtitle: {
        "zh-HK": "驗證敘述 III：在 $\\triangle ADE$ 與 $\\triangle HCF$ 中，$\\angle DAE = \\angle CHF = x$、$\\angle AED = \\angle HFC = 90^{\\circ}$ 且 $DE = CF$，由 AAS 得兩三角形全等，敘述 III 必為正確（✓）！",
        en: "Check Statement III: In $\\triangle ADE$ and $\\triangle HCF$, $\\angle DAE = \\angle CHF = x$, $\\angle AED = \\angle HFC = 90^{\\circ}$, and $DE = CF$ — by AAS, $\\triangle ADE \\cong \\triangle HCF$ is true (✓)!",
      },
      formula: {
        "zh-HK": "$\\angle DAE = \\angle CHF = x,\\; DE = CF$\n$\\angle AED = \\angle HFC = 90^{\\circ}$\n$\\implies \\triangle ADE \\cong \\triangle HCF\\;(\\text{AAS})$　（敘述 III ✓）",
        en: "$\\angle DAE = \\angle CHF = x,\\; DE = CF$\n$\\angle AED = \\angle HFC = 90^{\\circ}$\n$\\implies \\triangle ADE \\cong \\triangle HCF\\;(\\text{AAS})$  (III ✓)",
      },
      highlight: {
        id: "h-f13-check-stmt-3",
        caption: {
          "zh-HK": "△ADE 與 △HCF 滿足 AAS 條件，故 △ADE ≅ △HCF（敘述 III ✓）",
          en: "△ADE and △HCF satisfy AAS, so △ADE ≅ △HCF (Statement III ✓)",
        },
        polygons: [
          { points: ["A", "D", "E"], tone: "derived" },
          { points: ["H", "C", "F"], tone: "derived" },
        ],
        segments: [
          { a: "A", b: "D", tone: "derived" },
          { a: "A", b: "E", tone: "derived" },
          { a: "D", b: "E", tone: "target", tickCount: 2 },
          { a: "H", b: "C", tone: "derived" },
          { a: "H", b: "F", tone: "derived" },
          { a: "C", b: "F", tone: "target", tickCount: 2 },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "E", tone: "derived", radius: 48, label: "x" },
          { vertex: "H", arm1: "C", arm2: "F", tone: "derived", radius: 48, label: "x" },
          { vertex: "E", arm1: "A", arm2: "D", tone: "derived", rightAngle: true, radius: 13 },
          { vertex: "F", arm1: "C", arm2: "H", tone: "derived", rightAngle: true, radius: 14 },
        ],
      },
      callout: {
        theorem: {
          zh: "全等三角形 (AAS)",
          en: "AAS",
        },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "E", arm2: "F" },
        { kind: "angle", vertex: "C", arm1: "I", arm2: "F" },
        { kind: "angle", vertex: "E", arm1: "F", arm2: "C" },
        { kind: "angle", vertex: "F", arm1: "I", arm2: "C" },
        { kind: "angle", vertex: "C", arm1: "G", arm2: "H" },
        { kind: "angle", vertex: "E", arm1: "B", arm2: "C" },
      ],
    },
    {
      id: "f14-final-answer",
      phase: "solve",
      subtitle: {
        "zh-HK": "總結三項判斷：I ✓（$CI = FI$）、II ✗（$\\angle ABE = 90^{\\circ} - x \\neq x$）、III ✓（$\\triangle ADE \\cong \\triangle HCF$），只有 I 及 III 必為正確，選 B！",
        en: "Combining all checks: I ✓ ($CI = FI$), II ✗ ($\\angle ABE = 90^{\\circ} - x \\neq x$), III ✓ ($\\triangle ADE \\cong \\triangle HCF$). Only I and III must be true — Option B!",
      },
      formula: {
        "zh-HK": "I ✓、II ✗、III ✓\n$\\implies$ 只有 I 及 III（選項 B）",
        en: "I ✓, II ✗, III ✓\n$\\implies$ I and III only (Option B)",
      },
      highlight: {
        id: "h-f14-final-answer",
        caption: {
          "zh-HK": "結論：敘述 I 與 III 必為正確（選項 B）",
          en: "Conclusion: Statements I and III must be true (Option B)",
        },
        polygons: [
          { points: ["A", "D", "E"], tone: "target" },
          { points: ["H", "C", "F"], tone: "target" },
        ],
        segments: [
          { a: "C", b: "I", tone: "target", tickCount: 1 },
          { a: "F", b: "I", tone: "target", tickCount: 1 },
          { a: "D", b: "E", tone: "target", tickCount: 2 },
          { a: "C", b: "F", tone: "target", tickCount: 2 },
        ],
      },
      callout: {
        custom: { "zh-HK": "答案 B · 只有 I 及 III", en: "Answer B · I and III only" },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "E", arm2: "F" },
        { kind: "angle", vertex: "C", arm1: "I", arm2: "F" },
        { kind: "angle", vertex: "E", arm1: "F", arm2: "C" },
        { kind: "angle", vertex: "F", arm1: "I", arm2: "C" },
        { kind: "angle", vertex: "C", arm1: "G", arm2: "H" },
        { kind: "angle", vertex: "E", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "E", arm1: "B", arm2: "C" },
        { kind: "angle", vertex: "A", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "H", arm1: "C", arm2: "F" },
      ],
    },
  ],
  setupSummary: [
    {
      badge: { zh: "設基準角 x", en: "Anchor Angle x" },
      text: {
        "zh-HK": "設 $\\angle BCE = x$，沿共線 $ACG$、$BCH$ 與平行線 $BH \\parallel EF$ 連通菱形 $ABCD$ 與長方形 $CFHG$。",
        en: "Set $\\angle BCE = x$ and link rhombus $ABCD$ with rectangle $CFHG$ along straight lines $ACG$, $BCH$ and $BH \\parallel EF$.",
      },
    },
    {
      badge: { zh: "三項檢驗路線", en: "3-Step Check Plan" },
      text: {
        "zh-HK": "先以 $x$ 與 $90^{\\circ} - x$ 判敘述 I（等腰 $\\triangle CIF$）與敘述 II（反例 $x = 30^{\\circ}$），再藉 $\\triangle BEC \\cong \\triangle FCE$ 搬邊 $DE = CF$ 證敘述 III。",
        en: "Use $x$ and $90^{\\circ} - x$ to verify I (isosceles $\\triangle CIF$) and disprove II ($x = 30^{\\circ}$), then transfer $DE = CF$ via $\\triangle BEC \\cong \\triangle FCE$ to prove III.",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK":
      "遇見「菱形＋長方形＋平行線」的 I／II／III 判斷題，先設菱形半角 $\\angle BCE = x$，把所有角統一換成 $x$ 與 $90^{\\circ} - x$：等角對邊立刻秒證 I（$CI = FI$），代入非正方形角 $x = 30^{\\circ}$ 立即推翻 II，再由中間橋樑全等 $\\triangle BEC \\cong \\triangle FCE$（ASA）搬出 $DE = CF$，配 AAS 完美證得 III（$\\triangle ADE \\cong \\triangle HCF$）！",
    en: "For rhombus + rectangle + parallel-line I / II / III questions, anchor half-angle $\\angle BCE = x$ to rewrite every angle as $x$ or $90^{\\circ} - x$: equal base angles immediately prove I ($CI = FI$), testing a non-square angle like $x = 30^{\\circ}$ rules out II, and bridge congruence $\\triangle BEC \\cong \\triangle FCE$ (ASA) transfers $DE = CF$ to prove III ($\\triangle ADE \\cong \\triangle HCF$) by AAS!",
  },
};
