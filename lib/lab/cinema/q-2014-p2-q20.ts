import type { LabPrototype } from "../types.ts";

export const Q_2014_P2_Q20: LabPrototype = {
  id: "dse-2014-p2-q20",
  questionId: "dse-2014-p2-q20",
  wave: 6,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2014 P2 Q20 · 圓形求角 · 直徑與圓周角",
    en: "2014 P2 Q20 · Circle Angles · Diameter & Inscribed Angles",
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
        "zh-HK": "$AC$ 為圓 $ABCDE$ 的直徑",
        en: "$AC$ is a diameter of the circle $ABCDE$",
      },
      givenId: "g-diameter",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$\\angle ADE = 28^{\\circ}$",
        en: "$\\angle ADE = 28^{\\circ}$",
      },
      givenId: "g-ade",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle CBE =$", en: "$\\angle CBE =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-diameter": {
      id: "g-diameter",
      caption: {
        "zh-HK": "AC 為圓 ABCDE 的直徑",
        en: "AC is a diameter of circle ABCDE",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      segments: [
        {
          a: "A",
          b: "C",
          tone: "primary",
          label: { "zh-HK": "直徑", en: "Diameter" },
          labelOffset: [-46, -12],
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
    "g-ade": {
      id: "g-ade",
      caption: {
        "zh-HK": "題幹已知 ∠ADE = 28°",
        en: "Given ∠ADE = 28°",
      },
      segments: [
        { a: "A", b: "D", tone: "primary" },
        { a: "D", b: "E", tone: "primary" },
      ],
      angles: [
        {
          vertex: "D",
          arm1: "A",
          arm2: "E",
          tone: "primary",
          radius: 56,
          label: "28°",
          labelOffset: [0, 4],
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-cbe",
    caption: { "zh-HK": "所求目標角 ∠CBE", en: "Target angle ∠CBE" },
    segments: [
      { a: "B", b: "C", tone: "target" },
      { a: "B", b: "E", tone: "target" },
    ],
    angles: [
      {
        vertex: "B",
        arm1: "C",
        arm2: "E",
        tone: "target",
        radius: 34,
        label: "?",
        labelOffset: [-2, 2],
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
        "zh-HK": "目標角 $\\angle CBE$ 夾在弦 $BC$ 與 $BE$ 之間，已知則有直徑 $AC$ 與遠處的 $\\angle ADE = 28^{\\circ}$。",
        en: "Target $\\angle CBE$ sits between chords $BC$ and $BE$, while diameter $AC$ and $\\angle ADE = 28^{\\circ}$ lie elsewhere.",
      },
      formula: {
        "zh-HK": "目標：$\\angle CBE$（怎樣把直徑 $AC$ 變成頂點 $B$ 旁的直角？）",
        en: "Goal: $\\angle CBE$ (how can diameter $AC$ form a right angle at vertex $B$?)",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "鎖定目標角 ∠CBE 與直徑 AC",
          en: "Lock target angle ∠CBE and diameter AC",
        },
        segments: [
          { a: "B", b: "C", tone: "target" },
          { a: "B", b: "E", tone: "target" },
          {
            a: "A",
            b: "C",
            tone: "primary",
            label: { "zh-HK": "直徑", en: "Diameter" },
            labelOffset: [-46, -12],
          },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "target",
            radius: 34,
            label: "∠CBE",
            labelOffset: [-2, 2],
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
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "primary",
            radius: 56,
            label: "28°",
            labelOffset: [0, 4],
          },
        ],
      },
      checkpoint: {
        id: "cp-2014-q20-aux",
        prompt: {
          "zh-HK": "動動腦：連哪條輔助線，能在頂點 $B$ 用上直徑 $AC$ 的半圓直角，又同時接通弧 $AE$？",
          en: "Think: which auxiliary line unlocks a semi-circle right angle at $B$ and connects to arc $AE$?",
        },
        options: [
          {
            id: "opt-ae",
            label: { "zh-HK": "連弦 $AE$", en: "Join chord $AE$" },
            correct: false,
            hint: {
              "zh-HK": "連 $AE$ 無法在頂點 $B$ 圍出對著直徑 $AC$ 的圓周角，再看直徑端點 $A$ 與目標頂點 $B$。",
              en: "Joining $AE$ does not form an angle at $B$ on diameter $AC$ — look at diameter endpoint $A$ and vertex $B$.",
            },
          },
          {
            id: "opt-ab",
            label: { "zh-HK": "連弦 $AB$", en: "Join chord $AB$" },
            correct: true,
            hint: {
              "zh-HK": "答對！連 $AB$ 立刻在頂點 $B$ 圍出對著直徑 $AC$ 的 $\\angle ABC$，並做出對著弧 $AE$ 的 $\\angle ABE$！",
              en: "Spot on! Joining $AB$ forms $\\angle ABC$ on diameter $AC$ and creates $\\angle ABE$ on arc $AE$ at once!",
            },
          },
          {
            id: "opt-cd",
            label: { "zh-HK": "連弦 $CD$", en: "Join chord $CD$" },
            correct: false,
            hint: {
              "zh-HK": "連 $CD$ 雖在點 $D$ 做出直角，但留在圖的底部，無法直接連回頂點 $B$ 的 $\\angle CBE$。",
              en: "Joining $CD$ makes a right angle at $D$ near the bottom, not directly linked to $\\angle CBE$ at $B$.",
            },
          },
        ],
      },
    },
    {
      id: "s2-aux-ab",
      phase: "setup",
      subtitle: {
        "zh-HK": "先畫出關鍵輔助線：連接弦 $AB$，把直徑 $AC$ 與頂點 $B$ 圍成直角三角形 $\\triangle ABC$。",
        en: "Draw the key auxiliary line: join chord $AB$ to form $\\triangle ABC$ on diameter $AC$.",
      },
      formula: {
        "zh-HK": "作輔助弦 $AB$（連起直徑端點 $A$ 與頂點 $B$）",
        en: "Construct auxiliary chord $AB$ (connecting diameter endpoint $A$ and vertex $B$)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "A", b: "B", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-aux-ab",
        caption: { "zh-HK": "作輔助線 AB", en: "Draw auxiliary chord AB" },
        segments: [
          {
            a: "A",
            b: "B",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 AB", en: "Join AB" },
            labelOffset: [-16, -42],
          },
          { a: "A", b: "C", tone: "primary" },
          { a: "B", b: "C", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助線 AB", en: "Draw aux chord AB" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          {
            a: "A",
            b: "B",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 AB", en: "Join AB" },
            labelOffset: [-16, -42],
          },
        ],
      },
    },
    {
      id: "s3-split-abc",
      phase: "setup",
      subtitle: {
        "zh-HK": "在頂點 $B$，弦 $BE$ 把大整角 $\\angle ABC$ 拆成兩份：要求 $\\angle CBE$，只需先找 $\\angle ABC$ 與 $\\angle ABE$。",
        en: "At vertex $B$, chord $BE$ splits whole angle $\\angle ABC$ into two parts: finding $\\angle CBE$ needs $\\angle ABC$ and $\\angle ABE$.",
      },
      formula: {
        "zh-HK": "$\\angle CBE = \\angle ABC - \\angle ABE$",
        en: "$\\angle CBE = \\angle ABC - \\angle ABE$",
      },
      highlight: {
        id: "h-s3-split-abc",
        caption: {
          "zh-HK": "頂點 B 拆角：∠CBE = ∠ABC − ∠ABE",
          en: "Split angle at B: ∠CBE = ∠ABC − ∠ABE",
        },
        segments: [
          { a: "A", b: "B", tone: "auxiliary", dashed: true },
          { a: "B", b: "E", tone: "secondary" },
          { a: "B", b: "C", tone: "target" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "primary",
            radius: 108,
            label: "∠ABC",
            labelOffset: [4, 2],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "E",
            tone: "secondary",
            radius: 52,
            label: "∠ABE",
            labelOffset: [2, 0],
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "target",
            radius: 34,
            label: "∠CBE",
            labelOffset: [-2, 2],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "同頂點拆角", en: "Split angle at B" },
        tone: "secondary",
      },
    },
    {
      id: "s4-semi-circle",
      phase: "setup",
      subtitle: {
        "zh-HK": "先找大整角 $\\angle ABC$：因為 $AC$ 是圓的直徑，半圓上的圓周角必為直角 $90^{\\circ}$！",
        en: "First find whole angle $\\angle ABC$: since $AC$ is a diameter, the angle in a semi-circle is $90^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$AC \\text{ 為直徑} \\Longrightarrow \\angle ABC = 90^{\\circ}$",
        en: "$AC \\text{ is a diameter} \\Longrightarrow \\angle ABC = 90^{\\circ}$",
      },
      highlight: {
        id: "h-s4-semi-circle",
        caption: {
          "zh-HK": "直徑 AC 所對半圓上的圓周角 ∠ABC = 90°",
          en: "Angle in semi-circle on diameter AC: ∠ABC = 90°",
        },
        segments: [
          {
            a: "A",
            b: "C",
            tone: "primary",
            label: { "zh-HK": "直徑", en: "Diameter" },
            labelOffset: [-46, -12],
          },
          { a: "B", b: "C", tone: "primary" },
          { a: "A", b: "B", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            radius: 80,
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [50, 30],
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
      id: "s5-same-seg",
      phase: "setup",
      subtitle: {
        "zh-HK": "再找 $\\angle ABE$：它與已知的 $\\angle ADE = 28^{\\circ}$ 對著同一條弧 $AE$，兩角相等，路線全通！",
        en: "Next find $\\angle ABE$: it subtends the same arc $AE$ as given $\\angle ADE = 28^{\\circ}$, so they are equal — route closed!",
      },
      formula: {
        "zh-HK": "$\\angle ABE \\Longleftarrow \\angle ADE = 28^{\\circ} \\quad (\\text{進下半場順推})$",
        en: "$\\angle ABE \\Longleftarrow \\angle ADE = 28^{\\circ} \\quad (\\text{solve forward!})$",
      },
      highlight: {
        id: "h-s5-same-seg",
        caption: {
          "zh-HK": "同弧 AE 上的圓周角 ∠ABE = ∠ADE",
          en: "Angles in the same segment on arc AE: ∠ABE = ∠ADE",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "E",
            tone: "secondary",
            label: { "zh-HK": "同弧 AE", en: "Arc AE" },
            labelOffset: [28, -18],
          },
        ],
        segments: [
          { a: "A", b: "B", tone: "auxiliary", dashed: true },
          { a: "B", b: "E", tone: "secondary" },
          { a: "A", b: "D", tone: "primary" },
          { a: "D", b: "E", tone: "primary" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "E",
            tone: "secondary",
            radius: 52,
            label: "∠ABE",
            labelOffset: [2, 0],
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "primary",
            radius: 56,
            label: "28°",
            labelOffset: [0, 4],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "B",
              arm1: "A",
              arm2: "E",
              radius: 52,
              offset: [0, 4],
            },
            to: {
              kind: "angle",
              vertex: "D",
              arm1: "A",
              arm2: "E",
              radius: 56,
              offset: [-4, 0],
            },
            tone: "secondary",
            dashed: true,
            curve: 46,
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

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer!) ─
    {
      id: "f1-semi-circle",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：$AC$ 是圓的直徑，由半圓上的圓周角，立刻得 $\\angle ABC = 90^{\\circ}$。",
        en: "Step 1: Since $AC$ is a diameter, the angle in a semi-circle immediately gives $\\angle ABC = 90^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle ABC = 90^{\\circ}$",
        en: "$\\angle ABC = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f1-semi-circle",
        caption: {
          "zh-HK": "半圓上的圓周角得 ∠ABC = 90°",
          en: "Angle in semi-circle gives ∠ABC = 90°",
        },
        segments: [
          { a: "A", b: "C", tone: "derived" },
          { a: "B", b: "C", tone: "derived" },
          { a: "A", b: "B", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "derived",
            radius: 80,
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "derived",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [50, 30],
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
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "derived",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [50, 30],
          },
        ],
      },
    },
    {
      id: "f2-same-seg",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：由同弓形內的圓周角，把同弧 $AE$ 上的 $28^{\\circ}$ 從 $\\angle ADE$ 搬去 $\\angle ABE$。",
        en: "Step 2: By angles in the same segment on arc $AE$, transfer $28^{\\circ}$ from $\\angle ADE$ up to $\\angle ABE$.",
      },
      formula: {
        "zh-HK": "$\\angle ABE = \\angle ADE = 28^{\\circ}$",
        en: "$\\angle ABE = \\angle ADE = 28^{\\circ}$",
      },
      highlight: {
        id: "h-f2-same-seg",
        caption: {
          "zh-HK": "同弓形內的圓周角傳遞 28° 至 ∠ABE",
          en: "Angles in same segment transfer 28° to ∠ABE",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "E",
            tone: "secondary",
            label: { "zh-HK": "同弧 AE", en: "Arc AE" },
            labelOffset: [28, -18],
          },
        ],
        segments: [
          { a: "A", b: "D", tone: "derived" },
          { a: "D", b: "E", tone: "derived" },
          { a: "B", b: "E", tone: "derived" },
          { a: "A", b: "B", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "E",
            tone: "primary",
            radius: 56,
            label: "28°",
            labelOffset: [0, 4],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "E",
            tone: "derived",
            radius: 52,
            label: "28°",
            labelOffset: [2, 0],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "D",
              arm1: "A",
              arm2: "E",
              radius: 56,
              offset: [-4, 0],
            },
            to: {
              kind: "angle",
              vertex: "B",
              arm1: "A",
              arm2: "E",
              radius: 52,
              offset: [0, 4],
            },
            tone: "derived",
            curve: -46,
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
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "E",
            tone: "derived",
            radius: 52,
            label: "28°",
            labelOffset: [2, 0],
          },
        ],
      },
    },
    {
      id: "f3-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在頂點 $B$，用大直角 $\\angle ABC = 90^{\\circ}$ 減去 $\\angle ABE = 28^{\\circ}$，即得目標角 $\\angle CBE = 62^{\\circ}$！（選 B）",
        en: "Step 3: At vertex $B$, subtract $\\angle ABE = 28^{\\circ}$ from whole right angle $\\angle ABC = 90^{\\circ}$ to get target $\\angle CBE = 62^{\\circ}$! (Ans: B)",
      },
      formula: {
        "zh-HK": "$\\angle CBE = \\angle ABC - \\angle ABE = 90^{\\circ} - 28^{\\circ} = 62^{\\circ}$",
        en: "$\\angle CBE = \\angle ABC - \\angle ABE = 90^{\\circ} - 28^{\\circ} = 62^{\\circ}$",
      },
      highlight: {
        id: "h-f3-final",
        caption: {
          "zh-HK": "得出所求角 ∠CBE = 62°",
          en: "Final answer ∠CBE = 62°",
        },
        segments: [
          { a: "A", b: "B", tone: "auxiliary", dashed: true },
          { a: "B", b: "E", tone: "derived" },
          { a: "B", b: "C", tone: "target" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            radius: 108,
            label: "90°",
            labelOffset: [4, 2],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "E",
            tone: "derived",
            radius: 52,
            label: "28°",
            labelOffset: [2, 0],
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "target",
            radius: 34,
            label: "62°",
            labelOffset: [-2, 2],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "同頂點相減求角", en: "Subtract angles at B" },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "C",
            arm2: "E",
            tone: "target",
            radius: 34,
            label: "62°",
            labelOffset: [-2, 2],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "輔助弦", en: "Aux Chord" },
      text: {
        "zh-HK": "連輔助弦 $AB$（用半圓上的圓周角做出 $\\angle ABC = 90^{\\circ}$，並由同弓形圓周角接通 $\\angle ABE = \\angle ADE$）",
        en: "Join auxiliary chord $AB$ (form $\\angle ABC = 90^{\\circ}$ in the semi-circle and link $\\angle ABE = \\angle ADE$ in the same segment)",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓形見「直徑＋遠處已知角」：把直徑端點連去目標角頂點 $B$，一線同時解鎖「半圓直角 $90^{\\circ}$」與「同弓形搬角」，相減秒出答案！",
    en: "When a circle combines a diameter with a distant given angle, joining diameter endpoint $A$ to target vertex $B$ unlocks both the $90^{\\circ}$ semi-circle angle and the same-segment transfer in one move.",
  },
};
