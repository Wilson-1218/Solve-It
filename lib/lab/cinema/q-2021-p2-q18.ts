import type { LabPrototype } from "../types.ts";

export const Q_2021_P2_Q18: LabPrototype = {
  id: "dse-2021-p2-q18",
  questionId: "dse-2021-p2-q18",
  wave: 13,
  topicIds: ["jr-19"],
  strategy: "backward",
  badge: {
    "zh-HK": "三角形求角 · 倒推找路",
    en: "Triangle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2021 P2 Q18 · 三角形求角 · 等腰與平行線",
    en: "2021 P2 Q18 · Triangle Angles · Isosceles & Parallel Lines",
  },
  topicTag: {
    "zh-HK": "jr-19 與直線及直線圖形相關的角",
    en: "jr-19 Angles related to Straight Lines & Rectilinear Figures",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$AB = BC$", en: "$AB = BC$" },
      givenId: "g-equal",
    },
    {
      text: { "zh-HK": " 且 ", en: " and " },
    },
    {
      text: { "zh-HK": "$AB // CD$", en: "$AB // CD$" },
      givenId: "g-parallel",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "設 $E$ 為 $AD$ 與 $BC$ 的交點",
        en: "Let $E$ be the point of intersection of $AD$ and $BC$",
      },
      givenId: "g-intersect",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$\\angle ADC = 28^{\\circ}$",
        en: "$\\angle ADC = 28^{\\circ}$",
      },
      givenId: "g-adc",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$\\angle AEB = 94^{\\circ}$",
        en: "$\\angle AEB = 94^{\\circ}$",
      },
      givenId: "g-aeb",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle CAD =$", en: "$\\angle CAD =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-equal": {
      id: "g-equal",
      caption: {
        "zh-HK": "題幹已知等邊 AB = BC",
        en: "Given equal sides AB = BC",
      },
      segments: [
        { a: "A", b: "B", tone: "primary", tickCount: 1, tickPos: 0.68 },
        { a: "B", b: "C", tone: "primary", tickCount: 1, tickPos: 0.72 },
      ],
    },
    "g-parallel": {
      id: "g-parallel",
      caption: {
        "zh-HK": "題幹已知平行線 AB // CD",
        en: "Given parallel lines AB // CD",
      },
      segments: [
        { a: "A", b: "B", tone: "primary", parallelCount: 1, parallelPos: 0.48 },
        { a: "C", b: "D", tone: "primary", parallelCount: 1, parallelPos: 0.5 },
      ],
    },
    "g-intersect": {
      id: "g-intersect",
      caption: {
        "zh-HK": "AD 與 BC 相交於點 E",
        en: "AD and BC intersect at E",
      },
      segments: [
        { a: "A", b: "D", tone: "primary" },
        { a: "B", b: "C", tone: "primary" },
      ],
      points: [{ id: "E", tone: "primary" }],
    },
    "g-adc": {
      id: "g-adc",
      caption: {
        "zh-HK": "題幹已知 ∠ADC = 28°",
        en: "Given ∠ADC = 28°",
      },
      segments: [
        { a: "A", b: "D", tone: "primary" },
        { a: "C", b: "D", tone: "primary" },
      ],
      angles: [
        {
          vertex: "D",
          arm1: "A",
          arm2: "C",
          tone: "primary",
          radius: 54,
          label: "28°",
        },
      ],
    },
    "g-aeb": {
      id: "g-aeb",
      caption: {
        "zh-HK": "題幹已知 ∠AEB = 94°",
        en: "Given ∠AEB = 94°",
      },
      segments: [
        { a: "A", b: "E", tone: "primary" },
        { a: "B", b: "E", tone: "primary" },
      ],
      angles: [
        {
          vertex: "E",
          arm1: "A",
          arm2: "B",
          tone: "primary",
          radius: 30,
          label: "94°",
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-cad",
    caption: { "zh-HK": "所求目標角 ∠CAD", en: "Target angle ∠CAD" },
    segments: [
      { a: "A", b: "C", tone: "target" },
      { a: "A", b: "D", tone: "target" },
    ],
    angles: [
      {
        vertex: "A",
        arm1: "C",
        arm2: "D",
        tone: "target",
        radius: 48,
        label: "?",
      },
    ],
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求角", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (1 move / 1 theorem per frame, ZERO computed numbers) ─
    {
      id: "s1-target",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "射線 $AD$ 把 $\\angle BAC$ 分成上下兩角：只要分別找出大角 $\\angle BAC$ 與上方 $\\angle BAD$，相減即得目標角 $\\angle CAD$。",
        en: "Ray $AD$ splits $\\angle BAC$ into two parts: once we find $\\angle BAC$ and $\\angle BAD$, subtracting them gives target $\\angle CAD$.",
      },
      formula: {
        "zh-HK": "$\\angle CAD = \\angle BAC - \\angle BAD$",
        en: "$\\angle CAD = \\angle BAC - \\angle BAD$",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "鎖定目標角 ∠CAD = ∠BAC − ∠BAD",
          en: "Split target angle ∠CAD = ∠BAC − ∠BAD",
        },
        segments: [
          { a: "A", b: "C", tone: "target" },
          { a: "A", b: "D", tone: "target" },
          { a: "A", b: "B", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "D",
            tone: "target",
            radius: 48,
            label: "∠CAD",
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "secondary",
            radius: 64,
            label: "∠BAD",
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "primary",
            radius: 118,
            label: "∠BAC",
            labelOffset: [18, 22],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定目標角", en: "Target angle" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "C",
            tone: "primary",
            radius: 54,
            label: "28°",
          },
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "primary",
            radius: 30,
            label: "94°",
          },
        ],
        segments: [
          {
            a: "A",
            b: "B",
            tone: "primary",
            strokeHidden: true,
            parallelCount: 1,
            parallelPos: 0.48,
            tickCount: 1,
            tickPos: 0.68,
          },
          {
            a: "C",
            b: "D",
            tone: "primary",
            strokeHidden: true,
            parallelCount: 1,
            parallelPos: 0.5,
          },
          {
            a: "B",
            b: "C",
            tone: "primary",
            strokeHidden: true,
            tickCount: 1,
            tickPos: 0.72,
          },
        ],
      },
    },
    {
      id: "s2-alt-bad",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "先找 $\\angle BAD$：已知 $AB // CD$，沿完整截線 $AD$ 看內錯角（雙弧），直接連去已知的 $\\angle ADC = 28^{\\circ}$！",
        en: "First find $\\angle BAD$: $AB // CD$ cut by transversal $AD$ gives alternate angles (double arcs), linking straight to $\\angle ADC = 28^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle BAD \\Longleftarrow \\angle ADC \\quad (AB // CD)$",
        en: "$\\angle BAD \\Longleftarrow \\angle ADC \\quad (AB // CD)$",
      },
      highlight: {
        id: "h-s2-alt-bad",
        caption: {
          "zh-HK": "平行線內錯角連結 ∠BAD 與 ∠ADC",
          en: "Alternate angles link ∠BAD to ∠ADC",
        },
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1, parallelPos: 0.48 },
          { a: "C", b: "D", tone: "primary", parallelCount: 1, parallelPos: 0.5 },
          { a: "A", b: "D", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "secondary",
            radius: 64,
            doubleArc: true,
            label: "∠BAD",
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "C",
            tone: "primary",
            radius: 54,
            doubleArc: true,
            label: "28°",
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "A",
              arm1: "B",
              arm2: "D",
              radius: 64,
              offset: [18, -12],
            },
            to: {
              kind: "angle",
              vertex: "D",
              arm1: "A",
              arm2: "C",
              radius: 54,
              offset: [-16, 10],
            },
            tone: "secondary",
            dashed: true,
            curve: -90,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "內錯角, AB // CD",
          en: "alt. ∠s, AB // CD",
        },
        tone: "secondary",
      },
    },
    {
      id: "s3-isos-bac",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "再找 $\\angle BAC$：由 $AB = BC$，等腰 $\\triangle ABC$ 兩底角相等，先求頂角 $\\angle ABC$ 即可鎖定 $\\angle BAC$。",
        en: "Next find $\\angle BAC$: in isos. $\\triangle ABC$ ($AB = BC$), apex $\\angle ABC$ unlocks it.",
      },
      formula: {
        "zh-HK": "$AB = BC \\implies \\angle BAC = \\angle BCA$",
        en: "$AB = BC \\implies \\angle BAC = \\angle BCA$",
      },
      highlight: {
        id: "h-s3-isos-bac",
        caption: {
          "zh-HK": "等腰 △ABC 雙等邊 AB = BC 與兩底角",
          en: "Isosceles △ABC with equal sides AB = BC and base angles",
        },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 1, tickPos: 0.68 },
          { a: "B", b: "C", tone: "primary", tickCount: 1, tickPos: 0.72 },
          { a: "A", b: "C", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "secondary",
            radius: 96,
            label: "∠BAC",
            labelOffset: [-16, -30],
          },
          {
            vertex: "C",
            arm1: "B",
            arm2: "A",
            tone: "secondary",
            radius: 38,
            label: "∠BCA",
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            radius: 36,
            label: "∠ABC",
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等腰三角形底角",
          en: "base ∠s, isos. △",
        },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2021-q18-tri",
        prompt: {
          "zh-HK":
            "動動腦：求頂角 $\\angle ABC$，應鎖定哪個三角形配搭已知角 $94^{\\circ}$？",
          en: "Think: Which triangle pairs apex $\\angle ABC$ with the given $94^{\\circ}$?",
        },
        options: [
          {
            id: "opt-acd",
            label: { "zh-HK": "$\\triangle ACD$", en: "$\\triangle ACD$" },
            correct: false,
            hint: {
              "zh-HK":
                "$\\triangle ACD$ 不含頂角 $\\angle ABC$ 與 $94^{\\circ}$，再找同時包含這兩隻角的三角形。",
              en: "$\\triangle ACD$ has neither apex $\\angle ABC$ nor $94^{\\circ}$; find one holding both.",
            },
          },
          {
            id: "opt-abe",
            label: { "zh-HK": "$\\triangle ABE$", en: "$\\triangle ABE$" },
            correct: true,
            hint: {
              "zh-HK":
                "答對！$\\triangle ABE$ 同時包含頂角 $\\angle ABE$、已連通的 $\\angle BAE$ 與 $94^{\\circ}$！",
              en: "Spot on! $\\triangle ABE$ holds apex $\\angle ABE$, the linked $\\angle BAE$, and $94^{\\circ}$!",
            },
          },
          {
            id: "opt-cde",
            label: { "zh-HK": "$\\triangle CDE$", en: "$\\triangle CDE$" },
            correct: false,
            hint: {
              "zh-HK":
                "$\\triangle CDE$ 雖過點 $E$，卻不含頂角 $\\angle ABC$，改找以 $B$ 為頂點的三角形。",
              en: "$\\triangle CDE$ meets at $E$ but misses apex $\\angle ABC$; try a triangle with vertex $B$.",
            },
          },
        ],
      },
    },
    {
      id: "s4-tri-abe",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "路線全通！在 $\\triangle ABE$ 內，頂角 $\\angle ABE$（即 $\\angle ABC$）已配上 $\\angle BAE$ 與 $94^{\\circ}$，進下半場逐步順推！",
        en: "Route closed! In $\\triangle ABE$, apex $\\angle ABE$ (i.e. $\\angle ABC$) pairs with $\\angle BAE$ and $94^{\\circ}$ — let's solve forward!",
      },
      formula: {
        "zh-HK":
          "$\\angle ABE + \\angle BAE + 94^{\\circ} = 180^{\\circ} \\implies \\angle ABE = 180^{\\circ} - 94^{\\circ} - \\angle BAE$",
        en: "$\\angle ABE + \\angle BAE + 94^{\\circ} = 180^{\\circ} \\implies \\angle ABE = 180^{\\circ} - 94^{\\circ} - \\angle BAE$",
      },
      highlight: {
        id: "h-s4-tri-abe",
        caption: {
          "zh-HK": "鎖定 △ABE 內角和閉合路線",
          en: "Close the route via angle sum of △ABE",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "B", b: "E", tone: "secondary" },
          { a: "A", b: "E", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            radius: 36,
            label: "∠ABE",
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "secondary",
            radius: 64,
            label: "∠BAE",
          },
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "primary",
            radius: 30,
            label: "94°",
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame) ─────────
    {
      id: "f1-bad",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 1 步：由 $AB // CD$ 與截線 $AD$ 的內錯角（雙弧），把 $28^{\\circ}$ 從 $\\angle ADC$ 搬去 $\\angle BAD$。",
        en: "Step 1: Alternate angles ($AB // CD$, transversal $AD$, double arcs) transfer $28^{\\circ}$ from $\\angle ADC$ to $\\angle BAD$.",
      },
      formula: {
        "zh-HK": "$\\angle BAD = \\angle ADC = 28^{\\circ}$",
        en: "$\\angle BAD = \\angle ADC = 28^{\\circ}$",
      },
      highlight: {
        id: "h-f1-bad",
        caption: {
          "zh-HK": "內錯角傳遞 28° 至 ∠BAD",
          en: "Alternate angles transfer 28° to ∠BAD",
        },
        segments: [
          { a: "A", b: "B", tone: "derived", parallelCount: 1, parallelPos: 0.48 },
          { a: "C", b: "D", tone: "derived", parallelCount: 1, parallelPos: 0.5 },
          { a: "A", b: "D", tone: "derived" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "C",
            tone: "primary",
            radius: 54,
            doubleArc: true,
            label: "28°",
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "derived",
            radius: 64,
            doubleArc: true,
            label: "28°",
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "D",
              arm1: "A",
              arm2: "C",
              radius: 54,
              offset: [-16, 10],
            },
            to: {
              kind: "angle",
              vertex: "A",
              arm1: "B",
              arm2: "D",
              radius: 64,
              offset: [18, -12],
            },
            tone: "derived",
            curve: 90,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "內錯角, AB // CD",
          en: "alt. ∠s, AB // CD",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "derived",
            radius: 64,
            doubleArc: true,
            label: "28°",
          },
        ],
      },
    },
    {
      id: "f2-abc",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 2 步：在 $\\triangle ABE$ 內用三角形內角和，算出頂角 $\\angle ABE$（即 $\\angle ABC$）。",
        en: "Step 2: Apply the angle sum of $\\triangle ABE$ to find apex $\\angle ABE$ (i.e. $\\angle ABC$).",
      },
      formula: {
        "zh-HK": "$\\angle ABC = \\angle ABE = 180^{\\circ} - 94^{\\circ} - 28^{\\circ} = 58^{\\circ}$",
        en: "$\\angle ABC = \\angle ABE = 180^{\\circ} - 94^{\\circ} - 28^{\\circ} = 58^{\\circ}$",
      },
      highlight: {
        id: "h-f2-abc",
        caption: {
          "zh-HK": "△ABE 內角和得 ∠ABC = 58°",
          en: "Angle sum of △ABE gives ∠ABC = 58°",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "E", tone: "derived" },
          { a: "A", b: "E", tone: "derived" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "secondary",
            radius: 64,
            doubleArc: true,
            label: "28°",
          },
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "primary",
            radius: 30,
            label: "94°",
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "derived",
            radius: 36,
            label: "58°",
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "derived",
            radius: 36,
            label: "58°",
          },
        ],
      },
    },
    {
      id: "f3-isos",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 3 步：在等腰 $\\triangle ABC$ 中，由 $AB = BC$ 得兩底角相等，設 $\\angle BAC = \\angle BCA = x$。",
        en: "Step 3: In isosceles $\\triangle ABC$, $AB = BC$ gives equal base angles: let $\\angle BAC = \\angle BCA = x$.",
      },
      formula: {
        "zh-HK": "$AB = BC \\implies \\angle BAC = \\angle BCA = x$",
        en: "$AB = BC \\implies \\angle BAC = \\angle BCA = x$",
      },
      highlight: {
        id: "h-f3-isos",
        caption: {
          "zh-HK": "等腰 △ABC 兩底角相等，設為 x",
          en: "Base angles of isos. △ABC are equal; set to x",
        },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived", tickCount: 1, tickPos: 0.68 },
          { a: "B", b: "C", tone: "derived", tickCount: 1, tickPos: 0.72 },
          { a: "A", b: "C", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 96,
            label: "x",
            labelOffset: [-16, -30],
          },
          {
            vertex: "C",
            arm1: "B",
            arm2: "A",
            tone: "derived",
            radius: 38,
            label: "x",
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等腰三角形底角",
          en: "base ∠s, isos. △",
        },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "B", arm2: "D" },
      ],
    },
    {
      id: "f4-bac",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 4 步：在 $\\triangle ABC$ 內用三角形內角和，由頂角 $58^{\\circ}$ 算出底角 $\\angle BAC = 61^{\\circ}$。",
        en: "Step 4: By the angle sum of $\\triangle ABC$, use apex $58^{\\circ}$ to solve for base angle $\\angle BAC = 61^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$2x + 58^{\\circ} = 180^{\\circ} \\implies x = \\angle BAC = 61^{\\circ}$",
        en: "$2x + 58^{\\circ} = 180^{\\circ} \\implies x = \\angle BAC = 61^{\\circ}$",
      },
      highlight: {
        id: "h-f4-bac",
        caption: {
          "zh-HK": "△ABC 內角和解出 ∠BAC = 61°",
          en: "Angle sum of △ABC gives ∠BAC = 61°",
        },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "C", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            radius: 36,
            label: "58°",
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 96,
            label: "61°",
            labelOffset: [-16, -30],
          },
          {
            vertex: "C",
            arm1: "B",
            arm2: "A",
            tone: "derived",
            radius: 38,
            label: "61°",
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "B", arm2: "D" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "C",
            arm1: "B",
            arm2: "A",
            tone: "derived",
            radius: 38,
            label: "61°",
          },
        ],
      },
    },
    {
      id: "f5-final",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 5 步：從大角 $\\angle BAC = 61^{\\circ}$ 減去 $\\angle BAD = 28^{\\circ}$，即得目標角 $\\angle CAD = 33^{\\circ}$！（選 B）",
        en: "Step 5: Subtract $\\angle BAD = 28^{\\circ}$ from $\\angle BAC = 61^{\\circ}$ to get target $\\angle CAD = 33^{\\circ}$! (Ans: B)",
      },
      formula: {
        "zh-HK": "$\\angle CAD = \\angle BAC - \\angle BAD = 61^{\\circ} - 28^{\\circ} = 33^{\\circ}$",
        en: "$\\angle CAD = \\angle BAC - \\angle BAD = 61^{\\circ} - 28^{\\circ} = 33^{\\circ}$",
      },
      highlight: {
        id: "h-f5-final",
        caption: {
          "zh-HK": "兩角相減得出所求角 ∠CAD = 33°",
          en: "Subtracting angles gives final answer ∠CAD = 33°",
        },
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "A", b: "D", tone: "target" },
          { a: "A", b: "C", tone: "target" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 118,
            label: "61°",
            labelOffset: [18, 22],
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "secondary",
            radius: 64,
            doubleArc: true,
            label: "28°",
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "D",
            tone: "target",
            radius: 48,
            label: "33°",
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "兩角相減得目標", en: "Subtract adjacent angles" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "D",
            tone: "target",
            radius: 48,
            label: "33°",
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "拆角找路", en: "Angle Split" },
      text: {
        "zh-HK":
          "目標角 $\\angle CAD = \\angle BAC - \\angle BAD$：先用平行線內錯角連通 $\\angle BAD = \\angle ADC$，再借 $\\triangle ABE$ 求等腰 $\\triangle ABC$ 頂角 $\\angle ABC$ 算出底角 $\\angle BAC$。",
        en: "Target $\\angle CAD = \\angle BAC - \\angle BAD$: link $\\angle BAD = \\angle ADC$ via alternate angles, then use $\\triangle ABE$ to find apex $\\angle ABC$ of isosceles $\\triangle ABC$ and unlock base angle $\\angle BAC$.",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK":
      "見「平行線＋等腰三角形」：先以內錯角把 $28^{\\circ}$ 搬進 $\\triangle ABE$ 算出頂角 $58^{\\circ}$，再用等腰底角得 $\\angle BAC = 61^{\\circ}$，相減直出 $33^{\\circ}$！",
    en: "With parallel lines and an isosceles triangle, transfer $28^{\\circ}$ into $\\triangle ABE$ via alternate angles to get apex $58^{\\circ}$, find base angle $\\angle BAC = 61^{\\circ}$, and subtract for $33^{\\circ}$.",
  },
};
