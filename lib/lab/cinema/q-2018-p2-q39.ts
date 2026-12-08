import type { LabPrototype } from "../types.ts";

export const Q_2018_P2_Q39: LabPrototype = {
  id: "dse-2018-p2-q39",
  questionId: "dse-2018-p2-q39",
  wave: 7,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2018 P2 Q39 · 圓形求角 · 切線與等弦",
    en: "2018 P2 Q39 · Circle Angles · Tangent & Equal Chords",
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
        "zh-HK": "$TA$ 是圓 $ABCD$ 於點 $A$ 的切線",
        en: "$TA$ is the tangent to the circle $ABCD$ at the point $A$",
      },
      givenId: "g-tangent",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$CD$ 的延長線與 $TA$ 的延長線相交於點 $E$",
        en: "$CD$ produced and $TA$ produced meet at the point $E$",
      },
      givenId: "g-intersect",
    },
    {
      text: { "zh-HK": "。已知 ", en: ". It is given that " },
    },
    {
      text: { "zh-HK": "$AB = CD$", en: "$AB = CD$" },
      givenId: "g-chords",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: {
        "zh-HK": "$\\angle BAT = 24^{\\circ}$",
        en: "$\\angle BAT = 24^{\\circ}$",
      },
      givenId: "g-bat",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$\\angle AED = 72^{\\circ}$",
        en: "$\\angle AED = 72^{\\circ}$",
      },
      givenId: "g-aed",
    },
    {
      text: { "zh-HK": "。求 ", en: ". Find " },
    },
    {
      text: { "zh-HK": "$\\angle ABC$", en: "$\\angle ABC$" },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。", en: "." },
    },
  ],
  givenHighlights: {
    "g-tangent": {
      id: "g-tangent",
      caption: {
        "zh-HK": "圓 ABCD 及於點 A 的切線 TA",
        en: "Circle ABCD and tangent TA at point A",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      segments: [
        {
          a: "A",
          b: "T",
          tone: "primary",
          label: { "zh-HK": "切線", en: "Tangent" },
          labelOffset: [10, 18],
        },
      ],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
        { id: "T", tone: "primary" },
      ],
    },
    "g-intersect": {
      id: "g-intersect",
      caption: {
        "zh-HK": "CD 延長線與 TA 延長線交於點 E",
        en: "CD produced meets TA produced at point E",
      },
      segments: [
        { a: "C", b: "E", tone: "primary" },
        { a: "E", b: "T", tone: "primary" },
      ],
      points: [
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
        { id: "E", tone: "primary" },
        { id: "A", tone: "primary" },
      ],
    },
    "g-chords": {
      id: "g-chords",
      caption: {
        "zh-HK": "題幹已知等弦 AB = CD",
        en: "Given equal chords AB = CD",
      },
      segments: [
        { a: "A", b: "B", tone: "primary", tickCount: 1 },
        { a: "C", b: "D", tone: "primary", tickCount: 1 },
      ],
    },
    "g-bat": {
      id: "g-bat",
      caption: { "zh-HK": "題幹已知 ∠BAT = 24°", en: "Given ∠BAT = 24°" },
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "A", b: "T", tone: "primary" },
      ],
      angles: [
        {
          vertex: "A",
          arm1: "B",
          arm2: "T",
          tone: "primary",
          radius: 34,
          label: "24°",
          labelOffset: [2, -2],
        },
      ],
    },
    "g-aed": {
      id: "g-aed",
      caption: { "zh-HK": "題幹已知 ∠AED = 72°", en: "Given ∠AED = 72°" },
      segments: [
        { a: "E", b: "A", tone: "primary" },
        { a: "E", b: "D", tone: "primary" },
      ],
      angles: [
        {
          vertex: "E",
          arm1: "A",
          arm2: "D",
          tone: "primary",
          radius: 20,
          label: "72°",
          labelOffset: [-3, 5],
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-abc",
    caption: { "zh-HK": "所求目標角 ∠ABC", en: "Target angle ∠ABC" },
    segments: [
      { a: "A", b: "B", tone: "target" },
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
        "zh-HK":
          "目標角 $\\angle ABC$ 懸在右側，而已知的 $24^{\\circ}$、$72^{\\circ}$ 與等弦 $AB = CD$ 卻分散在左右兩側。",
        en: "Target $\\angle ABC$ sits on the right, while given $24^{\\circ}$, $72^{\\circ}$, and $AB = CD$ are scattered across the figure.",
      },
      formula: {
        "zh-HK":
          "目標：$\\angle ABC$（想想補畫哪兩條弦，能圍出含 $72^{\\circ}$ 的三角形又用到切線與等弦？）",
        en: "Goal: $\\angle ABC$ (which two chords enclose $72^{\\circ}$ and unlock the tangent and $AB = CD$?)",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "鎖定目標角 ∠ABC 與等弦 AB = CD",
          en: "Lock target angle ∠ABC and equal chords AB = CD",
        },
        segments: [
          { a: "A", b: "B", tone: "target", tickCount: 1 },
          { a: "B", b: "C", tone: "target" },
          { a: "C", b: "D", tone: "primary", tickCount: 1 },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "∠ABC",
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
            vertex: "A",
            arm1: "B",
            arm2: "T",
            tone: "primary",
            radius: 34,
            label: "24°",
            labelOffset: [2, -2],
          },
          {
            vertex: "E",
            arm1: "A",
            arm2: "D",
            tone: "primary",
            radius: 20,
            label: "72°",
            labelOffset: [-3, 5],
          },
        ],
        segments: [
          { a: "A", b: "B", tone: "primary", strokeHidden: true, tickCount: 1 },
          { a: "C", b: "D", tone: "primary", strokeHidden: true, tickCount: 1 },
        ],
      },
      checkpoint: {
        id: "cp-2018-q39-aux",
        prompt: {
          "zh-HK":
            "動動腦：補畫哪兩條線，能同時閉合含 $72^{\\circ}$ 的三角形，又用到切線與等弦 $AB = CD$？",
          en: "Think: which two lines enclose $72^{\\circ}$ in a triangle while unlocking the tangent and $AB = CD$?",
        },
        options: [
          {
            id: "opt-bd-ba",
            label: {
              "zh-HK": "連弦 $BD$ 與延長 $BA$",
              en: "Join chord $BD$ and extend $BA$",
            },
            correct: false,
            hint: {
              "zh-HK":
                "延長 $BA$ 幫不到左方的 $72^{\\circ}$，試試從切點 $A$ 出發連往圓上其餘兩點。",
              en: "Extending $BA$ does not connect to $72^{\\circ}$ on the left; try joining tangent point $A$ to the other circle points.",
            },
          },
          {
            id: "opt-ad-ac",
            label: {
              "zh-HK": "連弦 $AD$ 與 $AC$",
              en: "Join chords $AD$ and $AC$",
            },
            correct: true,
            hint: {
              "zh-HK":
                "答對！連 $AD$ 閉合圓內接四邊形並圍出 $\\triangle ADE$，連 $AC$ 即可把切線與等弦 $AB = CD$ 全部接通！",
              en: "Spot on! Joining $AD$ closes cyclic quad $ABCD$ and $\\triangle ADE$, while $AC$ unlocks the tangent and $AB = CD$!",
            },
          },
          {
            id: "opt-be-bd",
            label: {
              "zh-HK": "連接 $BE$ 與 $BD$",
              en: "Join $BE$ and $BD$",
            },
            correct: false,
            hint: {
              "zh-HK":
                "點 $E$ 在圓外，連 $BE$ 無法閉合圓內接四邊形 $ABCD$，也連不到切點 $A$。",
              en: "Point $E$ lies outside the circle, so $BE$ neither closes cyclic quad $ABCD$ nor links to tangent point $A$.",
            },
          },
        ],
      },
    },
    {
      id: "s2-aux-ad",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "先畫第一條輔助線：連接弦 $AD$，同時閉合圓內接四邊形 $ABCD$ 與含 $72^{\\circ}$ 的 $\\triangle ADE$。",
        en: "First auxiliary line: join chord $AD$ to close cyclic quad $ABCD$ and $\\triangle ADE$ around $72^{\\circ}$.",
      },
      formula: {
        "zh-HK": "作輔助弦 $AD$（閉合圓內接四邊形 $ABCD$ 與 $\\triangle ADE$）",
        en: "Construct auxiliary chord $AD$ (closing cyclic quad $ABCD$ and $\\triangle ADE$)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "A", b: "D", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-aux-ad",
        caption: { "zh-HK": "作輔助弦 AD", en: "Draw auxiliary chord AD" },
        segments: [
          {
            a: "A",
            b: "D",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 AD", en: "Join AD" },
            labelOffset: [0, -18],
          },
          { a: "D", b: "E", tone: "primary" },
          { a: "A", b: "E", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助弦 AD", en: "Draw aux chord AD" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [{ a: "A", b: "D", tone: "auxiliary", dashed: true }],
      },
    },
    {
      id: "s3-aux-ac",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "再畫第二條輔助線：連接弦 $AC$，構成內接 $\\triangle ABC$，亦為等弦 $CD$ 造出圓周角 $\\angle CAD$。",
        en: "Second auxiliary line: join chord $AC$ to form inscribed $\\triangle ABC$ and angle $\\angle CAD$ on chord $CD$.",
      },
      formula: {
        "zh-HK": "作輔助弦 $AC$（構成內接 $\\triangle ABC$ 及等弦所對圓周角）",
        en: "Construct auxiliary chord $AC$ (forming inscribed $\\triangle ABC$ and angle on chord $CD$)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "A", b: "C", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s3-aux-ac",
        caption: { "zh-HK": "作輔助弦 AC", en: "Draw auxiliary chord AC" },
        segments: [
          {
            a: "A",
            b: "C",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 AC", en: "Join AC" },
            labelOffset: [32, 0],
          },
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "C", tone: "primary" },
          { a: "C", b: "D", tone: "primary" },
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助弦 AC", en: "Draw aux chord AC" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [{ a: "A", b: "C", tone: "auxiliary", dashed: true }],
      },
    },
    {
      id: "s4-ext-cyclic",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "設目標角 $\\angle ABC = x$！在圓內接四邊形 $ABCD$ 中，$CD$ 延長至 $E$，外角 $\\angle ADE$ 直接等於 $x$。",
        en: "Let target $\\angle ABC = x$! In cyclic quad $ABCD$ with $CD$ produced to $E$, exterior angle $\\angle ADE$ equals $x$.",
      },
      formula: {
        "zh-HK": "設 $\\angle ABC = x \\implies \\angle ADE = x$",
        en: "Let $\\angle ABC = x \\implies \\angle ADE = x$",
      },
      highlight: {
        id: "h-s4-ext-cyclic",
        caption: {
          "zh-HK": "圓內接四邊形外角 ∠ADE = x",
          en: "Exterior angle of cyclic quad ABCD: ∠ADE = x",
        },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "B", b: "C", tone: "secondary" },
          { a: "C", b: "E", tone: "secondary" },
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "x",
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "secondary",
            radius: 20,
            label: "x",
            labelOffset: [5, -6],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "D",
              arm1: "A",
              arm2: "E",
              radius: 20,
              offset: [5, -6],
            },
            to: {
              kind: "angle",
              vertex: "B",
              arm1: "A",
              arm2: "C",
              radius: 34,
            },
            tone: "secondary",
            dashed: true,
            curve: -48,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓內接四邊形外角",
          en: "ext. ∠, cyclic quad.",
        },
        tone: "secondary",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "x",
          },
        ],
      },
    },
    {
      id: "s5-alt-seg-cae",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "再看切線 $EA$ 與弦 $AC$：由交錯弓形的圓周角，外弧整隻大角 $\\angle CAE$ 同樣等於 $x$！",
        en: "Look at tangent $EA$ and chord $AC$: by angle in the alternate segment, the whole angle $\\angle CAE$ also equals $x$!",
      },
      formula: {
        "zh-HK": "$\\angle CAE = \\angle ABC = x$",
        en: "$\\angle CAE = \\angle ABC = x$",
      },
      highlight: {
        id: "h-s5-alt-seg-cae",
        caption: {
          "zh-HK": "交錯弓形的圓周角 ∠CAE = x",
          en: "Angle in the alternate segment: ∠CAE = x",
        },
        polygons: [
          { points: ["A", "B", "C"], tone: "secondary", dashed: true },
        ],
        segments: [
          {
            a: "E",
            b: "A",
            tone: "secondary",
            label: { "zh-HK": "切線", en: "Tangent" },
            labelOffset: [0, 18],
          },
          { a: "A", b: "C", tone: "auxiliary", dashed: true },
          { a: "A", b: "B", tone: "secondary" },
          { a: "B", b: "C", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "x",
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "E",
            tone: "secondary",
            radius: 84,
            label: "x",
            labelOffset: [12, -14],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "A",
              arm1: "C",
              arm2: "E",
              radius: 84,
              offset: [12, -14],
            },
            to: {
              kind: "angle",
              vertex: "B",
              arm1: "A",
              arm2: "C",
              radius: 34,
            },
            tone: "secondary",
            dashed: true,
            curve: -44,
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
      id: "s6-plan-eq",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "把 $24^{\\circ}$ 借切線與等弦 $AB = CD$ 搬到 $\\angle CAD$，即得 $\\angle DAE = x - 24^{\\circ}$，可在 $\\triangle ADE$ 列方程解 $x$！",
        en: "Transferring $24^{\\circ}$ via tangent $TA$ and $AB = CD$ gives $\\angle DAE = x - 24^{\\circ}$, closing an equation in $\\triangle ADE$!",
      },
      formula: {
        "zh-HK":
          "$\\triangle ADE:\\; (x - 24^{\\circ}) + x + 72^{\\circ} = 180^{\\circ} \\implies \\text{進下半場順推}$",
        en: "$\\triangle ADE:\\; (x - 24^{\\circ}) + x + 72^{\\circ} = 180^{\\circ} \\implies \\text{solve forward}$",
      },
      highlight: {
        id: "h-s6-plan-eq",
        caption: {
          "zh-HK": "在 △ADE 湊齊三隻角列方程",
          en: "All three angles of △ADE ready for an equation",
        },
        polygons: [{ points: ["A", "D", "E"], tone: "secondary" }],
        segments: [
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
          { a: "D", b: "E", tone: "secondary" },
          { a: "A", b: "E", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "D",
            tone: "primary",
            radius: 20,
            label: "72°",
            labelOffset: [-3, 5],
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "secondary",
            radius: 20,
            label: "x",
            labelOffset: [5, -6],
          },
          {
            vertex: "A",
            arm1: "D",
            arm2: "E",
            tone: "secondary",
            radius: 34,
            label: "x−24°",
            labelOffset: [-4, 1],
          },
        ],
      },
      callout: {
        custom: {
          "zh-HK": "路線全通：△ADE 列方程",
          en: "Route closed: eq. in △ADE",
        },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-acb",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 1 步：切線 $TA$ 與弦 $AB$ 夾出已知角 $24^{\\circ}$，由交錯弓形的圓周角搬去 $\\angle ACB$。",
        en: "Step 1: Tangent $TA$ and chord $AB$ form $24^{\\circ}$; angle in the alternate segment transfers it to $\\angle ACB$.",
      },
      formula: {
        "zh-HK": "$\\angle ACB = \\angle BAT = 24^{\\circ}$",
        en: "$\\angle ACB = \\angle BAT = 24^{\\circ}$",
      },
      highlight: {
        id: "h-f1-acb",
        caption: {
          "zh-HK": "交錯弓形的圓周角得 ∠ACB = 24°",
          en: "Angle in alternate segment gives ∠ACB = 24°",
        },
        polygons: [
          { points: ["A", "B", "C"], tone: "secondary", dashed: true },
        ],
        segments: [
          { a: "A", b: "T", tone: "derived" },
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "C", tone: "derived" },
          { a: "A", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "T",
            tone: "primary",
            radius: 34,
            label: "24°",
            labelOffset: [2, -2],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "derived",
            radius: 38,
            label: "24°",
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "A",
              arm1: "B",
              arm2: "T",
              radius: 34,
              offset: [2, -2],
            },
            to: {
              kind: "angle",
              vertex: "C",
              arm1: "A",
              arm2: "B",
              radius: 38,
            },
            tone: "derived",
            curve: 36,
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
            arm1: "A",
            arm2: "B",
            tone: "derived",
            radius: 38,
            label: "24°",
          },
        ],
      },
    },
    {
      id: "f2-cad",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 2 步：已知 $AB = CD$，由等弦對等圓周角，把 $24^{\\circ}$ 從 $\\angle ACB$ 傳到 $\\angle CAD$。",
        en: "Step 2: Since $AB = CD$, equal chords subtend equal inscribed angles, carrying $24^{\\circ}$ from $\\angle ACB$ to $\\angle CAD$.",
      },
      formula: {
        "zh-HK": "$AB = CD \\Longrightarrow \\angle CAD = \\angle ACB = 24^{\\circ}$",
        en: "$AB = CD \\Longrightarrow \\angle CAD = \\angle ACB = 24^{\\circ}$",
      },
      highlight: {
        id: "h-f2-cad",
        caption: {
          "zh-HK": "等弦對等圓周角得 ∠CAD = 24°",
          en: "Equal chords subtend equal angles: ∠CAD = 24°",
        },
        segments: [
          { a: "A", b: "B", tone: "derived", tickCount: 1 },
          { a: "C", b: "D", tone: "derived", tickCount: 1 },
          { a: "B", b: "C", tone: "derived" },
          { a: "A", b: "C", tone: "auxiliary", dashed: true },
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "secondary",
            radius: 38,
            label: "24°",
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "D",
            tone: "derived",
            radius: 34,
            label: "24°",
            labelOffset: [2, -4],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "C",
              arm1: "A",
              arm2: "B",
              radius: 38,
            },
            to: {
              kind: "angle",
              vertex: "A",
              arm1: "C",
              arm2: "D",
              radius: 34,
              offset: [2, -4],
            },
            tone: "derived",
            curve: 46,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等弦對等圓周角",
          en: "equal chords, equal ∠s",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "D",
            tone: "derived",
            radius: 34,
            label: "24°",
            labelOffset: [2, -4],
          },
        ],
      },
    },
    {
      id: "f3-ade",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 3 步：在圓內接四邊形 $ABCD$ 中，$CD$ 延長至 $E$，由圓內接四邊形外角把 $x$ 送進 $\\angle ADE$。",
        en: "Step 3: In cyclic quad $ABCD$ with $CD$ produced to $E$, exterior angle carries $x$ into $\\angle ADE$.",
      },
      formula: {
        "zh-HK": "$\\angle ADE = \\angle ABC = x$",
        en: "$\\angle ADE = \\angle ABC = x$",
      },
      highlight: {
        id: "h-f3-ade",
        caption: {
          "zh-HK": "圓內接四邊形外角傳遞 x 至 ∠ADE",
          en: "Exterior angle of cyclic quad transfers x to ∠ADE",
        },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "C", tone: "derived" },
          { a: "C", b: "E", tone: "derived" },
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "x",
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "derived",
            radius: 20,
            label: "x",
            labelOffset: [5, -6],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "B",
              arm1: "A",
              arm2: "C",
              radius: 34,
            },
            to: {
              kind: "angle",
              vertex: "D",
              arm1: "A",
              arm2: "E",
              radius: 20,
              offset: [5, -6],
            },
            tone: "derived",
            curve: 48,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓內接四邊形外角",
          en: "ext. ∠, cyclic quad.",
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
            radius: 20,
            label: "x",
            labelOffset: [5, -6],
          },
        ],
      },
    },
    {
      id: "f4-cae",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 4 步：切線 $EA$ 與弦 $AC$ 夾出外弧大角 $\\angle CAE$，由交錯弓形的圓周角得 $\\angle CAE = x$。",
        en: "Step 4: Tangent $EA$ and chord $AC$ form outer angle $\\angle CAE$; angle in the alternate segment gives $\\angle CAE = x$.",
      },
      formula: {
        "zh-HK": "$\\angle CAE = \\angle ABC = x$",
        en: "$\\angle CAE = \\angle ABC = x$",
      },
      highlight: {
        id: "h-f4-cae",
        caption: {
          "zh-HK": "交錯弓形的圓周角傳遞 x 至大角 ∠CAE",
          en: "Angle in alternate segment transfers x to outer ∠CAE",
        },
        polygons: [
          { points: ["A", "B", "C"], tone: "secondary", dashed: true },
        ],
        segments: [
          { a: "E", b: "A", tone: "derived" },
          { a: "A", b: "C", tone: "auxiliary", dashed: true },
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "C", tone: "derived" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "x",
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "E",
            tone: "derived",
            radius: 84,
            label: "x",
            labelOffset: [12, -14],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "B",
              arm1: "A",
              arm2: "C",
              radius: 34,
            },
            to: {
              kind: "angle",
              vertex: "A",
              arm1: "C",
              arm2: "E",
              radius: 84,
              offset: [12, -14],
            },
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
    },
    {
      id: "f5-dae",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 5 步：在點 $A$ 處，外弧大角 $\\angle CAE = x$ 減去內側 $\\angle CAD = 24^{\\circ}$，得 $\\angle DAE = x - 24^{\\circ}$。",
        en: "Step 5: At vertex $A$, outer angle $\\angle CAE = x$ minus inner $\\angle CAD = 24^{\\circ}$ leaves $\\angle DAE = x - 24^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle DAE = \\angle CAE - \\angle CAD = x - 24^{\\circ}$",
        en: "$\\angle DAE = \\angle CAE - \\angle CAD = x - 24^{\\circ}$",
      },
      highlight: {
        id: "h-f5-dae",
        caption: {
          "zh-HK": "點 A 拆角得 ∠DAE = x − 24°",
          en: "Subtracting at vertex A gives ∠DAE = x − 24°",
        },
        segments: [
          { a: "A", b: "C", tone: "auxiliary", dashed: true },
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
          { a: "A", b: "E", tone: "derived" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "E",
            tone: "secondary",
            radius: 84,
            label: "x",
            labelOffset: [12, -14],
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "D",
            tone: "secondary",
            radius: 34,
            label: "24°",
            labelOffset: [2, -4],
          },
          {
            vertex: "A",
            arm1: "D",
            arm2: "E",
            tone: "derived",
            radius: 34,
            label: "x−24°",
            labelOffset: [-4, 1],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "同頂點相減拆角", en: "Angle subtraction at A" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "A",
            arm1: "D",
            arm2: "E",
            tone: "derived",
            radius: 34,
            label: "x−24°",
            labelOffset: [-4, 1],
          },
        ],
      },
    },
    {
      id: "f6-final",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 6 步：在 $\\triangle ADE$ 內用三角形內角和列方程，解得 $x = 66^{\\circ}$，即 $\\angle ABC = 66^{\\circ}$！（選 B）",
        en: "Step 6: Apply the angle sum of $\\triangle ADE$ to solve $x = 66^{\\circ}$, giving $\\angle ABC = 66^{\\circ}$! (Ans: B)",
      },
      formula: {
        "zh-HK":
          "$(x - 24^{\\circ}) + x + 72^{\\circ} = 180^{\\circ} \\Longrightarrow 2x = 132^{\\circ} \\Longrightarrow x = 66^{\\circ}$",
        en: "$(x - 24^{\\circ}) + x + 72^{\\circ} = 180^{\\circ} \\Longrightarrow 2x = 132^{\\circ} \\Longrightarrow x = 66^{\\circ}$",
      },
      highlight: {
        id: "h-f6-final",
        caption: {
          "zh-HK": "△ADE 內角和解出 ∠ABC = 66°",
          en: "Angle sum of △ADE solves ∠ABC = 66°",
        },
        polygons: [{ points: ["A", "D", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
          { a: "D", b: "E", tone: "derived" },
          { a: "A", b: "E", tone: "derived" },
          { a: "A", b: "B", tone: "target" },
          { a: "B", b: "C", tone: "target" },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "D",
            tone: "primary",
            radius: 20,
            label: "72°",
            labelOffset: [-3, 5],
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "secondary",
            radius: 20,
            label: "x",
            labelOffset: [5, -6],
          },
          {
            vertex: "A",
            arm1: "D",
            arm2: "E",
            tone: "secondary",
            radius: 34,
            label: "x−24°",
            labelOffset: [-4, 1],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "66°",
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "D",
              arm1: "A",
              arm2: "E",
              radius: 20,
              offset: [5, -6],
            },
            to: {
              kind: "angle",
              vertex: "B",
              arm1: "A",
              arm2: "C",
              radius: 34,
            },
            tone: "derived",
            curve: -52,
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
        { kind: "angle", vertex: "A", arm1: "C", arm2: "D" },
        { kind: "angle", vertex: "C", arm1: "A", arm2: "B" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "66°",
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "輔助弦", en: "Aux Chords" },
      text: {
        "zh-HK":
          "連輔助弦 $AD$ 與 $AC$（閉合圓內接四邊形 $ABCD$、$\\triangle ADE$ 及內接 $\\triangle ABC$）",
        en: "Join auxiliary chords $AD$ and $AC$ (closing cyclic quad $ABCD$, $\\triangle ADE$, and inscribed $\\triangle ABC$)",
      },
    },
    {
      badge: { zh: "設元方程", en: "Algebra Plan" },
      text: {
        "zh-HK":
          "設 $\\angle ABC = x$，把 $\\angle ADE = x$ 與 $\\angle DAE = x - 24^{\\circ}$ 匯聚到 $\\triangle ADE$ 列方程",
        en: "Let $\\angle ABC = x$, bringing $\\angle ADE = x$ and $\\angle DAE = x - 24^{\\circ}$ into $\\triangle ADE$ to form an equation",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK":
      "圓形見「切線＋等弦＋外延交角」：連 $AD$、$AC$ 並設目標角為 $x$，先借切線與等弦搬出 $24^{\\circ}$，再把 $x$ 雙路送進 $\\triangle ADE$，一條內角和方程即破題！",
    en: "When a circle combines a tangent, equal chords, and an external intersection, joining $AD$ and $AC$ and setting the target to $x$ moves $24^{\\circ}$ and $x$ into $\\triangle ADE$ for a single linear equation.",
  },
};
