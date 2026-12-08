import type { LabPrototype } from "../types.ts";

export const Q_2013_P2_Q41: LabPrototype = {
  id: "dse-2013-p2-q41",
  questionId: "dse-2013-p2-q41",
  wave: 7,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2013 P2 Q41 · 圓形求角 · 圓心角與切線角平分",
    en: "2013 P2 Q41 · Circle Angles · Centre Angle & Tangent Bisector",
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
        "zh-HK": "$O$ 是圓 $ABC$ 的圓心",
        en: "$O$ is the centre of the circle $ABC$",
      },
      givenId: "g-circle",
    },
    {
      text: { "zh-HK": "（圖示 ", en: " (with " },
    },
    {
      text: {
        "zh-HK": "$\\angle BOC = 124^{\\circ}$",
        en: "$\\angle BOC = 124^{\\circ}$",
      },
      givenId: "g-boc",
    },
    {
      text: { "zh-HK": "）。", en: " shown). " },
    },
    {
      text: {
        "zh-HK": "$DE$ 是該圓在 $A$ 的切線",
        en: "$DE$ is the tangent to the circle at $A$",
      },
      givenId: "g-tangent",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$AB$ 是 $\\angle CAE$ 的角平分線",
        en: "$AB$ is the angle bisector of $\\angle CAE$",
      },
      givenId: "g-bisector",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle ACO =$", en: "$\\angle ACO =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-circle": {
      id: "g-circle",
      caption: {
        "zh-HK": "圓心 O 與圓周上三點 A, B, C",
        en: "Centre O and points A, B, C on the circle",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      segments: [
        { a: "O", b: "B", tone: "primary" },
        { a: "O", b: "C", tone: "primary" },
      ],
      points: [
        { id: "O", tone: "primary" },
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
      ],
    },
    "g-boc": {
      id: "g-boc",
      caption: {
        "zh-HK": "圖示已知圓心角 ∠BOC = 124°",
        en: "Given angle at centre ∠BOC = 124°",
      },
      segments: [
        { a: "O", b: "B", tone: "primary" },
        { a: "O", b: "C", tone: "primary" },
      ],
      angles: [
        {
          vertex: "O",
          arm1: "C",
          arm2: "B",
          tone: "primary",
          radius: 31,
          label: "124°",
        },
      ],
      points: [{ id: "O", tone: "primary" }],
    },
    "g-tangent": {
      id: "g-tangent",
      caption: {
        "zh-HK": "DE 是圓在 A 的切線",
        en: "DE is the tangent to the circle at A",
      },
      segments: [
        {
          a: "D",
          b: "E",
          tone: "primary",
          label: { "zh-HK": "切線", en: "Tangent" },
          labelOffset: [-122, 18],
        },
      ],
      points: [
        { id: "A", tone: "primary" },
        { id: "D", tone: "primary" },
        { id: "E", tone: "primary" },
      ],
    },
    "g-bisector": {
      id: "g-bisector",
      caption: {
        "zh-HK": "AB 平分 ∠CAE，故 ∠CAB = ∠BAE",
        en: "AB bisects ∠CAE, so ∠CAB = ∠BAE",
      },
      segments: [
        { a: "A", b: "C", tone: "primary" },
        { a: "A", b: "B", tone: "primary" },
        { a: "A", b: "E", tone: "primary" },
      ],
      angles: [
        {
          vertex: "A",
          arm1: "C",
          arm2: "B",
          tone: "primary",
          radius: 42,
          doubleArc: true,
        },
        {
          vertex: "A",
          arm1: "B",
          arm2: "E",
          tone: "primary",
          radius: 42,
          doubleArc: true,
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-aco",
    caption: { "zh-HK": "所求目標角 ∠ACO", en: "Target angle ∠ACO" },
    segments: [
      { a: "A", b: "C", tone: "target" },
      { a: "O", b: "C", tone: "target" },
    ],
    angles: [
      {
        vertex: "C",
        arm1: "A",
        arm2: "O",
        tone: "target",
        radius: 36,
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
          "目標角 $\\angle ACO$ 夾在弦 $AC$ 與半徑 $OC$ 之間；上方有已知圓心角 $124^{\\circ}$，下方有切線 $DE$，但 $B, C$ 之間還缺一條邊。",
        en: "Target $\\angle ACO$ sits between chord $AC$ and radius $OC$, while given $124^{\\circ}$ and tangent $DE$ stay separated with $B$ and $C$ unlinked.",
      },
      formula: {
        "zh-HK":
          "目標：$\\angle ACO$（連哪條弦可同時圍出內接 $\\triangle ABC$ 與等腰 $\\triangle OBC$？）",
        en: "Goal: $\\angle ACO$ (which chord closes both inscribed $\\triangle ABC$ and isosceles $\\triangle OBC$?)",
      },
      unlockAuxOps: [
        { op: "remove", type: "angleArc", id: "arc_0012" },
        { op: "remove", type: "angleArc", id: "arc_0013" },
      ],
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "鎖定目標角 ∠ACO 與已知圓心角 124°",
          en: "Lock target angle ∠ACO and given 124°",
        },
        segments: [
          { a: "A", b: "C", tone: "target" },
          { a: "O", b: "C", tone: "target" },
          { a: "O", b: "B", tone: "primary" },
          { a: "D", b: "E", tone: "primary" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "O",
            tone: "target",
            radius: 36,
            label: "∠ACO",
            labelOffset: [6, 10],
          },
          {
            vertex: "O",
            arm1: "C",
            arm2: "B",
            tone: "primary",
            radius: 31,
            label: "124°",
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
            vertex: "O",
            arm1: "C",
            arm2: "B",
            tone: "primary",
            radius: 31,
            label: "124°",
          },
        ],
      },
      checkpoint: {
        id: "cp-2013-q41-aux",
        prompt: {
          "zh-HK":
            "動動腦：連哪條輔助線，能一次圍出內接 $\\triangle ABC$ 與等腰 $\\triangle OBC$？",
          en: "Think: which auxiliary line closes both inscribed $\\triangle ABC$ and isosceles $\\triangle OBC$ at once?",
        },
        options: [
          {
            id: "opt-oa",
            label: { "zh-HK": "連半徑 $OA$", en: "Join radius $OA$" },
            correct: false,
            hint: {
              "zh-HK":
                "半徑 $OA$ 落在圓內，並未能圍出 $\\triangle ABC$ 與 $\\triangle OBC$；再看哪兩個圓周點還沒連起？",
              en: "Radius $OA$ lies inside the circle and closes neither $\\triangle ABC$ nor $\\triangle OBC$; which two circle points are unlinked?",
            },
          },
          {
            id: "opt-bc",
            label: { "zh-HK": "連弦 $BC$", en: "Join chord $BC$" },
            correct: true,
            hint: {
              "zh-HK":
                "答對！連弦 $BC$ 同時圍出等腰 $\\triangle OBC$ 與內接 $\\triangle ABC$，把圓心角和切線全串通！",
              en: "Spot on! Joining chord $BC$ closes both isosceles $\\triangle OBC$ and inscribed $\\triangle ABC$, linking centre and tangent!",
            },
          },
          {
            id: "opt-be",
            label: { "zh-HK": "連接 $BE$", en: "Join $BE$" },
            correct: false,
            hint: {
              "zh-HK":
                "$E$ 在圓外的切線上，連 $BE$ 無法構成圓內接三角形或雙半徑等腰三角形。",
              en: "$E$ lies outside the circle on the tangent, so $BE$ forms neither an inscribed nor an isosceles radii triangle.",
            },
          },
        ],
      },
    },
    {
      id: "s2-aux-bc",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "先畫出關鍵輔助線：連接弦 $BC$，一次封閉出等腰 $\\triangle OBC$ 與內接 $\\triangle ABC$。",
        en: "First draw the key auxiliary line: join chord $BC$ to close both isosceles $\\triangle OBC$ and inscribed $\\triangle ABC$.",
      },
      formula: {
        "zh-HK": "作輔助弦 $BC$（連起圓周上兩點 $B$ 與 $C$）",
        en: "Construct auxiliary chord $BC$ (connecting points $B$ and $C$ on the circle)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "B", b: "C", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-aux-bc",
        caption: { "zh-HK": "作輔助弦 BC", en: "Draw auxiliary chord BC" },
        segments: [
          {
            a: "B",
            b: "C",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 BC", en: "Join BC" },
            labelOffset: [0, -16],
          },
          { a: "O", b: "B", tone: "primary" },
          { a: "O", b: "C", tone: "primary" },
          { a: "A", b: "B", tone: "primary" },
          { a: "A", b: "C", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助弦 BC", en: "Draw aux chord BC" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [{ a: "B", b: "C", tone: "auxiliary", dashed: true }],
      },
    },
    {
      id: "s3-split-c",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "在點 $C$ 處，外弧大角 $\\angle ACB$ 包著 $\\angle ACO$ 與 $\\angle OCB$：分別找回這兩隻角再相減即得答案！",
        en: "At vertex $C$, whole angle $\\angle ACB$ wraps $\\angle ACO$ and $\\angle OCB$: find $\\angle ACB$ and $\\angle OCB$, then subtract!",
      },
      formula: {
        "zh-HK": "$\\angle ACO = \\angle ACB - \\angle OCB$",
        en: "$\\angle ACO = \\angle ACB - \\angle OCB$",
      },
      highlight: {
        id: "h-s3-split-c",
        caption: {
          "zh-HK": "在點 C 拆角：∠ACO = ∠ACB − ∠OCB",
          en: "Split at C: ∠ACO = ∠ACB − ∠OCB",
        },
        segments: [
          { a: "A", b: "C", tone: "target" },
          { a: "O", b: "C", tone: "target" },
          { a: "B", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "secondary",
            radius: 96,
            label: "∠ACB",
            labelOffset: [24, -18],
          },
          {
            vertex: "C",
            arm1: "O",
            arm2: "B",
            tone: "secondary",
            radius: 52,
            label: "∠OCB",
            labelOffset: [6, 2],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "O",
            tone: "target",
            radius: 36,
            label: "∠ACO",
            labelOffset: [6, 10],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "拆成兩角之差", en: "Split into difference" },
        tone: "target",
      },
    },
    {
      id: "s4-isos-obc",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "先找第一塊 $\\angle OCB$：雙半徑 $OB = OC$ 令 $\\triangle OBC$ 等腰，配合已知頂角 $124^{\\circ}$ 可直接求底角！",
        en: "First find $\\angle OCB$: equal radii $OB = OC$ make $\\triangle OBC$ isosceles, so given apex $124^{\\circ}$ unlocks the base angle!",
      },
      formula: {
        "zh-HK":
          "$OB = OC \\Longrightarrow \\angle OCB = \\angle OBC \\Longleftarrow \\angle BOC = 124^{\\circ}$",
        en: "$OB = OC \\Longrightarrow \\angle OCB = \\angle OBC \\Longleftarrow \\angle BOC = 124^{\\circ}$",
      },
      highlight: {
        id: "h-s4-isos-obc",
        caption: {
          "zh-HK": "等腰 △OBC 鎖定 ∠OCB 與已知 124°",
          en: "Isosceles △OBC links ∠OCB to given 124°",
        },
        polygons: [{ points: ["O", "B", "C"], tone: "primary" }],
        segments: [
          { a: "O", b: "B", tone: "primary", tickCount: 1 },
          { a: "O", b: "C", tone: "primary", tickCount: 1 },
          { a: "B", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "C",
            arm2: "B",
            tone: "primary",
            radius: 31,
            label: "124°",
          },
          {
            vertex: "C",
            arm1: "O",
            arm2: "B",
            tone: "secondary",
            radius: 52,
            doubleArc: true,
            label: "∠OCB",
            labelOffset: [6, 2],
          },
          {
            vertex: "B",
            arm1: "O",
            arm2: "C",
            tone: "secondary",
            radius: 48,
            doubleArc: true,
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "C",
              arm1: "O",
              arm2: "B",
              radius: 52,
              offset: [12, 0],
            },
            to: {
              kind: "angle",
              vertex: "O",
              arm1: "C",
              arm2: "B",
              radius: 31,
              offset: [-10, -4],
            },
            tone: "secondary",
            dashed: true,
            curve: -24,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等腰三角形底角",
          en: "base ∠s, isos. △",
        },
        tone: "primary",
      },
    },
    {
      id: "s5-alt-seg",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "再找大角 $\\angle ACB$：切線 $DE$ 與弦 $AB$ 夾出 $\\angle BAE$，由交錯弓形的圓周角直接連去 $\\angle ACB$！",
        en: "Next find $\\angle ACB$: tangent $DE$ and chord $AB$ form $\\angle BAE$, equaling $\\angle ACB$ in the alternate segment!",
      },
      formula: {
        "zh-HK": "$\\angle ACB \\Longleftarrow \\angle BAE$",
        en: "$\\angle ACB \\Longleftarrow \\angle BAE$",
      },
      highlight: {
        id: "h-s5-alt-seg",
        caption: {
          "zh-HK": "交錯弓形的圓周角 ∠ACB = ∠BAE",
          en: "Angle in alternate segment: ∠ACB = ∠BAE",
        },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary", dashed: true }],
        segments: [
          {
            a: "D",
            b: "E",
            tone: "secondary",
            label: { "zh-HK": "切線", en: "Tangent" },
            labelOffset: [-122, 18],
          },
          { a: "A", b: "B", tone: "secondary" },
          { a: "A", b: "C", tone: "secondary" },
          { a: "B", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "secondary",
            radius: 96,
            label: "∠ACB",
            labelOffset: [24, -18],
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "E",
            tone: "secondary",
            radius: 46,
            label: "∠BAE",
            labelOffset: [6, 0],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "C",
              arm1: "A",
              arm2: "B",
              radius: 96,
              offset: [22, -14],
            },
            to: {
              kind: "angle",
              vertex: "A",
              arm1: "B",
              arm2: "E",
              radius: 46,
              offset: [4, -6],
            },
            tone: "secondary",
            dashed: true,
            curve: -64,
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
      id: "s6-bisector",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "題幹已知 $AB$ 是 $\\angle CAE$ 的角平分線，因此 $\\angle BAE$ 直接連回圓周角 $\\angle BAC$！",
        en: "Since $AB$ bisects $\\angle CAE$, $\\angle BAE$ links straight back to inscribed angle $\\angle BAC$!",
      },
      formula: {
        "zh-HK": "$\\angle BAE \\Longleftarrow \\angle BAC$",
        en: "$\\angle BAE \\Longleftarrow \\angle BAC$",
      },
      highlight: {
        id: "h-s6-bisector",
        caption: {
          "zh-HK": "角平分線 AB 得 ∠BAE = ∠BAC",
          en: "Angle bisector AB gives ∠BAE = ∠BAC",
        },
        segments: [
          { a: "A", b: "C", tone: "primary" },
          { a: "A", b: "B", tone: "primary" },
          { a: "A", b: "E", tone: "primary" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "E",
            tone: "secondary",
            radius: 46,
            doubleArc: true,
            label: "∠BAE",
            labelOffset: [6, 0],
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "B",
            tone: "secondary",
            radius: 46,
            doubleArc: true,
            label: "∠BAC",
            labelOffset: [0, -2],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "A",
              arm1: "B",
              arm2: "E",
              radius: 46,
              offset: [2, -6],
            },
            to: {
              kind: "angle",
              vertex: "A",
              arm1: "C",
              arm2: "B",
              radius: 46,
              offset: [6, -4],
            },
            tone: "secondary",
            dashed: true,
            curve: 26,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "角平分線",
          en: "angle bisector",
        },
        tone: "primary",
      },
    },
    {
      id: "s7-centre-twice",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "最後看同弧 $BC$：圓周角 $\\angle BAC$ 正好是圓心角 $\\angle BOC = 124^{\\circ}$ 的一半，兩路全匯於 $124^{\\circ}$，路線全通！",
        en: "Finally on arc $BC$: inscribed $\\angle BAC$ is half the centre angle $\\angle BOC = 124^{\\circ}$; both routes close at $124^{\\circ}$!",
      },
      formula: {
        "zh-HK":
          "$\\angle BAC \\Longleftarrow \\frac{1}{2}\\angle BOC \\quad (\\angle BOC = 124^{\\circ})$",
        en: "$\\angle BAC \\Longleftarrow \\frac{1}{2}\\angle BOC \\quad (\\angle BOC = 124^{\\circ})$",
      },
      highlight: {
        id: "h-s7-centre-twice",
        caption: {
          "zh-HK": "同弧 BC 上圓心角兩倍於圓周角",
          en: "Angle at centre twice angle at circumference on arc BC",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "C",
            to: "B",
            tone: "secondary",
            label: { "zh-HK": "弧 BC", en: "Arc BC" },
            labelOffset: [0, -14],
          },
        ],
        segments: [
          { a: "O", b: "B", tone: "primary" },
          { a: "O", b: "C", tone: "primary" },
          { a: "A", b: "B", tone: "secondary" },
          { a: "A", b: "C", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "C",
            arm2: "B",
            tone: "primary",
            radius: 31,
            label: "124°",
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "B",
            tone: "secondary",
            radius: 46,
            label: "∠BAC",
            labelOffset: [0, -2],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "A",
              arm1: "C",
              arm2: "B",
              radius: 46,
              offset: [6, -6],
            },
            to: {
              kind: "angle",
              vertex: "O",
              arm1: "C",
              arm2: "B",
              radius: 31,
              offset: [8, 8],
            },
            tone: "secondary",
            dashed: true,
            curve: 46,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓心角兩倍於圓周角",
          en: "∠ at centre twice ∠ at circumference",
        },
        tone: "primary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-isos-obc",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 1 步：在 $\\triangle OBC$ 中，$OB = OC$（同圓半徑），所以兩隻底角 $\\angle OCB$ 與 $\\angle OBC$ 相等。",
        en: "Step 1: In $\\triangle OBC$, equal radii $OB = OC$ make base angles $\\angle OCB$ and $\\angle OBC$ equal.",
      },
      formula: {
        "zh-HK": "$OB = OC \\Longrightarrow \\angle OCB = \\angle OBC$",
        en: "$OB = OC \\Longrightarrow \\angle OCB = \\angle OBC$",
      },
      highlight: {
        id: "h-f1-isos-obc",
        caption: {
          "zh-HK": "等腰 △OBC 兩底角相等 ∠OCB = ∠OBC",
          en: "Base angles of isosceles △OBC are equal",
        },
        polygons: [{ points: ["O", "B", "C"], tone: "derived" }],
        segments: [
          { a: "O", b: "B", tone: "derived", tickCount: 1 },
          { a: "O", b: "C", tone: "derived", tickCount: 1 },
          { a: "B", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "O",
            arm2: "B",
            tone: "derived",
            radius: 52,
            doubleArc: true,
            label: "∠OCB",
            labelOffset: [6, 2],
          },
          {
            vertex: "B",
            arm1: "O",
            arm2: "C",
            tone: "derived",
            radius: 48,
            doubleArc: true,
            label: "∠OBC",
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
        segments: [
          { a: "O", b: "B", tone: "derived", strokeHidden: true, tickCount: 1 },
          { a: "O", b: "C", tone: "derived", strokeHidden: true, tickCount: 1 },
        ],
      },
    },
    {
      id: "f2-ocb",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 2 步：在 $\\triangle OBC$ 用三角形內角和，配合已知 $\\angle BOC = 124^{\\circ}$，算出底角 $\\angle OCB$。",
        en: "Step 2: By the angle sum of $\\triangle OBC$ with $\\angle BOC = 124^{\\circ}$, calculate base angle $\\angle OCB$.",
      },
      formula: {
        "zh-HK":
          "$\\angle OCB = \\frac{180^{\\circ} - 124^{\\circ}}{2} = 28^{\\circ}$",
        en: "$\\angle OCB = \\frac{180^{\\circ} - 124^{\\circ}}{2} = 28^{\\circ}$",
      },
      highlight: {
        id: "h-f2-ocb",
        caption: {
          "zh-HK": "△OBC 內角和算出 ∠OCB = 28°",
          en: "Angle sum of △OBC gives ∠OCB = 28°",
        },
        polygons: [{ points: ["O", "B", "C"], tone: "derived" }],
        segments: [
          { a: "O", b: "B", tone: "derived", tickCount: 1 },
          { a: "O", b: "C", tone: "derived", tickCount: 1 },
          { a: "B", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "C",
            arm2: "B",
            tone: "primary",
            radius: 31,
            label: "124°",
          },
          {
            vertex: "C",
            arm1: "O",
            arm2: "B",
            tone: "derived",
            radius: 52,
            doubleArc: true,
            label: "28°",
            labelOffset: [6, 2],
          },
          {
            vertex: "B",
            arm1: "O",
            arm2: "C",
            tone: "secondary",
            radius: 48,
            doubleArc: true,
            label: "28°",
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "O",
              arm1: "C",
              arm2: "B",
              radius: 31,
              offset: [-10, -4],
            },
            to: {
              kind: "angle",
              vertex: "C",
              arm1: "O",
              arm2: "B",
              radius: 52,
              offset: [12, 0],
            },
            tone: "derived",
            curve: 24,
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
            arm1: "O",
            arm2: "B",
            tone: "derived",
            radius: 52,
            label: "28°",
            labelOffset: [6, 2],
          },
        ],
      },
    },
    {
      id: "f3-bac",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 3 步：由圓心角兩倍於圓周角（同弧 $BC$），將 $124^{\\circ}$ 折半得到 $\\angle BAC$。",
        en: "Step 3: By angle at centre twice angle at circumference (arc $BC$), halve $124^{\\circ}$ to get $\\angle BAC$.",
      },
      formula: {
        "zh-HK":
          "$\\angle BAC = \\frac{1}{2}\\angle BOC = \\frac{124^{\\circ}}{2} = 62^{\\circ}$",
        en: "$\\angle BAC = \\frac{1}{2}\\angle BOC = \\frac{124^{\\circ}}{2} = 62^{\\circ}$",
      },
      highlight: {
        id: "h-f3-bac",
        caption: {
          "zh-HK": "圓心角兩倍於圓周角得 ∠BAC = 62°",
          en: "Angle at centre twice angle at circumference gives ∠BAC = 62°",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "C",
            to: "B",
            tone: "secondary",
            label: { "zh-HK": "弧 BC", en: "Arc BC" },
            labelOffset: [0, -14],
          },
        ],
        segments: [
          { a: "O", b: "B", tone: "derived" },
          { a: "O", b: "C", tone: "derived" },
          { a: "A", b: "B", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "C",
            arm2: "B",
            tone: "primary",
            radius: 31,
            label: "124°",
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "B",
            tone: "derived",
            radius: 46,
            label: "62°",
            labelOffset: [0, -2],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "O",
              arm1: "C",
              arm2: "B",
              radius: 31,
              offset: [8, 8],
            },
            to: {
              kind: "angle",
              vertex: "A",
              arm1: "C",
              arm2: "B",
              radius: 46,
              offset: [6, -6],
            },
            tone: "derived",
            curve: -46,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓心角兩倍於圓周角",
          en: "∠ at centre twice ∠ at circumference",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "B",
            tone: "derived",
            radius: 46,
            doubleArc: true,
            label: "62°",
            labelOffset: [0, -2],
          },
        ],
      },
    },
    {
      id: "f4-bae",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 4 步：因為 $AB$ 是 $\\angle CAE$ 的角平分線，直接把 $62^{\\circ}$ 搬到相鄰的 $\\angle BAE$。",
        en: "Step 4: Since $AB$ bisects $\\angle CAE$, carry $62^{\\circ}$ straight across to $\\angle BAE$.",
      },
      formula: {
        "zh-HK": "$\\angle BAE = \\angle BAC = 62^{\\circ}$",
        en: "$\\angle BAE = \\angle BAC = 62^{\\circ}$",
      },
      highlight: {
        id: "h-f4-bae",
        caption: {
          "zh-HK": "角平分線傳遞 62° 至 ∠BAE",
          en: "Angle bisector carries 62° to ∠BAE",
        },
        segments: [
          { a: "A", b: "C", tone: "derived" },
          { a: "A", b: "B", tone: "derived" },
          { a: "A", b: "E", tone: "derived" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "B",
            tone: "secondary",
            radius: 46,
            doubleArc: true,
            label: "62°",
            labelOffset: [0, -2],
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "E",
            tone: "derived",
            radius: 46,
            doubleArc: true,
            label: "62°",
            labelOffset: [6, 0],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "A",
              arm1: "C",
              arm2: "B",
              radius: 46,
              offset: [6, -4],
            },
            to: {
              kind: "angle",
              vertex: "A",
              arm1: "B",
              arm2: "E",
              radius: 46,
              offset: [2, -6],
            },
            tone: "derived",
            curve: -26,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "角平分線",
          en: "angle bisector",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "E",
            tone: "derived",
            radius: 46,
            doubleArc: true,
            label: "62°",
            labelOffset: [6, 0],
          },
        ],
      },
    },
    {
      id: "f5-acb",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 5 步：由交錯弓形的圓周角，把 $62^{\\circ}$ 從切線夾角 $\\angle BAE$ 搬上大角 $\\angle ACB$！",
        en: "Step 5: By angle in the alternate segment, carry $62^{\\circ}$ from $\\angle BAE$ up to whole angle $\\angle ACB$!",
      },
      formula: {
        "zh-HK": "$\\angle ACB = \\angle BAE = 62^{\\circ}$",
        en: "$\\angle ACB = \\angle BAE = 62^{\\circ}$",
      },
      highlight: {
        id: "h-f5-acb",
        caption: {
          "zh-HK": "交錯弓形的圓周角傳遞 62° 至 ∠ACB",
          en: "Angle in alternate segment transfers 62° to ∠ACB",
        },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary", dashed: true }],
        segments: [
          { a: "D", b: "E", tone: "derived" },
          { a: "A", b: "B", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
          { a: "B", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "E",
            tone: "secondary",
            radius: 46,
            label: "62°",
            labelOffset: [6, 0],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "derived",
            radius: 96,
            label: "62°",
            labelOffset: [24, -18],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "A",
              arm1: "B",
              arm2: "E",
              radius: 46,
              offset: [4, -6],
            },
            to: {
              kind: "angle",
              vertex: "C",
              arm1: "A",
              arm2: "B",
              radius: 96,
              offset: [22, -14],
            },
            tone: "derived",
            curve: 64,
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
            radius: 96,
            label: "62°",
            labelOffset: [24, -18],
          },
        ],
      },
    },
    {
      id: "f6-final",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 6 步：回到頂點 $C$，用大角 $\\angle ACB = 62^{\\circ}$ 減去 $\\angle OCB = 28^{\\circ}$，得出目標角 $\\angle ACO = 34^{\\circ}$！（選 D）",
        en: "Step 6: Back at vertex $C$, subtract $\\angle OCB = 28^{\\circ}$ from $\\angle ACB = 62^{\\circ}$ to get $\\angle ACO = 34^{\\circ}$! (Ans: D)",
      },
      formula: {
        "zh-HK":
          "$\\angle ACO = \\angle ACB - \\angle OCB = 62^{\\circ} - 28^{\\circ} = 34^{\\circ}$",
        en: "$\\angle ACO = \\angle ACB - \\angle OCB = 62^{\\circ} - 28^{\\circ} = 34^{\\circ}$",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "C", arm2: "B" },
        { kind: "angle", vertex: "A", arm1: "B", arm2: "E" },
      ],
      highlight: {
        id: "h-f6-final",
        caption: {
          "zh-HK": "相減得出目標角 ∠ACO = 34°",
          en: "Subtract to get final answer ∠ACO = 34°",
        },
        segments: [
          { a: "A", b: "C", tone: "target" },
          { a: "O", b: "C", tone: "target" },
          { a: "B", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "secondary",
            radius: 96,
            label: "62°",
            labelOffset: [24, -18],
          },
          {
            vertex: "C",
            arm1: "O",
            arm2: "B",
            tone: "secondary",
            radius: 52,
            label: "28°",
            labelOffset: [6, 2],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "O",
            tone: "target",
            radius: 36,
            label: "34°",
            labelOffset: [4, 8],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "兩角相減求角", en: "Angle subtraction" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "O",
            tone: "target",
            radius: 36,
            label: "34°",
            labelOffset: [4, 8],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "輔助弦", en: "Aux Chord" },
      text: {
        "zh-HK":
          "連輔助弦 $BC$，同時封閉出等腰 $\\triangle OBC$ 與內接 $\\triangle ABC$，把目標拆成 $\\angle ACO = \\angle ACB - \\angle OCB$",
        en: "Join auxiliary chord $BC$ to close isosceles $\\triangle OBC$ and inscribed $\\triangle ABC$, splitting $\\angle ACO = \\angle ACB - \\angle OCB$",
      },
    },
    {
      badge: { zh: "雙路匯合", en: "Dual Route" },
      text: {
        "zh-HK":
          "一路在等腰 $\\triangle OBC$ 求 $\\angle OCB$；另一路經「圓心角兩倍 $\\to$ 角平分線 $\\to$ 交錯弓形的圓周角」求 $\\angle ACB$",
        en: "Find $\\angle OCB$ in isosceles $\\triangle OBC$, and find $\\angle ACB$ via centre angle $\\to$ bisector $\\to$ angle in alternate segment",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK":
      "圓形見「圓心角＋切線＋角平分線」：補連輔助弦 $BC$，一次解出等腰底角 $28^{\\circ}$ 與大角 $\\angle ACB = 62^{\\circ}$，在頂點 $C$ 相減即得 $34^{\\circ}$！",
    en: "When a circle combines a centre angle, a tangent, and an angle bisector, joining chord $BC$ yields both base angle $28^{\\circ}$ and $\\angle ACB = 62^{\\circ}$, giving $62^{\\circ} - 28^{\\circ} = 34^{\\circ}$.",
  },
};
