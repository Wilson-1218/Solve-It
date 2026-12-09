import type { LabPrototype } from "../types.ts";

export const Q_2025_P2_Q22: LabPrototype = {
  id: "dse-2025-p2-q22",
  questionId: "dse-2025-p2-q22",
  wave: 8,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2025 P2 Q22 · 圓形求角 · 平行弦與角平分線",
    en: "2025 P2 Q22 · Circle Angles · Parallel Chords & Angle Bisector",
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
      text: { "zh-HK": "$RSTUV$ 為一圓", en: "$RSTUV$ is a circle" },
      givenId: "g-circle",
    },
    {
      text: { "zh-HK": "。已知 ", en: ". It is given that " },
    },
    {
      text: { "zh-HK": "$RT // VU$", en: "$RT // VU$" },
      givenId: "g-parallel",
    },
    {
      text: { "zh-HK": "，且 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$RT$ 為 $\\angle SRU$ 的角平分線",
        en: "$RT$ is the angle bisector of $\\angle SRU$",
      },
      givenId: "g-bisector",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$\\angle RTS = \\angle URV = 33^{\\circ}$",
        en: "$\\angle RTS = \\angle URV = 33^{\\circ}$",
      },
      givenId: "g-angles",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle RUT =$", en: "$\\angle RUT =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-circle": {
      id: "g-circle",
      caption: {
        "zh-HK": "圓周上五點 R, S, T, U, V",
        en: "Five concyclic points R, S, T, U, V",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      points: [
        { id: "R", tone: "primary" },
        { id: "S", tone: "primary" },
        { id: "T", tone: "primary" },
        { id: "U", tone: "primary" },
        { id: "V", tone: "primary" },
      ],
    },
    "g-parallel": {
      id: "g-parallel",
      caption: {
        "zh-HK": "已知平行弦 RT // VU",
        en: "Given parallel chords RT // VU",
      },
      segments: [
        { a: "R", b: "T", tone: "primary", parallelCount: 1 },
        { a: "V", b: "U", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-bisector": {
      id: "g-bisector",
      caption: {
        "zh-HK": "RT 平分 ∠SRU，即 ∠SRT = ∠URT",
        en: "RT bisects ∠SRU, so ∠SRT = ∠URT",
      },
      segments: [
        { a: "R", b: "S", tone: "primary" },
        { a: "R", b: "T", tone: "primary" },
        { a: "R", b: "U", tone: "primary" },
      ],
      angles: [
        { vertex: "R", arm1: "U", arm2: "T", tone: "primary", radius: 34, doubleArc: true },
        { vertex: "R", arm1: "S", arm2: "T", tone: "primary", radius: 42, doubleArc: true },
      ],
    },
    "g-angles": {
      id: "g-angles",
      caption: {
        "zh-HK": "題幹已知 ∠RTS = ∠URV = 33°",
        en: "Given ∠RTS = ∠URV = 33°",
      },
      segments: [
        { a: "T", b: "R", tone: "primary" },
        { a: "T", b: "S", tone: "primary" },
        { a: "R", b: "U", tone: "primary" },
        { a: "R", b: "V", tone: "primary" },
      ],
      angles: [
        { vertex: "T", arm1: "R", arm2: "S", tone: "primary", radius: 48, label: "33°", labelOffset: [4, -4] },
        { vertex: "R", arm1: "U", arm2: "V", tone: "primary", radius: 52, label: "33°", labelOffset: [-4, -2] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-rut",
    caption: { "zh-HK": "所求目標角 ∠RUT", en: "Target angle ∠RUT" },
    segments: [
      { a: "U", b: "R", tone: "target" },
      { a: "U", b: "T", tone: "target" },
    ],
    angles: [
      {
        vertex: "U",
        arm1: "R",
        arm2: "T",
        tone: "target",
        radius: 24,
        label: "?",
        labelOffset: [-6, 10],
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
        "zh-HK": "目標角 $\\angle RUT$ 對著複合弧 $\\overset{\\frown}{RS} + \\overset{\\frown}{ST}$，而已知角 $\\angle RTS = 33^{\\circ}$ 正好對著弧 $RS$。",
        en: "Target $\\angle RUT$ stands on compound arc $\\overset{\\frown}{RS} + \\overset{\\frown}{ST}$, while given $\\angle RTS = 33^{\\circ}$ stands on arc $RS$.",
      },
      formula: {
        "zh-HK": "目標：$\\angle RUT$（對著弧 $RS$ 與弧 $ST$，怎樣拆開接通 $33^{\\circ}$？）",
        en: "Goal: $\\angle RUT$ (subtending arcs $RS$ and $ST$ — how can we split it to link $33^{\\circ}$?)",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "鎖定目標角 ∠RUT 與所對的弧 RS、弧 ST",
          en: "Lock target ∠RUT and subtended arcs RS and ST",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "R",
            to: "S",
            tone: "primary",
            label: { "zh-HK": "弧 RS", en: "Arc RS" },
            labelOffset: [10, 0],
          },
          {
            centerId: "O",
            from: "S",
            to: "T",
            tone: "secondary",
            label: { "zh-HK": "弧 ST", en: "Arc ST" },
            labelOffset: [8, 10],
          },
        ],
        segments: [
          { a: "U", b: "R", tone: "target" },
          { a: "U", b: "T", tone: "target" },
          { a: "T", b: "R", tone: "primary" },
          { a: "T", b: "S", tone: "primary" },
        ],
        angles: [
          { vertex: "U", arm1: "R", arm2: "T", tone: "target", radius: 34, label: "∠RUT", labelOffset: [4, 6] },
          { vertex: "T", arm1: "R", arm2: "S", tone: "primary", radius: 48, label: "33°", labelOffset: [4, -4] },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定目標角與所對弧", en: "Target ∠ & subtended arcs" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "T", arm1: "R", arm2: "S", tone: "primary", radius: 48, label: "33°", labelOffset: [4, -4] },
          { vertex: "R", arm1: "U", arm2: "V", tone: "primary", radius: 52, label: "33°", labelOffset: [-4, -2] },
        ],
      },
      checkpoint: {
        id: "cp-q22-aux",
        prompt: {
          "zh-HK": "動動腦：連哪條輔助弦，能把 $\\angle RUT$ 拆成弧 $RS$ 與弧 $ST$ 兩份，直接接通 $33^{\\circ}$？",
          en: "Think: which auxiliary chord splits $\\angle RUT$ across arcs $RS$ and $ST$ to link $33^{\\circ}$?",
        },
        options: [
          {
            id: "opt-sv",
            label: { "zh-HK": "連弦 $SV$", en: "Join chord $SV$" },
            correct: false,
            hint: {
              "zh-HK": "弦 $SV$ 不經過頂點 $U$，無法拆開目標角 $\\angle RUT$，試試從點 $U$ 出發連到哪一點？",
              en: "Chord $SV$ does not pass through $U$, so it cannot split $\\angle RUT$ — try starting from $U$.",
            },
          },
          {
            id: "opt-tv",
            label: { "zh-HK": "連弦 $TV$", en: "Join chord $TV$" },
            correct: false,
            hint: {
              "zh-HK": "弦 $TV$ 拆開的是頂點 $T$ 的角，未能把目標角 $\\angle RUT$ 接通弧 $RS$ 上的 $33^{\\circ}$。",
              en: "Chord $TV$ splits the angle at $T$ instead of linking target $\\angle RUT$ to $33^{\\circ}$ on arc $RS$.",
            },
          },
          {
            id: "opt-su",
            label: { "zh-HK": "連弦 $SU$", en: "Join chord $SU$" },
            correct: true,
            hint: {
              "zh-HK": "答對！連起 $SU$，就能把 $\\angle RUT$ 拆成對著弧 $RS$ 的 $\\angle RUS$ 與對著弧 $ST$ 的 $\\angle SUT$！",
              en: "Spot on! Joining $SU$ splits $\\angle RUT$ into $\\angle RUS$ on arc $RS$ and $\\angle SUT$ on arc $ST$!",
            },
          },
        ],
      },
    },
    {
      id: "s2-aux-su",
      phase: "setup",
      subtitle: {
        "zh-HK": "畫出關鍵輔助線：連接弦 $SU$，把頂點 $U$ 的目標角 $\\angle RUT$ 拆成 $\\angle RUS$ 與 $\\angle SUT$。",
        en: "Draw the key auxiliary line: join chord $SU$ to split target $\\angle RUT$ at $U$ into $\\angle RUS$ and $\\angle SUT$.",
      },
      formula: {
        "zh-HK": "作輔助弦 $SU$，得 $\\angle RUT = \\angle RUS + \\angle SUT$",
        en: "Construct auxiliary chord $SU$, giving $\\angle RUT = \\angle RUS + \\angle SUT$",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "S", b: "U", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-aux-su",
        caption: { "zh-HK": "作輔助弦 SU 拆分目標角 ∠RUT", en: "Draw aux chord SU to split ∠RUT" },
        segments: [
          {
            a: "S",
            b: "U",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 SU", en: "Join SU" },
            labelOffset: [16, -12],
          },
          { a: "U", b: "R", tone: "target" },
          { a: "U", b: "T", tone: "target" },
        ],
        angles: [
          { vertex: "U", arm1: "R", arm2: "S", tone: "primary", radius: 52, label: "∠RUS", labelOffset: [8, -2] },
          { vertex: "U", arm1: "S", arm2: "T", tone: "secondary", radius: 44, label: "∠SUT", labelOffset: [4, 12] },
          { vertex: "U", arm1: "R", arm2: "T", tone: "target", radius: 86, label: "∠RUT", labelOffset: [8, 16] },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助線 SU", en: "Draw aux chord SU" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "S", b: "U", tone: "auxiliary", dashed: true },
        ],
      },
    },
    {
      id: "s3-same-seg-rs",
      phase: "setup",
      subtitle: {
        "zh-HK": "先看上半份 $\\angle RUS$：它與已知的 $\\angle RTS = 33^{\\circ}$ 同對弧 $RS$，馬上把 $33^{\\circ}$ 搬進 $\\angle RUS$！",
        en: "First check $\\angle RUS$: it shares arc $RS$ with given $\\angle RTS = 33^{\\circ}$, copying $33^{\\circ}$ right into $\\angle RUS$!",
      },
      formula: {
        "zh-HK": "$\\angle RUS = \\angle RTS = 33^{\\circ}$（同對弧 $RS$）",
        en: "$\\angle RUS = \\angle RTS = 33^{\\circ}$ (same arc $RS$)",
      },
      highlight: {
        id: "h-s3-same-seg-rs",
        caption: { "zh-HK": "同弧 RS 上的圓周角 ∠RUS = ∠RTS = 33°", en: "Angles in the same segment on arc RS" },
        circleArcs: [
          {
            centerId: "O",
            from: "R",
            to: "S",
            tone: "primary",
            label: { "zh-HK": "同弧 RS", en: "Arc RS" },
            labelOffset: [12, 0],
          },
        ],
        segments: [
          { a: "T", b: "R", tone: "primary" },
          { a: "T", b: "S", tone: "primary" },
          { a: "U", b: "R", tone: "primary" },
          { a: "S", b: "U", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "T", arm1: "R", arm2: "S", tone: "primary", radius: 48, label: "33°", labelOffset: [4, -4] },
          { vertex: "U", arm1: "R", arm2: "S", tone: "primary", radius: 52, label: "33°", labelOffset: [4, -2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "T", arm1: "R", arm2: "S", radius: 48, offset: [-4, -10] },
            to: { kind: "angle", vertex: "U", arm1: "R", arm2: "S", radius: 52, offset: [8, 8] },
            tone: "primary",
            dashed: true,
            curve: 34,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "同弓形內的圓周角",
          en: "∠s in the same segment",
        },
        tone: "primary",
      },
    },
    {
      id: "s4-bisector-x",
      phase: "setup",
      subtitle: {
        "zh-HK": "剩下 $\\angle SUT$ 對著弧 $ST$！設 $\\angle URT = x$，由 $RT$ 平分 $\\angle SRU$ 直接得 $\\angle SRT = x$。",
        en: "Only $\\angle SUT$ on arc $ST$ remains! Let $\\angle URT = x$; since $RT$ bisects $\\angle SRU$, $\\angle SRT = x$.",
      },
      formula: {
        "zh-HK": "設 $\\angle URT = x \\implies \\angle SRT = x$",
        en: "Let $\\angle URT = x \\implies \\angle SRT = x$",
      },
      highlight: {
        id: "h-s4-bisector-x",
        caption: { "zh-HK": "角平分線得 ∠URT = ∠SRT = x", en: "Angle bisector gives ∠URT = ∠SRT = x" },
        segments: [
          { a: "R", b: "U", tone: "secondary" },
          { a: "R", b: "T", tone: "secondary" },
          { a: "R", b: "S", tone: "secondary" },
        ],
        angles: [
          { vertex: "R", arm1: "U", arm2: "T", tone: "secondary", radius: 34, doubleArc: true, label: "x", labelOffset: [-4, 0] },
          { vertex: "R", arm1: "S", arm2: "T", tone: "secondary", radius: 44, doubleArc: true, label: "x", labelOffset: [0, 4] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "R", arm1: "U", arm2: "T", radius: 34, offset: [-4, 6] },
            to: { kind: "angle", vertex: "R", arm1: "S", arm2: "T", radius: 44, offset: [-2, -6] },
            tone: "secondary",
            dashed: true,
            curve: 24,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "角平分線",
          en: "angle bisector",
        },
        tone: "secondary",
      },
    },
    {
      id: "s5-same-seg-st",
      phase: "setup",
      subtitle: {
        "zh-HK": "$\\angle SRT = x$ 與 $\\angle SUT$ 同對弧 $ST$，把 $x$ 搬進 $\\angle SUT$，整隻目標角就能寫成 $33^{\\circ} + x$！",
        en: "$\\angle SRT = x$ and $\\angle SUT$ share arc $ST$, bringing $x$ into $\\angle SUT$ so target $\\angle RUT = 33^{\\circ} + x$!",
      },
      formula: {
        "zh-HK": "$\\angle SUT = \\angle SRT = x \\implies \\angle RUT = 33^{\\circ} + x$",
        en: "$\\angle SUT = \\angle SRT = x \\implies \\angle RUT = 33^{\\circ} + x$",
      },
      highlight: {
        id: "h-s5-same-seg-st",
        caption: { "zh-HK": "同弧 ST 上的圓周角 ∠SUT = ∠SRT = x", en: "Angles in the same segment on arc ST" },
        circleArcs: [
          {
            centerId: "O",
            from: "S",
            to: "T",
            tone: "secondary",
            label: { "zh-HK": "同弧 ST", en: "Arc ST" },
            labelOffset: [10, 12],
          },
        ],
        segments: [
          { a: "R", b: "S", tone: "secondary" },
          { a: "R", b: "T", tone: "secondary" },
          { a: "S", b: "U", tone: "auxiliary", dashed: true },
          { a: "U", b: "T", tone: "secondary" },
        ],
        angles: [
          { vertex: "R", arm1: "S", arm2: "T", tone: "secondary", radius: 44, label: "x", labelOffset: [0, 4] },
          { vertex: "U", arm1: "S", arm2: "T", tone: "secondary", radius: 44, label: "x", labelOffset: [4, 12] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "R", arm1: "S", arm2: "T", radius: 44, offset: [-12, 4] },
            to: { kind: "angle", vertex: "U", arm1: "S", arm2: "T", radius: 44, offset: [14, 6] },
            tone: "secondary",
            dashed: true,
            curve: -36,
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
    {
      id: "s6-parallel-alt",
      phase: "setup",
      subtitle: {
        "zh-HK": "還差一條方程解 $x$！用上平行線 $RT // VU$，沿截線 $UR$ 看內錯角得 $\\angle VUR = \\angle URT = x$。",
        en: "We still need an equation for $x$! With $RT // VU$ cut by $UR$, alternate angles give $\\angle VUR = \\angle URT = x$.",
      },
      formula: {
        "zh-HK": "$\\angle VUR = \\angle URT = x \\quad (\\text{平行線內錯角})$",
        en: "$\\angle VUR = \\angle URT = x \\quad (\\text{alt. } \\angle\\text{s, } RT // VU)$",
      },
      highlight: {
        id: "h-s6-parallel-alt",
        caption: { "zh-HK": "平行線內錯角 ∠VUR = ∠URT = x", en: "Alternate angles ∠VUR = ∠URT = x" },
        segments: [
          { a: "R", b: "T", tone: "primary", parallelCount: 1 },
          { a: "V", b: "U", tone: "primary", parallelCount: 1 },
          { a: "U", b: "R", tone: "secondary" },
        ],
        angles: [
          { vertex: "R", arm1: "U", arm2: "T", tone: "secondary", radius: 34, label: "x", labelOffset: [-4, 0] },
          { vertex: "U", arm1: "V", arm2: "R", tone: "secondary", radius: 34, label: "x", labelOffset: [4, -4] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "R", arm1: "U", arm2: "T", radius: 34, offset: [-12, -4] },
            to: { kind: "angle", vertex: "U", arm1: "V", arm2: "R", radius: 34, offset: [12, 4] },
            tone: "secondary",
            dashed: true,
            curve: 42,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, RT // VU",
        },
        tone: "primary",
      },
    },
    {
      id: "s7-equal-arcs-form",
      phase: "setup",
      subtitle: {
        "zh-HK": "怎樣形成兩組「等弧」？由等圓周角對等弧：$33^{\\circ}$ 對應 $\\overset{\\frown}{RS} = \\overset{\\frown}{UV}$，而 $x$ 對應 $\\overset{\\frown}{ST} = \\overset{\\frown}{TU} = \\overset{\\frown}{VR}$！",
        en: "How are the equal arcs formed? Equal inscribed angles subtend equal arcs: $33^{\\circ}$ gives $\\overset{\\frown}{RS} = \\overset{\\frown}{UV}$, and $x$ gives $\\overset{\\frown}{ST} = \\overset{\\frown}{TU} = \\overset{\\frown}{VR}$!",
      },
      formula: {
        "zh-HK": "$\\overset{\\frown}{RS} = \\overset{\\frown}{UV}\\;(33^{\\circ}),\\quad \\overset{\\frown}{ST} = \\overset{\\frown}{TU} = \\overset{\\frown}{VR}\\;(x)$",
        en: "$\\overset{\\frown}{RS} = \\overset{\\frown}{UV}\\;(33^{\\circ}),\\quad \\overset{\\frown}{ST} = \\overset{\\frown}{TU} = \\overset{\\frown}{VR}\\;(x)$",
      },
      highlight: {
        id: "h-s7-equal-arcs-form",
        caption: { "zh-HK": "等圓周角對等弧：兩組等弧形成來源", en: "Equal inscribed angles subtend equal arcs" },
        circleArcs: [
          { centerId: "O", from: "R", to: "S", tone: "primary", label: { "zh-HK": "弧 RS", en: "Arc RS" }, labelOffset: [12, 0] },
          { centerId: "O", from: "U", to: "V", tone: "primary", label: { "zh-HK": "弧 UV", en: "Arc UV" }, labelOffset: [-10, -8] },
          { centerId: "O", from: "S", to: "T", tone: "secondary", label: { "zh-HK": "弧 ST", en: "Arc ST" }, labelOffset: [10, 10] },
          { centerId: "O", from: "T", to: "U", tone: "secondary", label: { "zh-HK": "弧 TU", en: "Arc TU" }, labelOffset: [-14, 10] },
          { centerId: "O", from: "V", to: "R", tone: "secondary", label: { "zh-HK": "弧 VR", en: "Arc VR" }, labelOffset: [8, -12] },
        ],
        angles: [
          { vertex: "T", arm1: "R", arm2: "S", tone: "primary", radius: 48, label: "33°", labelOffset: [4, -4] },
          { vertex: "R", arm1: "U", arm2: "V", tone: "primary", radius: 52, label: "33°", labelOffset: [-4, -2] },
          { vertex: "R", arm1: "S", arm2: "T", tone: "secondary", radius: 44, label: "x", labelOffset: [0, 4] },
          { vertex: "R", arm1: "U", arm2: "T", tone: "secondary", radius: 34, label: "x", labelOffset: [-4, 0] },
          { vertex: "U", arm1: "V", arm2: "R", tone: "secondary", radius: 34, label: "x", labelOffset: [4, -4] },
        ],
      },
      callout: {
        theorem: {
          zh: "等角對等弧",
          en: "equal ∠s, equal arcs",
        },
        tone: "secondary",
      },
    },
    {
      id: "s8-equal-arcs-plan",
      phase: "setup",
      subtitle: {
        "zh-HK": "把兩組等弧相加：$\\overset{\\frown}{UVR} = \\overset{\\frown}{RST}$，故所對圓周角 $\\angle UTR = \\angle RUT = 33^{\\circ}+x$，在 $\\triangle RTU$ 列方程即破題！",
        en: "Adding the two equal pairs gives $\\overset{\\frown}{UVR} = \\overset{\\frown}{RST}$, so $\\angle UTR = \\angle RUT = 33^{\\circ}+x$ — closing $\\triangle RTU$!",
      },
      formula: {
        "zh-HK": "$\\triangle RTU$ 三角為 $x,\\; 33^{\\circ}+x,\\; 33^{\\circ}+x \\Longrightarrow$ 進下半場列方程求 $x$",
        en: "Angles of $\\triangle RTU$ are $x,\\; 33^{\\circ}+x,\\; 33^{\\circ}+x \\Longrightarrow$ ready to solve for $x$",
      },
      highlight: {
        id: "h-s8-equal-arcs-plan",
        caption: { "zh-HK": "等弧 UVR = RST 鎖定 △RTU 內角和方程", en: "Equal arcs UVR = RST close the △RTU angle-sum equation" },
        polygons: [{ points: ["R", "T", "U"], tone: "secondary" }],
        circleArcs: [
          {
            centerId: "O",
            from: "R",
            to: "T",
            tone: "target",
            label: { "zh-HK": "弧 RST", en: "Arc RST" },
            labelOffset: [-6, 14],
          },
          {
            centerId: "O",
            from: "U",
            to: "R",
            tone: "secondary",
            label: { "zh-HK": "弧 UVR", en: "Arc UVR" },
            labelOffset: [16, -6],
          },
        ],
        segments: [
          { a: "R", b: "T", tone: "secondary" },
          { a: "T", b: "U", tone: "secondary" },
          { a: "U", b: "R", tone: "secondary" },
        ],
        angles: [
          { vertex: "R", arm1: "U", arm2: "T", tone: "secondary", radius: 34, label: "x", labelOffset: [-4, 0] },
          { vertex: "T", arm1: "U", arm2: "R", tone: "secondary", radius: 36, label: "33°+x", labelOffset: [-6, -6] },
          { vertex: "U", arm1: "R", arm2: "T", tone: "target", radius: 36, label: "33°+x", labelOffset: [8, 12] },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "T", arm1: "R", arm2: "S" },
        { kind: "angle", vertex: "R", arm1: "U", arm2: "V" },
      ],
      callout: {
        custom: { "zh-HK": "路線全通：鎖定 △RTU 方程", en: "Route closed: △RTU equation" },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-rus",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：借輔助弦 $SU$，在同弧 $RS$ 上用同弓形內的圓周角，把 $33^{\\circ}$ 從 $\\angle RTS$ 搬到 $\\angle RUS$。",
        en: "Step 1: With auxiliary chord $SU$, angles in the same segment on arc $RS$ transfer $33^{\\circ}$ from $\\angle RTS$ to $\\angle RUS$.",
      },
      formula: {
        "zh-HK": "$\\angle RUS = \\angle RTS = 33^{\\circ}$",
        en: "$\\angle RUS = \\angle RTS = 33^{\\circ}$",
      },
      highlight: {
        id: "h-f1-rus",
        caption: { "zh-HK": "同弓形內的圓周角得 ∠RUS = 33°", en: "Angles in same segment give ∠RUS = 33°" },
        circleArcs: [
          {
            centerId: "O",
            from: "R",
            to: "S",
            tone: "derived",
            label: { "zh-HK": "同弧 RS", en: "Arc RS" },
            labelOffset: [12, 0],
          },
        ],
        segments: [
          { a: "T", b: "R", tone: "derived" },
          { a: "T", b: "S", tone: "derived" },
          { a: "U", b: "R", tone: "derived" },
          { a: "S", b: "U", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "T", arm1: "R", arm2: "S", tone: "primary", radius: 48, label: "33°", labelOffset: [4, -4] },
          { vertex: "U", arm1: "R", arm2: "S", tone: "derived", radius: 52, label: "33°", labelOffset: [4, -2] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "T", arm1: "R", arm2: "S", radius: 48, offset: [-4, -10] },
            to: { kind: "angle", vertex: "U", arm1: "R", arm2: "S", radius: 52, offset: [8, 8] },
            tone: "derived",
            curve: 34,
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
          { vertex: "U", arm1: "R", arm2: "S", tone: "derived", radius: 52, label: "33°", labelOffset: [4, -2] },
        ],
      },
    },
    {
      id: "f2-bisector",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：設 $\\angle URT = x$。已知 $RT$ 為 $\\angle SRU$ 的角平分線，故 $\\angle SRT = x$。",
        en: "Step 2: Let $\\angle URT = x$. Since $RT$ bisects $\\angle SRU$, we also have $\\angle SRT = x$.",
      },
      formula: {
        "zh-HK": "設 $\\angle URT = x \\implies \\angle SRT = x$",
        en: "Let $\\angle URT = x \\implies \\angle SRT = x$",
      },
      highlight: {
        id: "h-f2-bisector",
        caption: { "zh-HK": "角平分線得 ∠URT = ∠SRT = x", en: "Angle bisector gives ∠URT = ∠SRT = x" },
        segments: [
          { a: "R", b: "U", tone: "derived" },
          { a: "R", b: "T", tone: "derived" },
          { a: "R", b: "S", tone: "derived" },
        ],
        angles: [
          { vertex: "R", arm1: "U", arm2: "T", tone: "derived", radius: 34, doubleArc: true, label: "x", labelOffset: [-4, 0] },
          { vertex: "R", arm1: "S", arm2: "T", tone: "derived", radius: 44, doubleArc: true, label: "x", labelOffset: [0, 4] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "R", arm1: "U", arm2: "T", radius: 34, offset: [-4, 6] },
            to: { kind: "angle", vertex: "R", arm1: "S", arm2: "T", radius: 44, offset: [-2, -6] },
            tone: "derived",
            curve: 24,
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
          { vertex: "R", arm1: "U", arm2: "T", tone: "derived", radius: 34, doubleArc: true, label: "x", labelOffset: [-4, 0] },
          { vertex: "R", arm1: "S", arm2: "T", tone: "derived", radius: 44, doubleArc: true, label: "x", labelOffset: [0, 4] },
        ],
      },
    },
    {
      id: "f3-sut-rut",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在同弧 $ST$ 上用同弓形內的圓周角，把 $x$ 從 $\\angle SRT$ 搬到 $\\angle SUT$，於是整隻目標角 $\\angle RUT = 33^{\\circ} + x$！",
        en: "Step 3: Angles in the same segment on arc $ST$ carry $x$ from $\\angle SRT$ to $\\angle SUT$, giving target $\\angle RUT = 33^{\\circ} + x$!",
      },
      formula: {
        "zh-HK": "$\\angle SUT = \\angle SRT = x \\implies \\angle RUT = 33^{\\circ} + x$",
        en: "$\\angle SUT = \\angle SRT = x \\implies \\angle RUT = 33^{\\circ} + x$",
      },
      highlight: {
        id: "h-f3-sut-rut",
        caption: { "zh-HK": "同弧 ST 圓周角得 ∠SUT = x，合成 ∠RUT = 33°+x", en: "Same segment on arc ST gives ∠SUT = x, so ∠RUT = 33°+x" },
        circleArcs: [
          {
            centerId: "O",
            from: "S",
            to: "T",
            tone: "derived",
            label: { "zh-HK": "同弧 ST", en: "Arc ST" },
            labelOffset: [10, 12],
          },
        ],
        segments: [
          { a: "R", b: "S", tone: "derived" },
          { a: "R", b: "T", tone: "derived" },
          { a: "S", b: "U", tone: "auxiliary", dashed: true },
          { a: "U", b: "T", tone: "derived" },
        ],
        angles: [
          { vertex: "R", arm1: "S", arm2: "T", tone: "secondary", radius: 44, label: "x", labelOffset: [0, 4] },
          { vertex: "U", arm1: "S", arm2: "T", tone: "derived", radius: 44, label: "x", labelOffset: [4, 12] },
          { vertex: "U", arm1: "R", arm2: "T", tone: "target", radius: 86, label: "33°+x", labelOffset: [8, 16] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "R", arm1: "S", arm2: "T", radius: 44, offset: [-12, 4] },
            to: { kind: "angle", vertex: "U", arm1: "S", arm2: "T", radius: 44, offset: [14, 6] },
            tone: "derived",
            curve: -36,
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
          { vertex: "U", arm1: "S", arm2: "T", tone: "derived", radius: 44, label: "x", labelOffset: [4, 12] },
        ],
      },
    },
    {
      id: "f4-vur",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：已知 $RT // VU$，沿截線 $UR$ 由平行線內錯角得 $\\angle VUR = \\angle URT = x$。",
        en: "Step 4: Since $RT // VU$ cut by transversal $UR$, alternate angles give $\\angle VUR = \\angle URT = x$.",
      },
      formula: {
        "zh-HK": "$RT // VU \\implies \\angle VUR = \\angle URT = x$",
        en: "$RT // VU \\implies \\angle VUR = \\angle URT = x$",
      },
      highlight: {
        id: "h-f4-vur",
        caption: { "zh-HK": "平行線內錯角傳遞 x 至 ∠VUR", en: "Alternate angles transfer x to ∠VUR" },
        segments: [
          { a: "R", b: "T", tone: "derived", parallelCount: 1 },
          { a: "V", b: "U", tone: "derived", parallelCount: 1 },
          { a: "U", b: "R", tone: "derived" },
        ],
        angles: [
          { vertex: "R", arm1: "U", arm2: "T", tone: "secondary", radius: 34, label: "x", labelOffset: [-4, 0] },
          { vertex: "U", arm1: "V", arm2: "R", tone: "derived", radius: 34, label: "x", labelOffset: [4, -4] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "R", arm1: "U", arm2: "T", radius: 34, offset: [-12, -4] },
            to: { kind: "angle", vertex: "U", arm1: "V", arm2: "R", radius: 34, offset: [12, 4] },
            tone: "derived",
            curve: 42,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, RT // VU",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "U", arm1: "V", arm2: "R", tone: "derived", radius: 34, label: "x", labelOffset: [4, -4] },
        ],
      },
    },
    {
      id: "f5-equal-arcs-form",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步（等弧形成）：同圓內等角對等弧！兩隻 $33^{\\circ}$ 圓周角對出 $\\overset{\\frown}{RS} = \\overset{\\frown}{UV}$；三隻 $x$ 圓周角對出 $\\overset{\\frown}{ST} = \\overset{\\frown}{TU} = \\overset{\\frown}{VR}$！",
        en: "Step 5 (Equal Arcs Formed): Equal inscribed angles subtend equal arcs! Both $33^{\\circ}$ angles give $\\overset{\\frown}{RS} = \\overset{\\frown}{UV}$, and the three $x$ angles give $\\overset{\\frown}{ST} = \\overset{\\frown}{TU} = \\overset{\\frown}{VR}$!",
      },
      formula: {
        "zh-HK": "$33^{\\circ} \\Rightarrow \\overset{\\frown}{RS} = \\overset{\\frown}{UV},\\quad x \\Rightarrow \\overset{\\frown}{ST} = \\overset{\\frown}{TU} = \\overset{\\frown}{VR}$",
        en: "$33^{\\circ} \\Rightarrow \\overset{\\frown}{RS} = \\overset{\\frown}{UV},\\quad x \\Rightarrow \\overset{\\frown}{ST} = \\overset{\\frown}{TU} = \\overset{\\frown}{VR}$",
      },
      highlight: {
        id: "h-f5-equal-arcs-form",
        caption: { "zh-HK": "等圓周角對等弧：兩組 33° 弧與三組 x 弧", en: "Equal inscribed ∠s form equal arcs: two 33° arcs and three x arcs" },
        circleArcs: [
          {
            centerId: "O",
            from: "R",
            to: "S",
            tone: "primary",
            label: { "zh-HK": "33°", en: "33°" },
            labelOffset: [12, 0],
          },
          {
            centerId: "O",
            from: "U",
            to: "V",
            tone: "primary",
            label: { "zh-HK": "33°", en: "33°" },
            labelOffset: [-14, -10],
          },
          {
            centerId: "O",
            from: "S",
            to: "T",
            tone: "derived",
            label: { "zh-HK": "x", en: "x" },
            labelOffset: [10, 12],
          },
          {
            centerId: "O",
            from: "T",
            to: "U",
            tone: "derived",
            label: { "zh-HK": "x", en: "x" },
            labelOffset: [-12, 10],
          },
          {
            centerId: "O",
            from: "V",
            to: "R",
            tone: "derived",
            label: { "zh-HK": "x", en: "x" },
            labelOffset: [12, -12],
          },
        ],
        segments: [
          { a: "T", b: "R", tone: "secondary" },
          { a: "T", b: "S", tone: "secondary" },
          { a: "R", b: "U", tone: "secondary" },
          { a: "R", b: "V", tone: "secondary" },
          { a: "U", b: "V", tone: "secondary" },
        ],
        angles: [
          { vertex: "T", arm1: "R", arm2: "S", tone: "primary", radius: 34, label: "33°" },
          { vertex: "R", arm1: "U", arm2: "V", tone: "primary", radius: 38, label: "33°" },
          { vertex: "R", arm1: "U", arm2: "T", tone: "derived", radius: 34, label: "x", labelOffset: [-4, 0] },
          { vertex: "R", arm1: "S", arm2: "T", tone: "derived", radius: 44, label: "x", labelOffset: [0, 4] },
          { vertex: "U", arm1: "V", arm2: "R", tone: "derived", radius: 34, label: "x", labelOffset: [4, -4] },
        ],
      },
      callout: {
        theorem: {
          zh: "等角對等弧",
          en: "equal ∠s, equal arcs",
        },
        tone: "derived",
      },
    },
    {
      id: "f6-utr",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 6 步：合併相鄰等弧得 $\\overset{\\frown}{UVR} = \\overset{\\frown}{UV} + \\overset{\\frown}{VR} = \\overset{\\frown}{RS} + \\overset{\\frown}{ST} = \\overset{\\frown}{RST}$，故由等弧對等圓周角得 $\\angle UTR = \\angle RUT = 33^{\\circ} + x$！",
        en: "Step 6: Adding the adjacent equal arcs gives $\\overset{\\frown}{UVR} = \\overset{\\frown}{UV} + \\overset{\\frown}{VR} = \\overset{\\frown}{RS} + \\overset{\\frown}{ST} = \\overset{\\frown}{RST}$, so equal arcs give $\\angle UTR = \\angle RUT = 33^{\\circ} + x$!",
      },
      formula: {
        "zh-HK": "$\\overset{\\frown}{UVR} = \\overset{\\frown}{RST} \\implies \\angle UTR = \\angle RUT = 33^{\\circ} + x$",
        en: "$\\overset{\\frown}{UVR} = \\overset{\\frown}{RST} \\implies \\angle UTR = \\angle RUT = 33^{\\circ} + x$",
      },
      highlight: {
        id: "h-f6-utr",
        caption: { "zh-HK": "等弧 UVR = RST 對等圓周角，得 ∠UTR = 33°+x", en: "Equal arcs UVR = RST give equal inscribed angles ∠UTR = 33°+x" },
        circleArcs: [
          {
            centerId: "O",
            from: "R",
            to: "T",
            tone: "secondary",
            label: { "zh-HK": "等弧 RST", en: "Arc RST" },
            labelOffset: [-6, 14],
          },
          {
            centerId: "O",
            from: "U",
            to: "R",
            tone: "derived",
            label: { "zh-HK": "等弧 UVR", en: "Arc UVR" },
            labelOffset: [16, -6],
          },
        ],
        segments: [
          { a: "U", b: "R", tone: "derived" },
          { a: "U", b: "T", tone: "derived" },
          { a: "R", b: "T", tone: "derived" },
        ],
        angles: [
          { vertex: "U", arm1: "R", arm2: "T", tone: "secondary", radius: 36, label: "33°+x", labelOffset: [8, 12] },
          { vertex: "T", arm1: "U", arm2: "R", tone: "derived", radius: 36, label: "33°+x", labelOffset: [-6, -6] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "U", arm1: "R", arm2: "T", radius: 36, offset: [12, 16] },
            to: { kind: "angle", vertex: "T", arm1: "U", arm2: "R", radius: 36, offset: [-12, -12] },
            tone: "derived",
            curve: 32,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "U", arm1: "R", arm2: "S" },
        { kind: "angle", vertex: "U", arm1: "S", arm2: "T" },
        { kind: "angle", vertex: "T", arm1: "R", arm2: "S" },
        { kind: "angle", vertex: "R", arm1: "U", arm2: "V" },
      ],
      callout: {
        theorem: {
          zh: "等弧對等圓周角",
          en: "equal arcs, equal ∠s",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "T", arm1: "U", arm2: "R", tone: "derived", radius: 36, label: "33°+x", labelOffset: [-6, -6] },
        ],
      },
    },
    {
      id: "f7-solve-x",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 7 步：在 $\\triangle RTU$ 內用三角形內角和列方程，一次解出未知角 $x = 38^{\\circ}$！",
        en: "Step 7: Apply the angle sum of $\\triangle RTU$ to form one equation and solve for $x = 38^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$x + (33^{\\circ}+x) + (33^{\\circ}+x) = 180^{\\circ} \\implies 3x = 114^{\\circ} \\implies x = 38^{\\circ}$",
        en: "$x + (33^{\\circ}+x) + (33^{\\circ}+x) = 180^{\\circ} \\implies 3x = 114^{\\circ} \\implies x = 38^{\\circ}$",
      },
      highlight: {
        id: "h-f7-solve-x",
        caption: { "zh-HK": "△RTU 內角和方程解出 x = 38°", en: "Angle sum of △RTU solves x = 38°" },
        polygons: [{ points: ["R", "T", "U"], tone: "derived" }],
        segments: [
          { a: "R", b: "T", tone: "derived" },
          { a: "T", b: "U", tone: "derived" },
          { a: "U", b: "R", tone: "derived" },
        ],
        angles: [
          { vertex: "R", arm1: "U", arm2: "T", tone: "derived", radius: 36, label: "x = 38°", labelOffset: [-16, 4] },
          { vertex: "T", arm1: "U", arm2: "R", tone: "secondary", radius: 36, label: "33°+x", labelOffset: [-6, -6] },
          { vertex: "U", arm1: "R", arm2: "T", tone: "target", radius: 36, label: "33°+x", labelOffset: [8, 12] },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "U", arm1: "R", arm2: "S" },
        { kind: "angle", vertex: "U", arm1: "S", arm2: "T" },
        { kind: "angle", vertex: "U", arm1: "V", arm2: "R" },
        { kind: "angle", vertex: "R", arm1: "S", arm2: "T" },
        { kind: "angle", vertex: "R", arm1: "U", arm2: "V" },
        { kind: "angle", vertex: "T", arm1: "R", arm2: "S" },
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
          { vertex: "R", arm1: "U", arm2: "T", tone: "derived", radius: 36, label: "38°", labelOffset: [-4, 0] },
        ],
      },
    },
    {
      id: "f8-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 8 步：把 $x = 38^{\\circ}$ 代回目標角 $\\angle RUT = 33^{\\circ} + x$，即得 $\\angle RUT = 71^{\\circ}$！（選 D）",
        en: "Step 8: Substitute $x = 38^{\\circ}$ into target $\\angle RUT = 33^{\\circ} + x$ to get $\\angle RUT = 71^{\\circ}$! (Ans: D)",
      },
      formula: {
        "zh-HK": "$\\angle RUT = 33^{\\circ} + 38^{\\circ} = 71^{\\circ}$",
        en: "$\\angle RUT = 33^{\\circ} + 38^{\\circ} = 71^{\\circ}$",
      },
      highlight: {
        id: "h-f8-final",
        caption: { "zh-HK": "得出所求角 ∠RUT = 71°", en: "Final answer ∠RUT = 71°" },
        circleArcs: [
          {
            centerId: "O",
            from: "R",
            to: "S",
            tone: "primary",
            label: { "zh-HK": "弧 RS", en: "Arc RS" },
            labelOffset: [10, 0],
          },
          {
            centerId: "O",
            from: "S",
            to: "T",
            tone: "derived",
            label: { "zh-HK": "弧 ST", en: "Arc ST" },
            labelOffset: [10, 12],
          },
        ],
        segments: [
          { a: "U", b: "R", tone: "target" },
          { a: "U", b: "T", tone: "target" },
          { a: "S", b: "U", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "U", arm1: "R", arm2: "S", tone: "primary", radius: 52, label: "33°", labelOffset: [4, -2] },
          { vertex: "U", arm1: "S", arm2: "T", tone: "derived", radius: 44, label: "38°", labelOffset: [4, 12] },
          { vertex: "U", arm1: "R", arm2: "T", tone: "target", radius: 86, label: "71°", labelOffset: [8, 16] },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "U", arm1: "R", arm2: "S" },
        { kind: "angle", vertex: "U", arm1: "S", arm2: "T" },
        { kind: "angle", vertex: "U", arm1: "V", arm2: "R" },
        { kind: "angle", vertex: "R", arm1: "U", arm2: "T" },
        { kind: "angle", vertex: "R", arm1: "S", arm2: "T" },
        { kind: "angle", vertex: "R", arm1: "U", arm2: "V" },
        { kind: "angle", vertex: "T", arm1: "R", arm2: "S" },
        { kind: "angle", vertex: "T", arm1: "U", arm2: "R" },
      ],
      callout: {
        custom: { "zh-HK": "代回求目標角", en: "Substitute for target ∠" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "U", arm1: "R", arm2: "T", tone: "target", radius: 86, label: "71°", labelOffset: [8, 16] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "輔助弦", en: "Aux Chord" },
      text: {
        "zh-HK": "連輔助弦 $SU$，把目標角 $\\angle RUT$ 拆成弧 $RS$ 的 $\\angle RUS = 33^{\\circ}$ 與弧 $ST$ 的 $\\angle SUT$",
        en: "Join auxiliary chord $SU$ to split target $\\angle RUT$ into $\\angle RUS = 33^{\\circ}$ on arc $RS$ and $\\angle SUT$ on arc $ST$",
      },
    },
    {
      badge: { zh: "等角對等弧", en: "Equal Arcs" },
      text: {
        "zh-HK": "由兩隻 $33^{\\circ}$ 圓周角得 $\\overset{\\frown}{RS} = \\overset{\\frown}{UV}$，再設 $\\angle URT = x$ 配合角平分線與 $RT // VU$ 得 $\\overset{\\frown}{ST} = \\overset{\\frown}{TU} = \\overset{\\frown}{VR}$，組成等弧 $\\overset{\\frown}{UVR} = \\overset{\\frown}{RST}$ 解 $\\triangle RTU$",
        en: "The two $33^{\\circ}$ angles give $\\overset{\\frown}{RS} = \\overset{\\frown}{UV}$, while letting $\\angle URT = x$ with the angle bisector and $RT // VU$ gives $\\overset{\\frown}{ST} = \\overset{\\frown}{TU} = \\overset{\\frown}{VR}$, forming $\\overset{\\frown}{UVR} = \\overset{\\frown}{RST}$ to solve $\\triangle RTU$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓形見「平行弦＋角平分線＋兩等圓周角」：連弦 $SU$ 拆開目標角並設半角為 $x$，立刻把全圓五條弧分清為兩組 $33^{\\circ}$ 與三組 $x$，一條 $\\triangle RTU$ 內角和方程即得 $71^{\\circ}$！",
    en: "When a circle pairs parallel chords with an angle bisector and two equal inscribed angles, joining $SU$ and setting half-angle $x$ splits all five arcs into two $33^{\\circ}$ arcs and three $x$ arcs, solving $\\triangle RTU$ in one step.",
  },
};
