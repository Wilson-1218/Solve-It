import type { LabPrototype } from "../types.ts";

export const Q_2025_P1_Q8: LabPrototype = {
  id: "dse-2025-p1-q8",
  questionId: "dse-2025-p1-q8",
  wave: 16,
  topicIds: ["jr-19", "jr-22"],
  strategy: "backward",
  badge: {
    "zh-HK": "卷一全等與相似 · 倒推拆解",
    en: "Paper 1 Congruence & Similarity · Plan Backwards",
  },
  title: {
    "zh-HK": "2025 P1 Q8 · 平行線蝴蝶結 · 全等與相似計算",
    en: "2025 P1 Q8 · Parallel Bow-Tie · Congruence & Similarity",
  },
  topicTag: {
    "zh-HK": "jr-19 / jr-22 全等與相似三角形",
    en: "jr-19 / jr-22 Congruent & Similar Triangles",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖中，", en: "In the figure, " },
    },
    {
      text: {
        "zh-HK": "$ST$ 與 $UV$ 相交於點 $W$",
        en: "$ST$ and $UV$ intersect at $W$",
      },
      givenId: "g-intersect",
    },
    {
      text: { "zh-HK": "。已知 ", en: ". Given that " },
    },
    {
      text: { "zh-HK": "$SU \\parallel VT$", en: "$SU \\parallel VT$" },
      givenId: "g-parallel",
    },
    {
      text: { "zh-HK": "，且 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$W$ 是 $ST$ 的中點",
        en: "$W$ is the mid-point of $ST$",
      },
      givenId: "g-midpoint",
    },
    {
      text: { "zh-HK": "。(a) ", en: ". (a) " },
    },
    {
      text: {
        "zh-HK": "證明 $\\triangle SUW \\cong \\triangle TVW$",
        en: "Prove that $\\triangle SUW \\cong \\triangle TVW$",
      },
      isTarget: true,
    },
    {
      text: {
        "zh-HK": "。(b) 令 $X$ 為 $TW$ 上一點，使得 ",
        en: ". (b) Let $X$ lie on $TW$ with ",
      },
    },
    {
      text: {
        "zh-HK": "$\\triangle SUW \\sim \\triangle VXW$",
        en: "$\\triangle SUW \\sim \\triangle VXW$",
      },
      givenId: "g-sim",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$SU = 57\\,\\mathrm{cm}$", en: "$SU = 57\\,\\mathrm{cm}$" },
      givenId: "g-su",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: { "zh-HK": "$SW = 63\\,\\mathrm{cm}$", en: "$SW = 63\\,\\mathrm{cm}$" },
      givenId: "g-sw",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$WX = 7\\,\\mathrm{cm}$", en: "$WX = 7\\,\\mathrm{cm}$" },
      givenId: "g-wx",
    },
    {
      text: { "zh-HK": "，", en: ", " },
    },
    {
      text: {
        "zh-HK": "求 $\\triangle TVX$ 的周界",
        en: "find the perimeter of $\\triangle TVX$",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。", en: "." },
    },
  ],
  givenHighlights: {
    "g-intersect": {
      id: "g-intersect",
      caption: {
        "zh-HK": "已知直線 ST 與 UV 相交於點 W",
        en: "Given lines ST and UV intersect at W",
      },
      segments: [
        { a: "S", b: "T", tone: "primary" },
        { a: "U", b: "V", tone: "primary" },
      ],
      points: [{ id: "W", tone: "primary" }],
    },
    "g-parallel": {
      id: "g-parallel",
      caption: {
        "zh-HK": "已知平行線 SU // VT",
        en: "Given parallel lines SU // VT",
      },
      segments: [
        { a: "S", b: "U", tone: "primary", parallelCount: 1 },
        { a: "V", b: "T", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-midpoint": {
      id: "g-midpoint",
      caption: {
        "zh-HK": "已知 W 是 ST 的中點（SW = TW）",
        en: "Given W is the mid-point of ST (SW = TW)",
      },
      segments: [
        { a: "S", b: "W", tone: "primary", tickCount: 1 },
        { a: "T", b: "W", tone: "primary", tickCount: 1 },
      ],
      points: [{ id: "W", tone: "primary" }],
    },
    "g-sim": {
      id: "g-sim",
      caption: {
        "zh-HK": "(b) 已知 X 在 TW 上且 △SUW ~ △VXW",
        en: "(b) Given X lies on TW with △SUW ~ △VXW",
      },
      polygons: [
        { points: ["S", "U", "W"], tone: "primary" },
        { points: ["V", "X", "W"], tone: "secondary" },
      ],
      points: [{ id: "X", tone: "primary", label: "X", labelOffset: [12, 24] }],
    },
    "g-su": {
      id: "g-su",
      caption: {
        "zh-HK": "(b) 已知 SU = 57 cm",
        en: "(b) Given SU = 57 cm",
      },
      segments: [
        { a: "S", b: "U", tone: "primary", label: "57 cm", labelOffset: [40, 14] },
      ],
    },
    "g-sw": {
      id: "g-sw",
      caption: {
        "zh-HK": "(b) 已知 SW = 63 cm",
        en: "(b) Given SW = 63 cm",
      },
      segments: [
        { a: "S", b: "W", tone: "primary", label: "63 cm", labelOffset: [-26, -24] },
      ],
    },
    "g-wx": {
      id: "g-wx",
      caption: {
        "zh-HK": "(b) 已知 WX = 7 cm",
        en: "(b) Given WX = 7 cm",
      },
      segments: [
        { a: "W", b: "X", tone: "primary", label: "7 cm", labelOffset: [36, 24] },
      ],
      points: [{ id: "X", tone: "primary", label: "X", labelOffset: [12, 24] }],
    },
  },
  targetHighlight: {
    id: "h-target-tvw",
    caption: {
      "zh-HK": "(a) 證明 △SUW ≅ △TVW；(b) 求 △TVX 的周界",
      en: "(a) Prove △SUW ≅ △TVW; (b) Find perimeter of △TVX",
    },
    polygons: [{ points: ["T", "V", "W"], tone: "target" }],
  },
  targetLabel: {
    "zh-HK": "(a) $\\triangle SUW \\cong \\triangle TVW$｜(b) $\\triangle TVX$ 周界",
    en: "(a) $\\triangle SUW \\cong \\triangle TVW$ | (b) $TVX$ perim.",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推拆解", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 分部推演", en: "② Solve Parts (a)–(b)" },
  },
  frames: [
    // ── Part 1: Backwards Planning (ZERO derived tone, ZERO computed values) ──
    {
      id: "s1-spot-congruence",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "先看 (a)：$ST$ 與 $UV$ 交於中點 $W$，已有一組等邊 $SW = TW$ 與平行線 $SU \\parallel VT$，只要找齊夾著 $SW$、$TW$ 的兩組等角即可證全等！",
        en: "Start with (a): $ST$ and $UV$ meet at mid-point $W$, giving $SW = TW$ and $SU \\parallel VT$; find two equal angle pairs around $SW$ and $TW$ for congruence!",
      },
      formula: {
        "zh-HK": "$SW = TW,\\; SU \\parallel VT$\n$(\\triangle SUW \\cong \\triangle TVW\\text{？})$",
        en: "$SW = TW,\\; SU \\parallel VT$\n$(\\triangle SUW \\cong \\triangle TVW?)$",
      },
      highlight: {
        id: "h-s1-spot-congruence",
        caption: {
          "zh-HK": "鎖定蝴蝶結三角形 △SUW 與 △TVW 的已知條件：SU // VT 與 SW = TW",
          en: "Spot bow-tie △SUW and △TVW with givens SU // VT and SW = TW",
        },
        polygons: [
          { points: ["S", "U", "W"], tone: "secondary" },
          { points: ["T", "V", "W"], tone: "target" },
        ],
        segments: [
          { a: "S", b: "U", tone: "primary", parallelCount: 1 },
          { a: "V", b: "T", tone: "primary", parallelCount: 1 },
          { a: "S", b: "W", tone: "primary", tickCount: 1 },
          { a: "T", b: "W", tone: "primary", tickCount: 1 },
          { a: "U", b: "W", tone: "secondary" },
          { a: "V", b: "W", tone: "secondary" },
        ],
        points: [{ id: "W", tone: "primary" }],
      },
      callout: {
        custom: { "zh-HK": "鎖定全等雙三角形", en: "Spot congruent △s" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "S", b: "U", tone: "primary", strokeHidden: true, parallelCount: 1 },
          { a: "V", b: "T", tone: "primary", strokeHidden: true, parallelCount: 1 },
          { a: "S", b: "W", tone: "primary", strokeHidden: true, tickCount: 1 },
          { a: "T", b: "W", tone: "primary", strokeHidden: true, tickCount: 1 },
        ],
      },
    },
    {
      id: "s2-checkpoint-alt-angles",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "已知 $SW = TW$ 與 $SU \\parallel VT$，先看截線 $ST$ 夾出的 $\\angle USW$ 與 $\\angle VTW$！",
        en: "With $SW = TW$ and $SU // VT$, compare $\\angle USW$ and $\\angle VTW$.",
      },
      highlight: {
        id: "h-s2-checkpoint-alt-angles",
        caption: {
          "zh-HK": "觀察平行線 SU // VT 與截線 ST 夾出的 ∠USW 與 ∠VTW",
          en: "Inspect ∠USW and ∠VTW formed by SU // VT and transversal ST",
        },
        segments: [
          { a: "S", b: "U", tone: "primary", parallelCount: 1 },
          { a: "V", b: "T", tone: "primary", parallelCount: 1 },
          { a: "S", b: "T", tone: "secondary" },
        ],
        angles: [
          { vertex: "S", arm1: "U", arm2: "W", tone: "target", radius: 56, label: "?" },
          { vertex: "T", arm1: "V", arm2: "W", tone: "target", radius: 56, label: "?" },
        ],
      },
      callout: {
        custom: { "zh-HK": "觀察平行線等角", en: "Check parallel ∠s" },
        tone: "target",
      },
      checkpoint: {
        id: "cp-2025-p1-q8-alt-angles",
        prompt: {
          "zh-HK": "動動腦：憑哪條性質得 $\\angle USW = \\angle VTW$？",
          en: "Why is $\\angle USW = \\angle VTW$?",
        },
        options: [
          {
            id: "opt-corr",
            label: {
              "zh-HK": "平行線同位角相等",
              en: "Corresponding angles",
            },
            correct: false,
            hint: {
              "zh-HK": "兩角在截線 $ST$ 兩側，並非在平行線同側同位。",
              en: "They lie on opposite sides of $ST$, not the same.",
            },
          },
          {
            id: "opt-alt",
            label: {
              "zh-HK": "平行線內錯角相等",
              en: "Alternate angles",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！$SU // VT$ 與截線 $ST$ 成 Z 字，得兩角相等。",
              en: "Correct! $SU // VT$ and $ST$ form equal Z-angles.",
            },
          },
          {
            id: "opt-int",
            label: {
              "zh-HK": "平行線同旁內角互補",
              en: "Interior angles sum to 180°",
            },
            correct: false,
            hint: {
              "zh-HK": "同旁內角在截線同側且互補，與圖中位置不同。",
              en: "Interior angles lie on the same side of $ST$.",
            },
          },
        ],
      },
    },
    {
      id: "s3-plan-part-b",
      phase: "setup",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "再預覽 (b)：證完 (a) 全等即可把 $SU = 57\\,\\mathrm{cm}$ 搬到 $TV$，並得 $UW = VW$；隨後在 $TW$ 上標出點 $X$ 並連 $VX$，靠 $\\triangle SUW \\sim \\triangle VXW$ 依序求 $VW$、$VX$ 與 $TX$！",
        en: "Preview (b): congruence carries $SU = 57\\,\\mathrm{cm}$ to $TV$ and gives $UW = VW$; then plot $X$ on $TW$ and join $VX$ so $\\triangle SUW \\sim \\triangle VXW$ unlocks $VW$, $VX$, and $TX$!",
      },
      formula: {
        "zh-HK": "$\\triangle SUW \\sim \\triangle VXW$\n$\\implies \\text{周界}(\\triangle TVX) = TV + VX + TX$",
        en: "$\\triangle SUW \\sim \\triangle VXW$\n$\\implies \\text{Perim.}(\\triangle TVX) = TV + VX + TX$",
      },
      highlight: {
        id: "h-s3-plan-part-b",
        caption: {
          "zh-HK": "結合 (a) 全等與 (b) 已知 SU = 57 cm、SW = 63 cm，規劃求 △TVX 三邊路線",
          en: "Combine (a) congruence with SU = 57 cm and SW = 63 cm to plan the sides of △TVX",
        },
        polygons: [
          { points: ["S", "U", "W"], tone: "secondary" },
          { points: ["T", "V", "W"], tone: "target" },
        ],
        segments: [
          { a: "S", b: "U", tone: "primary", parallelCount: 1, label: "57 cm", labelOffset: [40, 14] },
          { a: "S", b: "W", tone: "primary", tickCount: 1, label: "63 cm", labelOffset: [-26, -24] },
          { a: "U", b: "W", tone: "secondary" },
          { a: "V", b: "W", tone: "secondary", label: "?", labelOffset: [16, -28] },
          { a: "V", b: "T", tone: "target", parallelCount: 1, label: "?", labelOffset: [-42, -14] },
          { a: "T", b: "W", tone: "target", tickCount: 1 },
        ],
      },
      callout: {
        custom: { "zh-HK": "先全等轉邊再相似求長", en: "Transfer sides, then scale" },
        tone: "target",
      },
    },

    // ── Part 2: Forward Proofs & Calculations (strictly 1 theorem per frame) ──
    {
      id: "f1-vert-opp",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 1 步（(a)）：直線 $ST$ 與 $UV$ 相交於點 $W$，由對頂角相等先得第一組等角 $\\angle SWU = \\angle TWV$。",
        en: "Step 1 ((a)): Straight lines $ST$ and $UV$ intersect at $W$, so vertically opposite angles give $\\angle SWU = \\angle TWV$.",
      },
      formula: {
        "zh-HK": "$\\angle SWU = \\angle TWV$",
        en: "$\\angle SWU = \\angle TWV$",
      },
      highlight: {
        id: "h-f1-vert-opp",
        caption: {
          "zh-HK": "相交直線 ST 與 UV 構成對頂角 ∠SWU = ∠TWV",
          en: "Intersecting lines ST and UV form vertically opposite ∠SWU = ∠TWV",
        },
        segments: [
          { a: "S", b: "T", tone: "derived" },
          { a: "U", b: "V", tone: "derived" },
        ],
        points: [{ id: "W", tone: "derived" }],
        angles: [
          { vertex: "W", arm1: "S", arm2: "U", tone: "derived", radius: 36 },
          { vertex: "W", arm1: "T", arm2: "V", tone: "derived", radius: 36 },
        ],
      },
      callout: {
        theorem: {
          zh: "對頂角",
          en: "vert. opp. ∠s",
        },
        tone: "derived",
      },
    },
    {
      id: "f2-alt-angles",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 2 步（(a)）：由於 $SU \\parallel VT$，以 $ST$ 為截線成 Z 字，由平行線內錯角得第二組等角 $\\angle USW = \\angle VTW$！",
        en: "Step 2 ((a)): Since $SU \\parallel VT$ with transversal $ST$, alternate angles give the second pair $\\angle USW = \\angle VTW$!",
      },
      formula: {
        "zh-HK": "$SU \\parallel VT \\implies \\angle USW = \\angle VTW$",
        en: "$SU \\parallel VT \\implies \\angle USW = \\angle VTW$",
      },
      highlight: {
        id: "h-f2-alt-angles",
        caption: {
          "zh-HK": "平行線 SU // VT 配截線 ST，得內錯角 ∠USW = ∠VTW",
          en: "Parallel lines SU // VT with transversal ST give alternate ∠USW = ∠VTW",
        },
        segments: [
          { a: "S", b: "U", tone: "primary", parallelCount: 1 },
          { a: "V", b: "T", tone: "primary", parallelCount: 1 },
          { a: "S", b: "T", tone: "derived" },
        ],
        angles: [
          { vertex: "S", arm1: "U", arm2: "W", tone: "derived", radius: 56, doubleArc: true },
          { vertex: "T", arm1: "V", arm2: "W", tone: "derived", radius: 56, doubleArc: true },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, // lines",
        },
        tone: "derived",
      },
    },
    {
      id: "f3-congruence-asa",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 3 步（(a)）：集合 $\\angle SWU = \\angle TWV$、已知夾邊 $SW = TW$ 及 $\\angle USW = \\angle VTW$，由 ASA 證得 $\\triangle SUW \\cong \\triangle TVW$，(a) 證畢！",
        en: "Step 3 ((a)): Combining $\\angle SWU = \\angle TWV$, included side $SW = TW$, and $\\angle USW = \\angle VTW$ proves $\\triangle SUW \\cong \\triangle TVW$ (ASA)! Part (a) done!",
      },
      formula: {
        "zh-HK":
          "$\\angle SWU = \\angle TWV,\\; SW = TW$\n$\\angle USW = \\angle VTW$\n$\\implies \\triangle SUW \\cong \\triangle TVW\\;(\\text{ASA})$",
        en: "$\\angle SWU = \\angle TWV,\\; SW = TW$\n$\\angle USW = \\angle VTW$\n$\\implies \\triangle SUW \\cong \\triangle TVW\\;(\\text{ASA})$",
      },
      highlight: {
        id: "h-f3-congruence-asa",
        caption: {
          "zh-HK": "兩組對應角及夾邊相等，由 ASA 證得 △SUW ≅ △TVW",
          en: "Two equal angle pairs and included side prove △SUW ≅ △TVW (ASA)",
        },
        polygons: [
          { points: ["S", "U", "W"], tone: "derived", label: "△SUW", labelOffset: [16, -6] },
          { points: ["T", "V", "W"], tone: "secondary", label: "△TVW", labelOffset: [-16, 8] },
        ],
        segments: [
          { a: "S", b: "U", tone: "derived", parallelCount: 1 },
          { a: "U", b: "W", tone: "derived" },
          { a: "S", b: "W", tone: "derived", tickCount: 1 },
          { a: "V", b: "T", tone: "secondary", parallelCount: 1 },
          { a: "V", b: "W", tone: "secondary" },
          { a: "T", b: "W", tone: "secondary", tickCount: 1 },
        ],
        angles: [
          { vertex: "W", arm1: "S", arm2: "U", tone: "derived", radius: 36 },
          { vertex: "W", arm1: "T", arm2: "V", tone: "derived", radius: 36 },
          { vertex: "S", arm1: "U", arm2: "W", tone: "secondary", radius: 56, doubleArc: true },
          { vertex: "T", arm1: "V", arm2: "W", tone: "secondary", radius: 56, doubleArc: true },
        ],
      },
      callout: {
        theorem: {
          zh: "全等三角形 (ASA)",
          en: "ASA",
        },
        tone: "derived",
      },
    },
    {
      id: "f4-construct-x",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 4 步（(b)）：進入 (b)，按題意在 $TW$ 上標出點 $X$（$WX = 7\\,\\mathrm{cm}$）並連輔助線 $VX$，把 $\\triangle TVW$ 分出相似三角形 $\\triangle VXW$ 與目標 $\\triangle TVX$！",
        en: "Step 4 ((b)): In (b), plot point $X$ on $TW$ with $WX = 7\\,\\mathrm{cm}$ and join dashed $VX$, splitting $\\triangle TVW$ into similar $\\triangle VXW$ and target $\\triangle TVX$!",
      },
      formula: {
        "zh-HK": "$X \\in TW,\\; WX = 7\\,\\mathrm{cm}$\n$\\triangle SUW \\sim \\triangle VXW$",
        en: "$X \\in TW,\\; WX = 7\\,\\mathrm{cm}$\n$\\triangle SUW \\sim \\triangle VXW$",
      },
      // Exact geometric similarity point on TW: t = (VW/TW)^2 = 53/229 => W + t*(T - W) = (270.66, 255.09)
      unlockAuxOps: [
        { op: "addPoint", id: "X", x: 270.66, y: 255.09, showDot: true },
        { op: "addLabel", pointId: "X", text: "X", ox: 10, oy: 18 },
        { op: "addSegment", id: "auxVX", a: "V", b: "X", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-f4-construct-x",
        caption: {
          "zh-HK": "在 TW 上補作點 X 並連輔助線 VX，標出已知 SU = 57 cm、SW = 63 cm、WX = 7 cm",
          en: "Plot X on TW and join dashed VX with givens SU = 57 cm, SW = 63 cm, WX = 7 cm",
        },
        polygons: [
          { points: ["S", "U", "W"], tone: "secondary" },
          { points: ["V", "X", "W"], tone: "auxiliary" },
          { points: ["T", "V", "X"], tone: "target" },
        ],
        segments: [
          { a: "S", b: "U", tone: "primary", parallelCount: 1, label: "57 cm", labelOffset: [40, 14] },
          { a: "S", b: "W", tone: "primary", tickCount: 1, label: "63 cm", labelOffset: [-26, -24] },
          { a: "U", b: "W", tone: "secondary" },
          { a: "V", b: "W", tone: "secondary" },
          { a: "W", b: "X", tone: "primary", label: "7 cm", labelOffset: [36, 24] },
          { a: "V", b: "X", tone: "auxiliary", dashed: true },
          { a: "V", b: "T", tone: "target", parallelCount: 1 },
          { a: "T", b: "X", tone: "target" },
        ],
        points: [{ id: "X", tone: "auxiliary" }],
      },
      callout: {
        custom: { "zh-HK": "作點 X 並連輔助線 VX", en: "Plot X and join VX" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "V", b: "X", tone: "auxiliary", dashed: true },
          { a: "S", b: "U", tone: "primary", strokeHidden: true, label: "57 cm", labelOffset: [40, 14] },
          { a: "S", b: "W", tone: "primary", strokeHidden: true, label: "63 cm", labelOffset: [-26, -24] },
          { a: "W", b: "X", tone: "primary", strokeHidden: true, label: "7 cm", labelOffset: [36, 24] },
        ],
      },
    },
    {
      id: "f5-corr-sides-cong",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 5 步（(b)）：由 (a) 的全等三角形對應邊，先得 $UW = VW$，並把 $SU = 57\\,\\mathrm{cm}$ 直接轉為 $TV = 57\\,\\mathrm{cm}$！",
        en: "Step 5 ((b)): By corresponding sides of congruent triangles from (a), we get $UW = VW$ and $TV = SU = 57\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$\\triangle SUW \\cong \\triangle TVW$\n$\\implies UW = VW,\\; TV = 57\\,\\mathrm{cm}$",
        en: "$\\triangle SUW \\cong \\triangle TVW$\n$\\implies UW = VW,\\; TV = 57\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f5-corr-sides-cong",
        caption: {
          "zh-HK": "由 △SUW ≅ △TVW 得對應邊 UW = VW 及 TV = SU = 57 cm",
          en: "From △SUW ≅ △TVW, corresponding sides give UW = VW and TV = SU = 57 cm",
        },
        polygons: [
          { points: ["S", "U", "W"], tone: "secondary" },
          { points: ["T", "V", "W"], tone: "derived" },
        ],
        segments: [
          { a: "S", b: "U", tone: "primary", parallelCount: 1, label: "57 cm", labelOffset: [40, 14] },
          { a: "V", b: "T", tone: "derived", parallelCount: 1, label: "57 cm", labelOffset: [-42, -14] },
          { a: "U", b: "W", tone: "derived", tickCount: 2 },
          { a: "V", b: "W", tone: "derived", tickCount: 2 },
          { a: "S", b: "W", tone: "secondary" },
          { a: "T", b: "W", tone: "secondary" },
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
          { a: "V", b: "T", tone: "derived", strokeHidden: true, label: "57 cm", labelOffset: [-42, -14] },
          { a: "U", b: "W", tone: "derived", strokeHidden: true, tickCount: 2 },
          { a: "V", b: "W", tone: "derived", strokeHidden: true, tickCount: 2 },
        ],
      },
    },
    {
      id: "f6-find-vw",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 6 步（(b)）：因 $\\triangle SUW \\sim \\triangle VXW$，由相似三角形對應邊得 $\\dfrac{UW}{XW} = \\dfrac{SW}{VW}$；代入 $UW = VW$、$SW = 63$、$XW = 7$，解出 $VW = 21\\,\\mathrm{cm}$！",
        en: "Step 6 ((b)): Since $\\triangle SUW \\sim \\triangle VXW$, corresponding sides give $\\dfrac{UW}{XW} = \\dfrac{SW}{VW}$; substituting $UW = VW$, $SW = 63$, $XW = 7$ yields $VW = 21\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$\\dfrac{VW}{7} = \\dfrac{63}{VW} \\implies VW^2 = 441$\n$\\implies VW = 21\\,\\mathrm{cm}$",
        en: "$\\dfrac{VW}{7} = \\dfrac{63}{VW} \\implies VW^2 = 441$\n$\\implies VW = 21\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f6-find-vw",
        caption: {
          "zh-HK": "在相似 △SUW ~ △VXW 中以 UW = VW 聯立對應邊比例，算得 VW = 21 cm",
          en: "Use UW = VW in similar △SUW ~ △VXW side ratios to solve VW = 21 cm",
        },
        polygons: [
          { points: ["S", "U", "W"], tone: "secondary" },
          { points: ["V", "X", "W"], tone: "derived" },
        ],
        segments: [
          { a: "S", b: "U", tone: "secondary" },
          { a: "S", b: "W", tone: "primary", label: "63 cm", labelOffset: [-26, -24] },
          { a: "U", b: "W", tone: "derived", tickCount: 2, label: "21 cm", labelOffset: [0, 32] },
          { a: "V", b: "W", tone: "derived", tickCount: 2, label: "21 cm", labelOffset: [16, -28] },
          { a: "W", b: "X", tone: "primary", label: "7 cm", labelOffset: [36, 24] },
          { a: "V", b: "X", tone: "secondary", dashed: true },
        ],
        angles: [
          { vertex: "W", arm1: "S", arm2: "U", tone: "primary", radius: 32 },
          { vertex: "W", arm1: "V", arm2: "X", tone: "primary", radius: 32 },
          { vertex: "S", arm1: "U", arm2: "W", tone: "secondary", radius: 52, doubleArc: true },
          { vertex: "V", arm1: "X", arm2: "W", tone: "secondary", radius: 48, doubleArc: true },
        ],
      },
      callout: {
        theorem: {
          zh: "相似三角形對應邊",
          en: "corr. sides, ~ △s",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "V", b: "W", tone: "derived", strokeHidden: true, label: "21 cm", labelOffset: [16, -28] },
        ],
      },
    },
    {
      id: "f7-find-vx",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 7 步（(b)）：由同一組相似對應邊，縮放比為 $\\dfrac{SW}{VW} = \\dfrac{63}{21} = 3$，把 $SU = 57\\,\\mathrm{cm}$ 縮小為 $\\dfrac{1}{3}$，求得 $VX = 19\\,\\mathrm{cm}$！",
        en: "Step 7 ((b)): From the same similar-triangle ratio $\\dfrac{SW}{VW} = \\dfrac{63}{21} = 3$, scaling $SU = 57\\,\\mathrm{cm}$ by $\\dfrac{1}{3}$ gives $VX = 19\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$\\dfrac{SU}{VX} = \\dfrac{SW}{VW} = \\dfrac{63}{21} = 3$\n$\\implies VX = \\dfrac{57}{3} = 19\\,\\mathrm{cm}$",
        en: "$\\dfrac{SU}{VX} = \\dfrac{SW}{VW} = \\dfrac{63}{21} = 3$\n$\\implies VX = \\dfrac{57}{3} = 19\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f7-find-vx",
        caption: {
          "zh-HK": "按相似對應邊倍率 × 1/3：SU(57 cm) → VX(19 cm)",
          en: "Scale corresponding side by × 1/3: SU(57 cm) → VX(19 cm)",
        },
        polygons: [
          { points: ["S", "U", "W"], tone: "secondary" },
          { points: ["V", "X", "W"], tone: "derived" },
        ],
        segments: [
          { a: "S", b: "U", tone: "primary", label: "57 cm", labelOffset: [40, 14] },
          { a: "S", b: "W", tone: "secondary", label: "63 cm", labelOffset: [-26, -24] },
          { a: "U", b: "W", tone: "secondary" },
          { a: "V", b: "W", tone: "secondary", label: "21 cm", labelOffset: [16, -28] },
          { a: "W", b: "X", tone: "secondary", label: "7 cm", labelOffset: [36, 24] },
          { a: "V", b: "X", tone: "derived", label: "19 cm", labelOffset: [-34, 18] },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "S", b: "U" },
            to: { kind: "segment", a: "V", b: "X" },
            tone: "derived",
            curve: 320,
            label: "× 1/3",
            labelOffset: [0, -18],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "相似三角形對應邊",
          en: "corr. sides, ~ △s",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "V", b: "X", tone: "derived", strokeHidden: true, label: "19 cm", labelOffset: [-34, 18] },
        ],
      },
    },
    {
      id: "f8-find-tx",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 8 步（(b)）：因 $W$ 為 $ST$ 中點，有 $TW = SW = 63\\,\\mathrm{cm}$；點 $X$ 在 $TW$ 上且 $WX = 7\\,\\mathrm{cm}$，相減即得 $TX = 56\\,\\mathrm{cm}$！",
        en: "Step 8 ((b)): Since $W$ is the mid-point of $ST$, $TW = SW = 63\\,\\mathrm{cm}$; with $X$ on $TW$ and $WX = 7\\,\\mathrm{cm}$, subtracting gives $TX = 56\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$TW = SW = 63\\,\\mathrm{cm}$\n$\\implies TX = 63 - 7 = 56\\,\\mathrm{cm}$",
        en: "$TW = SW = 63\\,\\mathrm{cm}$\n$\\implies TX = 63 - 7 = 56\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f8-find-tx",
        caption: {
          "zh-HK": "由中點得 TW = SW = 63 cm，減去 WX = 7 cm 得 TX = 56 cm",
          en: "Mid-point gives TW = SW = 63 cm; subtracting WX = 7 cm yields TX = 56 cm",
        },
        segments: [
          { a: "S", b: "W", tone: "primary", tickCount: 1, label: "63 cm", labelOffset: [-26, -24] },
          { a: "W", b: "X", tone: "primary", label: "7 cm", labelOffset: [36, 24] },
          { a: "T", b: "X", tone: "derived", label: "56 cm", labelOffset: [26, 26] },
        ],
        points: [
          { id: "W", tone: "primary" },
          { id: "X", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "線段相減求 TX", en: "Subtract to find TX" },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "T", b: "X", tone: "derived", strokeHidden: true, label: "56 cm", labelOffset: [26, 26] },
        ],
      },
    },
    {
      id: "f9-final-perimeter",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 9 步（(b)）：把 $\\triangle TVX$ 三邊相加，求得周界為 $132\\,\\mathrm{cm}$！",
        en: "Step 9 ((b)): Sum all three sides of $\\triangle TVX$ to get $132\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$\\text{周界} = TV + VX + TX$\n$= 57 + 19 + 56 = 132\\,\\mathrm{cm}$",
        en: "$\\text{Perim.} = TV + VX + TX$\n$= 57 + 19 + 56 = 132\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f9-final-perimeter",
        caption: {
          "zh-HK": "目標 △TVX 三邊為 57、19、56 cm，周界等於 132 cm",
          en: "Target △TVX has sides 57, 19, 56 cm, giving perimeter 132 cm",
        },
        polygons: [
          {
            points: ["T", "V", "X"],
            tone: "target",
            label: { "zh-HK": "周界 = 132 cm", en: "Perim. = 132 cm" },
            labelOffset: [-6, 12],
          },
        ],
        segments: [
          { a: "V", b: "T", tone: "target", label: "57 cm", labelOffset: [-42, -14] },
          { a: "V", b: "X", tone: "target", label: "19 cm", labelOffset: [-34, 18] },
          { a: "T", b: "X", tone: "target", label: "56 cm", labelOffset: [26, 26] },
        ],
      },
      callout: {
        custom: { "zh-HK": "求和得目標周界", en: "Sum sides for perimeter" },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "(a) 蝴蝶結全等", en: "(a) Bow-tie Congruence" },
      text: {
        "zh-HK": "由相交線得對頂角 $\\angle SWU = \\angle TWV$、由 $SU \\parallel VT$ 得內錯角 $\\angle USW = \\angle VTW$，配中點 $SW = TW$ 證得 $\\triangle SUW \\cong \\triangle TVW$（ASA）",
        en: "Vertically opposite $\\angle SWU = \\angle TWV$, alternate $\\angle USW = \\angle VTW$ from $SU \\parallel VT$, and mid-point $SW = TW$ prove $\\triangle SUW \\cong \\triangle TVW$ (ASA)",
      },
    },
    {
      badge: { zh: "(b) 轉邊與相似求周界", en: "(b) Transfer Sides & Similarity" },
      text: {
        "zh-HK": "先由全等得 $UW = VW$ 及 $TV = 57\\,\\mathrm{cm}$，再於 $TW$ 作點 $X$ 並由 $\\triangle SUW \\sim \\triangle VXW$ 依序求 $VW = 21\\,\\mathrm{cm}$、$VX = 19\\,\\mathrm{cm}$ 與 $TX = 56\\,\\mathrm{cm}$，相加得周界 $132\\,\\mathrm{cm}$",
        en: "Congruence gives $UW = VW$ and $TV = 57\\,\\mathrm{cm}$; plotting $X$ on $TW$ with $\\triangle SUW \\sim \\triangle VXW$ yields $VW = 21\\,\\mathrm{cm}$, $VX = 19\\,\\mathrm{cm}$, and $TX = 56\\,\\mathrm{cm}$, summing to $132\\,\\mathrm{cm}$",
      },
    },
  ],
  finalAnswers: [
    {
      part: "(a)",
      text: {
        "zh-HK": "$\\triangle SUW \\cong \\triangle TVW\\;(\\mathrm{ASA})$",
        en: "$\\triangle SUW \\cong \\triangle TVW\\;(\\mathrm{ASA})$",
      },
    },
    {
      part: "(b)",
      text: {
        "zh-HK": "$\\triangle TVX$ 周界 $= 132\\,\\mathrm{cm}$",
        en: "Perimeter of $\\triangle TVX = 132\\,\\mathrm{cm}$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "平行線蝴蝶結配上中點 $W$（$SW = TW$），用對頂角與內錯角即以 ASA 秒證 $\\triangle SUW \\cong \\triangle TVW$！(b) 題的關鍵是善用 (a) 結論 $UW = VW$ 代入 $\\triangle SUW \\sim \\triangle VXW$ 的對應邊比例 $\\dfrac{UW}{XW} = \\dfrac{SW}{VW}$，立刻得到 $VW^2 = 63 \\times 7 = 441$（$VW = 21\\,\\mathrm{cm}$），從而求出相似比 $3 : 1$、$VX = 19\\,\\mathrm{cm}$ 與 $TX = 63 - 7 = 56\\,\\mathrm{cm}$，湊齊 $57 + 19 + 56 = 132\\,\\mathrm{cm}$！",
    en: "A parallel bow-tie with mid-point $W$ ($SW = TW$) yields $\\triangle SUW \\cong \\triangle TVW$ (ASA) via vertically opposite and alternate angles! In (b), substituting $UW = VW$ from (a) into $\\dfrac{UW}{XW} = \\dfrac{SW}{VW}$ gives $VW^2 = 63 \\times 7 = 441$ ($VW = 21\\,\\mathrm{cm}$), unlocking the $3 : 1$ scale factor, $VX = 19\\,\\mathrm{cm}$, $TX = 63 - 7 = 56\\,\\mathrm{cm}$, and perimeter $57 + 19 + 56 = 132\\,\\mathrm{cm}$!",
  },
};
