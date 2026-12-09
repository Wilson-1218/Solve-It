import type { LabPrototype } from "../types.ts";

export const Q_2022_P2_Q22: LabPrototype = {
  id: "dse-2022-p2-q22",
  questionId: "dse-2022-p2-q22",
  wave: 9,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓內接四邊形 · 倒推找路",
    en: "Cyclic Quad · Backwards Plan",
  },
  title: {
    "zh-HK": "2022 P2 Q22 · 圓內接四邊形 · 直角三角形求邊長",
    en: "2022 P2 Q22 · Cyclic Quad · Right-Triangle Side Length",
  },
  topicTag: {
    "zh-HK": "cp-11 圓的基本性質",
    en: "cp-11 Basic Properties of Circles",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: {
        "zh-HK": "$ABC$ 是一個直角三角形，其中 $\\angle ABC = 90^{\\circ}$",
        en: "$ABC$ is a right-angled triangle with $\\angle ABC = 90^{\\circ}$",
      },
      givenId: "g-right-tri",
    },
    {
      text: {
        "zh-HK": "。令 $D$ 及 $E$ 分別是位於 $AC$ 及 $BC$ 上的點，使得 ",
        en: ". Let $D$ and $E$ be points lying on $AC$ and $BC$ respectively such that ",
      },
    },
    {
      text: {
        "zh-HK": "$ABED$ 是一個圓內接四邊形",
        en: "$ABED$ is a cyclic quadrilateral",
      },
      givenId: "g-cyclic",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$AB = 660\\,\\mathrm{cm}$、$AD = 572\\,\\mathrm{cm}$ 及 $BE = 275\\,\\mathrm{cm}$",
        en: "$AB = 660\\,\\mathrm{cm}$, $AD = 572\\,\\mathrm{cm}$ and $BE = 275\\,\\mathrm{cm}$",
      },
      givenId: "g-lengths",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$CD =$", en: "$CD =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-right-tri": {
      id: "g-right-tri",
      caption: {
        "zh-HK": "已知直角三角形 △ABC，其中 ∠ABC = 90°",
        en: "Given right-angled △ABC with ∠ABC = 90°",
      },
      polygons: [{ points: ["A", "B", "C"], tone: "primary" }],
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "B", b: "C", tone: "primary" },
        { a: "A", b: "C", tone: "primary" },
      ],
      angles: [
        { vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 14 },
      ],
    },
    "g-cyclic": {
      id: "g-cyclic",
      caption: {
        "zh-HK": "已知圓內接四邊形 ABED（四頂點共圓）",
        en: "Given cyclic quadrilateral ABED",
      },
      polygons: [{ points: ["A", "B", "E", "D"], tone: "secondary" }],
      segments: [
        { a: "A", b: "B", tone: "secondary" },
        { a: "B", b: "E", tone: "secondary" },
        { a: "E", b: "D", tone: "secondary" },
        { a: "D", b: "A", tone: "secondary" },
      ],
      points: [
        { id: "A", tone: "secondary" },
        { id: "B", tone: "secondary" },
        { id: "E", tone: "secondary" },
        { id: "D", tone: "secondary" },
      ],
    },
    "g-lengths": {
      id: "g-lengths",
      caption: {
        "zh-HK": "已知三條邊長：AB = 660 cm、AD = 572 cm、BE = 275 cm",
        en: "Given lengths: AB = 660 cm, AD = 572 cm, BE = 275 cm",
      },
      segments: [
        { a: "A", b: "B", tone: "primary", label: "660 cm", labelOffset: [-42, -18] },
        { a: "A", b: "D", tone: "primary", label: "572 cm", labelOffset: [0, 24] },
        { a: "B", b: "E", tone: "primary", label: "275 cm", labelOffset: [26, -28] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-cd",
    caption: { "zh-HK": "所求目標邊長 CD", en: "Target side length CD" },
    segments: [
      { a: "C", b: "D", tone: "target", label: "?", labelOffset: [0, 24] },
    ],
    points: [
      { id: "C", tone: "target" },
      { id: "D", tone: "target" },
    ],
  },
  targetLabel: {
    "zh-HK": "線段 $CD$ 的長度",
    en: "Length of $CD$",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求長", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (1 move / 1 theorem per frame, ZERO computed numbers!) ─
    {
      id: "s1-target",
      phase: "setup",
      subtitle: {
        "zh-HK": "鎖定目標邊 $CD$！題幹給了大直角 $\\triangle ABC$（$\\angle ABC = 90^{\\circ}$）、三條邊長及圓內接四邊形 $ABED$，先看 $CD$ 所在的 $\\triangle CDE$。",
        en: "Lock target edge $CD$! Given right $\\triangle ABC$ ($\\angle ABC = 90^{\\circ}$), three lengths, and cyclic quadrilateral $ABED$, focus on $\\triangle CDE$.",
      },
      formula: {
        "zh-HK": "目標：$CD$（已知 $AB = 660\\,\\mathrm{cm},\\; AD = 572\\,\\mathrm{cm},\\; BE = 275\\,\\mathrm{cm}$）",
        en: "Goal: $CD$ (given $AB = 660\\,\\mathrm{cm},\\; AD = 572\\,\\mathrm{cm},\\; BE = 275\\,\\mathrm{cm}$)",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "標出三組已知邊長與目標邊 CD",
          en: "Mark given side lengths and target edge CD",
        },
        segments: [
          { a: "A", b: "B", tone: "primary", label: "660 cm", labelOffset: [-42, -18] },
          { a: "A", b: "D", tone: "primary", label: "572 cm", labelOffset: [0, 24] },
          { a: "B", b: "E", tone: "primary", label: "275 cm", labelOffset: [26, -28] },
          { a: "C", b: "D", tone: "target", label: "?", labelOffset: [0, 24] },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 14 },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定目標邊 CD", en: "Lock target edge CD" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "B", tone: "primary", strokeHidden: true, label: "660 cm", labelOffset: [-42, -18] },
          { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "572 cm", labelOffset: [0, 24] },
          { a: "B", b: "E", tone: "primary", strokeHidden: true, label: "275 cm", labelOffset: [26, -28] },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 14 },
        ],
      },
    },
    {
      id: "s2-cyclic-90",
      phase: "setup",
      subtitle: {
        "zh-HK": "馬上啟動圓內接四邊形 $ABED$！$ADC$ 成一直線，由圓內接四邊形外角得 $\\angle CDE = \\angle ABE = 90^{\\circ}$，把直角直接搬到點 $D$！",
        en: "Use cyclic quadrilateral $ABED$! Since $ADC$ is straight, the exterior angle gives $\\angle CDE = \\angle ABE = 90^{\\circ}$, moving the right angle to $D$!",
      },
      formula: {
        "zh-HK": "$\\angle CDE = \\angle ABE = 90^{\\circ}$（且直線 $AC$ 上 $\\angle ADE = 90^{\\circ}$）",
        en: "$\\angle CDE = \\angle ABE = 90^{\\circ}$ (and $\\angle ADE = 90^{\\circ}$ on straight line $AC$)",
      },
      highlight: {
        id: "h-s2-cyclic-90",
        caption: {
          "zh-HK": "圓內接四邊形外角將 ∠ABE = 90° 搬至 ∠CDE",
          en: "Exterior angle of cyclic quad ABED copies 90° to ∠CDE",
        },
        polygons: [{ points: ["A", "B", "E", "D"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "B", b: "E", tone: "secondary" },
          { a: "E", b: "D", tone: "secondary" },
          { a: "D", b: "A", tone: "secondary" },
          { a: "D", b: "C", tone: "target" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 14 },
          { vertex: "D", arm1: "C", arm2: "E", tone: "secondary", rightAngle: true, radius: 14, label: "90°", labelOffset: [16, -12] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "A", arm2: "E", radius: 18, offset: [0, 10] },
            to: { kind: "angle", vertex: "D", arm1: "C", arm2: "E", radius: 18, offset: [-6, -12] },
            tone: "secondary",
            dashed: true,
            curve: 34,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓內接四邊形外角",
          en: "ext. ∠, cyclic quad.",
        },
        tone: "secondary",
      },
    },
    {
      id: "s3-sim-need-de",
      phase: "setup",
      subtitle: {
        "zh-HK": "$\\triangle CDE$ 與大 $\\triangle CBA$ 共用 $\\angle C$ 且同有直角，故 $\\triangle CDE \\sim \\triangle CBA$！已知 $BA = 660\\,\\mathrm{cm}$，只要先找到 $DE$ 便鎖定相似比！",
        en: "$\\triangle CDE$ and $\\triangle CBA$ share $\\angle C$ and a right angle, so $\\triangle CDE \\sim \\triangle CBA$! Since $BA = 660\\,\\mathrm{cm}$, finding $DE$ unlocks the ratio!",
      },
      formula: {
        "zh-HK": "$\\triangle CDE \\sim \\triangle CBA \\implies$ 只要先求 $DE$，便能與 $BA$ 組成相似比！",
        en: "$\\triangle CDE \\sim \\triangle CBA \\implies$ find $DE$ first to form the ratio $\\frac{DE}{BA}$!",
      },
      highlight: {
        id: "h-s3-sim-need-de",
        caption: {
          "zh-HK": "鎖定相似 △CDE ~ △CBA，倒推需先求邊 DE",
          en: "Lock similar △CDE ~ △CBA; need DE first",
        },
        polygons: [
          { points: ["C", "D", "E"], tone: "secondary" },
          { points: ["C", "B", "A"], tone: "primary", fillHidden: true },
        ],
        segments: [
          { a: "C", b: "D", tone: "target", label: "?", labelOffset: [0, 24] },
          { a: "D", b: "E", tone: "secondary", label: "DE = ?", labelOffset: [42, 4] },
          { a: "C", b: "E", tone: "secondary" },
          { a: "C", b: "B", tone: "primary" },
          { a: "A", b: "B", tone: "primary" },
          { a: "A", b: "C", tone: "primary" },
        ],
        angles: [
          { vertex: "C", arm1: "D", arm2: "E", tone: "secondary", radius: 42, label: "∠C", labelOffset: [-10, -2] },
          { vertex: "D", arm1: "C", arm2: "E", tone: "secondary", rightAngle: true, radius: 14 },
          { vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 14 },
        ],
      },
      callout: {
        theorem: {
          zh: "相似三角形 (AAA)",
          en: "AAA",
        },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2022-q22-aux",
        prompt: {
          "zh-HK": "動動腦：想利用 $AB$、$BE$、$AD$ 及兩個直角求出 $DE$，應在四邊形 $ABED$ 內連哪條線？",
          en: "Think: to find $DE$ using $AB$, $BE$, $AD$ and the two right angles, which line should we draw in $ABED$?",
        },
        options: [
          {
            id: "opt-bd",
            label: { "zh-HK": "連對角線 $BD$", en: "Join diagonal $BD$" },
            correct: false,
            hint: {
              "zh-HK": "連 $BD$ 會把兩個直角都切開，無法直接套用畢氏定理把 $AB$、$BE$ 與 $AD$、$DE$ 串起來！",
              en: "Joining $BD$ splits both right angles instead of keeping right triangles intact for Pythagoras!",
            },
          },
          {
            id: "opt-ae",
            label: { "zh-HK": "連對角線 $AE$", en: "Join diagonal $AE$" },
            correct: true,
            hint: {
              "zh-HK": "答對！$AE$ 正好同時是直角 $\\triangle ABE$ 與直角 $\\triangle ADE$ 的公共斜邊，連用兩次畢氏定理即出 $DE$！",
              en: "Spot on! $AE$ is the shared hypotenuse of right $\\triangle ABE$ and right $\\triangle ADE$, so two Pythagoras steps give $DE$!",
            },
          },
          {
            id: "opt-par",
            label: { "zh-HK": "過 $E$ 作 $AB$ 的平行線", en: "Draw a line through $E$ parallel to $AB$" },
            correct: false,
            hint: {
              "zh-HK": "額外作平行線會引入新未知點，試試直接連接四邊形 $ABED$ 的對角線保留兩個完整直角！",
              en: "A parallel line adds an extra unknown point — try a diagonal of $ABED$ that preserves both right angles!",
            },
          },
        ],
      },
    },
    {
      id: "s4-aux-ae",
      phase: "setup",
      subtitle: {
        "zh-HK": "畫出關鍵輔助線 $AE$！全題路線打通：先在直角 $\\triangle ABE$ 求 $AE$，再在直角 $\\triangle ADE$ 求 $DE$，最後用相似比一次解出 $CD$！",
        en: "Draw auxiliary diagonal $AE$! The full route is open: find $AE$ in right $\\triangle ABE$, then $DE$ in right $\\triangle ADE$, then solve $CD$ by similarity!",
      },
      formula: {
        "zh-HK": "路線：$\\triangle ABE \\to AE \\to \\triangle ADE \\to DE \\to \\triangle CDE \\sim \\triangle CBA \\to CD$",
        en: "Plan: $\\triangle ABE \\to AE \\to \\triangle ADE \\to DE \\to \\triangle CDE \\sim \\triangle CBA \\to CD$",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "A", b: "E", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s4-aux-ae",
        caption: {
          "zh-HK": "連輔助對角線 AE 串起兩個直角三角形",
          en: "Join auxiliary diagonal AE linking both right triangles",
        },
        polygons: [
          { points: ["A", "B", "E"], tone: "primary" },
          { points: ["A", "D", "E"], tone: "secondary" },
        ],
        segments: [
          {
            a: "A",
            b: "E",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 AE", en: "Join AE" },
            labelOffset: [16, 22],
          },
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "E", tone: "primary" },
          { a: "A", b: "D", tone: "secondary" },
          { a: "D", b: "E", tone: "secondary" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 14 },
          { vertex: "D", arm1: "A", arm2: "E", tone: "secondary", rightAngle: true, radius: 14 },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助線 AE", en: "Draw aux line AE" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "E", tone: "auxiliary", dashed: true },
        ],
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame!) ─────────
    {
      id: "f1-ae",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：在直角 $\\triangle ABE$ 中（$\\angle ABE = 90^{\\circ}$），以畢氏定理算出公共斜邊 $AE = 715\\,\\mathrm{cm}$！",
        en: "Step 1: In right-angled $\\triangle ABE$ ($\\angle ABE = 90^{\\circ}$), apply Pythagoras' theorem to find shared hypotenuse $AE = 715\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$AE = \\sqrt{660^2 + 275^2} = \\sqrt{511225} = 715\\,\\mathrm{cm}$",
        en: "$AE = \\sqrt{660^2 + 275^2} = \\sqrt{511225} = 715\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f1-ae",
        caption: {
          "zh-HK": "直角 △ABE 用畢氏定理得 AE = 715 cm",
          en: "Pythagoras in right △ABE gives AE = 715 cm",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived", label: "660 cm", labelOffset: [-42, -18] },
          { a: "B", b: "E", tone: "derived", label: "275 cm", labelOffset: [26, -28] },
          { a: "A", b: "E", tone: "derived", dashed: true, label: "715 cm", labelOffset: [16, 22] },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 14 },
        ],
      },
      callout: {
        theorem: {
          zh: "畢氏定理",
          en: "Pyth. theorem",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "E", tone: "derived", strokeHidden: true, label: "715 cm", labelOffset: [16, 22] },
        ],
      },
    },
    {
      id: "f2-ade-90",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：已知 $ABED$ 是圓內接四邊形且 $\\angle ABE = 90^{\\circ}$，由圓內接四邊形對角互補得 $\\angle ADE = 90^{\\circ}$！",
        en: "Step 2: Since $ABED$ is a cyclic quadrilateral with $\\angle ABE = 90^{\\circ}$, opposite angles give $\\angle ADE = 90^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle ADE = 180^{\\circ} - \\angle ABE = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$",
        en: "$\\angle ADE = 180^{\\circ} - \\angle ABE = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f2-ade-90",
        caption: {
          "zh-HK": "圓內接四邊形 ABED 對角得 ∠ADE = 90°",
          en: "Opposite angles of cyclic quad ABED give ∠ADE = 90°",
        },
        polygons: [{ points: ["A", "B", "E", "D"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "E", tone: "derived" },
          { a: "E", b: "D", tone: "derived" },
          { a: "D", b: "A", tone: "derived" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 14 },
          { vertex: "D", arm1: "A", arm2: "E", tone: "derived", rightAngle: true, radius: 14, label: "90°", labelOffset: [-18, -12] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "A", arm2: "E", radius: 18, offset: [2, 10] },
            to: { kind: "angle", vertex: "D", arm1: "A", arm2: "E", radius: 18, offset: [6, -12] },
            tone: "derived",
            curve: -28,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓內接四邊形對角",
          en: "opp. ∠s, cyclic quad.",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "derived", rightAngle: true, radius: 14 },
        ],
      },
    },
    {
      id: "f3-de",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在直角 $\\triangle ADE$ 中（$\\angle ADE = 90^{\\circ}$），斜邊 $AE = 715\\,\\mathrm{cm}$、$AD = 572\\,\\mathrm{cm}$，用畢氏定理求得 $DE = 429\\,\\mathrm{cm}$！",
        en: "Step 3: In right $\\triangle ADE$ ($\\angle ADE = 90^{\\circ}$), hypotenuse $AE = 715\\,\\mathrm{cm}$ and $AD = 572\\,\\mathrm{cm}$ give $DE = 429\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$DE = \\sqrt{715^2 - 572^2} = \\sqrt{184041} = 429\\,\\mathrm{cm}$",
        en: "$DE = \\sqrt{715^2 - 572^2} = \\sqrt{184041} = 429\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f3-de",
        caption: {
          "zh-HK": "直角 △ADE 用畢氏定理得 DE = 429 cm",
          en: "Pythagoras in right △ADE gives DE = 429 cm",
        },
        polygons: [{ points: ["A", "D", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "D", tone: "derived", label: "572 cm", labelOffset: [0, 24] },
          { a: "A", b: "E", tone: "derived", dashed: true, label: "715 cm", labelOffset: [16, 22] },
          { a: "D", b: "E", tone: "derived", label: "429 cm", labelOffset: [42, 4] },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "derived", rightAngle: true, radius: 14 },
        ],
      },
      callout: {
        theorem: {
          zh: "畢氏定理",
          en: "Pyth. theorem",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "D", b: "E", tone: "derived", strokeHidden: true, label: "429 cm", labelOffset: [42, 4] },
        ],
      },
    },
    {
      id: "f4-cde-90",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：因為 $ADC$ 是一條直線且 $\\angle ADE = 90^{\\circ}$，由直線上的鄰角互補，右邊的 $\\angle CDE$ 也是 $90^{\\circ}$！",
        en: "Step 4: Since $ADC$ is a straight line and $\\angle ADE = 90^{\\circ}$, adjacent angles on a straight line give $\\angle CDE = 90^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle CDE = 180^{\\circ} - \\angle ADE = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$",
        en: "$\\angle CDE = 180^{\\circ} - \\angle ADE = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f4-cde-90",
        caption: {
          "zh-HK": "直線 ADC 上的鄰角得 ∠CDE = 90°",
          en: "Adjacent angles on straight line ADC give ∠CDE = 90°",
        },
        segments: [
          { a: "A", b: "D", tone: "derived" },
          { a: "D", b: "C", tone: "derived" },
          { a: "D", b: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "secondary", rightAngle: true, radius: 14 },
          { vertex: "D", arm1: "C", arm2: "E", tone: "derived", rightAngle: true, radius: 14, label: "90°", labelOffset: [16, -12] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "A", arm2: "E", radius: 16, offset: [-4, -10] },
            to: { kind: "angle", vertex: "D", arm1: "C", arm2: "E", radius: 16, offset: [4, -10] },
            tone: "derived",
            curve: -34,
          },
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
          { vertex: "D", arm1: "C", arm2: "E", tone: "derived", rightAngle: true, radius: 14 },
        ],
      },
    },
    {
      id: "f5-sim-ratio",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：在 $\\triangle CDE$ 與 $\\triangle CBA$ 中，共用 $\\angle C$ 且 $\\angle CDE = \\angle CBA = 90^{\\circ}$，故兩三角形相似，邊長比為 $DE : BA = 429 : 660 = 13 : 20$！",
        en: "Step 5: $\\triangle CDE$ and $\\triangle CBA$ share $\\angle C$ and $\\angle CDE = \\angle CBA = 90^{\\circ}$, so they are similar with side ratio $DE : BA = 429 : 660 = 13 : 20$!",
      },
      formula: {
        "zh-HK": "$\\triangle CDE \\sim \\triangle CBA\\;(\\mathrm{AAA}) \\implies \\frac{DE}{BA} = \\frac{429}{660} = \\frac{13}{20}$",
        en: "$\\triangle CDE \\sim \\triangle CBA\\;(\\mathrm{AAA}) \\implies \\frac{DE}{BA} = \\frac{429}{660} = \\frac{13}{20}$",
      },
      highlight: {
        id: "h-f5-sim-ratio",
        caption: {
          "zh-HK": "相似三角形 △CDE ~ △CBA，相似比 DE : BA = 13 : 20",
          en: "Similar △CDE ~ △CBA with side ratio DE : BA = 13 : 20",
        },
        polygons: [
          { points: ["C", "D", "E"], tone: "derived" },
          { points: ["C", "B", "A"], tone: "secondary", fillHidden: true },
        ],
        segments: [
          { a: "C", b: "D", tone: "derived" },
          { a: "D", b: "E", tone: "derived", label: "429 cm", labelOffset: [42, 4] },
          { a: "C", b: "E", tone: "derived" },
          { a: "C", b: "B", tone: "secondary" },
          { a: "A", b: "B", tone: "secondary", label: "660 cm", labelOffset: [-42, -18] },
          { a: "A", b: "C", tone: "secondary" },
        ],
        angles: [
          { vertex: "C", arm1: "D", arm2: "E", tone: "derived", radius: 42, label: "∠C", labelOffset: [-10, -2] },
          { vertex: "D", arm1: "C", arm2: "E", tone: "derived", rightAngle: true, radius: 14 },
          { vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 14 },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "D", b: "E" },
            to: { kind: "segment", a: "A", b: "B" },
            tone: "derived",
            curve: 76,
            label: "13 : 20",
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "D", arm1: "A", arm2: "E" },
      ],
      callout: {
        theorem: {
          zh: "相似三角形 (AAA)",
          en: "AAA",
        },
        tone: "derived",
      },
    },
    {
      id: "f6-corr-sides",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 6 步：用 $\\triangle CDE \\sim \\triangle CBA$ 的對應邊比例 $\\frac{13}{20}$，把 $CB = CE + 275$ 與 $CA = CD + 572$ 代入，列出兩條一次方程！",
        en: "Step 6: Using the ratio $\\frac{13}{20}$ of corresponding sides in $\\triangle CDE \\sim \\triangle CBA$, substitute $CB = CE + 275$ and $CA = CD + 572$!",
      },
      formula: {
        "zh-HK": "$\\frac{CD}{CE + 275} = \\frac{13}{20},\\quad \\frac{CE}{CD + 572} = \\frac{13}{20}$",
        en: "$\\frac{CD}{CE + 275} = \\frac{13}{20},\\quad \\frac{CE}{CD + 572} = \\frac{13}{20}$",
      },
      highlight: {
        id: "h-f6-corr-sides",
        caption: {
          "zh-HK": "對應邊比例建立 CD 與 CE 的兩條線性方程",
          en: "Corresponding sides form two linear equations in CD and CE",
        },
        polygons: [
          { points: ["C", "D", "E"], tone: "derived" },
        ],
        segments: [
          { a: "C", b: "D", tone: "target", label: "CD", labelOffset: [0, 24] },
          { a: "C", b: "E", tone: "secondary", label: "CE", labelOffset: [24, -22] },
          { a: "D", b: "E", tone: "derived", label: "429 cm", labelOffset: [42, 4] },
          { a: "A", b: "D", tone: "primary", label: "572 cm", labelOffset: [0, 24] },
          { a: "B", b: "E", tone: "primary", label: "275 cm", labelOffset: [26, -28] },
          { a: "A", b: "B", tone: "primary", label: "660 cm", labelOffset: [-42, -18] },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "D", arm1: "A", arm2: "E" },
      ],
      callout: {
        theorem: {
          zh: "相似三角形對應邊",
          en: "corr. sides, ~ △s",
        },
        tone: "derived",
      },
    },
    {
      id: "f7-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 7 步：化簡得 $20\\,CD = 13\\,CE + 3575$ 與 $20\\,CE = 13\\,CD + 7436$，乘 $20$ 後代入消去 $CE$，即解出 $CD = 728\\,\\mathrm{cm}$！（選 C）",
        en: "Step 7: Cross-multiply to $20\\,CD = 13\\,CE + 3575$ and $20\\,CE = 13\\,CD + 7436$; eliminate $CE$ to obtain $CD = 728\\,\\mathrm{cm}$! (Ans: C)",
      },
      formula: {
        "zh-HK": "$400\\,CD = 169\\,CD + 168168$ $\\implies 231\\,CD = 168168 \\implies CD = 728\\,\\mathrm{cm}$",
        en: "$400\\,CD = 169\\,CD + 168168$ $\\implies 231\\,CD = 168168 \\implies CD = 728\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f7-final",
        caption: {
          "zh-HK": "得出所求邊長 CD = 728 cm",
          en: "Final answer CD = 728 cm",
        },
        segments: [
          { a: "C", b: "D", tone: "target", label: "728 cm", labelOffset: [0, 24] },
          { a: "D", b: "E", tone: "derived", label: "429 cm", labelOffset: [42, 4] },
          { a: "C", b: "E", tone: "secondary" },
        ],
        points: [
          { id: "C", tone: "target" },
          { id: "D", tone: "target" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "D", arm1: "A", arm2: "E" },
      ],
      callout: {
        custom: { "zh-HK": "消元解出 CD", en: "Solve for CD" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "C", b: "D", tone: "target", label: "728 cm", labelOffset: [0, 24] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "搬直角", en: "Copy 90°" },
      text: {
        "zh-HK": "由圓內接四邊形 $ABED$ 及 $\\angle ABC = 90^{\\circ}$ 得 $\\angle CDE = \\angle ADE = 90^{\\circ}$，進而鎖定相似 $\\triangle CDE \\sim \\triangle CBA$",
        en: "Cyclic quadrilateral $ABED$ and $\\angle ABC = 90^{\\circ}$ give $\\angle CDE = \\angle ADE = 90^{\\circ}$, locking $\\triangle CDE \\sim \\triangle CBA$",
      },
    },
    {
      badge: { zh: "雙畢氏橋", en: "Double Pyth." },
      text: {
        "zh-HK": "連對角線 $AE$ 作為兩直角三角形的公共斜邊，先求 $AE$ 再求 $DE$，配 $BA$ 得相似比 $13 : 20$ 即可解出 $CD$",
        en: "Join diagonal $AE$ as shared hypotenuse to find $AE$ then $DE$, pairing with $BA$ for ratio $13 : 20$ to solve $CD$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "見「大直角三角形內藏圓內接四邊形」：先用圓內接四邊形外角把 $90^{\\circ}$ 搬到內分點 $D$，再連公共斜邊 $AE$ 兩次畢氏定理求高 $DE$，最後靠 $\\triangle CDE \\sim \\triangle CBA$ 一次消元即得 $CD = 728\\,\\mathrm{cm}$！",
    en: "When a right triangle contains a cyclic quadrilateral, move the $90^{\\circ}$ angle to $D$, join shared hypotenuse $AE$ for two Pythagoras steps to get $DE$, and use $\\triangle CDE \\sim \\triangle CBA$ to solve $CD = 728\\,\\mathrm{cm}$!",
  },
};
