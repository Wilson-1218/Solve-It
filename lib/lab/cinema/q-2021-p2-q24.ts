import type { LabPrototype } from "../types.ts";

export const Q_2021_P2_Q24: LabPrototype = {
  id: "dse-2021-p2-q24",
  questionId: "dse-2021-p2-q24",
  wave: 14,
  topicIds: ["jr-22"],
  strategy: "backward",
  badge: {
    "zh-HK": "直角三角比 · 倒推找路",
    en: "Trig Ratios · Plan Backwards",
  },
  title: {
    "zh-HK": "2021 P2 Q24 · 三角比 · 雙直角三角形求邊長比",
    en: "2021 P2 Q24 · Trig Ratios · Side Ratio of Two Right Triangles",
  },
  topicTag: {
    "zh-HK": "jr-22 銳角三角比",
    en: "jr-22 Trigonometric Ratios",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中", en: "In the figure" },
      givenId: "g-figure-givens",
    },
    {
      text: { "zh-HK": "，", en: ", " },
    },
    {
      text: { "zh-HK": "$\\dfrac{AB}{CD}=$", en: "$\\dfrac{AB}{CD}=$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-figure-givens": {
      id: "g-figure-givens",
      caption: {
        "zh-HK": "圖中已知兩個直角 ∠ABC、∠ACD 及兩隻銳角 φ、θ",
        en: "Figure gives right angles ∠ABC, ∠ACD and acute angles φ, θ",
      },
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "B", b: "C", tone: "primary" },
        { a: "A", b: "C", tone: "primary" },
        { a: "C", b: "D", tone: "primary" },
        { a: "A", b: "D", tone: "primary" },
      ],
      angles: [
        { vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 18 },
        { vertex: "C", arm1: "A", arm2: "D", tone: "primary", rightAngle: true, radius: 18 },
        { vertex: "C", arm1: "A", arm2: "B", tone: "primary", radius: 42 },
        { vertex: "D", arm1: "A", arm2: "C", tone: "primary", radius: 36 },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-ab-cd",
    caption: {
      "zh-HK": "所求邊長比 AB / CD",
      en: "Target side ratio AB / CD",
    },
    segments: [
      { a: "A", b: "B", tone: "target", label: "AB", labelOffset: [26, 0] },
      { a: "C", b: "D", tone: "target", label: "CD", labelOffset: [-28, 22] },
    ],
    points: [
      { id: "A", tone: "target" },
      { id: "B", tone: "target" },
      { id: "C", tone: "target" },
      { id: "D", tone: "target" },
    ],
  },
  targetLabel: {
    "zh-HK": "邊長比 $AB / CD$",
    en: "Ratio $AB / CD$",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求比", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (ZERO derived tone, ZERO computed numbers!) ─
    {
      id: "s1-target-two-tris",
      phase: "setup",
      subtitle: {
        "zh-HK": "先由目標倒推：$AB$ 在直角 $\\triangle ABC$ 內，$CD$ 在直角 $\\triangle ACD$ 內，兩條目標邊分處不同三角形，無法直接相除！",
        en: "Work backwards from $AB / CD$: $AB$ lies in right $\\triangle ABC$ while $CD$ lies in right $\\triangle ACD$, so they sit in two separate triangles.",
      },
      formula: {
        "zh-HK": "目標：$\\dfrac{AB}{CD}$（$AB \\in \\triangle ABC$，$CD \\in \\triangle ACD$）",
        en: "Goal: $\\dfrac{AB}{CD}$ ($AB \\in \\triangle ABC$, $CD \\in \\triangle ACD$)",
      },
      highlight: {
        id: "h-s1-target-two-tris",
        caption: {
          "zh-HK": "AB 屬於直角 △ABC，CD 屬於直角 △ACD",
          en: "AB belongs to right △ABC and CD belongs to right △ACD",
        },
        polygons: [
          { points: ["A", "B", "C"], tone: "secondary" },
          { points: ["A", "C", "D"], tone: "primary" },
        ],
        segments: [
          { a: "A", b: "B", tone: "target", label: "AB", labelOffset: [26, 0] },
          { a: "B", b: "C", tone: "secondary" },
          { a: "A", b: "C", tone: "secondary" },
          { a: "C", b: "D", tone: "target", label: "CD", labelOffset: [-28, 22] },
          { a: "A", b: "D", tone: "primary" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", rightAngle: true, radius: 18 },
          { vertex: "C", arm1: "A", arm2: "D", tone: "primary", rightAngle: true, radius: 18 },
          { vertex: "C", arm1: "A", arm2: "B", tone: "secondary", radius: 42 },
          { vertex: "D", arm1: "A", arm2: "C", tone: "primary", radius: 36 },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定兩個直角三角形", en: "Spot two right triangles" },
        tone: "target",
      },
    },
    {
      id: "s2-checkpoint-bridge",
      phase: "setup",
      subtitle: {
        "zh-HK": "$AB$ 在 $\\triangle ABC$，$CD$ 在 $\\triangle ACD$，兩者分處不同直角三角形。",
        en: "$AB$ is in $\\triangle ABC$ and $CD$ is in $\\triangle ACD$.",
      },
      highlight: {
        id: "h-s2-checkpoint-bridge",
        caption: {
          "zh-HK": "觀察直角 △ABC 與直角 △ACD 之間的連結方式",
          en: "Observe how right △ABC and right △ACD connect",
        },
        polygons: [
          { points: ["A", "B", "C"], tone: "secondary" },
          { points: ["A", "C", "D"], tone: "primary" },
        ],
        segments: [
          { a: "A", b: "B", tone: "target", label: "AB", labelOffset: [26, 0] },
          { a: "B", b: "C", tone: "secondary" },
          { a: "A", b: "C", tone: "secondary" },
          { a: "C", b: "D", tone: "target", label: "CD", labelOffset: [-28, 22] },
          { a: "A", b: "D", tone: "primary" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", rightAngle: true, radius: 18 },
          { vertex: "C", arm1: "A", arm2: "D", tone: "primary", rightAngle: true, radius: 18 },
          { vertex: "C", arm1: "A", arm2: "B", tone: "secondary", radius: 42 },
          { vertex: "D", arm1: "A", arm2: "C", tone: "primary", radius: 36 },
        ],
      },
      callout: {
        custom: { "zh-HK": "尋找兩三角形的關聯", en: "Link the two triangles" },
        tone: "target",
      },
      checkpoint: {
        id: "cp-2021-p2-q24-bridge",
        prompt: {
          "zh-HK": "怎樣把 $AB$ 與 $CD$ 串連起來求比值？",
          en: "How can we link $AB$ and $CD$?",
        },
        options: [
          {
            id: "opt-assume-equal",
            label: {
              "zh-HK": "假設 $BC$ 與 $AD$ 長度相等再相除",
              en: "Assume $BC = AD$ and divide",
            },
            correct: false,
            hint: {
              "zh-HK": "題目沒有給任何等邊條件，改看看兩個三角形的邊。",
              en: "No equal sides are given; inspect both triangles.",
            },
          },
          {
            id: "opt-pyth-direct",
            label: {
              "zh-HK": "直接用畢氏定理算出 $AB$ 與 $CD$",
              en: "Use Pythagoras to find $AB$ and $CD$",
            },
            correct: false,
            hint: {
              "zh-HK": "圖中未給任何邊長數值，只標了兩隻銳角與兩隻直角。",
              en: "No side lengths are given, only angles are shown.",
            },
          },
          {
            id: "opt-shared-ac",
            label: {
              "zh-HK": "以共邊 $AC$ 分別表示 $AB$ 與 $CD$ 再相除",
              en: "Express $AB, CD$ via shared side $AC$",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！兩邊都寫成 $AC$ 的倍數，相除時 $AC$ 便自動約去。",
              en: "Correct! Expressing both via $AC$ lets $AC$ cancel out.",
            },
          },
        ],
      },
    },
    {
      id: "s3-plan-bridge-ac",
      phase: "setup",
      subtitle: {
        "zh-HK": "鎖定共邊 $AC$ 作橋樑！在直角 $\\triangle ABC$ 用 $\\phi$ 連起 $AB$ 與 $AC$，在直角 $\\triangle ACD$ 用 $\\theta$ 連起 $CD$ 與 $AC$，最後相除約去 $AC$！",
        en: "Lock shared side $AC$ as the bridge! Link $AB$ to $AC$ via $\\phi$ in right $\\triangle ABC$, link $CD$ to $AC$ via $\\theta$ in right $\\triangle ACD$, then divide so $AC$ cancels!",
      },
      formula: {
        "zh-HK": "計劃：$AB \\xleftarrow{\\,\\phi\\,} AC \\xrightarrow{\\,\\theta\\,} CD$\n$\\implies \\dfrac{AB}{CD}$ 約去 $AC$",
        en: "Plan: $AB \\xleftarrow{\\,\\phi\\,} AC \\xrightarrow{\\,\\theta\\,} CD$\n$\\implies AC$ cancels in $\\dfrac{AB}{CD}$",
      },
      highlight: {
        id: "h-s3-plan-bridge-ac",
        caption: {
          "zh-HK": "以共邊 AC 串連目標邊 AB（靠 φ）與 CD（靠 θ）",
          en: "Shared side AC bridges AB (via φ) and CD (via θ)",
        },
        polygons: [
          { points: ["A", "B", "C"], tone: "secondary" },
          { points: ["A", "C", "D"], tone: "primary" },
        ],
        segments: [
          {
            a: "A",
            b: "C",
            tone: "primary",
            label: { "zh-HK": "共邊 AC", en: "Shared AC" },
            labelOffset: [-42, -32],
          },
          { a: "A", b: "B", tone: "target", label: "AB", labelOffset: [26, 0] },
          { a: "B", b: "C", tone: "secondary" },
          { a: "C", b: "D", tone: "target", label: "CD", labelOffset: [-28, 22] },
          { a: "A", b: "D", tone: "primary" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", rightAngle: true, radius: 18 },
          { vertex: "C", arm1: "A", arm2: "D", tone: "primary", rightAngle: true, radius: 18 },
          { vertex: "C", arm1: "A", arm2: "B", tone: "secondary", radius: 42 },
          { vertex: "D", arm1: "A", arm2: "C", tone: "primary", radius: 36 },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "A", b: "B" },
            to: { kind: "segment", a: "A", b: "C" },
            tone: "target",
            dashed: true,
            curve: -42,
          },
          {
            from: { kind: "segment", a: "C", b: "D" },
            to: { kind: "segment", a: "A", b: "C" },
            tone: "target",
            dashed: true,
            curve: 36,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定共邊 AC 作橋樑", en: "Use shared side AC" },
        tone: "primary",
      },
    },

    // ── Part 2: Forward Calculations (1 theorem per frame, full right triangle lit) ─
    {
      id: "f1-ab-sin-phi",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：在直角 $\\triangle ABC$ 中，$\\angle ABC = 90^{\\circ}$，相對於 $\\phi$，$AB$ 是對邊、$AC$ 是斜邊，由正弦三角比得 $AB = AC\\sin\\phi$！",
        en: "Step 1: In right $\\triangle ABC$ ($\\angle ABC = 90^{\\circ}$), $AB$ is opposite to $\\phi$ and $AC$ is the hypotenuse, so the sine ratio gives $AB = AC\\sin\\phi$!",
      },
      formula: {
        "zh-HK": "$\\sin\\phi = \\dfrac{AB}{AC} \\implies AB = AC\\sin\\phi$",
        en: "$\\sin\\phi = \\dfrac{AB}{AC} \\implies AB = AC\\sin\\phi$",
      },
      highlight: {
        id: "h-f1-ab-sin-phi",
        caption: {
          "zh-HK": "在直角 △ABC 用正弦三角比得出 AB = AC sin φ",
          en: "Sine ratio in right △ABC gives AB = AC sin φ",
        },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        segments: [
          { a: "A", b: "C", tone: "primary", label: "AC", labelOffset: [-26, -24] },
          { a: "B", b: "C", tone: "derived" },
          { a: "A", b: "B", tone: "derived", label: "AC sin φ", labelOffset: [-54, 18] },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 18 },
          { vertex: "C", arm1: "A", arm2: "B", tone: "primary", radius: 42 },
        ],
        points: [
          { id: "A", tone: "derived" },
          { id: "B", tone: "derived" },
          { id: "C", tone: "derived" },
        ],
      },
      callout: {
        theorem: {
          zh: "正弦三角比",
          en: "sine ratio",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          {
            a: "A",
            b: "B",
            tone: "derived",
            strokeHidden: true,
            label: "AC sin φ",
            labelOffset: [-54, 18],
          },
        ],
      },
    },
    {
      id: "f2-cd-tan-theta",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：在直角 $\\triangle ACD$ 中，$\\angle ACD = 90^{\\circ}$，相對於 $\\theta$，$AC$ 是對邊、$CD$ 是鄰邊，由正切三角比得 $CD = \\dfrac{AC}{\\tan\\theta}$！",
        en: "Step 2: In right $\\triangle ACD$ ($\\angle ACD = 90^{\\circ}$), $AC$ is opposite to $\\theta$ and $CD$ is adjacent, so the tangent ratio gives $CD = \\dfrac{AC}{\\tan\\theta}$!",
      },
      formula: {
        "zh-HK": "$\\tan\\theta = \\dfrac{AC}{CD} \\implies CD = \\dfrac{AC}{\\tan\\theta}$",
        en: "$\\tan\\theta = \\dfrac{AC}{CD} \\implies CD = \\dfrac{AC}{\\tan\\theta}$",
      },
      highlight: {
        id: "h-f2-cd-tan-theta",
        caption: {
          "zh-HK": "在直角 △ACD 用正切三角比得出 CD = AC / tan θ",
          en: "Tangent ratio in right △ACD gives CD = AC / tan θ",
        },
        polygons: [{ points: ["A", "C", "D"], tone: "derived" }],
        segments: [
          { a: "A", b: "C", tone: "primary", label: "AC", labelOffset: [-26, -24] },
          { a: "A", b: "D", tone: "derived" },
          { a: "C", b: "D", tone: "derived", label: "AC / tan θ", labelOffset: [-62, 36] },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "D", tone: "primary", rightAngle: true, radius: 18 },
          { vertex: "D", arm1: "A", arm2: "C", tone: "primary", radius: 36 },
        ],
        points: [
          { id: "A", tone: "derived" },
          { id: "C", tone: "derived" },
          { id: "D", tone: "derived" },
        ],
      },
      callout: {
        theorem: {
          zh: "正切三角比",
          en: "tangent ratio",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          {
            a: "C",
            b: "D",
            tone: "derived",
            strokeHidden: true,
            label: "AC / tan θ",
            labelOffset: [-62, 36],
          },
        ],
      },
    },
    {
      id: "f3-ratio-ab-cd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：把兩條以 $AC$ 表示的式子相除，共邊 $AC$ 直接約去，即得 $\\dfrac{AB}{CD} = \\tan\\theta\\sin\\phi$！（選 D）",
        en: "Step 3: Divide the two expressions in terms of $AC$; the shared side $AC$ cancels cleanly, giving $\\dfrac{AB}{CD} = \\tan\\theta\\sin\\phi$! (Ans: D)",
      },
      formula: {
        "zh-HK": "$\\dfrac{AB}{CD} = AC\\sin\\phi \\div \\dfrac{AC}{\\tan\\theta}$\n$\\implies \\dfrac{AB}{CD} = \\tan\\theta\\sin\\phi$",
        en: "$\\dfrac{AB}{CD} = AC\\sin\\phi \\div \\dfrac{AC}{\\tan\\theta}$\n$\\implies \\dfrac{AB}{CD} = \\tan\\theta\\sin\\phi$",
      },
      highlight: {
        id: "h-f3-ratio-ab-cd",
        caption: {
          "zh-HK": "將 AB 與 CD 相除約去共邊 AC，得出 tan θ sin φ（選 D）",
          en: "Divide AB by CD to cancel AC, yielding tan θ sin φ (Ans: D)",
        },
        polygons: [
          { points: ["A", "B", "C"], tone: "secondary" },
          { points: ["A", "C", "D"], tone: "primary" },
        ],
        segments: [
          { a: "A", b: "C", tone: "primary", label: "AC", labelOffset: [-26, -24] },
          { a: "B", b: "C", tone: "secondary" },
          { a: "A", b: "D", tone: "primary" },
          { a: "A", b: "B", tone: "target", label: "AC sin φ", labelOffset: [-54, 18] },
          { a: "C", b: "D", tone: "target", label: "AC / tan θ", labelOffset: [-62, 36] },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", rightAngle: true, radius: 18 },
          { vertex: "C", arm1: "A", arm2: "D", tone: "primary", rightAngle: true, radius: 18 },
          { vertex: "C", arm1: "A", arm2: "B", tone: "secondary", radius: 42 },
          { vertex: "D", arm1: "A", arm2: "C", tone: "primary", radius: 36 },
        ],
        points: [
          { id: "A", tone: "target" },
          { id: "B", tone: "target" },
          { id: "C", tone: "target" },
          { id: "D", tone: "target" },
        ],
      },
      callout: {
        custom: { "zh-HK": "約去共邊 AC 得比值", en: "Cancel shared side AC" },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "分屬兩三角形", en: "Two Right Triangles" },
      text: {
        "zh-HK": "目標邊 $AB$ 在直角 $\\triangle ABC$（含 $\\phi$），$CD$ 在直角 $\\triangle ACD$（含 $\\theta$），兩者分處不同直角三角形",
        en: "Target sides $AB$ (in right $\\triangle ABC$ with $\\phi$) and $CD$ (in right $\\triangle ACD$ with $\\theta$) belong to two separate right triangles",
      },
    },
    {
      badge: { zh: "共邊作橋樑", en: "Shared Side Bridge" },
      text: {
        "zh-HK": "兩個直角三角形共用邊 $AC$，分別用銳角三角比把 $AB$ 與 $CD$ 寫成 $AC$ 的倍數，相除即可約去 $AC$",
        en: "Both right triangles share side $AC$, so expressing $AB$ and $CD$ in terms of $AC$ via trig ratios lets $AC$ cancel upon division",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "遇見兩個相連的直角三角形卻沒給任何邊長數值，只要求邊長比（如 $\\dfrac{AB}{CD}$）時，第一時間鎖定兩者的「共邊」（本題為 $AC$）作橋樑！分別用銳角三角比把兩條目標邊寫成共邊的倍數（$AB = AC\\sin\\phi$、$CD = \\dfrac{AC}{\\tan\\theta}$），相除時共邊自動約去，立即鎖定答案 $\\tan\\theta\\sin\\phi$！",
    en: "When two joined right-angled triangles have no given side lengths and ask for a side ratio like $\\dfrac{AB}{CD}$, immediately lock onto their shared side ($AC$) as a bridge! Express both target sides in terms of $AC$ using trig ratios ($AB = AC\\sin\\phi$ and $CD = \\dfrac{AC}{\\tan\\theta}$), then divide so $AC$ cancels cleanly to give $\\tan\\theta\\sin\\phi$!",
  },
};
