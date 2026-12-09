import type { LabPrototype } from "../types.ts";

export const Q_2021_P2_Q19: LabPrototype = {
  id: "dse-2021-p2-q19",
  questionId: "dse-2021-p2-q19",
  wave: 15,
  topicIds: ["jr-22"],
  strategy: "backward",
  badge: {
    "zh-HK": "矩形相似全等 · 倒推找路",
    en: "Rectangle Proofs · Backwards Plan",
  },
  title: {
    "zh-HK": "2021 P2 Q19 · 矩形與垂線 · 三項幾何判斷",
    en: "2021 P2 Q19 · Rectangle & Perpendicular · Statements I–III",
  },
  topicTag: {
    "zh-HK": "jr-22 演繹幾何與三角形性質",
    en: "jr-22 Deductive Geometry & Triangle Properties",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$ABCD$ 是一矩形", en: "$ABCD$ is a rectangle" },
      givenId: "g-rect",
    },
    {
      text: { "zh-HK": "。設 ", en: ". Let " },
    },
    {
      text: {
        "zh-HK": "$E$ 為 $AC$ 上一點使 $BE \\perp AC$",
        en: "$E$ lie on $AC$ such that $BE \\perp AC$",
      },
      givenId: "g-perp",
    },
    {
      text: { "zh-HK": "。延長 $BE$ 至 $F$ 使 ", en: ". $BE$ is produced to $F$ with " },
    },
    {
      text: { "zh-HK": "$CF = AD$", en: "$CF = AD$" },
      givenId: "g-cf-ad",
    },
    {
      text: { "zh-HK": "，且 ", en: ", and " },
    },
    {
      text: { "zh-HK": "$BF$ 與 $CD$ 交於 $G$", en: "$BF$ meets $CD$ at $G$" },
      givenId: "g-g",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: { "zh-HK": "下列何者正確？", en: "Which of the following are true?" },
      isTarget: true,
    },
    {
      text: {
        "zh-HK":
          "　I. $\\angle DAE = \\angle DGF$　II. $\\triangle BCE \\sim \\triangle CGE$　III. $\\triangle BCE \\cong \\triangle FCE$",
        en: "  I. $\\angle DAE = \\angle DGF$   II. $\\triangle BCE \\sim \\triangle CGE$   III. $\\triangle BCE \\cong \\triangle FCE$",
      },
    },
  ],
  givenHighlights: {
    "g-rect": {
      id: "g-rect",
      caption: {
        "zh-HK": "已知 ABCD 是一矩形（對邊平行且相等，四個內角為 90°）",
        en: "Given ABCD is a rectangle (opposite sides parallel and equal, four 90° angles)",
      },
      polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "B", b: "C", tone: "primary", parallelCount: 1, tickCount: 1 },
        { a: "C", b: "D", tone: "primary" },
        { a: "A", b: "D", tone: "primary", parallelCount: 1, tickCount: 1 },
      ],
      angles: [
        { vertex: "C", arm1: "B", arm2: "D", tone: "primary", rightAngle: true, radius: 18 },
        { vertex: "D", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 18 },
      ],
    },
    "g-perp": {
      id: "g-perp",
      caption: {
        "zh-HK": "已知點 E 在對角線 AC 上，且 BE 垂直於 AC",
        en: "Given point E lies on diagonal AC with BE perpendicular to AC",
      },
      segments: [
        { a: "A", b: "C", tone: "primary" },
        { a: "B", b: "E", tone: "primary" },
      ],
      angles: [
        { vertex: "E", arm1: "B", arm2: "C", tone: "primary", rightAngle: true, radius: 15 },
      ],
      points: [{ id: "E", tone: "primary" }],
    },
    "g-cf-ad": {
      id: "g-cf-ad",
      caption: {
        "zh-HK": "已知將 BE 延長至 F，使線段 CF = AD",
        en: "Given BE is produced to F such that CF = AD",
      },
      segments: [
        { a: "C", b: "F", tone: "primary", tickCount: 1 },
        { a: "A", b: "D", tone: "primary", tickCount: 1 },
        { a: "B", b: "F", tone: "secondary" },
      ],
      points: [{ id: "F", tone: "primary" }],
    },
    "g-g": {
      id: "g-g",
      caption: {
        "zh-HK": "已知點 G 是直線 BF 與邊 CD 的交點",
        en: "Given G is the intersection of BF and CD",
      },
      segments: [
        { a: "B", b: "F", tone: "primary" },
        { a: "D", b: "C", tone: "primary" },
      ],
      points: [{ id: "G", tone: "primary" }],
    },
  },
  targetHighlight: {
    id: "h-target-stmts",
    caption: {
      "zh-HK": "逐一判斷敘述 I、II、III 是否正確",
      en: "Determine which of statements I, II, and III are true",
    },
    segments: [
      { a: "B", b: "C", tone: "primary" },
      { a: "C", b: "F", tone: "primary" },
      { a: "A", b: "C", tone: "secondary" },
      { a: "B", b: "F", tone: "secondary" },
    ],
    angles: [
      { vertex: "E", arm1: "B", arm2: "C", tone: "target", rightAngle: true, radius: 15 },
    ],
  },
  targetLabel: {
    "zh-HK": "判斷 I、II、III 何者正確",
    en: "Which of I, II, III are true",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 推導與驗證", en: "② Prove & Verify" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (ZERO derived tone, ZERO computed numbers!) ───────────
    {
      id: "s1-read-givens",
      phase: "setup",
      subtitle: {
        "zh-HK": "矩形 $ABCD$ 內 $BE \\perp AC$ 且 $CF = AD$，我們先找出核心樞紐。",
        en: "In rectangle $ABCD$, $BE \\perp AC$ and $CF = AD$.",
      },
      highlight: {
        id: "h-s1-read-givens",
        caption: {
          "zh-HK": "標出矩形對邊平行、垂線 BE ⊥ AC 及等長邊 CF = AD",
          en: "Mark parallel sides, BE ⊥ AC, and given CF = AD",
        },
        segments: [
          { a: "A", b: "D", tone: "primary", parallelCount: 1, tickCount: 1 },
          { a: "B", b: "C", tone: "primary", parallelCount: 1 },
          { a: "C", b: "F", tone: "primary", tickCount: 1 },
          { a: "A", b: "C", tone: "secondary" },
          { a: "B", b: "F", tone: "secondary" },
        ],
        angles: [
          { vertex: "E", arm1: "B", arm2: "C", tone: "primary", rightAngle: true, radius: 15 },
          { vertex: "C", arm1: "B", arm2: "D", tone: "primary", rightAngle: true, radius: 18 },
        ],
        points: [
          { id: "E", tone: "primary" },
          { id: "G", tone: "secondary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "梳理矩形與垂線已知", en: "Map rectangle givens" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          {
            a: "A",
            b: "D",
            tone: "primary",
            strokeHidden: true,
            parallelCount: 1,
            tickCount: 1,
          },
          {
            a: "B",
            b: "C",
            tone: "primary",
            strokeHidden: true,
            parallelCount: 1,
          },
          {
            a: "C",
            b: "F",
            tone: "primary",
            strokeHidden: true,
            tickCount: 1,
          },
        ],
        angles: [
          { vertex: "E", arm1: "B", arm2: "C", tone: "primary", rightAngle: true, radius: 15 },
        ],
      },
      checkpoint: {
        id: "cp-2021-q19-hub",
        prompt: {
          "zh-HK": "由 $CF = AD$ 與矩形性質，可直接連到哪兩邊相等？",
          en: "Which two sides match via $CF = AD$?",
        },
        options: [
          {
            id: "opt-cf-ab",
            label: { "zh-HK": "$CF = AB$", en: "$CF = AB$" },
            correct: false,
            hint: {
              "zh-HK": "矩形中 $AD$ 的對邊不是 $AB$，再看哪條邊與 $AD$ 相對。",
              en: "$AB$ is adjacent to $AD$, not opposite to $AD$.",
            },
          },
          {
            id: "opt-cf-ce",
            label: { "zh-HK": "$CF = CE$", en: "$CF = CE$" },
            correct: false,
            hint: {
              "zh-HK": "$CE$ 只是對角線的一部分，題目未給出它與 $AD$ 的關係。",
              en: "$CE$ is part of $AC$, not equal to side $AD$.",
            },
          },
          {
            id: "opt-cf-bc",
            label: { "zh-HK": "$CF = BC$", en: "$CF = BC$" },
            correct: true,
            hint: {
              "zh-HK": "答對！矩形對邊 $AD = BC$，立刻接通 $CF = BC$。",
              en: "Right! Opposite sides give $AD = BC$, so $CF = BC$.",
            },
          },
        ],
      },
    },
    {
      id: "s2-plan-angle-chain",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "先規劃敘述 I 與 II：設 $\\angle DAE = x$，沿平行邊 $AD \\parallel BC$ 把 $x$ 引進 $\\triangle BCE$，再經直角 $\\angle BCD$ 串聯 $\\triangle CGE$ 與 $\\angle DGF$！",
        en: "Plan I & II: let $\\angle DAE = x$. Follow $AD \\parallel BC$ into $\\triangle BCE$, then cross $\\angle BCD = 90^{\\circ}$ to $\\triangle CGE$ and $\\angle DGF$.",
      },
      formula: {
        "zh-HK":
          "$\\angle DAE = x \\longrightarrow \\triangle BCE$\n$\\longrightarrow \\triangle CGE \\longrightarrow \\angle DGF$",
        en: "$\\angle DAE = x \\longrightarrow \\triangle BCE$\n$\\longrightarrow \\triangle CGE \\longrightarrow \\angle DGF$",
      },
      highlight: {
        id: "h-s2-plan-angle-chain",
        caption: {
          "zh-HK": "規劃由 ∠DAE = x 經 △BCE 與 △CGE 追蹤至 ∠DGF 的角鏈",
          en: "Plan angle chain from ∠DAE = x through △BCE and △CGE to ∠DGF",
        },
        polygons: [
          { points: ["B", "C", "E"], tone: "secondary" },
          { points: ["C", "G", "E"], tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "D", tone: "primary", parallelCount: 1 },
          { a: "B", b: "C", tone: "primary", parallelCount: 1 },
          { a: "A", b: "C", tone: "secondary" },
          { a: "D", b: "C", tone: "secondary" },
          { a: "B", b: "F", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "E", tone: "target", radius: 34, label: "x" },
          { vertex: "G", arm1: "D", arm2: "F", tone: "target", radius: 28, label: "?" },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "A",
              arm1: "D",
              arm2: "E",
              radius: 34,
              offset: [18, -6],
            },
            to: {
              kind: "angle",
              vertex: "C",
              arm1: "B",
              arm2: "E",
              radius: 34,
              offset: [-16, 12],
            },
            tone: "secondary",
            dashed: true,
            curve: 52,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "規劃設角追蹤路線", en: "Plan angle-chasing chain" },
        tone: "secondary",
      },
      persistOverlay: {
        angles: [
          { vertex: "A", arm1: "D", arm2: "E", tone: "secondary", radius: 34, label: "x" },
        ],
      },
    },
    {
      id: "s3-plan-cong",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "再規劃敘述 III：$\\triangle BCE$ 與 $\\triangle FCE$ 分居垂線 $BF \\perp AC$ 兩側，共邊 $CE$ 且 $BC = AD = CF$，路線全通，進入下半場逐項驗證！",
        en: "Plan III: $\\triangle BCE$ and $\\triangle FCE$ lie on opposite sides of $AC \\perp BF$, sharing $CE$ with $BC = AD = CF$. Route ready — let's verify I, II, and III!",
      },
      formula: {
        "zh-HK":
          "$\\triangle BCE\\text{ 與 }\\triangle FCE\\text{：共邊 }CE$\n$\\text{斜邊 }BC = CF,\\; BF \\perp AC$",
        en: "$\\triangle BCE,\\; \\triangle FCE\\text{: common }CE$\n$BC = CF,\\; BF \\perp AC$",
      },
      highlight: {
        id: "h-s3-plan-cong",
        caption: {
          "zh-HK": "對照 △BCE 與 △FCE 的直角、公共邊 CE 與等長斜邊 BC = CF",
          en: "Compare △BCE and △FCE: right angles, common side CE, and BC = CF",
        },
        polygons: [
          { points: ["B", "C", "E"], tone: "secondary" },
          { points: ["F", "C", "E"], tone: "primary" },
        ],
        segments: [
          { a: "B", b: "C", tone: "primary", tickCount: 1 },
          { a: "C", b: "F", tone: "primary", tickCount: 1 },
          { a: "C", b: "E", tone: "secondary", tickCount: 2 },
          { a: "B", b: "E", tone: "secondary" },
          { a: "E", b: "F", tone: "primary" },
        ],
        angles: [
          { vertex: "E", arm1: "B", arm2: "C", tone: "primary", rightAngle: true, radius: 15 },
          { vertex: "E", arm1: "F", arm2: "C", tone: "secondary", rightAngle: true, radius: 15 },
        ],
      },
      callout: {
        custom: { "zh-HK": "對照兩直角三角形", en: "Compare right triangles" },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Proof Steps & Independent Checks of I, II, III ───────────────────────
    {
      id: "f1-alt-bce",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 1 步：矩形對邊 $AD \\parallel BC$，以對角線 $AC$ 為截線，由平行線內錯角得 $\\angle BCE = \\angle DAE = x$。",
        en: "Step 1: Since $AD \\parallel BC$ in rectangle $ABCD$ with transversal $AC$, alternate angles give $\\angle BCE = \\angle DAE = x$.",
      },
      formula: {
        "zh-HK": "$AD \\parallel BC$\n$\\implies \\angle BCE = \\angle DAE = x$",
        en: "$AD \\parallel BC$\n$\\implies \\angle BCE = \\angle DAE = x$",
      },
      highlight: {
        id: "h-f1-alt-bce",
        caption: {
          "zh-HK": "由 AD ∥ BC 的內錯角得 ∠BCE = ∠DAE = x",
          en: "Alternate angles on AD ∥ BC give ∠BCE = ∠DAE = x",
        },
        segments: [
          { a: "A", b: "D", tone: "primary", parallelCount: 1 },
          { a: "B", b: "C", tone: "primary", parallelCount: 1 },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "E", tone: "primary", radius: 34, label: "x" },
          { vertex: "C", arm1: "B", arm2: "E", tone: "derived", radius: 34, label: "x" },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "A",
              arm1: "D",
              arm2: "E",
              radius: 34,
              offset: [18, -6],
            },
            to: {
              kind: "angle",
              vertex: "C",
              arm1: "B",
              arm2: "E",
              radius: 34,
              offset: [-16, 12],
            },
            tone: "derived",
            curve: 52,
          },
        ],
      },
      callout: {
        theorem: { zh: "平行線內錯角", en: "alt. ∠s, // lines" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "C", arm1: "B", arm2: "E", tone: "derived", radius: 34, label: "x" },
        ],
      },
    },
    {
      id: "f2-cbe-angle-sum",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 2 步：在 $\\triangle BCE$ 內，已知 $\\angle BEC = 90^{\\circ}$ 與 $\\angle BCE = x$，由三角形內角和得 $\\angle CBE = 90^{\\circ} - x$。",
        en: "Step 2: In $\\triangle BCE$, $\\angle BEC = 90^{\\circ}$ and $\\angle BCE = x$, so angle sum of triangle gives $\\angle CBE = 90^{\\circ} - x$.",
      },
      formula: {
        "zh-HK": "$\\angle CBE = 180^{\\circ} - 90^{\\circ} - x$\n$\\implies \\angle CBE = 90^{\\circ} - x$",
        en: "$\\angle CBE = 180^{\\circ} - 90^{\\circ} - x$\n$\\implies \\angle CBE = 90^{\\circ} - x$",
      },
      highlight: {
        id: "h-f2-cbe-angle-sum",
        caption: {
          "zh-HK": "在直角 △BCE 中由三角形內角和得 ∠CBE = 90° − x",
          en: "Angle sum in right △BCE gives ∠CBE = 90° − x",
        },
        polygons: [{ points: ["B", "C", "E"], tone: "derived" }],
        segments: [
          { a: "B", b: "C", tone: "derived" },
          { a: "C", b: "E", tone: "derived" },
          { a: "B", b: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "E", arm1: "B", arm2: "C", tone: "primary", rightAngle: true, radius: 15 },
          { vertex: "C", arm1: "B", arm2: "E", tone: "primary", radius: 34, label: "x" },
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "derived",
            radius: 48,
            label: "90°−x",
            labelOffset: [-2, -2],
          },
        ],
      },
      callout: {
        theorem: { zh: "三角形內角和", en: "∠ sum of △" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "derived",
            radius: 48,
            label: "90°−x",
            labelOffset: [-2, -2],
          },
        ],
      },
    },
    {
      id: "f3-gce-rect",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 3 步：矩形內角 $\\angle BCD = 90^{\\circ}$，減去 $\\angle BCE = x$，立得相鄰角 $\\angle GCE = 90^{\\circ} - x$。",
        en: "Step 3: Since $\\angle BCD = 90^{\\circ}$ in rectangle $ABCD$, subtracting $\\angle BCE = x$ gives $\\angle GCE = 90^{\\circ} - x$.",
      },
      formula: {
        "zh-HK": "$\\angle BCD = 90^{\\circ},\\; \\angle BCE = x$\n$\\implies \\angle GCE = 90^{\\circ} - x$",
        en: "$\\angle BCD = 90^{\\circ},\\; \\angle BCE = x$\n$\\implies \\angle GCE = 90^{\\circ} - x$",
      },
      highlight: {
        id: "h-f3-gce-rect",
        caption: {
          "zh-HK": "由矩形內角 ∠BCD = 90° 減去 x 得 ∠GCE = 90° − x",
          en: "Rectangle corner ∠BCD = 90° minus x gives ∠GCE = 90° − x",
        },
        segments: [
          { a: "B", b: "C", tone: "primary" },
          { a: "D", b: "C", tone: "primary" },
          { a: "C", b: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "D", tone: "primary", rightAngle: true, radius: 18 },
          { vertex: "C", arm1: "B", arm2: "E", tone: "primary", radius: 34, label: "x" },
          {
            vertex: "C",
            arm1: "G",
            arm2: "E",
            tone: "derived",
            radius: 26,
            label: "90°−x",
            labelOffset: [38, -6],
          },
        ],
      },
      callout: {
        theorem: { zh: "長方形性質", en: "prop. of rectangle" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "C",
            arm1: "G",
            arm2: "E",
            tone: "derived",
            radius: 26,
            label: "90°−x",
            labelOffset: [38, -6],
          },
        ],
      },
    },
    {
      id: "f4-cge-angle-sum",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 4 步：因 $BE$ 延長經 $G$ 至 $F$，垂線 $BF \\perp AC$ 令 $\\angle CEG = 90^{\\circ}$；在 $\\triangle CGE$ 中由三角形內角和得 $\\angle CGE = x$。",
        en: "Step 4: Since $BF \\perp AC$ passes through $G$, $\\angle CEG = 90^{\\circ}$; angle sum in $\\triangle CGE$ then gives $\\angle CGE = x$.",
      },
      formula: {
        "zh-HK": "$\\angle CEG = 90^{\\circ},\\; \\angle GCE = 90^{\\circ} - x$\n$\\implies \\angle CGE = x$",
        en: "$\\angle CEG = 90^{\\circ},\\; \\angle GCE = 90^{\\circ} - x$\n$\\implies \\angle CGE = x$",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "E" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "E" },
      ],
      highlight: {
        id: "h-f4-cge-angle-sum",
        caption: {
          "zh-HK": "在直角 △CGE 中由三角形內角和得 ∠CGE = x",
          en: "Angle sum in right △CGE gives ∠CGE = x",
        },
        polygons: [{ points: ["C", "G", "E"], tone: "derived" }],
        segments: [
          { a: "C", b: "G", tone: "derived" },
          { a: "G", b: "E", tone: "derived" },
          { a: "C", b: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "E", arm1: "G", arm2: "C", tone: "primary", rightAngle: true, radius: 12 },
          {
            vertex: "C",
            arm1: "G",
            arm2: "E",
            tone: "primary",
            radius: 26,
            label: "90°−x",
            labelOffset: [38, -6],
          },
          {
            vertex: "G",
            arm1: "C",
            arm2: "E",
            tone: "derived",
            radius: 15,
            label: "x",
            labelOffset: [-4, -1],
          },
        ],
      },
      callout: {
        theorem: { zh: "三角形內角和", en: "∠ sum of △" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "E", arm1: "G", arm2: "C", tone: "primary", rightAngle: true, radius: 12 },
          {
            vertex: "G",
            arm1: "C",
            arm2: "E",
            tone: "derived",
            radius: 15,
            label: "x",
            labelOffset: [-4, -1],
          },
        ],
      },
    },
    {
      id: "f5-check-stmt-1",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "驗證敘述 I：直線 $DC$ 與 $BF$ 相交於 $G$，由對頂角得 $\\angle DGF = \\angle CGE = x = \\angle DAE$，故敘述 I 正確（✓）！",
        en: "Check Statement I: Lines $DC$ and $BF$ intersect at $G$, so vertically opposite angles give $\\angle DGF = \\angle CGE = x = \\angle DAE$ — Statement I is true (✓)!",
      },
      formula: {
        "zh-HK": "$\\angle DGF = \\angle CGE = x = \\angle DAE$\n$\\implies \\angle DAE = \\angle DGF$　（敘述 I ✓）",
        en: "$\\angle DGF = \\angle CGE = x = \\angle DAE$\n$\\implies \\angle DAE = \\angle DGF$  (I ✓)",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "E" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "G", arm2: "E" },
      ],
      highlight: {
        id: "h-f5-check-stmt-1",
        caption: {
          "zh-HK": "驗證敘述 I：對頂角得 ∠DGF = ∠CGE = x = ∠DAE（敘述 I ✓）",
          en: "Check Statement I: vert. opp. angles give ∠DGF = ∠CGE = x = ∠DAE (I ✓)",
        },
        segments: [
          { a: "D", b: "C", tone: "derived" },
          { a: "B", b: "F", tone: "derived" },
          { a: "A", b: "D", tone: "primary" },
          { a: "A", b: "C", tone: "primary" },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "E", tone: "primary", radius: 34, label: "x" },
          {
            vertex: "G",
            arm1: "C",
            arm2: "E",
            tone: "primary",
            radius: 15,
            label: "x",
            labelOffset: [-4, -1],
          },
          { vertex: "G", arm1: "D", arm2: "F", tone: "derived", radius: 28, label: "x" },
        ],
      },
      callout: {
        theorem: { zh: "對頂角", en: "vert. opp. ∠s" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "G", arm1: "D", arm2: "F", tone: "derived", radius: 28, label: "x" },
        ],
      },
    },
    {
      id: "f6-check-stmt-2",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "驗證敘述 II：對照 $\\triangle BCE$ 與 $\\triangle CGE$，三組對應角同為 $90^{\\circ} - x$、$x$ 及 $90^{\\circ}$，由 AAA 證得相似，故敘述 II 正確（✓）！",
        en: "Check Statement II: In $\\triangle BCE$ and $\\triangle CGE$, all three pairs of corresponding angles match ($90^{\\circ} - x$, $x$, $90^{\\circ}$), proving similarity by AAA — Statement II is true (✓)!",
      },
      formula: {
        "zh-HK":
          "$\\angle CBE = \\angle GCE = 90^{\\circ} - x$\n$\\angle BCE = \\angle CGE = x$\n$\\angle BEC = \\angle CEG = 90^{\\circ}$\n$\\implies \\triangle BCE \\sim \\triangle CGE\\;(\\text{AAA})$　（敘述 II ✓）",
        en: "$\\angle CBE = \\angle GCE = 90^{\\circ} - x$\n$\\angle BCE = \\angle CGE = x$\n$\\angle BEC = \\angle CEG = 90^{\\circ}$\n$\\implies \\triangle BCE \\sim \\triangle CGE\\;(\\text{AAA})$  (II ✓)",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "G", arm1: "D", arm2: "F" },
      ],
      highlight: {
        id: "h-f6-check-stmt-2",
        caption: {
          "zh-HK": "驗證敘述 II：三組對應角全等，由 AAA 證得 △BCE ~ △CGE（敘述 II ✓）",
          en: "Check Statement II: three matching angle pairs prove △BCE ~ △CGE by AAA (II ✓)",
        },
        polygons: [
          { points: ["B", "C", "E"], tone: "primary" },
          { points: ["C", "G", "E"], tone: "derived" },
        ],
        segments: [
          { a: "B", b: "C", tone: "primary" },
          { a: "B", b: "E", tone: "primary" },
          { a: "C", b: "E", tone: "derived" },
          { a: "C", b: "G", tone: "derived" },
          { a: "G", b: "E", tone: "derived" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "primary",
            radius: 48,
            label: "90°−x",
            labelOffset: [-2, -2],
          },
          {
            vertex: "C",
            arm1: "G",
            arm2: "E",
            tone: "derived",
            radius: 26,
            label: "90°−x",
            labelOffset: [38, -6],
          },
          { vertex: "C", arm1: "B", arm2: "E", tone: "primary", radius: 34, label: "x" },
          {
            vertex: "G",
            arm1: "C",
            arm2: "E",
            tone: "derived",
            radius: 15,
            label: "x",
            labelOffset: [-4, -1],
          },
          { vertex: "E", arm1: "B", arm2: "C", tone: "primary", rightAngle: true, radius: 15 },
          { vertex: "E", arm1: "G", arm2: "C", tone: "derived", rightAngle: true, radius: 12 },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形 (AAA)", en: "AAA" },
        tone: "derived",
      },
    },
    {
      id: "f7-bc-equals-fc",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 7 步：轉看敘述 III 所需的等邊——由矩形對邊相等得 $BC = AD$，配合題設 $CF = AD$，立得兩斜邊 $BC = FC$。",
        en: "Step 7: For Statement III, opposite sides of rectangle $ABCD$ give $BC = AD$; together with given $CF = AD$, we get $BC = FC$.",
      },
      formula: {
        "zh-HK": "$BC = AD,\\; CF = AD$\n$\\implies BC = FC$",
        en: "$BC = AD,\\; CF = AD$\n$\\implies BC = FC$",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "B", arm2: "E" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "G", arm2: "E" },
        { kind: "angle", vertex: "G", arm1: "C", arm2: "E" },
        { kind: "angle", vertex: "G", arm1: "D", arm2: "F" },
      ],
      highlight: {
        id: "h-f7-bc-equals-fc",
        caption: {
          "zh-HK": "由矩形對邊 BC = AD 配合題設 CF = AD 得 BC = FC",
          en: "Opposite sides BC = AD and given CF = AD give BC = FC",
        },
        segments: [
          { a: "A", b: "D", tone: "primary", tickCount: 1 },
          { a: "B", b: "C", tone: "derived", tickCount: 1 },
          { a: "C", b: "F", tone: "derived", tickCount: 1 },
        ],
      },
      callout: {
        theorem: { zh: "長方形性質", en: "prop. of rectangle" },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "B", b: "C", tone: "derived", strokeHidden: true, tickCount: 1 },
        ],
      },
    },
    {
      id: "f8-check-stmt-3",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "驗證敘述 III：對照 $\\triangle BCE$ 與 $\\triangle FCE$，直角 $\\angle BEC = \\angle FEC = 90^{\\circ}$、斜邊 $BC = FC$、公共邊 $CE = CE$，由 RHS 證得全等，故敘述 III 正確（✓）！",
        en: "Check Statement III: In $\\triangle BCE$ and $\\triangle FCE$, $\\angle BEC = \\angle FEC = 90^{\\circ}$, hypotenuses $BC = FC$, and common side $CE = CE$ prove congruence by RHS — Statement III is true (✓)!",
      },
      formula: {
        "zh-HK":
          "$\\angle BEC = \\angle FEC = 90^{\\circ}$\n$BC = FC,\\; CE = CE$\n$\\implies \\triangle BCE \\cong \\triangle FCE\\;(\\text{RHS})$　（敘述 III ✓）",
        en: "$\\angle BEC = \\angle FEC = 90^{\\circ}$\n$BC = FC,\\; CE = CE$\n$\\implies \\triangle BCE \\cong \\triangle FCE\\;(\\text{RHS})$  (III ✓)",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "B", arm2: "E" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "G", arm2: "E" },
        { kind: "angle", vertex: "G", arm1: "C", arm2: "E" },
        { kind: "angle", vertex: "G", arm1: "D", arm2: "F" },
      ],
      highlight: {
        id: "h-f8-check-stmt-3",
        caption: {
          "zh-HK": "驗證敘述 III：直角、等斜邊 BC = FC 與公共邊 CE 證得 △BCE ≅ △FCE（RHS，敘述 III ✓）",
          en: "Check Statement III: right angles, BC = FC, and common side CE prove △BCE ≅ △FCE by RHS (III ✓)",
        },
        polygons: [
          { points: ["B", "C", "E"], tone: "primary" },
          { points: ["F", "C", "E"], tone: "derived" },
        ],
        segments: [
          { a: "B", b: "C", tone: "primary", tickCount: 1 },
          { a: "B", b: "E", tone: "primary" },
          { a: "C", b: "E", tone: "derived", tickCount: 2 },
          { a: "C", b: "F", tone: "derived", tickCount: 1 },
          { a: "E", b: "F", tone: "derived" },
        ],
        angles: [
          { vertex: "E", arm1: "B", arm2: "C", tone: "primary", rightAngle: true, radius: 15 },
          { vertex: "E", arm1: "F", arm2: "C", tone: "derived", rightAngle: true, radius: 15 },
        ],
      },
      callout: {
        theorem: { zh: "全等三角形 (RHS)", en: "RHS" },
        tone: "derived",
      },
    },
    {
      id: "f9-final-answer",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "總結三項判斷：I ✓、II ✓、III ✓，三項敘述全部正確，對應選擇題答案 D（I、II 及 III）！",
        en: "Combining all three checks: I ✓, II ✓, III ✓ — all three statements are true, giving Option D (I, II and III)!",
      },
      formula: {
        "zh-HK": "I ✓、II ✓、III ✓\n$\\implies$ 全部正確（選項 D）",
        en: "I ✓, II ✓, III ✓\n$\\implies$ All three are true (Option D)",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "B", arm2: "E" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "G", arm2: "E" },
        { kind: "angle", vertex: "G", arm1: "C", arm2: "E" },
      ],
      highlight: {
        id: "h-f9-final-answer",
        caption: {
          "zh-HK": "結論：敘述 I、II 及 III 全部正確（選項 D）",
          en: "Conclusion: Statements I, II, and III are all true (Option D)",
        },
        polygons: [
          { points: ["B", "C", "E"], tone: "primary" },
          { points: ["C", "G", "E"], tone: "secondary" },
          { points: ["F", "C", "E"], tone: "derived" },
        ],
        segments: [
          { a: "B", b: "C", tone: "primary", tickCount: 1 },
          { a: "C", b: "F", tone: "derived", tickCount: 1 },
          { a: "A", b: "C", tone: "secondary" },
          { a: "B", b: "F", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "E", tone: "target", radius: 34, label: "x" },
          { vertex: "G", arm1: "D", arm2: "F", tone: "target", radius: 28, label: "x" },
          { vertex: "E", arm1: "B", arm2: "C", tone: "primary", rightAngle: true, radius: 15 },
          { vertex: "E", arm1: "F", arm2: "C", tone: "derived", rightAngle: true, radius: 15 },
        ],
      },
      callout: {
        custom: { "zh-HK": "答案 D · I、II 及 III", en: "Answer D · I, II and III" },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "設角串連 I、II", en: "Angle Chain for I & II" },
      text: {
        "zh-HK":
          "設 $\\angle DAE = x$，由 $AD \\parallel BC$、直角 $\\angle BCD$ 與垂線 $BF \\perp AC$ 把 $x$ 與 $90^{\\circ} - x$ 推進 $\\triangle BCE$ 與 $\\triangle CGE$，一舉解開 I（對頂角）與 II（AAA 相似）。",
        en: "Let $\\angle DAE = x$. Use $AD \\parallel BC$, $\\angle BCD = 90^{\\circ}$, and $BF \\perp AC$ to carry $x$ and $90^{\\circ} - x$ through $\\triangle BCE$ and $\\triangle CGE$, unlocking both I (vert. opp. angles) and II (AAA similarity).",
      },
    },
    {
      badge: { zh: "等斜邊證 III", en: "Hypotenuse Link for III" },
      text: {
        "zh-HK":
          "由矩形對邊 $BC = AD$ 接通已知 $CF = AD$ 得 $BC = FC$，配合 $\\angle BEC = \\angle FEC = 90^{\\circ}$ 與公共邊 $CE$，直接以 RHS 證得 $\\triangle BCE \\cong \\triangle FCE$。",
        en: "Combine opposite sides $BC = AD$ with given $CF = AD$ to get $BC = FC$; with $\\angle BEC = \\angle FEC = 90^{\\circ}$ and common side $CE$, RHS proves $\\triangle BCE \\cong \\triangle FCE$.",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK":
      "矩形配對角線垂線時，只要把其中一個銳角設為 $x$，所有相關直角三角形的銳角便只會交替出現 $x$ 與 $90^{\\circ} - x$：由此秒證 I（對頂角 $\\angle DGF = \\angle CGE = x = \\angle DAE$）與 II（$\\triangle BCE \\sim \\triangle CGE$，AAA）；再用矩形對邊等長把 $CF = AD$ 轉成等斜邊 $BC = FC$，配合公共邊 $CE$ 與直角，立刻以 RHS 拿下 III，穩選答案 D！",
    en: "When a perpendicular meets a rectangle's diagonal, letting one acute angle be $x$ turns every related acute angle into $x$ or $90^{\\circ} - x$: this immediately proves I (vertically opposite angles) and II ($\\triangle BCE \\sim \\triangle CGE$ by AAA). Translating $CF = AD$ into equal hypotenuses $BC = FC$ with common side $CE$ and right angles at $E$ finishes III by RHS, confirming Option D!",
  },
};
