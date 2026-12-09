import type { LabPrototype } from "../types.ts";

export const Q_2020_P2_Q19: LabPrototype = {
  id: "dse-2020-p2-q19",
  questionId: "dse-2020-p2-q19",
  wave: 14,
  topicIds: ["jr-19"],
  strategy: "backward",
  badge: {
    "zh-HK": "平行線求角 · 倒推找路",
    en: "Parallel Lines · Backwards Plan",
  },
  title: {
    "zh-HK": "2020 P2 Q19 · 平行線求角 · 三角關係判斷",
    en: "2020 P2 Q19 · Parallel Lines · Angle Relation Check",
  },
  topicTag: {
    "zh-HK": "jr-19 與直線及直線圖形相關的角",
    en: "jr-19 Angles related to Straight Lines & Rectilinear Figures",
  },
  stemSegments: [
    {
      text: { "zh-HK": "根據", en: "According to " },
    },
    {
      text: { "zh-HK": "該圖", en: "the figure" },
      givenId: "g-figure",
    },
    {
      text: { "zh-HK": "，", en: ", " },
    },
    {
      text: {
        "zh-HK": "下列何者必為正確？",
        en: "which of the following must be true?",
      },
      isTarget: true,
    },
    {
      text: {
        "zh-HK":
          "　I. $u-v+w=0^{\\circ}$　II. $u+v-w=180^{\\circ}$　III. $u+v+w=450^{\\circ}$",
        en: "  I. $u-v+w=0^{\\circ}$   II. $u+v-w=180^{\\circ}$   III. $u+v+w=450^{\\circ}$",
      },
    },
  ],
  givenHighlights: {
    "g-figure": {
      id: "g-figure",
      caption: {
        "zh-HK": "圖中已知上下兩直線平行，以及標示角 u、優角 v 與角 w",
        en: "Given two parallel lines and marked angles u, reflex v, and w",
      },
      segments: [
        { a: "P", b: "T", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
        { a: "S", b: "R", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
        { a: "P", b: "Q", tone: "secondary" },
        { a: "Q", b: "R", tone: "secondary" },
      ],
      angles: [
        { vertex: "P", arm1: "T", arm2: "Q", tone: "primary", radius: 72.8 },
        { vertex: "Q", arm1: "P", arm2: "R", tone: "primary", radius: 25.2, reflex: true },
        { vertex: "R", arm1: "Q", arm2: "S", tone: "primary", radius: 30.8 },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-uvw",
    caption: {
      "zh-HK": "求角 u、優角 v 與角 w 必滿足的關係式，逐一判斷 I、II、III",
      en: "Find the identity linking u, reflex v, and w to test I, II, and III",
    },
    segments: [
      { a: "P", b: "T", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
      { a: "S", b: "R", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
      { a: "P", b: "Q", tone: "target" },
      { a: "Q", b: "R", tone: "target" },
    ],
    angles: [
      {
        vertex: "P",
        arm1: "T",
        arm2: "Q",
        tone: "target",
        radius: 72.8,
        labelOffset: [20, 0],
      },
      {
        vertex: "Q",
        arm1: "P",
        arm2: "R",
        tone: "target",
        radius: 25.2,
        reflex: true,
        labelOffset: [0, 32],
      },
      {
        vertex: "R",
        arm1: "Q",
        arm2: "S",
        tone: "target",
        radius: 30.8,
        labelOffset: [-24, -14],
      },
    ],
  },
  targetLabel: {
    "zh-HK": "判斷 I、II、III 何者必真",
    en: "Which of I, II, III must be true",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 推導與判斷", en: "② Derive & Verify" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (ZERO derived tone, ZERO computed numbers!) ─
    {
      id: "s1-spot-gap",
      phase: "setup",
      subtitle: {
        "zh-HK": "上下兩線平行，但優角 $v$ 夾在右方轉折點，未直接連通 $u$ 與 $w$。",
        en: "Top & bottom lines are parallel, but reflex $v$ sits isolated.",
      },
      highlight: {
        id: "h-s1-spot-gap",
        caption: {
          "zh-HK": "觀察上下平行線與三個已知角 u、優角 v、w 的相對位置",
          en: "Observe the parallel lines and the three marked angles u, reflex v, and w",
        },
        segments: [
          { a: "P", b: "T", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
          { a: "S", b: "R", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
          { a: "P", b: "Q", tone: "secondary" },
          { a: "Q", b: "R", tone: "secondary" },
        ],
        angles: [
          { vertex: "P", arm1: "T", arm2: "Q", tone: "primary", radius: 72.8 },
          { vertex: "Q", arm1: "P", arm2: "R", tone: "target", radius: 25.2, reflex: true },
          { vertex: "R", arm1: "Q", arm2: "S", tone: "primary", radius: 30.8 },
        ],
      },
      callout: {
        custom: { "zh-HK": "觀察優角 v 的位置", en: "Spot reflex angle v" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          {
            a: "P",
            b: "T",
            tone: "primary",
            strokeHidden: true,
            parallelCount: 1,
            parallelPos: 0.64,
          },
          {
            a: "S",
            b: "R",
            tone: "primary",
            strokeHidden: true,
            parallelCount: 1,
            parallelPos: 0.64,
          },
        ],
      },
      checkpoint: {
        id: "cp-2020-q19-aux",
        prompt: {
          "zh-HK": "動動腦：怎樣連通 $u$、$v$ 與 $w$？",
          en: "How do we link $u$, $v$, and $w$?",
        },
        options: [
          {
            id: "opt-join-left",
            label: {
              "zh-HK": "連接左上角與左下角成三角形",
              en: "Join left corners into a triangle",
            },
            correct: false,
            hint: {
              "zh-HK": "那樣會切斷已知角並引入新未知角，沒法連通它們。",
              en: "That cuts given angles and adds new unknowns.",
            },
          },
          {
            id: "opt-parallel-bend",
            label: {
              "zh-HK": "過右方轉折點作平行線分開內角",
              en: "Draw a parallel line at the bend",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！過右方轉折點畫平行線，把內角拆成上下兩部分！",
              en: "Right! It splits the bend angle to link $u$ and $w$.",
            },
          },
          {
            id: "opt-sum-direct",
            label: {
              "zh-HK": "直接把 $u$、$v$、$w$ 相加等於 $360^{\\circ}$",
              en: "Sum $u$, $v$, $w$ directly to $360^{\\circ}$",
            },
            correct: false,
            hint: {
              "zh-HK": "三個角在不同頂點，不能直接相加，須先設法連通。",
              en: "Different vertices—you must bridge them first.",
            },
          },
        ],
      },
    },
    {
      id: "s2-aux-parallel",
      phase: "setup",
      subtitle: {
        "zh-HK": "先畫出關鍵輔助線：過右方轉折點作平行虛線，把轉折點內角乾淨拆成上角 $a$ 與下角 $b$。",
        en: "Draw the auxiliary dashed line through the right vertex parallel to both lines, splitting the bend into $a$ and $b$.",
      },
      formula: {
        "zh-HK": "過右方轉折點作平行虛線，將內角分為上角 $a$ 與下角 $b$",
        en: "Draw dashed parallel line at the right vertex, splitting interior bend into $a$ and $b$",
      },
      unlockAuxOps: [
        { op: "addPoint", id: "M", x: 252, y: 235 },
        { op: "addSegment", a: "M", b: "Q", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-aux-parallel",
        caption: {
          "zh-HK": "過右方轉折點作平行輔助線，將內角拆成 a 與 b",
          en: "Draw parallel auxiliary line at the right vertex to split bend into a and b",
        },
        segments: [
          { a: "P", b: "T", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
          { a: "M", b: "Q", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.36 },
          { a: "S", b: "R", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
        ],
        angles: [
          { vertex: "Q", arm1: "P", arm2: "M", tone: "secondary", radius: 76, label: "a" },
          {
            vertex: "Q",
            arm1: "M",
            arm2: "R",
            tone: "secondary",
            radius: 56,
            label: "b",
            labelOffset: [-6, 10],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "過轉折點作平行輔助線", en: "Draw parallel aux line" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "M", b: "Q", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.36 },
        ],
      },
    },
    {
      id: "s3-plan-parallels",
      phase: "setup",
      subtitle: {
        "zh-HK": "看清連通路線：上方平行線把 $u$ 搬到上角 $a$，下方平行線把 $w$ 連到下角 $b$。",
        en: "See the route: the upper parallel pair links $u$ to $a$, and the lower parallel pair links $w$ to $b$.",
      },
      formula: {
        "zh-HK": "上方平行線連通 $u$ 與 $a$；下方平行線連通 $w$ 與 $b$",
        en: "Upper parallels link $u$ with $a$; lower parallels link $w$ with $b$",
      },
      highlight: {
        id: "h-s3-plan-parallels",
        caption: {
          "zh-HK": "規劃平行線傳遞路徑：u 連向 a，w 連向 b",
          en: "Plan parallel-line transfer routes: u to a and w to b",
        },
        segments: [
          { a: "P", b: "T", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
          { a: "M", b: "Q", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.36 },
          { a: "S", b: "R", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
          { a: "P", b: "Q", tone: "secondary" },
          { a: "Q", b: "R", tone: "secondary" },
        ],
        angles: [
          { vertex: "P", arm1: "T", arm2: "Q", tone: "primary", radius: 72.8 },
          { vertex: "Q", arm1: "P", arm2: "M", tone: "secondary", radius: 76, label: "a" },
          { vertex: "R", arm1: "Q", arm2: "S", tone: "primary", radius: 30.8 },
          {
            vertex: "Q",
            arm1: "M",
            arm2: "R",
            tone: "secondary",
            radius: 56,
            label: "b",
            labelOffset: [-6, 10],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "P",
              arm1: "T",
              arm2: "Q",
              radius: 72.8,
              offset: [16, -8],
            },
            to: {
              kind: "angle",
              vertex: "Q",
              arm1: "P",
              arm2: "M",
              radius: 76,
              offset: [-22, -8],
            },
            tone: "secondary",
            dashed: true,
            curve: -28,
          },
          {
            from: {
              kind: "angle",
              vertex: "R",
              arm1: "Q",
              arm2: "S",
              radius: 30.8,
              offset: [18, -22],
            },
            to: {
              kind: "angle",
              vertex: "Q",
              arm1: "M",
              arm2: "R",
              radius: 56,
              offset: [-24, 24],
            },
            tone: "secondary",
            dashed: true,
            curve: -30,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "雙平行線連通路線", en: "Plan parallel-line links" },
        tone: "secondary",
      },
    },
    {
      id: "s4-plan-vertex",
      phase: "setup",
      subtitle: {
        "zh-HK": "最後匯聚在右方轉折點：$a$、$b$ 與優角 $v$ 圍成完整一圈，列出關係式即可逐項驗證 I、II、III！",
        en: "Finally at the right vertex, $a$, $b$, and reflex $v$ complete a full turn—giving the exact identity to test I, II, and III!",
      },
      formula: {
        "zh-HK": "右方轉折點：$a$、$b$ 與優角 $v$ 圍成同頂角一圈",
        en: "At the right vertex: $a$, $b$, and reflex $v$ form a full turn",
      },
      highlight: {
        id: "h-s4-plan-vertex",
        caption: {
          "zh-HK": "右方轉折點周圍由 a、b 與優角 v 組成完整一圈",
          en: "Angles a, b, and reflex v surround the right vertex in a full turn",
        },
        segments: [
          { a: "P", b: "Q", tone: "secondary" },
          { a: "M", b: "Q", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.36 },
          { a: "Q", b: "R", tone: "secondary" },
        ],
        angles: [
          { vertex: "Q", arm1: "P", arm2: "M", tone: "secondary", radius: 76, label: "a" },
          {
            vertex: "Q",
            arm1: "M",
            arm2: "R",
            tone: "secondary",
            radius: 56,
            label: "b",
            labelOffset: [-6, 10],
          },
          { vertex: "Q", arm1: "P", arm2: "R", tone: "target", radius: 25.2, reflex: true },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定轉折點一圈關係", en: "Lock full-turn relation" },
        tone: "target",
      },
    },

    // ── Part 2: Atomic Derivation & Independent I / II / III Checks ─────────────
    {
      id: "f1-alt-u",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：看上方平行線、輔助平行線與截線組成的 Z 字形，內錯角相等，得上角 $a = u$。",
        en: "Step 1: Along the top line, dashed parallel line, and upper transversal, alternate angles give $a = u$.",
      },
      formula: {
        "zh-HK": "$a = u$",
        en: "$a = u$",
      },
      highlight: {
        id: "h-f1-alt-u",
        caption: {
          "zh-HK": "平行線內錯角得上角 a = u",
          en: "Alternate angles on parallel lines give a = u",
        },
        segments: [
          { a: "P", b: "T", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
          { a: "M", b: "Q", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.36 },
          { a: "P", b: "Q", tone: "derived" },
        ],
        angles: [
          { vertex: "P", arm1: "T", arm2: "Q", tone: "primary", radius: 72.8 },
          { vertex: "Q", arm1: "P", arm2: "M", tone: "derived", radius: 76, label: "a = u" },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "P",
              arm1: "T",
              arm2: "Q",
              radius: 72.8,
              offset: [16, -8],
            },
            to: {
              kind: "angle",
              vertex: "Q",
              arm1: "P",
              arm2: "M",
              radius: 76,
              offset: [-26, -8],
            },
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
          { vertex: "Q", arm1: "P", arm2: "M", tone: "derived", radius: 76, label: "u" },
        ],
      },
    },
    {
      id: "f2-int-w",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：看輔助平行線、下方平行線與截線組成的 C 字形，同旁內角互補，得下角 $b = 180^{\\circ} - w$。",
        en: "Step 2: Along the dashed parallel line, bottom line, and lower transversal, interior angles sum to $180^{\\circ}$, so $b = 180^{\\circ} - w$.",
      },
      formula: {
        "zh-HK": "$b + w = 180^{\\circ} \\implies b = 180^{\\circ} - w$",
        en: "$b + w = 180^{\\circ} \\implies b = 180^{\\circ} - w$",
      },
      highlight: {
        id: "h-f2-int-w",
        caption: {
          "zh-HK": "平行線同旁內角得下角 b = 180° − w",
          en: "Interior angles on parallel lines give b = 180° − w",
        },
        segments: [
          { a: "M", b: "Q", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.36 },
          { a: "S", b: "R", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
          { a: "Q", b: "R", tone: "derived" },
        ],
        angles: [
          { vertex: "R", arm1: "Q", arm2: "S", tone: "primary", radius: 30.8 },
          {
            vertex: "Q",
            arm1: "M",
            arm2: "R",
            tone: "derived",
            radius: 56,
            label: "180° − w",
            labelOffset: [-10, 12],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "R",
              arm1: "Q",
              arm2: "S",
              radius: 30.8,
              offset: [18, -22],
            },
            to: {
              kind: "angle",
              vertex: "Q",
              arm1: "M",
              arm2: "R",
              radius: 56,
              offset: [-26, 26],
            },
            tone: "derived",
            curve: -30,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線同旁內角",
          en: "int. ∠s, // lines",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "Q",
            arm1: "M",
            arm2: "R",
            tone: "derived",
            radius: 56,
            label: "180° − w",
            labelOffset: [-10, 12],
          },
        ],
      },
    },
    {
      id: "f3-angles-at-pt",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在右方轉折點周圍，上角 $u$、下角 $180^{\\circ} - w$ 與優角 $v$ 組成同頂角一圈 $360^{\\circ}$，化簡即得必真關係式！",
        en: "Step 3: Around the right vertex, $u$, $180^{\\circ} - w$, and reflex $v$ sum to $360^{\\circ}$, simplifying directly to the exact identity!",
      },
      formula: {
        "zh-HK": "$u + (180^{\\circ} - w) + v = 360^{\\circ} \\implies u + v - w = 180^{\\circ}$",
        en: "$u + (180^{\\circ} - w) + v = 360^{\\circ} \\implies u + v - w = 180^{\\circ}$",
      },
      highlight: {
        id: "h-f3-angles-at-pt",
        caption: {
          "zh-HK": "右方轉折點同頂角之和為 360°，化簡得 u + v − w = 180°",
          en: "Angles at the right vertex sum to 360°, giving u + v − w = 180°",
        },
        segments: [
          { a: "P", b: "Q", tone: "derived" },
          { a: "M", b: "Q", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.36 },
          { a: "Q", b: "R", tone: "derived" },
        ],
        angles: [
          { vertex: "Q", arm1: "P", arm2: "M", tone: "derived", radius: 76, label: "u" },
          {
            vertex: "Q",
            arm1: "M",
            arm2: "R",
            tone: "derived",
            radius: 56,
            label: "180° − w",
            labelOffset: [-10, 12],
          },
          { vertex: "Q", arm1: "P", arm2: "R", tone: "target", radius: 25.2, reflex: true },
        ],
      },
      callout: {
        theorem: {
          zh: "同頂角",
          en: "∠s at a pt.",
        },
        tone: "derived",
      },
    },
    {
      id: "f4-check-stmt-1",
      phase: "solve",
      subtitle: {
        "zh-HK": "驗證敘述 I：把 $v = 180^{\\circ} - u + w$ 代入，得 $u - v + w = 2u - 180^{\\circ}$；取反例 $u = 30^{\\circ},\\; w = 130^{\\circ},\\; v = 280^{\\circ}$，結果為 $-120^{\\circ} \\neq 0^{\\circ}$，故敘述 I 錯誤（✗）。",
        en: "Check Statement I: Substituting $v = 180^{\\circ} - u + w$ gives $2u - 180^{\\circ}$. With counterexample $u = 30^{\\circ},\\; w = 130^{\\circ},\\; v = 280^{\\circ}$, it equals $-120^{\\circ} \\neq 0^{\\circ}$, so I is false (✗).",
      },
      formula: {
        "zh-HK": "$u - v + w = 2u - 180^{\\circ} \\implies 30^{\\circ} - 280^{\\circ} + 130^{\\circ} = -120^{\\circ} \\neq 0^{\\circ}$　（敘述 I ✗）",
        en: "$u - v + w = 2u - 180^{\\circ} \\implies 30^{\\circ} - 280^{\\circ} + 130^{\\circ} = -120^{\\circ} \\neq 0^{\\circ}$  (I ✗)",
      },
      highlight: {
        id: "h-f4-check-stmt-1",
        caption: {
          "zh-HK": "驗證敘述 I：反例 (u, v, w) = (30°, 280°, 130°) 令 u − v + w = −120° ≠ 0°",
          en: "Check Statement I: counterexample (30°, 280°, 130°) gives u − v + w = −120° ≠ 0°",
        },
        segments: [
          { a: "P", b: "T", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
          { a: "S", b: "R", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
          { a: "P", b: "Q", tone: "secondary" },
          { a: "Q", b: "R", tone: "secondary" },
        ],
        angles: [
          { vertex: "P", arm1: "T", arm2: "Q", tone: "secondary", radius: 72.8 },
          { vertex: "Q", arm1: "P", arm2: "R", tone: "secondary", radius: 25.2, reflex: true },
          { vertex: "R", arm1: "Q", arm2: "S", tone: "secondary", radius: 30.8 },
        ],
      },
      callout: {
        custom: { "zh-HK": "驗證敘述 I：✗", en: "Check Statement I: ✗" },
        tone: "secondary",
      },
    },
    {
      id: "f5-check-stmt-2",
      phase: "solve",
      subtitle: {
        "zh-HK": "驗證敘述 II：由平行線與同頂角直接推出 $u + v - w = 180^{\\circ}$，不論 $u$、$w$ 如何變化皆恆成立，與敘述 II 完全脗合，故敘述 II 必為正確（✓）。",
        en: "Check Statement II: Parallel lines and angles at a point prove $u + v - w = 180^{\\circ}$ identically for all valid $u$ and $w$, matching Statement II — so II must be true (✓).",
      },
      formula: {
        "zh-HK": "$a + b + v = 360^{\\circ} \\implies u + v - w = 180^{\\circ}$　（敘述 II ✓）",
        en: "$a + b + v = 360^{\\circ} \\implies u + v - w = 180^{\\circ}$  (II ✓)",
      },
      highlight: {
        id: "h-f5-check-stmt-2",
        caption: {
          "zh-HK": "驗證敘述 II：恆等式 u + v − w = 180° 必為正確",
          en: "Check Statement II: identity u + v − w = 180° must be true",
        },
        segments: [
          { a: "P", b: "T", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
          { a: "M", b: "Q", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.36 },
          { a: "S", b: "R", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
          { a: "P", b: "Q", tone: "derived" },
          { a: "Q", b: "R", tone: "derived" },
        ],
        angles: [
          { vertex: "P", arm1: "T", arm2: "Q", tone: "derived", radius: 72.8 },
          { vertex: "Q", arm1: "P", arm2: "R", tone: "derived", radius: 25.2, reflex: true },
          { vertex: "R", arm1: "Q", arm2: "S", tone: "derived", radius: 30.8 },
        ],
      },
      callout: {
        custom: { "zh-HK": "驗證敘述 II：✓", en: "Check Statement II: ✓" },
        tone: "derived",
      },
    },
    {
      id: "f6-check-stmt-3",
      phase: "solve",
      subtitle: {
        "zh-HK": "驗證敘述 III：由 $u + v = 180^{\\circ} + w$ 代入，得 $u + v + w = 180^{\\circ} + 2w$；取同一反例 $u = 30^{\\circ},\\; w = 130^{\\circ},\\; v = 280^{\\circ}$，和為 $440^{\\circ} \\neq 450^{\\circ}$，故敘述 III 錯誤（✗）。",
        en: "Check Statement III: Since $u + v = 180^{\\circ} + w$, we get $u + v + w = 180^{\\circ} + 2w$. For $u = 30^{\\circ},\\; w = 130^{\\circ},\\; v = 280^{\\circ}$, the sum is $440^{\\circ} \\neq 450^{\\circ}$, so III is false (✗).",
      },
      formula: {
        "zh-HK": "$u + v + w = 180^{\\circ} + 2w \\implies 30^{\\circ} + 280^{\\circ} + 130^{\\circ} = 440^{\\circ} \\neq 450^{\\circ}$　（敘述 III ✗）",
        en: "$u + v + w = 180^{\\circ} + 2w \\implies 30^{\\circ} + 280^{\\circ} + 130^{\\circ} = 440^{\\circ} \\neq 450^{\\circ}$  (III ✗)",
      },
      highlight: {
        id: "h-f6-check-stmt-3",
        caption: {
          "zh-HK": "驗證敘述 III：反例 (u, v, w) = (30°, 280°, 130°) 令 u + v + w = 440° ≠ 450°",
          en: "Check Statement III: counterexample (30°, 280°, 130°) gives u + v + w = 440° ≠ 450°",
        },
        segments: [
          { a: "P", b: "T", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
          { a: "S", b: "R", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
          { a: "P", b: "Q", tone: "secondary" },
          { a: "Q", b: "R", tone: "secondary" },
        ],
        angles: [
          { vertex: "P", arm1: "T", arm2: "Q", tone: "secondary", radius: 72.8 },
          { vertex: "Q", arm1: "P", arm2: "R", tone: "secondary", radius: 25.2, reflex: true },
          { vertex: "R", arm1: "Q", arm2: "S", tone: "secondary", radius: 30.8 },
        ],
      },
      callout: {
        custom: { "zh-HK": "驗證敘述 III：✗", en: "Check Statement III: ✗" },
        tone: "secondary",
      },
    },
    {
      id: "f7-final-answer",
      phase: "solve",
      subtitle: {
        "zh-HK": "總結三項驗證：I ✗、II ✓、III ✗，只有敘述 II 必為正確，對應選擇題答案 B！",
        en: "Combining all three checks: I ✗, II ✓, III ✗. Only Statement II must be true — Option B!",
      },
      formula: {
        "zh-HK": "I ✗、II ✓、III ✗ $\\implies u + v - w = 180^{\\circ}$　（只有 II · 選項 B）",
        en: "I ✗, II ✓, III ✗ $\\implies u + v - w = 180^{\\circ}$  (II only · Option B)",
      },
      highlight: {
        id: "h-f7-final-answer",
        caption: {
          "zh-HK": "結論：只有 II 必為正確（選項 B）",
          en: "Conclusion: II only must be true (Option B)",
        },
        segments: [
          { a: "P", b: "T", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
          { a: "M", b: "Q", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.36 },
          { a: "S", b: "R", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
          { a: "P", b: "Q", tone: "target" },
          { a: "Q", b: "R", tone: "target" },
        ],
        angles: [
          { vertex: "P", arm1: "T", arm2: "Q", tone: "target", radius: 72.8 },
          { vertex: "Q", arm1: "P", arm2: "R", tone: "target", radius: 25.2, reflex: true },
          { vertex: "R", arm1: "Q", arm2: "S", tone: "target", radius: 30.8 },
        ],
      },
      callout: {
        custom: { "zh-HK": "答案 B · 只有 II", en: "Answer B · II only" },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "平行輔助線", en: "Parallel Aux Line" },
      text: {
        "zh-HK": "過右方轉折點作平行虛線，將內角拆成上角 $a$ 與下角 $b$。",
        en: "Draw a dashed parallel line at the right vertex to split the interior bend into $a$ and $b$.",
      },
    },
    {
      badge: { zh: "匯聚同頂角", en: "Angles at a Point" },
      text: {
        "zh-HK": "先由內錯角與同旁內角以 $u$、$w$ 表示 $a$、$b$，再於右方轉折點用 $a + b + v = 360^{\\circ}$ 推得必真式並逐一驗證 I、II、III。",
        en: "Express $a$ and $b$ in terms of $u$ and $w$ via parallel lines, then use $a + b + v = 360^{\\circ}$ at the right vertex to test I, II, and III.",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK":
      "遇見平行線夾著「折線＋優角」時，標準起手式永遠是「過轉折點補一條平行輔助線」，把折線拆成內錯角與同旁內角，再配合同頂角 $360^{\\circ}$ 一次推出精確關係式 $u + v - w = 180^{\\circ}$；判斷 I／II／III 題時，代入一組滿足關係式的具體角（如 $u = 30^{\\circ},\\; w = 130^{\\circ},\\; v = 280^{\\circ}$）即可秒殺錯誤敘述！",
    en: "Whenever a zigzag with a reflex angle sits between parallel lines, draw a parallel auxiliary line through the bend to split it via alternate and interior angles, then use angles at a point ($360^{\\circ}$) to derive $u + v - w = 180^{\\circ}$. Testing one valid triple such as $(30^{\\circ}, 280^{\\circ}, 130^{\\circ})$ instantly rules out false statements in I / II / III questions!",
  },
};
