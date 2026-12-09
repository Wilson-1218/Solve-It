import type { LabPrototype } from "../types.ts";

export const Q_2025_P2_Q18: LabPrototype = {
  id: "dse-2025-p2-q18",
  questionId: "dse-2025-p2-q18",
  wave: 14,
  topicIds: ["jr-22"],
  strategy: "backward",
  badge: {
    "zh-HK": "三角形邊長 · 倒推拆解",
    en: "Triangle Lengths · Plan Backwards",
  },
  title: {
    "zh-HK": "2025 P2 Q18 · 三角形求邊長 · 線段比例與三條已知邊",
    en: "2025 P2 Q18 · Triangle Lengths · Segment Ratio & Three Given Sides",
  },
  topicTag: {
    "zh-HK": "jr-22 畢氏定理及其逆定理",
    en: "jr-22 Pythagoras' Theorem & Its Converse",
  },
  stemSegments: [
    {
      text: {
        "zh-HK": "圖中所示為三角形 $WXY$。令 ",
        en: "The figure shows the triangle $WXY$. Let ",
      },
    },
    {
      text: {
        "zh-HK": "$Z$ 為位於 $WY$ 上的一點",
        en: "$Z$ be a point lying on $WY$",
      },
      givenId: "g-point-z",
    },
    {
      text: { "zh-HK": "，使得 ", en: " such that " },
    },
    {
      text: {
        "zh-HK": "$WY:XY = XY:YZ$",
        en: "$WY:XY = XY:YZ$",
      },
      givenId: "g-ratio",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$WX = 65\\,\\mathrm{cm}$",
        en: "$WX = 65\\,\\mathrm{cm}$",
      },
      givenId: "g-wx",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: {
        "zh-HK": "$WZ = 25\\,\\mathrm{cm}$",
        en: "$WZ = 25\\,\\mathrm{cm}$",
      },
      givenId: "g-wz",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$XZ = 60\\,\\mathrm{cm}$",
        en: "$XZ = 60\\,\\mathrm{cm}$",
      },
      givenId: "g-xz",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$XY =$", en: "$XY =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-point-z": {
      id: "g-point-z",
      caption: {
        "zh-HK": "已知點 Z 位於直線 WY 上",
        en: "Given point Z lies on straight line WY",
      },
      segments: [
        { a: "W", b: "Z", tone: "primary" },
        { a: "Z", b: "Y", tone: "primary" },
      ],
      points: [{ id: "Z", tone: "primary" }],
    },
    "g-ratio": {
      id: "g-ratio",
      caption: {
        "zh-HK": "已知線段比例 WY : XY = XY : YZ",
        en: "Given segment ratio WY : XY = XY : YZ",
      },
      segments: [
        { a: "W", b: "Y", tone: "primary" },
        { a: "X", b: "Y", tone: "primary" },
        { a: "Z", b: "Y", tone: "primary" },
      ],
    },
    "g-wx": {
      id: "g-wx",
      caption: {
        "zh-HK": "已知 WX = 65 cm",
        en: "Given WX = 65 cm",
      },
      segments: [
        { a: "W", b: "X", tone: "primary", label: "65 cm", labelOffset: [-42, -16] },
      ],
    },
    "g-wz": {
      id: "g-wz",
      caption: {
        "zh-HK": "已知 WZ = 25 cm",
        en: "Given WZ = 25 cm",
      },
      segments: [
        { a: "W", b: "Z", tone: "primary", label: "25 cm", labelOffset: [0, 26] },
      ],
    },
    "g-xz": {
      id: "g-xz",
      caption: {
        "zh-HK": "已知 XZ = 60 cm",
        en: "Given XZ = 60 cm",
      },
      segments: [
        { a: "X", b: "Z", tone: "primary", label: "60 cm", labelOffset: [40, 0] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-xy",
    caption: {
      "zh-HK": "所求線段 XY 的長度",
      en: "Target length of segment XY",
    },
    segments: [
      { a: "X", b: "Y", tone: "target", label: "?", labelOffset: [38, -28] },
    ],
  },
  targetLabel: {
    "zh-HK": "$XY$ 的長度",
    en: "Length of $XY$",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推拆解", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求邊長", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (ZERO derived tone, ZERO computed numbers!) ─
    {
      id: "s1-target-xzy",
      phase: "setup",
      subtitle: {
        "zh-HK": "先由目標倒推：$XY$ 在 $\\triangle XZY$ 內，已知 $XZ = 60\\,\\mathrm{cm}$，要算出 $XY$，需先定出 $\\angle XZY$ 與 $XY, YZ$ 的關係。",
        en: "Work backwards from $XY$: in $\\triangle XZY$ with $XZ = 60\\,\\mathrm{cm}$, we need $\\angle XZY$ and a link between $XY$ and $YZ$.",
      },
      formula: {
        "zh-HK": "$\\triangle XZY:\\; XZ = 60\\,\\mathrm{cm},\\; XY = ?$",
        en: "$\\triangle XZY:\\; XZ = 60\\,\\mathrm{cm},\\; XY = ?$",
      },
      highlight: {
        id: "h-s1-target-xzy",
        caption: {
          "zh-HK": "鎖定 △XZY 中的目標邊 XY 與關鍵角 ∠XZY",
          en: "Focus on target side XY and key angle ∠XZY inside △XZY",
        },
        polygons: [{ points: ["X", "Z", "Y"], tone: "secondary" }],
        segments: [
          { a: "X", b: "Y", tone: "target", label: "?", labelOffset: [38, -28] },
          { a: "X", b: "Z", tone: "primary", label: "60 cm", labelOffset: [40, 0] },
          { a: "Z", b: "Y", tone: "secondary" },
        ],
        angles: [
          { vertex: "Z", arm1: "X", arm2: "Y", tone: "target", radius: 26, label: "?" },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "X", b: "Y" },
            to: { kind: "angle", vertex: "Z", arm1: "X", arm2: "Y", radius: 26 },
            tone: "target",
            dashed: true,
            curve: -32,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定 △XZY 與 ∠XZY", en: "Focus on △XZY & ∠XZY" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "X", b: "Z", tone: "primary", strokeHidden: true, label: "60 cm", labelOffset: [40, 0] },
        ],
      },
    },
    {
      id: "s2-trace-wxz",
      phase: "setup",
      subtitle: {
        "zh-HK": "$Z$ 在直線 $WY$ 上，$\\angle WZX$ 就在 $\\angle XZY$ 旁；而 $\\triangle WXZ$ 三邊全已知（$25$、$60$、$65\\,\\mathrm{cm}$），正好用來定角！",
        en: "$Z$ lies on line $WY$, putting $\\angle WZX$ beside $\\angle XZY$; $\\triangle WXZ$ has all 3 sides ($25, 60, 65\\,\\mathrm{cm}$) to lock the angle!",
      },
      formula: {
        "zh-HK": "$\\triangle WXZ:\\; WZ = 25,\\; XZ = 60,\\; WX = 65$",
        en: "$\\triangle WXZ:\\; WZ = 25,\\; XZ = 60,\\; WX = 65$",
      },
      highlight: {
        id: "h-s2-trace-wxz",
        caption: {
          "zh-HK": "沿直線 WY 轉看三邊全已知的 △WXZ",
          en: "Trace along straight line WY to △WXZ with all 3 sides known",
        },
        polygons: [{ points: ["W", "X", "Z"], tone: "secondary" }],
        segments: [
          { a: "W", b: "X", tone: "primary", label: "65 cm", labelOffset: [-42, -16] },
          { a: "W", b: "Z", tone: "primary", label: "25 cm", labelOffset: [0, 26] },
          { a: "X", b: "Z", tone: "primary", label: "60 cm", labelOffset: [40, 0] },
          { a: "Z", b: "Y", tone: "secondary" },
        ],
        angles: [
          { vertex: "Z", arm1: "X", arm2: "Y", tone: "secondary", radius: 24 },
          { vertex: "Z", arm1: "W", arm2: "X", tone: "target", radius: 26, label: "?" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "Z", arm1: "X", arm2: "Y", radius: 24 },
            to: { kind: "angle", vertex: "Z", arm1: "W", arm2: "X", radius: 26 },
            tone: "target",
            dashed: true,
            curve: 46,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "三邊已知的 △WXZ", en: "3 known sides of △WXZ" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "W", b: "X", tone: "primary", strokeHidden: true, label: "65 cm", labelOffset: [-42, -16] },
          { a: "W", b: "Z", tone: "primary", strokeHidden: true, label: "25 cm", labelOffset: [0, 26] },
        ],
      },
    },
    {
      id: "s3-checkpoint-ratio",
      phase: "setup",
      subtitle: {
        "zh-HK": "題目還給了 $WY:XY = XY:YZ$，且 $\\triangle WXY$ 與 $\\triangle XZY$ 共用 $\\angle Y$！",
        en: "We haven't used $WY:XY = XY:YZ$; $\\triangle WXY$ & $\\triangle XZY$ share $\\angle Y$.",
      },
      highlight: {
        id: "h-s3-checkpoint-ratio",
        caption: {
          "zh-HK": "觀察 △WXY 與 △XZY 的兩邊比例及公共角 ∠Y",
          en: "Observe the side ratio and common angle ∠Y in △WXY and △XZY",
        },
        polygons: [
          { points: ["W", "X", "Y"], tone: "secondary", dashed: true, fillHidden: true },
          { points: ["X", "Z", "Y"], tone: "secondary" },
        ],
        segments: [
          { a: "W", b: "X", tone: "secondary" },
          { a: "W", b: "Z", tone: "primary" },
          { a: "Z", b: "Y", tone: "primary" },
          { a: "X", b: "Y", tone: "primary" },
          { a: "X", b: "Z", tone: "secondary" },
        ],
        angles: [
          { vertex: "Y", arm1: "W", arm2: "X", tone: "target", radius: 44, label: "∠Y" },
        ],
      },
      callout: {
        custom: { "zh-HK": "兩邊比例與公共角 ∠Y", en: "Side ratio & common ∠Y" },
        tone: "target",
      },
      checkpoint: {
        id: "cp-2025-p2-q18-sim",
        prompt: {
          "zh-HK": "由比例與公共角 $\\angle Y$，可得甚麼？",
          en: "What follows from the ratio and $\\angle Y$?",
        },
        options: [
          {
            id: "opt-midpoint",
            label: {
              "zh-HK": "$Z$ 是 $WY$ 的中點",
              en: "$Z$ is the midpoint of $WY$",
            },
            correct: false,
            hint: {
              "zh-HK": "比例並非平分 $WY$，試留意夾著 $\\angle Y$ 的兩組邊。",
              en: "This ratio is not $WZ=ZY$; check 2 sides around $\\angle Y$.",
            },
          },
          {
            id: "opt-similar",
            label: {
              "zh-HK": "$\\triangle WXY \\sim \\triangle XZY$",
              en: "$\\triangle WXY \\sim \\triangle XZY$",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！兩邊成比例且夾角 $\\angle Y$ 相等，即得兩三角形相似！",
              en: "Right! Ratio of 2 sides & inc. $\\angle Y$ give similarity!",
            },
          },
          {
            id: "opt-congruent",
            label: {
              "zh-HK": "$\\triangle WXY \\cong \\triangle XZY$",
              en: "$\\triangle WXY \\cong \\triangle XZY$",
            },
            correct: false,
            hint: {
              "zh-HK": "$\\triangle XZY$ 只是 $\\triangle WXY$ 的一部分，大小不同，不會全等。",
              en: "$\\triangle XZY$ is smaller than $\\triangle WXY$, so not congruent.",
            },
          },
        ],
      },
    },

    // ── Part 2: Forward Atomic Proofs & Calculation (1 theorem per frame) ────────
    {
      id: "f1-similar-tri",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：在 $\\triangle WXY$ 與 $\\triangle XZY$ 中，已知 $\\dfrac{WY}{XY} = \\dfrac{XY}{YZ}$ 且共用夾角 $\\angle WYX = \\angle XYZ$，故兩三角形相似！",
        en: "Step 1: In $\\triangle WXY$ and $\\triangle XZY$, $\\dfrac{WY}{XY} = \\dfrac{XY}{YZ}$ with common included angle $\\angle WYX = \\angle XYZ$, so they are similar!",
      },
      formula: {
        "zh-HK": "$\\dfrac{WY}{XY} = \\dfrac{XY}{YZ},\\; \\angle WYX = \\angle XYZ \\implies \\triangle WXY \\sim \\triangle XZY$",
        en: "$\\dfrac{WY}{XY} = \\dfrac{XY}{YZ},\\; \\angle WYX = \\angle XYZ \\implies \\triangle WXY \\sim \\triangle XZY$",
      },
      highlight: {
        id: "h-f1-similar-tri",
        caption: {
          "zh-HK": "兩邊成比例且夾角 ∠Y 相等，證得 △WXY ~ △XZY",
          en: "Proportional sides with common ∠Y prove △WXY ~ △XZY",
        },
        polygons: [
          { points: ["W", "X", "Y"], tone: "secondary", dashed: true, fillHidden: true },
          { points: ["X", "Z", "Y"], tone: "derived" },
        ],
        segments: [
          { a: "W", b: "X", tone: "derived" },
          { a: "W", b: "Z", tone: "derived" },
          { a: "Z", b: "Y", tone: "derived" },
          { a: "X", b: "Y", tone: "derived" },
          { a: "X", b: "Z", tone: "derived" },
        ],
        angles: [
          { vertex: "Y", arm1: "W", arm2: "X", tone: "derived", radius: 44, label: "∠Y" },
        ],
      },
      callout: {
        theorem: {
          zh: "兩邊成比例且夾角相等",
          en: "ratio of 2 sides, inc. ∠",
        },
        tone: "derived",
      },
    },
    {
      id: "f2-corr-sides",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：由 $\\triangle WXY \\sim \\triangle XZY$ 的對應邊比例，得 $\\dfrac{XY}{YZ} = \\dfrac{WX}{XZ} = \\dfrac{65}{60} = \\dfrac{13}{12}$，於是設 $XY = 13k$、$YZ = 12k$！",
        en: "Step 2: Corresponding sides of $\\triangle WXY \\sim \\triangle XZY$ give $\\dfrac{XY}{YZ} = \\dfrac{WX}{XZ} = \\dfrac{65}{60} = \\dfrac{13}{12}$, so let $XY = 13k$ and $YZ = 12k$!",
      },
      formula: {
        "zh-HK": "$\\dfrac{XY}{YZ} = \\dfrac{WX}{XZ} = \\dfrac{65}{60} = \\dfrac{13}{12} \\implies XY = 13k,\\; YZ = 12k$",
        en: "$\\dfrac{XY}{YZ} = \\dfrac{WX}{XZ} = \\dfrac{65}{60} = \\dfrac{13}{12} \\implies XY = 13k,\\; YZ = 12k$",
      },
      highlight: {
        id: "h-f2-corr-sides",
        caption: {
          "zh-HK": "由相似三角形對應邊得 XY : YZ = 13 : 12，記作 13k 與 12k",
          en: "Corresponding sides give XY : YZ = 13 : 12, labelled 13k and 12k",
        },
        polygons: [{ points: ["X", "Z", "Y"], tone: "secondary" }],
        segments: [
          { a: "W", b: "X", tone: "primary", label: "65 cm", labelOffset: [-42, -16] },
          { a: "X", b: "Z", tone: "primary", label: "60 cm", labelOffset: [40, 0] },
          { a: "X", b: "Y", tone: "derived", label: "13k", labelOffset: [38, -28] },
          { a: "Z", b: "Y", tone: "derived", label: "12k", labelOffset: [0, 26] },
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
          { a: "X", b: "Y", tone: "derived", strokeHidden: true, label: "13k", labelOffset: [38, -28] },
          { a: "Z", b: "Y", tone: "derived", strokeHidden: true, label: "12k", labelOffset: [0, 26] },
        ],
      },
    },
    {
      id: "f3-converse-pyth",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在 $\\triangle WXZ$ 中，$WZ^2 + XZ^2 = 25^2 + 60^2 = 4225 = 65^2 = WX^2$，由畢氏定理的逆定理得 $\\angle WZX = 90^{\\circ}$！",
        en: "Step 3: In $\\triangle WXZ$, $WZ^2 + XZ^2 = 25^2 + 60^2 = 4225 = 65^2 = WX^2$, so $\\angle WZX = 90^{\\circ}$ by the converse of Pythagoras' theorem!",
      },
      formula: {
        "zh-HK": "$25^2 + 60^2 = 625 + 3600 = 4225 = 65^2 \\implies \\angle WZX = 90^{\\circ}$",
        en: "$25^2 + 60^2 = 625 + 3600 = 4225 = 65^2 \\implies \\angle WZX = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f3-converse-pyth",
        caption: {
          "zh-HK": "△WXZ 三邊滿足 25² + 60² = 65²，故 ∠WZX = 90°",
          en: "Sides of △WXZ satisfy 25² + 60² = 65², giving ∠WZX = 90°",
        },
        polygons: [{ points: ["W", "X", "Z"], tone: "derived" }],
        segments: [
          { a: "W", b: "X", tone: "derived", label: "65 cm", labelOffset: [-42, -16] },
          { a: "W", b: "Z", tone: "derived", label: "25 cm", labelOffset: [0, 26] },
          { a: "X", b: "Z", tone: "derived", label: "60 cm", labelOffset: [40, 0] },
        ],
        angles: [
          {
            vertex: "Z",
            arm1: "W",
            arm2: "X",
            tone: "derived",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [-4, -2],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "畢氏定理的逆定理",
          en: "converse of Pyth. theorem",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "Z",
            arm1: "W",
            arm2: "X",
            tone: "derived",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [-4, -2],
          },
        ],
      },
    },
    {
      id: "f4-adj-angles",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：由於 $WZY$ 是一條直線，由直線上的鄰角得 $\\angle XZY = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$！",
        en: "Step 4: Since $WZY$ is a straight line, adjacent angles on a straight line give $\\angle XZY = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle XZY = 180^{\\circ} - \\angle WZX = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$",
        en: "$\\angle XZY = 180^{\\circ} - \\angle WZX = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f4-adj-angles",
        caption: {
          "zh-HK": "直線 WY 上的鄰角互補，得 ∠XZY = 90°",
          en: "Adjacent angles on straight line WY give ∠XZY = 90°",
        },
        segments: [
          { a: "W", b: "Z", tone: "secondary" },
          { a: "Z", b: "Y", tone: "derived" },
          { a: "X", b: "Z", tone: "derived" },
        ],
        angles: [
          {
            vertex: "Z",
            arm1: "W",
            arm2: "X",
            tone: "secondary",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [-4, -2],
          },
          {
            vertex: "Z",
            arm1: "X",
            arm2: "Y",
            tone: "derived",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [4, -2],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "Z", arm1: "W", arm2: "X", radius: 22 },
            to: { kind: "angle", vertex: "Z", arm1: "X", arm2: "Y", radius: 22 },
            tone: "derived",
            curve: -50,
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
          {
            vertex: "Z",
            arm1: "X",
            arm2: "Y",
            tone: "derived",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [4, -2],
          },
        ],
      },
    },
    {
      id: "f5-pyth-xy",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：在直角 $\\triangle XZY$ 中，由畢氏定理 $(13k)^2 - (12k)^2 = 60^2$ 解得 $k = 12$，故 $XY = 13(12) = 156\\,\\mathrm{cm}$！（選 C）",
        en: "Step 5: In right $\\triangle XZY$, Pythagoras' theorem $(13k)^2 - (12k)^2 = 60^2$ gives $k = 12$, so $XY = 13(12) = 156\\,\\mathrm{cm}$! (Ans: C)",
      },
      formula: {
        "zh-HK": "$(13k)^2 - (12k)^2 = 60^2 \\implies 25k^2 = 3600$\n$\\implies k = 12,\\; XY = 13(12) = 156\\,\\mathrm{cm}$",
        en: "$(13k)^2 - (12k)^2 = 60^2 \\implies 25k^2 = 3600$\n$\\implies k = 12,\\; XY = 13(12) = 156\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f5-pyth-xy",
        caption: {
          "zh-HK": "直角 △XZY 中以畢氏定理求得 XY = 156 cm（選 C）",
          en: "Right △XZY yields XY = 156 cm by Pythagoras' theorem (Ans: C)",
        },
        polygons: [{ points: ["X", "Z", "Y"], tone: "target" }],
        segments: [
          { a: "X", b: "Z", tone: "primary", label: "60 cm", labelOffset: [40, 0] },
          { a: "Z", b: "Y", tone: "derived", label: "12k", labelOffset: [0, 26] },
          { a: "X", b: "Y", tone: "target", label: "156 cm", labelOffset: [38, -28] },
        ],
        angles: [
          {
            vertex: "Z",
            arm1: "X",
            arm2: "Y",
            tone: "derived",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [4, -2],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "Z", arm1: "W", arm2: "X" },
      ],
      callout: {
        theorem: {
          zh: "畢氏定理",
          en: "Pyth. theorem",
        },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "相似鎖邊比", en: "Similarity Ratio" },
      text: {
        "zh-HK": "由 $WY:XY = XY:YZ$ 及公共角 $\\angle Y$，藉「兩邊成比例且夾角相等」證得 $\\triangle WXY \\sim \\triangle XZY$，即得 $XY : YZ = WX : XZ = 13 : 12$",
        en: "From $WY:XY = XY:YZ$ and common $\\angle Y$, ratio of 2 sides & inc. $\\angle$ proves $\\triangle WXY \\sim \\triangle XZY$, giving $XY : YZ = WX : XZ = 13 : 12$",
      },
    },
    {
      badge: { zh: "三邊判直角", en: "Test Right Angle" },
      text: {
        "zh-HK": "在 $\\triangle WXZ$ 中檢驗 $25^2 + 60^2 = 65^2$，由畢氏定理的逆定理鎖定 $\\angle WZX = 90^{\\circ}$，再藉直線上的鄰角傳至 $\\angle XZY = 90^{\\circ}$",
        en: "In $\\triangle WXZ$, $25^2 + 60^2 = 65^2$ locks $\\angle WZX = 90^{\\circ}$ by the converse of Pythagoras' theorem, then adjacent angles pass $90^{\\circ}$ to $\\angle XZY$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "這題把兩大經典招式合而為一：① 見到 $WY:XY = XY:YZ$ 加上共用角 $\\angle Y$，立刻用「兩邊成比例且夾角相等」證 $\\triangle WXY \\sim \\triangle XZY$，從而套出 $XY:YZ = 13:12$；② 見到 $\\triangle WXZ$ 給齊三邊 $25, 60, 65$（$5:12:13$ 的 $5$ 倍），用畢氏定理的逆定理＋鄰角鎖出 $\\angle XZY = 90^{\\circ}$，再用 $5:12:13$ 直角三角形秒殺 $XY = 156\\,\\mathrm{cm}$！",
    en: "This problem combines two classic DSE moves: (1) spotting $WY:XY = XY:YZ$ with common $\\angle Y$ proves $\\triangle WXY \\sim \\triangle XZY$ (ratio of 2 sides, inc. $\\angle$), yielding $XY:YZ = 13:12$; (2) noticing $25, 60, 65$ ($5\\times$ a $5:12:13$ triple) locks $\\angle WZX = \\angle XZY = 90^{\\circ}$ via the converse of Pythagoras' theorem and adjacent angles, finishing $XY = 156\\,\\mathrm{cm}$ directly!",
  },
};
