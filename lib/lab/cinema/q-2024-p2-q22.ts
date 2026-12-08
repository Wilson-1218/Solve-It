import type { LabPrototype } from "../types.ts";

export const Q_2024_P2_Q22: LabPrototype = {
  id: "dse-2024-p2-q22",
  questionId: "dse-2024-p2-q22",
  wave: 6,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2024 P2 Q22 · 圓形求角 · 雙直徑與交弦",
    en: "2024 P2 Q22 · Circle Angles · Two Diameters & Intersecting Chords",
  },
  topicTag: {
    "zh-HK": "cp-11 圓的基本性質",
    en: "cp-11 Basic Properties of Circles",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$ABCDE$ 是一個圓", en: "$ABCDE$ is a circle" },
      givenId: "g-circle",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: { "zh-HK": "$AC$ 及 $BE$ 是該圓的直徑", en: "$AC$ and $BE$ are diameters of the circle" },
      givenId: "g-diameters",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "令 $P$ 為 $AC$ 與 $BD$ 的交點",
        en: "Let $P$ be the point of intersection of $AC$ and $BD$",
      },
      givenId: "g-intersect",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$\\angle ABE = 46^{\\circ}$", en: "$\\angle ABE = 46^{\\circ}$" },
      givenId: "g-abe",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$\\angle DBE = 16^{\\circ}$", en: "$\\angle DBE = 16^{\\circ}$" },
      givenId: "g-dbe",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle APD =$", en: "$\\angle APD =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-circle": {
      id: "g-circle",
      caption: { "zh-HK": "圓周上五點 A, B, C, D, E", en: "Five concyclic points A, B, C, D, E" },
      circles: [{ centerId: "O", tone: "primary" }],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
        { id: "E", tone: "primary" },
      ],
    },
    "g-diameters": {
      id: "g-diameters",
      caption: { "zh-HK": "已知雙直徑 AC 與 BE", en: "Given diameters AC and BE" },
      segments: [
        { a: "A", b: "C", tone: "primary" },
        { a: "B", b: "E", tone: "primary" },
      ],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "E", tone: "primary" },
      ],
    },
    "g-intersect": {
      id: "g-intersect",
      caption: { "zh-HK": "AC 與 BD 相交於點 P", en: "AC and BD intersect at P" },
      segments: [
        { a: "A", b: "C", tone: "primary" },
        { a: "B", b: "D", tone: "primary" },
      ],
      points: [{ id: "P", tone: "primary" }],
    },
    "g-abe": {
      id: "g-abe",
      caption: { "zh-HK": "題幹已知 ∠ABE = 46°", en: "Given ∠ABE = 46°" },
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "B", b: "E", tone: "primary" },
      ],
      angles: [
        { vertex: "B", arm1: "A", arm2: "E", tone: "primary", radius: 34, label: "46°" },
      ],
    },
    "g-dbe": {
      id: "g-dbe",
      caption: { "zh-HK": "題幹已知 ∠DBE = 16°", en: "Given ∠DBE = 16°" },
      segments: [
        { a: "B", b: "D", tone: "primary" },
        { a: "B", b: "E", tone: "primary" },
      ],
      angles: [
        { vertex: "B", arm1: "D", arm2: "E", tone: "primary", radius: 56, label: "16°" },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-apd",
    caption: { "zh-HK": "所求目標角 ∠APD", en: "Target angle ∠APD" },
    segments: [
      { a: "A", b: "P", tone: "target" },
      { a: "P", b: "D", tone: "target" },
    ],
    angles: [
      { vertex: "P", arm1: "A", arm2: "D", tone: "target", radius: 26, label: "?" },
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
        "zh-HK": "點 $P$ 在直線 $BD$ 上，所以目標角 $\\angle APD$ 是 $\\triangle APB$ 的外角，拆成先找 $\\angle BAC$ 與 $\\angle ABD$。",
        en: "Since $P$ lies on straight line $BD$, target $\\angle APD$ is an exterior angle of $\\triangle APB$, splitting into $\\angle BAC$ and $\\angle ABD$.",
      },
      formula: {
        "zh-HK": "$\\angle APD = \\angle BAC + \\angle ABD$",
        en: "$\\angle APD = \\angle BAC + \\angle ABD$",
      },
      highlight: {
        id: "h-s1-target",
        caption: { "zh-HK": "鎖定目標角 ∠APD 為 △APB 外角", en: "Target ∠APD as exterior angle of △APB" },
        polygons: [{ points: ["A", "B", "P"], tone: "secondary" }],
        segments: [
          { a: "A", b: "P", tone: "target" },
          { a: "B", b: "D", tone: "target" },
          { a: "A", b: "B", tone: "secondary" },
        ],
        angles: [
          { vertex: "P", arm1: "A", arm2: "D", tone: "target", radius: 26, label: "∠APD" },
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 34, label: "∠BAC" },
          { vertex: "B", arm1: "A", arm2: "D", tone: "secondary", radius: 80, label: "∠ABD", labelOffset: [-10, -8] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "P", arm1: "A", arm2: "D", radius: 26 },
            to: { kind: "angle", vertex: "A", arm1: "B", arm2: "C", radius: 34 },
            tone: "target",
            dashed: true,
            curve: -64,
          },
          {
            from: { kind: "angle", vertex: "P", arm1: "A", arm2: "D", radius: 26 },
            to: { kind: "angle", vertex: "B", arm1: "A", arm2: "D", radius: 80, offset: [-10, -8] },
            tone: "target",
            dashed: true,
            curve: 38,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形外角",
          en: "ext. ∠ of △",
        },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", radius: 34, label: "46°" },
          { vertex: "B", arm1: "D", arm2: "E", tone: "primary", radius: 56, label: "16°" },
        ],
      },
    },
    {
      id: "s2-abd",
      phase: "setup",
      subtitle: {
        "zh-HK": "先看 $\\angle ABD$：頂點 $B$ 已有兩個相鄰已知角 $\\angle ABE$ 與 $\\angle DBE$，合起來便得出整隻 $\\angle ABD$！",
        en: "First check $\\angle ABD$: vertex $B$ already has two adjacent given angles $\\angle ABE$ and $\\angle DBE$ that combine into $\\angle ABD$!",
      },
      formula: {
        "zh-HK": "$\\angle ABD = \\angle ABE + \\angle DBE$",
        en: "$\\angle ABD = \\angle ABE + \\angle DBE$",
      },
      highlight: {
        id: "h-s2-abd",
        caption: { "zh-HK": "頂點 B 相鄰兩已知角組成 ∠ABD", en: "Two adjacent given angles at B form ∠ABD" },
        segments: [
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "E", tone: "primary" },
          { a: "B", b: "D", tone: "primary" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", radius: 34, label: "46°" },
          { vertex: "B", arm1: "D", arm2: "E", tone: "primary", radius: 56, label: "16°" },
          { vertex: "B", arm1: "A", arm2: "D", tone: "secondary", radius: 80, label: "∠ABD", labelOffset: [-10, -8] },
        ],
      },
      callout: {
        custom: { "zh-HK": "相鄰角相加", en: "Sum of adjacent ∠s" },
        tone: "primary",
      },
    },
    {
      id: "s3-find-bac",
      phase: "setup",
      subtitle: {
        "zh-HK": "剩下 $\\angle BAC$！留意題目還有一個關鍵已知未用：$AC$ 與 $BE$ 都是圓的直徑。",
        en: "Only $\\angle BAC$ remains! Notice one key given is still unused: $AC$ and $BE$ are both diameters.",
      },
      formula: {
        "zh-HK": "待求：$\\angle BAC$（已知 $AC$、$BE$ 均為直徑）",
        en: "Need: $\\angle BAC$ (given $AC$ and $BE$ are both diameters)",
      },
      highlight: {
        id: "h-s3-find-bac",
        caption: { "zh-HK": "由雙直徑 AC 與 BE 尋找 ∠BAC", en: "Use diameters AC and BE to find ∠BAC" },
        segments: [
          { a: "A", b: "C", tone: "primary" },
          { a: "B", b: "E", tone: "primary" },
          { a: "A", b: "B", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "target", radius: 34, label: "∠BAC" },
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", radius: 34, label: "46°" },
        ],
      },
      callout: {
        custom: { "zh-HK": "善用雙直徑", en: "Use both diameters" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-q22-diam",
        prompt: {
          "zh-HK": "動動腦：$AC$ 和 $BE$ 都是直徑，怎樣一步把 $\\angle ABE$ 連到 $\\angle BAC$？",
          en: "Think: $AC$ and $BE$ are both diameters — how can we link $\\angle ABE$ straight to $\\angle BAC$?",
        },
        options: [
          {
            id: "opt-parallel",
            label: { "zh-HK": "把 $AC$ 和 $BE$ 當作平行線", en: "Treat $AC$ and $BE$ as parallel lines" },
            correct: false,
            hint: {
              "zh-HK": "$AC$ 與 $BE$ 在圓內相交，並不平行；想想兩條直徑的交點代表甚麼？",
              en: "$AC$ and $BE$ intersect inside the circle, so they are not parallel — what is their intersection?",
            },
          },
          {
            id: "opt-centre",
            label: { "zh-HK": "標出雙直徑的交點作圓心 $O$", en: "Mark the intersection of both diameters as centre $O$" },
            correct: true,
            hint: {
              "zh-HK": "答對！雙直徑必相交於圓心 $O$，於是 $OA = OB$，馬上形成等腰 $\\triangle OAB$！",
              en: "Spot on! Two diameters meet at centre $O$, giving equal radii $OA = OB$ in isosceles $\\triangle OAB$!",
            },
          },
          {
            id: "opt-ab-diam",
            label: { "zh-HK": "把弦 $AB$ 當作圓的直徑", en: "Treat chord $AB$ as a diameter" },
            correct: false,
            hint: {
              "zh-HK": "題目只說 $AC$ 與 $BE$ 是直徑，弦 $AB$ 並未經過圓心。",
              en: "Only $AC$ and $BE$ are given as diameters; chord $AB$ does not pass through the centre.",
            },
          },
        ],
      },
    },
    {
      id: "s4-centre-o",
      phase: "setup",
      subtitle: {
        "zh-HK": "標出雙直徑 $AC$ 與 $BE$ 的交點為圓心 $O$，因此兩條半徑相等：$OA = OB$！",
        en: "Mark the intersection of diameters $AC$ and $BE$ as centre $O$, so the two radii are equal: $OA = OB$!",
      },
      formula: {
        "zh-HK": "$AC, BE \\text{ 交於圓心 } O \\Longrightarrow OA = OB$",
        en: "$AC \\text{ and } BE \\text{ intersect at centre } O \\Longrightarrow OA = OB$",
      },
      unlockAuxOps: [
        { op: "addLabel", pointId: "O", text: "O", ox: -12, oy: -11 },
      ],
      highlight: {
        id: "h-s4-centre-o",
        caption: { "zh-HK": "雙直徑交於圓心 O，得半徑 OA = OB", en: "Diameters meet at centre O, giving radii OA = OB" },
        segments: [
          { a: "A", b: "C", tone: "primary" },
          { a: "B", b: "E", tone: "primary" },
          { a: "O", b: "A", tone: "auxiliary", tickCount: 1 },
          { a: "O", b: "B", tone: "auxiliary", tickCount: 1 },
        ],
        points: [
          { id: "O", tone: "auxiliary" },
        ],
      },
      callout: {
        theorem: {
          zh: "同圓半徑相等",
          en: "radii",
        },
        tone: "auxiliary",
      },
      persistOverlay: {
        points: [
          { id: "O", tone: "auxiliary" },
        ],
        segments: [
          { a: "O", b: "A", tone: "auxiliary", strokeHidden: true, tickCount: 1 },
          { a: "O", b: "B", tone: "auxiliary", strokeHidden: true, tickCount: 1 },
        ],
      },
    },
    {
      id: "s5-isos-oab",
      phase: "setup",
      subtitle: {
        "zh-HK": "在等腰 $\\triangle OAB$ 中，$OA = OB$ 使兩底角相等：$\\angle BAC = \\angle ABE$。兩路全通，進下半場順推！",
        en: "In isosceles $\\triangle OAB$, $OA = OB$ gives equal base angles $\\angle BAC = \\angle ABE$. Both routes hit the givens — ready to solve!",
      },
      formula: {
        "zh-HK": "$\\angle BAC = \\angle OAB \\Longleftarrow \\angle OBA = \\angle ABE$",
        en: "$\\angle BAC = \\angle OAB \\Longleftarrow \\angle OBA = \\angle ABE$",
      },
      highlight: {
        id: "h-s5-isos-oab",
        caption: { "zh-HK": "等腰 △OAB 底角 ∠BAC = ∠ABE", en: "Base angles of isosceles △OAB: ∠BAC = ∠ABE" },
        polygons: [{ points: ["O", "A", "B"], tone: "secondary" }],
        segments: [
          { a: "O", b: "A", tone: "secondary", tickCount: 1 },
          { a: "O", b: "B", tone: "secondary", tickCount: 1 },
          { a: "A", b: "B", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 34, doubleArc: true, label: "∠BAC" },
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", radius: 34, doubleArc: true, label: "46°" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "B", arm2: "C", radius: 34 },
            to: { kind: "angle", vertex: "B", arm1: "A", arm2: "E", radius: 34 },
            tone: "secondary",
            dashed: true,
            curve: 26,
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
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-bac",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：在等腰 $\\triangle OAB$（$OA = OB$）中，由等腰三角形底角把 $46^{\\circ}$ 搬去 $\\angle BAC$。",
        en: "Step 1: In isosceles $\\triangle OAB$ ($OA = OB$), equal base angles carry $46^{\\circ}$ to $\\angle BAC$.",
      },
      formula: {
        "zh-HK": "$\\angle BAC = \\angle OAB = \\angle OBA = \\angle ABE = 46^{\\circ}$",
        en: "$\\angle BAC = \\angle OAB = \\angle OBA = \\angle ABE = 46^{\\circ}$",
      },
      highlight: {
        id: "h-f1-bac",
        caption: { "zh-HK": "等腰 △OAB 底角傳遞 46° 至 ∠BAC", en: "Base angles of △OAB transfer 46° to ∠BAC" },
        polygons: [{ points: ["O", "A", "B"], tone: "derived" }],
        segments: [
          { a: "O", b: "A", tone: "derived", tickCount: 1 },
          { a: "O", b: "B", tone: "derived", tickCount: 1 },
          { a: "A", b: "B", tone: "derived" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", radius: 34, doubleArc: true, label: "46°" },
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 34, doubleArc: true, label: "46°" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "A", arm2: "E", radius: 34 },
            to: { kind: "angle", vertex: "A", arm1: "B", arm2: "C", radius: 34 },
            tone: "derived",
            curve: -26,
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
      persistOverlay: {
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 34, doubleArc: true, label: "46°" },
        ],
      },
    },
    {
      id: "f2-abd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：在頂點 $B$ 把相鄰的 $\\angle ABE$ 與 $\\angle DBE$ 相加，算出整隻大角 $\\angle ABD$。",
        en: "Step 2: At vertex $B$, add adjacent angles $\\angle ABE$ and $\\angle DBE$ to obtain the whole angle $\\angle ABD$.",
      },
      formula: {
        "zh-HK": "$\\angle ABD = \\angle ABE + \\angle DBE = 46^{\\circ} + 16^{\\circ} = 62^{\\circ}$",
        en: "$\\angle ABD = \\angle ABE + \\angle DBE = 46^{\\circ} + 16^{\\circ} = 62^{\\circ}$",
      },
      highlight: {
        id: "h-f2-abd",
        caption: { "zh-HK": "頂點 B 合角得 ∠ABD = 62°", en: "Sum at vertex B gives ∠ABD = 62°" },
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "E", tone: "primary" },
          { a: "B", b: "D", tone: "derived" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", radius: 34, label: "46°" },
          { vertex: "B", arm1: "D", arm2: "E", tone: "primary", radius: 56, label: "16°" },
          { vertex: "B", arm1: "A", arm2: "D", tone: "derived", radius: 80, label: "62°" },
        ],
      },
      callout: {
        custom: { "zh-HK": "相鄰角相加", en: "Sum of adjacent ∠s" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "B", arm1: "A", arm2: "D", tone: "derived", radius: 80, label: "62°" },
        ],
      },
    },
    {
      id: "f3-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在 $\\triangle APB$ 中，由三角形外角等於兩內對角之和，得出 $\\angle APD$！（選 B）",
        en: "Step 3: In $\\triangle APB$, the exterior angle equals the sum of the two interior opposite angles, giving $\\angle APD$! (Ans: B)",
      },
      formula: {
        "zh-HK": "$\\angle APD = \\angle BAC + \\angle ABD = 46^{\\circ} + 62^{\\circ} = 108^{\\circ}$",
        en: "$\\angle APD = \\angle BAC + \\angle ABD = 46^{\\circ} + 62^{\\circ} = 108^{\\circ}$",
      },
      highlight: {
        id: "h-f3-final",
        caption: { "zh-HK": "△APB 外角算出 ∠APD = 108°", en: "Exterior angle of △APB gives ∠APD = 108°" },
        polygons: [{ points: ["A", "B", "P"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "A", b: "P", tone: "target" },
          { a: "B", b: "D", tone: "target" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 34, label: "46°" },
          { vertex: "B", arm1: "A", arm2: "D", tone: "derived", radius: 80, label: "62°" },
          { vertex: "P", arm1: "A", arm2: "D", tone: "target", radius: 26, label: "108°" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "B", arm2: "C", radius: 34 },
            to: { kind: "angle", vertex: "P", arm1: "A", arm2: "D", radius: 26 },
            tone: "derived",
            curve: 64,
          },
          {
            from: { kind: "angle", vertex: "B", arm1: "A", arm2: "D", radius: 80 },
            to: { kind: "angle", vertex: "P", arm1: "A", arm2: "D", radius: 26 },
            tone: "derived",
            curve: -38,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形外角",
          en: "ext. ∠ of △",
        },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "E" },
        { kind: "angle", vertex: "B", arm1: "D", arm2: "E" },
      ],
      persistOverlay: {
        angles: [
          { vertex: "P", arm1: "A", arm2: "D", tone: "target", radius: 26, label: "108°" },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "圓心半徑", en: "Centre & Radii" },
      text: {
        "zh-HK": "兩條直徑 $AC$ 與 $BE$ 必相交於圓心 $O$，由同圓半徑 $OA = OB$ 得等腰 $\\triangle OAB$，把 $46^{\\circ}$ 搬至 $\\angle BAC$",
        en: "Diameters $AC$ and $BE$ meet at centre $O$, giving equal radii $OA = OB$ in isosceles $\\triangle OAB$ to transfer $46^{\\circ}$ to $\\angle BAC$",
      },
    },
    {
      badge: { zh: "外角收尾", en: "Exterior Angle" },
      text: {
        "zh-HK": "目標角 $\\angle APD$ 是 $\\triangle APB$ 的外角，等於 $\\angle BAC + \\angle ABD$",
        en: "Target $\\angle APD$ is the exterior angle of $\\triangle APB$, equal to $\\angle BAC + \\angle ABD$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓形見「雙直徑相交」：交點必是圓心 $O$，先抓雙半徑等腰 $\\triangle OAB$ 搬角，再用 $\\triangle APB$ 外角一次收尾，全程零輔助弦、零未知數！",
    en: "When two diameters intersect inside a circle, their intersection is centre $O$ — use equal radii in isosceles $\\triangle OAB$ to transfer the angle, then finish directly with the exterior angle of $\\triangle APB$.",
  },
};
