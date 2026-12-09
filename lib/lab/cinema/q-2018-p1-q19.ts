import type { LabPrototype } from "../types.ts";

export const Q_2018_P1_Q19: LabPrototype = {
  id: "dse-2018-p1-q19",
  questionId: "dse-2018-p1-q19",
  wave: 12,
  topicIds: ["cp-11", "cp-13"],
  strategy: "backward",
  badge: {
    "zh-HK": "坐標圓與內切圓 · 分部精解",
    en: "Coordinate Circle & Incircle",
  },
  title: {
    "zh-HK": "2018 P1 Q19 · 圓的方程 · 切線與鈍角三角形判斷",
    en: "2018 P1 Q19 · Circle Equation · Tangent & Obtuse Triangle Check",
  },
  topicTag: {
    "zh-HK": "cp-11 圓的基本性質 · cp-13 圓的方程",
    en: "cp-11 Basic Properties of Circles · cp-13 Equations of Circles",
  },
  /**
   * Schematic figure (exact incircle geometry: circle C centred at G with R = 72
   * is genuinely tangent to all three sides of △DEF, with ∠D = 28°, ∠E = 46°, ∠F = 106°).
   */
  customBaseOps: [
    { op: "addPoint", id: "G", x: 249.29, y: 319.07, marker: "x" },
    { op: "addPoint", id: "T", x: 199.28, y: 267.27 },
    { op: "addPoint", id: "D", x: 407.01, y: 66.67 },
    { op: "addPoint", id: "E", x: 77.26, y: 385.1 },
    { op: "addPoint", id: "F", x: 301.01, y: 392.91 },
    { op: "addPoint", id: "L1", x: 60.0, y: 401.77, hidden: true },
    { op: "addPoint", id: "L2", x: 424.27, y: 50.0, hidden: true },
    { op: "addCircle", id: "cirC", centerId: "G", throughId: "T" },
    { op: "addSegment", id: "sL1E", a: "L1", b: "E" },
    { op: "addSegment", id: "sED", a: "E", b: "D" },
    { op: "addSegment", id: "sDL2", a: "D", b: "L2" },
    { op: "addSegment", id: "sDF", a: "D", b: "F" },
    { op: "addSegment", id: "sEF", a: "E", b: "F" },
    { op: "addLabel", pointId: "G", text: "G", ox: 18, oy: 8 },
    { op: "addLabel", pointId: "T", text: "T", ox: -16, oy: -14 },
    { op: "addLabel", pointId: "D", text: "D", ox: 18, oy: 6 },
    { op: "addLabel", pointId: "E", text: "E", ox: 4, oy: 20 },
    { op: "addLabel", pointId: "F", text: "F", ox: 14, oy: 16 },
    { op: "addText", id: "txtL", x: 296.9, y: 139.7, text: "L", size: 17, italic: true },
    { op: "addText", id: "txtC", x: 298.5, y: 310.4, text: "C", size: 17, italic: true },
  ],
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
          a: "E",
          b: "D",
          tone: "primary",
          label: "L: kx − 5y − 21 = 0",
          labelOffset: [-76, -68],
        },
      ],
      points: [{ id: "T", tone: "primary" }],
    },
    "g-point-d": {
      id: "g-point-d",
      caption: {
        "zh-HK": "(b) 直線 L 經過點 D(18, 39)",
        en: "(b) Line L passes through D(18, 39)",
      },
      segments: [{ a: "E", b: "D", tone: "secondary" }],
      points: [
        { id: "D", tone: "primary", label: "(18, 39)", labelOffset: [-58, -14] },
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
    setup: { "zh-HK": "① 讀圖佈局", en: "① Map Strategy" },
    solve: { "zh-HK": "② 分部推演", en: "② Solve Parts (a)–(b)" },
  },
  frames: [
    // ── Part 1: Backwards Planning (ZERO derived tone, ZERO computed numbers) ─
    {
      id: "s1-tangent-radius",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "無附圖先畫示意圖：$L$ 切圓 $C$ 於唯一一點 $T$，因此把直線 $L$ 代入圓 $C$ 方程消元後只有重根，必有判別式 $\\Delta = 0$！",
        en: "Sketch the figure first: line $L$ touches circle $C$ at a single point $T$, so substituting $L$ into $C$ yields a repeated root and discriminant $\\Delta = 0$!",
      },
      formula: {
        "zh-HK": "$\\begin{cases} kx - 5y - 21 = 0 \\\\ (x-8)^2 + (y-2)^2 = r^2 \\end{cases} \\implies \\Delta = 0$",
        en: "$\\begin{cases} kx - 5y - 21 = 0 \\\\ (x-8)^2 + (y-2)^2 = r^2 \\end{cases} \\implies \\Delta = 0$",
      },
      unlockAuxOps: [
        { op: "addSegment", id: "auxGT", a: "G", b: "T", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s1-tangent-radius",
        caption: {
          "zh-HK": "切線 L 與圓 C 僅交於唯一一點 T，聯立方程必有 Δ = 0",
          en: "Tangent L meets circle C at a single point T, so Δ = 0",
        },
        circles: [{ centerId: "G", tone: "primary" }],
        segments: [
          { a: "E", b: "D", tone: "primary" },
          {
            a: "G",
            b: "T",
            tone: "auxiliary",
            dashed: true,
            label: "r",
            labelOffset: [22, -16],
          },
        ],
        angles: [
          {
            vertex: "T",
            arm1: "G",
            arm2: "D",
            tone: "primary",
            rightAngle: true,
            radius: 16,
          },
        ],
        points: [
          { id: "G", tone: "primary", label: "(8, 2)", labelOffset: [-42, 10] },
          { id: "D", tone: "primary", label: "(18, 39)", labelOffset: [-58, -14] },
          { id: "T", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "相切得判別式 Δ = 0", en: "Tangency gives Δ = 0" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "G", b: "T", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "T",
            arm1: "G",
            arm2: "D",
            tone: "primary",
            rightAngle: true,
            radius: 16,
          },
        ],
      },
    },
    {
      id: "s2-incentre-triangles",
      phase: "setup",
      partTag: "(b)(ii)",
      subtitle: {
        "zh-HK": "倒推 (b)(ii)：要判斷 $\\triangle DEF$ 是否鈍角，鎖定最大角 $\\angle DFE$！連 $GD$、$GE$ 建出兩個直角三角形 $\\triangle GTD$ 與 $\\triangle GTE$。",
        en: "Plan backwards for (b)(ii): target $\\angle DFE$! Join $GD$ and $GE$ to form right triangles $\\triangle GTD$ and $\\triangle GTE$.",
      },
      formula: {
        "zh-HK": "由 $G, D, E$ 坐標可算斜邊 $GD, GE$，配直角邊 $GT = r$ 求角",
        en: "Coordinates of $G, D, E$ give hypotenuses $GD, GE$ with leg $GT = r$",
      },
      unlockAuxOps: [
        { op: "addSegment", id: "auxGD", a: "G", b: "D", dashed: true, stroke: "#059669" },
        { op: "addSegment", id: "auxGE", a: "G", b: "E", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-incentre-triangles",
        caption: {
          "zh-HK": "連 GD、GE 構成直角 △GTD 與 △GTE，鎖定目標角 ∠DFE",
          en: "Join GD and GE to form right △GTD and △GTE; target ∠DFE",
        },
        circles: [{ centerId: "G", tone: "secondary" }],
        segments: [
          { a: "E", b: "D", tone: "primary" },
          { a: "G", b: "T", tone: "secondary", label: "r", labelOffset: [22, -16] },
          { a: "G", b: "D", tone: "auxiliary", dashed: true },
          { a: "G", b: "E", tone: "auxiliary", dashed: true },
          { a: "F", b: "D", tone: "target" },
          { a: "F", b: "E", tone: "target" },
        ],
        angles: [
          {
            vertex: "T",
            arm1: "G",
            arm2: "D",
            tone: "primary",
            rightAngle: true,
            radius: 16,
          },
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
      callout: {
        custom: { "zh-HK": "連內心建直角△", en: "Join In-centre for Right △s" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "G", b: "D", tone: "auxiliary", dashed: true },
          { a: "G", b: "E", tone: "auxiliary", dashed: true },
        ],
      },
    },
    {
      id: "s3-incentre-checkpoint",
      phase: "setup",
      partTag: "(b)(ii)",
      subtitle: {
        "zh-HK": "兩個直角三角形可求出 $\\angle GDT$ 與 $\\angle GET$，為何它們能直接推出 $\\triangle DEF$ 的內角？",
        en: "The two right triangles give $\\angle GDT$ and $\\angle GET$. Why do they yield the angles of $\\triangle DEF$?",
      },
      highlight: {
        id: "h-s3-incentre-checkpoint",
        caption: {
          "zh-HK": "圓 C 是 △DEF 內切圓，圓心 G 為內心",
          en: "Circle C is the incircle of △DEF, so centre G is the in-centre",
        },
        circles: [{ centerId: "G", tone: "primary" }],
        polygons: [{ points: ["D", "E", "F"], tone: "secondary", fillHidden: true }],
        segments: [
          { a: "D", b: "E", tone: "secondary" },
          { a: "D", b: "F", tone: "secondary" },
          { a: "E", b: "F", tone: "secondary" },
          { a: "G", b: "D", tone: "auxiliary", dashed: true },
          { a: "G", b: "E", tone: "auxiliary", dashed: true },
          { a: "G", b: "T", tone: "primary", label: "r", labelOffset: [22, -16] },
        ],
        angles: [
          { vertex: "D", arm1: "T", arm2: "G", tone: "secondary", radius: 64 },
          { vertex: "D", arm1: "G", arm2: "F", tone: "secondary", radius: 52 },
          { vertex: "E", arm1: "T", arm2: "G", tone: "secondary", radius: 44 },
          { vertex: "E", arm1: "G", arm2: "F", tone: "secondary", radius: 34 },
          { vertex: "F", arm1: "D", arm2: "E", tone: "target", radius: 32, label: "?" },
        ],
      },
      callout: {
        custom: { "zh-HK": "內心的關鍵性質", en: "Key Property of In-centre" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2018-p1-q19-incentre",
        prompt: {
          "zh-HK": "圓 $C$ 是 $\\triangle DEF$ 的內切圓，圓心 $G$ 為內心，這代表甚麼？",
          en: "Circle $C$ is the incircle of $\\triangle DEF$, so $G$ is the in-centre. What follows?",
        },
        options: [
          {
            id: "opt-perp",
            label: {
              "zh-HK": "$GD$ 與 $GE$ 必互相垂直",
              en: "$GD$ and $GE$ are perpendicular",
            },
            correct: false,
            hint: {
              "zh-HK": "內心到頂點的連線不一定垂直，想想內心是哪三條線的交點！",
              en: "Rays from the in-centre to vertices need not be perpendicular—which three lines meet there?",
            },
          },
          {
            id: "opt-equidist-v",
            label: {
              "zh-HK": "$G$ 到三頂點 $D, E, F$ 等距",
              en: "$G$ is equidistant from $D, E, F$",
            },
            correct: false,
            hint: {
              "zh-HK": "到三頂點等距的是外心；內切圓圓心到三邊等距！",
              en: "Equidistant from vertices is the circumcentre; the in-centre is equidistant from the sides!",
            },
          },
          {
            id: "opt-bisect",
            label: {
              "zh-HK": "$GD$ 與 $GE$ 平分 $\\angle D$ 與 $\\angle E$",
              en: "$GD$ and $GE$ bisect $\\angle D$ and $\\angle E$",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！內心是角平分線交點，所以 $\\angle D = 2\\angle GDT$、$\\angle E = 2\\angle GET$，即求得 $\\angle F$！",
              en: "Correct! The in-centre lies on the angle bisectors, so $\\angle D = 2\\angle GDT$ and $\\angle E = 2\\angle GET$, giving $\\angle F$!",
            },
          },
        ],
      },
    },

    // ── Part 2: Atomic Forward Calculation (1 theorem/step per frame) ────────
    {
      id: "f1-circle-eq",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "先寫 (a) 前半：圓 $C$ 圓心為 $G(8, 2)$、半徑為 $r$，直接代入圓的標準式即得方程！",
        en: "Start (a): circle $C$ has centre $G(8, 2)$ and radius $r$, giving its standard equation directly!",
      },
      formula: {
        "zh-HK": "$(x - 8)^2 + (y - 2)^2 = r^2$",
        en: "$(x - 8)^2 + (y - 2)^2 = r^2$",
      },
      highlight: {
        id: "h-f1-circle-eq",
        caption: {
          "zh-HK": "圓心 G(8, 2)、半徑 r 寫出圓 C 標準方程",
          en: "Standard equation of circle C with centre G(8, 2) and radius r",
        },
        circles: [{ centerId: "G", tone: "derived" }],
        segments: [
          { a: "G", b: "T", tone: "derived", label: "r", labelOffset: [22, -16] },
        ],
        points: [
          { id: "G", tone: "primary", label: "(8, 2)", labelOffset: [-42, 10] },
        ],
      },
      callout: {
        custom: { "zh-HK": "圓的標準方程", en: "Standard Form of Circle" },
        tone: "derived",
      },
    },
    {
      id: "f2-r2-in-k",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "由 $L$ 得 $y = \\frac{kx - 21}{5}$，代入圓 $C$ 並乘 $25$ 得 $(k^2 + 25)x^2 - (62k + 400)x + (2561 - 25r^2) = 0$；因相切只有唯一交點，令 $\\Delta = 0$ 即得以 $k$ 表示的 $r^2$！",
        en: "From $L$, $y = \\frac{kx - 21}{5}$; substitute into $C$ and multiply by $25$ to get $(k^2 + 25)x^2 - (62k + 400)x + (2561 - 25r^2) = 0$. Setting $\\Delta = 0$ yields $r^2$ in terms of $k$!",
      },
      formula: {
        "zh-HK": "$25(x - 8)^2 + (kx - 31)^2 = 25r^2$\n$\\Delta = 0 \\implies (k^2 + 25)r^2 = 64k^2 - 496k + 961$\n$\\implies r^2 = \\frac{64k^2 - 496k + 961}{k^2 + 25}$",
        en: "$25(x - 8)^2 + (kx - 31)^2 = 25r^2$\n$\\Delta = 0 \\implies (k^2 + 25)r^2 = 64k^2 - 496k + 961$\n$\\implies r^2 = \\frac{64k^2 - 496k + 961}{k^2 + 25}$",
      },
      highlight: {
        id: "h-f2-r2-in-k",
        caption: {
          "zh-HK": "聯立直線 L 與圓 C 的方程，令判別式 Δ = 0 求 r²",
          en: "Substitute tangent L into circle C and set Δ = 0 to find r²",
        },
        circles: [{ centerId: "G", tone: "primary" }],
        segments: [
          {
            a: "E",
            b: "D",
            tone: "primary",
            label: "L: kx − 5y − 21 = 0",
            labelOffset: [-76, -68],
          },
          { a: "G", b: "T", tone: "derived", label: "r", labelOffset: [22, -16] },
        ],
        angles: [
          {
            vertex: "T",
            arm1: "G",
            arm2: "D",
            tone: "primary",
            rightAngle: true,
            radius: 16,
          },
        ],
        points: [
          { id: "G", tone: "primary", label: "(8, 2)", labelOffset: [-42, 10] },
          { id: "T", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "聯立方程判別式 Δ = 0", en: "Simultaneous eq. + Δ = 0" },
        tone: "derived",
      },
    },
    {
      id: "f3-find-k-and-r",
      phase: "solve",
      partTag: "(b)(i)",
      subtitle: {
        "zh-HK": "進入 (b)(i)：將 $D(18, 39)$ 代入 $L$ 得 $18k - 195 - 21 = 0 \\implies k = 12$，代回 (a) 式立刻求得 $r^2 = 25$，故 $r = 5$！",
        en: "Part (b)(i): substitute $D(18, 39)$ into $L$ to get $18k - 216 = 0 \\implies k = 12$; into (a) gives $r^2 = 25$, so $r = 5$!",
      },
      formula: {
        "zh-HK": "$k = 12 \\implies r^2 = \\frac{(96 - 31)^2}{12^2 + 25} = \\frac{4225}{169} = 25 \\implies r = 5$",
        en: "$k = 12 \\implies r^2 = \\frac{(96 - 31)^2}{12^2 + 25} = \\frac{4225}{169} = 25 \\implies r = 5$",
      },
      highlight: {
        id: "h-f3-find-k-and-r",
        caption: {
          "zh-HK": "代 D(18, 39) 求得 k = 12，繼而得出 r = 5",
          en: "Substituting D(18, 39) gives k = 12, hence r = 5",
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
        angles: [
          {
            vertex: "T",
            arm1: "G",
            arm2: "D",
            tone: "primary",
            rightAngle: true,
            radius: 16,
          },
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
      id: "f4-e-and-distances",
      phase: "solve",
      partTag: "(b)(ii)",
      subtitle: {
        "zh-HK": "在 $12x - 5y - 21 = 0$ 令 $x = 0$ 得 $E(0, -4.2)$；用距離公式算出 $G(8, 2)$ 到 $D$、$E$ 的斜邊長 $GD$ 與 $GE$。",
        en: "Put $x = 0$ in $12x - 5y - 21 = 0$ to get $E(0, -4.2)$; the distance formula from $G(8, 2)$ gives $GD$ and $GE$.",
      },
      formula: {
        "zh-HK": "$E(0, -4.2)$；$GD = \\sqrt{10^2 + 37^2} = \\sqrt{1469}$，$GE = \\sqrt{8^2 + 6.2^2} = \\sqrt{102.44}$",
        en: "$E(0, -4.2)$; $GD = \\sqrt{10^2 + 37^2} = \\sqrt{1469}$, $GE = \\sqrt{8^2 + 6.2^2} = \\sqrt{102.44}$",
      },
      highlight: {
        id: "h-f4-e-and-distances",
        caption: {
          "zh-HK": "求出 E(0, −4.2) 及斜邊 GD = √1469、GE = √102.44",
          en: "Find E(0, −4.2) and hypotenuses GD = √1469, GE = √102.44",
        },
        segments: [
          { a: "E", b: "D", tone: "primary" },
          { a: "G", b: "D", tone: "derived", label: "√1469", labelOffset: [-42, -16] },
          { a: "G", b: "E", tone: "derived", label: "√102.44", labelOffset: [-14, -22] },
        ],
        points: [
          { id: "D", tone: "primary", label: "(18, 39)", labelOffset: [-58, -14] },
          { id: "E", tone: "derived", label: "(0, −4.2)", labelOffset: [88, 30] },
          { id: "G", tone: "primary", label: "(8, 2)", labelOffset: [-42, 10] },
        ],
      },
      callout: {
        custom: { "zh-HK": "截點與距離公式", en: "y-Intercept & Distance" },
        tone: "derived",
      },
    },
    {
      id: "f5-angle-d",
      phase: "solve",
      partTag: "(b)(ii)",
      subtitle: {
        "zh-HK": "在直角 $\\triangle GTD$ 中由正弦求得半角 $\\angle GDT \\approx 7.50^{\\circ}$；因內心線 $GD$ 平分 $\\angle D$，故 $\\angle EDF \\approx 15.0^{\\circ}$！",
        en: "In right $\\triangle GTD$, sine gives $\\angle GDT \\approx 7.50^{\\circ}$; since in-centre ray $GD$ bisects $\\angle D$, $\\angle EDF \\approx 15.0^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle GDT = \\arcsin\\frac{5}{\\sqrt{1469}} \\approx 7.50^{\\circ} \\implies \\angle EDF \\approx 15.0^{\\circ}$",
        en: "$\\angle GDT = \\arcsin\\frac{5}{\\sqrt{1469}} \\approx 7.50^{\\circ} \\implies \\angle EDF \\approx 15.0^{\\circ}$",
      },
      highlight: {
        id: "h-f5-angle-d",
        caption: {
          "zh-HK": "由直角 △GTD 與內心平分角得出 ∠EDF ≈ 15.0°",
          en: "Right △GTD and in-centre bisector give ∠EDF ≈ 15.0°",
        },
        polygons: [{ points: ["G", "T", "D"], tone: "secondary" }],
        segments: [
          { a: "G", b: "T", tone: "primary", label: "5", labelOffset: [20, -14] },
          { a: "G", b: "D", tone: "primary", label: "√1469", labelOffset: [-42, -16] },
          { a: "T", b: "D", tone: "primary" },
          { a: "D", b: "F", tone: "derived" },
        ],
        angles: [
          {
            vertex: "T",
            arm1: "G",
            arm2: "D",
            tone: "primary",
            rightAngle: true,
            radius: 16,
          },
          {
            vertex: "D",
            arm1: "E",
            arm2: "F",
            tone: "derived",
            radius: 56,
            label: "15.0°",
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "內心平分 ∠D", en: "In-centre Bisects ∠D" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "D",
            arm1: "E",
            arm2: "F",
            tone: "derived",
            radius: 56,
            label: "15.0°",
          },
        ],
      },
    },
    {
      id: "f6-angle-e",
      phase: "solve",
      partTag: "(b)(ii)",
      subtitle: {
        "zh-HK": "同理在直角 $\\triangle GTE$ 中得半角 $\\angle GET \\approx 29.60^{\\circ}$；因內心線 $GE$ 平分 $\\angle E$，故 $\\angle DEF \\approx 59.2^{\\circ}$！",
        en: "Similarly in right $\\triangle GTE$, $\\angle GET \\approx 29.60^{\\circ}$; since in-centre ray $GE$ bisects $\\angle E$, $\\angle DEF \\approx 59.2^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle GET = \\arcsin\\frac{5}{\\sqrt{102.44}} \\approx 29.60^{\\circ} \\implies \\angle DEF \\approx 59.2^{\\circ}$",
        en: "$\\angle GET = \\arcsin\\frac{5}{\\sqrt{102.44}} \\approx 29.60^{\\circ} \\implies \\angle DEF \\approx 59.2^{\\circ}$",
      },
      highlight: {
        id: "h-f6-angle-e",
        caption: {
          "zh-HK": "由直角 △GTE 與內心平分角得出 ∠DEF ≈ 59.2°",
          en: "Right △GTE and in-centre bisector give ∠DEF ≈ 59.2°",
        },
        polygons: [{ points: ["G", "T", "E"], tone: "secondary" }],
        segments: [
          { a: "G", b: "T", tone: "primary", label: "5", labelOffset: [20, -14] },
          { a: "G", b: "E", tone: "primary", label: "√102.44", labelOffset: [-14, -22] },
          { a: "T", b: "E", tone: "primary" },
          { a: "E", b: "F", tone: "derived" },
        ],
        angles: [
          {
            vertex: "T",
            arm1: "G",
            arm2: "E",
            tone: "primary",
            rightAngle: true,
            radius: 16,
          },
          {
            vertex: "E",
            arm1: "D",
            arm2: "F",
            tone: "derived",
            radius: 40,
            label: "59.2°",
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "內心平分 ∠E", en: "In-centre Bisects ∠E" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "E",
            arm1: "D",
            arm2: "F",
            tone: "derived",
            radius: 40,
            label: "59.2°",
          },
        ],
      },
    },
    {
      id: "f7-obtuse-verdict",
      phase: "solve",
      partTag: "(b)(ii)",
      subtitle: {
        "zh-HK": "由三角形內角和得 $\\angle DFE \\approx 105.8^{\\circ} > 90^{\\circ}$，故 $\\triangle DEF$ 是鈍角三角形！",
        en: "By angle sum of $\\triangle DEF$, $\\angle DFE \\approx 105.8^{\\circ} > 90^{\\circ}$, so $\\triangle DEF$ is obtuse-angled!",
      },
      formula: {
        "zh-HK": "$\\angle DFE \\approx 180^{\\circ} - 15.0^{\\circ} - 59.2^{\\circ} = 105.8^{\\circ} > 90^{\\circ}$",
        en: "$\\angle DFE \\approx 180^{\\circ} - 15.0^{\\circ} - 59.2^{\\circ} = 105.8^{\\circ} > 90^{\\circ}$",
      },
      highlight: {
        id: "h-f7-obtuse-verdict",
        caption: {
          "zh-HK": "由三角形內角和求得 ∠DFE ≈ 105.8° > 90°，確認為鈍角三角形",
          en: "Angle sum of △DEF gives ∠DFE ≈ 105.8° > 90°, confirming an obtuse-angled triangle",
        },
        polygons: [{ points: ["D", "E", "F"], tone: "target" }],
        segments: [
          { a: "D", b: "E", tone: "target" },
          { a: "D", b: "F", tone: "target" },
          { a: "E", b: "F", tone: "target" },
        ],
        angles: [
          { vertex: "D", arm1: "E", arm2: "F", tone: "primary", radius: 56, label: "15.0°" },
          { vertex: "E", arm1: "D", arm2: "F", tone: "primary", radius: 40, label: "59.2°" },
          { vertex: "F", arm1: "D", arm2: "E", tone: "target", radius: 32, label: "105.8°" },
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
      badge: { zh: "聯立判別", en: "Discriminant Δ=0" },
      text: {
        "zh-HK": "因 $L$ 切圓 $C$ 於唯一點 $T$，把直線 $L$ 代入圓 $C$ 方程整理成關於 $x$ 的二次方程，再令判別式 $\\Delta = 0$，即得以 $k$ 表示的 $r^2$。",
        en: "Since $L$ touches $C$ at one point $T$, substitute $L$ into $C$ to form a quadratic in $x$, then set $\\Delta = 0$ to express $r^2$ in terms of $k$.",
      },
    },
    {
      badge: { zh: "內心平分角", en: "In-centre Bisectors" },
      text: {
        "zh-HK": "內切圓圓心 $G$ 是 $\\triangle DEF$ 的內心，$GD, GE$ 分別平分 $\\angle D, \\angle E$；由直角 $\\triangle GTD, \\triangle GTE$ 求出 $\\angle D, \\angle E$ 後即判 $\\angle F$。",
        en: "Centre $G$ of the incircle is the in-centre of $\\triangle DEF$, so $GD, GE$ bisect $\\angle D, \\angle E$; right $\\triangle GTD, \\triangle GTE$ find $\\angle D, \\angle E$ and then $\\angle F$.",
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
    "zh-HK": "無附圖坐標圓題先畫草圖把切點 $T$ 與內心 $G$ 標出：按 HKDSE 課程處理直線與圓相切，把 $L$ 代入圓 $C$ 並令判別式「$\\Delta = 0$」即可求得 $r^2$；遇內切圓求角即連內心建直角三角形，先求半角再倍角，最後以三角形內角和確認 $\\angle DFE \\approx 105.8^{\\circ} > 90^{\\circ}$！",
    en: "For figureless coordinate-circle problems, sketch contact point $T$ and in-centre $G$ first: use simultaneous equations with $\\Delta = 0$ for tangency (following HKDSE syllabus), then join the in-centre to build right triangles, double the half-angles, and use the angle sum of $\\triangle DEF$ to confirm $\\angle DFE \\approx 105.8^{\\circ} > 90^{\\circ}$!",
  },
};
