import type { LabPrototype } from "../types.ts";

export const Q_2021_P2_Q39: LabPrototype = {
  id: "dse-2021-p2-q39",
  questionId: "dse-2021-p2-q39",
  wave: 5,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2021 P2 Q39 · 圓形求角 · 直徑、切線與平行線",
    en: "2021 P2 Q39 · Circle Angles · Diameter, Tangent & Parallel Lines",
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
        "zh-HK": "$AC$ 是圓 $ABCD$ 的直徑",
        en: "$AC$ is a diameter of the circle $ABCD$",
      },
      givenId: "g-diameter",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$EF$ 是該圓在 $D$ 的切線",
        en: "$EF$ is the tangent to the circle at $D$",
      },
      givenId: "g-tangent",
    },
    {
      text: { "zh-HK": "，且 ", en: " such that " },
    },
    {
      text: { "zh-HK": "$AB // EC$", en: "$AB // EC$" },
      givenId: "g-parallel",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$\\angle CDF = 49^{\\circ}$",
        en: "$\\angle CDF = 49^{\\circ}$",
      },
      givenId: "g-cdf",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$\\angle CED = 31^{\\circ}$",
        en: "$\\angle CED = 31^{\\circ}$",
      },
      givenId: "g-ced",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle ACB =$", en: "$\\angle ACB =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-diameter": {
      id: "g-diameter",
      caption: {
        "zh-HK": "圓 ABCD 與直徑 AC",
        en: "Circle ABCD with diameter AC",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      segments: [
        {
          a: "A",
          b: "C",
          tone: "primary",
          label: { "zh-HK": "直徑", en: "Diameter" },
          labelOffset: [16, -14],
        },
      ],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
      ],
    },
    "g-tangent": {
      id: "g-tangent",
      caption: {
        "zh-HK": "切線 EF 切圓於點 D",
        en: "Tangent EF touches the circle at D",
      },
      segments: [
        {
          a: "F",
          b: "E",
          tone: "primary",
          label: { "zh-HK": "切線", en: "Tangent" },
          labelOffset: [34, -16],
        },
      ],
      points: [
        { id: "D", tone: "primary" },
        { id: "E", tone: "primary" },
        { id: "F", tone: "primary" },
      ],
    },
    "g-parallel": {
      id: "g-parallel",
      caption: {
        "zh-HK": "已知平行線 AB // EC",
        en: "Given parallel lines AB // EC",
      },
      segments: [
        { a: "A", b: "B", tone: "primary", parallelCount: 1 },
        { a: "C", b: "E", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-cdf": {
      id: "g-cdf",
      caption: { "zh-HK": "題幹已知 ∠CDF = 49°", en: "Given ∠CDF = 49°" },
      segments: [
        { a: "C", b: "D", tone: "primary" },
        { a: "D", b: "F", tone: "primary" },
      ],
      angles: [
        {
          vertex: "D",
          arm1: "C",
          arm2: "F",
          tone: "primary",
          radius: 28,
          label: "49°",
          labelOffset: [-2, 0],
        },
      ],
    },
    "g-ced": {
      id: "g-ced",
      caption: { "zh-HK": "題幹已知 ∠CED = 31°", en: "Given ∠CED = 31°" },
      segments: [
        { a: "C", b: "E", tone: "primary" },
        { a: "D", b: "E", tone: "primary" },
      ],
      angles: [
        {
          vertex: "E",
          arm1: "C",
          arm2: "D",
          tone: "primary",
          radius: 44,
          label: "31°",
          labelOffset: [-4, 2],
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-acb",
    caption: { "zh-HK": "所求目標角 ∠ACB", en: "Target angle ∠ACB" },
    segments: [
      { a: "A", b: "C", tone: "target" },
      { a: "B", b: "C", tone: "target" },
    ],
    angles: [
      {
        vertex: "C",
        arm1: "A",
        arm2: "B",
        tone: "target",
        radius: 28,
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
      id: "s1-semi-abc",
      phase: "setup",
      subtitle: {
        "zh-HK": "目標角 $\\angle ACB$ 在 $\\triangle ABC$ 內；已知 $AC$ 是直徑，先由半圓上的圓周角標出 $\\angle ABC = 90^{\\circ}$。",
        en: "Target $\\angle ACB$ lies in $\\triangle ABC$. Since $AC$ is a diameter, mark $\\angle ABC = 90^{\\circ}$ first.",
      },
      formula: {
        "zh-HK": "$AC \\text{ 是直徑} \\Longrightarrow \\angle ABC = 90^{\\circ}$",
        en: "$AC \\text{ is a diameter} \\Longrightarrow \\angle ABC = 90^{\\circ}$",
      },
      highlight: {
        id: "h-s1-semi-abc",
        caption: {
          "zh-HK": "直徑 AC 所對半圓直角 ∠ABC = 90°",
          en: "Right angle in semi-circle ∠ABC = 90°",
        },
        segments: [
          { a: "A", b: "C", tone: "primary" },
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "C", tone: "target" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [0, -2],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "target",
            radius: 28,
            label: "?",
            labelOffset: [0, 2],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "半圓上的圓周角",
          en: "∠ in semi-circle",
        },
        tone: "secondary",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "D",
            arm1: "C",
            arm2: "F",
            tone: "primary",
            radius: 28,
            label: "49°",
            labelOffset: [-2, 0],
          },
          {
            vertex: "E",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 44,
            label: "31°",
            labelOffset: [-4, 2],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [0, -2],
          },
        ],
      },
    },
    {
      id: "s2-tri-abc",
      phase: "setup",
      subtitle: {
        "zh-HK": "在直角 $\\triangle ABC$ 中，要找目標角 $\\angle ACB$，只需倒推找出另一隻銳角 $\\angle BAC$。",
        en: "In right-angled $\\triangle ABC$, finding target $\\angle ACB$ reduces to finding the other acute angle $\\angle BAC$.",
      },
      formula: {
        "zh-HK": "$\\angle ACB = 90^{\\circ} - \\angle BAC \\quad (\\angle ACB \\Longleftarrow \\angle BAC)$",
        en: "$\\angle ACB = 90^{\\circ} - \\angle BAC \\quad (\\angle ACB \\Longleftarrow \\angle BAC)$",
      },
      highlight: {
        id: "h-s2-tri-abc",
        caption: {
          "zh-HK": "在直角 △ABC 倒推至 ∠BAC",
          en: "In right △ABC, trace back to ∠BAC",
        },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary" }],
        segments: [
          { a: "A", b: "C", tone: "primary" },
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "C", tone: "target" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "target",
            radius: 28,
            label: "?",
            labelOffset: [0, 2],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [0, -2],
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "primary",
            radius: 46,
            label: "∠BAC",
            labelOffset: [-4, -2],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "C",
              arm1: "A",
              arm2: "B",
              radius: 28,
              offset: [14, 6],
            },
            to: {
              kind: "angle",
              vertex: "A",
              arm1: "B",
              arm2: "C",
              radius: 46,
              offset: [-18, 6],
            },
            tone: "secondary",
            dashed: true,
            curve: 40,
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
      id: "s3-alt-lines",
      phase: "setup",
      subtitle: {
        "zh-HK": "已知 $AB // EC$，沿截線 $AC$ 看 Z 字形內錯角（雙弧），把目標從 $\\angle BAC$ 搬去 $\\angle ACE$！",
        en: "With $AB // EC$ and transversal $AC$, alternate angles (double arcs) shift our goal from $\\angle BAC$ to $\\angle ACE$!",
      },
      formula: {
        "zh-HK": "$\\angle BAC \\Longleftarrow \\angle ACE \\quad (AB // EC)$",
        en: "$\\angle BAC \\Longleftarrow \\angle ACE \\quad (AB // EC)$",
      },
      highlight: {
        id: "h-s3-alt-lines",
        caption: {
          "zh-HK": "平行線內錯角 ∠BAC = ∠ACE",
          en: "Alternate angles ∠BAC = ∠ACE",
        },
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1 },
          { a: "C", b: "E", tone: "primary", parallelCount: 1 },
          { a: "A", b: "C", tone: "primary" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "primary",
            radius: 46,
            doubleArc: true,
            label: "∠BAC",
            labelOffset: [-4, -2],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "E",
            tone: "secondary",
            radius: 44,
            doubleArc: true,
            label: "∠ACE",
            labelOffset: [4, 2],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "A",
              arm1: "B",
              arm2: "C",
              radius: 46,
              offset: [-14, -8],
            },
            to: {
              kind: "angle",
              vertex: "C",
              arm1: "A",
              arm2: "E",
              radius: 44,
              offset: [22, -6],
            },
            tone: "secondary",
            dashed: true,
            curve: 46,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, AB // EC",
        },
        tone: "primary",
      },
    },
    {
      id: "s4-split-ace",
      phase: "setup",
      subtitle: {
        "zh-HK": "在頂點 $C$ 處，$\\angle ACE = \\angle ACD - \\angle DCE$；$\\angle DCE$ 在 $\\triangle CDE$ 內，還差 $\\angle ACD$。",
        en: "At vertex $C$, $\\angle ACE = \\angle ACD - \\angle DCE$; $\\angle DCE$ sits in $\\triangle CDE$, so we need $\\angle ACD$.",
      },
      formula: {
        "zh-HK": "$\\angle ACE = \\angle ACD - \\angle DCE$",
        en: "$\\angle ACE = \\angle ACD - \\angle DCE$",
      },
      highlight: {
        id: "h-s4-split-ace",
        caption: {
          "zh-HK": "拆開頂點 C 的角：∠ACE = ∠ACD − ∠DCE",
          en: "Split angle at C: ∠ACE = ∠ACD − ∠DCE",
        },
        polygons: [{ points: ["C", "D", "E"], tone: "primary" }],
        segments: [
          { a: "C", b: "A", tone: "primary" },
          { a: "C", b: "D", tone: "secondary" },
          { a: "C", b: "E", tone: "secondary" },
          { a: "F", b: "E", tone: "primary" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            radius: 84,
            label: "∠ACD",
            labelOffset: [8, 10],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "E",
            tone: "secondary",
            radius: 44,
            label: "∠ACE",
            labelOffset: [4, 2],
          },
          {
            vertex: "C",
            arm1: "D",
            arm2: "E",
            tone: "primary",
            radius: 54,
            label: "∠DCE",
            labelOffset: [-2, -2],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "拆角找路", en: "Split angle at C" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2021-q39-aux",
        prompt: {
          "zh-HK": "動動腦：連哪條線可把直徑 $AC$ 與切點 $D$ 組成三角形，藉此求出 $\\angle ACD$？",
          en: "Think: which line connects diameter $AC$ and tangent point $D$ into a triangle to find $\\angle ACD$?",
        },
        options: [
          {
            id: "opt-bd",
            label: { "zh-HK": "連弦 $BD$", en: "Join chord $BD$" },
            correct: false,
            hint: {
              "zh-HK": "連 $BD$ 沒有連起直徑端點 $A$，未能直接把 $\\angle ACD$ 放進半圓直角三角形內。",
              en: "$BD$ misses diameter endpoint $A$ and does not place $\\angle ACD$ in a right-angled triangle.",
            },
          },
          {
            id: "opt-ae",
            label: { "zh-HK": "連 $AE$", en: "Join $AE$" },
            correct: false,
            hint: {
              "zh-HK": "$E$ 在圓外，連 $AE$ 無法構成圓內接三角形，試試連圓周上兩點。",
              en: "$E$ lies outside the circle, so $AE$ cannot form an inscribed triangle.",
            },
          },
          {
            id: "opt-ad",
            label: { "zh-HK": "連弦 $AD$", en: "Join chord $AD$" },
            correct: true,
            hint: {
              "zh-HK": "答對！連 $AD$ 形成直徑 $AC$ 上的 $\\triangle ACD$，同時啟用半圓直角與交錯弓形的圓周角！",
              en: "Spot on! Joining $AD$ forms $\\triangle ACD$ on diameter $AC$, unlocking both semi-circle and alternate-segment angles!",
            },
          },
        ],
      },
    },
    {
      id: "s5-aux-ad",
      phase: "setup",
      subtitle: {
        "zh-HK": "畫出關鍵輔助線：連接弦 $AD$，形成以直徑 $AC$ 為斜邊、接住切點 $D$ 的 $\\triangle ACD$！",
        en: "Draw the key auxiliary line: join chord $AD$ to form $\\triangle ACD$ on diameter $AC$ touching tangent point $D$.",
      },
      formula: {
        "zh-HK": "作輔助弦 $AD$（連起直徑端點 $A$ 與切點 $D$）",
        en: "Construct auxiliary chord $AD$ (joining diameter endpoint $A$ and tangent point $D$)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "A", b: "D", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s5-aux-ad",
        caption: { "zh-HK": "作輔助線 AD", en: "Draw auxiliary chord AD" },
        segments: [
          {
            a: "A",
            b: "D",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 AD", en: "Join AD" },
            labelOffset: [14, -12],
          },
          { a: "A", b: "C", tone: "primary" },
          { a: "C", b: "D", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助線 AD", en: "Draw aux chord AD" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          {
            a: "A",
            b: "D",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 AD", en: "Join AD" },
            labelOffset: [14, -12],
          },
        ],
      },
    },
    {
      id: "s6-semi-adc",
      phase: "setup",
      subtitle: {
        "zh-HK": "在剛形成的 $\\triangle ACD$ 內，$AC$ 是直徑，由半圓上的圓周角立即得 $\\angle ADC = 90^{\\circ}$。",
        en: "In the new $\\triangle ACD$, since $AC$ is a diameter, the angle in a semi-circle gives $\\angle ADC = 90^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$AC \\text{ 是直徑} \\Longrightarrow \\angle ADC = 90^{\\circ}$",
        en: "$AC \\text{ is a diameter} \\Longrightarrow \\angle ADC = 90^{\\circ}$",
      },
      highlight: {
        id: "h-s6-semi-adc",
        caption: {
          "zh-HK": "直徑 AC 所對半圓直角 ∠ADC = 90°",
          en: "Right angle in semi-circle ∠ADC = 90°",
        },
        segments: [
          { a: "A", b: "C", tone: "primary" },
          { a: "C", b: "D", tone: "primary" },
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [2, 2],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "半圓上的圓周角",
          en: "∠ in semi-circle",
        },
        tone: "secondary",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [2, 2],
          },
        ],
      },
    },
    {
      id: "s7-alt-seg-plan",
      phase: "setup",
      subtitle: {
        "zh-HK": "切線 $EF$ 與弦 $CD$ 夾出已知 $49^{\\circ}$，由交錯弓形的圓周角直通 $\\angle CAD$！路線全通，開始順推！",
        en: "Tangent $EF$ and chord $CD$ form given $49^{\\circ}$, linking to $\\angle CAD$ via the alternate segment — route closed!",
      },
      formula: {
        "zh-HK": "$\\angle CAD \\Longleftarrow \\angle CDF = 49^{\\circ} \\;\\Longrightarrow\\; \\text{路線全通，進入順推}$",
        en: "$\\angle CAD \\Longleftarrow \\angle CDF = 49^{\\circ} \\;\\Longrightarrow\\; \\text{route closed, ready to solve}$",
      },
      highlight: {
        id: "h-s7-alt-seg-plan",
        caption: {
          "zh-HK": "交錯弓形的圓周角 ∠CAD = ∠CDF",
          en: "Angle in the alternate segment ∠CAD = ∠CDF",
        },
        polygons: [{ points: ["A", "C", "D"], tone: "secondary", dashed: true }],
        segments: [
          {
            a: "F",
            b: "E",
            tone: "secondary",
            label: { "zh-HK": "切線", en: "Tangent" },
            labelOffset: [34, -16],
          },
          { a: "C", b: "D", tone: "secondary" },
          { a: "A", b: "C", tone: "secondary" },
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "C",
            arm2: "F",
            tone: "primary",
            radius: 28,
            label: "49°",
            labelOffset: [-2, 0],
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "D",
            tone: "secondary",
            radius: 36,
            label: "∠CAD",
            labelOffset: [0, -2],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "A",
              arm1: "C",
              arm2: "D",
              radius: 36,
              offset: [-18, -4],
            },
            to: {
              kind: "angle",
              vertex: "D",
              arm1: "C",
              arm2: "F",
              radius: 28,
              offset: [14, 10],
            },
            tone: "secondary",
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
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-cad",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：由交錯弓形的圓周角，把切線 $EF$ 與弦 $CD$ 夾出的 $49^{\\circ}$ 搬進 $\\triangle ACD$ 的 $\\angle CAD$。",
        en: "Step 1: By angle in the alternate segment, transfer $49^{\\circ}$ between tangent $EF$ and chord $CD$ to $\\angle CAD$.",
      },
      formula: {
        "zh-HK": "$\\angle CAD = \\angle CDF = 49^{\\circ}$",
        en: "$\\angle CAD = \\angle CDF = 49^{\\circ}$",
      },
      highlight: {
        id: "h-f1-cad",
        caption: {
          "zh-HK": "交錯弓形的圓周角得 ∠CAD = 49°",
          en: "Angle in alternate segment gives ∠CAD = 49°",
        },
        polygons: [{ points: ["A", "C", "D"], tone: "secondary", dashed: true }],
        segments: [
          { a: "F", b: "E", tone: "derived" },
          { a: "C", b: "D", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "C",
            arm2: "F",
            tone: "primary",
            radius: 28,
            label: "49°",
            labelOffset: [-2, 0],
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "D",
            tone: "derived",
            radius: 36,
            label: "49°",
            labelOffset: [0, -2],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "D",
              arm1: "C",
              arm2: "F",
              radius: 28,
              offset: [14, 10],
            },
            to: {
              kind: "angle",
              vertex: "A",
              arm1: "C",
              arm2: "D",
              radius: 36,
              offset: [-18, -4],
            },
            tone: "derived",
            curve: 48,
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
            arm1: "C",
            arm2: "D",
            tone: "derived",
            radius: 36,
            label: "49°",
            labelOffset: [0, -2],
          },
        ],
      },
    },
    {
      id: "f2-acd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：在直角 $\\triangle ACD$ 內用三角形內角和，算出 $\\angle ACD$。",
        en: "Step 2: Apply the angle sum of right-angled $\\triangle ACD$ to calculate $\\angle ACD$.",
      },
      formula: {
        "zh-HK": "$\\angle ACD = 180^{\\circ} - 90^{\\circ} - 49^{\\circ} = 41^{\\circ}$",
        en: "$\\angle ACD = 180^{\\circ} - 90^{\\circ} - 49^{\\circ} = 41^{\\circ}$",
      },
      highlight: {
        id: "h-f2-acd",
        caption: {
          "zh-HK": "△ACD 內角和得 ∠ACD = 41°",
          en: "Angle sum of △ACD gives ∠ACD = 41°",
        },
        polygons: [{ points: ["A", "C", "D"], tone: "derived" }],
        segments: [
          { a: "A", b: "C", tone: "derived" },
          { a: "C", b: "D", tone: "derived" },
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [2, 2],
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "D",
            tone: "secondary",
            radius: 36,
            label: "49°",
            labelOffset: [0, -2],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 84,
            label: "41°",
            labelOffset: [8, 10],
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
            vertex: "C",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 84,
            label: "41°",
            labelOffset: [8, 10],
          },
        ],
      },
    },
    {
      id: "f3-dce",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在 $\\triangle CDE$ 中，$E, D, F$ 共線，外角 $\\angle CDF = 49^{\\circ}$，減去 $31^{\\circ}$ 即得 $\\angle DCE$。",
        en: "Step 3: In $\\triangle CDE$, $E, D, F$ is straight so exterior angle $\\angle CDF = 49^{\\circ}$, giving $\\angle DCE$.",
      },
      formula: {
        "zh-HK": "$\\angle DCE = \\angle CDF - \\angle CED = 49^{\\circ} - 31^{\\circ} = 18^{\\circ}$",
        en: "$\\angle DCE = \\angle CDF - \\angle CED = 49^{\\circ} - 31^{\\circ} = 18^{\\circ}$",
      },
      highlight: {
        id: "h-f3-dce",
        caption: {
          "zh-HK": "△CDE 外角得 ∠DCE = 18°",
          en: "Exterior angle of △CDE gives ∠DCE = 18°",
        },
        polygons: [{ points: ["C", "D", "E"], tone: "derived" }],
        segments: [
          { a: "C", b: "D", tone: "derived" },
          { a: "C", b: "E", tone: "derived" },
          { a: "F", b: "E", tone: "derived" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "C",
            arm2: "F",
            tone: "primary",
            radius: 28,
            label: "49°",
            labelOffset: [-2, 0],
          },
          {
            vertex: "E",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 44,
            label: "31°",
            labelOffset: [-4, 2],
          },
          {
            vertex: "C",
            arm1: "D",
            arm2: "E",
            tone: "derived",
            radius: 54,
            label: "18°",
            labelOffset: [-2, -2],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形外角",
          en: "ext. ∠ of △",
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
            radius: 54,
            label: "18°",
            labelOffset: [-2, -2],
          },
        ],
      },
    },
    {
      id: "f4-ace",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：在頂點 $C$ 把 $\\angle ACD = 41^{\\circ}$ 減去 $\\angle DCE = 18^{\\circ}$，求出 $\\angle ACE$。",
        en: "Step 4: At vertex $C$, subtract $\\angle DCE = 18^{\\circ}$ from $\\angle ACD = 41^{\\circ}$ to find $\\angle ACE$.",
      },
      formula: {
        "zh-HK": "$\\angle ACE = \\angle ACD - \\angle DCE = 41^{\\circ} - 18^{\\circ} = 23^{\\circ}$",
        en: "$\\angle ACE = \\angle ACD - \\angle DCE = 41^{\\circ} - 18^{\\circ} = 23^{\\circ}$",
      },
      highlight: {
        id: "h-f4-ace",
        caption: {
          "zh-HK": "頂點 C 兩角相減得 ∠ACE = 23°",
          en: "Subtracting angles at C gives ∠ACE = 23°",
        },
        segments: [
          { a: "C", b: "D", tone: "secondary" },
          { a: "C", b: "E", tone: "derived" },
          { a: "C", b: "A", tone: "derived" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            radius: 84,
            label: "41°",
            labelOffset: [8, 10],
          },
          {
            vertex: "C",
            arm1: "D",
            arm2: "E",
            tone: "secondary",
            radius: 54,
            label: "18°",
            labelOffset: [-2, -2],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "E",
            tone: "derived",
            radius: 44,
            label: "23°",
            labelOffset: [4, 2],
          },
        ],
      },
      callout: {
        custom: {
          "zh-HK": "角相減求 ∠ACE",
          en: "Angle subtraction for ∠ACE",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "E",
            tone: "derived",
            radius: 44,
            label: "23°",
            labelOffset: [4, 2],
          },
        ],
      },
    },
    {
      id: "f5-bac",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：由 $AB // EC$ 的內錯角（雙弧），沿截線 $AC$ 把 $23^{\\circ}$ 從 $\\angle ACE$ 搬去 $\\angle BAC$。",
        en: "Step 5: By alternate angles ($AB // EC$, double arcs) along transversal $AC$, transfer $23^{\\circ}$ to $\\angle BAC$.",
      },
      formula: {
        "zh-HK": "$\\angle BAC = \\angle ACE = 23^{\\circ}$",
        en: "$\\angle BAC = \\angle ACE = 23^{\\circ}$",
      },
      highlight: {
        id: "h-f5-bac",
        caption: {
          "zh-HK": "內錯角傳遞 23° 至 ∠BAC",
          en: "Alternate angles transfer 23° to ∠BAC",
        },
        segments: [
          { a: "A", b: "B", tone: "derived", parallelCount: 1 },
          { a: "C", b: "E", tone: "derived", parallelCount: 1 },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "E",
            tone: "secondary",
            radius: 44,
            doubleArc: true,
            label: "23°",
            labelOffset: [4, 2],
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 46,
            doubleArc: true,
            label: "23°",
            labelOffset: [-4, -2],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "C",
              arm1: "A",
              arm2: "E",
              radius: 44,
              offset: [18, -6],
            },
            to: {
              kind: "angle",
              vertex: "A",
              arm1: "B",
              arm2: "C",
              radius: 46,
              offset: [-14, -8],
            },
            tone: "derived",
            curve: -46,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, AB // EC",
        },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "C", arm1: "A", arm2: "D" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 46,
            doubleArc: true,
            label: "23°",
            labelOffset: [-4, -2],
          },
        ],
      },
    },
    {
      id: "f6-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 6 步：在直角 $\\triangle ABC$ 內用三角形內角和，算出目標角 $\\angle ACB = 67^{\\circ}$！（選 D）",
        en: "Step 6: Apply the angle sum of right-angled $\\triangle ABC$ to find target $\\angle ACB = 67^{\\circ}$! (Ans: D)",
      },
      formula: {
        "zh-HK": "$\\angle ACB = 180^{\\circ} - 90^{\\circ} - 23^{\\circ} = 67^{\\circ}$",
        en: "$\\angle ACB = 180^{\\circ} - 90^{\\circ} - 23^{\\circ} = 67^{\\circ}$",
      },
      highlight: {
        id: "h-f6-final",
        caption: {
          "zh-HK": "得出所求目標角 ∠ACB = 67°",
          en: "Final answer ∠ACB = 67°",
        },
        polygons: [{ points: ["A", "B", "C"], tone: "target" }],
        segments: [
          { a: "A", b: "C", tone: "target" },
          { a: "A", b: "B", tone: "target" },
          { a: "B", b: "C", tone: "target" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [0, -2],
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "secondary",
            radius: 46,
            doubleArc: true,
            label: "23°",
            labelOffset: [-4, -2],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "target",
            radius: 28,
            label: "67°",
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
        { kind: "angle", vertex: "C", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "C", arm1: "D", arm2: "E" },
        { kind: "angle", vertex: "A", arm1: "C", arm2: "D" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "target",
            radius: 28,
            label: "67°",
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
        "zh-HK": "連輔助弦 $AD$（把直徑 $AC$ 與切點 $D$ 組成 $\\triangle ACD$，同時啟用半圓直角與交錯弓形的圓周角）",
        en: "Join auxiliary chord $AD$ (forming $\\triangle ACD$ on diameter $AC$ and tangent point $D$ to unlock semi-circle and alternate-segment angles)",
      },
    },
    {
      badge: { zh: "半圓直角", en: "Semi-circle" },
      text: {
        "zh-HK": "$AC$ 為直徑 $\\Longrightarrow \\angle ABC = \\angle ADC = 90^{\\circ}$（半圓上的圓周角）",
        en: "$AC$ is a diameter $\\Longrightarrow \\angle ABC = \\angle ADC = 90^{\\circ}$ ($\\angle$ in semi-circle)",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓形見「直徑＋切線＋平行線」：先連輔助弦 $AD$ 接通切點與直徑，借半圓直角和交錯弓形的圓周角算出 $\\angle ACD$，再減去外角所得 $\\angle DCE$、以內錯角把 $\\angle ACE$ 搬入直角 $\\triangle ABC$，步步直出 $67^{\\circ}$！",
    en: "When a circle combines a diameter, a tangent, and parallel lines, join chord $AD$ to unlock both $\\angle ADC = 90^{\\circ}$ and $\\angle CAD = 49^{\\circ}$, subtract $\\angle DCE$ to get $\\angle ACE$, and carry it via alternate angles into right-angled $\\triangle ABC$ for $67^{\\circ}$.",
  },
};
