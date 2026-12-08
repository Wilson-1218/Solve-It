import type { LabPrototype } from "../types.ts";

export const Q_2013_P2_Q19: LabPrototype = {
  id: "dse-2013-p2-q19",
  questionId: "dse-2013-p2-q19",
  wave: 7,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2013 P2 Q19 · 圓形求角 · 等弦與平行線",
    en: "2013 P2 Q19 · Circle Angles · Equal Chords & Parallel Lines",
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
      text: { "zh-HK": "$ABCD$ 為一圓", en: "$ABCD$ is a circle" },
      givenId: "g-circle",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$AC$ 與 $BD$ 相交於 $E$",
        en: "$AC$ and $BD$ intersect at $E$",
      },
      givenId: "g-intersect",
    },
    {
      text: { "zh-HK": "，圖中標示 ", en: ", with " },
    },
    {
      text: {
        "zh-HK": "$\\angle CED = 74^{\\circ}$",
        en: "$\\angle CED = 74^{\\circ}$",
      },
      givenId: "g-ced",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$AB = AD$", en: "$AB = AD$" },
      givenId: "g-equal",
    },
    {
      text: { "zh-HK": " 且 ", en: " and " },
    },
    {
      text: { "zh-HK": "$AD // BC$", en: "$AD // BC$" },
      givenId: "g-parallel",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle BAE =$", en: "$\\angle BAE =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-circle": {
      id: "g-circle",
      caption: {
        "zh-HK": "圓周上四點 A, B, C, D",
        en: "Four concyclic points A, B, C, D",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
      ],
    },
    "g-intersect": {
      id: "g-intersect",
      caption: {
        "zh-HK": "弦 AC 與 BD 相交於點 E",
        en: "Chords AC and BD intersect at E",
      },
      segments: [
        { a: "A", b: "C", tone: "primary" },
        { a: "B", b: "D", tone: "primary" },
      ],
      points: [{ id: "E", tone: "primary" }],
    },
    "g-ced": {
      id: "g-ced",
      caption: {
        "zh-HK": "原圖已知 ∠CED = 74°",
        en: "Given in figure: ∠CED = 74°",
      },
      segments: [
        { a: "E", b: "C", tone: "primary" },
        { a: "E", b: "D", tone: "primary" },
      ],
      angles: [
        {
          vertex: "E",
          arm1: "C",
          arm2: "D",
          tone: "primary",
          radius: 31,
          label: "74°",
          labelOffset: [8, -4],
        },
      ],
    },
    "g-equal": {
      id: "g-equal",
      caption: {
        "zh-HK": "題幹已知等弦 AB = AD",
        en: "Given equal chords AB = AD",
      },
      segments: [
        { a: "A", b: "B", tone: "primary", tickCount: 1 },
        { a: "A", b: "D", tone: "primary", tickCount: 1 },
      ],
    },
    "g-parallel": {
      id: "g-parallel",
      caption: {
        "zh-HK": "題幹已知平行線 AD // BC",
        en: "Given parallel lines AD // BC",
      },
      segments: [
        { a: "A", b: "D", tone: "primary", parallelCount: 1 },
        { a: "B", b: "C", tone: "primary", parallelCount: 1 },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-bae",
    caption: { "zh-HK": "所求目標角 ∠BAE", en: "Target angle ∠BAE" },
    segments: [
      { a: "A", b: "B", tone: "target" },
      { a: "A", b: "E", tone: "target" },
    ],
    angles: [
      {
        vertex: "A",
        arm1: "B",
        arm2: "E",
        tone: "target",
        radius: 34,
        label: "?",
      },
    ],
  },
  vertexLabelOffsets: {
    E: [-4, -6],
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
          "目標角 $\\angle BAE$ 就在 $\\triangle ABE$ 內，先拆成找另外兩隻角 $\\angle AEB$ 與 $\\angle ABE$。",
        en: "Target $\\angle BAE$ sits inside $\\triangle ABE$; split the goal into finding $\\angle AEB$ and $\\angle ABE$.",
      },
      formula: {
        "zh-HK": "$\\angle BAE = 180^{\\circ} - \\angle AEB - \\angle ABE$",
        en: "$\\angle BAE = 180^{\\circ} - \\angle AEB - \\angle ABE$",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "在 △ABE 拆解目標角 ∠BAE",
          en: "Split target angle ∠BAE in △ABE",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "target" },
          { a: "A", b: "E", tone: "target" },
          { a: "B", b: "E", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "E",
            tone: "target",
            radius: 34,
            label: "∠BAE",
          },
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "secondary",
            radius: 30,
            label: "∠AEB",
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "E",
            tone: "secondary",
            radius: 36,
            label: "∠ABE",
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "B", arm2: "E", radius: 34 },
            to: { kind: "angle", vertex: "E", arm1: "A", arm2: "B", radius: 30 },
            tone: "secondary",
            dashed: true,
            curve: -18,
          },
          {
            from: { kind: "angle", vertex: "A", arm1: "B", arm2: "E", radius: 34 },
            to: { kind: "angle", vertex: "B", arm1: "A", arm2: "E", radius: 36 },
            tone: "secondary",
            dashed: true,
            curve: 22,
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
          {
            vertex: "E",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 31,
            label: "74°",
            labelOffset: [8, -4],
          },
        ],
      },
    },
    {
      id: "s2-vert-opp",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "先看 $\\angle AEB$：弦 $AC$ 與 $BD$ 相交於 $E$，對頂角直接接上已知的 $\\angle CED = 74^{\\circ}$！",
        en: "First check $\\angle AEB$: chords $AC$ and $BD$ cross at $E$, so vertically opposite angles link it to $\\angle CED = 74^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle AEB \\Longleftarrow \\angle CED = 74^{\\circ}$",
        en: "$\\angle AEB \\Longleftarrow \\angle CED = 74^{\\circ}$",
      },
      highlight: {
        id: "h-s2-vert-opp",
        caption: {
          "zh-HK": "對頂角連接 ∠AEB 與 74°",
          en: "Vertically opposite angles link ∠AEB to 74°",
        },
        segments: [
          { a: "A", b: "C", tone: "primary" },
          { a: "B", b: "D", tone: "primary" },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "secondary",
            radius: 30,
            label: "∠AEB",
          },
          {
            vertex: "E",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 31,
            label: "74°",
            labelOffset: [8, -4],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "E", arm1: "A", arm2: "B", radius: 30 },
            to: {
              kind: "angle",
              vertex: "E",
              arm1: "C",
              arm2: "D",
              radius: 31,
              offset: [8, -4],
            },
            tone: "secondary",
            dashed: true,
            curve: 52,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "對頂角",
          en: "vert. opp. ∠s",
        },
        tone: "primary",
      },
    },
    {
      id: "s3-isos-abd",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "剩下 $\\angle ABD$ 未知，設 $\\angle ABD = x$！由等弦 $AB = AD$，等腰 $\\triangle ABD$ 立刻得底角 $\\angle ADB = x$。",
        en: "Only $\\angle ABD$ remains unknown — let $\\angle ABD = x$! Equal chords $AB = AD$ give isosceles $\\triangle ABD$, so $\\angle ADB = x$.",
      },
      formula: {
        "zh-HK": "$\\text{設 } \\angle ABD = x \\implies \\angle ADB = x \\quad (AB = AD)$",
        en: "$\\text{Let } \\angle ABD = x \\implies \\angle ADB = x \\quad (AB = AD)$",
      },
      highlight: {
        id: "h-s3-isos-abd",
        caption: {
          "zh-HK": "設 ∠ABD = x，由等腰 △ABD 得 ∠ADB = x",
          en: "Let ∠ABD = x; isosceles △ABD gives ∠ADB = x",
        },
        polygons: [{ points: ["A", "B", "D"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 1 },
          { a: "A", b: "D", tone: "primary", tickCount: 1 },
          { a: "B", b: "D", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            radius: 36,
            label: "x",
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "secondary",
            radius: 36,
            label: "x",
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "A", arm2: "D", radius: 36 },
            to: { kind: "angle", vertex: "D", arm1: "A", arm2: "B", radius: 36 },
            tone: "secondary",
            dashed: true,
            curve: -70,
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
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            radius: 36,
            label: "x",
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "secondary",
            radius: 36,
            label: "x",
          },
        ],
      },
    },
    {
      id: "s4-alt-lines",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "把 $x$ 推向 $74^{\\circ}$：由 $AD // BC$ 及截線 $BD$ 的內錯角（雙弧），直接得 $\\angle DBC = x$！",
        en: "Push $x$ toward $74^{\\circ}$: $AD // BC$ cut by transversal $BD$ gives alternate angles (double arcs), so $\\angle DBC = x$!",
      },
      formula: {
        "zh-HK": "$\\angle DBC = \\angle ADB = x \\quad (AD // BC)$",
        en: "$\\angle DBC = \\angle ADB = x \\quad (AD // BC)$",
      },
      highlight: {
        id: "h-s4-alt-lines",
        caption: {
          "zh-HK": "平行線內錯角傳遞 x 至 ∠DBC",
          en: "Alternate angles transfer x to ∠DBC",
        },
        segments: [
          { a: "A", b: "D", tone: "primary", parallelCount: 1 },
          { a: "B", b: "C", tone: "primary", parallelCount: 1 },
          { a: "B", b: "D", tone: "primary" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "secondary",
            radius: 36,
            doubleArc: true,
            label: "x",
          },
          {
            vertex: "B",
            arm1: "D",
            arm2: "C",
            tone: "secondary",
            radius: 38,
            doubleArc: true,
            label: "x",
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "A", arm2: "B", radius: 36 },
            to: { kind: "angle", vertex: "B", arm1: "D", arm2: "C", radius: 38 },
            tone: "secondary",
            dashed: true,
            curve: -56,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, AD // BC",
        },
        tone: "primary",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "D",
            arm2: "C",
            tone: "secondary",
            radius: 38,
            label: "x",
          },
        ],
      },
      checkpoint: {
        id: "cp-2013-q19-same-seg",
        prompt: {
          "zh-HK":
            "動動腦：$\\triangle EBC$ 已有 $\\angle EBC = x$ 與外角 $74^{\\circ}$，憑哪條定理能把 $\\angle ADB = x$ 搬去 $\\angle ACB$？",
          en: "Think: $\\triangle EBC$ has $\\angle EBC = x$ and exterior angle $74^{\\circ}$. Which theorem copies $\\angle ADB = x$ to $\\angle ACB$?",
        },
        options: [
          {
            id: "opt-opp-cyclic",
            label: {
              "zh-HK": "圓內接四邊形對角",
              en: "Opposite angles of a cyclic quadrilateral",
            },
            correct: false,
            hint: {
              "zh-HK":
                "圓內接四邊形對角是對角互補，而 $\\angle ADB$ 與 $\\angle ACB$ 並不相對；看看兩角同對哪條弧。",
              en: "Opposite angles of a cyclic quad are supplementary, whereas $\\angle ADB$ and $\\angle ACB$ are not opposite; check which arc both subtend.",
            },
          },
          {
            id: "opt-semi-circle",
            label: {
              "zh-HK": "半圓上的圓周角",
              en: "Angle in a semi-circle",
            },
            correct: false,
            hint: {
              "zh-HK":
                "題目並未給出任何直徑，無法用半圓上的圓周角；看看 $\\angle ADB$ 與 $\\angle ACB$ 共對哪條弧。",
              en: "No diameter is given, so angle in a semi-circle cannot apply; check which arc both $\\angle ADB$ and $\\angle ACB$ subtend.",
            },
          },
          {
            id: "opt-same-seg",
            label: {
              "zh-HK": "同弓形內的圓周角",
              en: "Angles in the same segment",
            },
            correct: true,
            hint: {
              "zh-HK":
                "答對！$\\angle ADB$ 與 $\\angle ACB$ 同對弧 $AB$，故 $\\angle ACB = x$，立刻在 $\\triangle EBC$ 湊齊兩個 $x$！",
              en: "Spot on! Both $\\angle ADB$ and $\\angle ACB$ subtend arc $AB$, so $\\angle ACB = x$, giving two $x$'s in $\\triangle EBC$!",
            },
          },
        ],
      },
    },
    {
      id: "s5-same-seg",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "$\\angle ADB$ 與 $\\angle ACB$ 同對弧 $AB$，同弓形內的圓周角相等，把 $x$ 搬去 $\\angle ACB$！",
        en: "$\\angle ADB$ and $\\angle ACB$ subtend the same arc $AB$, so angles in the same segment copy $x$ to $\\angle ACB$!",
      },
      formula: {
        "zh-HK": "$\\angle ACB = \\angle ADB = x$",
        en: "$\\angle ACB = \\angle ADB = x$",
      },
      highlight: {
        id: "h-s5-same-seg",
        caption: {
          "zh-HK": "同弧 AB 上的圓周角 ∠ACB = ∠ADB = x",
          en: "Angles in the same segment on arc AB: ∠ACB = ∠ADB = x",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "A",
            to: "B",
            tone: "secondary",
            label: { "zh-HK": "同弧 AB", en: "Arc AB" },
            labelOffset: [-34, 18],
          },
        ],
        segments: [
          { a: "A", b: "D", tone: "secondary" },
          { a: "B", b: "D", tone: "secondary" },
          { a: "A", b: "C", tone: "secondary" },
          { a: "B", b: "C", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "secondary",
            radius: 36,
            label: "x",
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "secondary",
            radius: 38,
            label: "x",
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "A", arm2: "B", radius: 36 },
            to: { kind: "angle", vertex: "C", arm1: "A", arm2: "B", radius: 38 },
            tone: "secondary",
            dashed: true,
            curve: -56,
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
      persistOverlay: {
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "secondary",
            radius: 38,
            label: "x",
          },
        ],
      },
    },
    {
      id: "s6-close-ebc",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "路線全通！在 $\\triangle EBC$ 內，外角 $\\angle CED = 74^{\\circ}$ 等於兩個內對角 $x$ 之和，進下半場解方程！",
        en: "Route closed! In $\\triangle EBC$, exterior angle $\\angle CED = 74^{\\circ}$ equals the sum of both $x$'s — ready to solve!",
      },
      formula: {
        "zh-HK": "$x + x = 74^{\\circ} \\Longrightarrow \\text{可先算出 } x$",
        en: "$x + x = 74^{\\circ} \\Longrightarrow \\text{ready to solve for } x$",
      },
      highlight: {
        id: "h-s6-close-ebc",
        caption: {
          "zh-HK": "在 △EBC 用外角定理鎖定方程 x + x = 74°",
          en: "Exterior angle of △EBC locks equation x + x = 74°",
        },
        polygons: [{ points: ["E", "B", "C"], tone: "secondary" }],
        segments: [
          { a: "B", b: "D", tone: "secondary" },
          { a: "E", b: "C", tone: "secondary" },
          { a: "B", b: "C", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "E",
            arm2: "C",
            tone: "secondary",
            radius: 38,
            label: "x",
          },
          {
            vertex: "C",
            arm1: "E",
            arm2: "B",
            tone: "secondary",
            radius: 38,
            label: "x",
          },
          {
            vertex: "E",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 31,
            label: "74°",
            labelOffset: [8, -4],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "E", arm2: "C", radius: 38 },
            to: {
              kind: "angle",
              vertex: "E",
              arm1: "C",
              arm2: "D",
              radius: 31,
              offset: [8, -4],
            },
            tone: "secondary",
            dashed: true,
            curve: 36,
          },
          {
            from: { kind: "angle", vertex: "C", arm1: "E", arm2: "B", radius: 38 },
            to: {
              kind: "angle",
              vertex: "E",
              arm1: "C",
              arm2: "D",
              radius: 31,
              offset: [8, -4],
            },
            tone: "secondary",
            dashed: true,
            curve: -36,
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
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-solve-x",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 1 步：在 $\\triangle EBC$ 內用三角形外角列方程，解出 $x = 37^{\\circ}$！",
        en: "Step 1: Apply the exterior angle of $\\triangle EBC$ to solve the equation for $x = 37^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$x + x = 74^{\\circ} \\implies 2x = 74^{\\circ} \\implies x = 37^{\\circ}$",
        en: "$x + x = 74^{\\circ} \\implies 2x = 74^{\\circ} \\implies x = 37^{\\circ}$",
      },
      highlight: {
        id: "h-f1-solve-x",
        caption: {
          "zh-HK": "△EBC 外角解出 x = 37°",
          en: "Exterior angle of △EBC solves x = 37°",
        },
        polygons: [{ points: ["E", "B", "C"], tone: "derived" }],
        segments: [
          { a: "B", b: "D", tone: "derived" },
          { a: "E", b: "C", tone: "derived" },
          { a: "B", b: "C", tone: "derived" },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 31,
            label: "74°",
            labelOffset: [8, -4],
          },
          {
            vertex: "B",
            arm1: "E",
            arm2: "C",
            tone: "derived",
            radius: 38,
            label: "37°",
          },
          {
            vertex: "C",
            arm1: "E",
            arm2: "B",
            tone: "derived",
            radius: 38,
            label: "37°",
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
            vertex: "B",
            arm1: "D",
            arm2: "C",
            tone: "derived",
            radius: 38,
            label: "37°",
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "B",
            tone: "derived",
            radius: 38,
            label: "37°",
          },
        ],
      },
    },
    {
      id: "f2-adb",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 2 步：由 $AD // BC$ 的內錯角（雙弧），把 $37^{\\circ}$ 從 $\\angle DBC$ 傳回上方的 $\\angle ADB$。",
        en: "Step 2: Alternate angles ($AD // BC$, double arcs) transfer $37^{\\circ}$ from $\\angle DBC$ up to $\\angle ADB$.",
      },
      formula: {
        "zh-HK": "$\\angle ADB = \\angle DBC = 37^{\\circ} \\quad (AD // BC)$",
        en: "$\\angle ADB = \\angle DBC = 37^{\\circ} \\quad (AD // BC)$",
      },
      highlight: {
        id: "h-f2-adb",
        caption: {
          "zh-HK": "平行線內錯角傳遞 37° 至 ∠ADB",
          en: "Alternate angles transfer 37° to ∠ADB",
        },
        segments: [
          { a: "A", b: "D", tone: "derived", parallelCount: 1 },
          { a: "B", b: "C", tone: "derived", parallelCount: 1 },
          { a: "B", b: "D", tone: "derived" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "D",
            arm2: "C",
            tone: "secondary",
            radius: 38,
            doubleArc: true,
            label: "37°",
          },
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "derived",
            radius: 36,
            doubleArc: true,
            label: "37°",
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "D", arm2: "C", radius: 38 },
            to: { kind: "angle", vertex: "D", arm1: "A", arm2: "B", radius: 36 },
            tone: "derived",
            curve: 56,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, AD // BC",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "derived",
            radius: 36,
            doubleArc: true,
            label: "37°",
          },
        ],
      },
    },
    {
      id: "f3-abd",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 3 步：在等腰 $\\triangle ABD$（$AB = AD$）內，等腰三角形底角把 $37^{\\circ}$ 傳給 $\\angle ABD$。",
        en: "Step 3: In isosceles $\\triangle ABD$ ($AB = AD$), base angles transfer $37^{\\circ}$ to $\\angle ABD$.",
      },
      formula: {
        "zh-HK": "$\\angle ABD = \\angle ADB = 37^{\\circ} \\quad (AB = AD)$",
        en: "$\\angle ABD = \\angle ADB = 37^{\\circ} \\quad (AB = AD)$",
      },
      highlight: {
        id: "h-f3-abd",
        caption: {
          "zh-HK": "等腰 △ABD 底角傳遞 37° 至 ∠ABD",
          en: "Base angles of isosceles △ABD transfer 37° to ∠ABD",
        },
        polygons: [{ points: ["A", "B", "D"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived", tickCount: 1 },
          { a: "A", b: "D", tone: "derived", tickCount: 1 },
          { a: "B", b: "D", tone: "derived" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "B",
            tone: "secondary",
            radius: 36,
            label: "37°",
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 36,
            label: "37°",
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "D", arm1: "A", arm2: "B", radius: 36 },
            to: { kind: "angle", vertex: "B", arm1: "A", arm2: "D", radius: 36 },
            tone: "derived",
            curve: 70,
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
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 36,
            label: "37°",
          },
        ],
      },
    },
    {
      id: "f4-aeb",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 4 步：由兩弦 $AC$、$BD$ 相交於 $E$ 的對頂角，把 $74^{\\circ}$ 送進 $\\triangle ABE$ 的 $\\angle AEB$。",
        en: "Step 4: Vertically opposite angles at $E$ carry $74^{\\circ}$ straight into $\\angle AEB$ of $\\triangle ABE$.",
      },
      formula: {
        "zh-HK": "$\\angle AEB = \\angle CED = 74^{\\circ}$",
        en: "$\\angle AEB = \\angle CED = 74^{\\circ}$",
      },
      highlight: {
        id: "h-f4-aeb",
        caption: {
          "zh-HK": "對頂角傳遞 74° 至 ∠AEB",
          en: "Vertically opposite angles transfer 74° to ∠AEB",
        },
        segments: [
          { a: "A", b: "C", tone: "derived" },
          { a: "B", b: "D", tone: "derived" },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 31,
            label: "74°",
            labelOffset: [8, -4],
          },
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "derived",
            radius: 30,
            label: "74°",
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "E",
              arm1: "C",
              arm2: "D",
              radius: 31,
              offset: [8, -4],
            },
            to: { kind: "angle", vertex: "E", arm1: "A", arm2: "B", radius: 30 },
            tone: "derived",
            curve: -52,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "對頂角",
          en: "vert. opp. ∠s",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "derived",
            radius: 30,
            label: "74°",
          },
        ],
      },
    },
    {
      id: "f5-final",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 5 步：在 $\\triangle ABE$ 內用三角形內角和，算出目標角 $\\angle BAE = 69^{\\circ}$！（選 C）",
        en: "Step 5: Apply the angle sum of $\\triangle ABE$ to find target angle $\\angle BAE = 69^{\\circ}$! (Ans: C)",
      },
      formula: {
        "zh-HK": "$\\angle BAE = 180^{\\circ} - 74^{\\circ} - 37^{\\circ} = 69^{\\circ}$",
        en: "$\\angle BAE = 180^{\\circ} - 74^{\\circ} - 37^{\\circ} = 69^{\\circ}$",
      },
      highlight: {
        id: "h-f5-final",
        caption: {
          "zh-HK": "得出所求角 ∠BAE = 69°",
          en: "Final answer ∠BAE = 69°",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "target" }],
        segments: [
          { a: "A", b: "B", tone: "target" },
          { a: "A", b: "E", tone: "target" },
          { a: "B", b: "E", tone: "derived" },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "secondary",
            radius: 30,
            label: "74°",
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "E",
            tone: "secondary",
            radius: 36,
            label: "37°",
          },
          {
            vertex: "A",
            arm1: "B",
            arm2: "E",
            tone: "target",
            radius: 34,
            label: "69°",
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
        { kind: "angle", vertex: "D", arm1: "A", arm2: "B" },
        { kind: "angle", vertex: "B", arm1: "D", arm2: "C" },
        { kind: "angle", vertex: "C", arm1: "A", arm2: "B" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "E",
            tone: "target",
            radius: 34,
            label: "69°",
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "四等角設 x", en: "Let Equal ∠s = x" },
      text: {
        "zh-HK":
          "設 $\\angle ABD = x$，由等腰 $AB = AD$、平行線 $AD // BC$ 與同弧 $AB$ 圓周角得四個等角 $\\angle ABD = \\angle ADB = \\angle DBC = \\angle ACB = x$",
        en: "Let $\\angle ABD = x$; isosceles $AB = AD$, $AD // BC$, and angles on arc $AB$ give four equal angles $\\angle ABD = \\angle ADB = \\angle DBC = \\angle ACB = x$",
      },
    },
    {
      badge: { zh: "鎖定方程", en: "Key Equation" },
      text: {
        "zh-HK":
          "在 $\\triangle EBC$ 用外角定理列式 $x + x = 74^{\\circ}$，連同對頂角 $\\angle AEB = 74^{\\circ}$，即可在 $\\triangle ABE$ 算出目標角",
        en: "Exterior angle of $\\triangle EBC$ gives $x + x = 74^{\\circ}$; paired with $\\angle AEB = 74^{\\circ}$, $\\triangle ABE$ yields the target angle",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK":
      "圓形見「等弦＋平行線＋單一交角」：免畫輔助線！設未知數 $x$ 沿等腰、內錯角與同弓形連傳四個等角，靠三角形外角 $x + x = 74^{\\circ}$ 立即破題。",
    en: "When a circle pairs equal chords, parallel lines, and one intersection angle, skip auxiliary lines: let $x$ propagate across four equal angles, then solve $x + x = 74^{\\circ}$ via exterior angle.",
  },
};
