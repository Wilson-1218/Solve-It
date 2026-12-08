import type { LabPrototype } from "../types.ts";

export const Q_2014_P2_Q21: LabPrototype = {
  id: "dse-2014-p2-q21",
  questionId: "dse-2014-p2-q21",
  wave: 6,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2014 P2 Q21 · 圓形求角 · 三等弦與三角形",
    en: "2014 P2 Q21 · Circle Angles · Three Equal Chords",
  },
  topicTag: {
    "zh-HK": "cp-11 圓的基本性質",
    en: "cp-11 Basic Properties of Circles",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖中，", en: "In the figure, " },
    },
    {
      text: {
        "zh-HK": "$O$ 為圓 $ABCDEF$ 的圓心",
        en: "$O$ is the centre of the circle $ABCDEF$",
      },
      givenId: "g-circle",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$\\triangle PQR$ 與該圓相交於 $A$、$B$、$C$、$D$、$E$ 及 $F$",
        en: "$\\triangle PQR$ intersects the circle at $A$, $B$, $C$, $D$, $E$ and $F$",
      },
      givenId: "g-tri",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$\\angle QPR = 38^{\\circ}$", en: "$\\angle QPR = 38^{\\circ}$" },
      givenId: "g-qpr",
    },
    {
      text: { "zh-HK": " 且 ", en: " and " },
    },
    {
      text: { "zh-HK": "$AB = CD = EF$", en: "$AB = CD = EF$" },
      givenId: "g-chords",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle QOR =$", en: "$\\angle QOR =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-circle": {
      id: "g-circle",
      caption: {
        "zh-HK": "圓心 O 與圓 ABCDEF",
        en: "Centre O and circle ABCDEF",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      points: [{ id: "O", tone: "primary" }],
    },
    "g-tri": {
      id: "g-tri",
      caption: {
        "zh-HK": "△PQR 與圓相交於 A, B, C, D, E, F",
        en: "△PQR intersects the circle at A, B, C, D, E, F",
      },
      segments: [
        { a: "P", b: "Q", tone: "primary" },
        { a: "Q", b: "R", tone: "primary" },
        { a: "P", b: "R", tone: "primary" },
      ],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
        { id: "E", tone: "primary" },
        { id: "F", tone: "primary" },
      ],
    },
    "g-qpr": {
      id: "g-qpr",
      caption: {
        "zh-HK": "題幹已知 ∠QPR = 38°",
        en: "Given ∠QPR = 38°",
      },
      segments: [
        { a: "P", b: "Q", tone: "primary" },
        { a: "P", b: "R", tone: "primary" },
      ],
      angles: [
        { vertex: "P", arm1: "Q", arm2: "R", tone: "primary", radius: 30, label: "38°" },
      ],
    },
    "g-chords": {
      id: "g-chords",
      caption: {
        "zh-HK": "題幹已知三條等弦 AB = CD = EF",
        en: "Given equal chords AB = CD = EF",
      },
      segments: [
        { a: "A", b: "B", tone: "primary", tickCount: 1 },
        { a: "C", b: "D", tone: "primary", tickCount: 1 },
        { a: "E", b: "F", tone: "primary", tickCount: 1 },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-qor",
    caption: {
      "zh-HK": "所求目標角 ∠QOR",
      en: "Target angle ∠QOR",
    },
    segments: [
      { a: "O", b: "Q", tone: "target" },
      { a: "O", b: "R", tone: "target" },
    ],
    angles: [
      {
        vertex: "O",
        arm1: "Q",
        arm2: "R",
        tone: "target",
        radius: 34,
        label: "?",
        labelOffset: [10, -2],
      },
    ],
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
        "zh-HK": "目標角 $\\angle QOR$ 位於 $\\triangle OQR$ 內，但目前只知頂角 $\\angle QPR = 38^{\\circ}$ 與三條等弦 $AB = CD = EF$。",
        en: "Target $\\angle QOR$ sits inside $\\triangle OQR$, while we only know $\\angle QPR = 38^{\\circ}$ and equal chords $AB = CD = EF$.",
      },
      formula: {
        "zh-HK": "目標：$\\angle QOR$（先看看在 $\\triangle OQR$ 內需要什麼條件）",
        en: "Goal: $\\angle QOR$ (first see what angles we need in $\\triangle OQR$)",
      },
      highlight: {
        id: "h-s1-target",
        caption: { "zh-HK": "鎖定目標角 ∠QOR", en: "Lock target angle ∠QOR" },
        segments: [
          { a: "O", b: "Q", tone: "target" },
          { a: "O", b: "R", tone: "target" },
          { a: "A", b: "B", tone: "primary", tickCount: 1, tickPos: 0.28 },
          { a: "C", b: "D", tone: "primary", tickCount: 1, tickPos: 0.28 },
          { a: "E", b: "F", tone: "primary", tickCount: 1, tickPos: 0.28 },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "Q",
            arm2: "R",
            tone: "target",
            radius: 34,
            label: "∠QOR",
            labelOffset: [10, -2],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定目標角", en: "Target angle" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "P", arm1: "Q", arm2: "R", tone: "primary", radius: 30, label: "38°" },
        ],
        segments: [
          { a: "A", b: "B", tone: "primary", strokeHidden: true, tickCount: 1, tickPos: 0.28 },
          { a: "C", b: "D", tone: "primary", strokeHidden: true, tickCount: 1, tickPos: 0.28 },
          { a: "E", b: "F", tone: "primary", strokeHidden: true, tickCount: 1, tickPos: 0.28 },
        ],
      },
    },
    {
      id: "s2-tri-oqr",
      phase: "setup",
      subtitle: {
        "zh-HK": "在 $\\triangle OQR$ 內，只要知道底角 $\\angle OQR$ 與 $\\angle ORQ$ 之和，就能求 $\\angle QOR$！",
        en: "In $\\triangle OQR$, finding the sum of base angles $\\angle OQR + \\angle ORQ$ directly gives $\\angle QOR$!",
      },
      formula: {
        "zh-HK": "$\\angle QOR = 180^{\\circ} - (\\angle OQR + \\angle ORQ)$",
        en: "$\\angle QOR = 180^{\\circ} - (\\angle OQR + \\angle ORQ)$",
      },
      highlight: {
        id: "h-s2-tri-oqr",
        caption: { "zh-HK": "鎖定 △OQR 的內角和", en: "Angle sum of △OQR" },
        polygons: [{ points: ["O", "Q", "R"], tone: "secondary" }],
        segments: [
          { a: "O", b: "Q", tone: "target" },
          { a: "O", b: "R", tone: "target" },
          { a: "Q", b: "R", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "Q",
            arm2: "R",
            tone: "target",
            radius: 34,
            label: "∠QOR",
            labelOffset: [10, -2],
          },
          {
            vertex: "Q",
            arm1: "R",
            arm2: "O",
            tone: "secondary",
            radius: 42,
            label: "∠OQR",
            labelOffset: [-10, 0],
          },
          {
            vertex: "R",
            arm1: "Q",
            arm2: "O",
            tone: "secondary",
            radius: 38,
            label: "∠ORQ",
            labelOffset: [10, 2],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "O", arm1: "Q", arm2: "R", radius: 34, offset: [10, -2] },
            to: { kind: "angle", vertex: "Q", arm1: "R", arm2: "O", radius: 42, offset: [-10, 0] },
            tone: "secondary",
            dashed: true,
            curve: 18,
          },
          {
            from: { kind: "angle", vertex: "O", arm1: "Q", arm2: "R", radius: 34, offset: [10, -2] },
            to: { kind: "angle", vertex: "R", arm1: "Q", arm2: "O", radius: 38, offset: [10, 2] },
            tone: "secondary",
            dashed: true,
            curve: -18,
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
      checkpoint: {
        id: "cp-2014-q21-aux",
        prompt: {
          "zh-HK": "動動腦：想善用等弦 $AB = CD = EF$ 找出 $O$ 與底角的關係，應從 $O$ 畫什麼？",
          en: "Think: to use equal chords $AB = CD = EF$ and link $O$ to the base angles, what should we draw from $O$?",
        },
        options: [
          {
            id: "opt-radii",
            label: { "zh-HK": "連半徑 $OA$、$OC$、$OE$", en: "Join radii $OA$, $OC$, $OE$" },
            correct: false,
            hint: {
              "zh-HK": "連半徑只能得等腰三角形，未能直接反映等弦到圓心的距離關係。",
              en: "Radii only give isosceles triangles and do not directly show each chord's distance from $O$.",
            },
          },
          {
            id: "opt-op",
            label: { "zh-HK": "連接線段 $OP$", en: "Join segment $OP$" },
            correct: false,
            hint: {
              "zh-HK": "單連 $OP$ 用不到三條等弦 $AB = CD = EF$，想想等弦有什麼經典性質？",
              en: "Joining $OP$ alone does not use $AB = CD = EF$ — recall the classic property of equal chords.",
            },
          },
          {
            id: "opt-perp",
            label: { "zh-HK": "向三弦作垂線", en: "Drop perpendiculars to the chords" },
            correct: true,
            hint: {
              "zh-HK": "答對！等弦與圓心等距，作三條垂線即可看出 $O$ 到三邊距離相等！",
              en: "Spot on! Equal chords are equidistant from the centre, so the three perpendiculars show equal distances to all sides!",
            },
          },
        ],
      },
    },
    {
      id: "s3-aux-perp",
      phase: "setup",
      subtitle: {
        "zh-HK": "先畫出關鍵輔助線：從圓心 $O$ 分別向三條弦作垂線，垂足為 $X$、$Y$、$Z$。",
        en: "Draw the key auxiliary lines: drop perpendiculars from centre $O$ to the three chords at feet $X$, $Y$, $Z$.",
      },
      formula: {
        "zh-HK": "作垂線 $OX \\perp AB$、$OY \\perp CD$、$OZ \\perp EF$",
        en: "Construct $OX \\perp AB$, $OY \\perp CD$, $OZ \\perp EF$",
      },
      unlockAuxOps: [
        {
          op: "addFoot",
          id: "X",
          pointId: "O",
          a: "A",
          b: "B",
          drawSegment: false,
          showDot: false,
          label: "X",
          ox: 12,
          oy: -10,
        },
        { op: "addSegment", a: "O", b: "X", style: "dashed", dashed: true, stroke: "#059669" },
        {
          op: "addFoot",
          id: "Y",
          pointId: "O",
          a: "C",
          b: "D",
          drawSegment: false,
          showDot: false,
          label: "Y",
          ox: 0,
          oy: 16,
        },
        { op: "addSegment", a: "O", b: "Y", style: "dashed", dashed: true, stroke: "#059669" },
        {
          op: "addFoot",
          id: "Z",
          pointId: "O",
          a: "E",
          b: "F",
          drawSegment: false,
          showDot: false,
          label: "Z",
          ox: -14,
          oy: -4,
        },
        { op: "addSegment", a: "O", b: "Z", style: "dashed", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s3-aux-perp",
        caption: { "zh-HK": "作三條弦心距垂線 OX, OY, OZ", en: "Draw perpendiculars OX, OY, OZ" },
        segments: [
          { a: "O", b: "X", tone: "auxiliary", dashed: true },
          { a: "O", b: "Y", tone: "auxiliary", dashed: true },
          { a: "O", b: "Z", tone: "auxiliary", dashed: true },
          { a: "A", b: "B", tone: "primary", tickCount: 1, tickPos: 0.28 },
          { a: "C", b: "D", tone: "primary", tickCount: 1, tickPos: 0.28 },
          { a: "E", b: "F", tone: "primary", tickCount: 1, tickPos: 0.28 },
        ],
        angles: [
          { vertex: "X", arm1: "O", arm2: "A", tone: "auxiliary", rightAngle: true, radius: 12 },
          { vertex: "Y", arm1: "O", arm2: "C", tone: "auxiliary", rightAngle: true, radius: 12 },
          { vertex: "Z", arm1: "O", arm2: "F", tone: "auxiliary", rightAngle: true, radius: 12 },
        ],
        points: [
          { id: "X", tone: "auxiliary" },
          { id: "Y", tone: "auxiliary" },
          { id: "Z", tone: "auxiliary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "作垂線 OX、OY、OZ", en: "Draw ⊥s OX, OY, OZ" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "O", b: "X", tone: "auxiliary", dashed: true },
          { a: "O", b: "Y", tone: "auxiliary", dashed: true },
          { a: "O", b: "Z", tone: "auxiliary", dashed: true },
        ],
      },
    },
    {
      id: "s4-equidistant",
      phase: "setup",
      subtitle: {
        "zh-HK": "三條弦等長 $AB = CD = EF$，由等弦與圓心等距可知三條垂線相等：$OX = OY = OZ$。",
        en: "Since $AB = CD = EF$, equal chords are equidistant from the centre, giving $OX = OY = OZ$.",
      },
      formula: {
        "zh-HK": "$AB = CD = EF \\Longrightarrow OX = OY = OZ$",
        en: "$AB = CD = EF \\Longrightarrow OX = OY = OZ$",
      },
      highlight: {
        id: "h-s4-equidistant",
        caption: { "zh-HK": "等弦與圓心等距 OX = OY = OZ", en: "Equal chords equidistant: OX = OY = OZ" },
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 1, tickPos: 0.28 },
          { a: "C", b: "D", tone: "primary", tickCount: 1, tickPos: 0.28 },
          { a: "E", b: "F", tone: "primary", tickCount: 1, tickPos: 0.28 },
          { a: "O", b: "X", tone: "secondary", dashed: true, tickCount: 2, tickPos: 0.68 },
          { a: "O", b: "Y", tone: "secondary", dashed: true, tickCount: 2, tickPos: 0.72 },
          { a: "O", b: "Z", tone: "secondary", dashed: true, tickCount: 2, tickPos: 0.68 },
        ],
        angles: [
          { vertex: "X", arm1: "O", arm2: "A", tone: "secondary", rightAngle: true, radius: 12 },
          { vertex: "Y", arm1: "O", arm2: "C", tone: "secondary", rightAngle: true, radius: 12 },
          { vertex: "Z", arm1: "O", arm2: "F", tone: "secondary", rightAngle: true, radius: 12 },
        ],
      },
      callout: {
        theorem: {
          zh: "等弦與圓心等距",
          en: "equal chords, equidistant from centre",
        },
        tone: "secondary",
      },
    },
    {
      id: "s5-incentre",
      phase: "setup",
      subtitle: {
        "zh-HK": "$O$ 到 $\\triangle PQR$ 三邊等距即為內心，故 $OQ$、$OR$ 平分底角！設兩組半角為 $a$ 與 $b$。",
        en: "$O$ is equidistant from all sides of $\\triangle PQR$, so it is the incentre: $OQ$ and $OR$ bisect the base angles into $a, a$ and $b, b$.",
      },
      formula: {
        "zh-HK": "設 $\\angle PQO = \\angle OQR = a,\\quad \\angle PRO = \\angle ORQ = b$",
        en: "Let $\\angle PQO = \\angle OQR = a,\\quad \\angle PRO = \\angle ORQ = b$",
      },
      highlight: {
        id: "h-s5-incentre",
        caption: { "zh-HK": "O 為內心，OQ 與 OR 平分底角", en: "O is incentre: OQ and OR bisect base angles" },
        segments: [
          { a: "P", b: "Q", tone: "primary" },
          { a: "Q", b: "R", tone: "primary" },
          { a: "P", b: "R", tone: "primary" },
          { a: "O", b: "Q", tone: "secondary" },
          { a: "O", b: "R", tone: "secondary" },
          { a: "O", b: "X", tone: "auxiliary", dashed: true, tickCount: 2, tickPos: 0.68 },
          { a: "O", b: "Y", tone: "auxiliary", dashed: true, tickCount: 2, tickPos: 0.72 },
          { a: "O", b: "Z", tone: "auxiliary", dashed: true, tickCount: 2, tickPos: 0.68 },
        ],
        angles: [
          { vertex: "Q", arm1: "P", arm2: "O", tone: "secondary", radius: 42, label: "a" },
          { vertex: "Q", arm1: "R", arm2: "O", tone: "secondary", radius: 42, label: "a" },
          { vertex: "R", arm1: "P", arm2: "O", tone: "secondary", radius: 30, doubleArc: true, label: "b" },
          { vertex: "R", arm1: "Q", arm2: "O", tone: "secondary", radius: 30, doubleArc: true, label: "b" },
        ],
      },
      callout: {
        theorem: {
          zh: "角平分線",
          en: "angle bisector",
        },
        tone: "secondary",
      },
    },
    {
      id: "s6-route-closed",
      phase: "setup",
      subtitle: {
        "zh-HK": "路線全通！大 $\\triangle PQR$ 含 $38^{\\circ}$、$2a$ 與 $2b$，先整體求出 $a+b$，就能在 $\\triangle OQR$ 算出 $\\angle QOR$！",
        en: "Route closed! Big $\\triangle PQR$ links $38^{\\circ}$, $2a$, and $2b$ to find $a+b$, which directly solves $\\angle QOR$ in $\\triangle OQR$!",
      },
      formula: {
        "zh-HK": "大 $\\triangle PQR \\Longrightarrow a + b \\Longrightarrow$ 小 $\\triangle OQR$ 求 $\\angle QOR$",
        en: "Big $\\triangle PQR \\Longrightarrow a + b \\Longrightarrow$ small $\\triangle OQR$ gives $\\angle QOR$",
      },
      highlight: {
        id: "h-s6-route-closed",
        caption: { "zh-HK": "路線全通：大 △PQR 接通小 △OQR", en: "Route closed: big △PQR links to △OQR" },
        polygons: [{ points: ["P", "Q", "R"], tone: "secondary" }],
        segments: [
          { a: "P", b: "Q", tone: "secondary" },
          { a: "Q", b: "R", tone: "secondary" },
          { a: "P", b: "R", tone: "secondary" },
          { a: "O", b: "Q", tone: "target" },
          { a: "O", b: "R", tone: "target" },
        ],
        angles: [
          { vertex: "P", arm1: "Q", arm2: "R", tone: "primary", radius: 30, label: "38°" },
          { vertex: "Q", arm1: "P", arm2: "R", tone: "secondary", radius: 68, label: "2a", labelOffset: [4, -10] },
          { vertex: "R", arm1: "P", arm2: "Q", tone: "secondary", radius: 58, label: "2b", labelOffset: [-6, -9] },
          { vertex: "Q", arm1: "P", arm2: "O", tone: "secondary", radius: 42 },
          { vertex: "Q", arm1: "R", arm2: "O", tone: "secondary", radius: 42 },
          { vertex: "R", arm1: "P", arm2: "O", tone: "secondary", radius: 30, doubleArc: true },
          { vertex: "R", arm1: "Q", arm2: "O", tone: "secondary", radius: 30, doubleArc: true },
          {
            vertex: "O",
            arm1: "Q",
            arm2: "R",
            tone: "target",
            radius: 34,
            label: "?",
            labelOffset: [10, -2],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "路線全通：先求 a + b", en: "Route closed: find a + b" },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, algebraic labels a, b!) ─
    {
      id: "f1-equidistant",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：因等弦 $AB = CD = EF$ 與圓心 $O$ 等距，三條垂線等長：$OX = OY = OZ$。",
        en: "Step 1: Equal chords $AB = CD = EF$ are equidistant from centre $O$, so $OX = OY = OZ$.",
      },
      formula: {
        "zh-HK": "$AB = CD = EF \\Longrightarrow OX = OY = OZ$",
        en: "$AB = CD = EF \\Longrightarrow OX = OY = OZ$",
      },
      highlight: {
        id: "h-f1-equidistant",
        caption: { "zh-HK": "等弦與圓心等距得 OX = OY = OZ", en: "Equal chords equidistant give OX = OY = OZ" },
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 1, tickPos: 0.28 },
          { a: "C", b: "D", tone: "primary", tickCount: 1, tickPos: 0.28 },
          { a: "E", b: "F", tone: "primary", tickCount: 1, tickPos: 0.28 },
          { a: "O", b: "X", tone: "derived", dashed: true, tickCount: 2, tickPos: 0.68 },
          { a: "O", b: "Y", tone: "derived", dashed: true, tickCount: 2, tickPos: 0.72 },
          { a: "O", b: "Z", tone: "derived", dashed: true, tickCount: 2, tickPos: 0.68 },
        ],
        angles: [
          { vertex: "X", arm1: "O", arm2: "A", tone: "derived", rightAngle: true, radius: 12 },
          { vertex: "Y", arm1: "O", arm2: "C", tone: "derived", rightAngle: true, radius: 12 },
          { vertex: "Z", arm1: "O", arm2: "F", tone: "derived", rightAngle: true, radius: 12 },
        ],
      },
      callout: {
        theorem: {
          zh: "等弦與圓心等距",
          en: "equal chords, equidistant from centre",
        },
        tone: "derived",
      },
    },
    {
      id: "f2-bisector",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：$O$ 到三邊等距故為 $\\triangle PQR$ 內心，$OQ$、$OR$ 平分底角，設半角為 $a$ 與 $b$。",
        en: "Step 2: Equidistant from all sides, $O$ is the incentre of $\\triangle PQR$, so $OQ$ and $OR$ bisect the base angles into $a$ and $b$.",
      },
      formula: {
        "zh-HK": "$\\angle PQO = \\angle OQR = a,\\quad \\angle PRO = \\angle ORQ = b$",
        en: "$\\angle PQO = \\angle OQR = a,\\quad \\angle PRO = \\angle ORQ = b$",
      },
      highlight: {
        id: "h-f2-bisector",
        caption: { "zh-HK": "角平分線設半角 a 與 b", en: "Angle bisectors set half-angles a and b" },
        segments: [
          { a: "P", b: "Q", tone: "primary" },
          { a: "Q", b: "R", tone: "primary" },
          { a: "P", b: "R", tone: "primary" },
          { a: "O", b: "Q", tone: "derived" },
          { a: "O", b: "R", tone: "derived" },
          { a: "O", b: "X", tone: "auxiliary", dashed: true, tickCount: 2, tickPos: 0.68 },
          { a: "O", b: "Y", tone: "auxiliary", dashed: true, tickCount: 2, tickPos: 0.72 },
          { a: "O", b: "Z", tone: "auxiliary", dashed: true, tickCount: 2, tickPos: 0.68 },
        ],
        angles: [
          { vertex: "Q", arm1: "P", arm2: "O", tone: "derived", radius: 42, label: "a" },
          { vertex: "Q", arm1: "R", arm2: "O", tone: "derived", radius: 42, label: "a" },
          { vertex: "R", arm1: "P", arm2: "O", tone: "derived", radius: 30, doubleArc: true, label: "b" },
          { vertex: "R", arm1: "Q", arm2: "O", tone: "derived", radius: 30, doubleArc: true, label: "b" },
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
          { vertex: "Q", arm1: "P", arm2: "O", tone: "derived", radius: 42, label: "a" },
          { vertex: "Q", arm1: "R", arm2: "O", tone: "derived", radius: 42, label: "a" },
          { vertex: "R", arm1: "P", arm2: "O", tone: "derived", radius: 30, doubleArc: true, label: "b" },
          { vertex: "R", arm1: "Q", arm2: "O", tone: "derived", radius: 30, doubleArc: true, label: "b" },
        ],
      },
    },
    {
      id: "f3-sum-pqr",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在整個 $\\triangle PQR$ 內用三角形內角和，合起底角得 $2a + 2b = 142^{\\circ}$。",
        en: "Step 3: Apply the angle sum of $\\triangle PQR$ to combine both base angles: $2a + 2b = 142^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$38^{\\circ} + 2a + 2b = 180^{\\circ} \\Longrightarrow 2a + 2b = 142^{\\circ}$",
        en: "$38^{\\circ} + 2a + 2b = 180^{\\circ} \\Longrightarrow 2a + 2b = 142^{\\circ}$",
      },
      highlight: {
        id: "h-f3-sum-pqr",
        caption: { "zh-HK": "△PQR 內角和得 2a + 2b = 142°", en: "Angle sum of △PQR gives 2a + 2b = 142°" },
        polygons: [{ points: ["P", "Q", "R"], tone: "derived" }],
        segments: [
          { a: "P", b: "Q", tone: "derived" },
          { a: "Q", b: "R", tone: "derived" },
          { a: "P", b: "R", tone: "derived" },
        ],
        angles: [
          { vertex: "P", arm1: "Q", arm2: "R", tone: "primary", radius: 30, label: "38°" },
          { vertex: "Q", arm1: "P", arm2: "R", tone: "derived", radius: 68, label: "2a", labelOffset: [4, -10] },
          { vertex: "R", arm1: "P", arm2: "Q", tone: "derived", radius: 58, label: "2b", labelOffset: [-6, -9] },
          { vertex: "Q", arm1: "P", arm2: "O", tone: "secondary", radius: 42 },
          { vertex: "Q", arm1: "R", arm2: "O", tone: "secondary", radius: 42 },
          { vertex: "R", arm1: "P", arm2: "O", tone: "secondary", radius: 30, doubleArc: true },
          { vertex: "R", arm1: "Q", arm2: "O", tone: "secondary", radius: 30, doubleArc: true },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "Q", arm1: "P", arm2: "O" },
        { kind: "angle", vertex: "Q", arm1: "R", arm2: "O" },
        { kind: "angle", vertex: "R", arm1: "P", arm2: "O" },
        { kind: "angle", vertex: "R", arm1: "Q", arm2: "O" },
      ],
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "derived",
      },
    },
    {
      id: "f4-half-sum",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：無需逐一解出 $a$ 與 $b$！兩邊同除以 $2$，整體算出 $\\triangle OQR$ 底角之和 $a + b = 71^{\\circ}$。",
        en: "Step 4: No need to find $a$ and $b$ separately! Dividing by $2$ gives the combined sum $a + b = 71^{\\circ}$ in $\\triangle OQR$.",
      },
      formula: {
        "zh-HK": "$2(a + b) = 142^{\\circ} \\Longrightarrow a + b = 71^{\\circ}$",
        en: "$2(a + b) = 142^{\\circ} \\Longrightarrow a + b = 71^{\\circ}$",
      },
      highlight: {
        id: "h-f4-half-sum",
        caption: { "zh-HK": "整體打包得 a + b = 71°", en: "Combined base-angle sum a + b = 71°" },
        polygons: [{ points: ["O", "Q", "R"], tone: "secondary", dashed: true }],
        segments: [
          { a: "O", b: "Q", tone: "derived" },
          { a: "O", b: "R", tone: "derived" },
          { a: "Q", b: "R", tone: "derived" },
        ],
        angles: [
          { vertex: "Q", arm1: "R", arm2: "O", tone: "derived", radius: 42, label: "a" },
          { vertex: "R", arm1: "Q", arm2: "O", tone: "derived", radius: 30, doubleArc: true, label: "b" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "Q", arm1: "P", arm2: "O" },
        { kind: "angle", vertex: "R", arm1: "P", arm2: "O" },
      ],
      callout: {
        custom: { "zh-HK": "整體打包求 a + b", en: "Bundle sum a + b" },
        tone: "derived",
      },
    },
    {
      id: "f5-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：在 $\\triangle OQR$ 內用三角形內角和，代入 $a + b = 71^{\\circ}$，即得 $\\angle QOR = 109^{\\circ}$！（選 A）",
        en: "Step 5: By the angle sum of $\\triangle OQR$, substitute $a + b = 71^{\\circ}$ to get $\\angle QOR = 109^{\\circ}$! (Ans: A)",
      },
      formula: {
        "zh-HK": "$\\angle QOR = 180^{\\circ} - (a + b) = 180^{\\circ} - 71^{\\circ} = 109^{\\circ}$",
        en: "$\\angle QOR = 180^{\\circ} - (a + b) = 180^{\\circ} - 71^{\\circ} = 109^{\\circ}$",
      },
      highlight: {
        id: "h-f5-final",
        caption: { "zh-HK": "得出所求角 ∠QOR = 109°", en: "Final answer ∠QOR = 109°" },
        polygons: [{ points: ["O", "Q", "R"], tone: "derived" }],
        segments: [
          { a: "O", b: "Q", tone: "target" },
          { a: "O", b: "R", tone: "target" },
          { a: "Q", b: "R", tone: "derived" },
        ],
        angles: [
          { vertex: "Q", arm1: "R", arm2: "O", tone: "secondary", radius: 42, label: "a" },
          { vertex: "R", arm1: "Q", arm2: "O", tone: "secondary", radius: 30, doubleArc: true, label: "b" },
          {
            vertex: "O",
            arm1: "Q",
            arm2: "R",
            tone: "target",
            radius: 34,
            label: "109°",
            labelOffset: [18, -2],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "Q", arm1: "R", arm2: "O", radius: 42 },
            to: { kind: "angle", vertex: "O", arm1: "Q", arm2: "R", radius: 34, offset: [18, -2] },
            tone: "derived",
            curve: -18,
          },
          {
            from: { kind: "angle", vertex: "R", arm1: "Q", arm2: "O", radius: 30 },
            to: { kind: "angle", vertex: "O", arm1: "Q", arm2: "R", radius: 34, offset: [18, -2] },
            tone: "derived",
            curve: 18,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "Q", arm1: "P", arm2: "O" },
        { kind: "angle", vertex: "R", arm1: "P", arm2: "O" },
      ],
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
            vertex: "O",
            arm1: "Q",
            arm2: "R",
            tone: "target",
            radius: 34,
            label: "109°",
            labelOffset: [18, -2],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "作垂線", en: "Perpendiculars" },
      text: {
        "zh-HK": "作 $OX \\perp AB$、$OY \\perp CD$、$OZ \\perp EF$，由等弦與圓心等距得 $OX = OY = OZ$",
        en: "Drop $OX \\perp AB$, $OY \\perp CD$, $OZ \\perp EF$; equal chords give $OX = OY = OZ$",
      },
    },
    {
      badge: { zh: "內心平分", en: "Incentre Bisectors" },
      text: {
        "zh-HK": "$O$ 到三邊等距即為內心，$OQ$、$OR$ 平分底角，設半角為 $a$ 與 $b$ 後整體求 $a + b$",
        en: "$O$ is equidistant from all sides (incentre), so $OQ$ and $OR$ bisect the base angles into $a, a$ and $b, b$ — bundle $a + b$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓與三角形交出三條等弦 $AB=CD=EF$ 時，等弦與圓心等距即代表圓心 $O$ 是內心！設兩組半角 $a, b$ 整體求 $a+b$，無需逐一解角便能速算 $\\angle QOR = 90^{\\circ} + \\frac{1}{2}\\angle QPR = 109^{\\circ}$。",
    en: "When a triangle cuts three equal chords $AB=CD=EF$ from a circle, equal distance from centre $O$ makes $O$ the incentre! Letting the half-angles be $a, b$ and bundling $a+b$ yields $\\angle QOR = 90^{\\circ} + \\frac{1}{2}\\angle QPR = 109^{\\circ}$ without finding $a$ or $b$ individually.",
  },
};
