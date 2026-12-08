import type { LabPrototype } from "../types.ts";

export const Q_2019_P2_Q21: LabPrototype = {
  id: "dse-2019-p2-q21",
  questionId: "dse-2019-p2-q21",
  wave: 8,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2019 P2 Q21 · 圓形求角 · 半圓與等弦",
    en: "2019 P2 Q21 · Circle Angles · Semi-circle & Equal Chords",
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
      text: {
        "zh-HK": "$O$ 是半圓 $ABCD$ 的圓心",
        en: "$O$ is the centre of the semi-circle $ABCD$",
      },
      givenId: "g-semi",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$AC = BD$", en: "$AC = BD$" },
      givenId: "g-chords",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$\\angle COD = 48^{\\circ}$",
        en: "$\\angle COD = 48^{\\circ}$",
      },
      givenId: "g-cod",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle ABD =$", en: "$\\angle ABD =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-semi": {
      id: "g-semi",
      caption: {
        "zh-HK": "O 是半圓 ABCD 的圓心，AB 為直徑",
        en: "O is the centre of semi-circle ABCD with diameter AB",
      },
      circleArcs: [
        {
          centerId: "O",
          from: "A",
          to: "B",
          tone: "primary",
          label: { "zh-HK": "半圓 ABCD", en: "Semi-circle ABCD" },
          labelOffset: [0, -16],
        },
      ],
      segments: [{ a: "A", b: "B", tone: "primary" }],
      points: [
        { id: "O", tone: "primary" },
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
      ],
    },
    "g-chords": {
      id: "g-chords",
      caption: {
        "zh-HK": "已知等弦 AC = BD",
        en: "Given equal chords AC = BD",
      },
      segments: [
        { a: "A", b: "C", tone: "primary", tickCount: 1, tickPos: 0.32 },
        { a: "B", b: "D", tone: "primary", tickCount: 1, tickPos: 0.32 },
      ],
    },
    "g-cod": {
      id: "g-cod",
      caption: {
        "zh-HK": "題幹已知 ∠COD = 48°",
        en: "Given ∠COD = 48°",
      },
      segments: [
        { a: "O", b: "D", tone: "primary" },
        { a: "O", b: "C", tone: "primary" },
      ],
      angles: [
        {
          vertex: "O",
          arm1: "D",
          arm2: "C",
          tone: "primary",
          radius: 48,
          label: "48°",
          labelOffset: [0, -2],
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-abd",
    caption: { "zh-HK": "所求目標角 ∠ABD", en: "Target angle ∠ABD" },
    segments: [
      { a: "A", b: "B", tone: "target" },
      { a: "B", b: "D", tone: "target" },
    ],
    angles: [
      {
        vertex: "B",
        arm1: "A",
        arm2: "D",
        tone: "target",
        radius: 44,
        label: "?",
        labelOffset: [-4, -2],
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
          "點 $O$ 在直徑 $AB$ 上，目標角 $\\angle ABD$ 是對著弧 $AD$ 的圓周角；只要先求同對弧 $AD$ 的圓心角 $\\angle AOD$ 就能折半得答案！",
        en: "Since $O$ lies on diameter $AB$, target $\\angle ABD$ is the inscribed angle on arc $AD$ — finding central angle $\\angle AOD$ on arc $AD$ halves directly to the answer!",
      },
      formula: {
        "zh-HK": "$\\angle ABD \\Longleftarrow \\dfrac{1}{2}\\angle AOD \\quad (\\text{同對弧 } AD)$",
        en: "$\\angle ABD \\Longleftarrow \\dfrac{1}{2}\\angle AOD \\quad (\\text{both on arc } AD)$",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "鎖定目標角 ∠ABD 並轉向圓心角 ∠AOD",
          en: "Link target ∠ABD to central angle ∠AOD on arc AD",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "D",
            tone: "secondary",
            label: { "zh-HK": "弧 AD", en: "Arc AD" },
            labelOffset: [-18, -10],
          },
        ],
        segments: [
          { a: "O", b: "A", tone: "secondary" },
          { a: "O", b: "D", tone: "secondary" },
          { a: "O", b: "B", tone: "target" },
          { a: "B", b: "D", tone: "target" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "target",
            radius: 44,
            label: "∠ABD",
            labelOffset: [-6, -2],
          },
          {
            vertex: "O",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            radius: 34,
            label: "∠AOD",
            labelOffset: [-4, 0],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "B",
              arm1: "A",
              arm2: "D",
              radius: 44,
              offset: [-6, -2],
            },
            to: {
              kind: "angle",
              vertex: "O",
              arm1: "A",
              arm2: "D",
              radius: 34,
              offset: [-4, 0],
            },
            tone: "target",
            dashed: true,
            curve: 36,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓心角兩倍於圓周角",
          en: "∠ at centre twice ∠ at circumference",
        },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "O",
            arm1: "D",
            arm2: "C",
            tone: "primary",
            radius: 48,
            label: "48°",
            labelOffset: [0, -2],
          },
        ],
      },
    },
    {
      id: "s2-st-line",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "直徑 $AOB$ 是直線，$\\angle AOD$、$48^{\\circ}$ 與 $\\angle BOC$ 剛好拼成平角，還差 $\\angle AOD$ 與 $\\angle BOC$ 的關係。",
        en: "Diameter $AOB$ is a straight line, so $\\angle AOD$, $48^{\\circ}$, and $\\angle BOC$ form a straight angle; we only need how $\\angle AOD$ relates to $\\angle BOC$.",
      },
      formula: {
        "zh-HK": "$\\angle AOD + \\angle COD + \\angle BOC = 180^{\\circ}$",
        en: "$\\angle AOD + \\angle COD + \\angle BOC = 180^{\\circ}$",
      },
      highlight: {
        id: "h-s2-st-line",
        caption: {
          "zh-HK": "直徑 AOB 上的三個圓心角拼成平角",
          en: "Three central angles along diameter AOB form a straight angle",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "B",
            tone: "primary",
            label: { "zh-HK": "半圓弧", en: "Semi-circle arc" },
            labelOffset: [0, -16],
          },
        ],
        segments: [
          { a: "A", b: "B", tone: "primary" },
          { a: "O", b: "D", tone: "secondary" },
          { a: "O", b: "C", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "A",
            arm2: "D",
            tone: "target",
            radius: 34,
            label: "∠AOD",
            labelOffset: [-4, 0],
          },
          {
            vertex: "O",
            arm1: "D",
            arm2: "C",
            tone: "primary",
            radius: 48,
            label: "48°",
            labelOffset: [0, -2],
          },
          {
            vertex: "O",
            arm1: "C",
            arm2: "B",
            tone: "secondary",
            radius: 34,
            label: "∠BOC",
            labelOffset: [4, 0],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "直線上的鄰角",
          en: "adj. ∠s on st. line",
        },
        tone: "primary",
      },
      checkpoint: {
        id: "cp-2019-q21-chords",
        prompt: {
          "zh-HK": "動動腦：已知等弦 $AC = BD$，由此可先推出哪兩條弧相等？",
          en: "Think: given equal chords $AC = BD$, which two arcs must be equal?",
        },
        options: [
          {
            id: "opt-ad-dc",
            label: {
              "zh-HK": "弧 $AD$ 等於弧 $DC$",
              en: "Arc $AD$ equals arc $DC$",
            },
            correct: false,
            hint: {
              "zh-HK":
                "弦 $AC$ 對應由 $A$ 經 $D$ 到 $C$ 的整段弧，不是單獨的弧 $AD$ 或弧 $DC$，再沿著兩條等弦找它們各自對著的完整弧。",
              en: "Chord $AC$ subtends the whole arc from $A$ through $D$ to $C$, not arc $AD$ or $DC$ alone — trace the full arc of each chord.",
            },
          },
          {
            id: "opt-cd-cb",
            label: {
              "zh-HK": "弧 $CD$ 等於弧 $CB$",
              en: "Arc $CD$ equals arc $CB$",
            },
            correct: false,
            hint: {
              "zh-HK":
                "弦 $BD$ 對應由 $B$ 經 $C$ 到 $D$ 的整段弧，先核對 $AC$ 與 $BD$ 各自兩端點之間的完整弧。",
              en: "Chord $BD$ subtends the full arc from $B$ through $C$ to $D$ — match each chord to the full arc between its endpoints.",
            },
          },
          {
            id: "opt-adc-bcd",
            label: {
              "zh-HK": "弧 $ADC$ 等於弧 $BCD$",
              en: "Arc $ADC$ equals arc $BCD$",
            },
            correct: true,
            hint: {
              "zh-HK":
                "答對！等弦 $AC = BD$ 對等弧，即弧 $ADC$ 等於弧 $BCD$，兩者正好重疊於中間的弧 $CD$！",
              en: "Spot on! Equal chords $AC = BD$ subtend equal arcs $ADC$ and $BCD$, overlapping right on arc $CD$!",
            },
          },
        ],
      },
    },
    {
      id: "s3-eq-chords-arcs",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "把等弦條件用上：已知 $AC = BD$，由等弦對等弧得整段弧 $ADC$ 與弧 $BCD$ 相等。",
        en: "Use the equal chords: $AC = BD$ gives equal subtended arcs, so arc $ADC$ equals arc $BCD$.",
      },
      formula: {
        "zh-HK": "$AC = BD \\Longrightarrow \\text{弧 } ADC = \\text{弧 } BCD$",
        en: "$AC = BD \\Longrightarrow \\text{arc } ADC = \\text{arc } BCD$",
      },
      highlight: {
        id: "h-s3-eq-chords-arcs",
        caption: {
          "zh-HK": "等弦 AC = BD 對等弧 ADC 與 BCD",
          en: "Equal chords AC = BD subtend equal arcs ADC and BCD",
        },
        segments: [
          { a: "A", b: "C", tone: "primary", tickCount: 1, tickPos: 0.32 },
          { a: "B", b: "D", tone: "primary", tickCount: 1, tickPos: 0.32 },
        ],
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "C",
            tone: "primary",
            label: { "zh-HK": "弧 ADC", en: "Arc ADC" },
            labelOffset: [-66, 22],
          },
          {
            centerId: "O",
            from: "B",
            to: "D",
            tone: "secondary",
            label: { "zh-HK": "弧 BCD", en: "Arc BCD" },
            labelOffset: [66, 22],
          },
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
      id: "s4-sub-overlap",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "弧 $ADC$ 與弧 $BCD$ 共用中間的重疊弧 $CD$；兩邊同時扣走弧 $CD$，剩下兩側的弧 $AD$ 與弧 $BC$ 相等！",
        en: "Arc $ADC$ and arc $BCD$ overlap on middle arc $CD$; subtracting common arc $CD$ leaves arc $AD$ equal to arc $BC$!",
      },
      formula: {
        "zh-HK":
          "$\\text{弧 } AD + \\text{弧 } CD = \\text{弧 } BC + \\text{弧 } CD \\Longrightarrow \\text{弧 } AD = \\text{弧 } BC$",
        en: "$\\text{arc } AD + \\text{arc } CD = \\text{arc } BC + \\text{arc } CD \\Longrightarrow \\text{arc } AD = \\text{arc } BC$",
      },
      highlight: {
        id: "h-s4-sub-overlap",
        caption: {
          "zh-HK": "扣去重疊弧 CD 得弧 AD = 弧 BC",
          en: "Subtract common arc CD to get arc AD = arc BC",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "D",
            to: "C",
            tone: "primary",
            label: { "zh-HK": "重疊弧 CD", en: "Common arc CD" },
            labelOffset: [0, -16],
          },
          {
            centerId: "O",
            from: "A",
            to: "D",
            tone: "secondary",
            label: { "zh-HK": "弧 AD", en: "Arc AD" },
            labelOffset: [-18, -10],
          },
          {
            centerId: "O",
            from: "C",
            to: "B",
            tone: "secondary",
            label: { "zh-HK": "弧 BC", en: "Arc BC" },
            labelOffset: [18, -10],
          },
        ],
        segments: [
          { a: "O", b: "D", tone: "primary" },
          { a: "O", b: "C", tone: "primary" },
        ],
      },
      callout: {
        custom: {
          "zh-HK": "扣減重疊弧 CD",
          en: "Subtract common arc CD",
        },
        tone: "secondary",
      },
    },
    {
      id: "s5-eq-arcs-centre",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "由等弧對等圓心角，鎖定 $\\angle AOD = \\angle BOC$！直徑平角與 $48^{\\circ}$ 全線打通，進下半場順推計算！",
        en: "Equal arcs subtend equal central angles, locking $\\angle AOD = \\angle BOC$! With $48^{\\circ}$ on straight line $AOB$, the full route is ready!",
      },
      formula: {
        "zh-HK":
          "$\\text{弧 } AD = \\text{弧 } BC \\Longrightarrow \\angle AOD = \\angle BOC \\Longrightarrow \\text{可求 } \\angle AOD \\to \\angle ABD$",
        en: "$\\text{arc } AD = \\text{arc } BC \\Longrightarrow \\angle AOD = \\angle BOC \\Longrightarrow \\text{ready for } \\angle AOD \\to \\angle ABD$",
      },
      highlight: {
        id: "h-s5-eq-arcs-centre",
        caption: {
          "zh-HK": "等弧對等圓心角 ∠AOD = ∠BOC，路線全通",
          en: "Equal arcs give equal central angles ∠AOD = ∠BOC; route complete",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "D",
            tone: "secondary",
            label: { "zh-HK": "弧 AD", en: "Arc AD" },
            labelOffset: [-18, -10],
          },
          {
            centerId: "O",
            from: "C",
            to: "B",
            tone: "secondary",
            label: { "zh-HK": "弧 BC", en: "Arc BC" },
            labelOffset: [18, -10],
          },
        ],
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "O", b: "D", tone: "secondary" },
          { a: "O", b: "C", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            radius: 34,
            doubleArc: true,
            label: "∠AOD",
            labelOffset: [-4, 0],
          },
          {
            vertex: "O",
            arm1: "D",
            arm2: "C",
            tone: "primary",
            radius: 48,
            label: "48°",
            labelOffset: [0, -2],
          },
          {
            vertex: "O",
            arm1: "C",
            arm2: "B",
            tone: "secondary",
            radius: 34,
            doubleArc: true,
            label: "∠BOC",
            labelOffset: [4, 0],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等弧對等圓心角",
          en: "equal arcs, equal ∠s",
        },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer!) ─
    {
      id: "f1-eq-chords-arcs",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 1 步：由已知等弦 $AC = BD$，根據等弦對等弧，所對的弧 $ADC$ 與弧 $BCD$ 相等。",
        en: "Step 1: Given equal chords $AC = BD$, equal chords subtend equal arcs, so arc $ADC$ equals arc $BCD$.",
      },
      formula: {
        "zh-HK": "$AC = BD \\Longrightarrow \\text{弧 } ADC = \\text{弧 } BCD$",
        en: "$AC = BD \\Longrightarrow \\text{arc } ADC = \\text{arc } BCD$",
      },
      highlight: {
        id: "h-f1-eq-chords-arcs",
        caption: {
          "zh-HK": "等弦對等弧得弧 ADC = 弧 BCD",
          en: "Equal chords give arc ADC = arc BCD",
        },
        segments: [
          { a: "A", b: "C", tone: "primary", tickCount: 1, tickPos: 0.32 },
          { a: "B", b: "D", tone: "primary", tickCount: 1, tickPos: 0.32 },
        ],
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "C",
            tone: "derived",
            label: { "zh-HK": "弧 ADC", en: "Arc ADC" },
            labelOffset: [-66, 22],
          },
          {
            centerId: "O",
            from: "B",
            to: "D",
            tone: "derived",
            label: { "zh-HK": "弧 BCD", en: "Arc BCD" },
            labelOffset: [66, 22],
          },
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
      id: "f2-sub-overlap",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 2 步：從弧 $ADC$ 與弧 $BCD$ 兩邊同時減去重疊弧 $CD$，得出兩側的弧 $AD$ 與弧 $BC$ 相等。",
        en: "Step 2: Subtract common overlapping arc $CD$ from both sides to get arc $AD$ equal to arc $BC$.",
      },
      formula: {
        "zh-HK":
          "$\\text{弧 } ADC - \\text{弧 } CD = \\text{弧 } BCD - \\text{弧 } CD \\Longrightarrow \\text{弧 } AD = \\text{弧 } BC$",
        en: "$\\text{arc } ADC - \\text{arc } CD = \\text{arc } BCD - \\text{arc } CD \\Longrightarrow \\text{arc } AD = \\text{arc } BC$",
      },
      highlight: {
        id: "h-f2-sub-overlap",
        caption: {
          "zh-HK": "扣減重疊弧 CD 得弧 AD = 弧 BC",
          en: "Subtract common arc CD to get arc AD = arc BC",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "D",
            to: "C",
            tone: "primary",
            label: { "zh-HK": "重疊弧 CD", en: "Common arc CD" },
            labelOffset: [0, -16],
          },
          {
            centerId: "O",
            from: "A",
            to: "D",
            tone: "derived",
            label: { "zh-HK": "弧 AD", en: "Arc AD" },
            labelOffset: [-18, -10],
          },
          {
            centerId: "O",
            from: "C",
            to: "B",
            tone: "derived",
            label: { "zh-HK": "弧 BC", en: "Arc BC" },
            labelOffset: [18, -10],
          },
        ],
        segments: [
          { a: "O", b: "D", tone: "primary" },
          { a: "O", b: "C", tone: "primary" },
        ],
      },
      callout: {
        custom: {
          "zh-HK": "扣減重疊弧 CD",
          en: "Subtract common arc CD",
        },
        tone: "derived",
      },
    },
    {
      id: "f3-eq-arcs-centre",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 3 步：由等弧對等圓心角，弧 $AD =$ 弧 $BC$ 推出對應圓心角 $\\angle AOD = \\angle BOC$（雙弧）。",
        en: "Step 3: Equal arcs subtend equal central angles, so arc $AD =$ arc $BC$ gives $\\angle AOD = \\angle BOC$ (double arcs).",
      },
      formula: {
        "zh-HK": "$\\text{弧 } AD = \\text{弧 } BC \\Longrightarrow \\angle AOD = \\angle BOC$",
        en: "$\\text{arc } AD = \\text{arc } BC \\Longrightarrow \\angle AOD = \\angle BOC$",
      },
      highlight: {
        id: "h-f3-eq-arcs-centre",
        caption: {
          "zh-HK": "等弧對等圓心角 ∠AOD = ∠BOC",
          en: "Equal arcs give equal central angles ∠AOD = ∠BOC",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "D",
            tone: "secondary",
            label: { "zh-HK": "弧 AD", en: "Arc AD" },
            labelOffset: [-18, -10],
          },
          {
            centerId: "O",
            from: "C",
            to: "B",
            tone: "secondary",
            label: { "zh-HK": "弧 BC", en: "Arc BC" },
            labelOffset: [18, -10],
          },
        ],
        segments: [
          { a: "O", b: "A", tone: "derived" },
          { a: "O", b: "D", tone: "derived" },
          { a: "O", b: "C", tone: "derived" },
          { a: "O", b: "B", tone: "derived" },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 34,
            doubleArc: true,
            label: "∠AOD",
            labelOffset: [-4, 0],
          },
          {
            vertex: "O",
            arm1: "C",
            arm2: "B",
            tone: "derived",
            radius: 34,
            doubleArc: true,
            label: "∠BOC",
            labelOffset: [4, 0],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等弧對等圓心角",
          en: "equal arcs, equal ∠s",
        },
        tone: "derived",
      },
    },
    {
      id: "f4-aod",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 4 步：在直徑直線 $AOB$ 上用直線上的鄰角，將平角 $180^{\\circ}$ 減去 $48^{\\circ}$ 再平分，算出 $\\angle AOD = 66^{\\circ}$。",
        en: "Step 4: By adjacent angles on straight line $AOB$, subtract $48^{\\circ}$ from $180^{\\circ}$ and halve to get $\\angle AOD = 66^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle AOD = \\angle BOC = \\dfrac{180^{\\circ} - 48^{\\circ}}{2} = 66^{\\circ}$",
        en: "$\\angle AOD = \\angle BOC = \\dfrac{180^{\\circ} - 48^{\\circ}}{2} = 66^{\\circ}$",
      },
      highlight: {
        id: "h-f4-aod",
        caption: {
          "zh-HK": "直線上的鄰角求得 ∠AOD = ∠BOC = 66°",
          en: "Adjacent angles on straight line give ∠AOD = ∠BOC = 66°",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "B",
            tone: "secondary",
            label: { "zh-HK": "半圓總弧 180°", en: "Semi-circle 180°" },
            labelOffset: [0, -16],
          },
        ],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "O", b: "D", tone: "derived" },
          { a: "O", b: "C", tone: "derived" },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "D",
            arm2: "C",
            tone: "primary",
            radius: 48,
            label: "48°",
            labelOffset: [0, -2],
          },
          {
            vertex: "O",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 34,
            doubleArc: true,
            label: "66°",
            labelOffset: [-4, 0],
          },
          {
            vertex: "O",
            arm1: "C",
            arm2: "B",
            tone: "derived",
            radius: 34,
            doubleArc: true,
            label: "66°",
            labelOffset: [4, 0],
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
            vertex: "O",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 34,
            doubleArc: true,
            label: "66°",
            labelOffset: [-4, 0],
          },
          {
            vertex: "O",
            arm1: "C",
            arm2: "B",
            tone: "derived",
            radius: 34,
            doubleArc: true,
            label: "66°",
            labelOffset: [4, 0],
          },
        ],
      },
    },
    {
      id: "f5-final",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 5 步：圓心角 $\\angle AOD = 66^{\\circ}$ 與圓周角 $\\angle ABD$ 同對弧 $AD$，折半即得目標角 $\\angle ABD = 33^{\\circ}$！（選 B）",
        en: "Step 5: Central angle $\\angle AOD = 66^{\\circ}$ and inscribed angle $\\angle ABD$ subtend arc $AD$, so halving gives $\\angle ABD = 33^{\\circ}$! (Ans: B)",
      },
      formula: {
        "zh-HK": "$\\angle ABD = \\dfrac{1}{2}\\angle AOD = \\dfrac{66^{\\circ}}{2} = 33^{\\circ}$",
        en: "$\\angle ABD = \\dfrac{1}{2}\\angle AOD = \\dfrac{66^{\\circ}}{2} = 33^{\\circ}$",
      },
      highlight: {
        id: "h-f5-final",
        caption: {
          "zh-HK": "圓心角兩倍於圓周角得出 ∠ABD = 33°",
          en: "Final answer ∠ABD = 33°",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "D",
            tone: "secondary",
            label: { "zh-HK": "同對弧 AD", en: "Same arc AD" },
            labelOffset: [-18, -10],
          },
        ],
        segments: [
          { a: "O", b: "A", tone: "derived" },
          { a: "O", b: "D", tone: "derived" },
          { a: "O", b: "B", tone: "target" },
          { a: "B", b: "D", tone: "target" },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 34,
            doubleArc: true,
            label: "66°",
            labelOffset: [-4, 0],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "target",
            radius: 44,
            label: "33°",
            labelOffset: [-4, -2],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "O",
              arm1: "A",
              arm2: "D",
              radius: 34,
              offset: [-4, 0],
            },
            to: {
              kind: "angle",
              vertex: "B",
              arm1: "A",
              arm2: "D",
              radius: 44,
              offset: [-4, -2],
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
        tone: "target",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "O", arm1: "D", arm2: "C" },
        { kind: "angle", vertex: "O", arm1: "C", arm2: "B" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "target",
            radius: 44,
            label: "33°",
            labelOffset: [-4, -2],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "等弦對等弧", en: "Equal Chords" },
      text: {
        "zh-HK":
          "由等弦 $AC = BD$ 得弧 $ADC =$ 弧 $BCD$，扣去重疊弧 $CD$ 後得弧 $AD =$ 弧 $BC$，故 $\\angle AOD = \\angle BOC$",
        en: "Equal chords $AC = BD$ give arc $ADC =$ arc $BCD$; subtracting common arc $CD$ leaves arc $AD =$ arc $BC$, so $\\angle AOD = \\angle BOC$",
      },
    },
    {
      badge: { zh: "目標連動", en: "Target Link" },
      text: {
        "zh-HK":
          "在直徑 $AOB$ 上先由平角 $180^{\\circ}$ 與 $48^{\\circ}$ 求 $\\angle AOD$，再對弧 $AD$ 折半求目標角 $\\angle ABD$",
        en: "Use straight line $AOB$ ($180^{\\circ}$) with $48^{\\circ}$ to find $\\angle AOD$, then halve it on arc $AD$ to get target $\\angle ABD$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK":
      "半圓見等弦 $AC = BD$：先用「等弦對等弧」並扣去重疊弧 $CD$，鎖定等圓心角 $\\angle AOD = \\angle BOC$；再配合直徑平角 $180^{\\circ}$ 求得 $\\angle AOD = 66^{\\circ}$，最後對弧 $AD$ 折半即得 $\\angle ABD = 33^{\\circ}$！",
    en: "When a semi-circle has equal chords $AC = BD$, match their arcs and subtract common arc $CD$ to lock $\\angle AOD = \\angle BOC$; straight line $AOB$ gives $\\angle AOD = 66^{\\circ}$, and halving on arc $AD$ yields $\\angle ABD = 33^{\\circ}$!",
  },
};
