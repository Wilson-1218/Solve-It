import type { LabPrototype } from "../types.ts";

export const Q_2016_P2_Q16: LabPrototype = {
  id: "dse-2016-p2-q16",
  questionId: "dse-2016-p2-q16",
  wave: 13,
  topicIds: ["jr-22"],
  strategy: "backward",
  badge: {
    "zh-HK": "三角形邊長 · 倒推拆解",
    en: "Triangle Lengths · Plan Backwards",
  },
  title: {
    "zh-HK": "2016 P2 Q16 · 三角形求邊長 · 直線與四條已知邊",
    en: "2016 P2 Q16 · Triangle Lengths · Straight Line & Four Given Sides",
  },
  topicTag: {
    "zh-HK": "jr-22 畢氏定理及其逆定理",
    en: "jr-22 Pythagoras' Theorem & Its Converse",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: {
        "zh-HK": "$ABC$ 是一條直線",
        en: "$ABC$ is a straight line",
      },
      givenId: "g-line-abc",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$AB = 24\\,\\mathrm{cm}$",
        en: "$AB = 24\\,\\mathrm{cm}$",
      },
      givenId: "g-ab",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: {
        "zh-HK": "$AD = 40\\,\\mathrm{cm}$",
        en: "$AD = 40\\,\\mathrm{cm}$",
      },
      givenId: "g-ad",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: {
        "zh-HK": "$BD = 32\\,\\mathrm{cm}$",
        en: "$BD = 32\\,\\mathrm{cm}$",
      },
      givenId: "g-bd",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$CD = 68\\,\\mathrm{cm}$",
        en: "$CD = 68\\,\\mathrm{cm}$",
      },
      givenId: "g-cd",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$BC =$", en: "$BC =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-line-abc": {
      id: "g-line-abc",
      caption: {
        "zh-HK": "已知 ABC 是一條直線",
        en: "Given ABC is a straight line",
      },
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "B", b: "C", tone: "primary" },
      ],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
      ],
    },
    "g-ab": {
      id: "g-ab",
      caption: {
        "zh-HK": "已知 AB = 24 cm",
        en: "Given AB = 24 cm",
      },
      segments: [
        { a: "A", b: "B", tone: "primary", label: "24 cm", labelOffset: [14, -22] },
      ],
    },
    "g-ad": {
      id: "g-ad",
      caption: {
        "zh-HK": "已知 AD = 40 cm",
        en: "Given AD = 40 cm",
      },
      segments: [
        { a: "A", b: "D", tone: "primary", label: "40 cm", labelOffset: [-36, 0] },
      ],
    },
    "g-bd": {
      id: "g-bd",
      caption: {
        "zh-HK": "已知 BD = 32 cm",
        en: "Given BD = 32 cm",
      },
      segments: [
        { a: "B", b: "D", tone: "primary", label: "32 cm", labelOffset: [28, 18] },
      ],
    },
    "g-cd": {
      id: "g-cd",
      caption: {
        "zh-HK": "已知 CD = 68 cm",
        en: "Given CD = 68 cm",
      },
      segments: [
        { a: "C", b: "D", tone: "primary", label: "68 cm", labelOffset: [0, 26] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-bc",
    caption: {
      "zh-HK": "所求線段 BC 的長度",
      en: "Target length of segment BC",
    },
    segments: [
      { a: "B", b: "C", tone: "target", label: "?", labelOffset: [16, -24] },
    ],
  },
  targetLabel: {
    "zh-HK": "$BC$ 的長度",
    en: "Length of $BC$",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推拆解", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求邊長", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Backwards Planning (ZERO derived tone, ZERO computed numbers!) ──
    {
      id: "s1-target-bcd",
      phase: "setup",
      subtitle: {
        "zh-HK": "先由目標倒推：$BC$ 在 $\\triangle BCD$ 內，已知 $BD = 32\\,\\mathrm{cm}$ 與 $CD = 68\\,\\mathrm{cm}$，只要定出 $\\angle CBD$，就能算出 $BC$！",
        en: "Work backwards from $BC$: in $\\triangle BCD$, we know $BD = 32\\,\\mathrm{cm}$ and $CD = 68\\,\\mathrm{cm}$, so finding $\\angle CBD$ unlocks $BC$!",
      },
      formula: {
        "zh-HK": "$\\triangle BCD:\\; BD = 32\\,\\mathrm{cm},\\; CD = 68\\,\\mathrm{cm},\\; BC = ?$",
        en: "$\\triangle BCD:\\; BD = 32\\,\\mathrm{cm},\\; CD = 68\\,\\mathrm{cm},\\; BC = ?$",
      },
      highlight: {
        id: "h-s1-target-bcd",
        caption: {
          "zh-HK": "鎖定 △BCD 中的目標邊 BC 與關鍵角 ∠CBD",
          en: "Focus on target side BC and key angle ∠CBD inside △BCD",
        },
        polygons: [{ points: ["B", "C", "D"], tone: "secondary" }],
        segments: [
          { a: "B", b: "C", tone: "target", label: "?", labelOffset: [16, -24] },
          { a: "B", b: "D", tone: "primary", label: "32 cm", labelOffset: [28, 18] },
          { a: "C", b: "D", tone: "primary", label: "68 cm", labelOffset: [0, 26] },
        ],
        angles: [
          { vertex: "B", arm1: "C", arm2: "D", tone: "target", radius: 26, label: "?", labelOffset: [4, 4] },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "B", b: "C" },
            to: { kind: "angle", vertex: "B", arm1: "C", arm2: "D", radius: 26 },
            tone: "target",
            dashed: true,
            curve: -28,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "倒推鎖定 ∠CBD", en: "Trace back to ∠CBD" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "B", b: "D", tone: "primary", strokeHidden: true, label: "32 cm", labelOffset: [28, 18] },
          { a: "C", b: "D", tone: "primary", strokeHidden: true, label: "68 cm", labelOffset: [0, 26] },
        ],
      },
    },
    {
      id: "s2-checkpoint-abd",
      phase: "setup",
      subtitle: {
        "zh-HK": "$ABC$ 是一條直線，$\\angle ABD$ 在 $\\angle CBD$ 旁；$\\triangle ABD$ 三邊已知（$24$、$32$、$40\\,\\mathrm{cm}$）！",
        en: "Line $ABC$ puts $\\angle ABD$ beside $\\angle CBD$, and $\\triangle ABD$ has sides $24, 32, 40\\,\\mathrm{cm}$.",
      },
      highlight: {
        id: "h-s2-checkpoint-abd",
        caption: {
          "zh-HK": "沿直線 ABC 過渡至三邊全已知的 △ABD",
          en: "Bridge along straight line ABC to △ABD with all three sides known",
        },
        polygons: [{ points: ["A", "B", "D"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "primary", label: "24 cm", labelOffset: [14, -22] },
          { a: "A", b: "D", tone: "primary", label: "40 cm", labelOffset: [-36, 0] },
          { a: "B", b: "D", tone: "primary", label: "32 cm", labelOffset: [28, 18] },
          { a: "B", b: "C", tone: "secondary" },
        ],
        angles: [
          { vertex: "B", arm1: "C", arm2: "D", tone: "secondary", radius: 24 },
          { vertex: "B", arm1: "A", arm2: "D", tone: "target", radius: 26, label: "?", labelOffset: [-4, 2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "C", arm2: "D", radius: 24 },
            to: { kind: "angle", vertex: "B", arm1: "A", arm2: "D", radius: 26 },
            tone: "target",
            dashed: true,
            curve: -30,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "三邊已知的 △ABD", en: "Three known sides of △ABD" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "B", tone: "primary", strokeHidden: true, label: "24 cm", labelOffset: [14, -22] },
          { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "40 cm", labelOffset: [-36, 0] },
        ],
      },
      checkpoint: {
        id: "cp-2016-p2-q16-converse",
        prompt: {
          "zh-HK": "已知 $\\triangle ABD$ 三邊長，如何找出 $\\angle ABD$？",
          en: "How do we find $\\angle ABD$ from its 3 sides?",
        },
        options: [
          {
            id: "opt-isos",
            label: {
              "zh-HK": "把 $\\triangle ABD$ 當作等腰三角形求底角",
              en: "Treat $\\triangle ABD$ as isosceles",
            },
            correct: false,
            hint: {
              "zh-HK": "三邊 $24$、$32$、$40$ 互不相等，並非等腰；試看三邊數量關係。",
              en: "Sides $24, 32, 40$ all differ; check their length relation.",
            },
          },
          {
            id: "opt-sim",
            label: {
              "zh-HK": "先證明 $\\triangle ABD$ 與 $\\triangle BCD$ 相似",
              en: "Prove $\\triangle ABD$ and $\\triangle BCD$ similar",
            },
            correct: false,
            hint: {
              "zh-HK": "$\\triangle BCD$ 缺 $BC$ 且未有等角，先看 $\\triangle ABD$ 三邊。",
              en: "$\\triangle BCD$ lacks $BC$ and equal angles; focus on $\\triangle ABD$.",
            },
          },
          {
            id: "opt-converse-pyth",
            label: {
              "zh-HK": "用畢氏定理的逆定理檢驗是否直角",
              en: "Test right angle via converse of Pyth.",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！$24^2 + 32^2 = 40^2$ 得 $\\angle ABD = 90^{\\circ}$，再過渡至 $\\triangle BCD$。",
              en: "Correct! $24^2 + 32^2 = 40^2$ locks $\\angle ABD = 90^{\\circ}$ for $\\triangle BCD$.",
            },
          },
        ],
      },
    },

    // ── Part 2: Forward Proofs & Calculations (1 theorem per frame) ──────────
    {
      id: "f1-converse-pyth",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：在 $\\triangle ABD$ 中，$AB^2 + BD^2 = 24^2 + 32^2 = 1600 = 40^2 = AD^2$，由畢氏定理的逆定理得 $\\angle ABD = 90^{\\circ}$！",
        en: "Step 1: In $\\triangle ABD$, $AB^2 + BD^2 = 24^2 + 32^2 = 1600 = 40^2 = AD^2$, so $\\angle ABD = 90^{\\circ}$ by the converse of Pythagoras' theorem!",
      },
      formula: {
        "zh-HK": "$24^2 + 32^2 = 576 + 1024 = 1600 = 40^2 \\implies \\angle ABD = 90^{\\circ}$",
        en: "$24^2 + 32^2 = 576 + 1024 = 1600 = 40^2 \\implies \\angle ABD = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f1-converse-pyth",
        caption: {
          "zh-HK": "△ABD 三邊滿足 24² + 32² = 40²，故 ∠ABD = 90°",
          en: "Sides of △ABD satisfy 24² + 32² = 40², giving ∠ABD = 90°",
        },
        polygons: [{ points: ["A", "B", "D"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived", label: "24 cm", labelOffset: [14, -22] },
          { a: "B", b: "D", tone: "derived", label: "32 cm", labelOffset: [28, 18] },
          { a: "A", b: "D", tone: "derived", label: "40 cm", labelOffset: [-36, 0] },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [-4, 2],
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
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [-4, 2],
          },
        ],
      },
    },
    {
      id: "f2-adj-angles",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：由於 $ABC$ 是一條直線，由直線上的鄰角得 $\\angle CBD = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$！",
        en: "Step 2: Since $ABC$ is a straight line, adjacent angles on a straight line give $\\angle CBD = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle CBD = 180^{\\circ} - \\angle ABD = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$",
        en: "$\\angle CBD = 180^{\\circ} - \\angle ABD = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f2-adj-angles",
        caption: {
          "zh-HK": "直線 ABC 上的鄰角互補，得 ∠CBD = 90°",
          en: "Adjacent angles on straight line ABC give ∠CBD = 90°",
        },
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "B", b: "C", tone: "derived" },
          { a: "B", b: "D", tone: "derived" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [-4, 2],
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "D",
            tone: "derived",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [6, 4],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "A", arm2: "D", radius: 22 },
            to: { kind: "angle", vertex: "B", arm1: "C", arm2: "D", radius: 22 },
            tone: "derived",
            curve: 30,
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
            vertex: "B",
            arm1: "C",
            arm2: "D",
            tone: "derived",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [6, 4],
          },
        ],
      },
    },
    {
      id: "f3-pyth-bc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在直角 $\\triangle BCD$ 中，斜邊 $CD = 68\\,\\mathrm{cm}$、直角邊 $BD = 32\\,\\mathrm{cm}$，由畢氏定理算得 $BC = 60\\,\\mathrm{cm}$！（選 D）",
        en: "Step 3: In right $\\triangle BCD$ with hypotenuse $CD = 68\\,\\mathrm{cm}$ and leg $BD = 32\\,\\mathrm{cm}$, Pythagoras' theorem gives $BC = 60\\,\\mathrm{cm}$! (Ans: D)",
      },
      formula: {
        "zh-HK": "$BC = \\sqrt{CD^2 - BD^2} = \\sqrt{68^2 - 32^2} = \\sqrt{3600} = 60\\,\\mathrm{cm}$",
        en: "$BC = \\sqrt{CD^2 - BD^2} = \\sqrt{68^2 - 32^2} = \\sqrt{3600} = 60\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f3-pyth-bc",
        caption: {
          "zh-HK": "直角 △BCD 中以畢氏定理求得 BC = 60 cm（選 D）",
          en: "Right △BCD yields BC = 60 cm by Pythagoras' theorem (Ans: D)",
        },
        polygons: [{ points: ["B", "C", "D"], tone: "target" }],
        segments: [
          { a: "B", b: "D", tone: "primary", label: "32 cm", labelOffset: [28, 18] },
          { a: "C", b: "D", tone: "primary", label: "68 cm", labelOffset: [0, 26] },
          { a: "B", b: "C", tone: "target", label: "60 cm", labelOffset: [16, -24] },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "C",
            arm2: "D",
            tone: "derived",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [6, 4],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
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
      badge: { zh: "倒推鎖角", en: "Trace Target Angle" },
      text: {
        "zh-HK": "目標 $BC$ 在 $\\triangle BCD$ 內，已知 $BD = 32\\,\\mathrm{cm}$ 與 $CD = 68\\,\\mathrm{cm}$，只要定出 $\\angle CBD$ 即可求 $BC$",
        en: "Target $BC$ lies in $\\triangle BCD$ with $BD = 32\\,\\mathrm{cm}$ and $CD = 68\\,\\mathrm{cm}$, so finding $\\angle CBD$ unlocks $BC$",
      },
    },
    {
      badge: { zh: "三邊判直角", en: "Test Right Angle" },
      text: {
        "zh-HK": "沿直線 $ABC$ 轉看三邊全已知的 $\\triangle ABD$，由 $24^2 + 32^2 = 40^2$ 以畢氏定理的逆定理得 $\\angle ABD = 90^{\\circ}$，再藉鄰角補角過渡至 $\\angle CBD = 90^{\\circ}$",
        en: "Along straight line $ABC$, $24^2 + 32^2 = 40^2$ in $\\triangle ABD$ gives $\\angle ABD = 90^{\\circ}$ by the converse of Pythagoras' theorem, then adjacent angles give $\\angle CBD = 90^{\\circ}$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "見到圖中給齊某個三角形的三條邊長（如 $24$、$32$、$40$，正是 $3:4:5$ 的 $8$ 倍），第一時間用「畢氏定理的逆定理」檢驗是否藏著直角！鎖出 $\\angle ABD = 90^{\\circ}$ 後，藉直線上的鄰角立即過渡到 $\\angle CBD = 90^{\\circ}$，再用畢氏定理（$8:15:17$ 的 $4$ 倍）秒殺 $BC = 60\\,\\mathrm{cm}$！",
    en: "Whenever all three sides of a triangle are given (such as $24$, $32$, $40$, an $8\\times$ multiple of $3:4:5$), immediately test for a hidden right angle using the converse of Pythagoras' theorem! Once $\\angle ABD = 90^{\\circ}$ is locked, adjacent angles on straight line $ABC$ pass $90^{\\circ}$ to $\\angle CBD$, and Pythagoras' theorem ($4\\times$ multiple of $8:15:17$) finishes $BC = 60\\,\\mathrm{cm}$!",
  },
};
