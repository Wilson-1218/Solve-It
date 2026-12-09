import type { LabPrototype } from "../types.ts";

const SUPPRESS_PART_A_ANGLES = [
  { kind: "angle" as const, vertex: "P", arm1: "O", arm2: "J" },
  { kind: "angle" as const, vertex: "P", arm1: "J", arm2: "Q" },
  { kind: "angle" as const, vertex: "O", arm1: "J", arm2: "P" },
  { kind: "angle" as const, vertex: "Q", arm1: "J", arm2: "P" },
  { kind: "angle" as const, vertex: "J", arm1: "O", arm2: "P" },
  { kind: "angle" as const, vertex: "J", arm1: "P", arm2: "Q" },
];

export const Q_2016_P1_Q20_BUILD: LabPrototype = {
  id: "dse-2016-p1-q20-build",
  questionId: "dse-2016-p1-q20",
  wave: 1,
  topicIds: ["cp-11", "cp-13"],
  strategy: "backward",
  blankStart: true,
  badge: {
    "zh-HK": "空白起手 · 分段放大",
    en: "Blank Start · Staged Zoom",
  },
  title: {
    "zh-HK": "2016 P1 Q20 · 無圖長題實戰 · 逐句起圖與先緊湊後展開",
    en: "2016 P1 Q20 · Figureless Long Q · Progressive Build & Staged Zoom",
  },
  topicTag: {
    "zh-HK": "cp-11 / cp-13 四心與圓切線實戰",
    en: "cp-11 / cp-13 Triangle Centres & Circle Tangents",
  },
  givenBuildOps: {
    "g-triangle": [
      { op: "addPoint", id: "O", x: 120, y: 140, showDot: true },
      { op: "addPoint", id: "Q", x: 248, y: 44, showDot: true },
      { op: "addPoint", id: "P", x: 164.8, y: 66.4, showDot: true },
      { op: "addSegment", id: "sOP", a: "O", b: "P" },
      { op: "addSegment", id: "sPQ", a: "P", b: "Q" },
      { op: "addSegment", id: "sOQ", a: "O", b: "Q" },
      { op: "addLabel", pointId: "O", text: "O", ox: -16, oy: 16 },
      { op: "addLabel", pointId: "Q", text: "Q", ox: 14, oy: -12 },
      { op: "addLabel", pointId: "P", text: "P", ox: -12, oy: -16 },
    ],
    "g-collinear": [
      { op: "addPoint", id: "O", x: 120, y: 140, showDot: true },
      { op: "addPoint", id: "Q", x: 248, y: 44, showDot: true },
      { op: "addPoint", id: "P", x: 164.8, y: 66.4, showDot: true },
      { op: "addPoint", id: "I", x: 174.76, y: 79.68, showDot: true },
      { op: "addPoint", id: "J", x: 234.4, y: 159.2, showDot: true },
      { op: "addSegment", id: "sOP", a: "O", b: "P" },
      { op: "addSegment", id: "sPQ", a: "P", b: "Q" },
      { op: "addSegment", id: "sOQ", a: "O", b: "Q" },
      { op: "addSegment", id: "sPJ", a: "P", b: "J", stroke: "#64748b" },
      { op: "addLabel", pointId: "O", text: "O", ox: -16, oy: 16 },
      { op: "addLabel", pointId: "Q", text: "Q", ox: 14, oy: -12 },
      { op: "addLabel", pointId: "P", text: "P", ox: -12, oy: -16 },
      { op: "addLabel", pointId: "I", text: "I", ox: -15, oy: 4 },
      { op: "addLabel", pointId: "J", text: "J", ox: 14, oy: 14 },
    ],
    "g-coords": [
      { op: "addPoint", id: "O", x: 120, y: 140, showDot: true },
      { op: "addPoint", id: "Q", x: 248, y: 44, showDot: true },
      { op: "addPoint", id: "P", x: 164.8, y: 66.4, showDot: true },
      { op: "addPoint", id: "I", x: 174.76, y: 79.68, showDot: true },
      { op: "addPoint", id: "J", x: 234.4, y: 159.2, showDot: true },
      { op: "addCircle", id: "cirC", centerId: "J", throughId: "O" },
      { op: "addPoint", id: "X1b", x: 68, y: 140, hidden: true },
      { op: "addPoint", id: "X2b", x: 360, y: 140, hidden: true },
      { op: "addPoint", id: "Y1b", x: 120, y: 285, hidden: true },
      { op: "addPoint", id: "Y2b", x: 120, y: 28, hidden: true },
      { op: "addSegment", id: "sXAxis_bi", a: "X1b", b: "X2b", stroke: "#cbd5e1" },
      { op: "addSegment", id: "sYAxis_bi", a: "Y1b", b: "Y2b", stroke: "#cbd5e1" },
      { op: "addText", id: "txtC", x: 344, y: 84, text: "C", size: 16 },
    ],
  },
  stemSegments: [
    {
      text: {
        "zh-HK": "鈍角 $\\triangle OPQ$ 中，",
        en: "In obtuse $\\triangle OPQ$, ",
      },
      givenId: "g-triangle",
    },
    {
      text: {
        "zh-HK": "內心 $I$、外心 $J$ 與 $P$ 共線",
        en: "in-centre $I$, circumcentre $J$ and $P$ are collinear",
      },
      givenId: "g-collinear",
    },
    {
      text: { "zh-HK": "。(a) ", en: ". (a) " },
    },
    {
      text: {
        "zh-HK": "證明 $OP=PQ$",
        en: "Prove $OP=PQ$",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。(b) 設 ", en: ". (b) Set " },
    },
    {
      text: {
        "zh-HK": "$O(0,0)$、$Q(40,30)$、$P$ 的 $y$ 坐標為 $19$，圓 $C$ 過 $O,P,Q$",
        en: "$O(0,0)$, $Q(40,30)$, $y$-coord. of $P$ is $19$; circle $C$ passes through $O,P,Q$",
      },
      givenId: "g-coords",
    },
    {
      text: { "zh-HK": "：", en: ": " },
    },
    {
      text: {
        "zh-HK": "(i) 求 $C$ 的方程；(ii) 斜率 $\\frac{3}{4}$ 的切線 $L_1,L_2$ 截坐標軸於 $S,T$ 及 $U,V$，判斷梯形 $STUV$ 面積是否超過 $17\\,000$。",
        en: "(i) find eq. of $C$; (ii) tangents $L_1,L_2$ (slope $\\frac{3}{4}$) cut axes at $S,T$ and $U,V$; does area of trapezium $STUV$ exceed $17\\,000$?",
      },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-triangle": {
      id: "g-triangle",
      caption: {
        "zh-HK": "已知 △OPQ 為鈍角三角形",
        en: "Given obtuse-angled △OPQ",
      },
      polygons: [{ points: ["O", "P", "Q"], tone: "primary" }],
      segments: [
        { a: "O", b: "P", tone: "primary" },
        { a: "P", b: "Q", tone: "primary" },
        { a: "O", b: "Q", tone: "primary" },
      ],
    },
    "g-collinear": {
      id: "g-collinear",
      caption: {
        "zh-HK": "已知內心 I、外心 J 與頂點 P 共線",
        en: "Given in-centre I, circumcentre J and P are collinear",
      },
      segments: [{ a: "P", b: "J", tone: "primary" }],
      points: [
        { id: "P", tone: "primary" },
        { id: "I", tone: "primary" },
        { id: "J", tone: "primary" },
      ],
    },
    "g-coords": {
      id: "g-coords",
      caption: {
        "zh-HK": "已知 O(0,0)、Q(40,30)、P 的 y 坐標為 19，圓 C 過 O, P, Q",
        en: "Given O(0,0), Q(40,30), y-coordinate of P is 19; circle C passes through O, P, Q",
      },
      circles: [{ centerId: "J", tone: "primary" }],
      points: [
        { id: "O", tone: "primary", label: "(0, 0)", labelOffset: [-34, 54] },
        { id: "Q", tone: "primary", label: "(40, 30)", labelOffset: [74, -14] },
        { id: "P", tone: "secondary", label: "y = 19", labelOffset: [46, -40] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-op-pq",
    caption: {
      "zh-HK": "鎖定目標：(a) 證 OP = PQ；(b) 求圓 C 方程並判斷梯形 STUV 面積",
      en: "Target: (a) prove OP = PQ; (b) find circle C equation & check trapezium STUV area",
    },
    polygons: [{ points: ["O", "P", "Q"], tone: "target" }],
    segments: [
      { a: "O", b: "P", tone: "target" },
      { a: "P", b: "Q", tone: "target" },
    ],
  },
  targetLabel: {
    "zh-HK": "(a) 證 $OP=PQ$ ｜ (b) 圓方程與面積判斷",
    en: "(a) Prove $OP=PQ$ | (b) Circle eq. & area check",
  },
  partLabels: {
    setup: { "zh-HK": "① 讀題起圖", en: "① Build & Plan" },
    solve: { "zh-HK": "② 分部推演", en: "② Solve (a)–(b)" },
  },
  frames: [
    // ── Part 1: Blank Start -> Progressive Construction & Strategy ───────────
    {
      id: "b1-obtuse-tri",
      phase: "setup",
      partTag: "(a)",
      cropGroup: "part-a",
      subtitle: {
        "zh-HK": "先讀第 1 句：「$\\triangle OPQ$ 是鈍角三角形」。開頭未指定哪隻角為鈍角，先緊湊畫出一個鈍角在頂點 $P$、底邊為 $OQ$ 的示意三角形方便後續畫共線。",
        en: "Sentence 1: $\\triangle OPQ$ is obtuse-angled. Without knowing which angle is obtuse yet, sketch an obtuse triangle with $P$ at the top and base $OQ$ to prepare for collinearity.",
      },
      formula: {
        "zh-HK": "起圖①：畫出鈍角 $\\triangle OPQ$（底邊 $OQ$、頂點 $P$）",
        en: "Build ①: Sketch obtuse $\\triangle OPQ$ with top vertex $P$",
      },
      unlockBaseOps: [
        { op: "addPoint", id: "O", x: 120, y: 140, showDot: true },
        { op: "addPoint", id: "Q", x: 248, y: 44, showDot: true },
        { op: "addPoint", id: "P", x: 164.8, y: 66.4, showDot: true },
        { op: "addSegment", id: "sOP", a: "O", b: "P" },
        { op: "addSegment", id: "sPQ", a: "P", b: "Q" },
        { op: "addSegment", id: "sOQ", a: "O", b: "Q" },
        { op: "addLabel", pointId: "O", text: "O", ox: -16, oy: 16 },
        { op: "addLabel", pointId: "Q", text: "Q", ox: 14, oy: -12 },
        { op: "addLabel", pointId: "P", text: "P", ox: -12, oy: -16 },
      ],
      highlight: {
        id: "h-b1-obtuse-tri",
        caption: {
          "zh-HK": "先畫出鈍角 △OPQ（緊湊放大顯示）",
          en: "Sketch obtuse △OPQ (zoomed in compactly)",
        },
        polygons: [{ points: ["O", "P", "Q"], tone: "primary" }],
        segments: [
          { a: "O", b: "P", tone: "primary" },
          { a: "P", b: "Q", tone: "primary" },
          { a: "O", b: "Q", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "讀句起圖①：畫三角形", en: "Build ①: Sketch △OPQ" },
        tone: "primary",
      },
    },
    {
      id: "b2-collinear-ij",
      phase: "setup",
      partTag: "(a)",
      cropGroup: "part-a",
      subtitle: {
        "zh-HK": "第 2 句：「內心 $I$、外心 $J$ 與 $P$ 共線」。為什麼 $I$ 在三角形內、$J$ 卻畫在 $OQ$ 下方外面？因**鈍角三角形的外心必落在鈍角對邊外側**，連線 $PJ$ 會穿過 $I$ 與 $OQ$！",
        en: "Sentence 2: $P, I, J$ are collinear. Why is $I$ inside while $J$ sits **outside** below $OQ$? The circumcentre of an obtuse triangle always lies outside the side opposite the obtuse angle!",
      },
      formula: {
        "zh-HK": "起圖②：內心 $I$（內）與外心 $J$（外）同在直線 $PJ$ 上",
        en: "Build ②: Place in-centre $I$ inside and circumcentre $J$ outside on line $PJ$",
      },
      unlockBaseOps: [
        { op: "addPoint", id: "I", x: 174.76, y: 79.68, showDot: true },
        { op: "addPoint", id: "J", x: 234.4, y: 159.2, showDot: true },
        { op: "addSegment", id: "sPJ", a: "P", b: "J", stroke: "#64748b" },
        { op: "addLabel", pointId: "I", text: "I", ox: -15, oy: 4 },
        { op: "addLabel", pointId: "J", text: "J", ox: 14, oy: 14 },
      ],
      highlight: {
        id: "h-b2-collinear-ij",
        caption: {
          "zh-HK": "內心 I 在內、鈍角外心 J 在 OQ 外側，三點共線",
          en: "In-centre I inside, circumcentre J outside OQ, collinear with P",
        },
        segments: [{ a: "P", b: "J", tone: "secondary" }],
        points: [
          { id: "P", tone: "primary" },
          { id: "I", tone: "secondary" },
          { id: "J", tone: "target" },
        ],
      },
      callout: {
        custom: { "zh-HK": "讀句起圖②：標內外心", en: "Build ②: Mark I & J" },
        tone: "secondary",
      },
    },
    {
      id: "s1-a-checkpoint",
      phase: "setup",
      partTag: "(a)",
      cropGroup: "part-a",
      subtitle: {
        "zh-HK": "(a) 目標證 $OP = PQ$：連外接圓半徑 $JO, JQ$ 構成對稱三角形 $\\triangle JOP$ 與 $\\triangle JQP$！想一想共線條件中 $I$ 在直線 $PJ$ 上帶來哪個關鍵性質？",
        en: "Goal (a): prove $OP = PQ$. Join circumradii $JO, JQ$ to frame $\\triangle JOP$ and $\\triangle JQP$! What does in-centre $I$ lying on $PJ$ tell us at vertex $P$?",
      },
      unlockAuxOps: [
        { op: "addSegment", id: "sJO", a: "J", b: "O", style: "dashed", stroke: "#059669" },
        { op: "addSegment", id: "sJQ", a: "J", b: "Q", style: "dashed", stroke: "#059669" },
      ],
      highlight: {
        id: "h-s1-a-checkpoint",
        caption: {
          "zh-HK": "連外心半徑 JO, JQ，檢查共線直線 PJ 與 ∠OPQ 的關係",
          en: "Join circumradii JO, JQ and examine PJ at ∠OPQ",
        },
        segments: [
          { a: "J", b: "O", tone: "auxiliary", dashed: true },
          { a: "J", b: "Q", tone: "auxiliary", dashed: true },
          { a: "P", b: "J", tone: "secondary" },
        ],
        angles: [
          { vertex: "P", arm1: "O", arm2: "J", tone: "secondary", radius: 26 },
          { vertex: "P", arm1: "J", arm2: "Q", tone: "secondary", radius: 26 },
        ],
        points: [
          { id: "I", tone: "secondary" },
          { id: "J", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "連半徑＋內心思考", en: "Radii + In-centre Check" },
        tone: "auxiliary",
      },
      checkpoint: {
        id: "cp-2016-q20-build-incentre",
        prompt: {
          "zh-HK": "因 $I$ 是內心且 $P, I, J$ 共線，直線 $PJ$ 在頂點 $P$ 處有甚麼性質？",
          en: "Since $I$ is the in-centre on $PJ$, what property does $PJ$ have at $P$?",
        },
        options: [
          {
            id: "opt-perp-op",
            label: { "zh-HK": "$PJ$ 垂直於邊 $OP$", en: "$PJ$ is perpendicular to $OP$" },
            correct: false,
            hint: {
              "zh-HK": "內心是三條角平分線交點，並非鄰邊的垂線。",
              en: "The in-centre lies on the angle bisectors, not perpendicular to $OP$.",
            },
          },
          {
            id: "opt-bisect-perimeter",
            label: { "zh-HK": "$PJ$ 平分 $\\triangle OPQ$ 周界", en: "$PJ$ bisects the perimeter" },
            correct: false,
            hint: {
              "zh-HK": "內心定義的是平分內角，不是直接平分周界。",
              en: "In-centre defines angle bisectors, not perimeter bisectors.",
            },
          },
          {
            id: "opt-bisect-opq",
            label: {
              "zh-HK": "$PJ$ 平分 $\\angle OPQ$，即 $\\angle OPJ = \\angle QPJ$",
              en: "$PJ$ bisects $\\angle OPQ$, so $\\angle OPJ = \\angle QPJ$",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！頂點連內心必為角平分線，配外心半徑 $JO=JP=JQ$ 立得全等！",
              en: "Correct! $PJ$ bisects $\\angle OPQ$, setting up congruence with $JO=JP=JQ$!",
            },
          },
        ],
      },
      persistOverlay: {
        segments: [
          { a: "J", b: "O", tone: "auxiliary", dashed: true },
          { a: "J", b: "Q", tone: "auxiliary", dashed: true },
        ],
      },
    },

    // ── Part 2: Solve (a) in Compact Zoom, (b)(i) in Circle Zoom, (b)(ii) Full ─
    {
      id: "f1-angle-bisector",
      phase: "solve",
      partTag: "(a)",
      cropGroup: "part-a",
      subtitle: {
        "zh-HK": "第 1 步：因 $I$ 為內心且 $P, I, J$ 共線，$PJ$ 平分 $\\angle OPQ$，設 $\\angle OPJ = \\angle QPJ = \\theta$！",
        en: "Step 1: Since $I$ is the in-centre and $P, I, J$ are collinear, $PJ$ bisects $\\angle OPQ$; let $\\angle OPJ = \\angle QPJ = \\theta$!",
      },
      formula: {
        "zh-HK": "$\\angle OPJ = \\angle QPJ = \\theta$",
        en: "$\\angle OPJ = \\angle QPJ = \\theta$",
      },
      highlight: {
        id: "h-f1-angle-bisector",
        caption: {
          "zh-HK": "內心與 P、J 共線得 ∠OPJ = ∠QPJ = θ",
          en: "Collinear in-centre gives ∠OPJ = ∠QPJ = θ",
        },
        segments: [
          { a: "O", b: "P", tone: "primary" },
          { a: "P", b: "Q", tone: "primary" },
          { a: "P", b: "J", tone: "derived" },
        ],
        angles: [
          { vertex: "P", arm1: "O", arm2: "J", tone: "derived", radius: 26, label: "θ", labelOffset: [-6, 4] },
          { vertex: "P", arm1: "J", arm2: "Q", tone: "derived", radius: 26, label: "θ", labelOffset: [8, 2] },
        ],
        points: [
          { id: "I", tone: "primary" },
          { id: "J", tone: "primary" },
        ],
      },
      callout: {
        theorem: { zh: "角平分線", en: "angle bisector" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "P", arm1: "O", arm2: "J", tone: "derived", radius: 26, label: "θ", labelOffset: [-6, 4] },
          { vertex: "P", arm1: "J", arm2: "Q", tone: "derived", radius: 26, label: "θ", labelOffset: [8, 2] },
        ],
      },
    },
    {
      id: "f2-isos-base-angles",
      phase: "solve",
      partTag: "(a)",
      cropGroup: "part-a",
      subtitle: {
        "zh-HK": "第 2 步：$J$ 是外心故 $JO = JP = JQ$（等外接圓半徑），由等腰三角形底角得 $\\angle JOP = \\angle JQP = \\theta$，夾角 $\\angle OJP = \\angle QJP = 180^{\\circ} - 2\\theta$！",
        en: "Step 2: Circumradii give $JO = JP = JQ$, so base angles $\\angle JOP = \\angle JQP = \\theta$, and the angle sum gives $\\angle OJP = \\angle QJP = 180^{\\circ} - 2\\theta$!",
      },
      formula: {
        "zh-HK": "$\\angle JOP = \\angle JQP = \\theta \\implies \\angle OJP = \\angle QJP = 180^{\\circ} - 2\\theta$",
        en: "$\\angle JOP = \\angle JQP = \\theta \\implies \\angle OJP = \\angle QJP = 180^{\\circ} - 2\\theta$",
      },
      highlight: {
        id: "h-f2-isos-base-angles",
        caption: {
          "zh-HK": "等腰 △JOP 與 △JQP 底角均為 θ，夾角 ∠OJP = ∠QJP",
          en: "Isosceles △JOP and △JQP have base angles θ, so ∠OJP = ∠QJP",
        },
        segments: [
          { a: "J", b: "O", tone: "primary", tickCount: 1, tickPos: 0.45 },
          { a: "J", b: "P", tone: "primary", tickCount: 1, tickPos: 0.65 },
          { a: "J", b: "Q", tone: "primary", tickCount: 1, tickPos: 0.55 },
          { a: "O", b: "P", tone: "secondary" },
          { a: "P", b: "Q", tone: "secondary" },
        ],
        angles: [
          { vertex: "O", arm1: "J", arm2: "P", tone: "derived", radius: 24, label: "θ", labelOffset: [4, -2] },
          { vertex: "Q", arm1: "J", arm2: "P", tone: "derived", radius: 24, label: "θ", labelOffset: [-4, 6] },
          { vertex: "J", arm1: "O", arm2: "P", tone: "derived", radius: 30, doubleArc: true },
          { vertex: "J", arm1: "P", arm2: "Q", tone: "derived", radius: 30, doubleArc: true },
        ],
      },
      callout: {
        theorem: { zh: "等腰三角形底角", en: "base ∠s, isos. △" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "O", arm1: "J", arm2: "P", tone: "derived", radius: 24, label: "θ", labelOffset: [4, -2] },
          { vertex: "Q", arm1: "J", arm2: "P", tone: "derived", radius: 24, label: "θ", labelOffset: [-4, 6] },
          { vertex: "J", arm1: "O", arm2: "P", tone: "derived", radius: 30, doubleArc: true },
          { vertex: "J", arm1: "P", arm2: "Q", tone: "derived", radius: 30, doubleArc: true },
        ],
      },
    },
    {
      id: "f3-congruent-sas",
      phase: "solve",
      partTag: "(a)",
      cropGroup: "part-a",
      subtitle: {
        "zh-HK": "第 3 步（完成 (a)）：在 $\\triangle JOP$ 與 $\\triangle JQP$ 中，$JO = JQ$、$\\angle OJP = \\angle QJP$、$JP$ 公共邊，由 SAS 得 $\\triangle JOP \\cong \\triangle JQP$，故 $OP = PQ$！",
        en: "Step 3 (Part (a) done): In $\\triangle JOP$ and $\\triangle JQP$, $JO = JQ$, $\\angle OJP = \\angle QJP$, and $JP$ is common; by SAS, $\\triangle JOP \\cong \\triangle JQP$, hence $OP = PQ$!",
      },
      formula: {
        "zh-HK": "$\\triangle JOP \\cong \\triangle JQP\\;(\\mathrm{SAS}) \\implies OP = PQ$",
        en: "$\\triangle JOP \\cong \\triangle JQP\\;(\\mathrm{SAS}) \\implies OP = PQ$",
      },
      highlight: {
        id: "h-f3-congruent-sas",
        caption: {
          "zh-HK": "由 SAS 得 △JOP ≅ △JQP，證出 OP = PQ",
          en: "By SAS, △JOP ≅ △JQP, proving OP = PQ",
        },
        polygons: [
          { points: ["J", "O", "P"], tone: "derived" },
          { points: ["J", "Q", "P"], tone: "secondary" },
        ],
        segments: [
          { a: "J", b: "O", tone: "primary", tickCount: 1, tickPos: 0.45 },
          { a: "J", b: "Q", tone: "primary", tickCount: 1, tickPos: 0.55 },
          { a: "J", b: "P", tone: "primary", tickCount: 1, tickPos: 0.65 },
          { a: "O", b: "P", tone: "target", tickCount: 2, tickPos: 0.5 },
          { a: "P", b: "Q", tone: "target", tickCount: 2, tickPos: 0.5 },
        ],
        angles: [
          { vertex: "J", arm1: "O", arm2: "P", tone: "primary", radius: 30, doubleArc: true },
          { vertex: "J", arm1: "P", arm2: "Q", tone: "primary", radius: 30, doubleArc: true },
        ],
      },
      callout: {
        theorem: { zh: "全等三角形", en: "SAS" },
        tone: "target",
      },
    },
    {
      id: "b3-add-coords-circle",
      phase: "solve",
      partTag: "(b)(i)",
      cropGroup: "part-bi",
      subtitle: {
        "zh-HK": "第 4 步（進入 (b) 疊圖）：引入直角坐標系，$O(0,0)$ 在原點、$Q(40,30)$ 在第一象限，並畫出過 $O, P, Q$ 的外接圓 $C$（圓心正是 $J$，落在第四象限）。",
        en: "Step 4 (Build (b)): introduce axes with $O(0,0)$, $Q(40,30)$ in Q1, and draw circumcircle $C$ through $O, P, Q$ (its centre is $J$ in Q4).",
      },
      formula: {
        "zh-HK": "疊圖③：加上坐標軸與過 $O, P, Q$ 的圓 $C$",
        en: "Build ③: Add axes and circle $C$ through $O, P, Q$",
      },
      unlockBaseOps: [
        { op: "addCircle", id: "cirC", centerId: "J", throughId: "O" },
        { op: "addPoint", id: "X1b", x: 68, y: 140, hidden: true },
        { op: "addPoint", id: "X2b", x: 360, y: 140, hidden: true },
        { op: "addPoint", id: "Y1b", x: 120, y: 285, hidden: true },
        { op: "addPoint", id: "Y2b", x: 120, y: 28, hidden: true },
        { op: "addSegment", id: "sXAxis_bi", a: "X1b", b: "X2b", stroke: "#94a3b8" },
        { op: "addSegment", id: "sYAxis_bi", a: "Y1b", b: "Y2b", stroke: "#94a3b8" },
        { op: "addText", id: "txtY", x: 104, y: 36, text: "y", size: 15 },
        { op: "addText", id: "txtC", x: 344, y: 84, text: "C", size: 16 },
      ],
      highlight: {
        id: "h-b3-add-coords-circle",
        caption: {
          "zh-HK": "引入坐標軸並畫出過 O, P, Q 的外接圓 C",
          en: "Add coordinate axes and circle C passing through O, P, Q",
        },
        circles: [{ centerId: "J", tone: "primary" }],
        points: [
          { id: "O", tone: "primary", label: "(0, 0)", labelOffset: [-34, 54] },
          { id: "Q", tone: "primary", label: "(40, 30)", labelOffset: [74, -14] },
          { id: "P", tone: "secondary", label: "y = 19", labelOffset: [46, -40] },
        ],
      },
      suppressPersistent: SUPPRESS_PART_A_ANGLES,
      callout: {
        custom: { "zh-HK": "讀題疊圖 · (b)", en: "Build (b) Coords & Circle" },
        tone: "primary",
      },
    },
    {
      id: "f4-perp-bisector-p",
      phase: "solve",
      partTag: "(b)(i)",
      cropGroup: "part-bi",
      subtitle: {
        "zh-HK": "第 5 步（求 (b)(i)）：由 (a) $OP = PQ$，點 $P$ 必在 $OQ$ 垂直平分線上。$OQ$ 中點 $M(20,15)$、斜率 $\\frac{3}{4}$，垂分線為 $4x + 3y = 125$；代 $y = 19$ 得 $P(17, 19)$！",
        en: "Step 5 (Part (b)(i)): since $OP = PQ$, $P$ lies on the perpendicular bisector of $OQ$ ($4x + 3y = 125$ through mid-point $M(20,15)$); $y = 19$ gives $P(17, 19)$!",
      },
      formula: {
        "zh-HK": "$4x + 3y = 125,\\; y = 19 \\implies 4x = 68 \\implies P(17,\\,19)$",
        en: "$4x + 3y = 125,\\; y = 19 \\implies 4x = 68 \\implies P(17,\\,19)$",
      },
      unlockAuxOps: [
        { op: "addPoint", id: "M", x: 184, y: 92, showDot: true },
        { op: "addLabel", pointId: "M", text: "M", ox: 15, oy: 12 },
      ],
      highlight: {
        id: "h-f4-perp-bisector-p",
        caption: {
          "zh-HK": "OQ 垂直平分線 4x + 3y = 125 過 P，代 y = 19 得 P(17, 19)",
          en: "Perpendicular bisector 4x + 3y = 125 of OQ gives P(17, 19) when y = 19",
        },
        segments: [
          { a: "O", b: "Q", tone: "primary" },
          { a: "P", b: "J", tone: "derived" },
        ],
        angles: [
          { vertex: "M", arm1: "O", arm2: "P", tone: "derived", rightAngle: true, radius: 13 },
        ],
        points: [
          { id: "O", tone: "primary", label: "(0, 0)", labelOffset: [-34, 54] },
          { id: "Q", tone: "primary", label: "(40, 30)", labelOffset: [74, -14] },
          { id: "M", tone: "secondary", label: "(20, 15)", labelOffset: [78, 22] },
          { id: "P", tone: "derived", label: "(17, 19)", labelOffset: [46, -40] },
        ],
      },
      suppressPersistent: SUPPRESS_PART_A_ANGLES,
      callout: {
        theorem: { zh: "垂直平分線性質", en: "⊥ bisector property" },
        tone: "derived",
      },
    },
    {
      id: "f5-circle-equation",
      phase: "solve",
      partTag: "(b)(i)",
      cropGroup: "part-bi",
      subtitle: {
        "zh-HK": "第 6 步：外心 $J(h,k)$ 同在垂分線 $4h + 3k = 125$ 上，又滿足 $JO^2 = JP^2$（$17h + 19k = 325$），解得 $J(56,-33)$、$R = 65$，寫出圓 $C$ 方程！",
        en: "Step 6: Circumcentre $J(h,k)$ lies on $4h + 3k = 125$ and satisfies $JO^2 = JP^2$ ($17h + 19k = 325$); solving gives $J(56,-33)$ and $R = 65$, yielding circle $C$!",
      },
      formula: {
        "zh-HK": "$(x-56)^2+(y+33)^2=65^2 \\iff x^2+y^2-112x+66y=0$",
        en: "$(x-56)^2+(y+33)^2=65^2 \\iff x^2+y^2-112x+66y=0$",
      },
      highlight: {
        id: "h-f5-circle-equation",
        caption: {
          "zh-HK": "解得外心 J(56, −33) 與半徑 R = 65，寫出圓 C 方程",
          en: "Solve centre J(56, −33) and radius R = 65 for circle C",
        },
        circles: [{ centerId: "J", tone: "target" }],
        segments: [
          { a: "J", b: "O", tone: "derived", tickCount: 1, tickPos: 0.45, label: "R = 65", labelOffset: [-8, 22] },
          { a: "J", b: "P", tone: "derived", tickCount: 1, tickPos: 0.65 },
          { a: "J", b: "Q", tone: "derived", tickCount: 1, tickPos: 0.55 },
        ],
        points: [
          { id: "J", tone: "target", label: "(56, −33)", labelOffset: [86, 20] },
          { id: "O", tone: "primary" },
          { id: "P", tone: "primary" },
          { id: "Q", tone: "primary" },
        ],
      },
      suppressPersistent: SUPPRESS_PART_A_ANGLES,
      callout: {
        custom: { "zh-HK": "圓心半徑寫方程", en: "Circle Equation" },
        tone: "target",
      },
    },
    {
      id: "b4-add-tangents-stuv",
      phase: "solve",
      partTag: "(b)(ii)",
      cropGroup: "part-bii",
      subtitle: {
        "zh-HK": "第 7 步（(b)(ii) 拉遠展開）：固定斜率 $\\frac{3}{4}$ 的切線對圓 $C$ 必有**平行的兩條**！因 $L_1$ 的 $y$ 截距大於 $L_2$，**上方必為 $L_1$（截 $S,T$）、下方必為 $L_2$（截 $U,V$）**，與坐標軸圍成梯形 $STUV$。",
        en: "Step 7 (Expand for (b)(ii)): there are **two parallel tangents** of slope $\\frac{3}{4}$! Since $L_1$ has the larger $y$-intercept, **upper-left is $L_1$ ($S, T$) and lower-right is $L_2$ ($U, V$)**, forming trapezium $STUV$.",
      },
      formula: {
        "zh-HK": "疊圖④：展開坐標軸，分出上方切線 $L_1$ 與下方切線 $L_2$",
        en: "Expand ④: Extend axes and distinguish upper $L_1$ vs lower $L_2$",
      },
      unlockBaseOps: [
        { op: "addPoint", id: "X1", x: 48, y: 140, hidden: true },
        { op: "addPoint", id: "X2", x: 468, y: 140, hidden: true },
        { op: "addPoint", id: "Y1", x: 120, y: 404, hidden: true },
        { op: "addSegment", id: "sXAxis_l", a: "X1", b: "X1b", stroke: "#94a3b8" },
        { op: "addSegment", id: "sXAxis_r", a: "X2b", b: "X2", stroke: "#94a3b8" },
        { op: "addSegment", id: "sYAxis_b", a: "Y1b", b: "Y1", stroke: "#94a3b8" },
        { op: "addText", id: "txtX", x: 466, y: 158, text: "x", size: 15 },
        { op: "addPoint", id: "S", x: 66.67, y: 140, showDot: true },
        { op: "addPoint", id: "T", x: 120, y: 100, showDot: true },
        { op: "addPoint", id: "U", x: 453.33, y: 140, showDot: true },
        { op: "addPoint", id: "V", x: 120, y: 390, showDot: true },
        { op: "addPoint", id: "K", x: 304, y: 252, showDot: true },
        { op: "addPoint", id: "L1E", x: 196.8, y: 42.4, hidden: true },
        { op: "addSegment", id: "sL1", a: "S", b: "L1E", stroke: "#2563eb" },
        { op: "addSegment", id: "sL2", a: "V", b: "U", stroke: "#2563eb" },
        { op: "addLabel", pointId: "S", text: "S", ox: -14, oy: -14 },
        { op: "addLabel", pointId: "T", text: "T", ox: -16, oy: -12 },
        { op: "addLabel", pointId: "U", text: "U", ox: 12, oy: -14 },
        { op: "addLabel", pointId: "V", text: "V", ox: -18, oy: 10 },
        { op: "addText", id: "txtL1", x: 184, y: 34, text: "L₁", size: 15 },
        { op: "addText", id: "txtL2", x: 386, y: 218, text: "L₂", size: 15 },
      ],
      highlight: {
        id: "h-b4-add-tangents-stuv",
        caption: {
          "zh-HK": "平行切線 L₁（高截距）在上、L₂（低截距）在下，交坐標軸於 S, T, U, V",
          en: "Parallel tangents: higher L₁ above and lower L₂ below, cutting axes at S, T, U, V",
        },
        circles: [{ centerId: "J", tone: "primary" }],
        segments: [
          { a: "S", b: "L1E", tone: "secondary", parallelCount: 1, parallelPos: 0.72 },
          { a: "V", b: "U", tone: "primary", parallelCount: 1, parallelPos: 0.76 },
        ],
        points: [
          { id: "S", tone: "secondary" },
          { id: "T", tone: "secondary" },
          { id: "U", tone: "primary" },
          { id: "V", tone: "primary" },
        ],
      },
      suppressPersistent: SUPPRESS_PART_A_ANGLES,
      callout: {
        custom: { "zh-HK": "讀題疊圖 · 雙切線", en: "Build (b)(ii): Tangents" },
        tone: "primary",
      },
    },
    {
      id: "f6-tangent-equations",
      phase: "solve",
      partTag: "(b)(ii)",
      cropGroup: "part-bii",
      subtitle: {
        "zh-HK": "第 8 步：設切線為 $y = \\frac{3}{4}x + c$，代入圓 $C$ 方程整理成 $25x^2 + (24c - 1000)x + 16c^2 + 1056c = 0$，由相切令判別式 $\\Delta = 0$ 解得 $c = \\frac{25}{4}$ 或 $-\\frac{625}{4}$！",
        en: "Step 8: Substitute $y = \\frac{3}{4}x + c$ into $C$ to get $25x^2 + (24c - 1000)x + 16c^2 + 1056c = 0$; setting $\\Delta = 0$ gives $c = \\frac{25}{4}$ or $-\\frac{625}{4}$!",
      },
      formula: {
        "zh-HK": "$\\Delta = (24c-1000)^2 - 100(16c^2+1056c) = 0$\n$\\implies (4c-25)(4c+625) = 0 \\implies c_1 = \\frac{25}{4},\\; c_2 = -\\frac{625}{4}$",
        en: "$\\Delta = (24c-1000)^2 - 100(16c^2+1056c) = 0$\n$\\implies (4c-25)(4c+625) = 0 \\implies c_1 = \\frac{25}{4},\\; c_2 = -\\frac{625}{4}$",
      },
      highlight: {
        id: "h-f6-tangent-equations",
        caption: {
          "zh-HK": "聯立 y = ¾x + c 與圓 C 並令判別式 Δ = 0，定出兩條切線截距",
          en: "Substitute y = ¾x + c into C and set Δ = 0 for c₁ and c₂",
        },
        circles: [{ centerId: "J", tone: "primary" }],
        segments: [
          { a: "S", b: "L1E", tone: "derived", parallelCount: 1, parallelPos: 0.72 },
          { a: "V", b: "U", tone: "derived", parallelCount: 1, parallelPos: 0.76 },
        ],
        points: [
          { id: "T", tone: "derived", label: "c₁ = 25/4", labelOffset: [-48, -14] },
          { id: "V", tone: "derived", label: "c₂ = −625/4", labelOffset: [58, 12] },
        ],
      },
      suppressPersistent: SUPPRESS_PART_A_ANGLES,
      callout: {
        custom: { "zh-HK": "聯立方程判別式 Δ = 0", en: "Simultaneous eq. + Δ = 0" },
        tone: "derived",
      },
    },
    {
      id: "f7-diagonals-su-tv",
      phase: "solve",
      partTag: "(b)(ii)",
      cropGroup: "part-bii",
      subtitle: {
        "zh-HK": "第 9 步：求坐標軸截點得 $S(-\\frac{25}{3},0),\\, T(0,\\frac{25}{4})$ 及 $U(\\frac{625}{3},0),\\, V(0,-\\frac{625}{4})$，兩條正交對角線為 $SU = \\frac{650}{3}$ 及 $TV = \\frac{325}{2}$！",
        en: "Step 9: Axis intercepts are $S(-\\frac{25}{3},0)$, $T(0,\\frac{25}{4})$, $U(\\frac{625}{3},0)$, $V(0,-\\frac{625}{4})$, giving perpendicular diagonals $SU = \\frac{650}{3}$ and $TV = \\frac{325}{2}$!",
      },
      formula: {
        "zh-HK": "$SU = \\frac{625}{3}-\\left(-\\frac{25}{3}\\right)=\\frac{650}{3},\\quad TV = \\frac{25}{4}-\\left(-\\frac{625}{4}\\right)=\\frac{325}{2}$",
        en: "$SU = \\frac{625}{3}-\\left(-\\frac{25}{3}\\right)=\\frac{650}{3},\\quad TV = \\frac{25}{4}-\\left(-\\frac{625}{4}\\right)=\\frac{325}{2}$",
      },
      unlockAuxOps: [
        { op: "addSegment", id: "sTU", a: "T", b: "U", style: "dashed", stroke: "#059669" },
        { op: "addSegment", id: "sSV", a: "S", b: "V", style: "dashed", stroke: "#059669" },
      ],
      highlight: {
        id: "h-f7-diagonals-su-tv",
        caption: {
          "zh-HK": "兩條坐標軸正交對角線 SU = 650/3 與 TV = 325/2",
          en: "Perpendicular diagonals SU = 650/3 and TV = 325/2 along the axes",
        },
        polygons: [{ points: ["S", "T", "U", "V"], tone: "secondary", fillHidden: true, dashed: true }],
        segments: [
          { a: "S", b: "U", tone: "derived", label: "SU = 650/3", labelOffset: [96, -20] },
          { a: "T", b: "V", tone: "derived", label: "TV = 325/2", labelOffset: [-58, 72] },
        ],
        angles: [
          { vertex: "O", arm1: "U", arm2: "V", tone: "primary", rightAngle: true, radius: 14 },
        ],
        points: [
          { id: "S", tone: "primary" },
          { id: "T", tone: "primary" },
          { id: "U", tone: "primary" },
          { id: "V", tone: "primary" },
        ],
      },
      suppressPersistent: SUPPRESS_PART_A_ANGLES,
      callout: {
        custom: { "zh-HK": "正交對角線長", en: "Perpendicular Diagonals" },
        tone: "derived",
      },
    },
    {
      id: "f8-area-verdict",
      phase: "solve",
      partTag: "(b)(ii)",
      cropGroup: "part-bii",
      subtitle: {
        "zh-HK": "第 10 步：因 $SU \\perp TV$，梯形 $STUV$ 面積為 $\\frac{1}{2} \\times SU \\times TV = \\frac{105625}{6} \\approx 17\\,604.2 > 17\\,000$，因此該聲稱正確！",
        en: "Step 10: Since $SU \\perp TV$, $\\mathrm{Area}(STUV) = \\frac{1}{2} \\times SU \\times TV = \\frac{105625}{6} \\approx 17\\,604.2 > 17\\,000$, so the claim is correct!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(STUV) = \\frac{1}{2}\\times\\frac{650}{3}\\times\\frac{325}{2} = \\frac{105625}{6} \\approx 17\\,604.2 > 17\\,000$",
        en: "$\\mathrm{Area}(STUV) = \\frac{1}{2}\\times\\frac{650}{3}\\times\\frac{325}{2} = \\frac{105625}{6} \\approx 17\\,604.2 > 17\\,000$",
      },
      highlight: {
        id: "h-f8-area-verdict",
        caption: {
          "zh-HK": "梯形 STUV 面積 ≈ 17 604 > 17 000，該聲稱正確",
          en: "Area of trapezium STUV ≈ 17 604 > 17 000, so the claim is correct",
        },
        polygons: [
          {
            points: ["S", "T", "U", "V"],
            tone: "target",
            label: { "zh-HK": "面積 ≈ 17 604 > 17 000", en: "Area ≈ 17 604 > 17 000" },
            labelOffset: [42, 48],
          },
        ],
        segments: [
          { a: "S", b: "T", tone: "target", parallelCount: 1, parallelPos: 0.5 },
          { a: "V", b: "U", tone: "target", parallelCount: 1, parallelPos: 0.65 },
          { a: "T", b: "U", tone: "target" },
          { a: "S", b: "V", tone: "target" },
          { a: "S", b: "U", tone: "primary" },
          { a: "T", b: "V", tone: "primary" },
        ],
        angles: [
          { vertex: "O", arm1: "U", arm2: "V", tone: "primary", rightAngle: true, radius: 14 },
        ],
      },
      suppressPersistent: SUPPRESS_PART_A_ANGLES,
      callout: {
        custom: { "zh-HK": "該聲稱正確", en: "Claim is Correct" },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "逐句起圖", en: "Stepwise Sketch" },
      text: {
        "zh-HK": "(a) 先緊湊放大畫鈍角 $\\triangle OPQ$ 與內心 $I$（內）、外心 $J$（外）；進 (b) 加外接圓 $C$ 與坐標；(b)(ii) 再拉遠分出高截距 $L_1$ 與低截距 $L_2$。",
        en: "(a) Zoom compactly on obtuse $\\triangle OPQ$, inside $I$, and outside $J$; (b) add circle $C$ and axes; (b)(ii) zoom out for upper tangent $L_1$ and lower $L_2$.",
      },
    },
    {
      badge: { zh: "判別＋對角線", en: "Δ=0 + Diagonals" },
      text: {
        "zh-HK": "由 $OP = PQ$ 求出 $P, J, R$ 後，代入 $y = \\frac{3}{4}x + c$ 令 $\\Delta = 0$ 定出兩切線截點，用正交對角線 $\\frac{1}{2}SU\\cdot TV$ 秒算面積。",
        en: "After $P, J, R$ from $OP=PQ$, substitute $y=\\frac{3}{4}x+c$ with $\\Delta=0$ for intercepts and compute $\\frac{1}{2}SU\\cdot TV$.",
      },
    },
  ],
  finalAnswers: [
    {
      part: "(a)",
      text: {
        "zh-HK": "$OP = PQ$（$\\triangle JOP \\cong \\triangle JQP$）",
        en: "$OP = PQ$ ($\\triangle JOP \\cong \\triangle JQP$)",
      },
    },
    {
      part: "(b)(i)",
      text: {
        "zh-HK": "$x^2 + y^2 - 112x + 66y = 0$",
        en: "$x^2 + y^2 - 112x + 66y = 0$",
      },
    },
    {
      part: "(b)(ii)",
      text: {
        "zh-HK": "正確；面積 $\\approx 17\\,604 > 17\\,000$",
        en: "Correct; area $\\approx 17\\,604 > 17\\,000$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "鈍角三角形的外心必定在「鈍角所對邊外側」，看懂這個幾何位置就不難理解為何 $P, I, J$ 共線會穿過 $OQ$；之後進 (b) 再疊圓與坐標、進 (b)(ii) 再展開雙平行切線，整張圖由簡入繁毫不混亂！",
    en: "An obtuse triangle's circumcentre always sits outside the side opposite the obtuse angle—explaining why $P, I, J$ crosses $OQ$. Building the circle in (b) and expanding to $L_1, L_2$ in (b)(ii) keeps every stage clean!",
  },
};
