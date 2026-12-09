import type { LabPrototype } from "../types.ts";

export const Q_2017_P2_Q21: LabPrototype = {
  id: "dse-2017-p2-q21",
  questionId: "dse-2017-p2-q21",
  wave: 9,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2017 P2 Q21 · 圓形求角 · 直徑與圓內接四邊形",
    en: "2017 P2 Q21 · Circle Angles · Diameter & Cyclic Quad",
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
      text: {
        "zh-HK": "$AD$ 為圓 $ABCDE$ 的直徑",
        en: "$AD$ is a diameter of the circle $ABCDE$",
      },
      givenId: "g-diameter",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$BC = CD$", en: "$BC = CD$" },
      givenId: "g-equal-chords",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$\\angle ABC = 110^{\\circ}$",
        en: "$\\angle ABC = 110^{\\circ}$",
      },
      givenId: "g-abc",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle BED =$", en: "$\\angle BED =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-diameter": {
      id: "g-diameter",
      caption: {
        "zh-HK": "AD 為圓 ABCDE 的直徑",
        en: "AD is a diameter of circle ABCDE",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      segments: [
        {
          a: "A",
          b: "D",
          tone: "primary",
          label: { "zh-HK": "直徑", en: "Diameter" },
          labelOffset: [-58, 18],
        },
      ],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
        { id: "E", tone: "primary" },
      ],
    },
    "g-equal-chords": {
      id: "g-equal-chords",
      caption: {
        "zh-HK": "題幹已知等弦 BC = CD",
        en: "Given equal chords BC = CD",
      },
      segments: [
        { a: "B", b: "C", tone: "primary", tickCount: 1 },
        { a: "C", b: "D", tone: "primary", tickCount: 1 },
      ],
    },
    "g-abc": {
      id: "g-abc",
      caption: {
        "zh-HK": "題幹已知 ∠ABC = 110°",
        en: "Given ∠ABC = 110°",
      },
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "B", b: "C", tone: "primary" },
      ],
      angles: [
        {
          vertex: "B",
          arm1: "A",
          arm2: "C",
          tone: "primary",
          radius: 30,
          label: "110°",
          labelOffset: [-2, 6],
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-bed",
    caption: { "zh-HK": "所求目標角 ∠BED", en: "Target angle ∠BED" },
    segments: [
      { a: "E", b: "B", tone: "target" },
      { a: "E", b: "D", tone: "target" },
    ],
    angles: [
      {
        vertex: "E",
        arm1: "B",
        arm2: "D",
        tone: "target",
        radius: 30,
        label: "?",
        labelOffset: [0, 4],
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
      id: "s1-target-cyclic",
      phase: "setup",
      subtitle: {
        "zh-HK": "目標角 $\\angle BED$ 落在圓內接四邊形 $BCDE$ 內，對角互補，把求 $\\angle BED$ 轉成先找對角 $\\angle BCD$！",
        en: "Target $\\angle BED$ lies in cyclic quadrilateral $BCDE$; opposite angles are supplementary, turning the goal into finding $\\angle BCD$!",
      },
      formula: {
        "zh-HK": "$\\angle BED + \\angle BCD = 180^{\\circ} \\implies \\text{轉求 } \\angle BCD$",
        en: "$\\angle BED + \\angle BCD = 180^{\\circ} \\implies \\text{find } \\angle BCD \\text{ first}$",
      },
      highlight: {
        id: "h-s1-target-cyclic",
        caption: {
          "zh-HK": "圓內接四邊形 BCDE 對角互補，轉求 ∠BCD",
          en: "Opposite angles of cyclic quad BCDE link ∠BED to ∠BCD",
        },
        polygons: [{ points: ["B", "C", "D", "E"], tone: "secondary" }],
        segments: [
          { a: "B", b: "C", tone: "secondary", tickCount: 1 },
          { a: "C", b: "D", tone: "secondary", tickCount: 1 },
          { a: "D", b: "E", tone: "target" },
          { a: "B", b: "E", tone: "target" },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "B",
            arm2: "D",
            tone: "target",
            radius: 30,
            label: "?",
            labelOffset: [0, 4],
          },
          {
            vertex: "C",
            arm1: "B",
            arm2: "D",
            tone: "secondary",
            radius: 32,
            label: "∠BCD",
            labelOffset: [-4, 6],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "E", arm1: "B", arm2: "D", radius: 30 },
            to: { kind: "angle", vertex: "C", arm1: "B", arm2: "D", radius: 32 },
            tone: "target",
            dashed: true,
            curve: 30,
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
      persistOverlay: {
        segments: [
          { a: "B", b: "C", tone: "primary", strokeHidden: true, tickCount: 1 },
          { a: "C", b: "D", tone: "primary", strokeHidden: true, tickCount: 1 },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "primary",
            radius: 30,
            label: "110°",
            labelOffset: [-2, 6],
          },
        ],
      },
    },
    {
      id: "s2-need-chord",
      phase: "setup",
      subtitle: {
        "zh-HK": "想找 $\\angle BCD$，兩旁正好是已知等弦 $BC = CD$，下方還有未用上的直徑 $AD$ 與 $\\angle ABC = 110^{\\circ}$。",
        en: "To find $\\angle BCD$, notice equal chords $BC = CD$ on its sides, plus unused diameter $AD$ and $\\angle ABC = 110^{\\circ}$.",
      },
      formula: {
        "zh-HK": "目標橋樑：$\\angle BCD$（怎樣同時用上 $BC = CD$ 與直徑 $AD$？）",
        en: "Bridge goal: $\\angle BCD$ (how to connect $BC = CD$ with diameter $AD$?)",
      },
      highlight: {
        id: "h-s2-need-chord",
        caption: {
          "zh-HK": "觀察未用上的等弦 BC = CD 與直徑 AD",
          en: "Observe unused equal chords BC = CD and diameter AD",
        },
        segments: [
          {
            a: "A",
            b: "D",
            tone: "primary",
            label: { "zh-HK": "直徑", en: "Diameter" },
            labelOffset: [-58, 18],
          },
          { a: "B", b: "C", tone: "primary", tickCount: 1 },
          { a: "C", b: "D", tone: "primary", tickCount: 1 },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "B",
            arm2: "D",
            tone: "secondary",
            radius: 32,
            label: "∠BCD",
            labelOffset: [-4, 6],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "primary",
            radius: 30,
            label: "110°",
            labelOffset: [-2, 6],
          },
        ],
      },
      callout: {
        custom: {
          "zh-HK": "連結等弦與直徑",
          en: "Link equal chords & diameter",
        },
        tone: "primary",
      },
      checkpoint: {
        id: "cp-2017-q21-aux",
        prompt: {
          "zh-HK": "動動腦：連哪條輔助弦，可同時把 $BC = CD$ 圍成等腰三角形，並借直徑 $AD$ 造出直角？",
          en: "Think: which chord closes $BC = CD$ into an isosceles triangle and unlocks a right angle on diameter $AD$?",
        },
        options: [
          {
            id: "opt-ac",
            label: { "zh-HK": "連弦 $AC$", en: "Join chord $AC$" },
            correct: false,
            hint: {
              "zh-HK": "連 $AC$ 會把待求的 $\\angle BCD$ 切開，也無法把等弦 $BC = CD$ 圍成三角形。",
              en: "Joining $AC$ splits our target bridge $\\angle BCD$ and does not close $BC = CD$ into a triangle.",
            },
          },
          {
            id: "opt-ce",
            label: { "zh-HK": "連弦 $CE$", en: "Join chord $CE$" },
            correct: false,
            hint: {
              "zh-HK": "弦 $CE$ 並未連接直徑 $AD$ 的端點，既用不上直徑，又把 $\\angle BCD$ 切開了。",
              en: "Chord $CE$ touches neither diameter endpoint $A$ nor $D$, and splits $\\angle BCD$.",
            },
          },
          {
            id: "opt-bd",
            label: { "zh-HK": "連弦 $BD$", en: "Join chord $BD$" },
            correct: true,
            hint: {
              "zh-HK": "答對！連起 $BD$ 既把 $BC = CD$ 圍成等腰 $\\triangle BCD$，又立刻與直徑 $AD$ 組成直角 $\\angle ABD$！",
              en: "Spot on! Joining $BD$ closes $BC = CD$ into isosceles $\\triangle BCD$ and forms right angle $\\angle ABD$ on diameter $AD$!",
            },
          },
        ],
      },
    },
    {
      id: "s3-aux-bd-isos",
      phase: "setup",
      subtitle: {
        "zh-HK": "連起輔助弦 $BD$！因 $BC = CD$，$\\triangle BCD$ 為等腰三角形，兩底角 $\\angle BDC = \\angle CBD$，只須先求 $\\angle CBD$！",
        en: "Join auxiliary chord $BD$! Since $BC = CD$, $\\triangle BCD$ is isosceles with $\\angle BDC = \\angle CBD$, so finding $\\angle CBD$ unlocks $\\angle BCD$!",
      },
      formula: {
        "zh-HK": "$BC = CD \\implies \\angle BDC = \\angle CBD \\implies \\text{轉求 } \\angle CBD$",
        en: "$BC = CD \\implies \\angle BDC = \\angle CBD \\implies \\text{find } \\angle CBD$",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "B", b: "D", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s3-aux-bd-isos",
        caption: {
          "zh-HK": "作輔助弦 BD 圍出等腰 △BCD，轉求底角 ∠CBD",
          en: "Draw aux chord BD to form isosceles △BCD and target base angle ∠CBD",
        },
        polygons: [{ points: ["B", "C", "D"], tone: "secondary" }],
        segments: [
          { a: "B", b: "C", tone: "primary", tickCount: 1 },
          { a: "C", b: "D", tone: "primary", tickCount: 1 },
          {
            a: "B",
            b: "D",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 BD", en: "Join BD" },
            labelOffset: [-12, 18],
          },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "B",
            arm2: "D",
            tone: "secondary",
            radius: 30,
            label: "∠BCD",
            labelOffset: [-4, 4],
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "D",
            tone: "secondary",
            radius: 44,
            doubleArc: true,
            label: "∠CBD",
            labelOffset: [8, 0],
          },
          {
            vertex: "D",
            arm1: "B",
            arm2: "C",
            tone: "secondary",
            radius: 44,
            doubleArc: true,
            label: "∠BDC",
            labelOffset: [-8, -2],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "B", arm2: "D", radius: 30 },
            to: { kind: "angle", vertex: "B", arm1: "C", arm2: "D", radius: 44 },
            tone: "secondary",
            dashed: true,
            curve: -16,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
      ],
      callout: {
        theorem: {
          zh: "等腰三角形底角",
          en: "base ∠s, isos. △",
        },
        tone: "secondary",
      },
      persistOverlay: {
        segments: [{ a: "B", b: "D", tone: "auxiliary", dashed: true }],
      },
    },
    {
      id: "s4-semi-circle",
      phase: "setup",
      subtitle: {
        "zh-HK": "再看輔助弦 $BD$ 與直徑 $AD$：半圓上的圓周角必為直角，直接鎖定 $\\angle ABD = 90^{\\circ}$！",
        en: "Now pair chord $BD$ with diameter $AD$: the angle in a semi-circle is always a right angle, locking $\\angle ABD = 90^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$AD \\text{ 為直徑} \\implies \\angle ABD = 90^{\\circ}$",
        en: "$AD \\text{ is a diameter} \\implies \\angle ABD = 90^{\\circ}$",
      },
      highlight: {
        id: "h-s4-semi-circle",
        caption: {
          "zh-HK": "直徑 AD 所對半圓上的圓周角 ∠ABD = 90°",
          en: "Angle in semi-circle on diameter AD: ∠ABD = 90°",
        },
        segments: [
          {
            a: "A",
            b: "D",
            tone: "primary",
            label: { "zh-HK": "直徑", en: "Diameter" },
            labelOffset: [-58, 18],
          },
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            rightAngle: true,
            label: "90°",
            labelOffset: [-6, 4],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
      ],
      callout: {
        theorem: {
          zh: "半圓上的圓周角",
          en: "∠ in semi-circle",
        },
        tone: "primary",
      },
    },
    {
      id: "s5-split-plan",
      phase: "setup",
      subtitle: {
        "zh-HK": "在頂點 $B$，已知 $\\angle ABC = 110^{\\circ}$ 正好由 $\\angle ABD = 90^{\\circ}$ 與 $\\angle CBD$ 組成，兩角相減即接通全線！",
        en: "At vertex $B$, given $\\angle ABC = 110^{\\circ}$ splits into $\\angle ABD = 90^{\\circ}$ and $\\angle CBD$ — subtracting them closes the entire route!",
      },
      formula: {
        "zh-HK": "$\\angle CBD = \\angle ABC - \\angle ABD \\implies \\text{路線全通，準備順推！}$",
        en: "$\\angle CBD = \\angle ABC - \\angle ABD \\implies \\text{route closed, solve forward!}$",
      },
      highlight: {
        id: "h-s5-split-plan",
        caption: {
          "zh-HK": "頂點 B 拆開 ∠ABC = ∠ABD + ∠CBD，路線全通",
          en: "Split ∠ABC = ∠ABD + ∠CBD at B — route closed",
        },
        segments: [
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "C", tone: "primary" },
          { a: "B", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "primary",
            rightAngle: true,
            label: "90°",
            labelOffset: [-6, 4],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "primary",
            radius: 66,
            label: "110°",
            labelOffset: [4, 4],
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "D",
            tone: "secondary",
            radius: 44,
            label: "∠CBD",
            labelOffset: [8, 0],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
      ],
      callout: {
        custom: {
          "zh-HK": "路線全通：同頂點拆角",
          en: "Route closed: split ∠ at B",
        },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-semi-circle",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：已知 $AD$ 為圓的直徑，連輔助弦 $BD$ 後，由半圓上的圓周角得 $\\angle ABD = 90^{\\circ}$。",
        en: "Step 1: Since $AD$ is a diameter and we joined chord $BD$, the angle in a semi-circle gives $\\angle ABD = 90^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle ABD = 90^{\\circ}$",
        en: "$\\angle ABD = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f1-semi-circle",
        caption: {
          "zh-HK": "半圓上的圓周角得 ∠ABD = 90°",
          en: "Angle in semi-circle gives ∠ABD = 90°",
        },
        segments: [
          { a: "A", b: "D", tone: "derived" },
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            rightAngle: true,
            label: "90°",
            labelOffset: [-6, 4],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
      ],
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
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            rightAngle: true,
            label: "90°",
            labelOffset: [-6, 4],
          },
        ],
      },
    },
    {
      id: "f2-cbd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：在頂點 $B$，用已知的 $\\angle ABC = 110^{\\circ}$ 減去 $\\angle ABD = 90^{\\circ}$，得出 $\\angle CBD = 20^{\\circ}$。",
        en: "Step 2: At vertex $B$, subtract $\\angle ABD = 90^{\\circ}$ from given $\\angle ABC = 110^{\\circ}$ to obtain $\\angle CBD = 20^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle CBD = \\angle ABC - \\angle ABD = 110^{\\circ} - 90^{\\circ} = 20^{\\circ}$",
        en: "$\\angle CBD = \\angle ABC - \\angle ABD = 110^{\\circ} - 90^{\\circ} = 20^{\\circ}$",
      },
      highlight: {
        id: "h-f2-cbd",
        caption: {
          "zh-HK": "在頂點 B 相減得 ∠CBD = 20°",
          en: "Subtracting at vertex B gives ∠CBD = 20°",
        },
        segments: [
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "C", tone: "derived" },
          { a: "B", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            rightAngle: true,
            label: "90°",
            labelOffset: [-6, 4],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "primary",
            radius: 66,
            label: "110°",
            labelOffset: [4, 4],
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "D",
            tone: "derived",
            radius: 44,
            label: "20°",
            labelOffset: [6, 0],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
      ],
      callout: {
        custom: {
          "zh-HK": "同頂點角度相減",
          en: "Angle subtraction at B",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "C",
            arm2: "D",
            tone: "derived",
            radius: 44,
            label: "20°",
            labelOffset: [6, 0],
          },
        ],
      },
    },
    {
      id: "f3-isos-bdc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在 $\\triangle BCD$ 內，已知 $BC = CD$，由等腰三角形底角相等，把 $20^{\\circ}$ 搬到 $\\angle BDC$！",
        en: "Step 3: In $\\triangle BCD$, since $BC = CD$, base angles of an isosceles triangle are equal, transferring $20^{\\circ}$ to $\\angle BDC$!",
      },
      formula: {
        "zh-HK": "$BC = CD \\implies \\angle BDC = \\angle CBD = 20^{\\circ}$",
        en: "$BC = CD \\implies \\angle BDC = \\angle CBD = 20^{\\circ}$",
      },
      highlight: {
        id: "h-f3-isos-bdc",
        caption: {
          "zh-HK": "等腰 △BCD 底角相等，得 ∠BDC = 20°",
          en: "Base angles of isosceles △BCD give ∠BDC = 20°",
        },
        polygons: [{ points: ["B", "C", "D"], tone: "derived" }],
        segments: [
          { a: "B", b: "C", tone: "derived", tickCount: 1 },
          { a: "C", b: "D", tone: "derived", tickCount: 1 },
          { a: "B", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "C",
            arm2: "D",
            tone: "secondary",
            radius: 44,
            doubleArc: true,
            label: "20°",
            labelOffset: [6, 0],
          },
          {
            vertex: "D",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 44,
            doubleArc: true,
            label: "20°",
            labelOffset: [-6, -2],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "C", arm2: "D", radius: 44 },
            to: { kind: "angle", vertex: "D", arm1: "B", arm2: "C", radius: 44 },
            tone: "derived",
            curve: 34,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
      ],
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
            vertex: "D",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 44,
            label: "20°",
            labelOffset: [-6, -2],
          },
        ],
      },
    },
    {
      id: "f4-bcd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：在 $\\triangle BCD$ 內，兩底角各為 $20^{\\circ}$，由三角形內角和求出頂角 $\\angle BCD = 140^{\\circ}$。",
        en: "Step 4: In $\\triangle BCD$, both base angles are $20^{\\circ}$; by angle sum of triangle, the apex angle is $\\angle BCD = 140^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle BCD = 180^{\\circ} - 20^{\\circ} - 20^{\\circ} = 140^{\\circ}$",
        en: "$\\angle BCD = 180^{\\circ} - 20^{\\circ} - 20^{\\circ} = 140^{\\circ}$",
      },
      highlight: {
        id: "h-f4-bcd",
        caption: {
          "zh-HK": "△BCD 內角和得 ∠BCD = 140°",
          en: "Angle sum of △BCD gives ∠BCD = 140°",
        },
        polygons: [{ points: ["B", "C", "D"], tone: "derived" }],
        segments: [
          { a: "B", b: "C", tone: "derived" },
          { a: "C", b: "D", tone: "derived" },
          { a: "B", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "C",
            arm2: "D",
            tone: "secondary",
            radius: 44,
            label: "20°",
            labelOffset: [6, 0],
          },
          {
            vertex: "D",
            arm1: "B",
            arm2: "C",
            tone: "secondary",
            radius: 44,
            label: "20°",
            labelOffset: [-6, -2],
          },
          {
            vertex: "C",
            arm1: "B",
            arm2: "D",
            tone: "derived",
            radius: 32,
            label: "140°",
            labelOffset: [-4, 6],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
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
            vertex: "C",
            arm1: "B",
            arm2: "D",
            tone: "derived",
            radius: 32,
            label: "140°",
            labelOffset: [-4, 6],
          },
        ],
      },
    },
    {
      id: "f5-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：回到圓內接四邊形 $BCDE$，由圓內接四邊形對角互補，得 $\\angle BED = 180^{\\circ} - 140^{\\circ} = 40^{\\circ}$！（選 C）",
        en: "Step 5: Back in cyclic quadrilateral $BCDE$, opposite angles are supplementary, giving $\\angle BED = 180^{\\circ} - 140^{\\circ} = 40^{\\circ}$! (Ans: C)",
      },
      formula: {
        "zh-HK": "$\\angle BED = 180^{\\circ} - \\angle BCD = 180^{\\circ} - 140^{\\circ} = 40^{\\circ}$",
        en: "$\\angle BED = 180^{\\circ} - \\angle BCD = 180^{\\circ} - 140^{\\circ} = 40^{\\circ}$",
      },
      highlight: {
        id: "h-f5-final",
        caption: {
          "zh-HK": "圓內接四邊形對角互補得最終答案 ∠BED = 40°",
          en: "Opposite angles of cyclic quad give final answer ∠BED = 40°",
        },
        polygons: [{ points: ["B", "C", "D", "E"], tone: "target" }],
        segments: [
          { a: "B", b: "C", tone: "derived" },
          { a: "C", b: "D", tone: "derived" },
          { a: "D", b: "E", tone: "target" },
          { a: "B", b: "E", tone: "target" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "B",
            arm2: "D",
            tone: "secondary",
            radius: 32,
            label: "140°",
            labelOffset: [-4, 6],
          },
          {
            vertex: "E",
            arm1: "B",
            arm2: "D",
            tone: "target",
            radius: 32,
            label: "40°",
            labelOffset: [0, 4],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "B", arm2: "D", radius: 32 },
            to: { kind: "angle", vertex: "E", arm1: "B", arm2: "D", radius: 32 },
            tone: "target",
            curve: -30,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "D" },
        { kind: "angle", vertex: "D", arm1: "B", arm2: "C" },
        { kind: "angle", vertex: "C", arm1: "B", arm2: "D" },
      ],
      callout: {
        theorem: {
          zh: "圓內接四邊形對角",
          en: "opp. ∠s, cyclic quad.",
        },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "E",
            arm1: "B",
            arm2: "D",
            tone: "target",
            radius: 32,
            label: "40°",
            labelOffset: [0, 4],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "對角互補", en: "Cyclic Quad" },
      text: {
        "zh-HK": "目標角 $\\angle BED$ 與 $\\angle BCD$ 為圓內接四邊形 $BCDE$ 的對角，先把求 $\\angle BED$ 轉成求 $\\angle BCD$",
        en: "Target $\\angle BED$ and $\\angle BCD$ are opposite angles of cyclic quad $BCDE$, reducing the goal to finding $\\angle BCD$",
      },
    },
    {
      badge: { zh: "輔助弦", en: "Aux Chord" },
      text: {
        "zh-HK": "連輔助弦 $BD$，同時借直徑 $AD$ 得 $\\angle ABD = 90^{\\circ}$，並把等弦 $BC = CD$ 圍成等腰 $\\triangle BCD$",
        en: "Join auxiliary chord $BD$ to unlock $\\angle ABD = 90^{\\circ}$ from diameter $AD$ and close $BC = CD$ into isosceles $\\triangle BCD$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓形同時出現「直徑＋等弦＋圓內接四邊形」：連一條輔助弦 $BD$ 即可一箭雙鵰——既借直徑 $AD$ 造出直角 $\\angle ABD = 90^{\\circ}$ 算出 $\\angle CBD = 20^{\\circ}$，又圍出等腰 $\\triangle BCD$ 求得 $\\angle BCD = 140^{\\circ}$，最後對角互補秒出 $\\angle BED = 40^{\\circ}$！",
    en: "When a circle combines a diameter, equal chords, and a cyclic quadrilateral, joining $BD$ hits two birds with one stone: diameter $AD$ gives $\\angle ABD = 90^{\\circ}$ (so $\\angle CBD = 20^{\\circ}$), isosceles $\\triangle BCD$ gives $\\angle BCD = 140^{\\circ}$, and opposite angles of cyclic quad $BCDE$ immediately yield $\\angle BED = 40^{\\circ}$!",
  },
};
