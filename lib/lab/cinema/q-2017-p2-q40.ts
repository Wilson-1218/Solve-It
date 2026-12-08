import type { LabPrototype } from "../types.ts";

export const Q_2017_P2_Q40: LabPrototype = {
  id: "dse-2017-p2-q40",
  questionId: "dse-2017-p2-q40",
  wave: 6,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2017 P2 Q40 · 圓形求角 · 圓心半徑與切線",
    en: "2017 P2 Q40 · Circle Angles · Centre Radii & Tangent",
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
        "zh-HK": "$O$ 為圓 $ABC$ 的圓心",
        en: "$O$ is the centre of the circle $ABC$",
      },
      givenId: "g-centre",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$DE$ 為該圓在 $A$ 的切線",
        en: "$DE$ is the tangent to the circle at $A$",
      },
      givenId: "g-tangent",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$\\angle BAD = 68^{\\circ}$",
        en: "$\\angle BAD = 68^{\\circ}$",
      },
      givenId: "g-bad",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$\\angle BCO = 26^{\\circ}$",
        en: "$\\angle BCO = 26^{\\circ}$",
      },
      givenId: "g-bco",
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
    "g-centre": {
      id: "g-centre",
      caption: {
        "zh-HK": "圓心 O 與圓周上三點 A, B, C",
        en: "Centre O and points A, B, C on the circle",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      segments: [
        { a: "O", b: "A", tone: "primary" },
        { a: "O", b: "C", tone: "primary" },
      ],
      points: [
        { id: "O", tone: "primary" },
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
      ],
    },
    "g-tangent": {
      id: "g-tangent",
      caption: {
        "zh-HK": "DE 為圓在 A 處的切線",
        en: "DE is tangent to the circle at A",
      },
      segments: [
        {
          a: "D",
          b: "E",
          tone: "primary",
          label: { "zh-HK": "切線", en: "Tangent" },
          labelOffset: [92, 20],
        },
      ],
      points: [
        { id: "A", tone: "primary" },
        { id: "D", tone: "primary" },
        { id: "E", tone: "primary" },
      ],
    },
    "g-bad": {
      id: "g-bad",
      caption: { "zh-HK": "題幹已知 ∠BAD = 68°", en: "Given ∠BAD = 68°" },
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "A", b: "D", tone: "primary" },
      ],
      angles: [
        {
          vertex: "A",
          arm1: "B",
          arm2: "D",
          tone: "primary",
          radius: 32,
          label: "68°",
        },
      ],
    },
    "g-bco": {
      id: "g-bco",
      caption: { "zh-HK": "題幹已知 ∠BCO = 26°", en: "Given ∠BCO = 26°" },
      segments: [
        { a: "B", b: "C", tone: "primary" },
        { a: "O", b: "C", tone: "primary" },
      ],
      angles: [
        {
          vertex: "C",
          arm1: "B",
          arm2: "O",
          tone: "primary",
          radius: 46,
          label: "26°",
          labelOffset: [-4, 0],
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
        radius: 104,
        label: "?",
        labelOffset: [26, -26],
      },
    ],
  },
  vertexLabelOffsets: {
    O: [32, 18],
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
          "目標角 $\\angle ABC$ 懸在左上方；圖中已有圓心半徑 $OA$ 與 $OC$，卻未接上頂點 $B$。",
        en: "Target $\\angle ABC$ sits at upper-left; radii $OA$ and $OC$ are drawn, but vertex $B$ is not linked to centre $O$.",
      },
      formula: {
        "zh-HK": "目標：$\\angle ABC$（連哪條線段能一次做出兩個等腰三角形？）",
        en: "Goal: $\\angle ABC$ (which segment forms two isosceles triangles at once?)",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "鎖定目標角 ∠ABC 與已知半徑 OA, OC",
          en: "Target angle ∠ABC with drawn radii OA and OC",
        },
        segments: [
          { a: "A", b: "B", tone: "target" },
          { a: "B", b: "C", tone: "target" },
          { a: "O", b: "A", tone: "primary" },
          { a: "O", b: "C", tone: "primary" },
        ],
        points: [{ id: "O", tone: "primary" }],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 44,
            label: "∠ABC",
            labelOffset: [4, -4],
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
            arm2: "D",
            tone: "primary",
            radius: 32,
            label: "68°",
          },
          {
            vertex: "C",
            arm1: "B",
            arm2: "O",
            tone: "primary",
            radius: 46,
            label: "26°",
            labelOffset: [-4, 0],
          },
        ],
      },
      checkpoint: {
        id: "cp-2017-q40-aux",
        prompt: {
          "zh-HK":
            "動動腦：補畫哪條線段，能把 $\\angle ABC$ 一分為二並湊出兩個等腰三角形？",
          en: "Think: which segment splits $\\angle ABC$ and forms two isosceles triangles?",
        },
        options: [
          {
            id: "opt-ac",
            label: { "zh-HK": "連弦 $AC$", en: "Join chord $AC$" },
            correct: false,
            hint: {
              "zh-HK":
                "連 $AC$ 會圍出 $\\triangle ABC$，但未能把圓心 $O$ 的等長半徑帶到角頂 $B$。",
              en: "Chord $AC$ closes $\\triangle ABC$, but does not bring equal radii from centre $O$ to vertex $B$.",
            },
          },
          {
            id: "opt-ob",
            label: { "zh-HK": "連半徑 $OB$", en: "Join radius $OB$" },
            correct: true,
            hint: {
              "zh-HK":
                "答對！連 $OB$ 同時把 $\\angle ABC$ 拆成兩份，並湊出 $OA = OB$ 與 $OB = OC$ 兩個等腰三角形！",
              en: "Spot on! Radius $OB$ splits $\\angle ABC$ and creates two isosceles triangles with $OA = OB$ and $OB = OC$!",
            },
          },
          {
            id: "opt-bd",
            label: { "zh-HK": "連 $BD$", en: "Join $BD$" },
            correct: false,
            hint: {
              "zh-HK":
                "$D$ 在圓外的切線上，連 $BD$ 無法用到同圓半徑相等的性質。",
              en: "$D$ lies outside the circle on the tangent, so $BD$ cannot use equal radii.",
            },
          },
        ],
      },
    },
    {
      id: "s2-aux-ob",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "先畫出關鍵輔助半徑：連接 $OB$，令三條半徑 $OA = OB = OC$ 全部就位！",
        en: "First draw the key auxiliary radius: join $OB$ so all three equal radii $OA = OB = OC$ are in place!",
      },
      formula: {
        "zh-HK": "作輔助半徑 $OB$（$OA = OB = OC$）",
        en: "Draw auxiliary radius $OB$ ($OA = OB = OC$)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "O", b: "B", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-aux-ob",
        caption: { "zh-HK": "作輔助半徑 OB", en: "Draw auxiliary radius OB" },
        segments: [
          {
            a: "O",
            b: "B",
            tone: "auxiliary",
            dashed: true,
            tickCount: 1,
            label: { "zh-HK": "連 OB", en: "Join OB" },
            labelOffset: [22, -4],
          },
          { a: "O", b: "A", tone: "primary", tickCount: 1 },
          { a: "O", b: "C", tone: "primary", tickCount: 1 },
        ],
        points: [
          { id: "O", tone: "primary" },
          { id: "B", tone: "auxiliary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助半徑 OB", en: "Draw aux radius OB" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [{ a: "O", b: "B", tone: "auxiliary", dashed: true }],
      },
    },
    {
      id: "s3-split-abc",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "半徑 $OB$ 把目標角 $\\angle ABC$ 拆成兩份：分別找回 $\\angle OBA$ 與 $\\angle OBC$，相加即得答案。",
        en: "Radius $OB$ splits target $\\angle ABC$ into two parts: find $\\angle OBA$ and $\\angle OBC$, then add them.",
      },
      formula: {
        "zh-HK": "$\\angle ABC = \\angle OBA + \\angle OBC$",
        en: "$\\angle ABC = \\angle OBA + \\angle OBC$",
      },
      highlight: {
        id: "h-s3-split-abc",
        caption: {
          "zh-HK": "以半徑 OB 把目標角 ∠ABC 拆成 ∠OBA + ∠OBC",
          en: "Split target ∠ABC into ∠OBA + ∠OBC using radius OB",
        },
        segments: [
          { a: "A", b: "B", tone: "target" },
          { a: "B", b: "C", tone: "target" },
          { a: "O", b: "B", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "O",
            arm2: "A",
            tone: "secondary",
            radius: 88,
            label: "∠OBA",
            labelOffset: [1, 0],
          },
          {
            vertex: "B",
            arm1: "O",
            arm2: "C",
            tone: "secondary",
            radius: 68,
            label: "∠OBC",
            labelOffset: [2, -2],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 120,
            label: "∠ABC",
            labelOffset: [24, -20],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "目標角一分為二", en: "Split target angle" },
        tone: "target",
      },
    },
    {
      id: "s4-isos-obc",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "先找右半邊 $\\angle OBC$：在 $\\triangle OBC$ 中 $OB = OC$（半徑），底角直接連通已知的 $26^{\\circ}$！",
        en: "First find right-side $\\angle OBC$: in $\\triangle OBC$, $OB = OC$ (radii) links it directly to given $26^{\\circ}$!",
      },
      formula: {
        "zh-HK":
          "$OB = OC \\Longrightarrow \\angle OBC \\Longleftarrow \\angle BCO = 26^{\\circ}$",
        en: "$OB = OC \\Longrightarrow \\angle OBC \\Longleftarrow \\angle BCO = 26^{\\circ}$",
      },
      highlight: {
        id: "h-s4-isos-obc",
        caption: {
          "zh-HK": "等腰 △OBC 底角 ∠OBC = ∠BCO",
          en: "Base angles of isosceles △OBC: ∠OBC = ∠BCO",
        },
        polygons: [{ points: ["O", "B", "C"], tone: "secondary" }],
        segments: [
          { a: "O", b: "B", tone: "auxiliary", dashed: true, tickCount: 1 },
          { a: "O", b: "C", tone: "secondary", tickCount: 1 },
          { a: "B", b: "C", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "O",
            arm2: "C",
            tone: "secondary",
            radius: 68,
            label: "∠OBC",
            labelOffset: [2, -2],
          },
          {
            vertex: "C",
            arm1: "B",
            arm2: "O",
            tone: "primary",
            radius: 46,
            label: "26°",
            labelOffset: [-4, 0],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "O", arm2: "C", radius: 68 },
            to: { kind: "angle", vertex: "C", arm1: "B", arm2: "O", radius: 46 },
            tone: "secondary",
            dashed: true,
            curve: 34,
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
    {
      id: "s5-isos-oab",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "再找左半邊 $\\angle OBA$：在 $\\triangle OAB$ 中 $OA = OB$（半徑），轉向底角 $\\angle OAB$ 貼近底部切線！",
        en: "Next find left-side $\\angle OBA$: in $\\triangle OAB$, $OA = OB$ (radii) shifts the goal down to $\\angle OAB$ near the tangent!",
      },
      formula: {
        "zh-HK": "$OA = OB \\Longrightarrow \\angle OBA \\Longleftarrow \\angle OAB$",
        en: "$OA = OB \\Longrightarrow \\angle OBA \\Longleftarrow \\angle OAB$",
      },
      highlight: {
        id: "h-s5-isos-oab",
        caption: {
          "zh-HK": "等腰 △OAB 底角 ∠OBA = ∠OAB",
          en: "Base angles of isosceles △OAB: ∠OBA = ∠OAB",
        },
        polygons: [{ points: ["O", "A", "B"], tone: "secondary" }],
        segments: [
          { a: "O", b: "A", tone: "secondary", tickCount: 1, tickPos: 0.62 },
          { a: "O", b: "B", tone: "auxiliary", dashed: true, tickCount: 1, tickPos: 0.62 },
          { a: "A", b: "B", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "O",
            arm2: "A",
            tone: "secondary",
            radius: 88,
            label: "∠OBA",
            labelOffset: [1, 0],
          },
          {
            vertex: "A",
            arm1: "O",
            arm2: "B",
            tone: "secondary",
            radius: 88,
            label: "∠OAB",
            labelOffset: [1, -1],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "O", arm2: "A", radius: 88 },
            to: { kind: "angle", vertex: "A", arm1: "O", arm2: "B", radius: 88 },
            tone: "secondary",
            dashed: true,
            curve: -14,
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
    {
      id: "s6-tan-perp",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "最後鎖定切點 $A$：切線 $DE$ 垂直半徑 $OA$ 成 $90^{\\circ}$，扣去已知 $68^{\\circ}$ 便得 $\\angle OAB$，路線全通！",
        en: "Finally at tangent point $A$: tangent $DE \\perp$ radius $OA$ gives $90^{\\circ}$; subtracting given $68^{\\circ}$ unlocks $\\angle OAB$!",
      },
      formula: {
        "zh-HK":
          "$OA \\perp DE \\Longrightarrow \\angle OAD = 90^{\\circ},\\; \\angle OAB = 90^{\\circ} - \\angle BAD$",
        en: "$OA \\perp DE \\Longrightarrow \\angle OAD = 90^{\\circ},\\; \\angle OAB = 90^{\\circ} - \\angle BAD$",
      },
      highlight: {
        id: "h-s6-tan-perp",
        caption: {
          "zh-HK": "切線垂直於半徑 OA ⊥ DE 得 ∠OAD = 90°",
          en: "Tangent perpendicular to radius: OA ⊥ DE gives ∠OAD = 90°",
        },
        segments: [
          {
            a: "D",
            b: "E",
            tone: "primary",
            label: { "zh-HK": "切線", en: "Tangent" },
            labelOffset: [92, 20],
          },
          { a: "O", b: "A", tone: "primary" },
          { a: "A", b: "B", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "O",
            arm2: "D",
            tone: "secondary",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [-69, -69],
          },
          {
            vertex: "A",
            arm1: "O",
            arm2: "D",
            tone: "secondary",
            radius: 120,
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "primary",
            radius: 32,
            label: "68°",
          },
          {
            vertex: "A",
            arm1: "O",
            arm2: "B",
            tone: "secondary",
            radius: 88,
            label: "∠OAB",
            labelOffset: [1, -1],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "切線垂直於半徑",
          en: "tangent ⊥ radius",
        },
        tone: "secondary",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "A",
            arm1: "O",
            arm2: "D",
            tone: "secondary",
            rightAngle: true,
            radius: 16,
          },
        ],
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-oab",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 1 步：由切線垂直於半徑得 $\\angle OAD = 90^{\\circ}$，減去已知 $\\angle BAD = 68^{\\circ}$，算出 $\\angle OAB$。",
        en: "Step 1: Since tangent $\\perp$ radius gives $\\angle OAD = 90^{\\circ}$, subtract given $\\angle BAD = 68^{\\circ}$ to find $\\angle OAB$.",
      },
      formula: {
        "zh-HK": "$\\angle OAB = 90^{\\circ} - 68^{\\circ} = 22^{\\circ}$",
        en: "$\\angle OAB = 90^{\\circ} - 68^{\\circ} = 22^{\\circ}$",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "O", arm2: "D" },
      ],
      highlight: {
        id: "h-f1-oab",
        caption: {
          "zh-HK": "切線垂直半徑算出 ∠OAB = 22°",
          en: "Tangent ⊥ radius gives ∠OAB = 22°",
        },
        segments: [
          { a: "D", b: "E", tone: "derived" },
          { a: "O", b: "A", tone: "derived" },
          { a: "A", b: "B", tone: "derived" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "O",
            arm2: "D",
            tone: "secondary",
            rightAngle: true,
            radius: 16,
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "primary",
            radius: 32,
            label: "68°",
          },
          {
            vertex: "A",
            arm1: "O",
            arm2: "B",
            tone: "derived",
            radius: 74,
            label: "22°",
          },
          {
            vertex: "A",
            arm1: "O",
            arm2: "D",
            tone: "secondary",
            radius: 104,
            label: "90°",
          },
        ],
      },
      callout: {
        theorem: {
          zh: "切線垂直於半徑",
          en: "tangent ⊥ radius",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "A",
            arm1: "O",
            arm2: "B",
            tone: "derived",
            radius: 74,
            label: "22°",
          },
        ],
      },
    },
    {
      id: "f2-oba",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 2 步：在等腰 $\\triangle OAB$ 中（$OA = OB$），由等腰三角形底角相等，把 $22^{\\circ}$ 搬上 $\\angle OBA$。",
        en: "Step 2: In isosceles $\\triangle OAB$ ($OA = OB$), equal base angles carry $22^{\\circ}$ up to $\\angle OBA$.",
      },
      formula: {
        "zh-HK": "$OA = OB \\Longrightarrow \\angle OBA = \\angle OAB = 22^{\\circ}$",
        en: "$OA = OB \\Longrightarrow \\angle OBA = \\angle OAB = 22^{\\circ}$",
      },
      highlight: {
        id: "h-f2-oba",
        caption: {
          "zh-HK": "等腰 △OAB 底角傳遞 22° 至 ∠OBA",
          en: "Isosceles △OAB transfers 22° to ∠OBA",
        },
        polygons: [{ points: ["O", "A", "B"], tone: "derived" }],
        segments: [
          { a: "O", b: "A", tone: "derived", tickCount: 1, tickPos: 0.62 },
          { a: "O", b: "B", tone: "auxiliary", dashed: true, tickCount: 1, tickPos: 0.62 },
          { a: "A", b: "B", tone: "derived" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "O",
            arm2: "B",
            tone: "secondary",
            radius: 74,
            label: "22°",
          },
          {
            vertex: "B",
            arm1: "O",
            arm2: "A",
            tone: "derived",
            radius: 78,
            label: "22°",
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "O", arm2: "B", radius: 74 },
            to: { kind: "angle", vertex: "B", arm1: "O", arm2: "A", radius: 78 },
            tone: "derived",
            curve: 18,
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
          {
            vertex: "B",
            arm1: "O",
            arm2: "A",
            tone: "derived",
            radius: 78,
            label: "22°",
          },
        ],
      },
    },
    {
      id: "f3-obc",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 3 步：在等腰 $\\triangle OBC$ 中（$OB = OC$），同樣由等腰三角形底角相等，把 $26^{\\circ}$ 搬到 $\\angle OBC$。",
        en: "Step 3: In isosceles $\\triangle OBC$ ($OB = OC$), equal base angles carry $26^{\\circ}$ over to $\\angle OBC$.",
      },
      formula: {
        "zh-HK": "$OB = OC \\Longrightarrow \\angle OBC = \\angle BCO = 26^{\\circ}$",
        en: "$OB = OC \\Longrightarrow \\angle OBC = \\angle BCO = 26^{\\circ}$",
      },
      highlight: {
        id: "h-f3-obc",
        caption: {
          "zh-HK": "等腰 △OBC 底角傳遞 26° 至 ∠OBC",
          en: "Isosceles △OBC transfers 26° to ∠OBC",
        },
        polygons: [{ points: ["O", "B", "C"], tone: "derived" }],
        segments: [
          { a: "O", b: "B", tone: "auxiliary", dashed: true, tickCount: 1 },
          { a: "O", b: "C", tone: "derived", tickCount: 1 },
          { a: "B", b: "C", tone: "derived" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "B",
            arm2: "O",
            tone: "primary",
            radius: 46,
            label: "26°",
            labelOffset: [-4, 0],
          },
          {
            vertex: "B",
            arm1: "O",
            arm2: "C",
            tone: "derived",
            radius: 62,
            label: "26°",
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "B", arm2: "O", radius: 46 },
            to: { kind: "angle", vertex: "B", arm1: "O", arm2: "C", radius: 62 },
            tone: "derived",
            curve: -34,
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
          {
            vertex: "B",
            arm1: "O",
            arm2: "C",
            tone: "derived",
            radius: 62,
            label: "26°",
          },
        ],
      },
    },
    {
      id: "f4-final",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 4 步：在頂點 $B$ 把兩隻相鄰角合併，得出目標角 $\\angle ABC = 48^{\\circ}$！（選 B）",
        en: "Step 4: Combine the two adjacent angles at vertex $B$ to get target $\\angle ABC = 48^{\\circ}$! (Ans: B)",
      },
      formula: {
        "zh-HK":
          "$\\angle ABC = \\angle OBA + \\angle OBC = 22^{\\circ} + 26^{\\circ} = 48^{\\circ}$",
        en: "$\\angle ABC = \\angle OBA + \\angle OBC = 22^{\\circ} + 26^{\\circ} = 48^{\\circ}$",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "O", arm2: "B" },
        { kind: "angle", vertex: "A", arm1: "O", arm2: "D" },
      ],
      highlight: {
        id: "h-f4-final",
        caption: {
          "zh-HK": "合併得所求目標角 ∠ABC = 48°",
          en: "Sum to final answer ∠ABC = 48°",
        },
        segments: [
          { a: "A", b: "B", tone: "target" },
          { a: "B", b: "C", tone: "target" },
          { a: "O", b: "B", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "O",
            arm2: "A",
            tone: "derived",
            radius: 78,
            label: "22°",
          },
          {
            vertex: "B",
            arm1: "O",
            arm2: "C",
            tone: "derived",
            radius: 62,
            label: "26°",
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 112,
            label: "48°",
            labelOffset: [20, -18],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "合併得目標角", en: "Sum to target angle" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 112,
            label: "48°",
            labelOffset: [20, -18],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "輔助半徑", en: "Aux Radius" },
      text: {
        "zh-HK":
          "連輔助半徑 $OB$，把目標角拆成 $\\angle ABC = \\angle OBA + \\angle OBC$，同時湊出兩組等腰半徑（$OA = OB = OC$）",
        en: "Join auxiliary radius $OB$ to split $\\angle ABC = \\angle OBA + \\angle OBC$ and form two isosceles triangles ($OA = OB = OC$)",
      },
    },
    {
      badge: { zh: "切線垂直", en: "Tangent ⊥" },
      text: {
        "zh-HK":
          "由切線垂直於半徑得 $\\angle OAD = 90^{\\circ}$，扣去已知 $\\angle BAD = 68^{\\circ}$ 即接通 $\\angle OAB$",
        en: "By tangent $\\perp$ radius, $\\angle OAD = 90^{\\circ}$; subtracting given $\\angle BAD = 68^{\\circ}$ unlocks $\\angle OAB$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK":
      "圓形見「圓心＋切線＋孤立角頂 $B$」：補連輔助半徑 $OB$，切線垂直半徑切出 $22^{\\circ}$，再靠兩組等腰半徑把兩隻角搬到頂點 $B$ 一加即解！",
    en: "When a circle gives the centre, a tangent, and an unlinked vertex $B$, joining radius $OB$ pairs tangent $\\perp$ radius with two isosceles radius triangles to solve $\\angle ABC$ directly.",
  },
};
