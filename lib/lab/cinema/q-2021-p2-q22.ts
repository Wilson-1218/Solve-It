import type { LabPrototype } from "../types.ts";

export const Q_2021_P2_Q22: LabPrototype = {
  id: "dse-2021-p2-q22",
  questionId: "dse-2021-p2-q22",
  wave: 8,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2021 P2 Q22 · 圓形求角 · 等弦與圓周角",
    en: "2021 P2 Q22 · Circle Angles · Equal Chords & Inscribed Angles",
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
      text: { "zh-HK": "$ABCDE$ 是一個圓", en: "$ABCDE$ is a circle" },
      givenId: "g-circle",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$AC = BD$", en: "$AC = BD$" },
      givenId: "g-chords",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: { "zh-HK": "$\\angle AED = 96^{\\circ}$", en: "$\\angle AED = 96^{\\circ}$" },
      givenId: "g-aed",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$\\angle BDC = 14^{\\circ}$", en: "$\\angle BDC = 14^{\\circ}$" },
      givenId: "g-bdc",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle CAD =$", en: "$\\angle CAD =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-circle": {
      id: "g-circle",
      caption: {
        "zh-HK": "圓周上五點 A, B, C, D, E",
        en: "Five concyclic points A, B, C, D, E",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
        { id: "E", tone: "primary" },
      ],
    },
    "g-chords": {
      id: "g-chords",
      caption: {
        "zh-HK": "題幹已知等弦 AC = BD",
        en: "Given equal chords AC = BD",
      },
      segments: [
        { a: "A", b: "C", tone: "primary", tickCount: 1, tickPos: 0.42 },
        { a: "B", b: "D", tone: "primary", tickCount: 1, tickPos: 0.56 },
      ],
    },
    "g-aed": {
      id: "g-aed",
      caption: {
        "zh-HK": "題幹已知 ∠AED = 96°",
        en: "Given ∠AED = 96°",
      },
      segments: [
        { a: "A", b: "E", tone: "primary" },
        { a: "D", b: "E", tone: "primary" },
      ],
      angles: [
        { vertex: "E", arm1: "A", arm2: "D", tone: "primary", radius: 28, label: "96°" },
      ],
    },
    "g-bdc": {
      id: "g-bdc",
      caption: {
        "zh-HK": "題幹已知 ∠BDC = 14°",
        en: "Given ∠BDC = 14°",
      },
      segments: [
        { a: "B", b: "D", tone: "primary" },
        { a: "C", b: "D", tone: "primary" },
      ],
      angles: [
        { vertex: "D", arm1: "B", arm2: "C", tone: "primary", radius: 88, label: "14°" },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-cad",
    caption: {
      "zh-HK": "所求目標角 ∠CAD",
      en: "Target angle ∠CAD",
    },
    segments: [
      { a: "A", b: "C", tone: "target" },
      { a: "A", b: "D", tone: "target" },
    ],
    angles: [
      { vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 39, label: "?" },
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
        "zh-HK": "目標角 $\\angle CAD$ 落在實線 $\\triangle ACD$ 內，只要掌握另外兩角 $\\angle ACD$ 與 $\\angle ADC$，就能解出答案！",
        en: "Target $\\angle CAD$ lies inside solid $\\triangle ACD$; linking its other two angles $\\angle ACD$ and $\\angle ADC$ solves it!",
      },
      formula: {
        "zh-HK": "$\\angle CAD + \\angle ACD + \\angle ADC = 180^{\\circ}$",
        en: "$\\angle CAD + \\angle ACD + \\angle ADC = 180^{\\circ}$",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "鎖定目標角 ∠CAD 所在的 △ACD",
          en: "Lock target ∠CAD inside △ACD",
        },
        polygons: [{ points: ["A", "C", "D"], tone: "secondary" }],
        segments: [
          { a: "A", b: "C", tone: "target" },
          { a: "A", b: "D", tone: "target" },
          { a: "C", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 39, label: "∠CAD" },
          { vertex: "C", arm1: "A", arm2: "D", tone: "secondary", radius: 28, label: "∠ACD" },
          { vertex: "D", arm1: "A", arm2: "C", tone: "secondary", radius: 108, label: "∠ADC" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "C", arm2: "D", radius: 39 },
            to: { kind: "angle", vertex: "C", arm1: "A", arm2: "D", radius: 28 },
            tone: "target",
            dashed: true,
            curve: -28,
          },
          {
            from: { kind: "angle", vertex: "A", arm1: "C", arm2: "D", radius: 39 },
            to: { kind: "angle", vertex: "D", arm1: "A", arm2: "C", radius: 108 },
            tone: "target",
            dashed: true,
            curve: -26,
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
      persistOverlay: {
        angles: [
          { vertex: "E", arm1: "A", arm2: "D", tone: "primary", radius: 28, label: "96°" },
          { vertex: "D", arm1: "B", arm2: "C", tone: "primary", radius: 88, label: "14°" },
        ],
        segments: [
          { a: "A", b: "C", tone: "primary", strokeHidden: true, tickCount: 1, tickPos: 0.42 },
          { a: "B", b: "D", tone: "primary", strokeHidden: true, tickCount: 1, tickPos: 0.56 },
        ],
      },
    },
    {
      id: "s2-cyclic-acd",
      phase: "setup",
      subtitle: {
        "zh-HK": "先看 $\\angle ACD$：四點 $A, C, D, E$ 共圓組成圓內接四邊形 $ACDE$，它正對著已知角 $\\angle AED$！",
        en: "First check $\\angle ACD$: concyclic points $A, C, D, E$ form cyclic quadrilateral $ACDE$, opposite given $\\angle AED$!",
      },
      formula: {
        "zh-HK": "$\\angle ACD + \\angle AED = 180^{\\circ}$（由 $\\angle AED$ 可直接鎖定 $\\angle ACD$）",
        en: "$\\angle ACD + \\angle AED = 180^{\\circ}$ (directly links $\\angle ACD$ to $\\angle AED$)",
      },
      highlight: {
        id: "h-s2-cyclic-acd",
        caption: {
          "zh-HK": "圓內接四邊形 ACDE 對角互補",
          en: "Opposite angles of cyclic quad ACDE",
        },
        polygons: [{ points: ["A", "C", "D", "E"], tone: "primary" }],
        segments: [
          { a: "A", b: "C", tone: "primary" },
          { a: "C", b: "D", tone: "primary" },
          { a: "D", b: "E", tone: "primary" },
          { a: "A", b: "E", tone: "primary" },
        ],
        angles: [
          { vertex: "E", arm1: "A", arm2: "D", tone: "primary", radius: 28, label: "96°" },
          { vertex: "C", arm1: "A", arm2: "D", tone: "secondary", radius: 28, label: "∠ACD" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "A", arm2: "D", radius: 28 },
            to: { kind: "angle", vertex: "E", arm1: "A", arm2: "D", radius: 28 },
            tone: "secondary",
            dashed: true,
            curve: 34,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓內接四邊形對角",
          en: "opp. ∠s, cyclic quad.",
        },
        tone: "primary",
      },
    },
    {
      id: "s3-split-adc",
      phase: "setup",
      subtitle: {
        "zh-HK": "再看 $\\angle ADC$：弦 $BD$ 把它拆成已知角 $\\angle BDC$ 與旁邊的 $\\angle ADB$。",
        en: "Next check $\\angle ADC$: chord $BD$ splits it into given $\\angle BDC$ and adjacent $\\angle ADB$.",
      },
      formula: {
        "zh-HK": "$\\angle ADC = \\angle ADB + \\angle BDC$",
        en: "$\\angle ADC = \\angle ADB + \\angle BDC$",
      },
      highlight: {
        id: "h-s3-split-adc",
        caption: {
          "zh-HK": "頂點 D 把 ∠ADC 拆為 ∠ADB 與 ∠BDC",
          en: "Split ∠ADC at vertex D into ∠ADB and ∠BDC",
        },
        segments: [
          { a: "C", b: "D", tone: "primary" },
          { a: "B", b: "D", tone: "primary" },
          { a: "A", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "D", arm1: "B", arm2: "C", tone: "primary", radius: 88, label: "14°" },
          { vertex: "D", arm1: "A", arm2: "B", tone: "secondary", radius: 44, label: "∠ADB" },
          { vertex: "D", arm1: "A", arm2: "C", tone: "secondary", radius: 108, label: "∠ADC" },
        ],
      },
      callout: {
        custom: { "zh-HK": "同頂點拆角", en: "Split angle at D" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2021-q22-arcs",
        prompt: {
          "zh-HK": "動動腦：由已知等弦 $AC = BD$，可直接推出哪組劣弧相等？",
          en: "Think: from equal chords $AC = BD$, which pair of minor arcs are equal?",
        },
        options: [
          {
            id: "opt-ab-bc",
            label: { "zh-HK": "弧 $AB =$ 弧 $BC$", en: "Arc $AB =$ Arc $BC$" },
            correct: false,
            hint: {
              "zh-HK": "弦 $AC$ 對著整段弧 $ABC$，不是只對弧 $AB$ 或弧 $BC$，再看看弦 $AC$ 與 $BD$ 各自所對的弧。",
              en: "Chord $AC$ subtends the whole arc $ABC$, not just arc $AB$ or $BC$ — check the full arc of each equal chord.",
            },
          },
          {
            id: "opt-ae-de",
            label: { "zh-HK": "弧 $AE =$ 弧 $DE$", en: "Arc $AE =$ Arc $DE$" },
            correct: false,
            hint: {
              "zh-HK": "題目並無 $AE = DE$ 的條件，應盯緊兩條已知等弦 $AC$ 與 $BD$。",
              en: "We are not given $AE = DE$ — focus on the two given equal chords $AC$ and $BD$.",
            },
          },
          {
            id: "opt-abc-bcd",
            label: { "zh-HK": "弧 $ABC =$ 弧 $BCD$", en: "Arc $ABC =$ Arc $BCD$" },
            correct: true,
            hint: {
              "zh-HK": "答對！由等弦對等弧得弧 $ABC =$ 弧 $BCD$，扣減重疊弧 $BC$ 就能接通 $\\angle ADB$ 與目標角！",
              en: "Spot on! Equal chords give arc $ABC =$ arc $BCD$; subtracting overlap arc $BC$ links $\\angle ADB$ to our target!",
            },
          },
        ],
      },
    },
    {
      id: "s4-equal-chords-arcs",
      phase: "setup",
      subtitle: {
        "zh-HK": "動用未用的等弦 $AC = BD$：等弦對等弧，所以劣弧 $ABC$ 等於劣弧 $BCD$！",
        en: "Use the unused equal chords $AC = BD$: equal chords subtend equal arcs, so arc $ABC$ equals arc $BCD$!",
      },
      formula: {
        "zh-HK": "$AC = BD \\Longrightarrow \\widehat{ABC} = \\widehat{BCD}$",
        en: "$AC = BD \\Longrightarrow \\widehat{ABC} = \\widehat{BCD}$",
      },
      highlight: {
        id: "h-s4-equal-chords-arcs",
        caption: {
          "zh-HK": "等弦 AC = BD 對等弧 ABC = BCD",
          en: "Equal chords AC = BD subtend equal arcs ABC = BCD",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "C",
            tone: "primary",
            label: { "zh-HK": "弧 ABC", en: "Arc ABC" },
            labelOffset: [42, -16],
          },
          {
            centerId: "O",
            from: "B",
            to: "D",
            tone: "secondary",
            label: { "zh-HK": "弧 BCD", en: "Arc BCD" },
            labelOffset: [-42, -18],
          },
        ],
        segments: [
          { a: "A", b: "C", tone: "primary", tickCount: 1, tickPos: 0.42 },
          { a: "B", b: "D", tone: "secondary", tickCount: 1, tickPos: 0.56 },
        ],
      },
      callout: {
        theorem: {
          zh: "等弦對等弧",
          en: "equal chords, equal arcs",
        },
        tone: "primary",
      },
    },
    {
      id: "s5-subtract-arc",
      phase: "setup",
      subtitle: {
        "zh-HK": "弧 $ABC$ 與弧 $BCD$ 共用頂部重疊弧 $BC$，兩邊齊減弧 $BC$，立即分離出兩段等弧 $AB = CD$！",
        en: "Arcs $ABC$ and $BCD$ share the top overlap arc $BC$; subtracting arc $BC$ from both leaves equal arcs $AB = CD$!",
      },
      formula: {
        "zh-HK": "$\\widehat{ABC} - \\widehat{BC} = \\widehat{BCD} - \\widehat{BC} \\Longrightarrow \\widehat{AB} = \\widehat{CD}$",
        en: "$\\widehat{ABC} - \\widehat{BC} = \\widehat{BCD} - \\widehat{BC} \\Longrightarrow \\widehat{AB} = \\widehat{CD}$",
      },
      highlight: {
        id: "h-s5-subtract-arc",
        caption: {
          "zh-HK": "扣減重疊弧 BC 得等弧 AB = CD",
          en: "Subtract overlap arc BC to get equal arcs AB = CD",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "B",
            tone: "secondary",
            label: { "zh-HK": "等弧 AB", en: "Arc AB" },
            labelOffset: [30, -10],
          },
          {
            centerId: "O",
            from: "C",
            to: "D",
            tone: "secondary",
            label: { "zh-HK": "等弧 CD", en: "Arc CD" },
            labelOffset: [-34, -10],
          },
          {
            centerId: "O",
            from: "B",
            to: "C",
            tone: "primary",
            label: { "zh-HK": "重疊弧 BC", en: "Overlap BC" },
            labelOffset: [4, -30],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "扣減重疊弧 BC", en: "Subtract overlap arc BC" },
        tone: "secondary",
      },
    },
    {
      id: "s6-equal-arcs-angles",
      phase: "setup",
      subtitle: {
        "zh-HK": "等弧 $AB$ 與 $CD$ 分別對著圓周角 $\\angle ADB$ 與目標角 $\\angle CAD$，所以兩角相等！路線全通，進下半場順推！",
        en: "Equal arcs $AB$ and $CD$ subtend inscribed angles $\\angle ADB$ and target $\\angle CAD$, so they are equal! Plan closed — solve forward!",
      },
      formula: {
        "zh-HK": "$\\widehat{AB} = \\widehat{CD} \\Longrightarrow \\angle ADB = \\angle CAD$",
        en: "$\\widehat{AB} = \\widehat{CD} \\Longrightarrow \\angle ADB = \\angle CAD$",
      },
      highlight: {
        id: "h-s6-equal-arcs-angles",
        caption: {
          "zh-HK": "等弧 AB = CD 對等圓周角 ∠ADB = ∠CAD",
          en: "Equal arcs AB = CD subtend equal ∠ADB = ∠CAD",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "B",
            tone: "secondary",
            label: { "zh-HK": "等弧 AB", en: "Arc AB" },
            labelOffset: [30, -10],
          },
          {
            centerId: "O",
            from: "C",
            to: "D",
            tone: "secondary",
            label: { "zh-HK": "等弧 CD", en: "Arc CD" },
            labelOffset: [-34, -10],
          },
        ],
        segments: [
          { a: "A", b: "C", tone: "target" },
          { a: "A", b: "D", tone: "target" },
          { a: "B", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 39, doubleArc: true, label: "∠CAD" },
          { vertex: "D", arm1: "A", arm2: "B", tone: "secondary", radius: 44, doubleArc: true, label: "∠ADB" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "A", arm2: "B", radius: 44 },
            to: { kind: "angle", vertex: "A", arm1: "C", arm2: "D", radius: 39 },
            tone: "target",
            dashed: true,
            curve: -48,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等弧對等圓周角",
          en: "equal arcs, equal ∠s",
        },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-acd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：在圓內接四邊形 $ACDE$ 中，由對角互補先算出 $\\angle ACD$。",
        en: "Step 1: In cyclic quadrilateral $ACDE$, opposite angles sum to $180^{\\circ}$, giving $\\angle ACD$.",
      },
      formula: {
        "zh-HK": "$\\angle ACD = 180^{\\circ} - 96^{\\circ} = 84^{\\circ}$",
        en: "$\\angle ACD = 180^{\\circ} - 96^{\\circ} = 84^{\\circ}$",
      },
      highlight: {
        id: "h-f1-acd",
        caption: {
          "zh-HK": "圓內接四邊形 ACDE 對角得 ∠ACD = 84°",
          en: "Opposite angles of cyclic quad ACDE give ∠ACD = 84°",
        },
        polygons: [{ points: ["A", "C", "D", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "C", tone: "derived" },
          { a: "C", b: "D", tone: "derived" },
          { a: "D", b: "E", tone: "derived" },
          { a: "A", b: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "E", arm1: "A", arm2: "D", tone: "primary", radius: 28, label: "96°" },
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 28, label: "84°" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "E", arm1: "A", arm2: "D", radius: 28 },
            to: { kind: "angle", vertex: "C", arm1: "A", arm2: "D", radius: 28 },
            tone: "derived",
            curve: -34,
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
      persistOverlay: {
        angles: [
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 28, label: "84°" },
        ],
      },
    },
    {
      id: "f2-equal-arcs",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：由題幹等弦 $AC = BD$，先得出兩條對應劣弧相等：弧 $ABC =$ 弧 $BCD$。",
        en: "Step 2: From given equal chords $AC = BD$, their subtended minor arcs are equal: arc $ABC =$ arc $BCD$.",
      },
      formula: {
        "zh-HK": "$AC = BD \\Longrightarrow \\widehat{ABC} = \\widehat{BCD}$",
        en: "$AC = BD \\Longrightarrow \\widehat{ABC} = \\widehat{BCD}$",
      },
      highlight: {
        id: "h-f2-equal-arcs",
        caption: {
          "zh-HK": "等弦對等弧：弧 ABC = 弧 BCD",
          en: "Equal chords subtend equal arcs ABC = BCD",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "C",
            tone: "derived",
            label: { "zh-HK": "弧 ABC", en: "Arc ABC" },
            labelOffset: [42, -16],
          },
          {
            centerId: "O",
            from: "B",
            to: "D",
            tone: "secondary",
            label: { "zh-HK": "弧 BCD", en: "Arc BCD" },
            labelOffset: [-42, -18],
          },
        ],
        segments: [
          { a: "A", b: "C", tone: "derived", tickCount: 1, tickPos: 0.42 },
          { a: "B", b: "D", tone: "secondary", tickCount: 1, tickPos: 0.56 },
        ],
      },
      callout: {
        theorem: {
          zh: "等弦對等弧",
          en: "equal chords, equal arcs",
        },
        tone: "derived",
      },
    },
    {
      id: "f3-sub-overlap",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：從弧 $ABC$ 與弧 $BCD$ 同時扣減重疊弧 $BC$，得到分離等弧 $AB =$ 弧 $CD$。",
        en: "Step 3: Subtracting the shared overlap arc $BC$ from both arcs yields equal arcs $AB = CD$.",
      },
      formula: {
        "zh-HK": "$\\widehat{ABC} - \\widehat{BC} = \\widehat{BCD} - \\widehat{BC} \\Longrightarrow \\widehat{AB} = \\widehat{CD}$",
        en: "$\\widehat{ABC} - \\widehat{BC} = \\widehat{BCD} - \\widehat{BC} \\Longrightarrow \\widehat{AB} = \\widehat{CD}$",
      },
      highlight: {
        id: "h-f3-sub-overlap",
        caption: {
          "zh-HK": "扣減重疊弧 BC 得等弧 AB = CD",
          en: "Subtract overlap arc BC to get equal arcs AB = CD",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "B",
            tone: "derived",
            label: { "zh-HK": "等弧 AB", en: "Arc AB" },
            labelOffset: [30, -10],
          },
          {
            centerId: "O",
            from: "C",
            to: "D",
            tone: "derived",
            label: { "zh-HK": "等弧 CD", en: "Arc CD" },
            labelOffset: [-34, -10],
          },
          {
            centerId: "O",
            from: "B",
            to: "C",
            tone: "secondary",
            label: { "zh-HK": "重疊弧 BC", en: "Overlap BC" },
            labelOffset: [4, -30],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "扣減重疊弧 BC", en: "Subtract overlap arc BC" },
        tone: "derived",
      },
    },
    {
      id: "f4-equal-angles",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：設目標角 $\\angle CAD = x$；由等弧 $AB =$ 弧 $CD$ 對等圓周角，把 $x$ 搬去 $\\angle ADB$。",
        en: "Step 4: Let target $\\angle CAD = x$; equal arcs $AB = CD$ subtend equal inscribed angles, transferring $x$ to $\\angle ADB$.",
      },
      formula: {
        "zh-HK": "$\\text{設 } \\angle CAD = x \\Longrightarrow \\angle ADB = x$",
        en: "$\\text{Let } \\angle CAD = x \\Longrightarrow \\angle ADB = x$",
      },
      highlight: {
        id: "h-f4-equal-angles",
        caption: {
          "zh-HK": "等弧對等圓周角得 ∠ADB = ∠CAD = x",
          en: "Equal arcs give equal inscribed angles ∠ADB = ∠CAD = x",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "B",
            tone: "derived",
            label: { "zh-HK": "等弧 AB", en: "Arc AB" },
            labelOffset: [30, -10],
          },
          {
            centerId: "O",
            from: "C",
            to: "D",
            tone: "derived",
            label: { "zh-HK": "等弧 CD", en: "Arc CD" },
            labelOffset: [-34, -10],
          },
        ],
        segments: [
          { a: "A", b: "C", tone: "target" },
          { a: "A", b: "D", tone: "derived" },
          { a: "B", b: "D", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 39, doubleArc: true, label: "x" },
          { vertex: "D", arm1: "A", arm2: "B", tone: "derived", radius: 44, doubleArc: true, label: "x" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "C", arm2: "D", radius: 39 },
            to: { kind: "angle", vertex: "D", arm1: "A", arm2: "B", radius: 44 },
            tone: "derived",
            curve: 48,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等弧對等圓周角",
          en: "equal arcs, equal ∠s",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 39, doubleArc: true, label: "x" },
          { vertex: "D", arm1: "A", arm2: "B", tone: "derived", radius: 44, doubleArc: true, label: "x" },
        ],
      },
    },
    {
      id: "f5-adc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：在頂點 $D$ 把相鄰兩角 $\\angle ADB = x$ 與 $\\angle BDC = 14^{\\circ}$ 合併，寫出整隻 $\\angle ADC$。",
        en: "Step 5: At vertex $D$, combine adjacent angles $\\angle ADB = x$ and $\\angle BDC = 14^{\\circ}$ to express $\\angle ADC$.",
      },
      formula: {
        "zh-HK": "$\\angle ADC = x + 14^{\\circ}$",
        en: "$\\angle ADC = x + 14^{\\circ}$",
      },
      highlight: {
        id: "h-f5-adc",
        caption: {
          "zh-HK": "頂點 D 相鄰兩角合出 ∠ADC = x + 14°",
          en: "Adjacent angles at D combine to ∠ADC = x + 14°",
        },
        segments: [
          { a: "C", b: "D", tone: "derived" },
          { a: "B", b: "D", tone: "derived" },
          { a: "A", b: "D", tone: "derived" },
        ],
        angles: [
          { vertex: "D", arm1: "B", arm2: "C", tone: "primary", radius: 88, label: "14°" },
          { vertex: "D", arm1: "A", arm2: "B", tone: "secondary", radius: 44, doubleArc: true, label: "x" },
          { vertex: "D", arm1: "A", arm2: "C", tone: "derived", radius: 108, label: "x + 14°" },
        ],
      },
      callout: {
        custom: { "zh-HK": "相鄰角相加", en: "Sum of adjacent ∠s" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "D", arm1: "A", arm2: "C", tone: "derived", radius: 108, label: "x + 14°" },
        ],
      },
    },
    {
      id: "f6-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 6 步：在 $\\triangle ACD$ 內用三角形內角和解出 $x$，即得目標角 $\\angle CAD = 41^{\\circ}$！（選 A）",
        en: "Step 6: Apply the angle sum of $\\triangle ACD$ to solve for $x$, giving target $\\angle CAD = 41^{\\circ}$! (Ans: A)",
      },
      formula: {
        "zh-HK": "$x + (x + 14^{\\circ}) + 84^{\\circ} = 180^{\\circ} \\Longrightarrow 2x = 82^{\\circ} \\Longrightarrow \\angle CAD = 41^{\\circ}$",
        en: "$x + (x + 14^{\\circ}) + 84^{\\circ} = 180^{\\circ} \\Longrightarrow 2x = 82^{\\circ} \\Longrightarrow \\angle CAD = 41^{\\circ}$",
      },
      highlight: {
        id: "h-f6-final",
        caption: {
          "zh-HK": "△ACD 內角和解出目標角 ∠CAD = 41°",
          en: "Angle sum of △ACD gives final answer ∠CAD = 41°",
        },
        polygons: [{ points: ["A", "C", "D"], tone: "derived" }],
        segments: [
          { a: "A", b: "C", tone: "target" },
          { a: "A", b: "D", tone: "target" },
          { a: "C", b: "D", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "D", tone: "secondary", radius: 28, label: "84°" },
          { vertex: "D", arm1: "A", arm2: "C", tone: "secondary", radius: 108, label: "x + 14°" },
          { vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 39, label: "41°" },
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
        { kind: "angle", vertex: "E", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "D", arm1: "B", arm2: "C" },
        { kind: "angle", vertex: "D", arm1: "A", arm2: "B" },
      ],
      persistOverlay: {
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 39, label: "41°" },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "等弦減重疊弧", en: "Equal Chords & Overlap" },
      text: {
        "zh-HK": "由等弦 $AC = BD$ 得 $\\widehat{ABC} = \\widehat{BCD}$，扣減重疊弧 $BC$ 得 $\\widehat{AB} = \\widehat{CD}$，從而 $\\angle ADB = \\angle CAD$。",
        en: "Equal chords $AC = BD$ give $\\widehat{ABC} = \\widehat{BCD}$; subtracting overlap arc $BC$ yields $\\widehat{AB} = \\widehat{CD}$, so $\\angle ADB = \\angle CAD$.",
      },
    },
    {
      badge: { zh: "圓內接四邊形", en: "Cyclic Quad" },
      text: {
        "zh-HK": "利用圓內接四邊形 $ACDE$ 由 $\\angle AED = 96^{\\circ}$ 求 $\\angle ACD$，再在 $\\triangle ACD$ 用內角和一次解出 $\\angle CAD$。",
        en: "Use cyclic quadrilateral $ACDE$ to get $\\angle ACD$ from $\\angle AED = 96^{\\circ}$, then solve for $\\angle CAD$ via the angle sum of $\\triangle ACD$.",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓形見「交錯等弦 $AC = BD$」：先用等弦對等弧，再扣減中間重疊弧 $BC$ 換出等弧 $AB = CD$，隨即用等弧對等圓周角把未知角送進同一三角形一次解出！",
    en: "When equal chords $AC = BD$ overlap on a circle, match their arcs and subtract shared arc $BC$ to get equal arcs $AB = CD$, linking equal inscribed angles inside one triangle.",
  },
};
