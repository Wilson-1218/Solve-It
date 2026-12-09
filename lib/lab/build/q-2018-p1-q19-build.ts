import type { LabPrototype } from "../types.ts";

export const Q_2018_P1_Q19_BUILD: LabPrototype = {
  id: "dse-2018-p1-q19-build",
  questionId: "dse-2018-p1-q19",
  wave: 1,
  topicIds: ["cp-11", "cp-13"],
  strategy: "backward",
  blankStart: true,
  badge: {
    "zh-HK": "空白起手 · 逐句起圖",
    en: "Blank Start · Progressive Build",
  },
  title: {
    "zh-HK": "2018 P1 Q19 · 無圖長題實戰 · 逐句起圖與分段疊圖",
    en: "2018 P1 Q19 · Figureless Long Q · Progressive Diagram Build",
  },
  topicTag: {
    "zh-HK": "cp-11 / cp-13 無附圖坐標圓實戰",
    en: "cp-11 / cp-13 Coordinate Circle Construction",
  },
  givenBuildOps: {
    "g-circle": [
      { op: "addPoint", id: "G", x: 249.29, y: 319.07, marker: "x" },
      { op: "addPoint", id: "CR", x: 321.29, y: 319.07, hidden: true },
      { op: "addCircle", id: "cirC", centerId: "G", throughId: "CR" },
      { op: "addLabel", pointId: "G", text: "G", ox: 18, oy: 8 },
      { op: "addText", id: "txtC", x: 298.5, y: 310.4, text: "C", size: 17, italic: true },
    ],
    "g-tangent": [
      { op: "addPoint", id: "G", x: 249.29, y: 319.07, marker: "x" },
      { op: "addPoint", id: "CR", x: 321.29, y: 319.07, hidden: true },
      { op: "addCircle", id: "cirC", centerId: "G", throughId: "CR" },
      { op: "addPoint", id: "LA", x: 130.02, y: 334.15, hidden: true },
      { op: "addPoint", id: "LB", x: 294.9, y: 174.94, hidden: true },
      { op: "addPoint", id: "T", x: 199.28, y: 267.27 },
      { op: "addSegment", id: "sL_a", a: "LA", b: "LB" },
      { op: "addLabel", pointId: "G", text: "G", ox: 18, oy: 8 },
      { op: "addLabel", pointId: "T", text: "T", ox: -16, oy: -14 },
      { op: "addText", id: "txtL", x: 246, y: 196, text: "L", size: 17, italic: true },
      { op: "addText", id: "txtC", x: 298.5, y: 310.4, text: "C", size: 17, italic: true },
    ],
    "g-point-d": [
      { op: "addPoint", id: "D", x: 407.01, y: 66.67 },
      { op: "addPoint", id: "E", x: 77.26, y: 385.1 },
      { op: "addPoint", id: "LA", x: 130.02, y: 334.15, hidden: true },
      { op: "addPoint", id: "LB", x: 294.9, y: 174.94, hidden: true },
      { op: "addSegment", id: "sL_ext1", a: "E", b: "LA" },
      { op: "addSegment", id: "sL_a", a: "LA", b: "LB" },
      { op: "addSegment", id: "sL_ext2", a: "LB", b: "D" },
      { op: "addLabel", pointId: "D", text: "D", ox: 18, oy: 6 },
      { op: "addLabel", pointId: "E", text: "E", ox: 4, oy: 20 },
    ],
    "g-incircle": [
      { op: "addPoint", id: "G", x: 249.29, y: 319.07, marker: "x" },
      { op: "addPoint", id: "CR", x: 321.29, y: 319.07, hidden: true },
      { op: "addCircle", id: "cirC", centerId: "G", throughId: "CR" },
      { op: "addPoint", id: "D", x: 407.01, y: 66.67 },
      { op: "addPoint", id: "E", x: 77.26, y: 385.1 },
      { op: "addPoint", id: "F", x: 301.01, y: 392.91 },
      { op: "addSegment", id: "sDF", a: "D", b: "F" },
      { op: "addSegment", id: "sEF", a: "E", b: "F" },
      { op: "addLabel", pointId: "F", text: "F", ox: 14, oy: 16 },
    ],
  },
  stemSegments: [
    {
      text: {
        "zh-HK": "圓 $C$ 圓心 $G(8, 2)$、半徑 $r$",
        en: "Circle $C$ has centre $G(8, 2)$ and radius $r$",
      },
      givenId: "g-circle",
    },
    { text: { "zh-HK": "，", en: "; " } },
    {
      text: {
        "zh-HK": "直線 $L: kx - 5y - 21 = 0$ 切 $C$ 於 $T$",
        en: "$L: kx - 5y - 21 = 0$ touches $C$ at $T$",
      },
      givenId: "g-tangent",
    },
    { text: { "zh-HK": "。", en: ". " } },
    {
      text: {
        "zh-HK": "(a) 求 $C$ 方程並以 $k$ 表 $r^2$。",
        en: "(a) Find eq. of $C$ & $r^2$ in $k$. ",
      },
      isTarget: true,
    },
    {
      text: {
        "zh-HK": "(b) $L$ 過 $D(18, 39)$",
        en: "(b) $L$ passes through $D(18, 39)$",
      },
      givenId: "g-point-d",
    },
    { text: { "zh-HK": "，交 $y$ 軸於 $E$，", en: ", meets $y$-axis at $E$, and " } },
    {
      text: {
        "zh-HK": "$C$ 為 $\\triangle DEF$ 內切圓",
        en: "$C$ is the incircle of $\\triangle DEF$",
      },
      givenId: "g-incircle",
    },
    { text: { "zh-HK": "：", en: ": " } },
    {
      text: {
        "zh-HK": "(i) 求 $r$；(ii) $\\triangle DEF$ 是否為鈍角三角形？",
        en: "(i) find $r$; (ii) is $\\triangle DEF$ obtuse-angled?",
      },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-circle": {
      id: "g-circle",
      caption: {
        "zh-HK": "圓 C 的圓心為 G(8, 2)，半徑為 r",
        en: "Circle C has centre G(8, 2) and radius r",
      },
      circles: [{ centerId: "G", tone: "primary" }],
      points: [
        { id: "G", tone: "primary", label: "(8, 2)", labelOffset: [-42, 10] },
      ],
    },
    "g-tangent": {
      id: "g-tangent",
      caption: {
        "zh-HK": "直線 L: kx − 5y − 21 = 0 與圓 C 相切於點 T",
        en: "Line L: kx − 5y − 21 = 0 is tangent to circle C at T",
      },
      circles: [{ centerId: "G", tone: "secondary" }],
      segments: [
        {
          a: "LA",
          b: "LB",
          tone: "primary",
          label: "L: kx − 5y − 21 = 0",
          labelOffset: [-64, -54],
        },
      ],
      points: [{ id: "T", tone: "primary" }],
    },
    "g-point-d": {
      id: "g-point-d",
      caption: {
        "zh-HK": "(b) 直線 L 經過點 D(18, 39) 並交 y 軸於 E",
        en: "(b) Line L passes through D(18, 39) and meets the y-axis at E",
      },
      segments: [{ a: "E", b: "D", tone: "secondary" }],
      points: [
        { id: "D", tone: "primary", label: "(18, 39)", labelOffset: [-58, -14] },
        { id: "E", tone: "secondary" },
      ],
    },
    "g-incircle": {
      id: "g-incircle",
      caption: {
        "zh-HK": "(b)(ii) 圓 C 為 △DEF 的內切圓",
        en: "(b)(ii) Circle C is the inscribed circle of △DEF",
      },
      circles: [{ centerId: "G", tone: "primary" }],
      polygons: [{ points: ["D", "E", "F"], tone: "secondary" }],
      segments: [
        { a: "D", b: "E", tone: "primary" },
        { a: "D", b: "F", tone: "primary" },
        { a: "E", b: "F", tone: "primary" },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-dfe",
    caption: {
      "zh-HK": "鎖定目標：(a) r²(k)、(b)(i) r 及 (b)(ii) 判斷 ∠DFE 是否大於 90°",
      en: "Target: (a) r²(k), (b)(i) r, and (b)(ii) check whether ∠DFE > 90°",
    },
    segments: [
      { a: "F", b: "D", tone: "target" },
      { a: "F", b: "E", tone: "target" },
    ],
    angles: [
      {
        vertex: "F",
        arm1: "D",
        arm2: "E",
        tone: "target",
        radius: 32,
        label: "?",
      },
    ],
  },
  targetLabel: {
    "zh-HK": "(a) $r^2(k)$ ｜ (b) $r$ 與鈍角三角形判斷",
    en: "(a) $r^2(k)$ | (b) $r$ & obtuse △ check",
  },
  partLabels: {
    setup: { "zh-HK": "① 讀題起圖", en: "① Build & Plan" },
    solve: { "zh-HK": "② 分部推演", en: "② Solve (a)–(b)" },
  },
  frames: [
    // ── Part 1: Blank Start -> Progressive Construction & Strategy ───────────
    {
      id: "b1-circle",
      phase: "setup",
      partTag: "(a)",
      cropGroup: "part-a",
      subtitle: {
        "zh-HK": "先看第 1 句：「圓 $C$ 圓心為 $G(8, 2)$、半徑 $r$」。因 $r$ 還是未知數，圓的大小可大可小，草圖只需在空白處先畫一個大小適中的圓並標出圓心 $G$。",
        en: "Sentence 1: Circle $C$ has centre $G(8, 2)$ and unknown radius $r$. Since $r$ is not yet fixed, sketch a circle of any convenient size and mark its centre $G$.",
      },
      formula: {
        "zh-HK": "起圖①：定圓心 $G(8, 2)$ 畫草圖圓 $C$",
        en: "Build ①: Mark centre $G(8, 2)$ and sketch circle $C$",
      },
      unlockBaseOps: [
        { op: "addPoint", id: "G", x: 249.29, y: 319.07, marker: "x" },
        { op: "addPoint", id: "CR", x: 321.29, y: 319.07, hidden: true },
        { op: "addCircle", id: "cirC", centerId: "G", throughId: "CR" },
        { op: "addLabel", pointId: "G", text: "G", ox: 18, oy: 8 },
        { op: "addText", id: "txtC", x: 298.5, y: 310.4, text: "C", size: 17, italic: true },
      ],
      highlight: {
        id: "h-b1-circle",
        caption: {
          "zh-HK": "先標出圓心 G(8, 2) 並畫出示意圓 C（半徑 r 未定）",
          en: "Mark centre G(8, 2) and sketch circle C (radius r still unknown)",
        },
        circles: [{ centerId: "G", tone: "primary" }],
        points: [
          { id: "G", tone: "primary", label: "(8, 2)", labelOffset: [-42, 10] },
        ],
      },
      callout: {
        custom: { "zh-HK": "讀句起圖①：畫圓", en: "Build ①: Sketch Circle" },
        tone: "primary",
      },
    },
    {
      id: "b2-tangent-l",
      phase: "setup",
      partTag: "(a)",
      cropGroup: "part-a",
      subtitle: {
        "zh-HK": "第 2 句：「$L: kx - 5y - 21 = 0$ 切 $C$ 於 $T$」。$L$ 過 $y$ 截距 $(0, -4.2)$ 且斜率隨 $k$ 變動，理論上過同一截距會有**兩條**可能切線（左上與右下）；(a) 未定出 $k$，先畫左上這條草圖表示相切於 $T$ 即可！",
        en: "Sentence 2: $L: kx - 5y - 21 = 0$ touches $C$ at $T$. With fixed $y$-intercept $(0, -4.2)$ and unknown $k$, **two** tangents exist (upper-left & lower-right). Since $k$ is unknown in (a), sketching the upper-left tangent at $T$ suffices!",
      },
      formula: {
        "zh-HK": "起圖②：畫一條切線 $L$ 貼圓於唯一切點 $T$",
        en: "Build ②: Draw a representative tangent $L$ touching $C$ at $T$",
      },
      unlockBaseOps: [
        { op: "addPoint", id: "LA", x: 130.02, y: 334.15, hidden: true },
        { op: "addPoint", id: "LB", x: 294.9, y: 174.94, hidden: true },
        { op: "addPoint", id: "T", x: 199.28, y: 267.27 },
        { op: "addSegment", id: "sL_a", a: "LA", b: "LB" },
        { op: "addLabel", pointId: "T", text: "T", ox: -16, oy: -14 },
        { op: "addText", id: "txtL", x: 246, y: 196, text: "L", size: 17, italic: true },
      ],
      highlight: {
        id: "h-b2-tangent-l",
        caption: {
          "zh-HK": "先畫出一條切線 L 與圓 C 僅交於切點 T",
          en: "Sketch tangent line L meeting circle C at contact point T",
        },
        circles: [{ centerId: "G", tone: "secondary" }],
        segments: [
          {
            a: "LA",
            b: "LB",
            tone: "primary",
            label: "L: kx − 5y − 21 = 0",
            labelOffset: [-64, -54],
          },
        ],
        points: [
          { id: "G", tone: "primary", label: "(8, 2)", labelOffset: [-42, 10] },
          { id: "T", tone: "target" },
        ],
      },
      callout: {
        custom: { "zh-HK": "讀句起圖②：畫切線", en: "Build ②: Sketch Tangent" },
        tone: "primary",
      },
    },
    {
      id: "s1-a-plan",
      phase: "setup",
      partTag: "(a)",
      cropGroup: "part-a",
      subtitle: {
        "zh-HK": "(a) 思路佈局：我們要從圖上「$L$ 與 $C$ 只有唯一切點 $T$」把 $k$ 與 $r^2$ 綁起來！按 HKDSE 課程，將直線 $L$ 代入圓 $C$ 方程組成二次方程，令判別式 $\\Delta = 0$ 即可。",
        en: "Strategy for (a): link $k$ and $r^2$ using the unique tangent point $T$! Under HKDSE syllabus, substitute line $L$ into circle $C$ and set discriminant $\\Delta = 0$.",
      },
      formula: {
        "zh-HK": "$\\begin{cases} kx - 5y - 21 = 0 \\\\ (x-8)^2 + (y-2)^2 = r^2 \\end{cases} \\implies \\Delta = 0$",
        en: "$\\begin{cases} kx - 5y - 21 = 0 \\\\ (x-8)^2 + (y-2)^2 = r^2 \\end{cases} \\implies \\Delta = 0$",
      },
      highlight: {
        id: "h-s1-a-plan",
        caption: {
          "zh-HK": "相切只有唯一交點 T ⟹ 聯立消元後判別式 Δ = 0",
          en: "Unique intersection T ⟹ set discriminant Δ = 0",
        },
        circles: [{ centerId: "G", tone: "primary" }],
        segments: [{ a: "LA", b: "LB", tone: "primary" }],
        points: [
          { id: "G", tone: "primary", label: "(8, 2)", labelOffset: [-42, 10] },
          { id: "T", tone: "target" },
        ],
      },
      callout: {
        custom: { "zh-HK": "相切得判別式 Δ = 0", en: "Tangency gives Δ = 0" },
        tone: "secondary",
      },
    },

    // ── Part 2: Solve (a) in Compact Zoom, then Expand for (b) ─────────────
    {
      id: "f1-circle-eq",
      phase: "solve",
      partTag: "(a)",
      cropGroup: "part-a",
      subtitle: {
        "zh-HK": "第 1 步（做 (a)）：先由圓心 $G(8, 2)$ 與半徑 $r$，寫出圓 $C$ 的標準方程！",
        en: "Step 1 (Part (a)): from centre $G(8, 2)$ and radius $r$, write down the equation of circle $C$!",
      },
      formula: {
        "zh-HK": "$(x - 8)^2 + (y - 2)^2 = r^2$",
        en: "$(x - 8)^2 + (y - 2)^2 = r^2$",
      },
      highlight: {
        id: "h-f1-circle-eq",
        caption: {
          "zh-HK": "圓心 G(8, 2)、半徑 r 寫出圓方程",
          en: "Circle equation from centre G(8, 2) and radius r",
        },
        circles: [{ centerId: "G", tone: "derived" }],
        points: [
          { id: "G", tone: "primary", label: "(8, 2)", labelOffset: [-42, 10] },
        ],
      },
      callout: {
        custom: { "zh-HK": "圓的標準式", en: "Circle Standard Form" },
        tone: "derived",
      },
    },
    {
      id: "f2-r2-in-k",
      phase: "solve",
      partTag: "(a)",
      cropGroup: "part-a",
      subtitle: {
        "zh-HK": "第 2 步：把 $y = \\frac{kx - 21}{5}$ 代入圓 $C$ 並乘 $25$ 得 $(k^2 + 25)x^2 - (62k + 400)x + (2561 - 25r^2) = 0$，令 $\\Delta = 0$ 即解出 $r^2$！",
        en: "Step 2: Substitute $y = \\frac{kx - 21}{5}$ into $C$ and multiply by $25$ to get $(k^2 + 25)x^2 - (62k + 400)x + (2561 - 25r^2) = 0$; setting $\\Delta = 0$ expresses $r^2$ in $k$!",
      },
      formula: {
        "zh-HK": "$25(x - 8)^2 + (kx - 31)^2 = 25r^2$\n$\\Delta = 0 \\implies (k^2 + 25)r^2 = 64k^2 - 496k + 961$\n$\\implies r^2 = \\frac{64k^2 - 496k + 961}{k^2 + 25}$",
        en: "$25(x - 8)^2 + (kx - 31)^2 = 25r^2$\n$\\Delta = 0 \\implies (k^2 + 25)r^2 = 64k^2 - 496k + 961$\n$\\implies r^2 = \\frac{64k^2 - 496k + 961}{k^2 + 25}$",
      },
      highlight: {
        id: "h-f2-r2-in-k",
        caption: {
          "zh-HK": "聯立直線 L 與圓 C 的方程，令判別式 Δ = 0 求 r²",
          en: "Substitute L into C and set Δ = 0 to express r² in k",
        },
        circles: [{ centerId: "G", tone: "primary" }],
        segments: [
          {
            a: "LA",
            b: "LB",
            tone: "primary",
            label: "L: kx − 5y − 21 = 0",
            labelOffset: [-64, -54],
          },
        ],
        points: [
          { id: "G", tone: "primary", label: "(8, 2)", labelOffset: [-42, 10] },
          { id: "T", tone: "derived" },
        ],
      },
      callout: {
        custom: { "zh-HK": "聯立方程判別式 Δ = 0", en: "Simultaneous eq. + Δ = 0" },
        tone: "derived",
      },
    },
    {
      id: "b3-add-d-e",
      phase: "solve",
      partTag: "(b)(i)",
      cropGroup: "part-b",
      subtitle: {
        "zh-HK": "第 3 步（進入 (b) 疊圖）：題目補充「$L$ 過點 $D(18, 39)$ 且交 $y$ 軸於 $E$」。現在鏡頭拉遠，把右上方 $D(18,39)$ 與左下截點 $E$ 延長畫上切線 $L$（兩點分居切點 $T$ 兩側）。",
        en: "Step 3 (Expand for (b)): $L$ passes through $D(18, 39)$ and cuts the $y$-axis at $E$. Zooming out, extend $L$ to mark $D(18, 39)$ at upper-right and $E$ at lower-left on opposite sides of $T$.",
      },
      formula: {
        "zh-HK": "疊圖③：延長 $L$ 標出 $D(18, 39)$ 與 $y$ 軸截點 $E$",
        en: "Expand ③: Extend $L$ to plot $D(18, 39)$ and $y$-intercept $E$",
      },
      unlockBaseOps: [
        { op: "addPoint", id: "D", x: 407.01, y: 66.67 },
        { op: "addPoint", id: "E", x: 77.26, y: 385.1 },
        { op: "addPoint", id: "L1", x: 60.0, y: 401.77, hidden: true },
        { op: "addPoint", id: "L2", x: 424.27, y: 50.0, hidden: true },
        { op: "addSegment", id: "sL_ext1", a: "L1", b: "E" },
        { op: "addSegment", id: "sL_ext2", a: "E", b: "LA" },
        { op: "addSegment", id: "sL_ext3", a: "LB", b: "D" },
        { op: "addSegment", id: "sL_ext4", a: "D", b: "L2" },
        { op: "addLabel", pointId: "D", text: "D", ox: 18, oy: 6 },
        { op: "addLabel", pointId: "E", text: "E", ox: 4, oy: 20 },
      ],
      highlight: {
        id: "h-b3-add-d-e",
        caption: {
          "zh-HK": "在直線 L 兩端補上 D(18, 39) 與 y 軸截點 E",
          en: "Plot D(18, 39) and y-axis intercept E along line L",
        },
        segments: [
          { a: "E", b: "D", tone: "primary" },
        ],
        points: [
          { id: "D", tone: "primary", label: "(18, 39)", labelOffset: [-58, -14] },
          { id: "E", tone: "secondary" },
          { id: "T", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "讀題疊圖 · (b)", en: "Build (b) Clues" },
        tone: "primary",
      },
    },
    {
      id: "f3-find-k-and-r",
      phase: "solve",
      partTag: "(b)(i)",
      cropGroup: "part-b",
      subtitle: {
        "zh-HK": "第 4 步（求 (b)(i)）：將 $D(18, 39)$ 代入 $L$ 得 $18k - 195 - 21 = 0 \\implies k = 12$，代回 (a) 式立刻求得 $r^2 = 25$，故 $r = 5$！",
        en: "Step 4 (Part (b)(i)): substitute $D(18, 39)$ into $L$ to get $k = 12$; substituting back into (a) yields $r^2 = 25$, so $r = 5$!",
      },
      formula: {
        "zh-HK": "$k = 12 \\implies r^2 = \\frac{(96 - 31)^2}{12^2 + 25} = \\frac{4225}{169} = 25 \\implies r = 5$",
        en: "$k = 12 \\implies r^2 = \\frac{(96 - 31)^2}{12^2 + 25} = \\frac{4225}{169} = 25 \\implies r = 5$",
      },
      highlight: {
        id: "h-f3-find-k-and-r",
        caption: {
          "zh-HK": "代 D(18, 39) 求得 k = 12，代回 (a) 式得出 r = 5",
          en: "Sub. D(18, 39) to get k = 12, then r = 5",
        },
        circles: [{ centerId: "G", tone: "derived" }],
        segments: [
          {
            a: "E",
            b: "D",
            tone: "primary",
            label: "12x − 5y − 21 = 0",
            labelOffset: [-74, -68],
          },
          { a: "G", b: "T", tone: "derived", label: "r = 5", labelOffset: [26, -16] },
        ],
        points: [
          { id: "D", tone: "primary", label: "(18, 39)", labelOffset: [-58, -14] },
          { id: "G", tone: "primary", label: "(8, 2)", labelOffset: [-42, 10] },
        ],
      },
      callout: {
        custom: { "zh-HK": "代點求 k 與 r", en: "Sub. D to Find k & r" },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          {
            a: "G",
            b: "T",
            tone: "derived",
            strokeHidden: true,
            label: "5",
            labelOffset: [20, -14],
          },
        ],
      },
    },
    {
      id: "b4-add-f-incircle",
      phase: "solve",
      partTag: "(b)(ii)",
      cropGroup: "part-b",
      subtitle: {
        "zh-HK": "第 5 步（進入 (b)(ii) 疊圖）：圓 $C$ 要**內切**於 $\\triangle DEF$，三邊必須從外側包住圓 $C$！從 $D$ 與 $E$ 各自只有唯一一條向右下方夾住圓 $C$ 的切線，兩線交點就鎖定了點 $F$。",
        en: "Step 5 (Expand for (b)(ii)): for $C$ to be the **incircle** of $\\triangle DEF$, all three sides must enclose and touch $C$! From $D$ and $E$, the unique other tangents around $G$ meet at $F$ on the lower-right.",
      },
      formula: {
        "zh-HK": "疊圖④：過 $D, E$ 作圓 $C$ 另一側切線，交於唯一頂點 $F$",
        en: "Expand ④: Draw the other tangents from $D, E$ to meet at $F$",
      },
      unlockBaseOps: [
        { op: "addPoint", id: "F", x: 301.01, y: 392.91 },
        { op: "addSegment", id: "sDF", a: "D", b: "F" },
        { op: "addSegment", id: "sEF", a: "E", b: "F" },
        { op: "addLabel", pointId: "F", text: "F", ox: 14, oy: 16 },
      ],
      highlight: {
        id: "h-b4-add-f-incircle",
        caption: {
          "zh-HK": "由內切圓條件作另兩條切線 DF、EF，唯一交點定出 F",
          en: "Incircle tangents from D and E uniquely locate F",
        },
        circles: [{ centerId: "G", tone: "primary" }],
        polygons: [{ points: ["D", "E", "F"], tone: "secondary" }],
        segments: [
          { a: "D", b: "E", tone: "primary" },
          { a: "D", b: "F", tone: "primary" },
          { a: "E", b: "F", tone: "primary" },
        ],
        points: [{ id: "F", tone: "target" }],
      },
      callout: {
        custom: { "zh-HK": "讀題疊圖 · 畫出 F", en: "Build (b)(ii): Locate F" },
        tone: "primary",
      },
    },
    {
      id: "s2-incentre-checkpoint",
      phase: "solve",
      partTag: "(b)(ii)",
      cropGroup: "part-b",
      subtitle: {
        "zh-HK": "已畫出 $\\triangle DEF$，要判斷是否鈍角三角形就要算出 $\\angle DFE$！先連半徑 $GT \\perp DE$ 與輔助線 $GD, GE$——想一想內心 $G$ 怎樣幫我們先求 $\\angle D$ 與 $\\angle E$？",
        en: "With $\\triangle DEF$ built, checking if it is obtuse needs $\\angle DFE$! Join $GT \\perp DE$, $GD$, and $GE$—how does in-centre $G$ unlock $\\angle D$ and $\\angle E$?",
      },
      unlockAuxOps: [
        { op: "addSegment", id: "auxGT", a: "G", b: "T", dashed: true, stroke: "#059669" },
        { op: "addSegment", id: "auxGD", a: "G", b: "D", dashed: true, stroke: "#059669" },
        { op: "addSegment", id: "auxGE", a: "G", b: "E", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-incentre-checkpoint",
        caption: {
          "zh-HK": "連內心 G 至頂點 D, E，將角拆成直角 △GTD 與 △GTE",
          en: "Join in-centre G to D, E to form right △GTD and △GTE",
        },
        circles: [{ centerId: "G", tone: "primary" }],
        polygons: [
          { points: ["G", "T", "D"], tone: "secondary" },
          { points: ["G", "T", "E"], tone: "secondary" },
        ],
        segments: [
          { a: "G", b: "T", tone: "auxiliary", dashed: true },
          { a: "G", b: "D", tone: "auxiliary", dashed: true },
          { a: "G", b: "E", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "T", arm1: "G", arm2: "D", tone: "primary", rightAngle: true, radius: 16 },
        ],
      },
      callout: {
        custom: { "zh-HK": "關鍵性質判斷", en: "Key Property Check" },
        tone: "auxiliary",
      },
      checkpoint: {
        id: "cp-2018-q19-build-incentre",
        prompt: {
          "zh-HK": "內切圓圓心 $G$ 是 $\\triangle DEF$ 的內心，因此直線 $GD$ 與 $GE$ 必定具備甚麼性質？",
          en: "Since $G$ is the in-centre of $\\triangle DEF$, what property do $GD$ and $GE$ satisfy?",
        },
        options: [
          {
            id: "opt-equidist-v",
            label: { "zh-HK": "$GD = GE = GF$（到三頂點等距）", en: "$GD = GE = GF$ (equidistant to vertices)" },
            correct: false,
            hint: {
              "zh-HK": "到三頂點等距是「外心」；內心是到三條邊等距（各切線半徑 $r$）。",
              en: "That is the circumcentre; the in-centre is equidistant from all three sides.",
            },
          },
          {
            id: "opt-bisect",
            label: { "zh-HK": "$GD$ 平分 $\\angle EDF$，$GE$ 平分 $\\angle DEF$", en: "$GD$ bisects $\\angle EDF$, $GE$ bisects $\\angle DEF$" },
            correct: true,
            hint: {
              "zh-HK": "完全正確！內心平分三隻內角，因此求半角 $\\angle GDT$、$\\angle GET$ 再乘 $2$ 即得 $\\angle D$ 與 $\\angle E$！",
              en: "Correct! Angle bisectors let us double half-angles $\\angle GDT$ and $\\angle GET$ to find $\\angle D$ and $\\angle E$!",
            },
          },
          {
            id: "opt-perp",
            label: { "zh-HK": "$GD \\perp EF$ 且 $GE \\perp DF$", en: "$GD \\perp EF$ and $GE \\perp DF$" },
            correct: false,
            hint: {
              "zh-HK": "垂直於對邊的是「垂心」，不是內切圓圓心。",
              en: "Perpendicular to opposite sides is the orthocentre, not the in-centre.",
            },
          },
        ],
      },
      persistOverlay: {
        segments: [
          { a: "G", b: "T", tone: "auxiliary", dashed: true },
          { a: "G", b: "D", tone: "auxiliary", dashed: true },
          { a: "G", b: "E", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "T", arm1: "G", arm2: "D", tone: "primary", rightAngle: true, radius: 16 },
        ],
      },
    },
    {
      id: "f4-e-and-distances",
      phase: "solve",
      partTag: "(b)(ii)",
      cropGroup: "part-b",
      subtitle: {
        "zh-HK": "第 6 步：在 $L: 12x - 5y - 21 = 0$ 代 $x = 0$ 得 $E(0, -4.2)$。用兩點距離與畢氏定理求出 $DT = \\sqrt{GD^2 - r^2} = 38$ 與 $ET = \\sqrt{GE^2 - r^2} = \\frac{44}{5} = 8.8$！",
        en: "Step 6: Setting $x = 0$ in $12x - 5y - 21 = 0$ gives $E(0, -4.2)$. Distance + Pythagoras give $DT = 38$ and $ET = \\frac{44}{5} = 8.8$!",
      },
      formula: {
        "zh-HK": "$E(0, -\\tfrac{21}{5}) \\implies GD^2 = 1469,\\; GE^2 = \\tfrac{2561}{25}$\n$\\implies DT = 38,\\; ET = 8.8$",
        en: "$E(0, -\\tfrac{21}{5}) \\implies GD^2 = 1469,\\; GE^2 = \\tfrac{2561}{25}$\n$\\implies DT = 38,\\; ET = 8.8$",
      },
      highlight: {
        id: "h-f4-e-and-distances",
        caption: {
          "zh-HK": "求得 E(0, −4.2)，進而算出 DT = 38 與 ET = 8.8",
          en: "Find E(0, −4.2), then DT = 38 and ET = 8.8",
        },
        segments: [
          { a: "D", b: "T", tone: "derived", label: "38", labelOffset: [-26, -24] },
          { a: "E", b: "T", tone: "derived", label: "8.8", labelOffset: [-22, -22] },
          { a: "G", b: "T", tone: "primary", label: "5", labelOffset: [20, -14] },
        ],
        points: [
          { id: "D", tone: "primary", label: "(18, 39)", labelOffset: [-58, -14] },
          { id: "E", tone: "derived", label: "(0, −4.2)", labelOffset: [88, 30] },
          { id: "G", tone: "primary", label: "(8, 2)", labelOffset: [-42, 10] },
        ],
      },
      callout: {
        theorem: { zh: "畢氏定理", en: "Pyth. theorem" },
        tone: "derived",
      },
    },
    {
      id: "f5-angle-d",
      phase: "solve",
      partTag: "(b)(ii)",
      cropGroup: "part-b",
      subtitle: {
        "zh-HK": "第 7 步：在直角 $\\triangle GTD$ 中 $\\tan\\angle GDT = \\frac{5}{38}$；因內心 $GD$ 平分 $\\angle EDF$，故 $\\angle EDF = 2\\tan^{-1}\\left(\\frac{5}{38}\\right) \\approx 14.99^{\\circ}$！",
        en: "Step 7: In right $\\triangle GTD$, $\\tan\\angle GDT = \\frac{5}{38}$; since in-centre $GD$ bisects $\\angle EDF$, $\\angle EDF = 2\\tan^{-1}\\left(\\frac{5}{38}\\right) \\approx 14.99^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle EDF = 2\\tan^{-1}\\!\\left(\\frac{5}{38}\\right) \\approx 14.99^{\\circ}$",
        en: "$\\angle EDF = 2\\tan^{-1}\\!\\left(\\frac{5}{38}\\right) \\approx 14.99^{\\circ}$",
      },
      highlight: {
        id: "h-f5-angle-d",
        caption: {
          "zh-HK": "由直角 △GTD 求半角再倍角得 ∠EDF ≈ 14.99°",
          en: "Double half-angle in △GTD to get ∠EDF ≈ 14.99°",
        },
        polygons: [{ points: ["G", "T", "D"], tone: "derived" }],
        segments: [
          { a: "D", b: "T", tone: "primary", label: "38", labelOffset: [-26, -24] },
          { a: "G", b: "T", tone: "primary", label: "5", labelOffset: [20, -14] },
          { a: "D", b: "F", tone: "secondary" },
        ],
        angles: [
          { vertex: "D", arm1: "T", arm2: "F", tone: "derived", radius: 44, label: "≈15.0°", labelOffset: [16, 16] },
        ],
      },
      callout: {
        custom: { "zh-HK": "內心平分角求 ∠D", en: "Bisected Angle ∠D" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "D", arm1: "T", arm2: "F", tone: "derived", radius: 44, label: "≈15.0°", labelOffset: [16, 16] },
        ],
      },
    },
    {
      id: "f6-angle-e",
      phase: "solve",
      partTag: "(b)(ii)",
      cropGroup: "part-b",
      subtitle: {
        "zh-HK": "第 8 步：在直角 $\\triangle GTE$ 中 $\\tan\\angle GET = \\frac{5}{8.8} = \\frac{25}{44}$；同樣因 $GE$ 平分 $\\angle DEF$，得 $\\angle DEF = 2\\tan^{-1}\\left(\\frac{25}{44}\\right) \\approx 59.21^{\\circ}$！",
        en: "Step 8: In right $\\triangle GTE$, $\\tan\\angle GET = \\frac{5}{8.8} = \\frac{25}{44}$; doubling gives $\\angle DEF = 2\\tan^{-1}\\left(\\frac{25}{44}\\right) \\approx 59.21^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle DEF = 2\\tan^{-1}\\!\\left(\\frac{25}{44}\\right) \\approx 59.21^{\\circ}$",
        en: "$\\angle DEF = 2\\tan^{-1}\\!\\left(\\frac{25}{44}\\right) \\approx 59.21^{\\circ}$",
      },
      highlight: {
        id: "h-f6-angle-e",
        caption: {
          "zh-HK": "由直角 △GTE 求半角再倍角得 ∠DEF ≈ 59.21°",
          en: "Double half-angle in △GTE to get ∠DEF ≈ 59.21°",
        },
        polygons: [{ points: ["G", "T", "E"], tone: "derived" }],
        segments: [
          { a: "E", b: "T", tone: "primary", label: "8.8", labelOffset: [-22, -22] },
          { a: "G", b: "T", tone: "primary", label: "5", labelOffset: [20, -14] },
          { a: "E", b: "F", tone: "secondary" },
        ],
        angles: [
          { vertex: "E", arm1: "T", arm2: "F", tone: "derived", radius: 34, label: "≈59.2°", labelOffset: [22, -12] },
        ],
      },
      callout: {
        custom: { "zh-HK": "內心平分角求 ∠E", en: "Bisected Angle ∠E" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "E", arm1: "T", arm2: "F", tone: "derived", radius: 34, label: "≈59.2°", labelOffset: [22, -12] },
        ],
      },
    },
    {
      id: "f7-obtuse-verdict",
      phase: "solve",
      partTag: "(b)(ii)",
      cropGroup: "part-b",
      subtitle: {
        "zh-HK": "第 9 步：由三角形內角和得 $\\angle DFE \\approx 180^{\\circ} - 14.99^{\\circ} - 59.21^{\\circ} = 105.80^{\\circ} > 90^{\\circ}$！確實有一隻鈍角，故 $\\triangle DEF$ 是鈍角三角形！",
        en: "Step 9: Angle sum of $\\triangle DEF$ gives $\\angle DFE \\approx 180^{\\circ} - 14.99^{\\circ} - 59.21^{\\circ} = 105.80^{\\circ} > 90^{\\circ}$! Since one angle exceeds $90^{\\circ}$, $\\triangle DEF$ is obtuse-angled!",
      },
      formula: {
        "zh-HK": "$\\angle DFE \\approx 105.80^{\\circ} > 90^{\\circ} \\implies \\text{是鈍角三角形}$",
        en: "$\\angle DFE \\approx 105.80^{\\circ} > 90^{\\circ} \\implies \\text{obtuse-angled}$",
      },
      highlight: {
        id: "h-f7-obtuse-verdict",
        caption: {
          "zh-HK": "內角和求得 ∠DFE ≈ 105.80° > 90°，確認為鈍角三角形",
          en: "Angle sum gives ∠DFE ≈ 105.80° > 90° — obtuse-angled",
        },
        polygons: [{ points: ["D", "E", "F"], tone: "target" }],
        segments: [
          { a: "F", b: "D", tone: "target" },
          { a: "F", b: "E", tone: "target" },
        ],
        angles: [
          {
            vertex: "F",
            arm1: "D",
            arm2: "E",
            tone: "target",
            radius: 32,
            label: "≈105.8°",
            labelOffset: [-18, -16],
          },
        ],
      },
      callout: {
        theorem: { zh: "三角形內角和", en: "∠ sum of △" },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "逐句起圖", en: "Stepwise Sketch" },
      text: {
        "zh-HK": "先畫未定半徑的圓 $C(G(8,2))$ 與切線 $L$ 求解 (a) 的 $\\Delta = 0$；進 (b) 再補 $D(18,39)$、$E(0,-4.2)$，最後由「三邊外包切圓」唯一鎖定 $F$。",
        en: "Sketch $C(G(8,2))$ and one tangent $L$ for (a)'s $\\Delta = 0$; expand in (b) with $D, E$, then locate $F$ uniquely on the lower-right side enclosing $C$.",
      },
    },
    {
      badge: { zh: "內心求角", en: "In-centre Angles" },
      text: {
        "zh-HK": "連內心 $G$ 至 $D, E$ 得角平分線，用直角 $\\triangle GTD, \\triangle GTE$ 求兩倍半角後得 $\\angle DFE \\approx 105.8^{\\circ} > 90^{\\circ}$。",
        en: "Joining in-centre $G$ to $D, E$ bisects $\\angle D, \\angle E$, letting right $\\triangle GTD, \\triangle GTE$ yield $\\angle DFE \\approx 105.8^{\\circ} > 90^{\\circ}$.",
      },
    },
  ],
  finalAnswers: [
    {
      part: "(a)",
      text: {
        "zh-HK": "$(x-8)^2+(y-2)^2=r^2$；$r^2=\\frac{64k^2-496k+961}{k^2+25}$",
        en: "$(x-8)^2+(y-2)^2=r^2$; $r^2=\\frac{64k^2-496k+961}{k^2+25}$",
      },
    },
    {
      part: "(b)(i)",
      text: { "zh-HK": "$r = 5$", en: "$r = 5$" },
    },
    {
      part: "(b)(ii)",
      text: {
        "zh-HK": "是；$\\angle DFE \\approx 105.8^{\\circ} > 90^{\\circ}$",
        en: "Yes; $\\angle DFE \\approx 105.8^{\\circ} > 90^{\\circ}$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "無附圖長題切忌一次把 (b)(ii) 全畫死！先畫 (a) 的圓與代表切線拿下 $\\Delta = 0$，進入 (b) 再逐步延長切線標 $D, E$ 並從「內切圓夾在三邊內」推知 $F$ 的唯一位置，既防干擾又不會被示意斜率誤導！",
    en: "Don't dump the entire (b)(ii) figure at the start! Sketch (a)'s circle and one representative tangent for $\\Delta = 0$ first, then extend $L$ with $D, E$ and place $F$ on the side enclosing $C$ in (b).",
  },
};
