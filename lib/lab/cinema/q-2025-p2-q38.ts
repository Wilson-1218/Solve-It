import type { LabPrototype } from "../types.ts";

export const Q_2025_P2_Q38: LabPrototype = {
  id: "dse-2025-p2-q38",
  questionId: "dse-2025-p2-q38",
  wave: 5,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2025 P2 Q38 · 圓形求角 · 直徑與切線",
    en: "2025 P2 Q38 · Circle Angles · Diameter & Tangent",
  },
  topicTag: {
    "zh-HK": "cp-11 圓與切線",
    en: "cp-11 Circles & Tangents",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖中，", en: "In the figure, " },
    },
    {
      text: {
        "zh-HK": "$AC$ 為圓 $ABCD$ 的一條直徑",
        en: "$AC$ is a diameter of the circle $ABCD$",
      },
      givenId: "g-diameter",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "把 $AC$ 與 $BD$ 的交點記為 $E$",
        en: "Denote the point of intersection of $AC$ and $BD$ by $E$",
      },
      givenId: "g-intersect",
    },
    {
      text: { "zh-HK": "。已知 ", en: ". It is given that " },
    },
    {
      text: {
        "zh-HK": "$TD$ 為該圓在 $D$ 處的切線",
        en: "$TD$ is the tangent to the circle at $D$",
      },
      givenId: "g-tangent",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$\\angle BEC = 96^{\\circ}$", en: "$\\angle BEC = 96^{\\circ}$" },
      givenId: "g-bec",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$\\angle CDT = 41^{\\circ}$", en: "$\\angle CDT = 41^{\\circ}$" },
      givenId: "g-cdt",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle CDE =$", en: "$\\angle CDE =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-diameter": {
      id: "g-diameter",
      caption: { "zh-HK": "AC 為圓 ABCD 的直徑", en: "AC is a diameter of circle ABCD" },
      circles: [{ centerId: "O", tone: "primary" }],
      segments: [
        {
          a: "A",
          b: "C",
          tone: "primary",
          label: { "zh-HK": "直徑", en: "Diameter" },
          labelOffset: [-72, -32],
        },
      ],
      points: [
        { id: "A", tone: "primary" },
        { id: "C", tone: "primary" },
      ],
    },
    "g-intersect": {
      id: "g-intersect",
      caption: { "zh-HK": "直徑 AC 與弦 BD 相交於點 E", en: "Diameter AC and chord BD intersect at E" },
      segments: [
        { a: "A", b: "C", tone: "primary" },
        { a: "B", b: "D", tone: "primary" },
      ],
      points: [{ id: "E", tone: "primary" }],
    },
    "g-tangent": {
      id: "g-tangent",
      caption: { "zh-HK": "TD 切圓於點 D", en: "TD is tangent to the circle at D" },
      segments: [
        {
          a: "D",
          b: "T",
          tone: "primary",
          label: { "zh-HK": "切線", en: "Tangent" },
          labelOffset: [28, -14],
        },
      ],
      points: [
        { id: "D", tone: "primary" },
        { id: "T", tone: "primary" },
      ],
    },
    "g-bec": {
      id: "g-bec",
      caption: { "zh-HK": "題幹已知 ∠BEC = 96°", en: "Given ∠BEC = 96°" },
      segments: [
        { a: "B", b: "E", tone: "primary" },
        { a: "E", b: "C", tone: "primary" },
      ],
      angles: [
        { vertex: "E", arm1: "B", arm2: "C", tone: "primary", radius: 26, label: "96°" },
      ],
    },
    "g-cdt": {
      id: "g-cdt",
      caption: { "zh-HK": "題幹已知 ∠CDT = 41°", en: "Given ∠CDT = 41°" },
      segments: [
        { a: "C", b: "D", tone: "primary" },
        { a: "D", b: "T", tone: "primary" },
      ],
      angles: [
        { vertex: "D", arm1: "C", arm2: "T", tone: "primary", radius: 38, label: "41°" },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-cde",
    caption: { "zh-HK": "所求目標角 ∠CDE", en: "Target angle ∠CDE" },
    segments: [
      { a: "C", b: "D", tone: "target" },
      { a: "E", b: "D", tone: "target" },
    ],
    angles: [
      { vertex: "D", arm1: "C", arm2: "E", tone: "target", radius: 34, label: "?", labelOffset: [0, 4] },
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
        "zh-HK": "目標角 $\\angle CDE$ 在 $\\triangle CDE$ 內；$B, E, D$ 共線，外角 $\\angle BEC = 96^{\\circ}$ 已知，改求 $\\angle ECD$ 即可！",
        en: "Target $\\angle CDE$ lies in $\\triangle CDE$; since $B, E, D$ is a line with exterior $\\angle BEC = 96^{\\circ}$, finding $\\angle ECD$ solves it!",
      },
      formula: {
        "zh-HK": "$\\angle CDE = \\angle BEC - \\angle ECD \\quad (\\text{先轉求 } \\angle ECD = \\angle ACD)$",
        en: "$\\angle CDE = \\angle BEC - \\angle ECD \\quad (\\text{find } \\angle ECD = \\angle ACD \\text{ first})$",
      },
      highlight: {
        id: "h-s1-target",
        caption: { "zh-HK": "由 △CDE 外角轉求 ∠ECD", en: "Exterior angle of △CDE shifts goal to ∠ECD" },
        polygons: [{ points: ["C", "D", "E"], tone: "secondary" }],
        segments: [
          { a: "C", b: "D", tone: "target" },
          { a: "E", b: "D", tone: "target" },
          { a: "E", b: "C", tone: "secondary" },
          { a: "B", b: "E", tone: "primary" },
        ],
        angles: [
          { vertex: "D", arm1: "C", arm2: "E", tone: "target", radius: 34, label: "∠CDE", labelOffset: [-4, 4] },
          { vertex: "E", arm1: "B", arm2: "C", tone: "primary", radius: 26, label: "96°" },
          { vertex: "C", arm1: "E", arm2: "D", tone: "secondary", radius: 34, label: "∠ECD" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "C", arm2: "E", radius: 34, offset: [-6, 10] },
            to: { kind: "angle", vertex: "C", arm1: "E", arm2: "D", radius: 34, offset: [-4, -10] },
            tone: "target",
            dashed: true,
            curve: 34,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形外角",
          en: "ext. ∠ of △",
        },
        tone: "secondary",
      },
      persistOverlay: {
        angles: [
          { vertex: "E", arm1: "B", arm2: "C", tone: "primary", radius: 26, label: "96°" },
          { vertex: "D", arm1: "C", arm2: "T", tone: "primary", radius: 38, label: "41°" },
        ],
      },
    },
    {
      id: "s2-cp-aux",
      phase: "setup",
      subtitle: {
        "zh-HK": "現在目標變成 $\\angle ACD$。題幹還有直徑 $AC$ 與切線 $TD$ 未用，缺一條弦來圍成內接三角形！",
        en: "Our sub-goal is now $\\angle ACD$. Diameter $AC$ and tangent $TD$ are still unused—one chord closes an inscribed triangle!",
      },
      formula: {
        "zh-HK": "子目標：$\\angle ACD$（想想連哪條弦能同時用上直徑 $AC$ 與切線 $TD$？）",
        en: "Sub-goal: $\\angle ACD$ (which chord connects diameter $AC$ with tangent $TD$?)",
      },
      highlight: {
        id: "h-s2-cp-aux",
        caption: { "zh-HK": "鎖定子目標 ∠ACD 與直徑 AC、切線 TD", en: "Focus on ∠ACD, diameter AC, and tangent TD" },
        segments: [
          {
            a: "A",
            b: "C",
            tone: "primary",
            label: { "zh-HK": "直徑", en: "Diameter" },
            labelOffset: [-72, -32],
          },
          { a: "D", b: "C", tone: "secondary" },
          {
            a: "D",
            b: "T",
            tone: "primary",
            label: { "zh-HK": "切線", en: "Tangent" },
            labelOffset: [28, -14],
          },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "D", tone: "secondary", radius: 34, label: "∠ACD" },
          { vertex: "D", arm1: "C", arm2: "T", tone: "primary", radius: 38, label: "41°" },
        ],
      },
      callout: {
        custom: { "zh-HK": "尋找關鍵輔助弦", en: "Find the key chord" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2025-q38-aux",
        prompt: {
          "zh-HK": "動動腦：連哪條輔助弦，可以同時串起直徑 $AC$、弦 $CD$ 與切線 $TD$？",
          en: "Think: which auxiliary chord links diameter $AC$, chord $CD$, and tangent $TD$ together?",
        },
        options: [
          {
            id: "opt-ab",
            label: { "zh-HK": "連弦 $AB$", en: "Join chord $AB$" },
            correct: false,
            hint: {
              "zh-HK": "連 $AB$ 會構成頂點在 $B$ 的角，沒連上切點 $D$，再看看哪條弦能把 $A, C, D$ 圍成三角形？",
              en: "$AB$ meets at $B$ rather than tangent point $D$—which chord closes a triangle with $A, C, D$?",
            },
          },
          {
            id: "opt-bc",
            label: { "zh-HK": "連弦 $BC$", en: "Join chord $BC$" },
            correct: false,
            hint: {
              "zh-HK": "連 $BC$ 雖然接上直徑 $AC$，卻與切點 $D$ 及 $41^{\\circ}$ 無關，試試連向點 $D$！",
              en: "$BC$ touches diameter $AC$ but misses tangent point $D$ and $41^{\\circ}$—try joining to $D$!",
            },
          },
          {
            id: "opt-ad",
            label: { "zh-HK": "連弦 $AD$", en: "Join chord $AD$" },
            correct: true,
            hint: {
              "zh-HK": "答對！連 $AD$ 立刻圍出 $\\triangle ACD$，直徑 $AC$ 與切線 $TD$ 同時啟動！",
              en: "Spot on! Joining $AD$ closes $\\triangle ACD$, activating both diameter $AC$ and tangent $TD$!",
            },
          },
        ],
      },
    },
    {
      id: "s3-aux-ad",
      phase: "setup",
      subtitle: {
        "zh-HK": "先畫出關鍵輔助線：連接弦 $AD$，圍出以直徑 $AC$ 為斜邊、接住切點 $D$ 的 $\\triangle ACD$。",
        en: "Draw the key auxiliary line: join chord $AD$ to close $\\triangle ACD$ on diameter $AC$ at tangent point $D$.",
      },
      formula: {
        "zh-HK": "作輔助弦 $AD$（連起直徑端點 $A$ 與切點 $D$）",
        en: "Construct auxiliary chord $AD$ (connecting diameter endpoint $A$ and tangent point $D$)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "A", b: "D", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s3-aux-ad",
        caption: { "zh-HK": "作輔助線 AD", en: "Draw auxiliary chord AD" },
        segments: [
          {
            a: "A",
            b: "D",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 AD", en: "Join AD" },
            labelOffset: [0, -18],
          },
          { a: "A", b: "C", tone: "primary" },
          { a: "D", b: "C", tone: "primary" },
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
            labelOffset: [0, -18],
          },
        ],
      },
    },
    {
      id: "s4-tri-acd",
      phase: "setup",
      subtitle: {
        "zh-HK": "鎖定 $\\triangle ACD$：要求 $\\angle ACD$，拆成先找另外兩隻角 $\\angle ADC$ 與 $\\angle CAD$。",
        en: "In $\\triangle ACD$, finding $\\angle ACD$ splits into finding the other two angles $\\angle ADC$ and $\\angle CAD$.",
      },
      formula: {
        "zh-HK": "$\\angle ACD = 180^{\\circ} - \\angle ADC - \\angle CAD$",
        en: "$\\angle ACD = 180^{\\circ} - \\angle ADC - \\angle CAD$",
      },
      highlight: {
        id: "h-s4-tri-acd",
        caption: { "zh-HK": "鎖定 △ACD 內角和", en: "Angle sum of △ACD" },
        polygons: [{ points: ["A", "C", "D"], tone: "secondary" }],
        segments: [
          { a: "A", b: "C", tone: "primary" },
          { a: "D", b: "C", tone: "primary" },
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "D", tone: "secondary", radius: 34, label: "∠ACD" },
          { vertex: "D", arm1: "A", arm2: "C", tone: "primary", radius: 24, label: "∠ADC", labelOffset: [-7, -7] },
          { vertex: "A", arm1: "D", arm2: "C", tone: "primary", radius: 38, label: "∠CAD" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "A", arm2: "D", radius: 34, offset: [-2, -12] },
            to: { kind: "angle", vertex: "D", arm1: "A", arm2: "C", radius: 24, offset: [-12, 10] },
            tone: "secondary",
            dashed: true,
            curve: -34,
          },
          {
            from: { kind: "angle", vertex: "C", arm1: "A", arm2: "D", radius: 34, offset: [-16, -8] },
            to: { kind: "angle", vertex: "A", arm1: "D", arm2: "C", radius: 38, offset: [16, 8] },
            tone: "secondary",
            dashed: true,
            curve: 46,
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
      id: "s5-semi-circle",
      phase: "setup",
      subtitle: {
        "zh-HK": "先找 $\\angle ADC$：因為 $AC$ 是圓的直徑，半圓上的圓周角必為直角 $90^{\\circ}$！",
        en: "First find $\\angle ADC$: since $AC$ is a diameter, the angle in a semi-circle is $90^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$AC \\text{ 為直徑} \\Longrightarrow \\angle ADC = 90^{\\circ}$",
        en: "$AC \\text{ is a diameter} \\Longrightarrow \\angle ADC = 90^{\\circ}$",
      },
      highlight: {
        id: "h-s5-semi-circle",
        caption: { "zh-HK": "直徑 AC 所對半圓上的圓周角 ∠ADC = 90°", en: "Angle in semi-circle on diameter AC: ∠ADC = 90°" },
        segments: [
          {
            a: "A",
            b: "C",
            tone: "primary",
            label: { "zh-HK": "直徑", en: "Diameter" },
            labelOffset: [-72, -32],
          },
          { a: "D", b: "C", tone: "primary" },
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            rightAngle: true,
            label: "90°",
            labelOffset: [-7, -7],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "半圓上的圓周角",
          en: "∠ in semi-circle",
        },
        tone: "primary",
      },
    },
    {
      id: "s6-alt-seg",
      phase: "setup",
      subtitle: {
        "zh-HK": "再找 $\\angle CAD$：切線 $TD$ 與弦 $CD$ 夾出已知 $\\angle CDT = 41^{\\circ}$，正好等於對面弓形的 $\\angle CAD$，路線全通！",
        en: "Next find $\\angle CAD$: tangent $TD$ and chord $CD$ form given $\\angle CDT = 41^{\\circ}$, equaling $\\angle CAD$ in the alternate segment!",
      },
      formula: {
        "zh-HK": "$\\angle CAD \\Longleftarrow \\angle CDT = 41^{\\circ} \\quad (\\text{可進下半場順推！})$",
        en: "$\\angle CAD \\Longleftarrow \\angle CDT = 41^{\\circ} \\quad (\\text{ready to solve forward!})$",
      },
      highlight: {
        id: "h-s6-alt-seg",
        caption: { "zh-HK": "交錯弓形的圓周角 ∠CAD = ∠CDT", en: "Angle in the alternate segment ∠CAD = ∠CDT" },
        polygons: [{ points: ["A", "C", "D"], tone: "secondary", dashed: true }],
        segments: [
          {
            a: "D",
            b: "T",
            tone: "secondary",
            label: { "zh-HK": "切線", en: "Tangent" },
            labelOffset: [28, -14],
          },
          { a: "D", b: "C", tone: "secondary" },
          { a: "A", b: "C", tone: "secondary" },
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "C", tone: "secondary", radius: 38, label: "∠CAD" },
          { vertex: "D", arm1: "C", arm2: "T", tone: "primary", radius: 38, label: "41°" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "D", arm2: "C", radius: 38, offset: [6, 11] },
            to: { kind: "angle", vertex: "D", arm1: "C", arm2: "T", radius: 38, offset: [2, 14] },
            tone: "secondary",
            dashed: true,
            curve: 45,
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
      id: "f1-semi-circle",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：$AC$ 是圓的直徑，由半圓上的圓周角，立刻得 $\\angle ADC = 90^{\\circ}$。",
        en: "Step 1: Since $AC$ is a diameter, the angle in a semi-circle gives $\\angle ADC = 90^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle ADC = 90^{\\circ}$",
        en: "$\\angle ADC = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f1-semi-circle",
        caption: { "zh-HK": "半圓上的圓周角得 ∠ADC = 90°", en: "Angle in semi-circle gives ∠ADC = 90°" },
        segments: [
          { a: "A", b: "C", tone: "derived" },
          { a: "D", b: "C", tone: "derived" },
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "C",
            tone: "derived",
            rightAngle: true,
            label: "90°",
            labelOffset: [-7, -7],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "半圓上的圓周角",
          en: "∠ in semi-circle",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "C",
            tone: "derived",
            rightAngle: true,
            label: "90°",
            labelOffset: [-7, -7],
          },
        ],
      },
    },
    {
      id: "f2-alt-seg",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：由交錯弓形的圓周角，把切線 $TD$ 與弦 $CD$ 夾出的 $41^{\\circ}$ 搬去 $\\angle CAD$。",
        en: "Step 2: By angle in the alternate segment, transfer $41^{\\circ}$ from $\\angle CDT$ across to $\\angle CAD$.",
      },
      formula: {
        "zh-HK": "$\\angle CAD = \\angle CDT = 41^{\\circ}$",
        en: "$\\angle CAD = \\angle CDT = 41^{\\circ}$",
      },
      highlight: {
        id: "h-f2-alt-seg",
        caption: { "zh-HK": "交錯弓形的圓周角傳遞 41° 至 ∠CAD", en: "Alternate segment transfers 41° to ∠CAD" },
        polygons: [{ points: ["A", "C", "D"], tone: "secondary", dashed: true }],
        segments: [
          { a: "D", b: "T", tone: "derived" },
          { a: "D", b: "C", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "D", arm1: "C", arm2: "T", tone: "primary", radius: 38, label: "41°" },
          { vertex: "A", arm1: "D", arm2: "C", tone: "derived", radius: 38, label: "41°" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "C", arm2: "T", radius: 38, offset: [2, 14] },
            to: { kind: "angle", vertex: "A", arm1: "D", arm2: "C", radius: 38, offset: [6, 11] },
            tone: "derived",
            curve: -45,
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
          { vertex: "A", arm1: "D", arm2: "C", tone: "derived", radius: 38, label: "41°" },
        ],
      },
    },
    {
      id: "f3-acd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在 $\\triangle ACD$ 內用三角形內角和，算出 $\\angle ACD$（即 $\\angle ECD$）。",
        en: "Step 3: Apply the angle sum of $\\triangle ACD$ to find $\\angle ACD$ (i.e. $\\angle ECD$).",
      },
      formula: {
        "zh-HK": "$\\angle ACD = 180^{\\circ} - 90^{\\circ} - 41^{\\circ} = 49^{\\circ}$",
        en: "$\\angle ACD = 180^{\\circ} - 90^{\\circ} - 41^{\\circ} = 49^{\\circ}$",
      },
      highlight: {
        id: "h-f3-acd",
        caption: { "zh-HK": "△ACD 內角和算出 ∠ACD = 49°", en: "Angle sum of △ACD gives ∠ACD = 49°" },
        polygons: [{ points: ["A", "C", "D"], tone: "derived" }],
        segments: [
          { a: "A", b: "C", tone: "derived" },
          { a: "D", b: "C", tone: "derived" },
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            rightAngle: true,
            label: "90°",
            labelOffset: [-7, -7],
          },
          { vertex: "A", arm1: "D", arm2: "C", tone: "secondary", radius: 38, label: "41°" },
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 34, label: "49°" },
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
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 34, label: "49°" },
        ],
      },
    },
    {
      id: "f4-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：在 $\\triangle CDE$ 中，$\\angle BEC = 96^{\\circ}$ 是外角，相減即得目標角 $\\angle CDE$！（選 A）",
        en: "Step 4: In $\\triangle CDE$, exterior $\\angle BEC = 96^{\\circ}$ minus $\\angle ECD = 49^{\\circ}$ gives target $\\angle CDE$! (Ans: A)",
      },
      formula: {
        "zh-HK": "$\\angle CDE = \\angle BEC - \\angle ECD = 96^{\\circ} - 49^{\\circ} = 47^{\\circ}$",
        en: "$\\angle CDE = \\angle BEC - \\angle ECD = 96^{\\circ} - 49^{\\circ} = 47^{\\circ}$",
      },
      highlight: {
        id: "h-f4-final",
        caption: { "zh-HK": "得出所求角 ∠CDE = 47°", en: "Final answer ∠CDE = 47°" },
        polygons: [{ points: ["C", "D", "E"], tone: "derived" }],
        segments: [
          { a: "C", b: "D", tone: "target" },
          { a: "E", b: "D", tone: "target" },
          { a: "E", b: "C", tone: "derived" },
          { a: "B", b: "E", tone: "primary" },
        ],
        angles: [
          { vertex: "E", arm1: "B", arm2: "C", tone: "primary", radius: 26, label: "96°" },
          { vertex: "C", arm1: "E", arm2: "D", tone: "derived", radius: 34, label: "49°" },
          { vertex: "D", arm1: "C", arm2: "E", tone: "target", radius: 34, label: "47°", labelOffset: [0, 4] },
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
        { kind: "angle", vertex: "D", arm1: "A", arm2: "C" },
      ],
      persistOverlay: {
        angles: [
          { vertex: "D", arm1: "C", arm2: "E", tone: "target", radius: 34, label: "47°", labelOffset: [0, 4] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "輔助弦", en: "Aux Chord" },
      text: {
        "zh-HK": "連輔助弦 $AD$（圍出 $\\triangle ACD$，同時啟動直徑 $AC$ 的半圓直角與切線 $TD$ 的交錯弓形角）",
        en: "Join auxiliary chord $AD$ (closing $\\triangle ACD$ to unlock both the semi-circle right angle on $AC$ and the alternate-segment angle at $TD$)",
      },
    },
    {
      badge: { zh: "外角轉求", en: "Ext. Angle" },
      text: {
        "zh-HK": "在 $\\triangle CDE$ 中以外角 $\\angle BEC = 96^{\\circ}$ 連通 $\\angle CDE$ 與 $\\angle ECD$（即 $\\angle ACD$）",
        en: "Use exterior $\\angle BEC = 96^{\\circ}$ of $\\triangle CDE$ to link target $\\angle CDE$ directly with $\\angle ECD$ (i.e. $\\angle ACD$)",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓形同時出現「直徑＋切線」：連起直徑另一端與切點的輔助弦 $AD$，一舉拿下 $90^{\\circ}$ 與交錯弓形的圓周角，再靠三角形外角收尾，全程零方程！",
    en: "When a circle pairs a diameter with a tangent, joining the diameter endpoint to the point of tangency ($AD$) unlocks both $90^{\\circ}$ and the alternate-segment angle, finishing via an exterior angle with zero algebra.",
  },
};
