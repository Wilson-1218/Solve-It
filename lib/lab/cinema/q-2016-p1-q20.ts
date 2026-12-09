import type { LabPrototype } from "../types.ts";

const SUPPRESS_PART_A_ANGLES = [
  { kind: "angle" as const, vertex: "P", arm1: "O", arm2: "J" },
  { kind: "angle" as const, vertex: "P", arm1: "J", arm2: "Q" },
  { kind: "angle" as const, vertex: "O", arm1: "J", arm2: "P" },
  { kind: "angle" as const, vertex: "Q", arm1: "J", arm2: "P" },
  { kind: "angle" as const, vertex: "J", arm1: "O", arm2: "P" },
  { kind: "angle" as const, vertex: "J", arm1: "P", arm2: "Q" },
];

export const Q_2016_P1_Q20: LabPrototype = {
  id: "dse-2016-p1-q20",
  questionId: "dse-2016-p1-q20",
  wave: 12,
  topicIds: ["cp-11", "cp-13"],
  strategy: "backward",
  badge: {
    "zh-HK": "坐標圓形 · 分部精解",
    en: "Coord. Circle · Step-by-Step",
  },
  title: {
    "zh-HK": "2016 P1 Q20 · 坐標圓與切線 · 三角形四心與梯形面積",
    en: "2016 P1 Q20 · Circle & Tangents · Triangle Centres & Trapezium",
  },
  topicTag: {
    "zh-HK": "cp-11 / cp-13 圓的性質與方程",
    en: "cp-11 / cp-13 Circle Properties & Equations",
  },
  // Geometrically exact schematic coordinates (origin O at (120, 140), math y-up -> SVG y-down):
  // O=(0,0), Q=(128,96) [slope 3/4], M=(64,48), P=(44.8,73.6) [OP=PQ, ∠OPQ=136.4° obtuse],
  // I=(54.76,60.32) [exact in-centre on PM], J=(114.4,-19.2) [exact circumcentre, R=116, JO=JP=JQ=116].
  // Parallel tangents L1 (at P: S(-53.33,0), T(0,40)) and L2 (at K(184,-112): U(333.33,0), V(0,-250)) unlock in (b)(ii).
  customBaseOps: [
    { op: "addPoint", id: "O", x: 120, y: 140, showDot: true },
    { op: "addPoint", id: "Q", x: 248, y: 44, showDot: true },
    { op: "addPoint", id: "P", x: 164.8, y: 66.4, showDot: true },
    { op: "addPoint", id: "I", x: 174.76, y: 79.68, showDot: true },
    { op: "addPoint", id: "J", x: 234.4, y: 159.2, showDot: true },
    { op: "addCircle", id: "cirC", centerId: "J", throughId: "O" },
    { op: "addSegment", id: "sOP", a: "O", b: "P" },
    { op: "addSegment", id: "sPQ", a: "P", b: "Q" },
    { op: "addSegment", id: "sOQ", a: "O", b: "Q" },
    { op: "addSegment", id: "sPJ", a: "P", b: "J", stroke: "#64748b" },
    { op: "addLabel", pointId: "O", text: "O", ox: -16, oy: 16 },
    { op: "addLabel", pointId: "Q", text: "Q", ox: 14, oy: -12 },
    { op: "addLabel", pointId: "P", text: "P", ox: -12, oy: -16 },
    { op: "addLabel", pointId: "I", text: "I", ox: -15, oy: 4 },
    { op: "addLabel", pointId: "J", text: "J", ox: 14, oy: 14 },
    { op: "addText", id: "txtC", x: 344, y: 84, text: "C", size: 16 },
  ],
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
      circles: [{ centerId: "J", tone: "secondary" }],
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
    setup: { "zh-HK": "① 讀圖佈局", en: "① Map Strategy" },
    solve: { "zh-HK": "② 分部推演", en: "② Solve Parts (a)–(b)" },
  },
  frames: [
    // ── Part 1: Strategy Setup (ZERO derived tone, ZERO computed numbers) ────
    {
      id: "s1-join-circumradii",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "目標 (a) 證明 $OP = PQ$。既然 $J$ 是外心且 $P, I, J$ 共線，先連外接圓半徑 $JO, JQ$，把目標放進 $\\triangle JOP$ 與 $\\triangle JQP$！",
        en: "Goal (a): prove $OP = PQ$. Since $J$ is the circumcentre and $P, I, J$ are collinear, join circumradii $JO, JQ$ to frame $\\triangle JOP$ and $\\triangle JQP$!",
      },
      formula: {
        "zh-HK": "部署：證 $\\triangle JOP \\cong \\triangle JQP \\implies OP = PQ$，再解 (b) 坐標圓與切線梯形",
        en: "Plan: prove $\\triangle JOP \\cong \\triangle JQP \\implies OP = PQ$, then solve (b)",
      },
      unlockAuxOps: [
        { op: "addSegment", id: "sJO", a: "J", b: "O", style: "dashed", stroke: "#059669" },
        { op: "addSegment", id: "sJQ", a: "J", b: "Q", style: "dashed", stroke: "#059669" },
      ],
      highlight: {
        id: "h-s1-join-circumradii",
        caption: {
          "zh-HK": "連半徑 JO 與 JQ，構成對稱的 △JOP 與 △JQP",
          en: "Join radii JO and JQ to form △JOP and △JQP",
        },
        circles: [{ centerId: "J", tone: "primary" }],
        segments: [
          { a: "O", b: "P", tone: "target" },
          { a: "P", b: "Q", tone: "target" },
          { a: "P", b: "J", tone: "primary" },
          { a: "J", b: "O", tone: "auxiliary", dashed: true },
          { a: "J", b: "Q", tone: "auxiliary", dashed: true },
        ],
        points: [
          { id: "P", tone: "primary" },
          { id: "I", tone: "primary" },
          { id: "J", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "連外接圓半徑", en: "Join Circumradii" },
        tone: "auxiliary",
      },
    },
    {
      id: "s2-incentre-checkpoint",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "已知 $I$ 是 $\\triangle OPQ$ 的內心，且 $P, I, J$ 共線。先判斷直線 $PJ$ 在頂點 $P$ 處的性質！",
        en: "Given $I$ is the in-centre of $\\triangle OPQ$ and $P, I, J$ are collinear. Identify what line $PJ$ does at vertex $P$!",
      },
      highlight: {
        id: "h-s2-incentre-checkpoint",
        caption: {
          "zh-HK": "P、I、J 共線，觀察直線 PJ 與 ∠OPQ 的關係",
          en: "P, I, J are collinear; examine line PJ at ∠OPQ",
        },
        segments: [
          { a: "O", b: "P", tone: "primary" },
          { a: "P", b: "Q", tone: "primary" },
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
        custom: { "zh-HK": "內心共線含義", en: "Collinear In-centre" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2016-p1-q20-incentre",
        prompt: {
          "zh-HK": "因 $I$ 是內心且 $P, I, J$ 共線，由此可直接得出甚麼？",
          en: "Since $I$ is the in-centre on $PJ$, what follows directly?",
        },
        options: [
          {
            id: "opt-perp-op",
            label: {
              "zh-HK": "$PJ$ 必定垂直於邊 $OP$",
              en: "$PJ$ is perpendicular to side $OP$",
            },
            correct: false,
            hint: {
              "zh-HK": "內心是三條角平分線交點，不是垂直於鄰邊的垂線。",
              en: "The in-centre lies on the angle bisectors, not perpendicular to $OP$.",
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
              "zh-HK": "答對！頂點 $P$ 連至內心 $I$ 必平分 $\\angle OPQ$，而 $P,I,J$ 共線故 $\\angle OPJ = \\angle QPJ$！",
              en: "Spot on! Joining $P$ to in-centre $I$ bisects $\\angle OPQ$, so $\\angle OPJ = \\angle QPJ$!",
            },
          },
          {
            id: "opt-bisect-perimeter",
            label: {
              "zh-HK": "$PJ$ 必把 $\\triangle OPQ$ 周界平分",
              en: "$PJ$ bisects the perimeter of $\\triangle OPQ$",
            },
            correct: false,
            hint: {
              "zh-HK": "內心決定的是角平分線，並非直接平分三角形周界。",
              en: "The in-centre defines angle bisectors, not perimeter bisectors.",
            },
          },
        ],
      },
    },

    // ── Part 2: Atomic Forward Proof & Coordinate Solution ───────────────────
    {
      id: "f1-angle-bisector",
      phase: "solve",
      partTag: "(a)",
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
      subtitle: {
        "zh-HK": "第 2 步：$J$ 是外心故 $JO = JP = JQ$（半徑），由等腰三角形底角得 $\\angle JOP = \\angle JQP = \\theta$，再由內角和得頂角 $\\angle OJP = \\angle QJP = 180^{\\circ} - 2\\theta$！",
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
        circles: [{ centerId: "J", tone: "primary" }],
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
      subtitle: {
        "zh-HK": "第 3 步：在 $\\triangle JOP$ 與 $\\triangle JQP$ 中，$JO = JQ$、$\\angle OJP = \\angle QJP$、$JP$ 公共邊，由 SAS 證得 $\\triangle JOP \\cong \\triangle JQP$，故 $OP = PQ$！",
        en: "Step 3: In $\\triangle JOP$ and $\\triangle JQP$, $JO = JQ$, $\\angle OJP = \\angle QJP$, and $JP$ is common; by SAS, $\\triangle JOP \\cong \\triangle JQP$, hence $OP = PQ$!",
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
      id: "f4-perp-bisector-p",
      phase: "solve",
      partTag: "(b)(i)",
      subtitle: {
        "zh-HK": "第 4 步：由 (a) $OP = PQ$，點 $P$ 必在 $OQ$ 垂直平分線上。$OQ$ 中點 $M(20,15)$、斜率 $\\frac{3}{4}$，垂分線為 $4x + 3y = 125$；代 $y = 19$ 得 $P(17, 19)$！",
        en: "Step 4: Since $OP = PQ$, $P$ lies on the perpendicular bisector of $OQ$. Mid-point $M(20,15)$ and slope $\\frac{3}{4}$ give $4x + 3y = 125$; $y = 19$ yields $P(17, 19)$!",
      },
      formula: {
        "zh-HK": "$4x + 3y = 125,\\; y = 19 \\implies 4x = 68 \\implies P(17,\\,19)$",
        en: "$4x + 3y = 125,\\; y = 19 \\implies 4x = 68 \\implies P(17,\\,19)$",
      },
      unlockAuxOps: [
        { op: "addPoint", id: "X1", x: 48, y: 140, hidden: true },
        { op: "addPoint", id: "X2", x: 468, y: 140, hidden: true },
        { op: "addPoint", id: "Y1", x: 120, y: 404, hidden: true },
        { op: "addPoint", id: "Y2", x: 120, y: 32, hidden: true },
        { op: "addSegment", id: "sXAxis", a: "X1", b: "X2", stroke: "#94a3b8" },
        { op: "addSegment", id: "sYAxis", a: "Y1", b: "Y2", stroke: "#94a3b8" },
        { op: "addText", id: "txtX", x: 466, y: 158, text: "x", size: 15 },
        { op: "addText", id: "txtY", x: 104, y: 36, text: "y", size: 15 },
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
      subtitle: {
        "zh-HK": "第 5 步：外心 $J(h,k)$ 同在垂分線 $4h + 3k = 125$ 上，又滿足 $JO^{2} = JP^{2}$（即 $17h + 19k = 325$），解得 $J(56,-33)$、半徑 $R = 65$，寫出圓 $C$ 方程！",
        en: "Step 5: Circumcentre $J(h,k)$ lies on $4h + 3k = 125$ and satisfies $JO^{2} = JP^{2}$ ($17h + 19k = 325$); solving gives $J(56,-33)$ and $R = 65$, yielding the equation of $C$!",
      },
      formula: {
        "zh-HK": "$(x-56)^{2}+(y+33)^{2}=65^{2} \\iff x^{2}+y^{2}-112x+66y=0$",
        en: "$(x-56)^{2}+(y+33)^{2}=65^{2} \\iff x^{2}+y^{2}-112x+66y=0$",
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
      id: "f6-tangent-equations",
      phase: "solve",
      partTag: "(b)(ii)",
      subtitle: {
        "zh-HK": "第 6 步：設斜率 $\\frac{3}{4}$ 的切線為 $3x - 4y + 4c = 0$。由圓心 $J(56,-33)$ 至切線距離等於半徑 $65$，解得 $L_1$ 截距 $c_1 = \\frac{25}{4}$ 及 $L_2$ 截距 $c_2 = -\\frac{625}{4}$！",
        en: "Step 6: Write tangents of slope $\\frac{3}{4}$ as $3x - 4y + 4c = 0$. Setting the distance from $J(56,-33)$ equal to radius $65$ yields $c_1 = \\frac{25}{4}$ ($L_1$) and $c_2 = -\\frac{625}{4}$ ($L_2$)!",
      },
      formula: {
        "zh-HK": "$\\frac{|3(56)-4(-33)+4c|}{5}=65 \\implies |300+4c|=325 \\implies c=\\frac{25}{4}\\text{ 或 }-\\frac{625}{4}$",
        en: "$\\frac{|3(56)-4(-33)+4c|}{5}=65 \\implies |300+4c|=325 \\implies c=\\frac{25}{4}\\text{ or }-\\frac{625}{4}$",
      },
      unlockAuxOps: [
        { op: "addPoint", id: "S", x: 66.67, y: 140, showDot: true },
        { op: "addPoint", id: "T", x: 120, y: 100, showDot: true },
        { op: "addPoint", id: "U", x: 453.33, y: 140, showDot: true },
        { op: "addPoint", id: "V", x: 120, y: 390, showDot: true },
        { op: "addPoint", id: "K", x: 304, y: 252, showDot: true },
        { op: "addPoint", id: "L1E", x: 196.8, y: 42.4, hidden: true },
        { op: "addSegment", id: "sL1", a: "S", b: "L1E", stroke: "#2563eb" },
        { op: "addSegment", id: "sL2", a: "V", b: "U", stroke: "#2563eb" },
        { op: "addSegment", id: "sJK", a: "J", b: "K", style: "dashed", stroke: "#059669" },
        { op: "addLabel", pointId: "S", text: "S", ox: -14, oy: -14 },
        { op: "addLabel", pointId: "T", text: "T", ox: -16, oy: -12 },
        { op: "addLabel", pointId: "U", text: "U", ox: 12, oy: -14 },
        { op: "addLabel", pointId: "V", text: "V", ox: -18, oy: 10 },
        { op: "addText", id: "txtL1", x: 184, y: 34, text: "L₁", size: 15 },
        { op: "addText", id: "txtL2", x: 386, y: 218, text: "L₂", size: 15 },
      ],
      highlight: {
        id: "h-f6-tangent-equations",
        caption: {
          "zh-HK": "兩條平行切線 L₁、L₂ 與圓心 J 距離均為半徑 65",
          en: "Parallel tangents L₁, L₂ are each at distance 65 from centre J",
        },
        circles: [{ centerId: "J", tone: "primary" }],
        segments: [
          { a: "S", b: "L1E", tone: "derived", parallelCount: 1, parallelPos: 0.72 },
          { a: "V", b: "U", tone: "derived", parallelCount: 1, parallelPos: 0.76 },
          { a: "J", b: "P", tone: "secondary", label: "65", labelOffset: [-34, 16] },
          { a: "J", b: "K", tone: "secondary", label: "65", labelOffset: [-22, 16] },
        ],
        angles: [
          { vertex: "P", arm1: "J", arm2: "T", tone: "derived", rightAngle: true, radius: 13 },
          { vertex: "K", arm1: "J", arm2: "U", tone: "derived", rightAngle: true, radius: 13 },
        ],
        points: [
          { id: "J", tone: "primary" },
          { id: "S", tone: "derived" },
          { id: "T", tone: "derived" },
          { id: "U", tone: "derived" },
          { id: "V", tone: "derived" },
        ],
      },
      suppressPersistent: SUPPRESS_PART_A_ANGLES,
      callout: {
        theorem: { zh: "切線垂直半徑", en: "tangent ⊥ radius" },
        tone: "derived",
      },
    },
    {
      id: "f7-diagonals-su-tv",
      phase: "solve",
      partTag: "(b)(ii)",
      subtitle: {
        "zh-HK": "第 7 步：求坐標軸截點得 $S(-\\frac{25}{3},0),\\, T(0,\\frac{25}{4})$ 及 $U(\\frac{625}{3},0),\\, V(0,-\\frac{625}{4})$，兩條正交對角線為 $SU = \\frac{650}{3}$ 及 $TV = \\frac{325}{2}$！",
        en: "Step 7: Axis intercepts are $S(-\\frac{25}{3},0)$, $T(0,\\frac{25}{4})$, $U(\\frac{625}{3},0)$, $V(0,-\\frac{625}{4})$, giving perpendicular diagonals $SU = \\frac{650}{3}$ and $TV = \\frac{325}{2}$!",
      },
      formula: {
        "zh-HK": "$SU = \\frac{625}{3}-\\left(-\\frac{25}{3}\\right)=\\frac{650}{3},\\quad TV = \\frac{25}{4}-\\left(-\\frac{625}{4}\\right)=\\frac{325}{2}$",
        en: "$SU = \\frac{625}{3}-\\left(-\\frac{25}{3}\\right)=\\frac{650}{3},\\quad TV = \\frac{25}{4}-\\left(-\\frac{625}{4}\\right)=\\frac{325}{2}$",
      },
      unlockAuxOps: [
        { op: "addSegment", id: "sTU", a: "T", b: "U", style: "dashed", stroke: "#7c3aed" },
        { op: "addSegment", id: "sSV", a: "S", b: "V", style: "dashed", stroke: "#7c3aed" },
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
      subtitle: {
        "zh-HK": "第 8 步：因 $SU \\perp TV$，梯形 $STUV$ 面積為 $\\frac{1}{2} \\times SU \\times TV = \\frac{105625}{6} \\approx 17\\,604.2 > 17\\,000$，因此該聲稱正確！",
        en: "Step 8: Since $SU \\perp TV$, $\\mathrm{Area}(STUV) = \\frac{1}{2} \\times SU \\times TV = \\frac{105625}{6} \\approx 17\\,604.2 > 17\\,000$, so the claim is correct!",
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
      badge: { zh: "四心共線", en: "Collinear Centres" },
      text: {
        "zh-HK": "內心 $I$ 給出角平分線 $PJ$，外心 $J$ 給出等半徑 $JO = JP = JQ$，以 SAS 證出 $\\triangle JOP \\cong \\triangle JQP$ 並得 $OP = PQ$。",
        en: "In-centre $I$ makes $PJ$ an angle bisector while circumcentre $J$ gives $JO = JP = JQ$, proving $\\triangle JOP \\cong \\triangle JQP$ (SAS) and $OP = PQ$.",
      },
    },
    {
      badge: { zh: "貫通坐標", en: "Coordinate Bridge" },
      text: {
        "zh-HK": "由 $OP = PQ$ 知 $P, J$ 同在 $OQ$ 垂分線 $4x+3y=125$ 上，速求 $P(17,19)$、$J(56,-33)$ 與 $R=65$，再用正交對角線 $SU \\perp TV$ 秒算梯形面積。",
        en: "$OP = PQ$ places $P, J$ on the $\\perp$ bisector $4x+3y=125$ of $OQ$ to find $P(17,19)$, $J(56,-33)$ and $R=65$, then perpendicular diagonals $SU \\perp TV$ give the trapezium area.",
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
    "zh-HK": "這道 DSE 乙部壓軸題把「內心外心共線 → SAS 證等腰 → 垂直平分線求圓心半徑 → 點到切線距離定雙切線 → 坐標軸正交對角線 $\\frac{1}{2}SU\\cdot TV$」完美串聯；記住四邊形若對角線互相垂直，直接用 $\\frac{1}{2}\\times d_1\\times d_2$ 比拆四個三角形快得多！",
    en: "This Section B capstone chains collinear in-centre & circumcentre, SAS congruence, perpendicular bisector for $P$ and $J$, centre-to-tangent distance for $L_1, L_2$, and $\\frac{1}{2}SU\\cdot TV$ for perpendicular diagonals—far faster than summing four triangles!",
  },
};
