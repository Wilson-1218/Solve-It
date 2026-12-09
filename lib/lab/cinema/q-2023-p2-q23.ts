import type { LabPrototype } from "../types.ts";

export const Q_2023_P2_Q23: LabPrototype = {
  id: "dse-2023-p2-q23",
  questionId: "dse-2023-p2-q23",
  wave: 15,
  topicIds: ["jr-19", "cp-14"],
  strategy: "backward",
  badge: {
    "zh-HK": "直角三角比 · 倒推找路",
    en: "Trig Ratios · Plan Backwards",
  },
  title: {
    "zh-HK": "2023 P2 Q23 · 梯形與三角比 · 雙直角求邊長比",
    en: "2023 P2 Q23 · Trapezium & Trig · Side Ratio with Right Angles",
  },
  topicTag: {
    "zh-HK": "jr-19 直線圖形 · cp-14 三角比",
    en: "jr-19 Rectilinear Figures · cp-14 Trigonometry",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖中，", en: "In the figure, " },
    },
    {
      text: {
        "zh-HK": "$ABCD$ 為一梯形，且 $AD \\parallel BC$",
        en: "$ABCD$ is a trapezium with $AD \\parallel BC$",
      },
      givenId: "g-parallel",
    },
    {
      text: { "zh-HK": "。令 ", en: ". Let " },
    },
    {
      text: {
        "zh-HK": "$E$ 為 $AD$ 的中點",
        en: "$E$ be the mid-point of $AD$",
      },
      givenId: "g-midpoint",
    },
    {
      text: { "zh-HK": "。已知 ", en: ". It is given that " },
    },
    {
      text: {
        "zh-HK": "$\\angle ABE = \\angle BCE = 90^{\\circ}$",
        en: "$\\angle ABE = \\angle BCE = 90^{\\circ}$",
      },
      givenId: "g-right-angles",
    },
    {
      text: { "zh-HK": "。求 ", en: ". Find " },
    },
    {
      text: { "zh-HK": "$\\dfrac{CE}{DE}$", en: "$\\dfrac{CE}{DE}$" },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。", en: "." },
    },
  ],
  givenHighlights: {
    "g-parallel": {
      id: "g-parallel",
      caption: {
        "zh-HK": "梯形 ABCD 中 AD ∥ BC",
        en: "Trapezium ABCD with AD ∥ BC",
      },
      polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
      segments: [
        { a: "D", b: "A", tone: "primary", parallelCount: 1, parallelPos: 0.12 },
        { a: "C", b: "B", tone: "primary", parallelCount: 1, parallelPos: 0.5 },
        { a: "A", b: "B", tone: "primary" },
        { a: "C", b: "D", tone: "primary" },
      ],
    },
    "g-midpoint": {
      id: "g-midpoint",
      caption: {
        "zh-HK": "E 為 AD 中點，故 DE = AE",
        en: "E is the mid-point of AD, so DE = AE",
      },
      segments: [
        { a: "D", b: "E", tone: "primary", tickCount: 1, tickPos: 0.38 },
        { a: "E", b: "A", tone: "primary", tickCount: 1, tickPos: 0.62 },
      ],
      points: [{ id: "E", tone: "primary" }],
    },
    "g-right-angles": {
      id: "g-right-angles",
      caption: {
        "zh-HK": "已知 ∠ABE = ∠BCE = 90°",
        en: "Given ∠ABE = ∠BCE = 90°",
      },
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "B", b: "E", tone: "primary" },
        { a: "B", b: "C", tone: "primary" },
        { a: "C", b: "E", tone: "primary" },
      ],
      angles: [
        { vertex: "B", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 18 },
        { vertex: "C", arm1: "B", arm2: "E", tone: "primary", rightAngle: true, radius: 18 },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-ce-de",
    caption: {
      "zh-HK": "所求邊長比 CE / DE",
      en: "Target side ratio CE / DE",
    },
    segments: [
      { a: "C", b: "E", tone: "target", label: "CE", labelOffset: [-26, 0] },
      { a: "D", b: "E", tone: "target", label: "DE", labelOffset: [-34, -22] },
    ],
    points: [
      { id: "C", tone: "target" },
      { id: "D", tone: "target" },
      { id: "E", tone: "target" },
    ],
  },
  targetLabel: {
    "zh-HK": "邊長比 $CE / DE$",
    en: "Ratio $CE / DE$",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求比", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (ZERO derived tone, ZERO computed numbers!) ─
    {
      id: "s1-swap-de-to-ae",
      phase: "setup",
      subtitle: {
        "zh-HK": "先看目標 $\\dfrac{CE}{DE}$：$DE$ 在左側沒有標角，但 $E$ 是 $AD$ 中點，故 $DE = AE$，把目標換成 $\\dfrac{CE}{AE}$ 就能落入右側兩個直角三角形！",
        en: "Start from $\\dfrac{CE}{DE}$: $DE$ sits on the unmarked left, but midpoint $E$ gives $DE = AE$, rewriting the goal as $\\dfrac{CE}{AE}$ inside the two right triangles!",
      },
      formula: {
        "zh-HK": "$E$ 為 $AD$ 中點 $\\implies DE = AE$\n$\\implies \\dfrac{CE}{DE} = \\dfrac{CE}{AE}$",
        en: "$E$ is the mid-point of $AD \\implies DE = AE$\n$\\implies \\dfrac{CE}{DE} = \\dfrac{CE}{AE}$",
      },
      highlight: {
        id: "h-s1-swap-de-to-ae",
        caption: {
          "zh-HK": "利用中點 E 把 DE 換成等長邊 AE",
          en: "Use midpoint E to replace DE with equal side AE",
        },
        segments: [
          { a: "C", b: "E", tone: "target", label: "CE", labelOffset: [-26, 0] },
          { a: "D", b: "E", tone: "target", tickCount: 1, tickPos: 0.38, label: "DE", labelOffset: [-34, -22] },
          { a: "E", b: "A", tone: "secondary", tickCount: 1, tickPos: 0.62, label: "AE", labelOffset: [34, -22] },
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "E", tone: "primary" },
          { a: "B", b: "C", tone: "primary" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 18 },
          { vertex: "C", arm1: "B", arm2: "E", tone: "primary", rightAngle: true, radius: 18 },
          { vertex: "A", arm1: "E", arm2: "B", tone: "primary", radius: 39 },
        ],
        points: [{ id: "E", tone: "primary" }],
        arrows: [
          {
            from: { kind: "segment", a: "D", b: "E" },
            to: { kind: "segment", a: "E", b: "A" },
            tone: "target",
            dashed: true,
            curve: -104,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "中點換邊：DE 換成 AE", en: "Midpoint swap: DE to AE" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "D", b: "E", tone: "primary", strokeHidden: true, tickCount: 1, tickPos: 0.38 },
          { a: "E", b: "A", tone: "primary", strokeHidden: true, tickCount: 1, tickPos: 0.62 },
        ],
      },
    },
    {
      id: "s2-checkpoint-bridge",
      phase: "setup",
      subtitle: {
        "zh-HK": "目標換成 $\\dfrac{CE}{AE}$ 後，$CE$ 與 $AE$ 分處兩個直角三角形內。",
        en: "Now target is $CE/AE$, split across two right triangles.",
      },
      highlight: {
        id: "h-s2-checkpoint-bridge",
        caption: {
          "zh-HK": "觀察直角 △ABE 與直角 △BCE 之間的連結方式",
          en: "Observe how right △ABE and right △BCE connect",
        },
        polygons: [
          { points: ["A", "B", "E"], tone: "primary" },
          { points: ["B", "C", "E"], tone: "secondary" },
        ],
        segments: [
          { a: "E", b: "A", tone: "target", label: "AE", labelOffset: [0, -22] },
          { a: "C", b: "E", tone: "target", label: "CE", labelOffset: [-26, 0] },
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "E", tone: "primary" },
          { a: "B", b: "C", tone: "secondary" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 18 },
          { vertex: "C", arm1: "B", arm2: "E", tone: "secondary", rightAngle: true, radius: 18 },
          { vertex: "A", arm1: "E", arm2: "B", tone: "primary", radius: 39 },
        ],
      },
      callout: {
        custom: { "zh-HK": "尋找兩三角形的關聯", en: "Link the two triangles" },
        tone: "target",
      },
      checkpoint: {
        id: "cp-2023-p2-q23-bridge",
        prompt: {
          "zh-HK": "怎樣把 $CE$ 與 $AE$ 串連起來求比值？",
          en: "How can we connect $CE$ and $AE$?",
        },
        options: [
          {
            id: "opt-assume-bc-ce",
            label: {
              "zh-HK": "假設 $BC$ 與 $CE$ 等長再直接相除",
              en: "Assume $BC = CE$ to cancel sides",
            },
            correct: false,
            hint: {
              "zh-HK": "題目沒給 $BC = CE$，先看看兩個三角形共用了哪條邊。",
              en: "No equal legs given; check what both triangles share.",
            },
          },
          {
            id: "opt-shared-be",
            label: {
              "zh-HK": "用共邊 $BE$ 作橋樑串連 $AE$ 與 $CE$",
              en: "Use shared side $BE$ as a bridge",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！先由 $AE$ 連到 $BE$，再連到 $CE$，最後約去 $AE$。",
              en: "Right! Chain $AE$ to $BE$ to $CE$, so $AE$ cancels.",
            },
          },
          {
            id: "opt-pyth-direct",
            label: {
              "zh-HK": "直接用畢氏定理算出 $CE$ 與 $AE$",
              en: "Find $CE$ and $AE$ via Pythagoras",
            },
            correct: false,
            hint: {
              "zh-HK": "題目沒有給任何邊長數值，只給了角 $\\alpha$ 與直角。",
              en: "No lengths are given, only right angles and $\\alpha$.",
            },
          },
        ],
      },
    },
    {
      id: "s3-plan-bridge-be",
      phase: "setup",
      subtitle: {
        "zh-HK": "鎖定共邊 $BE$ 作橋樑！直角 $\\triangle ABE$ 已有 $\\alpha$，接著只要藉 $AD \\parallel BC$ 把 $\\alpha$ 傳入直角 $\\triangle BCE$，就能一路用三角比連出 $\\dfrac{CE}{AE}$！",
        en: "Lock shared side $BE$ as the bridge! Right $\\triangle ABE$ already has $\\alpha$; next use $AD \\parallel BC$ to carry $\\alpha$ into right $\\triangle BCE$, then chain trig ratios!",
      },
      formula: {
        "zh-HK": "計劃：$AE \\xrightarrow{\\,\\triangle ABE\\,} BE \\xrightarrow{\\,\\triangle BCE\\,} CE$\n$\\implies \\dfrac{CE}{DE} = \\dfrac{CE}{AE}$ 約去 $AE$",
        en: "Plan: $AE \\xrightarrow{\\,\\triangle ABE\\,} BE \\xrightarrow{\\,\\triangle BCE\\,} CE$\n$\\implies \\dfrac{CE}{DE} = \\dfrac{CE}{AE}$ cancels $AE$",
      },
      highlight: {
        id: "h-s3-plan-bridge-be",
        caption: {
          "zh-HK": "以共邊 BE 串連 AE 與 CE，並以平行線 AD ∥ BC 把角傳進 △BCE",
          en: "Shared side BE bridges AE and CE, with AD ∥ BC carrying α into △BCE",
        },
        polygons: [
          { points: ["A", "B", "E"], tone: "primary" },
          { points: ["B", "C", "E"], tone: "secondary" },
        ],
        segments: [
          { a: "D", b: "A", tone: "primary", parallelCount: 1, parallelPos: 0.12 },
          { a: "C", b: "B", tone: "secondary", parallelCount: 1, parallelPos: 0.5 },
          { a: "E", b: "A", tone: "target", label: "AE", labelOffset: [0, -22] },
          { a: "C", b: "E", tone: "target", label: "CE", labelOffset: [-26, 0] },
          {
            a: "B",
            b: "E",
            tone: "primary",
            label: { "zh-HK": "共邊 BE", en: "Shared BE" },
            labelOffset: [58, 20],
          },
          { a: "A", b: "B", tone: "primary" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 18 },
          { vertex: "C", arm1: "B", arm2: "E", tone: "secondary", rightAngle: true, radius: 18 },
          { vertex: "A", arm1: "E", arm2: "B", tone: "primary", radius: 39 },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "E", b: "A" },
            to: { kind: "segment", a: "B", b: "E" },
            tone: "target",
            dashed: true,
            curve: 28,
          },
          {
            from: { kind: "segment", a: "B", b: "E" },
            to: { kind: "segment", a: "C", b: "E" },
            tone: "target",
            dashed: true,
            curve: -28,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "共邊 BE ＋ 平行線傳角", en: "Bridge BE + parallel angle" },
        tone: "primary",
      },
    },

    // ── Part 2: Forward Calculations (1 atomic theorem per frame, full edges lit) ─
    {
      id: "f1-aeb-angle-sum",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：先從直角 $\\triangle ABE$ 出發，已知 $\\angle ABE = 90^{\\circ}$ 與 $\\angle BAE = \\alpha$，由三角形內角和得 $\\angle AEB = 90^{\\circ} - \\alpha$！",
        en: "Step 1: Start in right $\\triangle ABE$ with $\\angle ABE = 90^{\\circ}$ and $\\angle BAE = \\alpha$; by angle sum of triangle, $\\angle AEB = 90^{\\circ} - \\alpha$!",
      },
      formula: {
        "zh-HK": "$\\angle AEB = 180^{\\circ} - 90^{\\circ} - \\alpha$\n$\\implies \\angle AEB = 90^{\\circ} - \\alpha$",
        en: "$\\angle AEB = 180^{\\circ} - 90^{\\circ} - \\alpha$\n$\\implies \\angle AEB = 90^{\\circ} - \\alpha$",
      },
      highlight: {
        id: "h-f1-aeb-angle-sum",
        caption: {
          "zh-HK": "在直角 △ABE 用三角形內角和求出 ∠AEB = 90° − α",
          en: "Angle sum of △ABE gives ∠AEB = 90° − α",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "E", tone: "derived" },
          { a: "E", b: "A", tone: "derived" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 18 },
          { vertex: "A", arm1: "E", arm2: "B", tone: "primary", radius: 39 },
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "derived",
            radius: 34,
            label: "90° − α",
            labelOffset: [16, 8],
          },
        ],
        points: [
          { id: "A", tone: "derived" },
          { id: "B", tone: "derived" },
          { id: "E", tone: "derived" },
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
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "derived",
            radius: 34,
            label: "90° − α",
            labelOffset: [16, 8],
          },
        ],
      },
    },
    {
      id: "f2-cbe-alt-angles",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：已知 $AD \\parallel BC$，以 $BE$ 為截線形成 Z 字內錯角，把 $90^{\\circ} - \\alpha$ 直接傳到 $\\angle CBE$！",
        en: "Step 2: Since $AD \\parallel BC$ with transversal $BE$, alternate angles directly transfer $90^{\\circ} - \\alpha$ to $\\angle CBE$!",
      },
      formula: {
        "zh-HK": "$AD \\parallel BC$\n$\\implies \\angle CBE = \\angle AEB = 90^{\\circ} - \\alpha$",
        en: "$AD \\parallel BC$\n$\\implies \\angle CBE = \\angle AEB = 90^{\\circ} - \\alpha$",
      },
      highlight: {
        id: "h-f2-cbe-alt-angles",
        caption: {
          "zh-HK": "由 AD ∥ BC 及截線 BE 的內錯角得出 ∠CBE = 90° − α",
          en: "Alt. angles with AD ∥ BC and transversal BE give ∠CBE = 90° − α",
        },
        segments: [
          { a: "D", b: "A", tone: "primary", parallelCount: 1, parallelPos: 0.12 },
          { a: "C", b: "B", tone: "primary", parallelCount: 1, parallelPos: 0.5 },
          { a: "B", b: "E", tone: "primary" },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "primary",
            radius: 34,
            label: "90° − α",
            labelOffset: [16, 8],
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "derived",
            radius: 26,
            label: "90° − α",
            labelOffset: [-14, -8],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "E", arm1: "A", arm2: "B", radius: 34, offset: [16, 8] },
            to: { kind: "angle", vertex: "B", arm1: "C", arm2: "E", radius: 26, offset: [-14, -8] },
            tone: "derived",
            curve: -20,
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
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "derived",
            radius: 26,
            label: "90° − α",
            labelOffset: [-14, -8],
          },
        ],
      },
    },
    {
      id: "f3-bec-angle-sum",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在直角 $\\triangle BCE$ 中，$\\angle BCE = 90^{\\circ}$ 且 $\\angle CBE = 90^{\\circ} - \\alpha$，再由三角形內角和得 $\\angle BEC = \\alpha$，成功把 $\\alpha$ 搬進 $\\triangle BCE$！",
        en: "Step 3: In right $\\triangle BCE$ with $\\angle BCE = 90^{\\circ}$ and $\\angle CBE = 90^{\\circ} - \\alpha$, angle sum of triangle gives $\\angle BEC = \\alpha$!",
      },
      formula: {
        "zh-HK": "$\\angle BEC = 180^{\\circ} - 90^{\\circ} - (90^{\\circ} - \\alpha)$\n$\\implies \\angle BEC = \\alpha$",
        en: "$\\angle BEC = 180^{\\circ} - 90^{\\circ} - (90^{\\circ} - \\alpha)$\n$\\implies \\angle BEC = \\alpha$",
      },
      highlight: {
        id: "h-f3-bec-angle-sum",
        caption: {
          "zh-HK": "在直角 △BCE 用三角形內角和得出 ∠BEC = α",
          en: "Angle sum of right △BCE gives ∠BEC = α",
        },
        polygons: [{ points: ["B", "C", "E"], tone: "derived" }],
        segments: [
          { a: "B", b: "C", tone: "derived" },
          { a: "C", b: "E", tone: "derived" },
          { a: "B", b: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "E", tone: "primary", rightAngle: true, radius: 18 },
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "primary",
            radius: 26,
            label: "90° − α",
            labelOffset: [-14, -8],
          },
          {
            vertex: "E",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 46,
            label: "α",
            labelOffset: [2, 0],
          },
        ],
        points: [
          { id: "B", tone: "derived" },
          { id: "C", tone: "derived" },
          { id: "E", tone: "derived" },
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
        { kind: "angle", vertex: "E", arm1: "A", arm2: "B" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "E",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 46,
            label: "α",
            labelOffset: [2, 0],
          },
        ],
      },
    },
    {
      id: "f4-be-sin-alpha",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：在直角 $\\triangle ABE$ 中，$\\angle ABE = 90^{\\circ}$，相對於 $\\alpha$，$BE$ 是對邊、$AE$ 是斜邊，由正弦三角比得 $BE = AE\\sin\\alpha$！",
        en: "Step 4: In right $\\triangle ABE$ ($\\angle ABE = 90^{\\circ}$), $BE$ is opposite to $\\alpha$ and $AE$ is the hypotenuse, so the sine ratio gives $BE = AE\\sin\\alpha$!",
      },
      formula: {
        "zh-HK": "$\\sin\\alpha = \\dfrac{BE}{AE}$\n$\\implies BE = AE\\sin\\alpha$",
        en: "$\\sin\\alpha = \\dfrac{BE}{AE}$\n$\\implies BE = AE\\sin\\alpha$",
      },
      highlight: {
        id: "h-f4-be-sin-alpha",
        caption: {
          "zh-HK": "在直角 △ABE 用正弦三角比得出 BE = AE sin α",
          en: "Sine ratio in right △ABE gives BE = AE sin α",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "derived" }],
        segments: [
          { a: "E", b: "A", tone: "primary", label: "AE", labelOffset: [0, -22] },
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "E", tone: "derived", label: "AE sin α", labelOffset: [46, -10] },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 18 },
          { vertex: "A", arm1: "E", arm2: "B", tone: "primary", radius: 39 },
        ],
        points: [
          { id: "A", tone: "derived" },
          { id: "B", tone: "derived" },
          { id: "E", tone: "derived" },
        ],
      },
      callout: {
        theorem: {
          zh: "正弦三角比",
          en: "sine ratio",
        },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "E", arm1: "A", arm2: "B" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "E" },
      ],
      persistOverlay: {
        segments: [
          {
            a: "B",
            b: "E",
            tone: "derived",
            strokeHidden: true,
            label: "AE sin α",
            labelOffset: [46, -10],
          },
        ],
      },
    },
    {
      id: "f5-ce-cos-alpha",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：在直角 $\\triangle BCE$ 中，$\\angle BCE = 90^{\\circ}$，相對於 $\\angle BEC = \\alpha$，$CE$ 是鄰邊、$BE$ 是斜邊，由餘弦三角比得 $CE = BE\\cos\\alpha$！",
        en: "Step 5: In right $\\triangle BCE$ ($\\angle BCE = 90^{\\circ}$), $CE$ is adjacent to $\\angle BEC = \\alpha$ and $BE$ is the hypotenuse, so the cosine ratio gives $CE = BE\\cos\\alpha$!",
      },
      formula: {
        "zh-HK": "$\\cos\\alpha = \\dfrac{CE}{BE}$\n$\\implies CE = BE\\cos\\alpha$",
        en: "$\\cos\\alpha = \\dfrac{CE}{BE}$\n$\\implies CE = BE\\cos\\alpha$",
      },
      highlight: {
        id: "h-f5-ce-cos-alpha",
        caption: {
          "zh-HK": "在直角 △BCE 用餘弦三角比得出 CE = BE cos α",
          en: "Cosine ratio in right △BCE gives CE = BE cos α",
        },
        polygons: [{ points: ["B", "C", "E"], tone: "derived" }],
        segments: [
          { a: "B", b: "E", tone: "primary" },
          { a: "B", b: "C", tone: "derived" },
          { a: "C", b: "E", tone: "derived", label: "BE cos α", labelOffset: [-52, -6] },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "E", tone: "primary", rightAngle: true, radius: 18 },
          {
            vertex: "E",
            arm1: "B",
            arm2: "C",
            tone: "primary",
            radius: 46,
            label: "α",
            labelOffset: [2, 0],
          },
        ],
        points: [
          { id: "B", tone: "derived" },
          { id: "C", tone: "derived" },
          { id: "E", tone: "derived" },
        ],
      },
      callout: {
        theorem: {
          zh: "餘弦三角比",
          en: "cosine ratio",
        },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "E", arm1: "A", arm2: "B" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "E" },
      ],
      persistOverlay: {
        segments: [
          {
            a: "C",
            b: "E",
            tone: "derived",
            strokeHidden: true,
            label: "BE cos α",
            labelOffset: [-52, -6],
          },
        ],
      },
    },
    {
      id: "f6-final-ratio",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 6 步：將 $BE = AE\\sin\\alpha$ 代入 $CE = BE\\cos\\alpha$，再由中點 $DE = AE$ 相除約去 $AE$，即得 $\\dfrac{CE}{DE} = \\sin\\alpha\\cos\\alpha$！（選 D）",
        en: "Step 6: Substitute $BE = AE\\sin\\alpha$ into $CE = BE\\cos\\alpha$, then divide by $DE = AE$ so $AE$ cancels, giving $\\dfrac{CE}{DE} = \\sin\\alpha\\cos\\alpha$! (Ans: D)",
      },
      formula: {
        "zh-HK": "$DE = AE,\\; CE = (AE\\sin\\alpha)\\cos\\alpha$\n$\\implies \\dfrac{CE}{DE} = \\dfrac{CE}{AE} = \\sin\\alpha\\cos\\alpha$",
        en: "$DE = AE,\\; CE = (AE\\sin\\alpha)\\cos\\alpha$\n$\\implies \\dfrac{CE}{DE} = \\dfrac{CE}{AE} = \\sin\\alpha\\cos\\alpha$",
      },
      highlight: {
        id: "h-f6-final-ratio",
        caption: {
          "zh-HK": "代入中點 DE = AE 與共邊 BE，約去 AE 得 sin α cos α（選 D）",
          en: "Substitute DE = AE and BE, cancelling AE to obtain sin α cos α (Ans: D)",
        },
        polygons: [
          { points: ["A", "B", "E"], tone: "primary" },
          { points: ["B", "C", "E"], tone: "secondary" },
        ],
        segments: [
          { a: "D", b: "E", tone: "target", tickCount: 1, tickPos: 0.38, label: "DE = AE", labelOffset: [0, -24] },
          { a: "E", b: "A", tone: "primary", tickCount: 1, tickPos: 0.62, label: "AE", labelOffset: [0, -24] },
          { a: "B", b: "E", tone: "primary", label: "AE sin α", labelOffset: [46, -10] },
          { a: "C", b: "E", tone: "target", label: "BE cos α", labelOffset: [-52, -6] },
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "C", tone: "secondary" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 18 },
          { vertex: "C", arm1: "B", arm2: "E", tone: "secondary", rightAngle: true, radius: 18 },
          { vertex: "A", arm1: "E", arm2: "B", tone: "primary", radius: 39 },
          {
            vertex: "E",
            arm1: "B",
            arm2: "C",
            tone: "secondary",
            radius: 46,
            label: "α",
            labelOffset: [2, 0],
          },
        ],
        points: [
          { id: "C", tone: "target" },
          { id: "D", tone: "target" },
          { id: "E", tone: "target" },
        ],
      },
      callout: {
        custom: { "zh-HK": "代入中點與共邊得比值", en: "Substitute midpoint & bridge" },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "E", arm1: "A", arm2: "B" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "E" },
      ],
    },
  ],
  setupSummary: [
    {
      badge: { zh: "中點換邊", en: "Midpoint Swap" },
      text: {
        "zh-HK": "由 $E$ 為 $AD$ 中點得 $DE = AE$，把目標 $\\dfrac{CE}{DE}$ 轉成 $\\dfrac{CE}{AE}$，讓兩條目標邊落進直角 $\\triangle BCE$ 與直角 $\\triangle ABE$",
        en: "Since $E$ is the mid-point of $AD$, $DE = AE$ turns $\\dfrac{CE}{DE}$ into $\\dfrac{CE}{AE}$, placing both sides inside right $\\triangle BCE$ and right $\\triangle ABE$",
      },
    },
    {
      badge: { zh: "共邊與傳角", en: "Shared Side & Angle Transfer" },
      text: {
        "zh-HK": "以共邊 $BE$ 作橋樑串連 $AE$ 與 $CE$，並配合 $AD \\parallel BC$ 及雙直角把 $\\alpha$ 傳進 $\\triangle BCE$（$\\angle BEC = \\alpha$）",
        en: "Use shared side $BE$ to chain $AE$ to $CE$, and transfer $\\alpha$ into $\\triangle BCE$ ($\\angle BEC = \\alpha$) via $AD \\parallel BC$ and the two right angles",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "梯形配雙直角求邊長比時，第一步先活用中點把孤立邊 $DE$ 換成直角三角形內的等長邊 $AE$；第二步鎖定兩直角三角形的共邊 $BE$ 作橋樑，並藉平行線內錯角與三角形內角和把 $\\alpha$ 傳到 $\\angle BEC$；最後一路乘以 $\\sin\\alpha$ 與 $\\cos\\alpha$，約去 $AE$ 即鎖定答案 $\\sin\\alpha\\cos\\alpha$！",
    en: "When finding a side ratio in a trapezium with two right angles, first use the midpoint to replace isolated $DE$ with equal hypotenuse $AE$; next lock onto shared side $BE$ as the bridge and transfer $\\alpha$ to $\\angle BEC$ via parallel alternate angles and triangle angle sum; finally chain $\\sin\\alpha$ and $\\cos\\alpha$ so $AE$ cancels to give $\\sin\\alpha\\cos\\alpha$!",
  },
};
