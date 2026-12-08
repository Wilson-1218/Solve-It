import type { LabPrototype } from "../types.ts";

export const Q_2022_P2_Q38: LabPrototype = {
  id: "dse-2022-p2-q38",
  questionId: "dse-2022-p2-q38",
  wave: 5,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2022 P2 Q38 · 圓形求角 · 圓與雙切線",
    en: "2022 P2 Q38 · Circle Angles · Circle & Two Tangents",
  },
  topicTag: {
    "zh-HK": "cp-11 圓與切線",
    en: "cp-11 Circles & Tangents",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$ABCD$ 是一個圓", en: "$ABCD$ is a circle" },
      givenId: "g-circle",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$PA$ 及 $QB$ 分別是該圓在 $A$ 及 $B$ 的切線",
        en: "$PA$ and $QB$ are the tangents to the circle at $A$ and $B$ respectively",
      },
      givenId: "g-tangents",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$\\angle ADC = 79^{\\circ}$", en: "$\\angle ADC = 79^{\\circ}$" },
      givenId: "g-adc",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: { "zh-HK": "$\\angle CBQ = 39^{\\circ}$", en: "$\\angle CBQ = 39^{\\circ}$" },
      givenId: "g-cbq",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$\\angle DAP = 42^{\\circ}$", en: "$\\angle DAP = 42^{\\circ}$" },
      givenId: "g-dap",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle BCD =$", en: "$\\angle BCD =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-circle": {
      id: "g-circle",
      caption: { "zh-HK": "圓周上四點 A, B, C, D", en: "Four concyclic points A, B, C, D" },
      circles: [{ centerId: "O", tone: "primary" }],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
      ],
    },
    "g-tangents": {
      id: "g-tangents",
      caption: { "zh-HK": "PA 及 QB 分別切圓於 A 及 B", en: "Tangents PA at A and QB at B" },
      segments: [
        {
          a: "A",
          b: "P",
          tone: "primary",
          label: { "zh-HK": "切線", en: "Tangent" },
          labelOffset: [22, 18],
        },
        {
          a: "Q",
          b: "B",
          tone: "primary",
          label: { "zh-HK": "切線", en: "Tangent" },
          labelOffset: [-22, 18],
        },
      ],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "P", tone: "primary" },
        { id: "Q", tone: "primary" },
      ],
    },
    "g-adc": {
      id: "g-adc",
      caption: { "zh-HK": "題幹已知 ∠ADC = 79°", en: "Given ∠ADC = 79°" },
      segments: [
        { a: "A", b: "D", tone: "primary" },
        { a: "C", b: "D", tone: "primary" },
      ],
      angles: [
        { vertex: "D", arm1: "A", arm2: "C", tone: "primary", radius: 28, label: "79°" },
      ],
    },
    "g-cbq": {
      id: "g-cbq",
      caption: { "zh-HK": "題幹已知 ∠CBQ = 39°", en: "Given ∠CBQ = 39°" },
      segments: [
        { a: "B", b: "C", tone: "primary" },
        { a: "B", b: "Q", tone: "primary" },
      ],
      angles: [
        { vertex: "B", arm1: "C", arm2: "Q", tone: "primary", radius: 34, label: "39°", labelOffset: [-4, -2] },
      ],
    },
    "g-dap": {
      id: "g-dap",
      caption: { "zh-HK": "題幹已知 ∠DAP = 42°", en: "Given ∠DAP = 42°" },
      segments: [
        { a: "A", b: "D", tone: "primary" },
        { a: "A", b: "P", tone: "primary" },
      ],
      angles: [
        { vertex: "A", arm1: "D", arm2: "P", tone: "primary", radius: 34, label: "42°", labelOffset: [4, -2] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-bcd",
    caption: { "zh-HK": "所求目標角 ∠BCD", en: "Target angle ∠BCD" },
    segments: [
      { a: "B", b: "C", tone: "target" },
      { a: "C", b: "D", tone: "target" },
    ],
    angles: [
      { vertex: "C", arm1: "B", arm2: "D", tone: "target", radius: 28, label: "?" },
    ],
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求角", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (1 move / 1 theorem per frame, ZERO computed numbers!) ─
    {
      id: "s1-target",
      phase: "setup",
      subtitle: {
        "zh-HK": "目標是圓周角 $\\angle BCD$。圓周上已有 $A, B, C, D$ 四點，只欠底邊封成四邊形。",
        en: "Target is $\\angle BCD$. Points $A, B, C, D$ lie on the circle, missing only one edge to close a quad.",
      },
      formula: {
        "zh-HK": "目標：$\\angle BCD$（先想補哪條弦可構成圓內接四邊形？）",
        en: "Goal: $\\angle BCD$ (which chord closes the cyclic quadrilateral?)",
      },
      highlight: {
        id: "h-s1-target",
        caption: { "zh-HK": "鎖定目標角 ∠BCD", en: "Target angle ∠BCD" },
        segments: [
          { a: "B", b: "C", tone: "target" },
          { a: "C", b: "D", tone: "target" },
        ],
        points: [
          { id: "A", tone: "primary" },
          { id: "B", tone: "primary" },
          { id: "C", tone: "target" },
          { id: "D", tone: "primary" },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "D", tone: "target", radius: 28, label: "∠BCD" },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定目標角", en: "Target angle" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "D", arm1: "A", arm2: "C", tone: "primary", radius: 28, label: "79°" },
          { vertex: "B", arm1: "C", arm2: "Q", tone: "primary", radius: 34, label: "39°", labelOffset: [-4, -2] },
          { vertex: "A", arm1: "D", arm2: "P", tone: "primary", radius: 34, label: "42°", labelOffset: [4, -2] },
        ],
      },
      checkpoint: {
        id: "cp-2022-q38-aux-ab",
        prompt: {
          "zh-HK": "動動腦：想把目標 $\\angle BCD$ 放進圓內接四邊形 $ABCD$，應先連哪條輔助弦？",
          en: "Think: which auxiliary chord closes cyclic quad. $ABCD$ to connect $\\angle BCD$ across the circle?",
        },
        options: [
          {
            id: "opt-ac",
            label: { "zh-HK": "連弦 $AC$", en: "Join chord $AC$" },
            correct: false,
            hint: {
              "zh-HK": "連 $AC$ 會把目標角 $\\angle BCD$ 切開，還未圍成四邊形 $ABCD$，看看哪兩點之間缺邊？",
              en: "Joining $AC$ splits target $\\angle BCD$ without closing quad. $ABCD$ — which two adjacent vertices lack a chord?",
            },
          },
          {
            id: "opt-ab",
            label: { "zh-HK": "連弦 $AB$", en: "Join chord $AB$" },
            correct: true,
            hint: {
              "zh-HK": "答對！補上底弦 $AB$ 就圍成圓內接四邊形 $ABCD$，目標 $\\angle BCD$ 立刻連去對角 $\\angle BAD$！",
              en: "Spot on! Joining $AB$ closes cyclic quad. $ABCD$, linking $\\angle BCD$ straight to opposite angle $\\angle BAD$!",
            },
          },
          {
            id: "opt-pq",
            label: { "zh-HK": "連 $PQ$", en: "Join $PQ$" },
            correct: false,
            hint: {
              "zh-HK": "$P, Q$ 都在圓外，連 $PQ$ 不能構成圓內接四邊形，試試連圓上兩點。",
              en: "$P$ and $Q$ lie outside the circle, so $PQ$ cannot close a cyclic quadrilateral.",
            },
          },
        ],
      },
    },
    {
      id: "s2-aux-ab",
      phase: "setup",
      subtitle: {
        "zh-HK": "先畫第一條輔助線：連接底弦 $AB$，完整圍出圓內接四邊形 $ABCD$。",
        en: "First auxiliary line: join bottom chord $AB$ to close cyclic quadrilateral $ABCD$.",
      },
      formula: {
        "zh-HK": "作輔助弦 $AB$（圍出圓內接四邊形 $ABCD$）",
        en: "Construct auxiliary chord $AB$ (closing cyclic quad. $ABCD$)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "A", b: "B", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-aux-ab",
        caption: { "zh-HK": "作輔助弦 AB", en: "Draw auxiliary chord AB" },
        segments: [
          {
            a: "A",
            b: "B",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 AB", en: "Join AB" },
            labelOffset: [0, 16],
          },
          { a: "B", b: "C", tone: "primary" },
          { a: "C", b: "D", tone: "primary" },
          { a: "D", b: "A", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助弦 AB", en: "Draw aux chord AB" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          {
            a: "A",
            b: "B",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 AB", en: "Join AB" },
            labelOffset: [0, 16],
          },
        ],
      },
    },
    {
      id: "s3-cyclic-opp",
      phase: "setup",
      subtitle: {
        "zh-HK": "圓內接四邊形 $ABCD$ 對角互補，把目標 $\\angle BCD$ 轉成求對角 $\\angle BAD$！",
        en: "Opposite angles of cyclic quad. $ABCD$ sum to $180^{\\circ}$, turning $\\angle BCD$ into $\\angle BAD$!",
      },
      formula: {
        "zh-HK": "$\\angle BCD = 180^{\\circ} - \\angle BAD \\quad (\\text{改求 } \\angle BAD)$",
        en: "$\\angle BCD = 180^{\\circ} - \\angle BAD \\quad (\\text{find } \\angle BAD \\text{ instead})$",
      },
      highlight: {
        id: "h-s3-cyclic-opp",
        caption: { "zh-HK": "圓內接四邊形對角 ∠BCD + ∠BAD = 180°", en: "Opposite angles of cyclic quad. ABCD" },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "auxiliary", dashed: true },
          { a: "B", b: "C", tone: "target" },
          { a: "C", b: "D", tone: "target" },
          { a: "D", b: "A", tone: "secondary" },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "D", tone: "target", radius: 28, label: "∠BCD" },
          { vertex: "A", arm1: "B", arm2: "D", tone: "secondary", radius: 28, label: "∠BAD" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "B", arm2: "D", radius: 28 },
            to: { kind: "angle", vertex: "A", arm1: "B", arm2: "D", radius: 28 },
            tone: "target",
            dashed: true,
            curve: 42,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓內接四邊形對角",
          en: "opp. ∠s, cyclic quad.",
        },
        tone: "secondary",
      },
    },
    {
      id: "s4-aux-bd",
      phase: "setup",
      subtitle: {
        "zh-HK": "再畫第二條輔助線：連接對角線 $BD$，把 $\\angle BAD$ 放進 $\\triangle ABD$ 並同時接通兩條切線！",
        en: "Second auxiliary line: join diagonal $BD$ to form $\\triangle ABD$ and $\\triangle BCD$ for both tangents!",
      },
      formula: {
        "zh-HK": "作輔助弦 $BD$（圍出 $\\triangle ABD$ 與 $\\triangle BCD$，同時接上切線 $PA$、$QB$）",
        en: "Construct auxiliary chord $BD$ (forming $\\triangle ABD$ and $\\triangle BCD$ for tangents $PA$, $QB$)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "B", b: "D", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s4-aux-bd",
        caption: { "zh-HK": "作輔助弦 BD", en: "Draw auxiliary chord BD" },
        segments: [
          {
            a: "B",
            b: "D",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 BD", en: "Join BD" },
            labelOffset: [-18, -14],
          },
          { a: "A", b: "B", tone: "auxiliary", dashed: true },
          { a: "D", b: "A", tone: "primary" },
          { a: "B", b: "C", tone: "primary" },
          { a: "C", b: "D", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助弦 BD", en: "Draw aux chord BD" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "B", b: "D", tone: "auxiliary", dashed: true },
        ],
      },
    },
    {
      id: "s5-tri-abd",
      phase: "setup",
      subtitle: {
        "zh-HK": "鎖定 $\\triangle ABD$：要求 $\\angle BAD$，拆成先找另外兩隻內角 $\\angle ABD$ 與 $\\angle ADB$。",
        en: "In $\\triangle ABD$, finding $\\angle BAD$ splits into finding its other two angles $\\angle ABD$ and $\\angle ADB$.",
      },
      formula: {
        "zh-HK": "$\\angle BAD = 180^{\\circ} - \\angle ABD - \\angle ADB$",
        en: "$\\angle BAD = 180^{\\circ} - \\angle ABD - \\angle ADB$",
      },
      highlight: {
        id: "h-s5-tri-abd",
        caption: { "zh-HK": "鎖定 △ABD 內角和", en: "Angle sum of △ABD" },
        polygons: [{ points: ["A", "B", "D"], tone: "secondary" }],
        segments: [
          { a: "A", b: "D", tone: "primary" },
          { a: "A", b: "B", tone: "auxiliary", dashed: true },
          { a: "B", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "D", tone: "target", radius: 28, label: "∠BAD" },
          { vertex: "B", arm1: "A", arm2: "D", tone: "primary", radius: 34, label: "∠ABD", labelOffset: [4, -2] },
          { vertex: "D", arm1: "A", arm2: "B", tone: "secondary", radius: 50, label: "∠ADB", labelOffset: [-6, 6] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "B", arm2: "D", radius: 28 },
            to: { kind: "angle", vertex: "B", arm1: "A", arm2: "D", radius: 34 },
            tone: "primary",
            dashed: true,
            curve: 28,
          },
          {
            from: { kind: "angle", vertex: "A", arm1: "B", arm2: "D", radius: 28 },
            to: { kind: "angle", vertex: "D", arm1: "A", arm2: "B", radius: 50 },
            tone: "secondary",
            dashed: true,
            curve: -34,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "primary",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "D", arm1: "A", arm2: "C" },
      ],
    },
    {
      id: "s6-alt-seg-a",
      phase: "setup",
      subtitle: {
        "zh-HK": "先找 $\\angle ABD$：切線 $PA$ 與弦 $AD$ 夾出的 $\\angle DAP$，正等於對面弓形的 $\\angle ABD$！",
        en: "First find $\\angle ABD$: tangent $PA$ and chord $AD$ form $\\angle DAP$, equaling $\\angle ABD$ in the alternate segment!",
      },
      formula: {
        "zh-HK": "$\\angle ABD \\Longleftarrow \\angle DAP = 42^{\\circ}$",
        en: "$\\angle ABD \\Longleftarrow \\angle DAP = 42^{\\circ}$",
      },
      highlight: {
        id: "h-s6-alt-seg-a",
        caption: { "zh-HK": "交錯弓形的圓周角 ∠ABD = ∠DAP", en: "Angle in the alternate segment ∠ABD = ∠DAP" },
        polygons: [{ points: ["A", "B", "D"], tone: "primary", dashed: true }],
        segments: [
          {
            a: "A",
            b: "P",
            tone: "primary",
            label: { "zh-HK": "切線", en: "Tangent" },
            labelOffset: [22, 18],
          },
          { a: "A", b: "D", tone: "primary" },
          { a: "A", b: "B", tone: "auxiliary", dashed: true },
          { a: "B", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "D", tone: "primary", radius: 34, label: "∠ABD", labelOffset: [4, -2] },
          { vertex: "A", arm1: "D", arm2: "P", tone: "primary", radius: 34, label: "42°", labelOffset: [4, -2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "A", arm2: "D", radius: 34 },
            to: { kind: "angle", vertex: "A", arm1: "D", arm2: "P", radius: 34 },
            tone: "primary",
            dashed: true,
            curve: -60,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "交錯弓形的圓周角",
          en: "∠ in alt. segment",
        },
        tone: "primary",
      },
    },
    {
      id: "s7-split-d",
      phase: "setup",
      subtitle: {
        "zh-HK": "再找 $\\angle ADB$：它與 $\\angle BDC$ 拼成已知大角 $\\angle ADC = 79^{\\circ}$，只要先找 $\\angle BDC$！",
        en: "Next find $\\angle ADB$: together with $\\angle BDC$ it makes given $\\angle ADC = 79^{\\circ}$, so find $\\angle BDC$!",
      },
      formula: {
        "zh-HK": "$\\angle ADB = \\angle ADC - \\angle BDC \\quad (\\text{改求 } \\angle BDC)$",
        en: "$\\angle ADB = \\angle ADC - \\angle BDC \\quad (\\text{find } \\angle BDC \\text{ instead})$",
      },
      highlight: {
        id: "h-s7-split-d",
        caption: { "zh-HK": "在頂點 D 拆出 ∠ADB = ∠ADC − ∠BDC", en: "Split ∠ADC at vertex D into ∠ADB and ∠BDC" },
        segments: [
          { a: "A", b: "D", tone: "secondary" },
          { a: "C", b: "D", tone: "primary" },
          { a: "B", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "C", tone: "primary", radius: 96, label: "79°", labelOffset: [-14, -18] },
          { vertex: "D", arm1: "A", arm2: "B", tone: "secondary", radius: 50, label: "∠ADB", labelOffset: [-6, 6] },
          { vertex: "D", arm1: "B", arm2: "C", tone: "secondary", radius: 34, label: "∠BDC", labelOffset: [-8, -1] },
        ],
      },
      callout: {
        custom: { "zh-HK": "拆出未知角", en: "Split given angle" },
        tone: "secondary",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "D", arm1: "A", arm2: "C" },
      ],
    },
    {
      id: "s8-alt-seg-b",
      phase: "setup",
      subtitle: {
        "zh-HK": "看切線 $QB$ 與弦 $BC$：$\\angle BDC$ 正等於已知 $\\angle CBQ = 39^{\\circ}$！路線全通，進下半場順推！",
        en: "Tangent $QB$ and chord $BC$ link $\\angle BDC$ to given $\\angle CBQ = 39^{\\circ}$! Route closed — solve forward!",
      },
      formula: {
        "zh-HK": "$\\angle BDC \\Longleftarrow \\angle CBQ = 39^{\\circ} \\Longrightarrow \\text{全線貫通}$",
        en: "$\\angle BDC \\Longleftarrow \\angle CBQ = 39^{\\circ} \\Longrightarrow \\text{route closed}$",
      },
      highlight: {
        id: "h-s8-alt-seg-b",
        caption: { "zh-HK": "交錯弓形的圓周角 ∠BDC = ∠CBQ", en: "Angle in the alternate segment ∠BDC = ∠CBQ" },
        polygons: [{ points: ["B", "C", "D"], tone: "secondary", dashed: true }],
        segments: [
          {
            a: "Q",
            b: "B",
            tone: "secondary",
            label: { "zh-HK": "切線", en: "Tangent" },
            labelOffset: [-22, 18],
          },
          { a: "B", b: "C", tone: "secondary" },
          { a: "C", b: "D", tone: "secondary" },
          { a: "B", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "D", arm1: "B", arm2: "C", tone: "secondary", radius: 34, label: "∠BDC", labelOffset: [-8, -1] },
          { vertex: "B", arm1: "C", arm2: "Q", tone: "primary", radius: 34, label: "39°", labelOffset: [-4, -2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "B", arm2: "C", radius: 34 },
            to: { kind: "angle", vertex: "B", arm1: "C", arm2: "Q", radius: 34 },
            tone: "secondary",
            dashed: true,
            curve: 56,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "交錯弓形的圓周角",
          en: "∠ in alt. segment",
        },
        tone: "secondary",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "D", arm1: "A", arm2: "C" },
      ],
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-bdc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：由切線 $QB$ 與弦 $BC$ 構成的交錯弓形的圓周角，把 $39^{\\circ}$ 搬到 $\\angle BDC$。",
        en: "Step 1: By angle in the alternate segment (tangent $QB$, chord $BC$), transfer $39^{\\circ}$ to $\\angle BDC$.",
      },
      formula: {
        "zh-HK": "$\\angle BDC = \\angle CBQ = 39^{\\circ}$",
        en: "$\\angle BDC = \\angle CBQ = 39^{\\circ}$",
      },
      highlight: {
        id: "h-f1-bdc",
        caption: { "zh-HK": "交錯弓形的圓周角傳遞 39° 至 ∠BDC", en: "Alternate segment transfers 39° to ∠BDC" },
        polygons: [{ points: ["B", "C", "D"], tone: "secondary", dashed: true }],
        segments: [
          { a: "Q", b: "B", tone: "derived" },
          { a: "B", b: "C", tone: "derived" },
          { a: "C", b: "D", tone: "derived" },
          { a: "B", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "B", arm1: "C", arm2: "Q", tone: "primary", radius: 34, label: "39°", labelOffset: [-4, -2] },
          { vertex: "D", arm1: "B", arm2: "C", tone: "derived", radius: 34, label: "39°", labelOffset: [-5, -1] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "C", arm2: "Q", radius: 34 },
            to: { kind: "angle", vertex: "D", arm1: "B", arm2: "C", radius: 34 },
            tone: "derived",
            curve: -56,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "交錯弓形的圓周角",
          en: "∠ in alt. segment",
        },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "D", arm1: "A", arm2: "C" },
      ],
      persistOverlay: {
        angles: [
          { vertex: "D", arm1: "B", arm2: "C", tone: "derived", radius: 34, label: "39°", labelOffset: [-5, -1] },
        ],
      },
    },
    {
      id: "f2-adb",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：從已知 $\\angle ADC = 79^{\\circ}$ 減去 $\\angle BDC = 39^{\\circ}$，算出 $\\triangle ABD$ 內的 $\\angle ADB$。",
        en: "Step 2: Subtract $\\angle BDC = 39^{\\circ}$ from given $\\angle ADC = 79^{\\circ}$ to find $\\angle ADB$ in $\\triangle ABD$.",
      },
      formula: {
        "zh-HK": "$\\angle ADB = \\angle ADC - \\angle BDC = 79^{\\circ} - 39^{\\circ} = 40^{\\circ}$",
        en: "$\\angle ADB = \\angle ADC - \\angle BDC = 79^{\\circ} - 39^{\\circ} = 40^{\\circ}$",
      },
      highlight: {
        id: "h-f2-adb",
        caption: { "zh-HK": "相減算出 ∠ADB = 40°", en: "Subtract angles to get ∠ADB = 40°" },
        segments: [
          { a: "A", b: "D", tone: "derived" },
          { a: "C", b: "D", tone: "primary" },
          { a: "B", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "C", tone: "primary", radius: 82, label: "79°", labelOffset: [-14, -18] },
          { vertex: "D", arm1: "B", arm2: "C", tone: "secondary", radius: 34, label: "39°", labelOffset: [-5, -1] },
          { vertex: "D", arm1: "A", arm2: "B", tone: "derived", radius: 42, label: "40°", labelOffset: [-3, 4] },
        ],
      },
      callout: {
        custom: { "zh-HK": "角相減", en: "Subtract angles" },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "D", arm1: "A", arm2: "C" },
      ],
      persistOverlay: {
        angles: [
          { vertex: "D", arm1: "A", arm2: "B", tone: "derived", radius: 42, label: "40°", labelOffset: [-3, 4] },
        ],
      },
    },
    {
      id: "f3-abd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：由切線 $PA$ 與弦 $AD$ 構成的交錯弓形的圓周角，把 $42^{\\circ}$ 搬到 $\\angle ABD$。",
        en: "Step 3: By angle in the alternate segment (tangent $PA$, chord $AD$), transfer $42^{\\circ}$ to $\\angle ABD$.",
      },
      formula: {
        "zh-HK": "$\\angle ABD = \\angle DAP = 42^{\\circ}$",
        en: "$\\angle ABD = \\angle DAP = 42^{\\circ}$",
      },
      highlight: {
        id: "h-f3-abd",
        caption: { "zh-HK": "交錯弓形的圓周角傳遞 42° 至 ∠ABD", en: "Alternate segment transfers 42° to ∠ABD" },
        polygons: [{ points: ["A", "B", "D"], tone: "secondary", dashed: true }],
        segments: [
          { a: "A", b: "P", tone: "derived" },
          { a: "A", b: "D", tone: "derived" },
          { a: "A", b: "B", tone: "auxiliary", dashed: true },
          { a: "B", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "P", tone: "primary", radius: 34, label: "42°", labelOffset: [4, -2] },
          { vertex: "B", arm1: "A", arm2: "D", tone: "derived", radius: 34, label: "42°", labelOffset: [4, -2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "D", arm2: "P", radius: 34 },
            to: { kind: "angle", vertex: "B", arm1: "A", arm2: "D", radius: 34 },
            tone: "derived",
            curve: 60,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "交錯弓形的圓周角",
          en: "∠ in alt. segment",
        },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "D", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "D", arm1: "B", arm2: "C" },
      ],
      persistOverlay: {
        angles: [
          { vertex: "B", arm1: "A", arm2: "D", tone: "derived", radius: 34, label: "42°", labelOffset: [4, -2] },
        ],
      },
    },
    {
      id: "f4-bad",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：在 $\\triangle ABD$ 內用三角形內角和，算出 $\\angle BAD$。",
        en: "Step 4: Apply the angle sum of $\\triangle ABD$ to calculate $\\angle BAD$.",
      },
      formula: {
        "zh-HK": "$\\angle BAD = 180^{\\circ} - 40^{\\circ} - 42^{\\circ} = 98^{\\circ}$",
        en: "$\\angle BAD = 180^{\\circ} - 40^{\\circ} - 42^{\\circ} = 98^{\\circ}$",
      },
      highlight: {
        id: "h-f4-bad",
        caption: { "zh-HK": "△ABD 內角和算出 ∠BAD = 98°", en: "Angle sum of △ABD gives ∠BAD = 98°" },
        polygons: [{ points: ["A", "B", "D"], tone: "derived" }],
        segments: [
          { a: "A", b: "D", tone: "derived" },
          { a: "A", b: "B", tone: "auxiliary", dashed: true },
          { a: "B", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "B", tone: "secondary", radius: 42, label: "40°", labelOffset: [-3, 4] },
          { vertex: "B", arm1: "A", arm2: "D", tone: "secondary", radius: 34, label: "42°", labelOffset: [4, -2] },
          { vertex: "A", arm1: "B", arm2: "D", tone: "derived", radius: 28, label: "98°" },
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
        { kind: "angle", vertex: "D", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "D", arm1: "B", arm2: "C" },
      ],
      persistOverlay: {
        angles: [
          { vertex: "A", arm1: "B", arm2: "D", tone: "derived", radius: 28, label: "98°" },
        ],
      },
    },
    {
      id: "f5-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：由圓內接四邊形 $ABCD$ 對角互補，算出目標角 $\\angle BCD$！（選 D）",
        en: "Step 5: Opposite angles of cyclic quad. $ABCD$ sum to $180^{\\circ}$, giving target $\\angle BCD = 82^{\\circ}$! (Ans: D)",
      },
      formula: {
        "zh-HK": "$\\angle BCD = 180^{\\circ} - 98^{\\circ} = 82^{\\circ}$",
        en: "$\\angle BCD = 180^{\\circ} - 98^{\\circ} = 82^{\\circ}$",
      },
      highlight: {
        id: "h-f5-final",
        caption: { "zh-HK": "得出所求角 ∠BCD = 82°", en: "Final answer ∠BCD = 82°" },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "auxiliary", dashed: true },
          { a: "B", b: "C", tone: "target" },
          { a: "C", b: "D", tone: "target" },
          { a: "D", b: "A", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "D", tone: "derived", radius: 28, label: "98°" },
          { vertex: "C", arm1: "B", arm2: "D", tone: "target", radius: 28, label: "82°" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "B", arm2: "D", radius: 28 },
            to: { kind: "angle", vertex: "C", arm1: "B", arm2: "D", radius: 28 },
            tone: "derived",
            curve: -42,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓內接四邊形對角",
          en: "opp. ∠s, cyclic quad.",
        },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "D", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "D", arm1: "B", arm2: "C" },
        { kind: "angle", vertex: "D", arm1: "A", arm2: "B" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
      ],
      persistOverlay: {
        angles: [
          { vertex: "C", arm1: "B", arm2: "D", tone: "target", radius: 28, label: "82°" },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "封四邊形", en: "Cyclic Quad." },
      text: {
        "zh-HK": "連輔助弦 $AB$，圍出圓內接四邊形 $ABCD$，把目標 $\\angle BCD$ 轉成求對角 $\\angle BAD$",
        en: "Join auxiliary chord $AB$ to close cyclic quad. $ABCD$, turning $\\angle BCD$ into opposite angle $\\angle BAD$",
      },
    },
    {
      badge: { zh: "連對角線", en: "Diagonal BD" },
      text: {
        "zh-HK": "連輔助弦 $BD$，同時接通兩條切線的交錯弓形的圓周角，在 $\\triangle ABD$ 內集齊兩隻底角",
        en: "Join auxiliary chord $BD$ to trigger angles in the alternate segment from both tangents inside $\\triangle ABD$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓上見「三段連弦＋雙切線」：補底弦 $AB$ 封出圓內接四邊形，再連對角線 $BD$ 一次吃下兩處交錯弓形的圓周角，輕鬆直推得解！",
    en: "When a circle has three linked chords and two tangents, close the cyclic quad. with $AB$ and draw diagonal $BD$ to harvest both alternate-segment angles straight into $\\triangle ABD$.",
  },
};
