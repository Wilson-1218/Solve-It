import type { LabPrototype } from "../types.ts";

export const Q_2019_P2_Q39: LabPrototype = {
  id: "dse-2019-p2-q39",
  questionId: "dse-2019-p2-q39",
  wave: 8,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2019 P2 Q39 · 圓形求角 · 切線與圓周角",
    en: "2019 P2 Q39 · Circle Angles · Tangent & Inscribed Angles",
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
      text: {
        "zh-HK": "$TA$ 是圓 $ABCDE$ 在點 $A$ 的切線",
        en: "$TA$ is the tangent to the circle $ABCDE$ at the point $A$",
      },
      givenId: "g-tangent",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$\\angle BAD = 64^{\\circ}$", en: "$\\angle BAD = 64^{\\circ}$" },
      givenId: "g-bad",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: { "zh-HK": "$\\angle EAT = 38^{\\circ}$", en: "$\\angle EAT = 38^{\\circ}$" },
      givenId: "g-eat",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$\\angle DCE = 22^{\\circ}$", en: "$\\angle DCE = 22^{\\circ}$" },
      givenId: "g-dce",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle ADB =$", en: "$\\angle ADB =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-tangent": {
      id: "g-tangent",
      caption: {
        "zh-HK": "圓 ABCDE 及於點 A 的切線 TA",
        en: "Circle ABCDE and tangent TA at point A",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      segments: [
        {
          a: "A",
          b: "T",
          tone: "primary",
          label: { "zh-HK": "切線", en: "Tangent" },
          labelOffset: [38, 12],
        },
      ],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
        { id: "E", tone: "primary" },
        { id: "T", tone: "primary" },
      ],
    },
    "g-bad": {
      id: "g-bad",
      caption: { "zh-HK": "題幹已知 ∠BAD = 64°", en: "Given ∠BAD = 64°" },
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "A", b: "D", tone: "primary" },
      ],
      angles: [
        { vertex: "A", arm1: "B", arm2: "D", tone: "primary", radius: 28, label: "64°" },
      ],
    },
    "g-eat": {
      id: "g-eat",
      caption: { "zh-HK": "題幹已知 ∠EAT = 38°", en: "Given ∠EAT = 38°" },
      segments: [
        { a: "A", b: "E", tone: "primary" },
        { a: "A", b: "T", tone: "primary" },
      ],
      angles: [
        {
          vertex: "A",
          arm1: "E",
          arm2: "T",
          tone: "primary",
          radius: 42,
          label: "38°",
          labelOffset: [2, -2],
        },
      ],
    },
    "g-dce": {
      id: "g-dce",
      caption: { "zh-HK": "題幹已知 ∠DCE = 22°", en: "Given ∠DCE = 22°" },
      segments: [
        { a: "C", b: "D", tone: "primary" },
        { a: "C", b: "E", tone: "primary" },
      ],
      angles: [
        { vertex: "C", arm1: "D", arm2: "E", tone: "primary", radius: 44, label: "22°" },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-adb",
    caption: { "zh-HK": "所求目標角 ∠ADB", en: "Target angle ∠ADB" },
    segments: [
      { a: "A", b: "D", tone: "target" },
      { a: "B", b: "D", tone: "target" },
    ],
    angles: [
      {
        vertex: "D",
        arm1: "A",
        arm2: "B",
        tone: "target",
        radius: 31,
        label: "?",
        labelOffset: [0, 2],
      },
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
        "zh-HK": "目標角 $\\angle ADB$ 對著弧 $AB$，落在 $\\triangle ABD$ 內，旁邊已有已知角 $\\angle BAD = 64^{\\circ}$。",
        en: "Target $\\angle ADB$ subtends arc $AB$ inside $\\triangle ABD$, right next to given $\\angle BAD = 64^{\\circ}$.",
      },
      formula: {
        "zh-HK": "目標：$\\angle ADB$（先在 $\\triangle ABD$ 看看還缺哪隻角）",
        en: "Goal: $\\angle ADB$ (check which angle is missing in $\\triangle ABD$)",
      },
      highlight: {
        id: "h-s1-target",
        caption: { "zh-HK": "鎖定目標角 ∠ADB 與弧 AB", en: "Lock target angle ∠ADB and arc AB" },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "B",
            tone: "secondary",
            label: { "zh-HK": "弧 AB", en: "Arc AB" },
            labelOffset: [6, 12],
          },
        ],
        segments: [
          { a: "A", b: "D", tone: "target" },
          { a: "B", b: "D", tone: "target" },
          { a: "A", b: "B", tone: "primary" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "target",
            radius: 31,
            label: "∠ADB",
            labelOffset: [0, 2],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定目標角", en: "Target angle" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "A", arm1: "B", arm2: "D", tone: "primary", radius: 28, label: "64°" },
          {
            vertex: "A",
            arm1: "E",
            arm2: "T",
            tone: "primary",
            radius: 42,
            label: "38°",
            labelOffset: [2, -2],
          },
          { vertex: "C", arm1: "D", arm2: "E", tone: "primary", radius: 44, label: "22°" },
        ],
      },
    },
    {
      id: "s2-tri-abd",
      phase: "setup",
      subtitle: {
        "zh-HK": "在 $\\triangle ABD$ 內已有 $64^{\\circ}$，只要再找到 $\\angle ABD$，就能用三角形內角和求出目標角！",
        en: "With $64^{\\circ}$ already known in $\\triangle ABD$, finding $\\angle ABD$ gives target $\\angle ADB$!",
      },
      formula: {
        "zh-HK": "$\\angle ADB = 180^{\\circ} - \\angle BAD - \\angle ABD \\Longleftarrow \\angle ABD$",
        en: "$\\angle ADB = 180^{\\circ} - \\angle BAD - \\angle ABD \\Longleftarrow \\angle ABD$",
      },
      highlight: {
        id: "h-s2-tri-abd",
        caption: { "zh-HK": "在 △ABD 內把目標轉找 ∠ABD", en: "Reduce target to ∠ABD in △ABD" },
        polygons: [{ points: ["A", "B", "D"], tone: "secondary" }],
        segments: [
          { a: "A", b: "D", tone: "target" },
          { a: "B", b: "D", tone: "target" },
          { a: "A", b: "B", tone: "primary" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "target",
            radius: 31,
            label: "∠ADB",
            labelOffset: [0, 2],
          },
          { vertex: "A", arm1: "B", arm2: "D", tone: "primary", radius: 28, label: "64°" },
          { vertex: "B", arm1: "A", arm2: "D", tone: "secondary", radius: 28, label: "∠ABD" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "A", arm2: "B", radius: 31, offset: [0, 4] },
            to: { kind: "angle", vertex: "B", arm1: "A", arm2: "D", radius: 28, offset: [0, -2] },
            tone: "target",
            dashed: true,
            curve: -42,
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
      checkpoint: {
        id: "cp-q39-aux",
        prompt: {
          "zh-HK": "動動腦：連哪條輔助弦，能圍出含 $\\angle ABD$ 的圓內接四邊形並接通點 $E$？",
          en: "Think: which auxiliary chord forms a cyclic quad with $\\angle ABD$ and links to $E$?",
        },
        options: [
          {
            id: "opt-bc",
            label: { "zh-HK": "連弦 $BC$", en: "Join chord $BC$" },
            correct: false,
            hint: {
              "zh-HK": "連 $BC$ 只能圍出四邊形 $ABCD$，未能把點 $E$ 旁邊的 $38^{\\circ}$ 與 $22^{\\circ}$ 接進來。",
              en: "Joining $BC$ only forms quad $ABCD$ without linking $38^{\\circ}$ and $22^{\\circ}$ near $E$.",
            },
          },
          {
            id: "opt-de",
            label: { "zh-HK": "連弦 $DE$", en: "Join chord $DE$" },
            correct: true,
            hint: {
              "zh-HK": "答對！連 $DE$ 一次圍出圓內接四邊形 $ABDE$ 與 $\\triangle ADE$，把點 $E$ 的線索全接通！",
              en: "Spot on! Joining $DE$ completes cyclic quad $ABDE$ and $\\triangle ADE$, linking all clues at $E$!",
            },
          },
          {
            id: "opt-ac",
            label: { "zh-HK": "連弦 $AC$", en: "Join chord $AC$" },
            correct: false,
            hint: {
              "zh-HK": "連 $AC$ 會切開已知的 $\\angle BAD$，也沒能跟點 $E$ 圍出包含 $\\angle ABD$ 的四邊形。",
              en: "Joining $AC$ cuts through given $\\angle BAD$ and fails to form a cyclic quad with $E$.",
            },
          },
        ],
      },
    },
    {
      id: "s3-aux-de",
      phase: "setup",
      subtitle: {
        "zh-HK": "先畫出關鍵輔助弦：連接 $DE$，同時閉合圓內接四邊形 $ABDE$ 與內接 $\\triangle ADE$。",
        en: "First draw the key auxiliary chord: join $DE$ to complete both cyclic quad $ABDE$ and inscribed $\\triangle ADE$.",
      },
      formula: {
        "zh-HK": "作輔助弦 $DE$（連起圓上點 $D$ 與點 $E$）",
        en: "Construct auxiliary chord $DE$ (connecting circle points $D$ and $E$)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "D", b: "E", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s3-aux-de",
        caption: { "zh-HK": "作輔助弦 DE", en: "Draw auxiliary chord DE" },
        segments: [
          {
            a: "D",
            b: "E",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 DE", en: "Join DE" },
            labelOffset: [6, 18],
          },
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "D", tone: "primary" },
          { a: "E", b: "A", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助弦 DE", en: "Draw aux chord DE" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "D", b: "E", tone: "auxiliary", dashed: true },
        ],
      },
    },
    {
      id: "s4-cyclic",
      phase: "setup",
      subtitle: {
        "zh-HK": "在圓內接四邊形 $ABDE$ 中，$\\angle ABD$ 與 $\\angle AED$ 是互補對角，改找 $\\angle AED$！",
        en: "In cyclic quad $ABDE$, $\\angle ABD$ and $\\angle AED$ are supplementary opposite angles — trace to $\\angle AED$!",
      },
      formula: {
        "zh-HK": "$\\angle ABD \\Longleftarrow \\angle AED \\quad (\\angle ABD + \\angle AED = 180^{\\circ})$",
        en: "$\\angle ABD \\Longleftarrow \\angle AED \\quad (\\angle ABD + \\angle AED = 180^{\\circ})$",
      },
      highlight: {
        id: "h-s4-cyclic",
        caption: { "zh-HK": "圓內接四邊形 ABDE 對角互補", en: "Opposite angles of cyclic quad ABDE" },
        polygons: [{ points: ["A", "B", "D", "E"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "B", b: "D", tone: "secondary" },
          { a: "E", b: "A", tone: "secondary" },
          { a: "D", b: "E", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "D", tone: "secondary", radius: 28, label: "∠ABD" },
          {
            vertex: "E",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            radius: 28,
            label: "∠AED",
            labelOffset: [6, 12],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "A", arm2: "D", radius: 28, offset: [8, -6] },
            to: { kind: "angle", vertex: "E", arm1: "A", arm2: "D", radius: 28, offset: [0, 14] },
            tone: "secondary",
            dashed: true,
            curve: -32,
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
      id: "s5-tri-ade",
      phase: "setup",
      subtitle: {
        "zh-HK": "鎖定 $\\triangle ADE$：要求 $\\angle AED$，拆成先找另外兩隻內角 $\\angle ADE$ 與 $\\angle DAE$。",
        en: "Focus on $\\triangle ADE$: finding $\\angle AED$ splits into finding $\\angle ADE$ and $\\angle DAE$.",
      },
      formula: {
        "zh-HK": "$\\angle AED = 180^{\\circ} - \\angle ADE - \\angle DAE$",
        en: "$\\angle AED = 180^{\\circ} - \\angle ADE - \\angle DAE$",
      },
      highlight: {
        id: "h-s5-tri-ade",
        caption: { "zh-HK": "鎖定 △ADE 內角和", en: "Angle sum of △ADE" },
        polygons: [{ points: ["A", "D", "E"], tone: "secondary" }],
        segments: [
          { a: "A", b: "D", tone: "primary" },
          { a: "A", b: "E", tone: "primary" },
          { a: "D", b: "E", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            radius: 28,
            label: "∠AED",
            labelOffset: [6, 12],
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "secondary",
            radius: 42,
            label: "∠ADE",
            labelOffset: [2, 0],
          },
          {
            vertex: "A",
            arm1: "D",
            arm2: "E",
            tone: "secondary",
            radius: 44,
            label: "∠DAE",
            labelOffset: [-4, 0],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "E", arm1: "A", arm2: "D", radius: 28, offset: [-2, 4] },
            to: { kind: "angle", vertex: "D", arm1: "A", arm2: "E", radius: 42, offset: [8, 4] },
            tone: "secondary",
            dashed: true,
            curve: 22,
          },
          {
            from: { kind: "angle", vertex: "E", arm1: "A", arm2: "D", radius: 28, offset: [8, 16] },
            to: { kind: "angle", vertex: "A", arm1: "D", arm2: "E", radius: 44, offset: [-2, -6] },
            tone: "secondary",
            dashed: true,
            curve: -24,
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
    },
    {
      id: "s6-alt-seg",
      phase: "setup",
      subtitle: {
        "zh-HK": "先找 $\\angle ADE$：切線 $TA$ 與弦 $AE$ 夾住弧 $AE$ 形成 $\\angle EAT = 38^{\\circ}$，直接等於對面弓形的 $\\angle ADE$！",
        en: "First find $\\angle ADE$: tangent $TA$ and chord $AE$ on arc $AE$ give $\\angle EAT = 38^{\\circ}$, equaling $\\angle ADE$!",
      },
      formula: {
        "zh-HK": "$\\angle ADE \\Longleftarrow \\angle EAT = 38^{\\circ}$",
        en: "$\\angle ADE \\Longleftarrow \\angle EAT = 38^{\\circ}$",
      },
      highlight: {
        id: "h-s6-alt-seg",
        caption: {
          "zh-HK": "交錯弓形的圓周角 ∠ADE = ∠EAT",
          en: "Angle in the alternate segment ∠ADE = ∠EAT",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "E",
            tone: "secondary",
            label: { "zh-HK": "弧 AE", en: "Arc AE" },
            labelOffset: [46, 0],
          },
        ],
        polygons: [{ points: ["A", "D", "E"], tone: "secondary", dashed: true }],
        segments: [
          {
            a: "A",
            b: "T",
            tone: "secondary",
            label: { "zh-HK": "切線", en: "Tangent" },
            labelOffset: [36, 40],
          },
          { a: "A", b: "E", tone: "secondary" },
          { a: "A", b: "D", tone: "secondary" },
          { a: "D", b: "E", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "secondary",
            radius: 42,
            label: "∠ADE",
            labelOffset: [2, 0],
          },
          {
            vertex: "A",
            arm1: "E",
            arm2: "T",
            tone: "primary",
            radius: 42,
            label: "38°",
            labelOffset: [2, -2],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "A", arm2: "E", radius: 42, offset: [8, 6] },
            to: { kind: "angle", vertex: "A", arm1: "E", arm2: "T", radius: 42, offset: [-4, -6] },
            tone: "secondary",
            dashed: true,
            curve: 40,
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
      id: "s7-same-seg",
      phase: "setup",
      subtitle: {
        "zh-HK": "再找 $\\angle DAE$：它與已知的 $\\angle DCE = 22^{\\circ}$ 同對弧 $DE$！兩路全通，進下半場順推！",
        en: "Next find $\\angle DAE$: it shares arc $DE$ with given $\\angle DCE = 22^{\\circ}$! Route closed — ready to solve!",
      },
      formula: {
        "zh-HK": "$\\angle DAE \\Longleftarrow \\angle DCE = 22^{\\circ} \\Longrightarrow \\text{路線全通}$",
        en: "$\\angle DAE \\Longleftarrow \\angle DCE = 22^{\\circ} \\Longrightarrow \\text{route closed}$",
      },
      highlight: {
        id: "h-s7-same-seg",
        caption: {
          "zh-HK": "同弧 DE 上的圓周角 ∠DAE = ∠DCE",
          en: "Angles in the same segment on arc DE",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "D",
            to: "E",
            tone: "secondary",
            label: { "zh-HK": "同弧 DE", en: "Arc DE" },
            labelOffset: [10, -10],
          },
        ],
        segments: [
          { a: "C", b: "D", tone: "primary" },
          { a: "C", b: "E", tone: "primary" },
          { a: "A", b: "D", tone: "secondary" },
          { a: "A", b: "E", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "D",
            arm2: "E",
            tone: "secondary",
            radius: 44,
            label: "∠DAE",
            labelOffset: [-4, 0],
          },
          { vertex: "C", arm1: "D", arm2: "E", tone: "primary", radius: 44, label: "22°" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "D", arm2: "E", radius: 44, offset: [-8, 0] },
            to: { kind: "angle", vertex: "C", arm1: "D", arm2: "E", radius: 44, offset: [8, 2] },
            tone: "secondary",
            dashed: true,
            curve: -48,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "同弓形內的圓周角",
          en: "∠s in the same segment",
        },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple arrows!) ──
    {
      id: "f1-dae",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：$\\angle DAE$ 與 $\\angle DCE$ 同對弧 $DE$，由同弓形內的圓周角把 $22^{\\circ}$ 搬到 $\\angle DAE$。",
        en: "Step 1: $\\angle DAE$ and $\\angle DCE$ subtend the same arc $DE$, transferring $22^{\\circ}$ to $\\angle DAE$.",
      },
      formula: {
        "zh-HK": "$\\angle DAE = \\angle DCE = 22^{\\circ}$",
        en: "$\\angle DAE = \\angle DCE = 22^{\\circ}$",
      },
      highlight: {
        id: "h-f1-dae",
        caption: {
          "zh-HK": "同弓形內圓周角得 ∠DAE = 22°",
          en: "Angles in the same segment give ∠DAE = 22°",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "D",
            to: "E",
            tone: "secondary",
            label: { "zh-HK": "同弧 DE", en: "Arc DE" },
            labelOffset: [10, -10],
          },
        ],
        segments: [
          { a: "C", b: "D", tone: "derived" },
          { a: "C", b: "E", tone: "derived" },
          { a: "A", b: "D", tone: "derived" },
          { a: "A", b: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "D", arm2: "E", tone: "primary", radius: 44, label: "22°" },
          {
            vertex: "A",
            arm1: "D",
            arm2: "E",
            tone: "derived",
            radius: 44,
            label: "22°",
            labelOffset: [-2, 0],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "D", arm2: "E", radius: 44, offset: [8, 2] },
            to: { kind: "angle", vertex: "A", arm1: "D", arm2: "E", radius: 44, offset: [-8, 0] },
            tone: "derived",
            curve: 48,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "同弓形內的圓周角",
          en: "∠s in the same segment",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "A",
            arm1: "D",
            arm2: "E",
            tone: "derived",
            radius: 44,
            label: "22°",
            labelOffset: [-2, 0],
          },
        ],
      },
    },
    {
      id: "f2-ade",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：切線 $TA$ 與弦 $AE$ 夾出的 $38^{\\circ}$，由交錯弓形的圓周角傳到對面的 $\\angle ADE$。",
        en: "Step 2: By angle in the alternate segment, tangent $TA$ and chord $AE$ carry $38^{\\circ}$ from $\\angle EAT$ to $\\angle ADE$.",
      },
      formula: {
        "zh-HK": "$\\angle ADE = \\angle EAT = 38^{\\circ}$",
        en: "$\\angle ADE = \\angle EAT = 38^{\\circ}$",
      },
      highlight: {
        id: "h-f2-ade",
        caption: {
          "zh-HK": "交錯弓形的圓周角得 ∠ADE = 38°",
          en: "Angle in the alternate segment gives ∠ADE = 38°",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "E",
            tone: "secondary",
            label: { "zh-HK": "弧 AE", en: "Arc AE" },
            labelOffset: [46, 0],
          },
        ],
        polygons: [{ points: ["A", "D", "E"], tone: "secondary", dashed: true }],
        segments: [
          { a: "A", b: "T", tone: "derived" },
          { a: "A", b: "E", tone: "derived" },
          { a: "A", b: "D", tone: "derived" },
          { a: "D", b: "E", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "E",
            arm2: "T",
            tone: "primary",
            radius: 42,
            label: "38°",
            labelOffset: [2, -2],
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "derived",
            radius: 42,
            label: "38°",
            labelOffset: [2, 0],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "E", arm2: "T", radius: 42, offset: [-4, -6] },
            to: { kind: "angle", vertex: "D", arm1: "A", arm2: "E", radius: 42, offset: [8, 6] },
            tone: "derived",
            curve: -40,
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
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "derived",
            radius: 42,
            label: "38°",
            labelOffset: [2, 0],
          },
        ],
      },
    },
    {
      id: "f3-aed",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在 $\\triangle ADE$ 內已有 $22^{\\circ}$ 與 $38^{\\circ}$，用三角形內角和算出 $\\angle AED$。",
        en: "Step 3: Apply the angle sum of $\\triangle ADE$ with $22^{\\circ}$ and $38^{\\circ}$ to calculate $\\angle AED$.",
      },
      formula: {
        "zh-HK": "$\\angle AED = 180^{\\circ} - 22^{\\circ} - 38^{\\circ} = 120^{\\circ}$",
        en: "$\\angle AED = 180^{\\circ} - 22^{\\circ} - 38^{\\circ} = 120^{\\circ}$",
      },
      highlight: {
        id: "h-f3-aed",
        caption: { "zh-HK": "△ADE 內角和得 ∠AED = 120°", en: "Angle sum of △ADE gives ∠AED = 120°" },
        polygons: [{ points: ["A", "D", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "D", tone: "derived" },
          { a: "A", b: "E", tone: "derived" },
          { a: "D", b: "E", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "D",
            arm2: "E",
            tone: "secondary",
            radius: 44,
            label: "22°",
            labelOffset: [-2, 0],
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "secondary",
            radius: 42,
            label: "38°",
            labelOffset: [2, 0],
          },
          {
            vertex: "E",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 28,
            label: "120°",
            labelOffset: [6, 12],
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
            radius: 28,
            label: "120°",
            labelOffset: [6, 12],
          },
        ],
      },
    },
    {
      id: "f4-abd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：在圓內接四邊形 $ABDE$ 中，對角互補，由 $\\angle AED = 120^{\\circ}$ 算出 $\\angle ABD$。",
        en: "Step 4: Opposite angles of cyclic quad $ABDE$ are supplementary, giving $\\angle ABD$ from $\\angle AED = 120^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle ABD = 180^{\\circ} - 120^{\\circ} = 60^{\\circ}$",
        en: "$\\angle ABD = 180^{\\circ} - 120^{\\circ} = 60^{\\circ}$",
      },
      highlight: {
        id: "h-f4-abd",
        caption: {
          "zh-HK": "圓內接四邊形對角得 ∠ABD = 60°",
          en: "Opposite angles of cyclic quad give ∠ABD = 60°",
        },
        polygons: [{ points: ["A", "B", "D", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "D", tone: "derived" },
          { a: "E", b: "A", tone: "derived" },
          { a: "D", b: "E", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            radius: 28,
            label: "120°",
            labelOffset: [6, 12],
          },
          { vertex: "B", arm1: "A", arm2: "D", tone: "derived", radius: 28, label: "60°" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "E", arm1: "A", arm2: "D", radius: 28, offset: [0, 14] },
            to: { kind: "angle", vertex: "B", arm1: "A", arm2: "D", radius: 28, offset: [8, -6] },
            tone: "derived",
            curve: 32,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓內接四邊形對角",
          en: "opp. ∠s, cyclic quad.",
        },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "D", arm1: "A", arm2: "E" },
      ],
      persistOverlay: {
        angles: [
          { vertex: "B", arm1: "A", arm2: "D", tone: "derived", radius: 28, label: "60°" },
        ],
      },
    },
    {
      id: "f5-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：回到 $\\triangle ABD$，用三角形內角和算出目標角 $\\angle ADB$！（選 B）",
        en: "Step 5: Back in $\\triangle ABD$, apply the angle sum of a triangle to find target $\\angle ADB$! (Ans: B)",
      },
      formula: {
        "zh-HK": "$\\angle ADB = 180^{\\circ} - 64^{\\circ} - 60^{\\circ} = 56^{\\circ}$",
        en: "$\\angle ADB = 180^{\\circ} - 64^{\\circ} - 60^{\\circ} = 56^{\\circ}$",
      },
      highlight: {
        id: "h-f5-final",
        caption: { "zh-HK": "得出所求角 ∠ADB = 56°", en: "Final answer ∠ADB = 56°" },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "B",
            tone: "secondary",
            label: { "zh-HK": "弧 AB", en: "Arc AB" },
            labelOffset: [6, 12],
          },
        ],
        polygons: [{ points: ["A", "B", "D"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "A", b: "D", tone: "target" },
          { a: "B", b: "D", tone: "target" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "D", tone: "primary", radius: 28, label: "64°" },
          { vertex: "B", arm1: "A", arm2: "D", tone: "secondary", radius: 28, label: "60°" },
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "target",
            radius: 31,
            label: "56°",
            labelOffset: [0, 2],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "D", arm1: "A", arm2: "E" },
        { kind: "angle", vertex: "E", arm1: "A", arm2: "D" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "target",
            radius: 31,
            label: "56°",
            labelOffset: [0, 2],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "輔助弦", en: "Aux Chord" },
      text: {
        "zh-HK": "連輔助弦 $DE$（閉合圓內接四邊形 $ABDE$ 與 $\\triangle ADE$，把 $\\angle ADB$ 的路線接通到切線 $TA$ 與弧 $DE$）",
        en: "Join auxiliary chord $DE$ (closing cyclic quad $ABDE$ and $\\triangle ADE$ to connect $\\angle ADB$ with tangent $TA$ and arc $DE$)",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓形見「切線＋分散圓周角」：連一條輔助弦 $DE$ 同時造出圓內接四邊形 $ABDE$ 與 $\\triangle ADE$，同弧搬角＋交錯弓形的圓周角一氣呵成，全程無需設未知數！",
    en: "When a circle pairs a tangent with scattered inscribed angles, joining chord $DE$ forms both cyclic quad $ABDE$ and $\\triangle ADE$, chaining same-segment and alternate-segment angles with zero algebra.",
  },
};
