import type { LabPrototype } from "../types.ts";

export const Q_2020_P2_Q39: LabPrototype = {
  id: "dse-2020-p2-q39",
  questionId: "dse-2020-p2-q39",
  wave: 9,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2020 P2 Q39 · 圓形求角 · 兩圓公切線",
    en: "2020 P2 Q39 · Circle Angles · Common Tangent",
  },
  topicTag: {
    "zh-HK": "cp-11 圓的基本性質",
    en: "cp-11 Basic Properties of Circles",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$ABC$ 及 $CDE$ 是兩個圓", en: "$ABC$ and $CDE$ are circles" },
      givenId: "g-circles",
    },
    {
      text: { "zh-HK": "，且 ", en: " such that " },
    },
    {
      text: { "zh-HK": "$ADC$ 是一條直線", en: "$ADC$ is a straight line" },
      givenId: "g-adc",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$PQ$ 是該兩圓在 $C$ 的公切線",
        en: "$PQ$ is the common tangent to the two circles at $C$",
      },
      givenId: "g-pq",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$AB$ 是圓 $CDE$ 在 $E$ 的切線",
        en: "$AB$ is the tangent to the circle $CDE$ at $E$",
      },
      givenId: "g-ab",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$\\angle ADE = 100^{\\circ}$", en: "$\\angle ADE = 100^{\\circ}$" },
      givenId: "g-ade",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$\\angle BCQ = 35^{\\circ}$", en: "$\\angle BCQ = 35^{\\circ}$" },
      givenId: "g-bcq",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle ABC =$", en: "$\\angle ABC =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-circles": {
      id: "g-circles",
      caption: {
        "zh-HK": "大圓 ABC 與小圓 CDE 內切於 C",
        en: "Big circle ABC and small circle CDE touch internally at C",
      },
      circles: [
        { centerId: "O1", tone: "primary" },
        { centerId: "O2", tone: "secondary" },
      ],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "secondary" },
        { id: "E", tone: "secondary" },
      ],
    },
    "g-adc": {
      id: "g-adc",
      caption: {
        "zh-HK": "ADC 是一條直線",
        en: "ADC is a straight line",
      },
      segments: [{ a: "A", b: "C", tone: "primary" }],
      points: [
        { id: "A", tone: "primary" },
        { id: "D", tone: "primary" },
        { id: "C", tone: "primary" },
      ],
    },
    "g-pq": {
      id: "g-pq",
      caption: {
        "zh-HK": "PQ 是兩圓在 C 的公切線",
        en: "PQ is the common tangent to both circles at C",
      },
      circles: [
        { centerId: "O1", tone: "primary" },
        { centerId: "O2", tone: "secondary" },
      ],
      segments: [
        {
          a: "P",
          b: "Q",
          tone: "primary",
          label: { "zh-HK": "公切線", en: "Common tangent" },
          labelOffset: [-110, 18],
        },
      ],
      points: [{ id: "C", tone: "primary" }],
    },
    "g-ab": {
      id: "g-ab",
      caption: {
        "zh-HK": "AB 切小圓 CDE 於 E",
        en: "AB is tangent to small circle CDE at E",
      },
      circles: [{ centerId: "O2", tone: "secondary" }],
      segments: [
        {
          a: "A",
          b: "B",
          tone: "primary",
          label: { "zh-HK": "切線", en: "Tangent" },
          labelOffset: [95, -6],
        },
      ],
      points: [{ id: "E", tone: "primary" }],
    },
    "g-ade": {
      id: "g-ade",
      caption: {
        "zh-HK": "題幹已知 ∠ADE = 100°",
        en: "Given ∠ADE = 100°",
      },
      segments: [
        { a: "A", b: "D", tone: "primary" },
        { a: "D", b: "E", tone: "primary" },
      ],
      angles: [
        {
          vertex: "D",
          arm1: "A",
          arm2: "E",
          tone: "primary",
          radius: 22,
          label: "100°",
          labelOffset: [4, 0],
        },
      ],
    },
    "g-bcq": {
      id: "g-bcq",
      caption: {
        "zh-HK": "題幹已知 ∠BCQ = 35°",
        en: "Given ∠BCQ = 35°",
      },
      segments: [
        { a: "B", b: "C", tone: "primary" },
        { a: "C", b: "Q", tone: "primary" },
      ],
      angles: [
        {
          vertex: "C",
          arm1: "B",
          arm2: "Q",
          tone: "primary",
          radius: 42,
          label: "35°",
          labelOffset: [6, -2],
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-abc",
    caption: { "zh-HK": "所求目標角 ∠ABC", en: "Target angle ∠ABC" },
    segments: [
      { a: "B", b: "A", tone: "target" },
      { a: "B", b: "C", tone: "target" },
    ],
    angles: [
      {
        vertex: "B",
        arm1: "A",
        arm2: "C",
        tone: "target",
        radius: 34,
        label: "?",
        labelOffset: [-4, 2],
      },
    ],
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求角", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (zero `derived` tone, zero computed numbers!) ─
    {
      id: "s1-target",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "目標角 $\\angle ABC$ 位於大圓 $ABC$；兩圓在 $C$ 共用切線 $PQ$，先看切線 $CP$ 與弦 $AC$ 夾出的 $\\angle ACP$，它正好等於 $\\angle ABC$！",
        en: "Target $\\angle ABC$ lies on big circle $ABC$; both circles share tangent $PQ$ at $C$, so tangent $CP$ and chord $AC$ give $\\angle ACP = \\angle ABC$!",
      },
      formula: {
        "zh-HK": "目標：$\\angle ABC \\Longleftarrow \\angle ACP$（大圓 $ABC$，公切線 $CP$ 與弦 $AC$）",
        en: "Goal: $\\angle ABC \\Longleftarrow \\angle ACP$ (big circle $ABC$, tangent $CP$ & chord $AC$)",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "大圓 ABC 中，交錯弓形的圓周角得 ∠ABC = ∠ACP",
          en: "On big circle ABC, alternate segment gives ∠ABC = ∠ACP",
        },
        circles: [{ centerId: "O1", tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "target" },
          { a: "B", b: "C", tone: "target" },
          { a: "A", b: "C", tone: "secondary" },
          { a: "C", b: "P", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "∠ABC",
            labelOffset: [-4, 2],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "P",
            tone: "secondary",
            radius: 38,
            label: "∠ACP",
            labelOffset: [-6, -2],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "A", arm2: "C", radius: 34, offset: [-14, 14] },
            to: { kind: "angle", vertex: "C", arm1: "A", arm2: "P", radius: 38, offset: [8, -14] },
            tone: "target",
            dashed: true,
            curve: -48,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "交錯弓形的圓周角",
          en: "∠ in alt. segment",
        },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "primary",
            radius: 22,
            label: "100°",
            labelOffset: [4, 0],
          },
          {
            vertex: "C",
            arm1: "B",
            arm2: "Q",
            tone: "primary",
            radius: 42,
            label: "35°",
            labelOffset: [6, -2],
          },
        ],
      },
    },
    {
      id: "s2-bridge-small",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "因為 $ADC$ 是直線，$\\angle ACP$ 其實就是小圓 $CDE$ 切線 $CP$ 與弦 $CD$ 夾出的 $\\angle DCP$！",
        en: "Since $ADC$ is a straight line, $\\angle ACP$ is also $\\angle DCP$ between small circle $CDE$'s tangent $CP$ and chord $CD$!",
      },
      formula: {
        "zh-HK": "$\\angle ABC = \\angle ACP = \\angle DCP$（怎樣把 $\\angle DCP$ 送進小圓 $CDE$ 內？）",
        en: "$\\angle ABC = \\angle ACP = \\angle DCP$ (how do we carry $\\angle DCP$ inside small circle $CDE$?)",
      },
      highlight: {
        id: "h-s2-bridge-small",
        caption: {
          "zh-HK": "切換至小圓 CDE：切線 CP 與弦 CD 夾出 ∠DCP",
          en: "Switch to small circle CDE: tangent CP and chord CD form ∠DCP",
        },
        circles: [{ centerId: "O2", tone: "secondary" }],
        segments: [
          { a: "C", b: "D", tone: "secondary" },
          { a: "C", b: "P", tone: "secondary" },
          { a: "D", b: "E", tone: "primary" },
        ],
        points: [
          { id: "C", tone: "secondary" },
          { id: "D", tone: "secondary" },
          { id: "E", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "D",
            arm2: "P",
            tone: "secondary",
            radius: 38,
            label: "∠DCP",
            labelOffset: [-6, -2],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "切換至小圓 CDE", en: "Switch to small circle CDE" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-q39-aux",
        prompt: {
          "zh-HK":
            "動動腦：要在小圓 $CDE$ 內把切線旁的 $\\angle DCP$ 接進圓周角並圍成三角形，應連哪條線？",
          en: "Think: which line connects $\\angle DCP$ to an inscribed angle and closes a triangle inside circle $CDE$?",
        },
        options: [
          {
            id: "opt-bd",
            label: { "zh-HK": "連接 $BD$", en: "Join $BD$" },
            correct: false,
            hint: {
              "zh-HK": "點 $B$ 在小圓 $CDE$ 之外，連 $BD$ 無法在小圓內圍出對著弦 $CD$ 的圓周角。",
              en: "$B$ lies outside small circle $CDE$, so $BD$ cannot form an inscribed angle on chord $CD$.",
            },
          },
          {
            id: "opt-eq",
            label: { "zh-HK": "連接 $EQ$", en: "Join $EQ$" },
            correct: false,
            hint: {
              "zh-HK": "點 $Q$ 在圓外切線上，連 $EQ$ 不能連起小圓上的三點 $C, D, E$。",
              en: "$Q$ lies outside on the tangent, so $EQ$ cannot connect the three points $C, D, E$ on the small circle.",
            },
          },
          {
            id: "opt-ce",
            label: { "zh-HK": "連接 $CE$", en: "Join $CE$" },
            correct: true,
            hint: {
              "zh-HK": "答對！連接 $CE$ 即可圍出小圓內接 $\\triangle CDE$，把 $\\angle DCP$ 直接送進 $\\angle CED$！",
              en: "Spot on! Joining $CE$ closes inscribed $\\triangle CDE$, carrying $\\angle DCP$ straight into $\\angle CED$!",
            },
          },
        ],
      },
    },
    {
      id: "s3-aux-ce",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "畫出輔助弦 $CE$，在小圓 $CDE$ 內由交錯弓形的圓周角得 $\\angle DCP = \\angle CED$，目標角成功搬進 $\\triangle CDE$！",
        en: "Draw auxiliary chord $CE$: on small circle $CDE$, $\\angle DCP = \\angle CED$ moves the target straight into $\\triangle CDE$!",
      },
      formula: {
        "zh-HK": "作輔助弦 $CE$，$\\angle ABC = \\angle DCP \\Longleftarrow \\angle CED$",
        en: "Construct aux chord $CE$: $\\angle ABC = \\angle DCP \\Longleftarrow \\angle CED$",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "C", b: "E", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s3-aux-ce",
        caption: {
          "zh-HK": "作輔助弦 CE，小圓交錯弓形的圓周角得 ∠DCP = ∠CED",
          en: "Draw aux chord CE; alternate segment on small circle gives ∠DCP = ∠CED",
        },
        circles: [{ centerId: "O2", tone: "secondary" }],
        segments: [
          { a: "C", b: "P", tone: "secondary" },
          { a: "C", b: "D", tone: "secondary" },
          { a: "D", b: "E", tone: "secondary" },
          {
            a: "C",
            b: "E",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 CE", en: "Join CE" },
            labelOffset: [28, 0],
          },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "D",
            arm2: "P",
            tone: "secondary",
            radius: 38,
            label: "∠DCP",
            labelOffset: [-6, -2],
          },
          {
            vertex: "E",
            arm1: "C",
            arm2: "D",
            tone: "target",
            radius: 38,
            label: "∠CED",
            labelOffset: [4, 6],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "D", arm2: "P", radius: 38, offset: [6, -14] },
            to: { kind: "angle", vertex: "E", arm1: "C", arm2: "D", radius: 38, offset: [-8, 16] },
            tone: "secondary",
            dashed: true,
            curve: 22,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "交錯弓形的圓周角",
          en: "∠ in alt. segment",
        },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [{ a: "C", b: "E", tone: "auxiliary", dashed: true }],
      },
    },
    {
      id: "s4-plan-cde",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "要在 $\\triangle CDE$ 求 $\\angle CED$，除了直線鄰角 $\\angle CDE$，還需 $\\angle DCE$；藉切線 $AE$ 與弦 $DE$，它正好等於 $\\angle AED$！",
        en: "To find $\\angle CED$ in $\\triangle CDE$, besides straight-line neighbour $\\angle CDE$, we need $\\angle DCE$ — tangent $AE$ and chord $DE$ match it to $\\angle AED$!",
      },
      formula: {
        "zh-HK": "$\\triangle CDE$ 中 $\\angle DCE \\Longleftarrow \\angle AED$（小圓切線 $AE$ 與弦 $DE$）",
        en: "In $\\triangle CDE$, $\\angle DCE \\Longleftarrow \\angle AED$ (small circle tangent $AE$ & chord $DE$)",
      },
      highlight: {
        id: "h-s4-plan-cde",
        caption: {
          "zh-HK": "小圓切線 AE 與弦 DE 夾出 ∠AED = ∠DCE",
          en: "Small circle tangent AE and chord DE give ∠AED = ∠DCE",
        },
        circles: [{ centerId: "O2", tone: "secondary" }],
        segments: [
          { a: "A", b: "E", tone: "secondary" },
          { a: "D", b: "E", tone: "secondary" },
          { a: "C", b: "D", tone: "secondary" },
          { a: "C", b: "E", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "D",
            arm2: "E",
            tone: "secondary",
            radius: 58,
            label: "∠DCE",
            labelOffset: [-2, -4],
          },
          {
            vertex: "E",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            radius: 34,
            label: "∠AED",
            labelOffset: [-2, -2],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "D", arm2: "E", radius: 58, offset: [-8, -14] },
            to: { kind: "angle", vertex: "E", arm1: "A", arm2: "D", radius: 34, offset: [-4, 16] },
            tone: "secondary",
            dashed: true,
            curve: -38,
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
    },
    {
      id: "s5-plan-ade",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "最後看 $\\triangle ADE$：已有 $\\angle ADE = 100^{\\circ}$，而 $\\angle DAE$（即 $\\angle BAC$）在大圓上正好等於已知的 $\\angle BCQ = 35^{\\circ}$，路線全通！",
        en: "Finally in $\\triangle ADE$: $\\angle ADE = 100^{\\circ}$ is given, and $\\angle DAE$ (i.e. $\\angle BAC$) on big circle $ABC$ equals given $\\angle BCQ = 35^{\\circ}$ — route closed!",
      },
      formula: {
        "zh-HK": "$\\angle DAE = \\angle BAC = \\angle BCQ = 35^{\\circ} \\Longrightarrow$ 進下半場順推！",
        en: "$\\angle DAE = \\angle BAC = \\angle BCQ = 35^{\\circ} \\Longrightarrow$ ready to solve forward!",
      },
      highlight: {
        id: "h-s5-plan-ade",
        caption: {
          "zh-HK": "大圓交錯弓形的圓周角連通 ∠BAC = 35° 與 △ADE",
          en: "Alternate segment on big circle links ∠BAC = 35° into △ADE",
        },
        circles: [{ centerId: "O1", tone: "primary" }],
        polygons: [{ points: ["A", "D", "E"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "C", tone: "primary" },
          { a: "A", b: "C", tone: "primary" },
          { a: "C", b: "Q", tone: "primary" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "primary",
            radius: 22,
            label: "100°",
            labelOffset: [4, 0],
          },
          {
            vertex: "C",
            arm1: "B",
            arm2: "Q",
            tone: "primary",
            radius: 42,
            label: "35°",
            labelOffset: [6, -2],
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "secondary",
            radius: 24,
            label: "∠BAC",
            labelOffset: [-2, -2],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "B", arm2: "C", radius: 24, offset: [16, 8] },
            to: { kind: "angle", vertex: "C", arm1: "B", arm2: "Q", radius: 42, offset: [-8, -16] },
            tone: "primary",
            dashed: true,
            curve: -44,
          },
        ],
      },
      callout: {
        custom: {
          "zh-HK": "路線全通：由 35° 與 100° 順推",
          en: "Route closed: solve from 35° & 100°",
        },
        tone: "primary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple arrows!) ─
    {
      id: "f1-bac",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 1 步：在大圓 $ABC$ 中，公切線 $CQ$ 與弦 $BC$ 夾出 $35^{\\circ}$，由交錯弓形的圓周角得 $\\angle BAC = 35^{\\circ}$。",
        en: "Step 1: On big circle $ABC$, tangent $CQ$ and chord $BC$ form $35^{\\circ}$, so the alternate segment gives $\\angle BAC = 35^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle BAC = \\angle BCQ = 35^{\\circ}$",
        en: "$\\angle BAC = \\angle BCQ = 35^{\\circ}$",
      },
      highlight: {
        id: "h-f1-bac",
        caption: {
          "zh-HK": "大圓交錯弓形的圓周角得 ∠BAC = 35°",
          en: "Alternate segment on big circle gives ∠BAC = 35°",
        },
        circles: [{ centerId: "O1", tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "C", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
          { a: "C", b: "Q", tone: "derived" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "B",
            arm2: "Q",
            tone: "primary",
            radius: 42,
            label: "35°",
            labelOffset: [6, -2],
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 24,
            label: "35°",
            labelOffset: [-2, -2],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "B", arm2: "Q", radius: 42, offset: [-8, -16] },
            to: { kind: "angle", vertex: "A", arm1: "B", arm2: "C", radius: 24, offset: [16, 8] },
            tone: "derived",
            curve: 44,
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
      persistOverlay: {
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 24,
            label: "35°",
            labelOffset: [-2, -2],
          },
        ],
      },
    },
    {
      id: "f2-aed",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 2 步：在 $\\triangle ADE$ 中，已知 $\\angle ADE = 100^{\\circ}$ 及 $\\angle DAE = 35^{\\circ}$，由三角形內角和得 $\\angle AED = 45^{\\circ}$。",
        en: "Step 2: In $\\triangle ADE$, with $\\angle ADE = 100^{\\circ}$ and $\\angle DAE = 35^{\\circ}$, the angle sum gives $\\angle AED = 45^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle AED = 180^{\\circ} - 100^{\\circ} - 35^{\\circ} = 45^{\\circ}$",
        en: "$\\angle AED = 180^{\\circ} - 100^{\\circ} - 35^{\\circ} = 45^{\\circ}$",
      },
      highlight: {
        id: "h-f2-aed",
        caption: {
          "zh-HK": "△ADE 內角和得 ∠AED = 45°",
          en: "Angle sum of △ADE gives ∠AED = 45°",
        },
        polygons: [{ points: ["A", "D", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "D", tone: "derived" },
          { a: "D", b: "E", tone: "derived" },
          { a: "A", b: "E", tone: "derived" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "primary",
            radius: 22,
            label: "100°",
            labelOffset: [4, 0],
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "secondary",
            radius: 24,
            label: "35°",
            labelOffset: [-2, -2],
          },
          {
            vertex: "E",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 34,
            label: "45°",
            labelOffset: [-2, -2],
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
            vertex: "E",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 34,
            label: "45°",
            labelOffset: [-2, -2],
          },
        ],
      },
    },
    {
      id: "f3-dce",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 3 步：在小圓 $CDE$ 中，切線 $AE$ 與弦 $DE$ 夾出 $45^{\\circ}$，由交錯弓形的圓周角把 $45^{\\circ}$ 搬去 $\\angle DCE$。",
        en: "Step 3: On small circle $CDE$, tangent $AE$ and chord $DE$ form $45^{\\circ}$, so the alternate segment carries $45^{\\circ}$ into $\\angle DCE$.",
      },
      formula: {
        "zh-HK": "$\\angle DCE = \\angle AED = 45^{\\circ}$",
        en: "$\\angle DCE = \\angle AED = 45^{\\circ}$",
      },
      highlight: {
        id: "h-f3-dce",
        caption: {
          "zh-HK": "小圓交錯弓形的圓周角得 ∠DCE = 45°",
          en: "Alternate segment on small circle gives ∠DCE = 45°",
        },
        circles: [{ centerId: "O2", tone: "derived" }],
        segments: [
          { a: "A", b: "E", tone: "derived" },
          { a: "D", b: "E", tone: "derived" },
          { a: "C", b: "D", tone: "derived" },
          { a: "C", b: "E", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            radius: 34,
            label: "45°",
            labelOffset: [-2, -2],
          },
          {
            vertex: "C",
            arm1: "D",
            arm2: "E",
            tone: "derived",
            radius: 58,
            label: "45°",
            labelOffset: [-2, -4],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "E", arm1: "A", arm2: "D", radius: 34, offset: [-4, 16] },
            to: { kind: "angle", vertex: "C", arm1: "D", arm2: "E", radius: 58, offset: [-8, -14] },
            tone: "derived",
            curve: 38,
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
      persistOverlay: {
        angles: [
          {
            vertex: "C",
            arm1: "D",
            arm2: "E",
            tone: "derived",
            radius: 58,
            label: "45°",
            labelOffset: [-2, -4],
          },
        ],
      },
    },
    {
      id: "f4-cde",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 4 步：因為 $ADC$ 是直線，由直線上的鄰角算出 $\\triangle CDE$ 的內角 $\\angle CDE = 80^{\\circ}$。",
        en: "Step 4: Since $ADC$ is a straight line, adjacent angles on a straight line give $\\angle CDE = 80^{\\circ}$ inside $\\triangle CDE$.",
      },
      formula: {
        "zh-HK": "$\\angle CDE = 180^{\\circ} - 100^{\\circ} = 80^{\\circ}$",
        en: "$\\angle CDE = 180^{\\circ} - 100^{\\circ} = 80^{\\circ}$",
      },
      highlight: {
        id: "h-f4-cde",
        caption: {
          "zh-HK": "直線上的鄰角得 ∠CDE = 80°",
          en: "Adjacent angles on straight line give ∠CDE = 80°",
        },
        segments: [
          { a: "A", b: "C", tone: "derived" },
          { a: "D", b: "E", tone: "derived" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "primary",
            radius: 22,
            label: "100°",
            labelOffset: [4, 0],
          },
          {
            vertex: "D",
            arm1: "C",
            arm2: "E",
            tone: "derived",
            radius: 28,
            label: "80°",
            labelOffset: [2, 2],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "A", arm2: "E", radius: 22, offset: [12, 4] },
            to: { kind: "angle", vertex: "D", arm1: "C", arm2: "E", radius: 28, offset: [14, -8] },
            tone: "derived",
            curve: -28,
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
            vertex: "D",
            arm1: "C",
            arm2: "E",
            tone: "derived",
            radius: 28,
            label: "80°",
            labelOffset: [2, 2],
          },
        ],
      },
    },
    {
      id: "f5-ced",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 5 步：在 $\\triangle CDE$ 內用三角形內角和，算出 $\\angle CED = 55^{\\circ}$！",
        en: "Step 5: Apply the angle sum of $\\triangle CDE$ to find $\\angle CED = 55^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle CED = 180^{\\circ} - 80^{\\circ} - 45^{\\circ} = 55^{\\circ}$",
        en: "$\\angle CED = 180^{\\circ} - 80^{\\circ} - 45^{\\circ} = 55^{\\circ}$",
      },
      highlight: {
        id: "h-f5-ced",
        caption: {
          "zh-HK": "△CDE 內角和得 ∠CED = 55°",
          en: "Angle sum of △CDE gives ∠CED = 55°",
        },
        polygons: [{ points: ["C", "D", "E"], tone: "derived" }],
        segments: [
          { a: "C", b: "D", tone: "derived" },
          { a: "D", b: "E", tone: "derived" },
          { a: "C", b: "E", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "C",
            arm2: "E",
            tone: "secondary",
            radius: 28,
            label: "80°",
            labelOffset: [2, 2],
          },
          {
            vertex: "C",
            arm1: "D",
            arm2: "E",
            tone: "secondary",
            radius: 58,
            label: "45°",
            labelOffset: [-2, -4],
          },
          {
            vertex: "E",
            arm1: "C",
            arm2: "D",
            tone: "derived",
            radius: 38,
            label: "55°",
            labelOffset: [4, 6],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "D", arm1: "A", arm2: "E" },
        { kind: "angle", vertex: "A", arm1: "B", arm2: "C" },
        { kind: "angle", vertex: "E", arm1: "A", arm2: "D" },
      ],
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
            arm1: "C",
            arm2: "D",
            tone: "derived",
            radius: 38,
            label: "55°",
            labelOffset: [4, 6],
          },
        ],
      },
    },
    {
      id: "f6-dcp",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 6 步：在小圓 $CDE$ 中，由交錯弓形的圓周角把 $55^{\\circ}$ 從 $\\angle CED$ 搬去公切線旁的 $\\angle DCP$！",
        en: "Step 6: On small circle $CDE$, the alternate segment transfers $55^{\\circ}$ from $\\angle CED$ to $\\angle DCP$ along common tangent $PQ$!",
      },
      formula: {
        "zh-HK": "$\\angle DCP = \\angle CED = 55^{\\circ}$",
        en: "$\\angle DCP = \\angle CED = 55^{\\circ}$",
      },
      highlight: {
        id: "h-f6-dcp",
        caption: {
          "zh-HK": "小圓交錯弓形的圓周角得 ∠DCP = 55°",
          en: "Alternate segment on small circle gives ∠DCP = 55°",
        },
        circles: [{ centerId: "O2", tone: "derived" }],
        segments: [
          { a: "C", b: "P", tone: "derived" },
          { a: "C", b: "D", tone: "derived" },
          { a: "D", b: "E", tone: "derived" },
          { a: "C", b: "E", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "C",
            arm2: "D",
            tone: "secondary",
            radius: 38,
            label: "55°",
            labelOffset: [4, 6],
          },
          {
            vertex: "C",
            arm1: "D",
            arm2: "P",
            tone: "derived",
            radius: 38,
            label: "55°",
            labelOffset: [-6, -2],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "E", arm1: "C", arm2: "D", radius: 38, offset: [-8, 16] },
            to: { kind: "angle", vertex: "C", arm1: "D", arm2: "P", radius: 38, offset: [6, -14] },
            tone: "derived",
            curve: -22,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "D", arm1: "A", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "B", arm2: "Q" },
        { kind: "angle", vertex: "A", arm1: "B", arm2: "C" },
        { kind: "angle", vertex: "E", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "C", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "D", arm1: "C", arm2: "E" },
      ],
      callout: {
        theorem: {
          zh: "交錯弓形的圓周角",
          en: "∠ in alt. segment",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "C",
            arm1: "D",
            arm2: "P",
            tone: "derived",
            radius: 38,
            label: "55°",
            labelOffset: [-6, -2],
          },
        ],
      },
    },
    {
      id: "f7-final",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 7 步：因 $ADC$ 是直線，$\\angle ACP = \\angle DCP = 55^{\\circ}$；在大圓 $ABC$ 再用交錯弓形的圓周角，即得 $\\angle ABC = 55^{\\circ}$！（選 A）",
        en: "Step 7: Since $ADC$ is straight, $\\angle ACP = \\angle DCP = 55^{\\circ}$; one more alternate segment step on big circle $ABC$ gives $\\angle ABC = 55^{\\circ}$! (Ans: A)",
      },
      formula: {
        "zh-HK": "$\\angle ABC = \\angle ACP = 55^{\\circ}$",
        en: "$\\angle ABC = \\angle ACP = 55^{\\circ}$",
      },
      highlight: {
        id: "h-f7-final",
        caption: {
          "zh-HK": "大圓交錯弓形的圓周角得出最終答案 ∠ABC = 55°",
          en: "Alternate segment on big circle gives final answer ∠ABC = 55°",
        },
        circles: [{ centerId: "O1", tone: "target" }],
        segments: [
          { a: "C", b: "P", tone: "secondary" },
          { a: "A", b: "C", tone: "target" },
          { a: "A", b: "B", tone: "target" },
          { a: "B", b: "C", tone: "target" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "P",
            tone: "secondary",
            radius: 38,
            label: "55°",
            labelOffset: [-6, -2],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "55°",
            labelOffset: [-4, 2],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "A", arm2: "P", radius: 38, offset: [8, -14] },
            to: { kind: "angle", vertex: "B", arm1: "A", arm2: "C", radius: 34, offset: [-14, 14] },
            tone: "target",
            curve: 48,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "D", arm1: "A", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "B", arm2: "Q" },
        { kind: "angle", vertex: "A", arm1: "B", arm2: "C" },
        { kind: "angle", vertex: "E", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "C", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "D", arm1: "C", arm2: "E" },
        { kind: "angle", vertex: "E", arm1: "C", arm2: "D" },
        { kind: "angle", vertex: "C", arm1: "D", arm2: "P" },
      ],
      callout: {
        theorem: {
          zh: "交錯弓形的圓周角",
          en: "∠ in alt. segment",
        },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "55°",
            labelOffset: [-4, 2],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "公切線過渡", en: "Common Tangent" },
      text: {
        "zh-HK":
          "藉公切線 $PQ$ 與直線 $ADC$，連輔助弦 $CE$ 後把目標角從大圓搬進小圓：$\\angle ABC = \\angle ACP = \\angle DCP = \\angle CED$",
        en: "Using common tangent $PQ$ and straight line $ADC$, joining $CE$ bridges the target from big circle to small circle: $\\angle ABC = \\angle ACP = \\angle DCP = \\angle CED$",
      },
    },
    {
      badge: { zh: "雙三角形順推", en: "Two Triangles" },
      text: {
        "zh-HK":
          "由大圓得 $\\angle BAC = 35^{\\circ}$，在 $\\triangle ADE$ 求 $\\angle AED$ 並藉切線 $AE$ 送入 $\\triangle CDE$，即可算出 $\\angle CED$",
        en: "Big circle gives $\\angle BAC = 35^{\\circ}$; solve $\\angle AED$ in $\\triangle ADE$ and transfer via tangent $AE$ into $\\triangle CDE$ to find $\\angle CED$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK":
      "雙圓在切點共用公切線時，凡遇穿過切點的直線（$ADC$），先連輔助弦 $CE$ 並利用交錯弓形的圓周角，即可把大圓的 $\\angle ABC$ 經公切線直接對接小圓的 $\\angle CED$，一路順推得 $55^{\\circ}$！",
    en: "When two circles share a common tangent at $C$ with a line $ADC$ through $C$, joining auxiliary chord $CE$ lets the alternate segment theorem bridge big-circle $\\angle ABC$ straight to small-circle $\\angle CED$, yielding $55^{\\circ}$.",
  },
};
