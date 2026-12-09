import type { LabPrototype } from "../types.ts";

export const Q_2015_P2_Q21: LabPrototype = {
  id: "dse-2015-p2-q21",
  questionId: "dse-2015-p2-q21",
  wave: 10,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形面積 · 倒推找路",
    en: "Circle Area · Backwards Plan",
  },
  title: {
    "zh-HK": "2015 P2 Q21 · 圓形面積 · 正交直徑與直角三角形",
    en: "2015 P2 Q21 · Circle Area · Perpendicular Diameters",
  },
  topicTag: {
    "zh-HK": "cp-11 圓的基本性質",
    en: "cp-11 Basic Properties of Circles",
  },
  customBaseOps: [
    { op: "addPoint", id: "E", x: 240, y: 220 },
    { op: "addPoint", id: "A", x: 100, y: 220 },
    { op: "addPoint", id: "B", x: 240, y: 80 },
    { op: "addPoint", id: "C", x: 380, y: 220 },
    { op: "addPoint", id: "D", x: 240, y: 360 },
    { op: "addCircle", id: "cir1", centerId: "E", throughId: "A" },
    { op: "addSegment", id: "sAC", a: "A", b: "C" },
    { op: "addSegment", id: "sBD", a: "B", b: "D" },
    { op: "addSegment", id: "sAB", a: "A", b: "B" },
    { op: "addRightAngle", id: "raAEB", vertex: "E", arm1: "A", arm2: "B", size: 14 },
    { op: "addLabel", pointId: "A", text: "A", ox: -18, oy: 0 },
    { op: "addLabel", pointId: "B", text: "B", ox: 0, oy: -18 },
    { op: "addLabel", pointId: "C", text: "C", ox: 18, oy: 0 },
    { op: "addLabel", pointId: "D", text: "D", ox: 0, oy: 18 },
    { op: "addLabel", pointId: "E", text: "E", ox: 16, oy: 18 },
  ],
  stemSegments: [
    {
      text: {
        "zh-HK": "$AC$ 與 $BD$ 是圓 $ABCD$ 的兩直徑，相交於點 $E$",
        en: "The diameters $AC$ and $BD$ of the circle $ABCD$ intersect at the point $E$",
      },
      givenId: "g-diameters",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$\\angle AEB = 90^{\\circ}$",
        en: "$\\angle AEB = 90^{\\circ}$",
      },
      givenId: "g-right-angle",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$AC = 24\\,\\mathrm{cm}$",
        en: "$AC = 24\\,\\mathrm{cm}$",
      },
      givenId: "g-ac",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: {
        "zh-HK": "$\\triangle AEB$ 的面積是",
        en: "the area of $\\triangle AEB$ is",
      },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-diameters": {
      id: "g-diameters",
      caption: {
        "zh-HK": "AC 與 BD 是圓 ABCD 的兩條直徑，相交於 E",
        en: "AC and BD are two diameters of circle ABCD meeting at E",
      },
      circles: [{ centerId: "E", tone: "primary" }],
      segments: [
        { a: "A", b: "C", tone: "primary" },
        { a: "B", b: "D", tone: "primary" },
      ],
      points: [{ id: "E", tone: "primary" }],
    },
    "g-right-angle": {
      id: "g-right-angle",
      caption: {
        "zh-HK": "題幹已知 ∠AEB = 90°",
        en: "Given ∠AEB = 90°",
      },
      segments: [
        { a: "E", b: "A", tone: "primary" },
        { a: "E", b: "B", tone: "primary" },
      ],
      angles: [
        {
          vertex: "E",
          arm1: "A",
          arm2: "B",
          tone: "primary",
          rightAngle: true,
          radius: 18,
          label: "90°",
          labelOffset: [-6, -6],
        },
      ],
    },
    "g-ac": {
      id: "g-ac",
      caption: {
        "zh-HK": "題幹已知直徑 AC = 24 cm",
        en: "Given diameter AC = 24 cm",
      },
      segments: [
        {
          a: "A",
          b: "C",
          tone: "primary",
          label: "24 cm",
          labelOffset: [104, 24],
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-aeb",
    caption: {
      "zh-HK": "所求目標：△AEB 的面積",
      en: "Target: Area of △AEB",
    },
    polygons: [
      {
        points: ["A", "E", "B"],
        tone: "target",
        label: "?",
        labelOffset: [-8, -6],
      },
    ],
    segments: [
      { a: "A", b: "E", tone: "target" },
      { a: "E", b: "B", tone: "target" },
      { a: "A", b: "B", tone: "target" },
    ],
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求面積", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Backwards Planning (ZERO derived tone, ZERO computed numbers) ─
    {
      id: "s1-target-legs",
      phase: "setup",
      subtitle: {
        "zh-HK": "目標是直角 $\\triangle AEB$ 的面積；因 $\\angle AEB = 90^{\\circ}$，只要找齊兩條直角邊 $EA$ 與 $EB$ 就能直接算面積！",
        en: "Target is the area of right $\\triangle AEB$; since $\\angle AEB = 90^{\\circ}$, finding legs $EA$ and $EB$ solves it directly!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle AEB) = \\frac{1}{2} \\times EA \\times EB$",
        en: "$\\mathrm{Area}(\\triangle AEB) = \\frac{1}{2} \\times EA \\times EB$",
      },
      highlight: {
        id: "h-s1-target-legs",
        caption: {
          "zh-HK": "鎖定直角 △AEB 的底 EA 與高 EB",
          en: "Identify base EA and height EB of right △AEB",
        },
        polygons: [
          {
            points: ["A", "E", "B"],
            tone: "target",
            label: "?",
            labelOffset: [-8, -6],
          },
        ],
        segments: [
          { a: "E", b: "A", tone: "secondary", label: "?", labelOffset: [0, 24] },
          { a: "E", b: "B", tone: "secondary", label: "?", labelOffset: [24, 0] },
          { a: "A", b: "B", tone: "target" },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "primary",
            rightAngle: true,
            radius: 18,
            label: "90°",
            labelOffset: [-6, -6],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定底與高", en: "Identify Base & Height" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "primary",
            rightAngle: true,
            radius: 18,
          },
        ],
      },
    },
    {
      id: "s2-centre-checkpoint",
      phase: "setup",
      subtitle: {
        "zh-HK": "回到已知：$AC$ 與 $BD$ 是圓的兩條直徑且相交於 $E$，其中 $AC = 24\\,\\mathrm{cm}$。先判斷點 $E$ 的身分！",
        en: "Back to givens: diameters $AC$ and $BD$ meet at $E$, with $AC = 24\\,\\mathrm{cm}$. Identify point $E$ first!",
      },
      highlight: {
        id: "h-s2-centre-checkpoint",
        caption: {
          "zh-HK": "兩條直徑 AC 與 BD 相交於點 E",
          en: "Two diameters AC and BD intersect at point E",
        },
        circles: [{ centerId: "E", tone: "primary" }],
        segments: [
          {
            a: "A",
            b: "C",
            tone: "primary",
            label: "24 cm",
            labelOffset: [104, 24],
          },
          { a: "B", b: "D", tone: "secondary" },
        ],
        points: [{ id: "E", tone: "secondary" }],
      },
      callout: {
        custom: { "zh-HK": "兩直徑交點", en: "Intersection of Diameters" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2015-q21-centre",
        prompt: {
          "zh-HK": "兩條直徑 $AC$ 與 $BD$ 相交於 $E$，點 $E$ 必定是甚麼？",
          en: "Diameters $AC$ and $BD$ intersect at $E$. What must $E$ be?",
        },
        options: [
          {
            id: "opt-chord-mid",
            label: { "zh-HK": "弦 $AB$ 的中點", en: "Midpoint of chord $AB$" },
            correct: false,
            hint: {
              "zh-HK": "點 $E$ 不在弦 $AB$ 上，它位於兩條直徑的交匯處！",
              en: "Point $E$ is not on chord $AB$; it sits where the diameters cross!",
            },
          },
          {
            id: "opt-on-circle",
            label: { "zh-HK": "圓周上的一點", en: "A point on the circle" },
            correct: false,
            hint: {
              "zh-HK": "直徑穿過圓心，兩條直徑不會在圓周上相交。",
              en: "Diameters pass through the interior and do not meet on the rim.",
            },
          },
          {
            id: "opt-centre",
            label: { "zh-HK": "圓 $ABCD$ 的圓心", en: "Centre of circle $ABCD$" },
            correct: true,
            hint: {
              "zh-HK": "答對了！每條直徑必過圓心，所以交點 $E$ 是圓心，$EA$ 與 $EB$ 都是半徑！",
              en: "Spot on! Every diameter passes through the centre, so $E$ is the centre and $EA, EB$ are radii!",
            },
          },
        ],
      },
    },

    // ── Part 2: Atomic Forward Calculation (1 theorem/step per frame) ────────
    {
      id: "f1-radius-ea",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：兩條直徑 $AC$ 與 $BD$ 的交點 $E$ 必為圓心，因此半徑 $EA$ 等於直徑 $AC$ 的一半，得 $EA = 12\\,\\mathrm{cm}$！",
        en: "Step 1: The intersection $E$ of diameters $AC$ and $BD$ is the centre, so radius $EA$ is half of diameter $AC$, giving $EA = 12\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$EA = \\frac{AC}{2} = \\frac{24}{2} = 12\\,\\mathrm{cm}$",
        en: "$EA = \\frac{AC}{2} = \\frac{24}{2} = 12\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f1-radius-ea",
        caption: {
          "zh-HK": "由直徑 AC = 24 cm 求出半徑 EA = 12 cm",
          en: "Find radius EA = 12 cm from diameter AC = 24 cm",
        },
        circles: [{ centerId: "E", tone: "primary" }],
        segments: [
          {
            a: "A",
            b: "C",
            tone: "primary",
            label: "24 cm",
            labelOffset: [104, 24],
          },
          { a: "B", b: "D", tone: "primary" },
          {
            a: "E",
            b: "A",
            tone: "derived",
            tickCount: 1,
            label: "12 cm",
            labelOffset: [0, 24],
          },
        ],
        points: [{ id: "E", tone: "derived" }],
      },
      callout: {
        custom: { "zh-HK": "直徑交於圓心", en: "Diameters Meet at Centre" },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          {
            a: "E",
            b: "A",
            tone: "derived",
            strokeHidden: true,
            label: "12 cm",
            labelOffset: [0, 24],
          },
        ],
      },
    },
    {
      id: "f2-radius-eb",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：既然 $E$ 是圓心，$EA$ 與 $EB$ 都是同圓的半徑，長度相等，所以 $EB = EA = 12\\,\\mathrm{cm}$！",
        en: "Step 2: Since $E$ is the centre, $EA$ and $EB$ are radii of the same circle, so $EB = EA = 12\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$EB = EA = 12\\,\\mathrm{cm}$",
        en: "$EB = EA = 12\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f2-radius-eb",
        caption: {
          "zh-HK": "同圓半徑相等，得出 EB = EA = 12 cm",
          en: "Equal radii of the circle give EB = EA = 12 cm",
        },
        circles: [{ centerId: "E", tone: "primary" }],
        segments: [
          {
            a: "E",
            b: "A",
            tone: "primary",
            tickCount: 1,
            label: "12 cm",
            labelOffset: [0, 24],
          },
          {
            a: "E",
            b: "B",
            tone: "derived",
            tickCount: 1,
            label: "12 cm",
            labelOffset: [34, 0],
          },
        ],
        points: [{ id: "E", tone: "primary" }],
        arrows: [
          {
            from: { kind: "segment", a: "E", b: "A", offset: [0, 0] },
            to: { kind: "segment", a: "E", b: "B", offset: [0, 0] },
            tone: "derived",
            curve: 24,
          },
        ],
      },
      callout: {
        theorem: { zh: "半徑", en: "radii" },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          {
            a: "E",
            b: "B",
            tone: "derived",
            strokeHidden: true,
            label: "12 cm",
            labelOffset: [34, 0],
          },
        ],
      },
    },
    {
      id: "f3-final-area",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在直角 $\\triangle AEB$ 中，底 $EA = 12\\,\\mathrm{cm}$、高 $EB = 12\\,\\mathrm{cm}$，代入面積公式得 $72\\,\\mathrm{cm}^2$！（選 B）",
        en: "Step 3: In right $\\triangle AEB$, base $EA = 12\\,\\mathrm{cm}$ and height $EB = 12\\,\\mathrm{cm}$, giving an area of $72\\,\\mathrm{cm}^2$! (Ans: B)",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle AEB) = \\frac{1}{2} \\times 12 \\times 12 = 72\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle AEB) = \\frac{1}{2} \\times 12 \\times 12 = 72\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f3-final-area",
        caption: {
          "zh-HK": "求出 △AEB 的面積為 72 cm²",
          en: "Area of △AEB equals 72 cm²",
        },
        polygons: [
          {
            points: ["A", "E", "B"],
            tone: "target",
            label: "72 cm²",
            labelOffset: [-8, -6],
          },
        ],
        segments: [
          {
            a: "E",
            b: "A",
            tone: "primary",
            tickCount: 1,
            label: "12 cm",
            labelOffset: [0, 24],
          },
          {
            a: "E",
            b: "B",
            tone: "primary",
            tickCount: 1,
            label: "12 cm",
            labelOffset: [34, 0],
          },
          { a: "A", b: "B", tone: "target" },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "primary",
            rightAngle: true,
            radius: 18,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "直角三角形面積", en: "Area of Right △" },
        tone: "target",
      },
      persistOverlay: {
        polygons: [
          {
            points: ["A", "E", "B"],
            tone: "target",
            label: "72 cm²",
            labelOffset: [-8, -6],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "鎖定圓心", en: "Locate Centre" },
      text: {
        "zh-HK": "兩條直徑 $AC$ 與 $BD$ 必相交於圓心 $E$，因此 $EA$ 與 $EB$ 皆為半徑",
        en: "Diameters $AC$ and $BD$ must intersect at centre $E$, so $EA$ and $EB$ are both radii",
      },
    },
    {
      badge: { zh: "直角底高", en: "Right Legs" },
      text: {
        "zh-HK": "因 $\\angle AEB = 90^{\\circ}$，直接以兩條半徑 $EA, EB$ 作底與高即可算出 $\\triangle AEB$ 面積",
        en: "Since $\\angle AEB = 90^{\\circ}$, radii $EA$ and $EB$ serve directly as the base and height of $\\triangle AEB$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "無附圖圓形題先按題意畫出草圖：見到「兩條直徑相交於點 $E$」，立刻斷定 $E$ 是圓心，所有從 $E$ 連到圓周的線段（$EA, EB$）都是等長半徑 $r = 12\\,\\mathrm{cm}$，配合 $\\angle AEB = 90^{\\circ}$ 即可秒算面積 $72\\,\\mathrm{cm}^2$！",
    en: "For circle problems without a printed figure, sketch the geometry first: two diameters meeting at $E$ immediately identify $E$ as the centre, so $EA = EB = r = 12\\,\\mathrm{cm}$, and $\\angle AEB = 90^{\\circ}$ gives $\\mathrm{Area}(\\triangle AEB) = 72\\,\\mathrm{cm}^2$ straight away!",
  },
};
