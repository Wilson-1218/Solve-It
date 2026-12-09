import type { LabPrototype } from "../types.ts";

export const Q_2012_P1_Q8: LabPrototype = {
  id: "dse-2012-p1-q8",
  questionId: "dse-2012-p1-q8",
  wave: 12,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "卷一相似與垂直 · 倒推拆解",
    en: "Paper 1 Similarity · Plan Backwards",
  },
  title: {
    "zh-HK": "2012 P1 Q8 · 圓內相交弦 · 相似與垂直判斷",
    en: "2012 P1 Q8 · Intersecting Chords · Similarity & Perpendicularity",
  },
  topicTag: {
    "zh-HK": "cp-11 圓的基本性質",
    en: "cp-11 Basic Properties of Circles",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖 1 中，", en: "In Figure 1, " },
    },
    {
      text: {
        "zh-HK": "$AB$、$BC$、$CD$ 及 $AD$ 都是該圓的弦",
        en: "$AB$, $BC$, $CD$ and $AD$ are chords of the circle",
      },
      givenId: "g-chords",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$AC$ 與 $BD$ 相交於 $E$",
        en: "$AC$ and $BD$ intersect at $E$",
      },
      givenId: "g-intersect",
    },
    {
      text: { "zh-HK": "。已知 ", en: ". Given " },
    },
    {
      text: { "zh-HK": "$BE = 8\\,\\mathrm{cm}$", en: "$BE = 8\\,\\mathrm{cm}$" },
      givenId: "g-be",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: { "zh-HK": "$CE = 20\\,\\mathrm{cm}$", en: "$CE = 20\\,\\mathrm{cm}$" },
      givenId: "g-ce",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$DE = 15\\,\\mathrm{cm}$", en: "$DE = 15\\,\\mathrm{cm}$" },
      givenId: "g-de",
    },
    {
      text: { "zh-HK": "。(a) ", en: ". (a) " },
    },
    {
      text: {
        "zh-HK": "寫出一對相似三角形並求 $AE$",
        en: "Write down a pair of similar triangles and find $AE$",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。(b) 設 ", en: ". (b) Suppose " },
    },
    {
      text: { "zh-HK": "$AB = 10\\,\\mathrm{cm}$", en: "$AB = 10\\,\\mathrm{cm}$" },
      givenId: "g-ab",
    },
    {
      text: { "zh-HK": "，", en: ". " },
    },
    {
      text: {
        "zh-HK": "$AC$ 與 $BD$ 是否互相垂直？",
        en: "Are $AC$ and $BD$ perpendicular?",
      },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-chords": {
      id: "g-chords",
      caption: {
        "zh-HK": "已知四條圓弦 AB、BC、CD 及 AD",
        en: "Given four chords AB, BC, CD and AD of the circle",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "B", b: "C", tone: "primary" },
        { a: "C", b: "D", tone: "primary" },
        { a: "A", b: "D", tone: "primary" },
      ],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
      ],
    },
    "g-intersect": {
      id: "g-intersect",
      caption: {
        "zh-HK": "弦 AC 與 BD 相交於點 E",
        en: "Chords AC and BD intersect at E",
      },
      segments: [
        { a: "A", b: "C", tone: "primary" },
        { a: "B", b: "D", tone: "primary" },
      ],
      points: [{ id: "E", tone: "primary" }],
    },
    "g-be": {
      id: "g-be",
      caption: {
        "zh-HK": "已知 BE = 8 cm",
        en: "Given BE = 8 cm",
      },
      segments: [
        { a: "B", b: "E", tone: "primary", label: "8 cm", labelOffset: [30, 18] },
      ],
    },
    "g-ce": {
      id: "g-ce",
      caption: {
        "zh-HK": "已知 CE = 20 cm",
        en: "Given CE = 20 cm",
      },
      segments: [
        { a: "C", b: "E", tone: "primary", label: "20 cm", labelOffset: [-6, -24] },
      ],
    },
    "g-de": {
      id: "g-de",
      caption: {
        "zh-HK": "已知 DE = 15 cm",
        en: "Given DE = 15 cm",
      },
      segments: [
        { a: "D", b: "E", tone: "primary", label: "15 cm", labelOffset: [34, 28] },
      ],
    },
    "g-ab": {
      id: "g-ab",
      caption: {
        "zh-HK": "(b) 已知 AB = 10 cm",
        en: "(b) Given AB = 10 cm",
      },
      segments: [
        { a: "A", b: "B", tone: "primary", label: "10 cm", labelOffset: [4, 4] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-ae",
    caption: {
      "zh-HK": "(a) 寫出相似三角形並求 AE；(b) 判斷 AC 與 BD 是否垂直",
      en: "(a) Identify similar △s & find AE; (b) Judge whether AC ⊥ BD",
    },
    segments: [
      { a: "A", b: "E", tone: "target", label: "?", labelOffset: [4, -18] },
    ],
  },
  targetLabel: {
    "zh-HK": "(a) 相似與 $AE$ ｜ (b) $AC \\perp BD$？",
    en: "(a) Similar △s & $AE$ | (b) Is $AC \\perp BD$?",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推拆解", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 分部推演", en: "② Solve Parts (a)–(b)" },
  },
  frames: [
    // ── Part 1: Backwards Planning (ZERO derived tone, ZERO computed numbers!) ──
    {
      id: "s1-spot-bow-tie",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "先看 (a)：相交弦 $AC$、$BD$ 圍出「蝴蝶結」形的 $\\triangle AED$ 與 $\\triangle BEC$，已知三邊 $8$、$20$、$15\\,\\mathrm{cm}$，正欠目標邊 $AE$！",
        en: "Start with (a): intersecting chords $AC$ and $BD$ form bow-tie triangles $\\triangle AED$ and $\\triangle BEC$ with given sides $8$, $20$, $15\\,\\mathrm{cm}$ and target $AE$!",
      },
      formula: {
        "zh-HK": "$BE = 8,\\; CE = 20,\\; DE = 15 \\quad (\\triangle AED,\\; \\triangle BEC)$",
        en: "$BE = 8,\\; CE = 20,\\; DE = 15 \\quad (\\triangle AED,\\; \\triangle BEC)$",
      },
      highlight: {
        id: "h-s1-spot-bow-tie",
        caption: {
          "zh-HK": "鎖定蝴蝶結形的 △AED 與 △BEC，標出已知三段與目標 AE",
          en: "Spot bow-tie △AED and △BEC with given lengths and target AE",
        },
        circles: [{ centerId: "O", tone: "secondary" }],
        polygons: [
          { points: ["A", "E", "D"], tone: "secondary" },
          { points: ["B", "E", "C"], tone: "primary" },
        ],
        segments: [
          { a: "A", b: "E", tone: "target", label: "?", labelOffset: [4, -18] },
          { a: "D", b: "E", tone: "primary", label: "15 cm", labelOffset: [34, 28] },
          { a: "A", b: "D", tone: "secondary" },
          { a: "B", b: "E", tone: "primary", label: "8 cm", labelOffset: [30, 18] },
          { a: "C", b: "E", tone: "primary", label: "20 cm", labelOffset: [-6, -24] },
          { a: "B", b: "C", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定蝴蝶結三角形", en: "Spot bow-tie △s" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "B", b: "E", tone: "primary", strokeHidden: true, label: "8 cm", labelOffset: [30, 18] },
          { a: "C", b: "E", tone: "primary", strokeHidden: true, label: "20 cm", labelOffset: [-6, -24] },
          { a: "D", b: "E", tone: "primary", strokeHidden: true, label: "15 cm", labelOffset: [34, 28] },
        ],
      },
    },
    {
      id: "s2-checkpoint-same-seg",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "要證 $\\triangle AED$ 與 $\\triangle BEC$ 相似，先看看同對弧 $CD$ 的 $\\angle EAD$ 與 $\\angle EBC$！",
        en: "To link $\\triangle AED$ and $\\triangle BEC$, inspect $\\angle EAD$ and $\\angle EBC$ subtending arc $CD$!",
      },
      highlight: {
        id: "h-s2-checkpoint-same-seg",
        caption: {
          "zh-HK": "∠EAD 與 ∠EBC 同對弧 CD，四條完整弦同時點亮",
          en: "∠EAD and ∠EBC both subtend arc CD across all four chords",
        },
        circles: [{ centerId: "O", tone: "secondary" }],
        circleArcs: [{ centerId: "O", from: "C", to: "D", tone: "target" }],
        segments: [
          { a: "A", b: "C", tone: "primary" },
          { a: "A", b: "D", tone: "primary" },
          { a: "B", b: "C", tone: "secondary" },
          { a: "B", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 32, label: "?" },
          { vertex: "B", arm1: "C", arm2: "D", tone: "target", radius: 30, label: "?" },
        ],
      },
      callout: {
        custom: { "zh-HK": "共弧引出等角", en: "Same arc → equal ∠s" },
        tone: "target",
      },
      checkpoint: {
        id: "cp-2012-p1-q8-same-seg",
        prompt: {
          "zh-HK": "動動腦：憑哪條圓性質得知 $\\angle EAD = \\angle EBC$？",
          en: "Think: which circle property gives $\\angle EAD = \\angle EBC$?",
        },
        options: [
          {
            id: "opt-cyclic-opp",
            label: {
              "zh-HK": "圓內接四邊形對角互補",
              en: "Opposite angles of cyclic quad.",
            },
            correct: false,
            hint: {
              "zh-HK": "兩角同在弧 $CD$ 一側，並非四邊形對角。",
              en: "Both angles lie on the same side of arc $CD$, not opposite.",
            },
          },
          {
            id: "opt-same-seg",
            label: {
              "zh-HK": "同弓形內的圓周角",
              en: "Angles in the same segment",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！同對弧 $CD$，立刻得 $\\angle EAD = \\angle EBC$。",
              en: "Correct! Facing arc $CD$ gives $\\angle EAD = \\angle EBC$.",
            },
          },
          {
            id: "opt-alt-seg",
            label: {
              "zh-HK": "交錯弓形的圓周角",
              en: "Angle in alternate segment",
            },
            correct: false,
            hint: {
              "zh-HK": "圖中沒有切線，留意兩角同對哪條弧。",
              en: "There is no tangent here; check which arc both angles face.",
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
        "zh-HK": "再預覽 (b)：算出 $AE$ 後，配已知 $BE = 8\\,\\mathrm{cm}$ 與 $AB = 10\\,\\mathrm{cm}$，在 $\\triangle ABE$ 檢驗 $AE^2 + BE^2$ 是否等於 $AB^2$ 即可判斷垂直！",
        en: "Preview (b): once $AE$ is known, together with $BE = 8\\,\\mathrm{cm}$ and $AB = 10\\,\\mathrm{cm}$, test whether $AE^2 + BE^2 = AB^2$ in $\\triangle ABE$!",
      },
      formula: {
        "zh-HK": "$\\text{檢驗 } AE^2 + BE^2 \\overset{?}{=} AB^2 \\implies \\angle AEB \\overset{?}{=} 90^{\\circ}$",
        en: "$\\text{Test } AE^2 + BE^2 \\overset{?}{=} AB^2 \\implies \\angle AEB \\overset{?}{=} 90^{\\circ}$",
      },
      highlight: {
        id: "h-s3-plan-part-b",
        caption: {
          "zh-HK": "在 △ABE 中三邊齊備後，檢驗 ∠AEB 是否直角",
          en: "Once all three sides of △ABE are known, test whether ∠AEB is 90°",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "secondary" }],
        segments: [
          { a: "A", b: "E", tone: "target", label: "?", labelOffset: [-6, 22] },
          { a: "B", b: "E", tone: "primary", label: "8 cm", labelOffset: [30, 18] },
          { a: "A", b: "B", tone: "primary", label: "10 cm", labelOffset: [4, 4] },
        ],
        angles: [
          { vertex: "E", arm1: "A", arm2: "B", tone: "target", radius: 26, label: "?" },
        ],
      },
      callout: {
        custom: { "zh-HK": "檢驗是否直角", en: "Test for right angle" },
        tone: "target",
      },
    },

    // ── Part 2: Forward Proofs & Calculations (1 theorem per frame) ──────────
    {
      id: "f1-same-segment",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 1 步（(a)）：$\\angle EAD$ 與 $\\angle EBC$ 同對弧 $CD$，由同弓形內的圓周角得兩角相等；同理對弧 $AB$ 得 $\\angle EDA = \\angle ECB$。",
        en: "Step 1 ((a)): $\\angle EAD$ and $\\angle EBC$ subtend arc $CD$, so they are equal; similarly, arc $AB$ gives $\\angle EDA = \\angle ECB$.",
      },
      formula: {
        "zh-HK": "$\\angle EAD = \\angle EBC \\quad \\text{及} \\quad \\angle EDA = \\angle ECB$",
        en: "$\\angle EAD = \\angle EBC \\quad \\text{and} \\quad \\angle EDA = \\angle ECB$",
      },
      highlight: {
        id: "h-f1-same-segment",
        caption: {
          "zh-HK": "同對弧 CD 得 ∠EAD = ∠EBC；同對弧 AB 得 ∠EDA = ∠ECB",
          en: "Arc CD gives ∠EAD = ∠EBC; arc AB gives ∠EDA = ∠ECB",
        },
        circles: [{ centerId: "O", tone: "secondary" }],
        circleArcs: [{ centerId: "O", from: "C", to: "D", tone: "derived" }],
        segments: [
          { a: "A", b: "C", tone: "derived" },
          { a: "A", b: "D", tone: "derived" },
          { a: "B", b: "C", tone: "derived" },
          { a: "B", b: "D", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", radius: 32 },
          { vertex: "B", arm1: "C", arm2: "D", tone: "derived", radius: 30 },
          { vertex: "D", arm1: "B", arm2: "A", tone: "secondary", radius: 42, doubleArc: true },
          { vertex: "C", arm1: "A", arm2: "B", tone: "secondary", radius: 44, doubleArc: true },
        ],
      },
      callout: {
        theorem: {
          zh: "同弓形內的圓周角",
          en: "∠s in the same segment",
        },
        tone: "derived",
      },
    },
    {
      id: "f2-similar-triangles",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 2 步（(a)）：配對頂角 $\\angle AED = \\angle BEC$，三組對應角全等，故 $\\triangle AED \\sim \\triangle BEC$（對應順序 $A\\leftrightarrow B$、$E\\leftrightarrow E$、$D\\leftrightarrow C$）！",
        en: "Step 2 ((a)): With vertically opposite $\\angle AED = \\angle BEC$, all three angle pairs match, so $\\triangle AED \\sim \\triangle BEC$ ($A\\leftrightarrow B$, $E\\leftrightarrow E$, $D\\leftrightarrow C$)!",
      },
      formula: {
        "zh-HK": "$\\angle EAD = \\angle EBC,\\; \\angle EDA = \\angle ECB,\\; \\angle AED = \\angle BEC \\implies \\triangle AED \\sim \\triangle BEC\\;(\\mathrm{AAA})$",
        en: "$\\angle EAD = \\angle EBC,\\; \\angle EDA = \\angle ECB,\\; \\angle AED = \\angle BEC \\implies \\triangle AED \\sim \\triangle BEC\\;(\\mathrm{AAA})$",
      },
      highlight: {
        id: "h-f2-similar-triangles",
        caption: {
          "zh-HK": "三組對應角相等，證得 △AED ~ △BEC",
          en: "Three pairs of equal angles establish △AED ~ △BEC",
        },
        polygons: [
          { points: ["A", "E", "D"], tone: "derived", label: "△AED", labelOffset: [-6, 12] },
          { points: ["B", "E", "C"], tone: "secondary", label: "△BEC", labelOffset: [20, -14] },
        ],
        segments: [
          { a: "A", b: "E", tone: "derived" },
          { a: "D", b: "E", tone: "derived" },
          { a: "A", b: "D", tone: "derived" },
          { a: "B", b: "E", tone: "secondary" },
          { a: "C", b: "E", tone: "secondary" },
          { a: "B", b: "C", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "E", arm2: "D", tone: "derived", radius: 32 },
          { vertex: "B", arm1: "E", arm2: "C", tone: "derived", radius: 30 },
          { vertex: "D", arm1: "E", arm2: "A", tone: "secondary", radius: 42, doubleArc: true },
          { vertex: "C", arm1: "E", arm2: "B", tone: "secondary", radius: 44, doubleArc: true },
          { vertex: "E", arm1: "A", arm2: "D", tone: "primary", radius: 20 },
          { vertex: "E", arm1: "B", arm2: "C", tone: "primary", radius: 20 },
        ],
      },
      callout: {
        theorem: {
          zh: "相似三角形",
          en: "AAA",
        },
        tone: "derived",
      },
    },
    {
      id: "f3-find-ae",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 3 步（(a)）：由相似三角形對應邊成比例，$\\dfrac{DE}{CE} = \\dfrac{15}{20} = \\dfrac{3}{4}$，把 $BE = 8\\,\\mathrm{cm}$ 乘以 $\\dfrac{3}{4}$ 即得 $AE = 6\\,\\mathrm{cm}$！",
        en: "Step 3 ((a)): By corresponding sides of similar triangles, $\\dfrac{DE}{CE} = \\dfrac{15}{20} = \\dfrac{3}{4}$; scaling $BE = 8\\,\\mathrm{cm}$ by $\\dfrac{3}{4}$ gives $AE = 6\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$\\dfrac{AE}{BE} = \\dfrac{DE}{CE} \\implies AE = 8 \\times \\dfrac{15}{20} = 8 \\times \\dfrac{3}{4} = 6\\,\\mathrm{cm}$",
        en: "$\\dfrac{AE}{BE} = \\dfrac{DE}{CE} \\implies AE = 8 \\times \\dfrac{15}{20} = 8 \\times \\dfrac{3}{4} = 6\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f3-find-ae",
        caption: {
          "zh-HK": "對應邊縮放倍率 × 3/4：CE(20)→DE(15)，故 BE(8)→AE(6 cm)",
          en: "Corresponding side scale × 3/4: CE(20)→DE(15), so BE(8)→AE(6 cm)",
        },
        polygons: [
          { points: ["A", "E", "D"], tone: "derived" },
          { points: ["B", "E", "C"], tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "D", tone: "derived" },
          { a: "B", b: "C", tone: "secondary" },
          { a: "C", b: "E", tone: "primary", label: "20 cm", labelOffset: [-6, -24] },
          { a: "D", b: "E", tone: "primary", label: "15 cm", labelOffset: [34, 28] },
          { a: "B", b: "E", tone: "primary", label: "8 cm", labelOffset: [30, 18] },
          { a: "A", b: "E", tone: "target", label: "6 cm", labelOffset: [-6, 22] },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "C", b: "E", offset: [15, 3] },
            to: { kind: "segment", a: "D", b: "E", offset: [3, -24] },
            tone: "secondary",
            curve: -30,
            label: "× 3/4",
            labelOffset: [26, 24],
          },
          {
            from: { kind: "segment", a: "B", b: "E" },
            to: { kind: "segment", a: "A", b: "E" },
            tone: "target",
            curve: 46,
            label: "× 3/4",
            labelOffset: [-12, -10],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "相似三角形對應邊",
          en: "corr. sides, ~ △s",
        },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "E", tone: "derived", strokeHidden: true, label: "6 cm", labelOffset: [-6, 22] },
        ],
      },
    },
    {
      id: "f4-pyth-check",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 4 步（(b)）：在 $\\triangle ABE$ 中計算兩短邊平方和：$AE^2 + BE^2 = 6^2 + 8^2 = 100$，恰好等於 $AB^2 = 10^2 = 100$！",
        en: "Step 4 ((b)): In $\\triangle ABE$, compute $AE^2 + BE^2 = 6^2 + 8^2 = 100$, which exactly equals $AB^2 = 10^2 = 100$!",
      },
      formula: {
        "zh-HK": "$AE^2 + BE^2 = 6^2 + 8^2 = 100 = 10^2 = AB^2$",
        en: "$AE^2 + BE^2 = 6^2 + 8^2 = 100 = 10^2 = AB^2$",
      },
      highlight: {
        id: "h-f4-pyth-check",
        caption: {
          "zh-HK": "△ABE 三邊為 6 cm、8 cm、10 cm，滿足 6² + 8² = 10²",
          en: "△ABE has sides 6 cm, 8 cm, 10 cm, satisfying 6² + 8² = 10²",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "E", tone: "derived", label: "6 cm", labelOffset: [-6, 22] },
          { a: "B", b: "E", tone: "primary", label: "8 cm", labelOffset: [30, 18] },
          { a: "A", b: "B", tone: "primary", label: "10 cm", labelOffset: [4, 4] },
        ],
      },
      callout: {
        custom: { "zh-HK": "驗證平方和相等", en: "Verify sum of squares" },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "B", tone: "primary", strokeHidden: true, label: "10 cm", labelOffset: [4, 4] },
        ],
      },
    },
    {
      id: "f5-converse-pyth-verdict",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 5 步（(b)）：由畢氏定理的逆定理得 $\\angle AEB = 90^{\\circ}$，故 $AC \\perp BD$，答案為「是」！",
        en: "Step 5 ((b)): By the converse of Pythagoras' theorem, $\\angle AEB = 90^{\\circ}$, so $AC \\perp BD$ (Yes)!",
      },
      formula: {
        "zh-HK": "$AE^2 + BE^2 = AB^2 \\implies \\angle AEB = 90^{\\circ} \\implies AC \\perp BD$",
        en: "$AE^2 + BE^2 = AB^2 \\implies \\angle AEB = 90^{\\circ} \\implies AC \\perp BD$",
      },
      highlight: {
        id: "h-f5-converse-pyth-verdict",
        caption: {
          "zh-HK": "6-8-10 構成直角三角形 △ABE，∠AEB = 90°，故 AC ⊥ BD",
          en: "6-8-10 forms right triangle △ABE with ∠AEB = 90°, so AC ⊥ BD",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "target" }],
        segments: [
          { a: "A", b: "C", tone: "secondary" },
          { a: "B", b: "D", tone: "secondary" },
          { a: "A", b: "E", tone: "target", label: "6 cm", labelOffset: [-6, 22] },
          { a: "B", b: "E", tone: "target", label: "8 cm", labelOffset: [30, 18] },
          { a: "A", b: "B", tone: "target", label: "10 cm", labelOffset: [4, 4] },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "target",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [-6, -2],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "畢氏定理的逆定理",
          en: "converse of Pyth. theorem",
        },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "(a) 蝴蝶結相似", en: "(a) Bow-tie Similarity" },
      text: {
        "zh-HK": "圓內兩相交弦 $AC$、$BD$ 藉同弓形內的圓周角得兩對等角，配對頂角即證 $\\triangle AED \\sim \\triangle BEC$，由比例 $15:20 = 3:4$ 求 $AE$",
        en: "Intersecting chords $AC$ and $BD$ give equal inscribed angles in the same segment plus vertical angles, yielding $\\triangle AED \\sim \\triangle BEC$ and $AE$ via $15:20 = 3:4$",
      },
    },
    {
      badge: { zh: "(b) 直角檢驗", en: "(b) Right-angle Test" },
      text: {
        "zh-HK": "算出 $AE$ 後在 $\\triangle ABE$ 比較 $AE^2 + BE^2$ 與 $AB^2$，若相等即由畢氏定理的逆定理證得 $AC \\perp BD$",
        en: "With $AE$ found, compare $AE^2 + BE^2$ against $AB^2$ in $\\triangle ABE$; equality proves $AC \\perp BD$ by the converse of Pythagoras' theorem",
      },
    },
  ],
  finalAnswers: [
    {
      part: "(a)",
      text: {
        "zh-HK": "$\\triangle AED \\sim \\triangle BEC$， $AE = 6\\,\\mathrm{cm}$",
        en: "$\\triangle AED \\sim \\triangle BEC$, $AE = 6\\,\\mathrm{cm}$",
      },
    },
    {
      part: "(b)",
      text: {
        "zh-HK": "是；因 $AE^2 + BE^2 = AB^2$，故 $AC \\perp BD$",
        en: "Yes; since $AE^2 + BE^2 = AB^2$, $AC \\perp BD$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓內兩弦相交永遠藏著一對「蝴蝶結」相似三角形！先用同弓形內的圓周角配對頂點順序（$\\triangle AED \\sim \\triangle BEC$），按比例 $3:4$ 速算 $AE = 6\\,\\mathrm{cm}$；到 (b) 問「是否垂直」時，切記寫齊 $AE^2 + BE^2 = 6^2 + 8^2 = 100 = 10^2 = AB^2$ 再引「畢氏定理的逆定理」表態！",
    en: "Two intersecting chords in a circle always form a bow-tie pair of similar triangles! Match vertices via angles in the same segment ($\\triangle AED \\sim \\triangle BEC$), scale by $3:4$ to get $AE = 6\\,\\mathrm{cm}$, then in (b) show $AE^2 + BE^2 = 6^2 + 8^2 = 100 = 10^2 = AB^2$ and cite the converse of Pythagoras' theorem to conclude $AC \\perp BD$!",
  },
};
