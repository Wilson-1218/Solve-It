import type { LabPrototype } from "../types.ts";

export const Q_2015_P2_Q20: LabPrototype = {
  id: "dse-2015-p2-q20",
  questionId: "dse-2015-p2-q20",
  wave: 9,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2015 P2 Q20 · 圓形求角 · 直徑與等弦",
    en: "2015 P2 Q20 · Circle Angles · Diameter & Equal Chords",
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
        "zh-HK": "$AD$ 是圓 $ABCDE$ 的直徑",
        en: "$AD$ is a diameter of the circle $ABCDE$",
      },
      givenId: "g-diameter",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$\\angle BAD = 58^{\\circ}$",
        en: "$\\angle BAD = 58^{\\circ}$",
      },
      givenId: "g-bad",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$BC = CD$",
        en: "$BC = CD$",
      },
      givenId: "g-equal-chords",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle AEC =$", en: "$\\angle AEC =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-diameter": {
      id: "g-diameter",
      caption: {
        "zh-HK": "AD 是圓 ABCDE 的直徑",
        en: "AD is a diameter of circle ABCDE",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      segments: [
        {
          a: "A",
          b: "D",
          tone: "primary",
          label: { "zh-HK": "直徑", en: "Diameter" },
          labelOffset: [-12, 18],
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
    "g-bad": {
      id: "g-bad",
      caption: {
        "zh-HK": "題幹已知 ∠BAD = 58°",
        en: "Given ∠BAD = 58°",
      },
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
          radius: 34,
          label: "58°",
          labelOffset: [8, -3],
        },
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
  },
  targetHighlight: {
    id: "h-target-aec",
    caption: { "zh-HK": "所求目標角 ∠AEC", en: "Target angle ∠AEC" },
    segments: [
      { a: "E", b: "A", tone: "target" },
      { a: "E", b: "C", tone: "target" },
    ],
    angles: [
      {
        vertex: "E",
        arm1: "A",
        arm2: "C",
        tone: "target",
        radius: 34,
        label: "?",
        labelOffset: [0, 0],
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
        "zh-HK": "目標 $\\angle AEC$ 對著弧 $ABC$；直徑 $AD$、$\\angle BAD = 58^{\\circ}$ 與 $BC = CD$ 都在上半圓。",
        en: "Target $\\angle AEC$ stands on arc $ABC$; diameter $AD$, $\\angle BAD = 58^{\\circ}$, and $BC = CD$ lie above.",
      },
      formula: {
        "zh-HK": "目標：$\\angle AEC$（怎樣串起直徑 $AD$ 與 $BC = CD$？）",
        en: "Goal: $\\angle AEC$ (link diameter $AD$ and $BC = CD$)",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "鎖定目標角 ∠AEC 與已知條件",
          en: "Lock target ∠AEC and given conditions",
        },
        segments: [
          { a: "E", b: "A", tone: "target" },
          { a: "E", b: "C", tone: "target" },
          {
            a: "A",
            b: "D",
            tone: "primary",
            label: { "zh-HK": "直徑", en: "Diameter" },
            labelOffset: [-12, 18],
          },
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "C", tone: "primary", tickCount: 1 },
          { a: "C", b: "D", tone: "primary", tickCount: 1 },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "∠AEC",
            labelOffset: [0, 0],
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "primary",
            radius: 34,
            label: "58°",
            labelOffset: [8, -3],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定目標角", en: "Target angle" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "B", b: "C", tone: "primary", strokeHidden: true, tickCount: 1 },
          { a: "C", b: "D", tone: "primary", strokeHidden: true, tickCount: 1 },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "primary",
            radius: 34,
            label: "58°",
            labelOffset: [8, -3],
          },
        ],
      },
      checkpoint: {
        id: "cp-2015-q20-aux",
        prompt: {
          "zh-HK": "連哪條輔助弦，能同時用上直徑 $AD$ 與等弦 $BC = CD$？",
          en: "Which chord links diameter $AD$ and $BC = CD$ at once?",
        },
        options: [
          {
            id: "opt-bd",
            label: { "zh-HK": "連弦 $BD$", en: "Join chord $BD$" },
            correct: false,
            hint: {
              "zh-HK": "連 $BD$ 未能按 $BC = CD$ 平分 $\\angle BAD$，試從 $A$ 點出發！",
              en: "$BD$ cannot bisect $\\angle BAD$ via $BC = CD$ — start from $A$!",
            },
          },
          {
            id: "opt-ac",
            label: { "zh-HK": "連弦 $AC$", en: "Join chord $AC$" },
            correct: true,
            hint: {
              "zh-HK": "答對！連 $AC$ 既得半圓直角 $\\angle ACD$，又讓 $BC = CD$ 平分 $\\angle BAD$！",
              en: "Right! $AC$ forms right $\\angle ACD$ and lets $BC = CD$ bisect $\\angle BAD$!",
            },
          },
          {
            id: "opt-de",
            label: { "zh-HK": "連弦 $DE$", en: "Join chord $DE$" },
            correct: false,
            hint: {
              "zh-HK": "連 $DE$ 留在下半圓，未能串起直徑 $AD$ 與等弦 $BC = CD$。",
              en: "$DE$ stays below and misses $BC = CD$ on diameter $AD$.",
            },
          },
        ],
      },
    },
    {
      id: "s2-aux-ac",
      phase: "setup",
      subtitle: {
        "zh-HK": "畫出關鍵輔助線：連接弦 $AC$，把直徑 $AD$ 與點 $C$ 圍成 $\\triangle ACD$，並將 $\\angle BAD$ 拆成兩份。",
        en: "Draw the key auxiliary line: join chord $AC$ to form $\\triangle ACD$ on diameter $AD$ and split $\\angle BAD$ into two angles.",
      },
      formula: {
        "zh-HK": "作輔助弦 $AC$（連起直徑端點 $A$ 與等弦交點 $C$）",
        en: "Construct auxiliary chord $AC$ (linking diameter endpoint $A$ to vertex $C$)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "A", b: "C", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-aux-ac",
        caption: {
          "zh-HK": "作輔助弦 AC 圍出 △ACD",
          en: "Draw auxiliary chord AC to form △ACD",
        },
        segments: [
          {
            a: "A",
            b: "C",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 AC", en: "Join AC" },
            labelOffset: [24, -22],
          },
          { a: "A", b: "D", tone: "primary" },
          { a: "C", b: "D", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助線 AC", en: "Draw aux chord AC" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "C", tone: "auxiliary", dashed: true },
        ],
      },
    },
    {
      id: "s3-same-seg-plan",
      phase: "setup",
      subtitle: {
        "zh-HK": "從目標倒推：$\\angle AEC$ 與 $\\angle ADC$ 同對弧 $ABC$，兩角相等，所以要求 $\\angle AEC$ 只需先轉求 $\\angle ADC$！",
        en: "Work backwards from the target: $\\angle AEC$ and $\\angle ADC$ both stand on arc $ABC$, so finding $\\angle AEC$ reduces to finding $\\angle ADC$!",
      },
      formula: {
        "zh-HK": "$\\angle AEC = \\angle ADC$（同對弧 $ABC$）",
        en: "$\\angle AEC = \\angle ADC$ (same arc $ABC$)",
      },
      highlight: {
        id: "h-s3-same-seg-plan",
        caption: {
          "zh-HK": "同弧 ABC 上的圓周角 ∠AEC = ∠ADC",
          en: "Angles in the same segment on arc ABC: ∠AEC = ∠ADC",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "C",
            tone: "secondary",
            label: { "zh-HK": "同弧 ABC", en: "Arc ABC" },
            labelOffset: [-12, -8],
          },
        ],
        segments: [
          { a: "E", b: "A", tone: "target" },
          { a: "E", b: "C", tone: "target" },
          { a: "D", b: "A", tone: "secondary" },
          { a: "D", b: "C", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "∠AEC",
            labelOffset: [0, 0],
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            radius: 24,
            label: "∠ADC",
            labelOffset: [2, 6],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "E",
              arm1: "A",
              arm2: "C",
              radius: 34,
              offset: [8, -8],
            },
            to: {
              kind: "angle",
              vertex: "D",
              arm1: "A",
              arm2: "C",
              radius: 24,
              offset: [-14, 2],
            },
            tone: "secondary",
            dashed: true,
            curve: -48,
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
      id: "s4-semi-circle-plan",
      phase: "setup",
      subtitle: {
        "zh-HK": "轉進 $\\triangle ACD$ 找 $\\angle ADC$：因 $AD$ 是直徑，半圓上的圓周角立即把 $\\angle ACD$ 鎖定為直角！",
        en: "To find $\\angle ADC$ in $\\triangle ACD$: since $AD$ is a diameter, the angle in a semi-circle locks $\\angle ACD$ as a right angle!",
      },
      formula: {
        "zh-HK": "$AD \\text{ 為直徑} \\Longrightarrow \\angle ACD \\text{ 為直角}$",
        en: "$AD \\text{ is a diameter} \\Longrightarrow \\angle ACD \\text{ is a right angle}$",
      },
      highlight: {
        id: "h-s4-semi-circle-plan",
        caption: {
          "zh-HK": "直徑 AD 所對半圓上的圓周角 ∠ACD 為直角",
          en: "Angle in semi-circle on diameter AD is a right angle",
        },
        segments: [
          {
            a: "A",
            b: "D",
            tone: "primary",
            label: { "zh-HK": "直徑", en: "Diameter" },
            labelOffset: [-12, 18],
          },
          { a: "A", b: "C", tone: "auxiliary", dashed: true },
          { a: "C", b: "D", tone: "primary" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            rightAngle: true,
            radius: 16,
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
      id: "s5-equal-chords-plan",
      phase: "setup",
      subtitle: {
        "zh-HK": "在直角 $\\triangle ACD$ 還差 $\\angle CAD$！由等弦 $BC = CD$ 所對的圓周角相等，得 $\\angle BAC = \\angle CAD$，平分 $58^{\\circ}$ 路線全通！",
        en: "In right $\\triangle ACD$, only $\\angle CAD$ remains! Equal chords $BC = CD$ subtend equal angles $\\angle BAC = \\angle CAD$, halving $58^{\\circ}$ — route closed!",
      },
      formula: {
        "zh-HK": "$BC = CD \\implies \\angle BAC = \\angle CAD = \\frac{1}{2}\\angle BAD \\quad (\\text{進下半場順推})$",
        en: "$BC = CD \\implies \\angle BAC = \\angle CAD = \\frac{1}{2}\\angle BAD \\quad (\\text{solve forward!})$",
      },
      highlight: {
        id: "h-s5-equal-chords-plan",
        caption: {
          "zh-HK": "等弦 BC = CD 對等圓周角 ∠BAC = ∠CAD",
          en: "Equal chords BC = CD subtend equal angles ∠BAC = ∠CAD",
        },
        segments: [
          { a: "B", b: "C", tone: "primary", tickCount: 1 },
          { a: "C", b: "D", tone: "primary", tickCount: 1 },
          { a: "A", b: "B", tone: "secondary" },
          { a: "A", b: "C", tone: "auxiliary", dashed: true },
          { a: "A", b: "D", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "primary",
            radius: 142,
            label: "58°",
            labelOffset: [0, 18],
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "secondary",
            radius: 82,
            doubleArc: true,
            label: "∠BAC",
            labelOffset: [4, -6],
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "D",
            tone: "secondary",
            radius: 96,
            doubleArc: true,
            label: "∠CAD",
            labelOffset: [6, 2],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "B", arm2: "D" },
      ],
      callout: {
        theorem: {
          zh: "等弦對等角",
          en: "equal chords, equal ∠s",
        },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer!) ─
    {
      id: "f1-equal-chords",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：因 $BC = CD$，由等弦對等角得 $\\angle BAC = \\angle CAD$，平分已知的 $\\angle BAD = 58^{\\circ}$ 得 $\\angle CAD = 29^{\\circ}$。",
        en: "Step 1: Since $BC = CD$, equal chords subtend equal angles $\\angle BAC = \\angle CAD$, halving $\\angle BAD = 58^{\\circ}$ to give $\\angle CAD = 29^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle BAC = \\angle CAD = \\frac{58^{\\circ}}{2} = 29^{\\circ}$",
        en: "$\\angle BAC = \\angle CAD = \\frac{58^{\\circ}}{2} = 29^{\\circ}$",
      },
      highlight: {
        id: "h-f1-equal-chords",
        caption: {
          "zh-HK": "等弦對等角得 ∠BAC = ∠CAD = 29°",
          en: "Equal chords give ∠BAC = ∠CAD = 29°",
        },
        segments: [
          { a: "B", b: "C", tone: "derived", tickCount: 1 },
          { a: "C", b: "D", tone: "derived", tickCount: 1 },
          { a: "A", b: "B", tone: "derived" },
          { a: "A", b: "C", tone: "auxiliary", dashed: true },
          { a: "A", b: "D", tone: "derived" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 82,
            doubleArc: true,
            label: "29°",
            labelOffset: [4, -6],
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "D",
            tone: "derived",
            radius: 96,
            doubleArc: true,
            label: "29°",
            labelOffset: [6, 2],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等弦對等角",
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
            radius: 96,
            doubleArc: true,
            label: "29°",
            labelOffset: [6, 2],
          },
        ],
      },
    },
    {
      id: "f2-semi-circle",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：$AD$ 是圓的直徑，由半圓上的圓周角，立即得 $\\angle ACD = 90^{\\circ}$。",
        en: "Step 2: Since $AD$ is a diameter of the circle, the angle in a semi-circle immediately gives $\\angle ACD = 90^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle ACD = 90^{\\circ}$",
        en: "$\\angle ACD = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f2-semi-circle",
        caption: {
          "zh-HK": "半圓上的圓周角得 ∠ACD = 90°",
          en: "Angle in semi-circle gives ∠ACD = 90°",
        },
        segments: [
          {
            a: "A",
            b: "D",
            tone: "derived",
            label: { "zh-HK": "直徑", en: "Diameter" },
            labelOffset: [-12, 18],
          },
          { a: "A", b: "C", tone: "auxiliary", dashed: true },
          { a: "C", b: "D", tone: "derived" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [-10, 4],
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
            vertex: "C",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [-10, 4],
          },
        ],
      },
    },
    {
      id: "f3-angle-sum",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在 $\\triangle ACD$ 內用三角形內角和，由 $90^{\\circ}$ 與 $29^{\\circ}$ 算出 $\\angle ADC = 61^{\\circ}$。",
        en: "Step 3: Using the angle sum of $\\triangle ACD$ with $90^{\\circ}$ and $29^{\\circ}$ gives $\\angle ADC = 61^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle ADC = 180^{\\circ} - 90^{\\circ} - 29^{\\circ} = 61^{\\circ}$",
        en: "$\\angle ADC = 180^{\\circ} - 90^{\\circ} - 29^{\\circ} = 61^{\\circ}$",
      },
      highlight: {
        id: "h-f3-angle-sum",
        caption: {
          "zh-HK": "△ACD 內角和得 ∠ADC = 61°",
          en: "Angle sum of △ACD gives ∠ADC = 61°",
        },
        polygons: [{ points: ["A", "C", "D"], tone: "derived" }],
        segments: [
          { a: "A", b: "C", tone: "auxiliary", dashed: true },
          { a: "C", b: "D", tone: "derived" },
          { a: "A", b: "D", tone: "derived" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "D",
            tone: "secondary",
            radius: 96,
            label: "29°",
            labelOffset: [6, 2],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [-10, 4],
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "C",
            tone: "derived",
            radius: 28,
            label: "61°",
            labelOffset: [4, 6],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "B", arm2: "D" },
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
            vertex: "D",
            arm1: "A",
            arm2: "C",
            tone: "derived",
            radius: 28,
            label: "61°",
            labelOffset: [4, 6],
          },
        ],
      },
    },
    {
      id: "f4-final-same-seg",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：$\\angle AEC$ 與 $\\angle ADC$ 同對弧 $ABC$，由同弓形內的圓周角把 $61^{\\circ}$ 搬到目標角，即得 $\\angle AEC = 61^{\\circ}$！（選 C）",
        en: "Step 4: Since $\\angle AEC$ and $\\angle ADC$ stand on the same arc $ABC$, angles in the same segment transfer $61^{\\circ}$ straight to target $\\angle AEC = 61^{\\circ}$! (Ans: C)",
      },
      formula: {
        "zh-HK": "$\\angle AEC = \\angle ADC = 61^{\\circ}$",
        en: "$\\angle AEC = \\angle ADC = 61^{\\circ}$",
      },
      highlight: {
        id: "h-f4-final-same-seg",
        caption: {
          "zh-HK": "同弓形內的圓周角得出 ∠AEC = 61°",
          en: "Angles in the same segment give ∠AEC = 61°",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "C",
            tone: "derived",
            label: { "zh-HK": "同弧 ABC", en: "Arc ABC" },
            labelOffset: [-12, -8],
          },
        ],
        segments: [
          { a: "D", b: "A", tone: "derived" },
          { a: "D", b: "C", tone: "derived" },
          { a: "E", b: "A", tone: "target" },
          { a: "E", b: "C", tone: "target" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "C",
            tone: "derived",
            radius: 28,
            label: "61°",
            labelOffset: [4, 6],
          },
          {
            vertex: "E",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "61°",
            labelOffset: [0, 0],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "D",
              arm1: "A",
              arm2: "C",
              radius: 28,
              offset: [-14, 4],
            },
            to: {
              kind: "angle",
              vertex: "E",
              arm1: "A",
              arm2: "C",
              radius: 34,
              offset: [8, -8],
            },
            tone: "derived",
            curve: 48,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "B", arm2: "D" },
        { kind: "angle", vertex: "A", arm1: "C", arm2: "D" },
        { kind: "angle", vertex: "C", arm1: "A", arm2: "D" },
      ],
      callout: {
        theorem: {
          zh: "同弓形內的圓周角",
          en: "∠s in the same segment",
        },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "C",
            tone: "target",
            radius: 34,
            label: "61°",
            labelOffset: [0, 0],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "輔助弦", en: "Aux Chord" },
      text: {
        "zh-HK": "連輔助弦 $AC$，同時做出對著直徑 $AD$ 的半圓直角 $\\angle ACD$，並由等弦 $BC = CD$ 平分 $\\angle BAD$",
        en: "Join auxiliary chord $AC$ to create semi-circle right angle $\\angle ACD$ on diameter $AD$ and let $BC = CD$ bisect $\\angle BAD$",
      },
    },
    {
      badge: { zh: "同弧轉角", en: "Same Arc" },
      text: {
        "zh-HK": "目標 $\\angle AEC$ 與 $\\angle ADC$ 同對弧 $ABC$，轉求直角 $\\triangle ACD$ 內的 $\\angle ADC$ 即可秒殺",
        en: "Target $\\angle AEC$ and $\\angle ADC$ share arc $ABC$, reducing the goal to finding $\\angle ADC$ inside right $\\triangle ACD$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓形見「直徑＋相鄰等弦」：連起直徑端點 $A$ 與兩條等弦的公共頂點 $C$，一線同時觸發「等弦對等角平分 $58^{\\circ}$」與「半圓直角 $90^{\\circ}$」，算出 $\\angle ADC = 61^{\\circ}$ 再由同弓形圓周角直接搬到 $\\angle AEC$！",
    en: "When a circle pairs a diameter with adjacent equal chords, joining diameter endpoint $A$ to their shared vertex $C$ triggers both equal-chord bisection of $58^{\\circ}$ and the $90^{\\circ}$ semi-circle angle at once, giving $\\angle ADC = 61^{\\circ}$ and transferring straight to $\\angle AEC$!",
  },
};
